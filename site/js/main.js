(()=>{var Am=Object.defineProperty;var Em=(n,e,t)=>e in n?Am(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Te=(n,e,t)=>Em(n,typeof e!="symbol"?e+"":e,t);var ld=0,Ku=1,ud=2;var lr=1,cd=2,oa=3,ss=0,An=1,Gn=2,Ms=0,la=1,Zu=2,Qu=3,ec=4,Ko=5;var Ts=100,hd=101,dd=102,fd=103,pd=104,md=200,Zo=201,gd=202,yd=203,tc=204,ur=205,vd=206,bd=207,wd=208,xd=209,_d=210,Sd=211,Md=212,Td=213,Ad=214,yo=0,vo=1,bo=2,ta=3,wo=4,xo=5,_o=6,So=7,nc=0,Ed=1,Id=2,yi=0,ic=1,sc=2,ac=3,rc=4,oc=5,lc=6,uc=7;var cc=300,zi=301,as=302,cr=303,hr=304,Mo=1e3,hi=1001,To=1002,Yt=1003,Qo=1004;var hc=1005;var Mn=1006,Cd=1007;var Bi=1008;var Nn=1009,dc=1010,fc=1011,ua=1012,el=1013,ni=1014,Hn=1015,ii=1016,tl=1017,nl=1018,As=1020,pc=35902,mc=35899,gc=1021,yc=1022,si=1023,fi=1026,vi=1027,vc=1028,il=1029,rs=1030,sl=1031;var al=1033,dr=33776,fr=33777,pr=33778,mr=33779,rl=35840,ol=35841,ll=35842,ul=35843,cl=36196,hl=37492,dl=37496,fl=37488,pl=37489,gr=37490,ml=37491,gl=37808,yl=37809,vl=37810,bl=37811,wl=37812,xl=37813,_l=37814,Sl=37815,Ml=37816,Tl=37817,Al=37818,El=37819,Il=37820,Cl=37821,Rl=36492,kl=36494,Pl=36495,Ll=36283,Nl=36284,yr=36285,Dl=36286;var $a=2300,Ao=2301,mo=2302,Wu=2303,qu=2400,$u=2401,Xu=2402;var Rd=3200;var bc=0,kd=1,ai="",Pn="srgb",ws="srgb-linear",Xa="linear",At="srgb";var go=7680;var Pd=519,Ld=512,Nd=513,Dd=514,wc=515,Ud=516,Fd=517,xc=518,_c=519,Od=35044;var Sc="300 es",On=2e3,Ya=2001;function Im(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Cm={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Cm.Float16Array=Float16Array);function Rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function ja(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zd(){let n=ja("canvas");return n.style.display="block",n}var Uh={},na=null;function Mc(...n){let e="THREE."+n.shift();na?na("log",e,...n):console.log(e,...n)}function Bd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ye(...n){n=Bd(n);let e="THREE."+n.shift();if(na)na("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function $e(...n){n=Bd(n);let e="THREE."+n.shift();if(na)na("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function di(...n){let e=n.join(" ");e in Uh||(Uh[e]=!0,Ye(...n))}function Gd(n,e,t){return new Promise(function(i,s){function a(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}var Hd={[yo]:yo,[bo]:_o,[wo]:wo,[ta]:xo,[vo]:vo,[_o]:bo,[So]:So,[xo]:ta},pi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},vn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xu=Math.PI/180,Eo=180/Math.PI;function vr(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(vn[n&255]+vn[n>>8&255]+vn[n>>16&255]+vn[n>>24&255]+"-"+vn[e&255]+vn[e>>8&255]+"-"+vn[e>>16&15|64]+vn[e>>24&255]+"-"+vn[t&63|128]+vn[t>>8&255]+"-"+vn[t>>16&255]+vn[t>>24&255]+vn[i&255]+vn[i>>8&255]+vn[i>>16&255]+vn[i>>24&255]).toLowerCase()}function pt(n,e,t){return Math.max(e,Math.min(t,n))}function km(n,e){return(n%e+e)%e}function _u(n,e,t){return(1-t)*n+t*e}function Ul(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Tc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Pm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function Lm(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=Tc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var Rc=class Rc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*i-r*s+e.x,this.y=a*s+r*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Rc.prototype.isVector2=!0;var je=Rc,mi=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,a,r,o){let l=i[s+0],u=i[s+1],c=i[s+2],y=i[s+3],h=a[r+0],m=a[r+1],g=a[r+2],x=a[r+3];if(y!==x||l!==h||u!==m||c!==g){let p=l*h+u*m+c*g+y*x;p<0&&(h=-h,m=-m,g=-g,x=-x,p=-p);let d=1-o;if(p<.9995){let _=Math.acos(p),E=Math.sin(_);d=Math.sin(d*_)/E,o=Math.sin(o*_)/E,l=l*d+h*o,u=u*d+m*o,c=c*d+g*o,y=y*d+x*o}else{l=l*d+h*o,u=u*d+m*o,c=c*d+g*o,y=y*d+x*o;let _=1/Math.sqrt(l*l+u*u+c*c+y*y);l*=_,u*=_,c*=_,y*=_}}e[t]=l,e[t+1]=u,e[t+2]=c,e[t+3]=y}static multiplyQuaternionsFlat(e,t,i,s,a,r){let o=i[s],l=i[s+1],u=i[s+2],c=i[s+3],y=a[r],h=a[r+1],m=a[r+2],g=a[r+3];return e[t]=o*g+c*y+l*m-u*h,e[t+1]=l*g+c*h+u*y-o*m,e[t+2]=u*g+c*m+o*h-l*y,e[t+3]=c*g-o*y-l*h-u*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,u=o(i/2),c=o(s/2),y=o(a/2),h=l(i/2),m=l(s/2),g=l(a/2);switch(r){case"XYZ":this._x=h*c*y+u*m*g,this._y=u*m*y-h*c*g,this._z=u*c*g+h*m*y,this._w=u*c*y-h*m*g;break;case"YXZ":this._x=h*c*y+u*m*g,this._y=u*m*y-h*c*g,this._z=u*c*g-h*m*y,this._w=u*c*y+h*m*g;break;case"ZXY":this._x=h*c*y-u*m*g,this._y=u*m*y+h*c*g,this._z=u*c*g+h*m*y,this._w=u*c*y-h*m*g;break;case"ZYX":this._x=h*c*y-u*m*g,this._y=u*m*y+h*c*g,this._z=u*c*g-h*m*y,this._w=u*c*y+h*m*g;break;case"YZX":this._x=h*c*y+u*m*g,this._y=u*m*y+h*c*g,this._z=u*c*g-h*m*y,this._w=u*c*y-h*m*g;break;case"XZY":this._x=h*c*y-u*m*g,this._y=u*m*y-h*c*g,this._z=u*c*g+h*m*y,this._w=u*c*y+h*m*g;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],u=t[2],c=t[6],y=t[10],h=i+o+y;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(c-l)*m,this._y=(a-u)*m,this._z=(r-s)*m}else if(i>o&&i>y){let m=2*Math.sqrt(1+i-o-y);this._w=(c-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+u)/m}else if(o>y){let m=2*Math.sqrt(1+o-i-y);this._w=(a-u)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+c)/m}else{let m=2*Math.sqrt(1+y-i-o);this._w=(r-s)/m,this._x=(a+u)/m,this._y=(l+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(pt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,u=t._z,c=t._w;return this._x=i*c+r*o+s*u-a*l,this._y=s*c+r*l+a*o-i*u,this._z=a*c+r*u+i*l-s*o,this._w=r*c-i*o-s*l-a*u,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let u=Math.acos(o),c=Math.sin(u);l=Math.sin(l*u)/c,t=Math.sin(t*u)/c,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},kc=class kc{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Fh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Fh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*s,this.y=a[1]*t+a[4]*i+a[7]*s,this.z=a[2]*t+a[5]*i+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*i+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*i+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*i+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,u=2*(r*s-o*i),c=2*(o*t-a*s),y=2*(a*i-r*t);return this.x=t+l*u+r*y-o*c,this.y=i+l*c+o*u-a*y,this.z=s+l*y+a*c-r*u,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s,this.y=a[1]*t+a[5]*i+a[9]*s,this.z=a[2]*t+a[6]*i+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-i*l,this.z=i*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Su.copy(this).projectOnVector(e),this.sub(Su)}reflect(e){return this.sub(Su.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(pt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};kc.prototype.isVector3=!0;var J=kc,Su=new J,Fh=new mi,Pc=class Pc{constructor(e,t,i,s,a,r,o,l,u){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u)}set(e,t,i,s,a,r,o,l,u){let c=this.elements;return c[0]=e,c[1]=s,c[2]=o,c[3]=t,c[4]=a,c[5]=l,c[6]=i,c[7]=r,c[8]=u,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[3],l=i[6],u=i[1],c=i[4],y=i[7],h=i[2],m=i[5],g=i[8],x=s[0],p=s[3],d=s[6],_=s[1],E=s[4],S=s[7],A=s[2],M=s[5],f=s[8];return a[0]=r*x+o*_+l*A,a[3]=r*p+o*E+l*M,a[6]=r*d+o*S+l*f,a[1]=u*x+c*_+y*A,a[4]=u*p+c*E+y*M,a[7]=u*d+c*S+y*f,a[2]=h*x+m*_+g*A,a[5]=h*p+m*E+g*M,a[8]=h*d+m*S+g*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8];return t*r*c-t*o*u-i*a*c+i*o*l+s*a*u-s*r*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],y=c*r-o*u,h=o*l-c*a,m=u*a-r*l,g=t*y+i*h+s*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=y*x,e[1]=(s*u-c*i)*x,e[2]=(o*i-s*r)*x,e[3]=h*x,e[4]=(c*t-s*l)*x,e[5]=(s*a-o*t)*x,e[6]=m*x,e[7]=(i*l-u*t)*x,e[8]=(r*t-i*a)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,a,r,o){let l=Math.cos(a),u=Math.sin(a);return this.set(i*l,i*u,-i*(l*r+u*o)+r+e,-s*u,s*l,-s*(-u*r+l*o)+o+t,0,0,1),this}scale(e,t){return di("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Mu.makeScale(e,t)),this}rotate(e){return di("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Mu.makeRotation(-e)),this}translate(e,t){return di("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Mu.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Pc.prototype.isMatrix3=!0;var Ze=Pc,Mu=new Ze,Oh=new Ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zh=new Ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Nm(){let n={enabled:!0,workingColorSpace:ws,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===At&&(s.r=Fi(s.r),s.g=Fi(s.g),s.b=Fi(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(s.r=ea(s.r),s.g=ea(s.g),s.b=ea(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ai?Xa:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ws]:{primaries:e,whitePoint:i,transfer:Xa,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:At,toXYZ:Oh,fromXYZ:zh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var lt=Nm();function Fi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ea(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Gs,Io=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Gs===void 0&&(Gs=ja("canvas")),Gs.width=e.width,Gs.height=e.height;let s=Gs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Gs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=ja("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Fi(a[r]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Fi(t[i]/255)*255):t[i]=Fi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Dm=0,ia=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=vr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(Tu(s[r].image)):a.push(Tu(s[r]))}else a=Tu(s);i.url=a}return t||(e.images[this.uuid]=i),i}};function Tu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Um=0,Au=new J,xn=class n extends pi{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=hi,s=hi,a=Mn,r=Bi,o=si,l=Nn,u=n.DEFAULT_ANISOTROPY,c=ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Um++}),this.uuid=vr(),this.name="",this.source=new ia(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=u,this.format=o,this.internalFormat=null,this.type=l,this.offset=new je(0,0),this.repeat=new je(1,1),this.center=new je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Au).x}get height(){return this.source.getSize(Au).y}get depth(){return this.source.getSize(Au).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==cc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Mo:e.x=e.x-Math.floor(e.x);break;case hi:e.x=e.x<0?0:1;break;case To:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Mo:e.y=e.y-Math.floor(e.y);break;case hi:e.y=e.y<0?0:1;break;case To:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=cc;xn.DEFAULT_ANISOTROPY=1;var Lc=class Lc{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*i+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*i+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*i+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=pt(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,a,l=e.elements,u=l[0],c=l[4],y=l[8],h=l[1],m=l[5],g=l[9],x=l[2],p=l[6],d=l[10];if(Math.abs(c-h)<.01&&Math.abs(y-x)<.01&&Math.abs(g-p)<.01){if(Math.abs(c+h)<.1&&Math.abs(y+x)<.1&&Math.abs(g+p)<.1&&Math.abs(u+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(u+1)/2,S=(m+1)/2,A=(d+1)/2,M=(c+h)/4,f=(y+x)/4,T=(g+p)/4;return E>S&&E>A?E<.01?(i=0,s=.707106781,a=.707106781):(i=Math.sqrt(E),s=M/i,a=f/i):S>A?S<.01?(i=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),i=M/s,a=T/s):A<.01?(i=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),i=f/a,s=T/a),this.set(i,s,a,t),this}let _=Math.sqrt((p-g)*(p-g)+(y-x)*(y-x)+(h-c)*(h-c));return Math.abs(_)<.001&&(_=1),this.x=(p-g)/_,this.y=(y-x)/_,this.z=(h-c)/_,this.w=Math.acos((u+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=pt(this.x,e.x,t.x),this.y=pt(this.y,e.y,t.y),this.z=pt(this.z,e.z,t.z),this.w=pt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=pt(this.x,e,t),this.y=pt(this.y,e,t),this.z=pt(this.z,e,t),this.w=pt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(pt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Lc.prototype.isVector4=!0;var Bt=Lc,Co=class extends pi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Bt(0,0,e,t),this.scissorTest=!1,this.viewport=new Bt(0,0,e,t),this.textures=[];let s=i.count;for(let a=0;a<s;a++)this.textures[a]=new xn({width:e,height:t,depth:i.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:Mn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new ia(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends Co{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ja=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ro=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Yt,this.minFilter=Yt,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Jo=class Jo{constructor(e,t,i,s,a,r,o,l,u,c,y,h,m,g,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,a,r,o,l,u,c,y,h,m,g,x,p)}set(e,t,i,s,a,r,o,l,u,c,y,h,m,g,x,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=u,d[6]=c,d[10]=y,d[14]=h,d[3]=m,d[7]=g,d[11]=x,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Hs.setFromMatrixColumn(e,0).length(),a=1/Hs.setFromMatrixColumn(e,1).length(),r=1/Hs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*r,t[9]=i[9]*r,t[10]=i[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,a=e.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(s),u=Math.sin(s),c=Math.cos(a),y=Math.sin(a);if(e.order==="XYZ"){let h=r*c,m=r*y,g=o*c,x=o*y;t[0]=l*c,t[4]=-l*y,t[8]=u,t[1]=m+g*u,t[5]=h-x*u,t[9]=-o*l,t[2]=x-h*u,t[6]=g+m*u,t[10]=r*l}else if(e.order==="YXZ"){let h=l*c,m=l*y,g=u*c,x=u*y;t[0]=h+x*o,t[4]=g*o-m,t[8]=r*u,t[1]=r*y,t[5]=r*c,t[9]=-o,t[2]=m*o-g,t[6]=x+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*c,m=l*y,g=u*c,x=u*y;t[0]=h-x*o,t[4]=-r*y,t[8]=g+m*o,t[1]=m+g*o,t[5]=r*c,t[9]=x-h*o,t[2]=-r*u,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*c,m=r*y,g=o*c,x=o*y;t[0]=l*c,t[4]=g*u-m,t[8]=h*u+x,t[1]=l*y,t[5]=x*u+h,t[9]=m*u-g,t[2]=-u,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,m=r*u,g=o*l,x=o*u;t[0]=l*c,t[4]=x-h*y,t[8]=g*y+m,t[1]=y,t[5]=r*c,t[9]=-o*c,t[2]=-u*c,t[6]=m*y+g,t[10]=h-x*y}else if(e.order==="XZY"){let h=r*l,m=r*u,g=o*l,x=o*u;t[0]=l*c,t[4]=-y,t[8]=u*c,t[1]=h*y+x,t[5]=r*c,t[9]=m*y-g,t[2]=g*y-m,t[6]=o*c,t[10]=x*y+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Fm,e,Om)}lookAt(e,t,i){let s=this.elements;return Rn.subVectors(e,t),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Yi.crossVectors(i,Rn),Yi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Yi.crossVectors(i,Rn)),Yi.normalize(),Gr.crossVectors(Rn,Yi),s[0]=Yi.x,s[4]=Gr.x,s[8]=Rn.x,s[1]=Yi.y,s[5]=Gr.y,s[9]=Rn.y,s[2]=Yi.z,s[6]=Gr.z,s[10]=Rn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,a=this.elements,r=i[0],o=i[4],l=i[8],u=i[12],c=i[1],y=i[5],h=i[9],m=i[13],g=i[2],x=i[6],p=i[10],d=i[14],_=i[3],E=i[7],S=i[11],A=i[15],M=s[0],f=s[4],T=s[8],D=s[12],R=s[1],U=s[5],Y=s[9],L=s[13],V=s[2],Z=s[6],ie=s[10],q=s[14],se=s[3],$=s[7],re=s[11],xe=s[15];return a[0]=r*M+o*R+l*V+u*se,a[4]=r*f+o*U+l*Z+u*$,a[8]=r*T+o*Y+l*ie+u*re,a[12]=r*D+o*L+l*q+u*xe,a[1]=c*M+y*R+h*V+m*se,a[5]=c*f+y*U+h*Z+m*$,a[9]=c*T+y*Y+h*ie+m*re,a[13]=c*D+y*L+h*q+m*xe,a[2]=g*M+x*R+p*V+d*se,a[6]=g*f+x*U+p*Z+d*$,a[10]=g*T+x*Y+p*ie+d*re,a[14]=g*D+x*L+p*q+d*xe,a[3]=_*M+E*R+S*V+A*se,a[7]=_*f+E*U+S*Z+A*$,a[11]=_*T+E*Y+S*ie+A*re,a[15]=_*D+E*L+S*q+A*xe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],u=e[13],c=e[2],y=e[6],h=e[10],m=e[14],g=e[3],x=e[7],p=e[11],d=e[15],_=l*m-u*h,E=o*m-u*y,S=o*h-l*y,A=r*m-u*c,M=r*h-l*c,f=r*y-o*c;return t*(x*_-p*E+d*S)-i*(g*_-p*A+d*M)+s*(g*E-x*A+d*f)-a*(g*S-x*M+p*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],u=e[6],c=e[10];return t*(r*c-o*u)-i*(a*c-o*l)+s*(a*u-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],u=e[7],c=e[8],y=e[9],h=e[10],m=e[11],g=e[12],x=e[13],p=e[14],d=e[15],_=t*o-i*r,E=t*l-s*r,S=t*u-a*r,A=i*l-s*o,M=i*u-a*o,f=s*u-a*l,T=c*x-y*g,D=c*p-h*g,R=c*d-m*g,U=y*p-h*x,Y=y*d-m*x,L=h*d-m*p,V=_*L-E*Y+S*U+A*R-M*D+f*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return e[0]=(o*L-l*Y+u*U)*Z,e[1]=(s*Y-i*L-a*U)*Z,e[2]=(x*f-p*M+d*A)*Z,e[3]=(h*M-y*f-m*A)*Z,e[4]=(l*R-r*L-u*D)*Z,e[5]=(t*L-s*R+a*D)*Z,e[6]=(p*S-g*f-d*E)*Z,e[7]=(c*f-h*S+m*E)*Z,e[8]=(r*Y-o*R+u*T)*Z,e[9]=(i*R-t*Y-a*T)*Z,e[10]=(g*M-x*S+d*_)*Z,e[11]=(y*S-c*M-m*_)*Z,e[12]=(o*D-r*U-l*T)*Z,e[13]=(t*U-i*D+s*T)*Z,e[14]=(x*E-g*A-p*_)*Z,e[15]=(c*A-y*E+h*_)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,a=e.z;return t[0]*=i,t[4]*=s,t[8]*=a,t[1]*=i,t[5]*=s,t[9]*=a,t[2]*=i,t[6]*=s,t[10]*=a,t[3]*=i,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),a=1-i,r=e.x,o=e.y,l=e.z,u=a*r,c=a*o;return this.set(u*r+i,u*o-s*l,u*l+s*o,0,u*o+s*l,c*o+i,c*l-s*r,0,u*l-s*o,c*l+s*r,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,a,r){return this.set(1,i,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,u=a+a,c=r+r,y=o+o,h=a*u,m=a*c,g=a*y,x=r*c,p=r*y,d=o*y,_=l*u,E=l*c,S=l*y,A=i.x,M=i.y,f=i.z;return s[0]=(1-(x+d))*A,s[1]=(m+S)*A,s[2]=(g-E)*A,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(h+d))*M,s[6]=(p+_)*M,s[7]=0,s[8]=(g+E)*f,s[9]=(p-_)*f,s[10]=(1-(h+x))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let r=Hs.set(s[0],s[1],s[2]).length(),o=Hs.set(s[4],s[5],s[6]).length(),l=Hs.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Jn.copy(this);let u=1/r,c=1/o,y=1/l;return Jn.elements[0]*=u,Jn.elements[1]*=u,Jn.elements[2]*=u,Jn.elements[4]*=c,Jn.elements[5]*=c,Jn.elements[6]*=c,Jn.elements[8]*=y,Jn.elements[9]*=y,Jn.elements[10]*=y,t.setFromRotationMatrix(Jn),i.x=r,i.y=o,i.z=l,this}makePerspective(e,t,i,s,a,r,o=On,l=!1){let u=this.elements,c=2*a/(t-e),y=2*a/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),g,x;if(l)g=a/(r-a),x=r*a/(r-a);else if(o===On)g=-(r+a)/(r-a),x=-2*r*a/(r-a);else if(o===Ya)g=-r/(r-a),x=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=h,u[12]=0,u[1]=0,u[5]=y,u[9]=m,u[13]=0,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=-1,u[15]=0,this}makeOrthographic(e,t,i,s,a,r,o=On,l=!1){let u=this.elements,c=2/(t-e),y=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),g,x;if(l)g=1/(r-a),x=r/(r-a);else if(o===On)g=-2/(r-a),x=-(r+a)/(r-a);else if(o===Ya)g=-1/(r-a),x=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return u[0]=c,u[4]=0,u[8]=0,u[12]=h,u[1]=0,u[5]=y,u[9]=0,u[13]=m,u[2]=0,u[6]=0,u[10]=g,u[14]=x,u[3]=0,u[7]=0,u[11]=0,u[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Jo.prototype.isMatrix4=!0;var $t=Jo,Hs=new J,Jn=new $t,Fm=new J(0,0,0),Om=new J(1,1,1),Yi=new J,Gr=new J,Rn=new J,Bh=new $t,Gh=new mi,Zi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],u=s[5],c=s[9],y=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(pt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,u),this._z=0);break;case"YXZ":this._x=Math.asin(-pt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,u)):(this._y=Math.atan2(-y,a),this._z=0);break;case"ZXY":this._x=Math.asin(pt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-y,m),this._z=Math.atan2(-r,u)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-pt(y,-1,1)),Math.abs(y)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,u));break;case"YZX":this._z=Math.asin(pt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,u),this._y=Math.atan2(-y,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-pt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,u),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-c,m),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Bh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Bh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gh.setFromEuler(this),this.setFromQuaternion(Gh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zi.DEFAULT_ORDER="XYZ";var Ka=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},zm=0,Hh=new J,Vs=new mi,ki=new $t,Hr=new J,Ha=new J,Bm=new J,Gm=new mi,Vh=new J(1,0,0),Wh=new J(0,1,0),qh=new J(0,0,1),$h={type:"added"},Hm={type:"removed"},Ws={type:"childadded",child:null},Eu={type:"childremoved",child:null},Iu=!0,Cu=!0,ti=class n extends pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zm++}),this.uuid=vr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new J,t=new Zi,i=new mi,s=new J(1,1,1);function a(){i.setFromEuler(t,!1)}function r(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new $t},normalMatrix:{value:new Ze}}),this.matrix=new $t,this.matrixWorld=new $t,this.matrixAutoUpdate=Iu,this.matrixWorldAutoUpdate=Cu,this.matrixWorldNeedsUpdate=!1,this.layers=new Ka,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Vh,e)}rotateY(e){return this.rotateOnAxis(Wh,e)}rotateZ(e){return this.rotateOnAxis(qh,e)}translateOnAxis(e,t){return Hh.copy(e).applyQuaternion(this.quaternion),this.position.add(Hh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Vh,e)}translateY(e){return this.translateOnAxis(Wh,e)}translateZ(e){return this.translateOnAxis(qh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Hr.copy(e):Hr.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ki.lookAt(Ha,Hr,this.up):ki.lookAt(Hr,Ha,this.up),this.quaternion.setFromRotationMatrix(ki),s&&(ki.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(ki),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?($e("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($h),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null):$e("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Hm),Eu.child=e,this.dispatchEvent(Eu),Eu.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($h),Ws.child=e,this.dispatchEvent(Ws),Ws.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let r=this.children[i].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,Bm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,Gm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*s,a[13]+=i-a[1]*t-a[5]*i-a[9]*s,a[14]+=s-a[2]*t-a[6]*i-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let u=0,c=l.length;u<c;u++){let y=l[u];a(e.shapes,y)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,u=this.material.length;l<u;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),u=r(e.textures),c=r(e.images),y=r(e.shapes),h=r(e.skeletons),m=r(e.animations),g=r(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),u.length>0&&(i.textures=u),c.length>0&&(i.images=c),y.length>0&&(i.shapes=y),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=s,i;function r(o){let l=[];for(let u in o){let c=o[u];delete c.metadata,l.push(c)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu}static set DEFAULT_MATRIX_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Iu=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cu}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){di('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Cu=e}};ti.DEFAULT_UP=new J(0,1,0);var Ui=class extends ti{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vm={type:"move"},sa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ui,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ui,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ui,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,u=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(u&&e.hand){r=!0;for(let x of e.hand.values()){let p=t.getJointPose(x,i),d=this._getHandJoint(u,x);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let c=u.joints["index-finger-tip"],y=u.joints["thumb-tip"],h=c.position.distanceTo(y.position),m=.02,g=.005;u.inputState.pinching&&h>m+g?(u.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!u.inputState.pinching&&h<=m-g&&(u.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vm)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),u!==null&&(u.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ui;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Vd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Ru(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var tt=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=km(e,1),t=pt(t,0,1),i=pt(i,0,1),t===0)this.r=this.g=this.b=i;else{let a=i<=.5?i*(1+t):i+t-i*t,r=2*i-a;this.r=Ru(r,a,e+1/3),this.g=Ru(r,a,e),this.b=Ru(r,a,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(a){a!==void 0&&parseFloat(a)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=Vd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Fi(e.r),this.g=Fi(e.g),this.b=Fi(e.b),this}copyLinearToSRGB(e){return this.r=ea(e.r),this.g=ea(e.g),this.b=ea(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return lt.workingToColorSpace(bn.copy(this),e),Math.round(pt(bn.r*255,0,255))*65536+Math.round(pt(bn.g*255,0,255))*256+Math.round(pt(bn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(bn.copy(this),t);let i=bn.r,s=bn.g,a=bn.b,r=Math.max(i,s,a),o=Math.min(i,s,a),l,u,c=(o+r)/2;if(o===r)l=0,u=0;else{let y=r-o;switch(u=c<=.5?y/(r+o):y/(2-r-o),r){case i:l=(s-a)/y+(s<a?6:0);break;case s:l=(a-i)/y+2;break;case a:l=(i-s)/y+4;break}l/=6}return e.h=l,e.s=u,e.l=c,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=Pn){lt.workingToColorSpace(bn.copy(this),e);let t=bn.r,i=bn.g,s=bn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Kn),this.setHSL(Kn.h+e,Kn.s+t,Kn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Kn),e.getHSL(ms),Kn.s===0&&(Kn.h=ms.h),ms.s===0&&(ms.h=Kn.h);let i=_u(Kn.h,ms.h,t),s=_u(Kn.s,ms.s,t),a=_u(Kn.l,ms.l,t);return this.setHSL(i,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*s,this.g=a[1]*t+a[4]*i+a[7]*s,this.b=a[2]*t+a[5]*i+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new tt;tt.NAMES=Vd;var xs=class extends ti{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Zn=new J,Pi=new J,ku=new J,Li=new J,qs=new J,$s=new J,Xh=new J,Pu=new J,Lu=new J,Nu=new J,Du=new Bt,Uu=new Bt,Fu=new Bt,Za=class n{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Zn.subVectors(e,t),s.cross(Zn);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,i,s,a){Zn.subVectors(s,t),Pi.subVectors(i,t),ku.subVectors(e,t);let r=Zn.dot(Zn),o=Zn.dot(Pi),l=Zn.dot(ku),u=Pi.dot(Pi),c=Pi.dot(ku),y=r*u-o*o;if(y===0)return a.set(0,0,0),null;let h=1/y,m=(u*l-o*c)*h,g=(r*c-o*l)*h;return a.set(1-m-g,g,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(e,t,i,s,a,r,o,l){return this.getBarycoord(e,t,i,s,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(e,t,i,s,a,r){return Du.setScalar(0),Uu.setScalar(0),Fu.setScalar(0),Du.fromBufferAttribute(e,t),Uu.fromBufferAttribute(e,i),Fu.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Du,a.x),r.addScaledVector(Uu,a.y),r.addScaledVector(Fu,a.z),r}static isFrontFacing(e,t,i,s){return Zn.subVectors(i,t),Pi.subVectors(e,t),Zn.cross(Pi).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Zn.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),Zn.cross(Pi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,a){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,a)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,a=this.c,r,o;qs.subVectors(s,i),$s.subVectors(a,i),Pu.subVectors(e,i);let l=qs.dot(Pu),u=$s.dot(Pu);if(l<=0&&u<=0)return t.copy(i);Lu.subVectors(e,s);let c=qs.dot(Lu),y=$s.dot(Lu);if(c>=0&&y<=c)return t.copy(s);let h=l*y-c*u;if(h<=0&&l>=0&&c<=0&&l-c>0)return r=l/(l-c),t.copy(i).addScaledVector(qs,r);Nu.subVectors(e,a);let m=qs.dot(Nu),g=$s.dot(Nu);if(g>=0&&m<=g)return t.copy(a);let x=m*u-l*g;if(x<=0&&u>=0&&g<=0)return o=u/(u-g),t.copy(i).addScaledVector($s,o);let p=c*g-m*y;if(p<=0&&y-c>=0&&m-g>=0)return Xh.subVectors(a,s),o=(y-c)/(y-c+(m-g)),t.copy(s).addScaledVector(Xh,o);let d=1/(p+x+h);return r=x*d,o=h*d,t.copy(i).addScaledVector(qs,r).addScaledVector($s,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Qi=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,Qn):Qn.fromBufferAttribute(a,r),Qn.applyMatrix4(e.matrixWorld),this.expandByPoint(Qn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Vr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Vr.copy(i.boundingBox)),Vr.applyMatrix4(e.matrixWorld),this.union(Vr)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Qn),Qn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Va),Wr.subVectors(this.max,Va),Xs.subVectors(e.a,Va),Ys.subVectors(e.b,Va),js.subVectors(e.c,Va),!Ou(Wm,Xs,Ys,js,Wr)))return!1;ji.subVectors(Ys,Xs),Ji.subVectors(js,Ys),gs.subVectors(Xs,js);let t=[0,-ji.z,ji.y,0,-Ji.z,Ji.y,0,-gs.z,gs.y,ji.z,0,-ji.x,Ji.z,0,-Ji.x,gs.z,0,-gs.x,-ji.y,ji.x,0,-Ji.y,Ji.x,0,-gs.y,gs.x,0];return Ou(t,Xs,Ys,js,Wr)?(qr.crossVectors(ji,Ji),t=[qr.x,qr.y,qr.z],Ou(t,Xs,Ys,js,Wr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ni[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ni[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ni[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ni[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ni[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ni[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ni[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ni[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ni),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ni=[new J,new J,new J,new J,new J,new J,new J,new J],Qn=new J,Vr=new Qi,Xs=new J,Ys=new J,js=new J,ji=new J,Ji=new J,gs=new J,Va=new J,Wr=new J,qr=new J,ys=new J,Wm=[1,0,0,0,1,0,0,0,1];function Ou(n,e,t,i,s){for(let a=0,r=n.length-3;a<=r;a+=3){ys.fromArray(n,a);let o=s.x*Math.abs(ys.x)+s.y*Math.abs(ys.y)+s.z*Math.abs(ys.z),l=e.dot(ys),u=t.dot(ys),c=i.dot(ys);if(Math.max(-Math.max(l,u,c),Math.min(l,u,c))>o)return!1}return!0}var tn=new J,$r=new je,qm=0,Xt=class extends pi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:qm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Od,this.updateRanges=[],this.gpuType=Hn,this.version=0,this._normalizationScale=e!==void 0?Tc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$r.fromBufferAttribute(this,t),$r.applyMatrix3(e),this.setXY(t,$r.x,$r.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix3(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyMatrix4(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.applyNormalMatrix(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)tn.fromBufferAttribute(this,t),tn.transformDirection(e),this.setXYZ(t,tn.x,tn.y,tn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Pm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Lm(e,this.array)}};var Qa=class extends Xt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var er=class extends Xt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var zn=class extends Xt{constructor(e,t,i){super(new Float32Array(e),t,i)}},$m=new Qi,Wa=new J,zu=new J,_s=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):$m.setFromPoints(e).getCenter(i);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Wa.subVectors(e,this.center);let t=Wa.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Wa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(zu.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Wa.copy(e.center).add(zu)),this.expandByPoint(Wa.copy(e.center).sub(zu))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Xm=0,Fn=new $t,Bu=new ti,Js=new J,kn=new Qi,qa=new Qi,ui=new J,Xr=new J,Yr=new J,Tn=class n extends pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Xm++}),this.uuid=vr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Im(e)?er:Qa)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let a=new Ze().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Fn.makeRotationFromQuaternion(e),this.applyMatrix4(Fn),this}rotateX(e){return Fn.makeRotationX(e),this.applyMatrix4(Fn),this}rotateY(e){return Fn.makeRotationY(e),this.applyMatrix4(Fn),this}rotateZ(e){return Fn.makeRotationZ(e),this.applyMatrix4(Fn),this}translate(e,t,i){return Fn.makeTranslation(e,t,i),this.applyMatrix4(Fn),this}scale(e,t,i){return Fn.makeScale(e,t,i),this.applyMatrix4(Fn),this}lookAt(e){return Bu.lookAt(e),Bu.updateMatrix(),this.applyMatrix4(Bu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new zn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let a=t[i];kn.setFromBufferAttribute(a),this.morphTargetsRelative?(Xr.addVectors(this.boundingBox.min,kn.min),Yr.addVectors(this.boundingBox.max,kn.max),this.boundingBox.expandByPoint(Xr),this.boundingBox.expandByPoint(Yr)):(this.boundingBox.expandByPoint(kn.min),this.boundingBox.expandByPoint(kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&$e('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _s);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){$e("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let i=this.boundingSphere.center;if(kn.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xr.addVectors(kn.min,qa.min),Yr.addVectors(kn.max,qa.max),kn.expandByPoint(Xr),kn.expandByPoint(Yr)):(kn.expandByPoint(qa.min),kn.expandByPoint(qa.max))}kn.getCenter(i);let s=0;for(let a=0,r=e.count;a<r;a++)ui.fromBufferAttribute(e,a),s=Math.max(s,i.distanceToSquared(ui));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let u=0,c=o.count;u<c;u++)ui.fromBufferAttribute(o,u),l&&(Js.fromBufferAttribute(e,u),ui.add(Js)),s=Math.max(s,i.distanceToSquared(ui))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&$e('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){$e("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==i.count)&&(r=new Xt(new Float32Array(4*i.count),4),this.setAttribute("tangent",r));let o=[],l=[],u=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new J,l[D]=new J;let c=new J,y=new J,h=new J,m=new je,g=new je,x=new je,p=new J,d=new J;function _(D,R,U){u[D]=u[R]=u[U]=1,c.fromBufferAttribute(i,D),y.fromBufferAttribute(i,R),h.fromBufferAttribute(i,U),m.fromBufferAttribute(a,D),g.fromBufferAttribute(a,R),x.fromBufferAttribute(a,U),y.sub(c),h.sub(c),g.sub(m),x.sub(m);let Y=1/(g.x*x.y-x.x*g.y);isFinite(Y)&&(p.copy(y).multiplyScalar(x.y).addScaledVector(h,-g.y).multiplyScalar(Y),d.copy(h).multiplyScalar(g.x).addScaledVector(y,-x.x).multiplyScalar(Y),o[D].add(p),o[R].add(p),o[U].add(p),l[D].add(d),l[R].add(d),l[U].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,R=E.length;D<R;++D){let U=E[D],Y=U.start,L=U.count;for(let V=Y,Z=Math.min(e.count,Y+L);V<Z;V+=3)_(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new J,A=new J,M=new J,f=new J;function T(D){M.fromBufferAttribute(s,D),f.copy(M);let R=o[D];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),A.crossVectors(f,R);let Y=A.dot(l[D])<0?-1:1;r.setXYZW(D,S.x,S.y,S.z,Y)}for(let D=0,R=i.count;D<R;++D)u[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new J,a=new J,r=new J,o=new J,l=new J,u=new J,c=new J,y=new J;if(e)for(let h=0,m=e.count;h<m;h+=3){let g=e.getX(h+0),x=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,g),a.fromBufferAttribute(t,x),r.fromBufferAttribute(t,p),c.subVectors(r,a),y.subVectors(s,a),c.cross(y),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),u.fromBufferAttribute(i,p),o.add(c),l.add(c),u.add(c),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,u.x,u.y,u.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),c.subVectors(r,a),y.subVectors(s,a),c.cross(y),i.setXYZ(h+0,c.x,c.y,c.z),i.setXYZ(h+1,c.x,c.y,c.z),i.setXYZ(h+2,c.x,c.y,c.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ui.fromBufferAttribute(e,t),ui.normalize(),e.setXYZ(t,ui.x,ui.y,ui.z)}toNonIndexed(){function e(o,l){let u=o.array,c=o.itemSize,y=o.normalized,h=new u.constructor(l.length*c),m=0,g=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?m=l[x]*o.data.stride+o.offset:m=l[x]*c;for(let d=0;d<c;d++)h[g++]=u[m++]}return new Xt(h,c,y)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],u=e(l,i);t.setAttribute(o,u)}let a=this.morphAttributes;for(let o in a){let l=[],u=a[o];for(let c=0,y=u.length;c<y;c++){let h=u[c],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let u=r[o];t.addGroup(u.start,u.count,u.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let u in l)l[u]!==void 0&&(e[u]=l[u]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let u=i[l];e.data.attributes[l]=u.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let u=this.morphAttributes[l],c=[];for(let y=0,h=u.length;y<h;y++){let m=u[y];c.push(m.toJSON(e.data))}c.length>0&&(s[l]=c,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let u in s){let c=s[u];this.setAttribute(u,c.clone(t))}let a=e.morphAttributes;for(let u in a){let c=[],y=a[u];for(let h=0,m=y.length;h<m;h++)c.push(y[h].clone(t));this.morphAttributes[u]=c}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let u=0,c=r.length;u<c;u++){let y=r[u];this.addGroup(y.start,y.count,y.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Gu=new J,Ym=new J,jm=new Ze,ei=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Gu.subVectors(i,t).cross(Ym.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Gu),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||jm.getNormalMatrix(e),s=this.coplanarPoint(Gu).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Jm=0,es=class extends pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jm++}),this.uuid=vr(),this.name="",this.type="Material",this.blending=la,this.side=ss,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=ur,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=ta,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=go,this.stencilZFail=go,this.stencilZPass=go,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ei().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new je().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let a=0;a!==s;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Di=new J,Hu=new J,jr=new J,Jr=new J,tr=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Di)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Di.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Di.copy(this.origin).addScaledVector(this.direction,t),Di.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Hu.copy(e).add(t).multiplyScalar(.5),jr.copy(t).sub(e).normalize(),Jr.copy(this.origin).sub(Hu);let a=e.distanceTo(t)*.5,r=-this.direction.dot(jr),o=Jr.dot(this.direction),l=-Jr.dot(jr),u=Jr.lengthSq(),c=Math.abs(1-r*r),y,h,m,g;if(c>0)if(y=r*l-o,h=r*o-l,g=a*c,y>=0)if(h>=-g)if(h<=g){let x=1/c;y*=x,h*=x,m=y*(y+r*h+2*o)+h*(r*y+h+2*l)+u}else h=a,y=Math.max(0,-(r*h+o)),m=-y*y+h*(h+2*l)+u;else h=-a,y=Math.max(0,-(r*h+o)),m=-y*y+h*(h+2*l)+u;else h<=-g?(y=Math.max(0,-(-r*a+o)),h=y>0?-a:Math.min(Math.max(-a,-l),a),m=-y*y+h*(h+2*l)+u):h<=g?(y=0,h=Math.min(Math.max(-a,-l),a),m=h*(h+2*l)+u):(y=Math.max(0,-(r*a+o)),h=y>0?a:Math.min(Math.max(-a,-l),a),m=-y*y+h*(h+2*l)+u);else h=r>0?-a:a,y=Math.max(0,-(r*h+o)),m=-y*y+h*(h+2*l)+u;return i&&i.copy(this.origin).addScaledVector(this.direction,y),s&&s.copy(Hu).addScaledVector(jr,h),m}intersectSphere(e,t){if(e.radius<0)return null;Di.subVectors(e.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,a,r,o,l,u=1/this.direction.x,c=1/this.direction.y,y=1/this.direction.z,h=this.origin;return u>=0?(i=(e.min.x-h.x)*u,s=(e.max.x-h.x)*u):(i=(e.max.x-h.x)*u,s=(e.min.x-h.x)*u),c>=0?(a=(e.min.y-h.y)*c,r=(e.max.y-h.y)*c):(a=(e.max.y-h.y)*c,r=(e.min.y-h.y)*c),i>r||a>s||((a>i||isNaN(i))&&(i=a),(r<s||isNaN(s))&&(s=r),y>=0?(o=(e.min.z-h.z)*y,l=(e.max.z-h.z)*y):(o=(e.max.z-h.z)*y,l=(e.min.z-h.z)*y),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Di)!==null}intersectTriangle(e,t,i,s,a){let r=this.origin,o=this.direction,l=o.x,u=o.y,c=o.z,y=e.x-r.x,h=e.y-r.y,m=e.z-r.z,g=t.x-r.x,x=t.y-r.y,p=t.z-r.z,d=i.x-r.x,_=i.y-r.y,E=i.z-r.z,S=Math.abs(l),A=Math.abs(u),M=Math.abs(c),f,T,D,R,U,Y,L,V,Z,ie,q,se;if(S>=A&&S>=M?(D=l,Y=y,Z=g,se=d,l>=0?(f=u,T=c,R=h,U=m,L=x,V=p,ie=_,q=E):(f=c,T=u,R=m,U=h,L=p,V=x,ie=E,q=_)):A>=M?(D=u,Y=h,Z=x,se=_,u>=0?(f=c,T=l,R=m,U=y,L=p,V=g,ie=E,q=d):(f=l,T=c,R=y,U=m,L=g,V=p,ie=d,q=E)):(D=c,Y=m,Z=p,se=E,c>=0?(f=l,T=u,R=y,U=h,L=g,V=x,ie=d,q=_):(f=u,T=l,R=h,U=y,L=x,V=g,ie=_,q=d)),D===0)return null;let $=f/D,re=T/D,xe=1/D,te=R-$*Y,Fe=U-re*Y,Q=L-$*Z,ye=V-re*Z,Ae=ie-$*se,Le=q-re*se,we=Ae*ye-Le*Q,Xe=te*Le-Fe*Ae,Rt=Q*Fe-ye*te;if(s){if(we<0||Xe<0||Rt<0)return null}else if((we<0||Xe<0||Rt<0)&&(we>0||Xe>0||Rt>0))return null;let Me=we+Xe+Rt;if(Me===0)return null;let Ke=xe*(we*Y+Xe*Z+Rt*se);return(Me>0?Ke<0:Ke>0)?null:this.at(Ke/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ko=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Yh=new $t,vs=new tr,Kr=new _s,jh=new J,Zr=new J,Qr=new J,eo=new J,Jh=new J,Kh=new J,Zh=new J,to=new je,no=new je,io=new je,Vu=new Bt,so=new Bt,Qh=new J,ao=new J,rn=class extends ti{constructor(e=new Tn,t=new ko){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){so.setScalar(0);for(let u=0,c=r.length;u<c;u++){let y=l[u];y!==0&&(Vu.fromBufferAttribute(r[u],t),o?so.addScaledVector(Vu,y):so.addScaledVector(Vu.sub(i),y))}i.add(so)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(a),vs.copy(e.ray).recast(e.near),!(Kr.containsPoint(vs.origin)===!1&&(vs.intersectSphere(Kr,jh)===null||vs.origin.distanceToSquared(jh)>(e.far-e.near)**2))&&(Yh.copy(a).invert(),vs.copy(e.ray).applyMatrix4(Yh),!(i.boundingBox!==null&&vs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,vs)))}_computeIntersections(e,t,i){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,u=a.attributes.uv,c=a.attributes.uv1,y=a.attributes.normal,h=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let p=h[g],d=r[p.materialIndex],_=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=_,A=E;S<A;S+=3){let M=o.getX(S),f=o.getX(S+1),T=o.getX(S+2);s=ro(this,d,e,i,u,c,y,M,f,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(o.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let _=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=ro(this,r,e,i,u,c,y,_,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,x=h.length;g<x;g++){let p=h[g],d=r[p.materialIndex],_=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=_,A=E;S<A;S+=3){let M=S,f=S+1,T=S+2;s=ro(this,d,e,i,u,c,y,M,f,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let g=Math.max(0,m.start),x=Math.min(l.count,m.start+m.count);for(let p=g,d=x;p<d;p+=3){let _=p,E=p+1,S=p+2;s=ro(this,r,e,i,u,c,y,_,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Km(n,e,t,i,s,a,r,o){let l;if(e.side===An?l=i.intersectTriangle(r,a,s,!0,o):l=i.intersectTriangle(s,a,r,e.side===ss,o),l===null)return null;ao.copy(o),ao.applyMatrix4(n.matrixWorld);let u=t.ray.origin.distanceTo(ao);return u<t.near||u>t.far?null:{distance:u,point:ao.clone(),object:n}}function ro(n,e,t,i,s,a,r,o,l,u){n.getVertexAttribute("position",o,Zr),n.getVertexAttribute("position",l,Qr),n.getVertexAttribute("position",u,eo);let c=Km(n,e,t,i,Zr,Qr,eo,Qh);if(c){let y=new J;Za.getBarycoord(Qh,Zr,Qr,eo,y),s&&(n.getVertexAttribute("uv",o,to),n.getVertexAttribute("uv",l,no),n.getVertexAttribute("uv",u,io),c.uv=new je().addScaledVector(to,y.x).addScaledVector(no,y.y).addScaledVector(io,y.z)),a&&(n.getVertexAttribute("uv1",o,to),n.getVertexAttribute("uv1",l,no),n.getVertexAttribute("uv1",u,io),c.uv1=new je().addScaledVector(to,y.x).addScaledVector(no,y.y).addScaledVector(io,y.z)),r&&(n.getVertexAttribute("normal",o,Jh),n.getVertexAttribute("normal",l,Kh),n.getVertexAttribute("normal",u,Zh),c.normal=new J().addScaledVector(Jh,y.x).addScaledVector(Kh,y.y).addScaledVector(Zh,y.z),c.normal.dot(i.direction)>0&&c.normal.multiplyScalar(-1));let h={a:o,b:l,c:u,normal:new J,materialIndex:0};Za.getNormal(Zr,Qr,eo,h.normal),c.face=h,c.barycoord=y}return c}var Po=class extends xn{constructor(e=null,t=1,i=1,s,a,r,o,l,u=Yt,c=Yt,y,h){super(null,r,o,l,u,c,s,a,y,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bs=new _s,Zm=new je(.5,.5),oo=new J,Ss=class{constructor(e=new ei,t=new ei,i=new ei,s=new ei,a=new ei,r=new ei){this.planes=[e,t,i,s,a,r]}set(e,t,i,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],u=a[3],c=a[4],y=a[5],h=a[6],m=a[7],g=a[8],x=a[9],p=a[10],d=a[11],_=a[12],E=a[13],S=a[14],A=a[15];if(s[0].setComponents(u-r,m-c,d-g,A-_).normalize(),s[1].setComponents(u+r,m+c,d+g,A+_).normalize(),s[2].setComponents(u+o,m+y,d+x,A+E).normalize(),s[3].setComponents(u-o,m-y,d-x,A-E).normalize(),i)s[4].setComponents(l,h,p,S).normalize(),s[5].setComponents(u-l,m-h,d-p,A-S).normalize();else if(s[4].setComponents(u-l,m-h,d-p,A-S).normalize(),t===On)s[5].setComponents(u+l,m+h,d+p,A+S).normalize();else if(t===Ya)s[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bs)}intersectsSprite(e){bs.center.set(0,0,0);let t=Zm.distanceTo(e.center);return bs.radius=.7071067811865476+t,bs.applyMatrix4(e.matrixWorld),this.intersectsSphere(bs)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(oo.x=s.normal.x>0?e.max.x:e.min.x,oo.y=s.normal.y>0?e.max.y:e.min.y,oo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(oo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ed=new $t,Lo=class n{constructor(){this.coordinateSystem=On,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];ed.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ss),i[s].setFromProjectionMatrix(ed,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new Ss),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var No=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new tt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},td=new $t,Yu=new tr,lo=new _s,uo=new J,nr=class extends ti{constructor(e=new Tn,t=new No){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(s),lo.radius+=a,e.ray.intersectsSphere(lo)===!1)return;td.copy(s).invert(),Yu.copy(e.ray).applyMatrix4(td);let o=a/s.getMaxScaleOnAxis(),l=o*o,u=i.index,y=i.attributes.position;if(u!==null){let h=Math.max(0,r.start),m=Math.min(u.count,r.start+r.count);for(let g=h,x=m;g<x;g++){let p=u.getX(g);uo.fromBufferAttribute(y,p),nd(uo,p,l,s,e,t,this)}}else{let h=Math.max(0,r.start),m=Math.min(y.count,r.start+r.count);for(let g=h,x=m;g<x;g++)uo.fromBufferAttribute(y,g),nd(uo,g,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function nd(n,e,t,i,s,a,r){let o=Yu.distanceSqToPoint(n);if(o<t){let l=new J;Yu.closestPointToPoint(n,l),l.applyMatrix4(i);let u=s.ray.origin.distanceTo(l);if(u<s.near||u>s.far)return;a.push({distance:u,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var ir=class extends xn{constructor(e=[],t=zi,i,s,a,r,o,l,u,c){super(e,t,i,s,a,r,o,l,u,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Oi=class extends xn{constructor(e,t,i=ni,s,a,r,o=Yt,l=Yt,u,c=fi,y=1){if(c!==fi&&c!==vi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:y};super(h,s,a,r,o,l,c,i,u),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ia(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},sr=class extends Oi{constructor(e,t=ni,i=zi,s,a,r=Yt,o=Yt,l,u=fi){let c={width:e,height:e,depth:1},y=[c,c,c,c,c,c];super(e,e,t,i,s,a,r,o,l,u),this.image=y,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},ar=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},aa=class n extends Tn{constructor(e=1,t=1,i=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],u=[],c=[],y=[],h=0,m=0;g("z","y","x",-1,-1,i,t,e,r,a,0),g("z","y","x",1,-1,i,t,-e,r,a,1),g("x","z","y",1,1,e,i,t,s,r,2),g("x","z","y",1,-1,e,i,-t,s,r,3),g("x","y","z",1,-1,e,t,i,s,a,4),g("x","y","z",-1,-1,e,t,-i,s,a,5),this.setIndex(l),this.setAttribute("position",new zn(u,3)),this.setAttribute("normal",new zn(c,3)),this.setAttribute("uv",new zn(y,2));function g(x,p,d,_,E,S,A,M,f,T,D){let R=S/f,U=A/T,Y=S/2,L=A/2,V=M/2,Z=f+1,ie=T+1,q=0,se=0,$=new J;for(let re=0;re<ie;re++){let xe=re*U-L;for(let te=0;te<Z;te++){let Fe=te*R-Y;$[x]=Fe*_,$[p]=xe*E,$[d]=V,u.push($.x,$.y,$.z),$[x]=0,$[p]=0,$[d]=M>0?1:-1,c.push($.x,$.y,$.z),y.push(te/f),y.push(1-re/T),q+=1}}for(let re=0;re<T;re++)for(let xe=0;xe<f;xe++){let te=h+xe+Z*re,Fe=h+xe+Z*(re+1),Q=h+(xe+1)+Z*(re+1),ye=h+(xe+1)+Z*re;l.push(te,Fe,ye),l.push(Fe,Q,ye),se+=6}o.addGroup(m,se,D),m+=se,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var gi=class n extends Tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(i),l=Math.floor(s),u=o+1,c=l+1,y=e/o,h=t/l,m=[],g=[],x=[],p=[];for(let d=0;d<c;d++){let _=d*h-r;for(let E=0;E<u;E++){let S=E*y-a;g.push(S,-_,0),x.push(0,0,1),p.push(E/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<o;_++){let E=_+u*d,S=_+u*(d+1),A=_+1+u*(d+1),M=_+1+u*d;m.push(E,S,M),m.push(S,A,M)}this.setIndex(m),this.setAttribute("position",new zn(g,3)),this.setAttribute("normal",new zn(x,3)),this.setAttribute("uv",new zn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function Es(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(id(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(id(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][i]=a}else e[t][i]=s.slice();else e[t][i]=s}}return e}function Sn(n){let e={};for(let t=0;t<n.length;t++){let i=Es(n[t]);for(let s in i)e[s]=i[s]}return e}function id(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Qm(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ac(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var Wd={clone:Es,merge:Sn},eg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Bn=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eg,this.fragmentShader=tg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Es(e.uniforms),this.uniformsGroups=Qm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(s.value);break;case"v2":this.uniforms[i].value=new je().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Bt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Ze().fromArray(s.value);break;case"m4":this.uniforms[i].value=new $t().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Do=class extends Bn{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Uo=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Fo=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ks(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function co(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var ts=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],a=t[i-1];n:{e:{let r;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<a)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=s,s=t[++i],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=a,a=t[--i-1],e>=a)break e}r=i,i=0;break t}break n}for(;i<r;){let o=i+r>>>1;e<t[o]?r=o:i=o+1}if(s=t[i],a=t[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,s)}return this.interpolate_(i,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=i[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Oo=class extends ts{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:qu,endingEnd:qu}}intervalChanged_(e,t,i){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case $u:a=e,o=2*t-i;break;case Xu:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case $u:r=e,l=2*i-t;break;case Xu:r=1,l=i+s[1]-s[0];break;default:r=e-1,l=t}let u=(i-t)*.5,c=this.valueSize;this._weightPrev=u/(t-o),this._weightNext=u/(l-i),this._offsetPrev=a*c,this._offsetNext=r*c}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this._offsetPrev,y=this._offsetNext,h=this._weightPrev,m=this._weightNext,g=(i-t)/(s-t),x=g*g,p=x*g,d=-h*p+2*h*x-h*g,_=(1+h)*p+(-1.5-2*h)*x+(-.5+h)*g+1,E=(-1-m)*p+(1.5+m)*x+.5*g,S=m*p-m*x;for(let A=0;A!==o;++A)a[A]=d*r[c+A]+_*r[u+A]+E*r[l+A]+S*r[y+A];return a}},zo=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=(i-t)/(s-t),y=1-c;for(let h=0;h!==o;++h)a[h]=r[u+h]*y+r[l+h]*c;return a}},Bo=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Go=class extends ts{interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,u=l-o,c=this.inTangents,y=this.outTangents;if(!c||!y){let g=(i-t)/(s-t),x=1-g;for(let p=0;p!==o;++p)a[p]=r[u+p]*x+r[l+p]*g;return a}let h=o*2,m=e-1;for(let g=0;g!==o;++g){let x=r[u+g],p=r[l+g],d=m*h+g*2,_=y[d],E=y[d+1],S=e*h+g*2,A=c[S],M=c[S+1],f=ig(i,t,_,A,s);a[g]=qd(f,x,E,M,p)}return a}};function qd(n,e,t,i,s){let a=1-n;return a*a*a*e+3*a*a*n*t+3*a*n*n*i+n*n*n*s}function ng(n,e,t,i,s){let a=1-n;return 3*a*a*(t-e)+6*a*n*(i-t)+3*n*n*(s-i)}function ig(n,e,t,i,s){let a=(n-e)/(s-e);for(let r=0;r<8;r++){let o=qd(a,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=ng(a,e,t,i,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ks(t,this.TimeBufferType),this.values=Ks(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ks(e.times,Array),values:Ks(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),co(e.settings)&&(i.settings={inTangents:Ks(e.settings.inTangents,Array),outTangents:Ks(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Bo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new zo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Go(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case $a:t=this.InterpolantFactoryMethodDiscrete;break;case Ao:t=this.InterpolantFactoryMethodLinear;break;case mo:t=this.InterpolantFactoryMethodSmooth;break;case Wu:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ye("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $a;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return mo;case this.InterpolantFactoryMethodBezier:return Wu}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;co(this.settings)&&(sd(this.settings.inTangents,e),sd(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;co(this.settings)&&(ad(this.settings.inTangents,e),ad(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,a=0,r=s-1;for(;a!==s&&i[a]<e;)++a;for(;r!==-1&&i[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&($e("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,a=i.length;a===0&&($e("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){$e("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){$e("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&Rm(s))for(let o=0,l=s.length;o!==l;++o){let u=s[o];if(isNaN(u)){$e("KeyframeTrack: Value is not a valid number.",this,o,u),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===mo,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,u=e[o],c=e[o+1];if(u!==c&&(o!==1||u!==e[0]))if(s)l=!0;else{let y=o*i,h=y-i,m=y+i;for(let g=0;g!==i;++g){let x=t[y+g];if(x!==t[h+g]||x!==t[m+g]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let y=o*i,h=r*i;for(let m=0;m!==i;++m)t[h+m]=t[y+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*i,l=r*i,u=0;u!==i;++u)t[l+u]=t[o+u];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,co(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function sd(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function ad(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=Ao;var ns=class extends Ln{constructor(e,t,i){super(e,t,i)}};ns.prototype.ValueTypeName="bool";ns.prototype.ValueBufferType=Array;ns.prototype.DefaultInterpolation=$a;ns.prototype.InterpolantFactoryMethodLinear=void 0;ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Ho.prototype.ValueTypeName="color";var Vo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Vo.prototype.ValueTypeName="number";var Wo=class extends ts{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),u=e*o;for(let c=u+o;u!==c;u+=4)mi.slerpFlat(a,0,r,u-o,r,u,l);return a}},rr=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Wo(this.times,this.values,this.getValueSize(),e)}};rr.prototype.ValueTypeName="quaternion";rr.prototype.InterpolantFactoryMethodSmooth=void 0;var is=class extends Ln{constructor(e,t,i){super(e,t,i)}};is.prototype.ValueTypeName="string";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=$a;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var qo=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};qo.prototype.ValueTypeName="vector";var $o=class{constructor(e,t,i){let s=this,a=!1,r=0,o=0,l,u=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(c){o++,a===!1&&s.onStart!==void 0&&s.onStart(c,r,o),a=!0},this.itemEnd=function(c){r++,s.onProgress!==void 0&&s.onProgress(c,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return c=c.normalize("NFC"),l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,y){return u.push(c,y),this},this.removeHandler=function(c){let y=u.indexOf(c);return y!==-1&&u.splice(y,2),this},this.getHandler=function(c){for(let y=0,h=u.length;y<h;y+=2){let m=u[y],g=u[y+1];if(m.global&&(m.lastIndex=0),m.test(c))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},$d=new $o,Xo=class{constructor(e){this.manager=e!==void 0?e:$d,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,a){i.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Xo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ho=new J,fo=new mi,ci=new J,or=class extends ti{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new $t,this.projectionMatrix=new $t,this.projectionMatrixInverse=new $t,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ho,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,ci.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ho,fo,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ho,fo,ci.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ki=new J,rd=new je,od=new je,wn=class extends or{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(xu*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Eo*2*Math.atan(Math.tan(xu*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z),Ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ki.x,Ki.y).multiplyScalar(-e/Ki.z)}getViewSize(e,t){return this.getViewBounds(e,rd,od),t.subVectors(od,rd)}setViewOffset(e,t,i,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(xu*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,u=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*i/u,s*=r.width/l,i*=r.height/u}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Yo=class extends or{constructor(e=-1,t=1,i=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=i-e,r=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let u=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=u*this.view.offsetX,r=a+u*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Zs=-90,Qs=1,ra=class extends ti{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Zs,Qs,e,t);s.layers=this.layers,this.add(s);let a=new wn(Zs,Qs,e,t);a.layers=this.layers,this.add(a);let r=new wn(Zs,Qs,e,t);r.layers=this.layers,this.add(r);let o=new wn(Zs,Qs,e,t);o.layers=this.layers,this.add(o);let l=new wn(Zs,Qs,e,t);l.layers=this.layers,this.add(l);let u=new wn(Zs,Qs,e,t);u.layers=this.layers,this.add(u)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,a,r,o,l]=t;for(let u of t)this.remove(u);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ya)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let u of t)this.add(u),u.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,u,c]=this.children,y=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),i.texture.mipmapsAutoUpdate=x,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(y,h,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},jo=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Ec="\\[\\]\\.:\\/",sg=new RegExp("["+Ec+"]","g"),Ic="[^"+Ec+"]",ag="[^"+Ec.replace("\\.","")+"]",rg=/((?:WC+[\/:])*)/.source.replace("WC",Ic),og=/(WCOD+)?/.source.replace("WCOD",ag),lg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ic),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ic),cg=new RegExp("^"+rg+og+lg+ug+"$"),hg=["material","materials","bones","map"],po=["__proto__","constructor","prototype"],ju=class{constructor(e,t,i){let s=i||zt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=i.length;s!==a;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},zt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sg,"")}static parseTrackName(e){let t=cg.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=i.nodeName.substring(s+1);hg.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,a=i.length;s!==a;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(po.includes(i)||po.includes(t.objectIndex)||po.includes(s)||po.includes(a)){$e("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let u=t.objectIndex;switch(i){case"materials":if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){$e("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){$e("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===u){u=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){$e("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){$e("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){$e("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(u!==void 0){if(e[u]===void 0){$e("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[u]}}let r=e[s];if(r===void 0){let u=t.nodeName;$e("PropertyBinding: Trying to update property for track: "+u+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){$e("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){$e("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};zt.Composite=ju;zt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};zt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};zt.prototype.GetterByBindingType=[zt.prototype._getValue_direct,zt.prototype._getValue_array,zt.prototype._getValue_arrayElement,zt.prototype._getValue_toArray];zt.prototype.SetterByBindingTypeAndVersioning=[[zt.prototype._setValue_direct,zt.prototype._setValue_direct_setNeedsUpdate,zt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_array,zt.prototype._setValue_array_setNeedsUpdate,zt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_arrayElement,zt.prototype._setValue_arrayElement_setNeedsUpdate,zt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[zt.prototype._setValue_fromArray,zt.prototype._setValue_fromArray_setNeedsUpdate,zt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var lx=new Float32Array(1);var Nc=class Nc{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=s,this}};Nc.prototype.isMatrix2=!0;var Ju=Nc;function Cc(n,e,t,i){let s=dg(i);switch(t){case gc:return n*e;case vc:return n*e/s.components*s.byteLength;case il:return n*e/s.components*s.byteLength;case rs:return n*e*2/s.components*s.byteLength;case sl:return n*e*2/s.components*s.byteLength;case yc:return n*e*3/s.components*s.byteLength;case si:return n*e*4/s.components*s.byteLength;case al:return n*e*4/s.components*s.byteLength;case dr:case fr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case pr:case mr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ol:case ul:return Math.max(n,16)*Math.max(e,8)/4;case rl:case ll:return Math.max(n,8)*Math.max(e,8)/2;case cl:case hl:case fl:case pl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case dl:case gr:case ml:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case gl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case bl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case wl:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case xl:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case _l:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Sl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ml:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Tl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Al:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case El:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Cl:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Rl:case kl:case Pl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ll:case Nl:return Math.ceil(n/4)*Math.ceil(e/4)*8;case yr:case Dl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dg(n){switch(n){case Nn:case dc:return{byteLength:1,components:1};case ua:case fc:case ii:return{byteLength:2,components:1};case tl:case nl:return{byteLength:2,components:4};case ni:case el:case Hn:return{byteLength:4,components:1};case pc:case mc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function mf(){let n=null,e=!1,t=null,i=null;function s(a,r){i=n.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){n=a}}}function pg(n){let e=new WeakMap;function t(l,u){let c=l.array,y=l.usage,h=c.byteLength,m=n.createBuffer();n.bindBuffer(u,m),n.bufferData(u,c,y),l.onUploadCallback();let g;if(c instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)g=n.HALF_FLOAT;else if(c instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)g=n.SHORT;else if(c instanceof Uint32Array)g=n.UNSIGNED_INT;else if(c instanceof Int32Array)g=n.INT;else if(c instanceof Int8Array)g=n.BYTE;else if(c instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:g,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,u,c){let y=u.array,h=u.updateRanges;if(n.bindBuffer(c,l),h.length===0)n.bufferSubData(c,0,y);else{h.sort(s);let m=0;for(let g=1;g<h.length;g++){let x=h[m],p=h[g];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++m,h[m]=p)}h.length=m+1;for(let g=0,x=h.length;g<x;g++){let p=h[g];n.bufferSubData(c,p.start*y.BYTES_PER_ELEMENT,y,p.start,p.count)}u.clearUpdateRanges()}u.onUploadCallback()}function s(l,u){return l.start-u.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let u=e.get(l);u&&(n.deleteBuffer(u.buffer),e.delete(l))}function o(l,u){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let y=e.get(l);(!y||y.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=e.get(l);if(c===void 0)e.set(l,t(l,u));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,l,u),c.version=l.version}}return{get:a,remove:r,update:o}}var mg=`#ifdef USE_ALPHAHASH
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
#endif`,yg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,vg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,wg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,xg=`#ifdef USE_AOMAP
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
#endif`,_g=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Sg=`#ifdef USE_BATCHING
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
#endif`,Mg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Tg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ag=`vec3 objectNormal = vec3( normal );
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
} // validated`,Ig=`#ifdef USE_IRIDESCENCE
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
#endif`,Rg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,kg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Lg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ng=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Dg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ug=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Fg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Og=`#define PI 3.141592653589793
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
} // validated`,zg=`vec3 transformedNormal = objectNormal;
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
#endif`,Bg=`#ifdef USE_DISPLACEMENTMAP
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
#endif`,Vg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Wg="gl_FragColor = linearToOutputTexel( gl_FragColor );",qg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$g=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Yg=`#ifdef USE_ENVMAP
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
#endif`,jg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Jg=`#ifdef USE_ENVMAP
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
#endif`,Kg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ey=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ty=`#ifdef USE_GRADIENTMAP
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
}`,ny=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,iy=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ay=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,ry=`#ifdef USE_ANISOTROPY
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
#endif`,oy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ly=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hy=`PhysicalMaterial material;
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
#endif`,dy=`uniform sampler2D dfgLUT;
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
}`,fy=`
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
#endif`,py=`#if defined( RE_IndirectDiffuse )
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
#endif`,my=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,gy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,yy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,by=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_y=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Sy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,My=`#if defined( USE_POINTS_UV )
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
#endif`,Ty=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ay=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ey=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Iy=`#if defined( USE_MORPHCOLORS )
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
#endif`,Cy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ry=`#ifdef USE_MORPHTARGETS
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
#endif`,ky=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Py=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ly=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ny=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Uy=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Fy=`#ifdef USE_NORMALMAP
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
#endif`,Oy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,By=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Hy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Wy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$y=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Yy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,jy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Jy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ky=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Qy=`float getShadowMask() {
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
}`,ev=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,tv=`#ifdef USE_SKINNING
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
#endif`,nv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iv=`#ifdef USE_SKINNING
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
#endif`,sv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,av=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ov=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,lv=`#ifdef USE_TRANSMISSION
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
#endif`,uv=`#ifdef USE_TRANSMISSION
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
#endif`,cv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,pv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mv=`uniform sampler2D t2D;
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
}`,gv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,yv=`uniform float backgroundBlurriness;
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wv=`#include <common>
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
}`,xv=`#if DEPTH_PACKING == 3200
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
}`,_v=`#define DISTANCE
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
}`,Sv=`#define DISTANCE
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
}`,Mv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Tv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Av=`uniform float scale;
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
}`,Ev=`uniform vec3 diffuse;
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
}`,Iv=`#include <common>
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
}`,Cv=`uniform vec3 diffuse;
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
}`,Rv=`#define LAMBERT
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
}`,kv=`#define LAMBERT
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
}`,Pv=`#define MATCAP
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
}`,Lv=`#define MATCAP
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
}`,Nv=`#define NORMAL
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
}`,Dv=`#define NORMAL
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
}`,Uv=`#define PHONG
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
}`,Fv=`#define PHONG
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
}`,Ov=`#define STANDARD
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
}`,zv=`#define STANDARD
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
}`,Bv=`#define TOON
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
}`,Gv=`#define TOON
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
}`,Hv=`uniform float size;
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
}`,Vv=`uniform vec3 diffuse;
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
}`,Wv=`#include <common>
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
}`,qv=`uniform vec3 color;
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
}`,$v=`uniform float rotation;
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
}`,Xv=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:mg,alphahash_pars_fragment:gg,alphamap_fragment:yg,alphamap_pars_fragment:vg,alphatest_fragment:bg,alphatest_pars_fragment:wg,aomap_fragment:xg,aomap_pars_fragment:_g,batching_pars_vertex:Sg,batching_vertex:Mg,begin_vertex:Tg,beginnormal_vertex:Ag,bsdfs:Eg,iridescence_fragment:Ig,bumpmap_pars_fragment:Cg,clipping_planes_fragment:Rg,clipping_planes_pars_fragment:kg,clipping_planes_pars_vertex:Pg,clipping_planes_vertex:Lg,color_fragment:Ng,color_pars_fragment:Dg,color_pars_vertex:Ug,color_vertex:Fg,common:Og,defaultnormal_vertex:zg,displacementmap_pars_vertex:Bg,displacementmap_vertex:Gg,emissivemap_fragment:Hg,emissivemap_pars_fragment:Vg,colorspace_fragment:Wg,colorspace_pars_fragment:qg,envmap_fragment:$g,envmap_common_pars_fragment:Xg,envmap_pars_fragment:Yg,envmap_pars_vertex:jg,envmap_physical_pars_fragment:ry,envmap_vertex:Jg,fog_vertex:Kg,fog_pars_vertex:Zg,fog_fragment:Qg,fog_pars_fragment:ey,gradientmap_pars_fragment:ty,lightmap_pars_fragment:ny,lights_lambert_fragment:iy,lights_lambert_pars_fragment:sy,lights_pars_begin:ay,lights_toon_fragment:oy,lights_toon_pars_fragment:ly,lights_phong_fragment:uy,lights_phong_pars_fragment:cy,lights_physical_fragment:hy,lights_physical_pars_fragment:dy,lights_fragment_begin:fy,lights_fragment_maps:py,lights_fragment_end:my,lightprobes_pars_fragment:gy,logdepthbuf_fragment:yy,logdepthbuf_pars_fragment:vy,logdepthbuf_pars_vertex:by,logdepthbuf_vertex:wy,map_fragment:xy,map_pars_fragment:_y,map_particle_fragment:Sy,map_particle_pars_fragment:My,metalnessmap_fragment:Ty,metalnessmap_pars_fragment:Ay,morphinstance_vertex:Ey,morphcolor_vertex:Iy,morphnormal_vertex:Cy,morphtarget_pars_vertex:Ry,morphtarget_vertex:ky,normal_fragment_begin:Py,normal_fragment_maps:Ly,normal_pars_fragment:Ny,normal_pars_vertex:Dy,normal_vertex:Uy,normalmap_pars_fragment:Fy,clearcoat_normal_fragment_begin:Oy,clearcoat_normal_fragment_maps:zy,clearcoat_pars_fragment:By,iridescence_pars_fragment:Gy,opaque_fragment:Hy,packing:Vy,premultiplied_alpha_fragment:Wy,project_vertex:qy,dithering_fragment:$y,dithering_pars_fragment:Xy,roughnessmap_fragment:Yy,roughnessmap_pars_fragment:jy,shadowmap_pars_fragment:Jy,shadowmap_pars_vertex:Ky,shadowmap_vertex:Zy,shadowmask_pars_fragment:Qy,skinbase_vertex:ev,skinning_pars_vertex:tv,skinning_vertex:nv,skinnormal_vertex:iv,specularmap_fragment:sv,specularmap_pars_fragment:av,tonemapping_fragment:rv,tonemapping_pars_fragment:ov,transmission_fragment:lv,transmission_pars_fragment:uv,uv_pars_fragment:cv,uv_pars_vertex:hv,uv_vertex:dv,worldpos_vertex:fv,background_vert:pv,background_frag:mv,backgroundCube_vert:gv,backgroundCube_frag:yv,cube_vert:vv,cube_frag:bv,depth_vert:wv,depth_frag:xv,distance_vert:_v,distance_frag:Sv,equirect_vert:Mv,equirect_frag:Tv,linedashed_vert:Av,linedashed_frag:Ev,meshbasic_vert:Iv,meshbasic_frag:Cv,meshlambert_vert:Rv,meshlambert_frag:kv,meshmatcap_vert:Pv,meshmatcap_frag:Lv,meshnormal_vert:Nv,meshnormal_frag:Dv,meshphong_vert:Uv,meshphong_frag:Fv,meshphysical_vert:Ov,meshphysical_frag:zv,meshtoon_vert:Bv,meshtoon_frag:Gv,points_vert:Hv,points_frag:Vv,shadow_vert:Wv,shadow_frag:qv,sprite_vert:$v,sprite_frag:Xv},xr=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new ir(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new aa(5,5,5),a=new Bn({name:"CubemapFromEquirect",uniforms:Es(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Ms});a.uniforms.tEquirect.value=t;let r=new rn(s,a),o=t.minFilter;return t.minFilter===Bi&&(t.minFilter=Mn),new ra(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,i,s);e.setRenderTarget(a)}},zl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ra(1,10,null),this._boxMesh=new rn(new aa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===zi||e.mapping===as?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,a=this._cubeCamera;s.material=i,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Bl(n,e,t){return new xr(n,{minFilter:Bi,generateMipmaps:e,type:ii,colorSpace:ws,depthBuffer:t})}function ha(n,e,t){return new Bn({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:An,blending:Ms,depthTest:!1,depthWrite:!1})}function Xd(n){return ha(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Yd(n){return ha(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Yv=256,jd=256,jv=512,Fc=class{constructor(e){this._cubeMapGenerator=new zl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Ul(6/a),16),Yv),o=Math.min(2*r,jd),l=2/o,u=2/r,c=Math.max(Math.sqrt(Math.max(a*a-u*u/3-l*l/6,0)),.25*u);i!==null&&i.width!==r&&(i.dispose(),i=null),i===null&&(i=Bl(r,!1,!1),i.texture.minFilter=Mn);let y=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Jv());let h=this._blurMaterial.uniforms;return h.envMap.value=y.texture,h.falloff.value=-.5/(c*c),h.level.value=Math.log2(y.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*c/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===zi||e.mapping===as?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Ul(s),jd),jv);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Bl(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Jv(){return ha("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ze}},envmap:{envMap:{value:null},envMapRotation:{value:new Ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ze},normalScale:{value:new je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0},uvTransform:{value:new Ze}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ze},alphaMap:{value:null},alphaMapTransform:{value:new Ze},alphaTest:{value:0}}},wi={basic:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Sn([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Sn([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Sn([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Sn([Se.points,Se.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Sn([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Sn([Se.common,Se.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Sn([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Sn([Se.sprite,Se.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ze}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:Sn([Se.common,Se.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:Sn([Se.lights,Se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};wi.physical={uniforms:Sn([wi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ze},clearcoatNormalScale:{value:new je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ze},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ze},transmissionSamplerSize:{value:new je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ze},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ze},anisotropyVector:{value:new je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ze}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Fl={r:0,b:0,g:0},Kv=new $t,gf=new Ze;gf.set(-1,0,0,0,1,0,0,0,1);function Zv(n,e,t,i,s,a){let r=new tt(0),o=s===!0?0:1,l,u,c=null,y=0,h=null,m=new WeakMap,g=null;function x(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let f=M.mapping;(f===zi||f===as||f===cr||f===hr)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=e.get(M)}return M}function p(A){let M=A.background,f=m.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f));let T=A.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==T){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;g===null&&(g=new Fc(n)),f.renderTarget=g.fromTexture(M,T,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function d(A){let M=!1,f=x(A);f===null?E(r,o):f&&f.isColor&&(E(f,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(n.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(A,M){let f=x(M);f&&f.isCubeTexture?(u===void 0&&(u=new rn(new aa(1,1,1),new Bn({name:"BackgroundCubeMaterial",uniforms:Es(wi.backgroundCube.uniforms),vertexShader:wi.backgroundCube.vertexShader,fragmentShader:wi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(T,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=f,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Kv.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&u.material.uniforms.backgroundRotation.value.premultiply(gf),u.material.toneMapped=lt.getTransfer(f.colorSpace)!==At,(c!==f||y!==f.version||h!==n.toneMapping)&&(u.material.needsUpdate=!0,c=f,y=f.version,h=n.toneMapping),u.layers.enableAll(),A.unshift(u,u.geometry,u.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new rn(new gi(2,2),new Bn({name:"BackgroundMaterial",uniforms:Es(wi.background.uniforms),vertexShader:wi.background.vertexShader,fragmentShader:wi.background.fragmentShader,side:ss,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=lt.getTransfer(f.colorSpace)!==At,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(c!==f||y!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,c=f,y=f.version,h=n.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(Fl,Ac(n)),t.buffers.color.setClear(Fl.r,Fl.g,Fl.b,M,a)}function S(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return r},setClearColor:function(A,M=1){r.set(A),o=M,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(r,o)},render:d,addToRenderList:_,dispose:S}}function Qv(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),a=s,r=!1;function o(U,Y,L,V,Z){let ie=!1,q=y(U,V,L,Y);a!==q&&(a=q,u(a.object)),ie=m(U,V,L,Z),ie&&g(U,V,L,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ie||r)&&(r=!1,S(U,Y,L,V),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function u(U){return n.bindVertexArray(U)}function c(U){return n.deleteVertexArray(U)}function y(U,Y,L,V){let Z=V.wireframe===!0,ie=i[Y.id];ie===void 0&&(ie={},i[Y.id]=ie);let q=U.isInstancedMesh===!0?U.id:0,se=ie[q];se===void 0&&(se={},ie[q]=se);let $=se[L.id];$===void 0&&($={},se[L.id]=$);let re=$[Z];return re===void 0&&(re=h(l()),$[Z]=re),re}function h(U){let Y=[],L=[],V=[];for(let Z=0;Z<t;Z++)Y[Z]=0,L[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:L,attributeDivisors:V,object:U,attributes:{},index:null}}function m(U,Y,L,V){let Z=a.attributes,ie=Y.attributes,q=0,se=L.getAttributes();for(let $ in se)if(se[$].location>=0){let xe=Z[$],te=ie[$];if(te===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),xe===void 0||xe.attribute!==te||te&&xe.data!==te.data)return!0;q++}return a.attributesNum!==q||a.index!==V}function g(U,Y,L,V){let Z={},ie=Y.attributes,q=0,se=L.getAttributes();for(let $ in se)if(se[$].location>=0){let xe=ie[$];xe===void 0&&($==="instanceMatrix"&&U.instanceMatrix&&(xe=U.instanceMatrix),$==="instanceColor"&&U.instanceColor&&(xe=U.instanceColor));let te={};te.attribute=xe,xe&&xe.data&&(te.data=xe.data),Z[$]=te,q++}a.attributes=Z,a.attributesNum=q,a.index=V}function x(){let U=a.newAttributes;for(let Y=0,L=U.length;Y<L;Y++)U[Y]=0}function p(U){d(U,0)}function d(U,Y){let L=a.newAttributes,V=a.enabledAttributes,Z=a.attributeDivisors;L[U]=1,V[U]===0&&(n.enableVertexAttribArray(U),V[U]=1),Z[U]!==Y&&(n.vertexAttribDivisor(U,Y),Z[U]=Y)}function _(){let U=a.newAttributes,Y=a.enabledAttributes;for(let L=0,V=Y.length;L<V;L++)Y[L]!==U[L]&&(n.disableVertexAttribArray(L),Y[L]=0)}function E(U,Y,L,V,Z,ie,q){q===!0?n.vertexAttribIPointer(U,Y,L,Z,ie):n.vertexAttribPointer(U,Y,L,V,Z,ie)}function S(U,Y,L,V){x();let Z=V.attributes,ie=L.getAttributes(),q=Y.defaultAttributeValues;for(let se in ie){let $=ie[se];if($.location>=0){let re=Z[se];if(re===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),re!==void 0){let xe=re.normalized,te=re.itemSize,Fe=e.get(re);if(Fe===void 0)continue;let Q=Fe.buffer,ye=Fe.type,Ae=Fe.bytesPerElement,Le=ye===n.INT||ye===n.UNSIGNED_INT||re.gpuType===el;if(re.isInterleavedBufferAttribute){let we=re.data,Xe=we.isInterleavedBuffer===!0?we.stride:we.itemSize,Rt=re.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Me=0;Me<$.locationSize;Me++)d($.location+Me,we.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Me=0;Me<$.locationSize;Me++)p($.location+Me);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Me=0;Me<$.locationSize;Me++)E($.location+Me,te/$.locationSize,ye,xe,Xe*Ae,(Rt+te/$.locationSize*Me)*Ae,Le)}else{if(re.isInstancedBufferAttribute){for(let we=0;we<$.locationSize;we++)d($.location+we,re.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let we=0;we<$.locationSize;we++)p($.location+we);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let we=0;we<$.locationSize;we++)E($.location+we,te/$.locationSize,ye,xe,te*Ae,te/$.locationSize*we*Ae,Le)}}else if(q!==void 0){let xe=q[se];if(xe!==void 0)switch(xe.length){case 2:n.vertexAttrib2fv($.location,xe);break;case 3:n.vertexAttrib3fv($.location,xe);break;case 4:n.vertexAttrib4fv($.location,xe);break;default:n.vertexAttrib1fv($.location,xe)}}}}_()}function A(){D();for(let U in i){let Y=i[U];for(let L in Y){let V=Y[L];for(let Z in V){let ie=V[Z];for(let q in ie)c(ie[q].object),delete ie[q];delete V[Z]}}delete i[U]}}function M(U){if(i[U.id]===void 0)return;let Y=i[U.id];for(let L in Y){let V=Y[L];for(let Z in V){let ie=V[Z];for(let q in ie)c(ie[q].object),delete ie[q];delete V[Z]}}delete i[U.id]}function f(U){for(let Y in i){let L=i[Y];for(let V in L){let Z=L[V];if(Z[U.id]===void 0)continue;let ie=Z[U.id];for(let q in ie)c(ie[q].object),delete ie[q];delete Z[U.id]}}}function T(U){for(let Y in i){let L=i[Y],V=U.isInstancedMesh===!0?U.id:0,Z=L[V];if(Z!==void 0){for(let ie in Z){let q=Z[ie];for(let se in q)c(q[se].object),delete q[se];delete Z[ie]}delete L[V],Object.keys(L).length===0&&delete i[Y]}}}function D(){R(),r=!0,a!==s&&(a=s,u(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:x,enableAttribute:p,disableUnusedAttributes:_}}function e0(n,e,t){let i;function s(l){i=l}function a(l,u){n.drawArrays(i,l,u),t.update(u,i,1)}function r(l,u,c){c!==0&&(n.drawArraysInstanced(i,l,u,c),t.update(u,i,c))}function o(l,u,c){if(c===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,u,0,c);let h=0;for(let m=0;m<c;m++)h+=u[m];t.update(h,i,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function t0(n,e,t,i){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(f){return!(f!==si&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let T=f===ii&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Nn&&f!==Hn&&!T&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let u=t.precision!==void 0?t.precision:"highp",c=l(u);c!==u&&(Ye("WebGLRenderer:",u,"not supported, using",c,"instead."),u=c);let y=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&y===!1;t.reversedDepthBuffer===!0&&y===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&y===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),E=n.getParameter(n.MAX_VARYING_VECTORS),S=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:u,logarithmicDepthBuffer:h,reversedDepthBuffer:y,maxTextures:m,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:_,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:M}}function n0(n){let e=this,t=null,i=0,s=!1,a=!1,r=new ei,o=new Ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(y,h){let m=y.length!==0||h||i!==0||s;return s=h,i=y.length,m},this.beginShadows=function(){a=!0,c(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(y,h){t=c(y,h,0)},this.setState=function(y,h,m){let g=y.clippingPlanes,x=y.clipIntersection,p=y.clipShadows,d=n.get(y);if(!s||g===null||g.length===0||a&&!p)a?c(null):u();else{let _=a?0:i,E=_*4,S=d.clippingState||null;l.value=S,S=c(g,h,E,m);for(let A=0;A!==E;++A)S[A]=t[A];d.clippingState=S,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function u(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function c(y,h,m,g){let x=y!==null?y.length:0,p=null;if(x!==0){if(p=l.value,g!==!0||p===null){let d=m+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,S=m;E!==x;++E,S+=4)r.copy(y[E]).applyMatrix4(_,o),r.normal.toArray(p,S),p[S+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,p}}var Jd=256,i0=3,s0=20,yf=256,vf=16,a0=3,r0=new J,o0=new tt,Gl=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new zl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,a={}){let{size:r=256,position:o=r0}=a,l=this._renderer;this._setSize(r);let u=this._allocateTarget(),c=this._getSourceTarget(!0);t>0&&(c.texture.mipmapsAutoUpdate=!1);let y=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,g=l.autoClearStencil,x=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(e.background=l.getClearColor(o0));let p=new ra(i,s,c);return p.position.copy(o),p.update(l,e),l.autoClear=y,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=g,e.background=x,t>0&&(c.texture.mipmapsAutoUpdate=!0,this._blur(u,t)),this._applyPMREM(u),u}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Jd,Ul(e))}_fromTexture(e,t){e.mapping===zi||e.mapping===as?this._setSize(e.image.length===0?Jd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Bl(e,!1,!1),i=Math.log2(e)-i0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Bl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=l0(),this._integrationMaterial=u0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/vf);for(let r=0;r<=i;r++){let o=n.lodToRoughness(r,i);if(r>i-a0)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(yf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=c0());let i=this._blurMaterial,s=i.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,i)}};function l0(){return ha("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${yf}u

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
	`)}function u0(){return ha("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:vf}},`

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
	`)}function c0(){return ha("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${s0}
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
	`)}function h0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?r(h):a(h)}function a(h){if(h&&h.isTexture){let m=h.mapping;if(m===cr||m===hr)if(e.has(h)){let g=e.get(h).texture;return o(g,h.mapping)}else{let g=h.image;if(g&&g.height>0){let x=new xr(g.height);return x.fromEquirectangularTexture(n,h),e.set(h,x),h.addEventListener("dispose",u),o(x.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,g=m===cr||m===hr,x=m===zi||m===as;if(g||x){let p=t.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new Gl(n)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let _=h.image;return g&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new Gl(n)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",c),p.texture):null}}}return h}function o(h,m){return m===cr?h.mapping=zi:m===hr&&(h.mapping=as),h}function l(h){let m=0,g=6;for(let x=0;x<g;x++)h[x]!==void 0&&m++;return m===g}function u(h){let m=h.target;m.removeEventListener("dispose",u);let g=e.get(m);g!==void 0&&(e.delete(m),g.dispose())}function c(h){let m=h.target;m.removeEventListener("dispose",c);let g=t.get(m);g!==void 0&&(t.delete(m),g.dispose())}function y(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:y}}function d0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&di("WebGLRenderer: "+i+" extension not supported."),s}}}function f0(n,e,t,i){let s={},a=new WeakMap,r=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(let p in g.attributes)e.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],r.unregister(g);let x=a.get(g);x&&(e.remove(x),a.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,t.memory.geometries--}function u(g,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),r.register(x,x.id,x),t.memory.geometries++),x}function c(g){let x=g.attributes;for(let p in x)e.update(x[p],n.ARRAY_BUFFER)}function y(g){let x=g.index,p=g.attributes.position,d=0;if(p===void 0)return;let _=x!==null?x.count:p.count-1,E=p.count>=65535?er:Qa,S=new E(Math.ceil(_/3)*6,1),A=S.array;if(x!==null){let f=x.array;d=x.version;for(let T=0,D=0;T<_;T+=3){let R=f[T+0],U=f[T+1],Y=f[T+2];A[D++]=R,A[D++]=U,A[D++]=U,A[D++]=Y,A[D++]=Y,A[D++]=R}}else{d=p.version;for(let f=0,T=0;f<_;f+=3){let D=f+0,R=f+1,U=f+2;A[T++]=D,A[T++]=R,A[T++]=R,A[T++]=U,A[T++]=U,A[T++]=D}}S.version=d;let M=a.get(g);M&&e.remove(M),a.set(g,S)}function h(g){let x=a.get(g);if(x){let p=g.index;p!==null&&x.version<p.version&&y(g)}else y(g);return a.get(g)}function m(){for(let g in s){let x=s[g].deref();x!==void 0&&l(x)}}return{get:u,update:c,getWireframeAttribute:h,dispose:m}}function p0(n,e,t){let i;function s(y){i=y}let a,r;function o(y){a=y.type,r=y.bytesPerElement}function l(y,h){n.drawElements(i,h,a,y*r),t.update(h,i,1)}function u(y,h,m){m!==0&&(n.drawElementsInstanced(i,h,a,y*r,m),t.update(h,i,m))}function c(y,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,y,0,m);let x=0;for(let p=0;p<m;p++)x+=h[p];t.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=u,this.renderMultiDraw=c}function m0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(t.calls++,r){case n.TRIANGLES:t.triangles+=o*(a/3);break;case n.LINES:t.lines+=o*(a/2);break;case n.LINE_STRIP:t.lines+=o*(a-1);break;case n.LINE_LOOP:t.lines+=o*a;break;case n.POINTS:t.points+=o*a;break;default:$e("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function g0(n,e,t){let i=new WeakMap,s=new Bt;function a(r,o,l){let u=r.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,y=c!==void 0?c.length:0,h=i.get(o);if(h===void 0||h.count!==y){let D=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],E=0;m===!0&&(E=1),g===!0&&(E=2),x===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*y),f=new Ja(M,S,A,y);f.type=Hn,f.needsUpdate=!0;let T=E*4;for(let R=0;R<y;R++){let U=p[R],Y=d[R],L=_[R],V=S*A*4*R;for(let Z=0;Z<U.count;Z++){let ie=Z*T;m===!0&&(s.fromBufferAttribute(U,Z),M[V+ie+0]=s.x,M[V+ie+1]=s.y,M[V+ie+2]=s.z,M[V+ie+3]=0),g===!0&&(s.fromBufferAttribute(Y,Z),M[V+ie+4]=s.x,M[V+ie+5]=s.y,M[V+ie+6]=s.z,M[V+ie+7]=0),x===!0&&(s.fromBufferAttribute(L,Z),M[V+ie+8]=s.x,M[V+ie+9]=s.y,M[V+ie+10]=s.z,M[V+ie+11]=L.itemSize===4?s.w:1)}}h={count:y,texture:f,size:new je(S,A)},i.set(o,h),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",r.morphTexture,t);else{let m=0;for(let x=0;x<u.length;x++)m+=u[x];let g=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",u)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:a}}function y0(n,e,t,i,s){let a=new WeakMap;function r(u){let c=s.render.frame,y=u.geometry,h=e.get(u,y);if(a.get(h)!==c&&(e.update(h),a.set(h,c)),u.isInstancedMesh&&(u.hasEventListener("dispose",l)===!1&&u.addEventListener("dispose",l),a.get(u)!==c&&(t.update(u.instanceMatrix,n.ARRAY_BUFFER),u.instanceColor!==null&&t.update(u.instanceColor,n.ARRAY_BUFFER),a.set(u,c))),u.isSkinnedMesh){let m=u.skeleton;a.get(m)!==c&&(m.update(),a.set(m,c))}return h}function o(){a=new WeakMap}function l(u){let c=u.target;c.removeEventListener("dispose",l),i.releaseStatesOfObject(c),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var v0={[ic]:"LINEAR_TONE_MAPPING",[sc]:"REINHARD_TONE_MAPPING",[ac]:"CINEON_TONE_MAPPING",[rc]:"ACES_FILMIC_TONE_MAPPING",[lc]:"AGX_TONE_MAPPING",[uc]:"NEUTRAL_TONE_MAPPING",[oc]:"CUSTOM_TONE_MAPPING"};function b0(n,e,t,i,s,a){let r=new _n(e,t,{type:n,depthBuffer:s,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,u=null,c=new Tn;c.setAttribute("position",new zn([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new zn([0,2,0,0,2,0],2));let y=new Do({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rn(c,y),m=new Yo(-1,1,1,-1,0,1),g=null,x=null,p=!1,d,_=null,E=[],S=!1,A=performance.now();this.setSize=function(M,f){r.setSize(M,f),o!==null&&o.setSize(M,f),l!==null&&l.setSize(M,f);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(M,f)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let f=r.width,T=r.height;E.length>0&&o===null&&(o=new _n(f,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}),l=new _n(f,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(R=>R.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&u===null&&(u=new Oi(f,T),a===!0&&(u.format=vi,u.type=As)),r.dispose(),r.depthTexture=D?u:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let R=0;R<E.length;R++){let U=E[R];U.setSize&&U.setSize(f,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(u)}},this.begin=function(M,f){if(p||M.toneMapping===yi&&E.length===0)return!1;if(_=f,f!==null){let T=f.width,D=f.height;(r.width!==T||r.height!==D)&&this.setSize(T,D)}return S===!1&&M.setRenderTarget(r),d=M.toneMapping,M.toneMapping=yi,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=d,p=!0;let f=performance.now(),T=(f-A)/1e3;A=f;let D=r,R=o;for(let U=0;U<E.length;U++){let Y=E[U];Y.enabled!==!1&&(Y.render(M,R,D,T),Y.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(g!==M.outputColorSpace||x!==M.toneMapping){g=M.outputColorSpace,x=M.toneMapping,y.defines={},lt.getTransfer(g)===At&&(y.defines.SRGB_TRANSFER="");let U=v0[x];U&&(y.defines[U]=""),y.needsUpdate=!0}y.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(_),M.render(h,m),_=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),u!==null&&u.dispose(),c.dispose(),y.dispose()}}var bf=new xn,wf=new Oi(1,1),xf=new sr(1),_f=new Ja,Sf=new Ro,Mf=new ir,Kd=[],Zd=[],Qd=new Float32Array(16),ef=new Float32Array(9),tf=new Float32Array(4);function da(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,a=Kd[s];if(a===void 0&&(a=new Float32Array(s),Kd[s]=a),e!==0){i.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,n[r].toArray(a,o)}return a}function on(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function ln(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Vl(n,e){let t=Zd[e];t===void 0&&(t=new Int32Array(e),Zd[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function w0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function x0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2fv(this.addr,e),ln(t,e)}}function _0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(on(t,e))return;n.uniform3fv(this.addr,e),ln(t,e)}}function S0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4fv(this.addr,e),ln(t,e)}}function M0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;tf.set(i),n.uniformMatrix2fv(this.addr,!1,tf),ln(t,i)}}function T0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;ef.set(i),n.uniformMatrix3fv(this.addr,!1,ef),ln(t,i)}}function A0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(on(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),ln(t,e)}else{if(on(t,i))return;Qd.set(i),n.uniformMatrix4fv(this.addr,!1,Qd),ln(t,i)}}function E0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function I0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2iv(this.addr,e),ln(t,e)}}function C0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3iv(this.addr,e),ln(t,e)}}function R0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4iv(this.addr,e),ln(t,e)}}function k0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function P0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(on(t,e))return;n.uniform2uiv(this.addr,e),ln(t,e)}}function L0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(on(t,e))return;n.uniform3uiv(this.addr,e),ln(t,e)}}function N0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(on(t,e))return;n.uniform4uiv(this.addr,e),ln(t,e)}}function Wl(n){return n.version===0&&(n.compareFunction=_c,n.needsUpdate=!0),n}function D0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_2D_SHADOW?a=Wl(wf):a=bf,t.setTexture2D(e||a,s)}function U0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Sf,s)}function F0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Wl(xf):a=Mf,t.setTextureCube(e||a,s)}function O0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_f,s)}function z0(n){switch(n){case 5126:return w0;case 35664:return x0;case 35665:return _0;case 35666:return S0;case 35674:return M0;case 35675:return T0;case 35676:return A0;case 5124:case 35670:return E0;case 35667:case 35671:return I0;case 35668:case 35672:return C0;case 35669:case 35673:return R0;case 5125:return k0;case 36294:return P0;case 36295:return L0;case 36296:return N0;case 35678:case 36198:case 36298:case 36306:case 35682:return D0;case 35679:case 36299:case 36307:return U0;case 35680:case 36300:case 36308:case 36293:return F0;case 36289:case 36303:case 36311:case 36292:return O0}}function B0(n,e){n.uniform1fv(this.addr,e)}function G0(n,e){let t=da(e,this.size,2);n.uniform2fv(this.addr,t)}function H0(n,e){let t=da(e,this.size,3);n.uniform3fv(this.addr,t)}function V0(n,e){let t=da(e,this.size,4);n.uniform4fv(this.addr,t)}function W0(n,e){let t=da(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function q0(n,e){let t=da(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function $0(n,e){let t=da(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function X0(n,e){n.uniform1iv(this.addr,e)}function Y0(n,e){n.uniform2iv(this.addr,e)}function j0(n,e){n.uniform3iv(this.addr,e)}function J0(n,e){n.uniform4iv(this.addr,e)}function K0(n,e){n.uniform1uiv(this.addr,e)}function Z0(n,e){n.uniform2uiv(this.addr,e)}function Q0(n,e){n.uniform3uiv(this.addr,e)}function eb(n,e){n.uniform4uiv(this.addr,e)}function tb(n,e,t){let i=this.cache,s=e.length,a=Vl(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));let r;this.type===n.SAMPLER_2D_SHADOW?r=Wl(wf):r=bf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function nb(n,e,t){let i=this.cache,s=e.length,a=Vl(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||Sf,a[r])}function ib(n,e,t){let i=this.cache,s=e.length,a=Vl(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Wl(xf):r=Mf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function sb(n,e,t){let i=this.cache,s=e.length,a=Vl(t,s);on(i,a)||(n.uniform1iv(this.addr,a),ln(i,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||_f,a[r])}function ab(n){switch(n){case 5126:return B0;case 35664:return G0;case 35665:return H0;case 35666:return V0;case 35674:return W0;case 35675:return q0;case 35676:return $0;case 5124:case 35670:return X0;case 35667:case 35671:return Y0;case 35668:case 35672:return j0;case 35669:case 35673:return J0;case 5125:return K0;case 36294:return Z0;case 36295:return Q0;case 36296:return eb;case 35678:case 36198:case 36298:case 36306:case 35682:return tb;case 35679:case 36299:case 36307:return nb;case 35680:case 36300:case 36308:case 36293:return ib;case 36289:case 36303:case 36311:case 36292:return sb}}var Oc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=z0(t.type)}},zc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ab(t.type)}},Bc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],i)}}},Dc=/(\w+)(\])?(\[|\.)?/g;function nf(n,e){n.seq.push(e),n.map[e.id]=e}function rb(n,e,t){let i=n.name,s=i.length;for(Dc.lastIndex=0;;){let a=Dc.exec(i),r=Dc.lastIndex,o=a[1],l=a[2]==="]",u=a[3];if(l&&(o=o|0),u===void 0||u==="["&&r+2===s){nf(t,u===void 0?new Oc(o,n,e):new zc(o,n,e));break}else{let y=t.map[o];y===void 0&&(y=new Bc(o),nf(t,y)),t=y}}}var ca=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);rb(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,i,s){let a=this.map[t];a!==void 0&&a.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&i.push(r)}return i}};function sf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var ob=37297,lb=0;function ub(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;i.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return i.join(`
`)}var af=new Ze;function cb(n){lt._getMatrix(af,lt.workingColorSpace,n);let e=`mat3( ${af.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Xa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function rf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),a=(n.getShaderInfoLog(e)||"").trim();if(i&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+ub(n.getShaderSource(e),o)}else return a}function hb(n,e){let t=cb(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var db={[ic]:"Linear",[sc]:"Reinhard",[ac]:"Cineon",[rc]:"ACESFilmic",[lc]:"AgX",[uc]:"Neutral",[oc]:"Custom"};function fb(n,e){let t=db[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ol=new J;function pb(){lt.getLuminanceCoefficients(Ol);let n=Ol.x.toFixed(4),e=Ol.y.toFixed(4),t=Ol.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(wr).join(`
`)}function gb(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function yb(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let a=n.getActiveAttrib(e,s),r=a.name,o=1;a.type===n.FLOAT_MAT2&&(o=2),a.type===n.FLOAT_MAT3&&(o=3),a.type===n.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:n.getAttribLocation(e,r),locationSize:o}}return t}function wr(n){return n!==""}function of(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function lf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var vb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Gc(n){return n.replace(vb,bb)}function bb(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Gc(t)}var wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function uf(n){return n.replace(wb,xb)}function xb(n,e,t,i){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function cf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var _b={[lr]:"SHADOWMAP_TYPE_PCF",[oa]:"SHADOWMAP_TYPE_VSM"};function Sb(n){return _b[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Mb={[as]:"ENVMAP_MODE_REFRACTION"};function Tb(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Mb[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ab={[nc]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Id]:"ENVMAP_BLENDING_ADD"};function Eb(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ab[n.combine]||"ENVMAP_BLENDING_NONE"}function Ib(n,e,t,i){let s=n.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=Sb(t),u=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",c=Tb(t),y=Eb(t),h=mb(t),m=gb(a),g=s.createProgram(),x,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(x=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(wr).join(`
`),p.length>0&&(p+=`
`)):(x=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(wr).join(`
`),p=[cf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",t.envMap?"#define "+y:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==yi?"#define TONE_MAPPING":"",t.toneMapping!==yi?st.tonemapping_pars_fragment:"",t.toneMapping!==yi?fb("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,hb("linearToOutputTexel",t.outputColorSpace),pb(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(wr).join(`
`)),r=Gc(r),r=of(r,t),r=lf(r,t),o=Gc(o),o=of(o,t),o=lf(o,t),r=uf(r),o=uf(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",t.glslVersion===Sc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Sc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=d+x+r,E=d+p+o,S=sf(s,s.VERTEX_SHADER,_),A=sf(s,s.FRAGMENT_SHADER,E);s.attachShader(g,S),s.attachShader(g,A),t.index0AttributeName!==void 0?s.bindAttribLocation(g,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function M(R){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(g)||"",Y=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(A)||"",V=U.trim(),Z=Y.trim(),ie=L.trim(),q=!0,se=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(q=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,S,A);else{let $=rf(s,S,"vertex"),re=rf(s,A,"fragment");$e("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+$+`
`+re)}else V!==""?Ye("WebGLProgram: Program Info Log:",V):(Z===""||ie==="")&&(se=!1);se&&(R.diagnostics={runnable:q,programLog:V,vertexShader:{log:Z,prefix:x},fragmentShader:{log:ie,prefix:p}})}s.deleteShader(S),s.deleteShader(A),f=new ca(s,g),T=yb(s,g)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,ob)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lb++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=S,this.fragmentShader=A,this}var Cb=0,Hc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Vc(e),t.set(e,i)),i}},Vc=class{constructor(e){this.id=Cb++,this.code=e,this.usedTimes=0}};function Rb(n){return n===rs||n===gr||n===yr}function kb(n,e,t,i,s,a){let r=new Ka,o=new Hc,l=new Set,u=[],c=new Map,y=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function g(f,T,D,R,U,Y){let L=R.fog,V=U.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,ie=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,q=e.get(f.envMap||Z,ie),se=h[f.type],$=i.precision;f.precision!==null&&($=i.getMaxPrecision(f.precision),$!==f.precision&&Ye("WebGLProgram.getParameters:",f.precision,"not supported, using",$,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xe=re!==void 0?re.length:0,te=0;V.morphAttributes.position!==void 0&&(te=1),V.morphAttributes.normal!==void 0&&(te=2),V.morphAttributes.color!==void 0&&(te=3);let Fe,Q,ye,Ae;if(se){let de=wi[se];Fe=de.vertexShader,Q=de.fragmentShader}else{Fe=f.vertexShader,Q=f.fragmentShader;let de=o.getVertexShaderStage(f),et=o.getFragmentShaderStage(f);o.update(f,de,et),ye=de.id,Ae=et.id}let Le=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Xe=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,Me=!!f.map,Ke=!!f.matcap,ht=!!q,Be=ht&&q.isPMREMTexture===!0,Ot=!!f.aoMap,bt=!!f.lightMap,Vt=!!f.bumpMap&&f.wireframe===!1,Mt=!!f.normalMap,cn=!!f.displacementMap,Kt=!!f.emissiveMap,Wt=!!f.metalnessMap,mt=!!f.roughnessMap,Dt=f.anisotropy>0,N=f.clearcoat>0,hn=f.diffuseRoughness>0,wt=f.dispersion>0,Et=f.retroreflectivity>0,pe=f.iridescence>0,Pt=f.sheen>0,Oe=f.transmission>0,De=Dt&&!!f.anisotropyMap,b=N&&!!f.clearcoatMap,v=N&&!!f.clearcoatNormalMap,C=N&&!!f.clearcoatRoughnessMap,W=hn&&!!f.diffuseRoughnessMap,k=pe&&!!f.iridescenceMap,ne=pe&&!!f.iridescenceThicknessMap,j=Pt&&!!f.sheenColorMap,O=Pt&&!!f.sheenRoughnessMap,F=!!f.specularMap,ee=!!f.specularColorMap,le=!!f.specularIntensityMap,I=Oe&&!!f.transmissionMap,B=Oe&&!!f.thicknessMap,ae=!!f.gradientMap,ue=!!f.alphaMap,fe=f.alphaTest>0,ce=!!f.alphaHash,_e=!!f.extensions,K=yi;f.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(K=n.toneMapping);let Qe=Be?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Re={shaderID:se,shaderType:f.type,shaderName:f.name,vertexShader:Fe,fragmentShader:Q,defines:f.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:$,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&U.instanceColor!==null,instancingMorph:Xe&&U.morphTexture!==null,outputColorSpace:Le===null?n.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Me,matcap:Ke,envMap:ht,envMapMode:ht&&q.mapping,envMapPMREM:Be,envMapMaxLod:Be?Qe.length-1:null,envMapSize:Be?Qe[0].width:null,aoMap:Ot,lightMap:bt,bumpMap:Vt,normalMap:Mt,displacementMap:cn,emissiveMap:Kt,normalMapObjectSpace:Mt&&f.normalMapType===kd,normalMapTangentSpace:Mt&&f.normalMapType===bc,packedNormalMap:Mt&&f.normalMapType===bc&&Rb(f.normalMap.format),metalnessMap:Wt,roughnessMap:mt,anisotropy:Dt,anisotropyMap:De,clearcoat:N,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:C,diffuseRoughness:hn,diffuseRoughnessMap:W,dispersion:wt,retroreflection:Et,iridescence:pe,iridescenceMap:k,iridescenceThicknessMap:ne,sheen:Pt,sheenColorMap:j,sheenRoughnessMap:O,specularMap:F,specularColorMap:ee,specularIntensityMap:le,transmission:Oe,transmissionMap:I,thicknessMap:B,gradientMap:ae,opaque:f.transparent===!1&&f.blending===la&&f.alphaToCoverage===!1,alphaMap:ue,alphaTest:fe,alphaHash:ce,combine:f.combine,mapUv:Me&&m(f.map.channel),aoMapUv:Ot&&m(f.aoMap.channel),lightMapUv:bt&&m(f.lightMap.channel),bumpMapUv:Vt&&m(f.bumpMap.channel),normalMapUv:Mt&&m(f.normalMap.channel),displacementMapUv:cn&&m(f.displacementMap.channel),emissiveMapUv:Kt&&m(f.emissiveMap.channel),metalnessMapUv:Wt&&m(f.metalnessMap.channel),roughnessMapUv:mt&&m(f.roughnessMap.channel),anisotropyMapUv:De&&m(f.anisotropyMap.channel),clearcoatMapUv:b&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:k&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ne&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:j&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:O&&m(f.sheenRoughnessMap.channel),specularMapUv:F&&m(f.specularMap.channel),specularColorMapUv:ee&&m(f.specularColorMap.channel),specularIntensityMapUv:le&&m(f.specularIntensityMap.channel),transmissionMapUv:I&&m(f.transmissionMap.channel),thicknessMapUv:B&&m(f.thicknessMap.channel),alphaMapUv:ue&&m(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||Dt),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Me||ue),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&Mt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:y,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(de=>de.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:K,decodeVideoTexture:Me&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===At,decodeVideoTextureEmissive:Kt&&f.emissiveMap.isVideoTexture===!0&&lt.getTransfer(f.emissiveMap.colorSpace)===At,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Gn,flipSided:f.side===An,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:_e&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&f.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function x(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)T.push(D),T.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(p(T,f),d(T,f)),T.push(f.customProgramCacheKey),T.join()}function p(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function d(f,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function _(f){let T=h[f.type],D;if(T){let R=wi[T];D=Wd.clone(R.uniforms)}else D=f.uniforms;return D}function E(f,T){let D=c.get(T);return D!==void 0?++D.usedTimes:(D=new Ib(n,T,f,s),u.push(D),c.set(T,D)),D}function S(f){if(--f.usedTimes===0){let T=u.indexOf(f);u[T]=u[u.length-1],u.pop(),c.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function M(){o.dispose()}return{getParameters:g,getProgramCacheKey:x,getUniforms:_,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:M}}function Pb(){let n=new WeakMap;function e(r){return n.has(r)}function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function i(r){n.delete(r)}function s(r,o,l){n.get(r)[o]=l}function a(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:a}}function Lb(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function hf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function df(){let n=[],e=0,t=[],i=[],s=[];function a(){e=0,t.length=0,i.length=0,s.length=0}function r(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,g,x,p,d){let _=n[e];return _===void 0?(_={id:h.id,object:h,geometry:m,material:g,materialVariant:r(h),groupOrder:x,renderOrder:h.renderOrder,z:p,group:d},n[e]=_):(_.id=h.id,_.object=h,_.geometry=m,_.material=g,_.materialVariant=r(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=p,_.group=d),e++,_}function l(h,m,g,x,p,d,_){_.reversedDepth===!0&&(p=-p);let E=o(h,m,g,x,p,d);g.transmission>0?i.push(E):g.transparent===!0?s.push(E):t.push(E)}function u(h,m,g,x,p,d){let _=o(h,m,g,x,p,d);g.transmission>0?i.unshift(_):g.transparent===!0?s.unshift(_):t.unshift(_)}function c(h,m){t.length>1&&t.sort(h||Lb),i.length>1&&i.sort(m||hf),s.length>1&&s.sort(m||hf)}function y(){for(let h=e,m=n.length;h<m;h++){let g=n[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:s,init:a,push:l,unshift:u,finish:y,sort:c}}function Nb(){let n=new WeakMap;function e(i,s){let a=n.get(i),r;return a===void 0?(r=new df,n.set(i,[r])):s>=a.length?(r=new df,a.push(r)):r=a[s],r}function t(){n=new WeakMap}return{get:e,dispose:t}}function Db(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new tt};break;case"SpotLight":t={position:new J,direction:new J,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function Ub(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Fb=0;function Ob(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function zb(n){let e=new Db,t=Ub(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,a=new $t,r=new $t;function o(u){let c=0,y=0,h=0,m=0,g=0,x=0,p=0,d=0,_=0,E=0,S=0,A=0,M=0,f=0,T=0,D=0;u.sort(Ob);for(let U=0,Y=u.length;U<Y;U++){let L=u[U],V=L.color,Z=L.intensity,ie=L.distance,q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===rs?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)c+=V.r*Z,y+=V.g*Z,h+=V.b*Z;else if(L.isSunLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize.copy($.mapSize).multiply($.getFrameExtents()),i.sunShadow[g]=re,i.sunShadowMap[g]=q;let xe=$.getViewportCount();for(let te=0;te<xe;te++)i.sunShadowMatrix[x+te]=$.getMatrix(te),i.sunShadowCascade[x+te]=$._cascadeData[te];x+=xe,g++}i.sun[m]=se,m++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.directionalShadow[p]=re,i.directionalShadowMap[p]=q,i.directionalShadowMatrix[p]=L.shadow.matrix,A++}i.directional[p]=se,p++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(V).multiplyScalar(Z),se.distance=ie,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,i.spot[_]=se;let $=L.shadow;if(L.map&&(i.spotLightMap[T]=L.map,T++,$.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[_]=$.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,i.spotShadow[_]=re,i.spotShadowMap[_]=q,f++}_++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(V).multiplyScalar(Z),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),i.rectArea[E]=se,E++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let $=L.shadow,re=t.get(L);re.shadowIntensity=$.intensity,re.shadowBias=$.bias,re.shadowNormalBias=$.normalBias,re.shadowRadius=$.radius,re.shadowMapSize=$.mapSize,re.shadowCameraNear=$.camera.near,re.shadowCameraFar=$.camera.far,i.pointShadow[d]=re,i.pointShadowMap[d]=q,i.pointShadowMatrix[d]=L.shadow.matrix,M++}i.point[d]=se,d++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(Z),se.groundColor.copy(L.groundColor).multiplyScalar(Z),i.hemi[S]=se,S++}}E>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=c,i.ambient[1]=y,i.ambient[2]=h;let R=i.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==_||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==g||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==f||R.numSpotMaps!==T)&&(i.sun.length=m,i.directional.length=p,i.spot.length=_,i.rectArea.length=E,i.point.length=d,i.hemi.length=S,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+T-D,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=D,R.sunLength=m,R.directionalLength=p,R.pointLength=d,R.spotLength=_,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=g,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=f,R.numSpotMaps=T,i.version=Fb++)}function l(u,c){let y=0,h=0,m=0,g=0,x=0,p=0,d=c.matrixWorldInverse;for(let _=0,E=u.length;_<E;_++){let S=u[_];if(S.isSunLight){let A=i.sun[y];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),y++}else if(S.isDirectionalLight){let A=i.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(S.isSpotLight){let A=i.spot[g];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),g++}else if(S.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),r.identity(),a.copy(S.matrixWorld),a.premultiply(d),r.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),x++}else if(S.isPointLight){let A=i.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:i}}function ff(n){let e=new zb(n),t=[],i=[],s=[];function a(y){c.camera=y,t.length=0,i.length=0,s.length=0}function r(y){y.isLightProbeGrid?s.push(y):t.push(y)}function o(y){i.push(y)}function l(){e.setup(t),s.sort((y,h)=>y.priority-h.priority||y.id-h.id)}function u(y){e.setupView(t,y)}let c={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:c,setupLights:l,setupLightsView:u,pushLight:r,pushShadow:o}}function Bb(n){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new ff(n),e.set(s,[o])):a>=r.length?(o=new ff(n),r.push(o)):o=r[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var Gb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Hb=`uniform sampler2D shadow_pass;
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
}`,Vb=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Wb=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],pf=new $t,br=new J,Uc=new J;function qb(n,e,t){let i=new Ss,s=new je,a=new je,r=new Bt,o=new Uo,l=new Fo,u={},c=t.maxTextureSize,y={[ss]:An,[An]:ss,[Gn]:Gn},h=new Bn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new je},radius:{value:4}},vertexShader:Gb,fragmentShader:Hb}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let g=new Tn;g.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new rn(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=lr;let d=this.type;this.render=function(M,f,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===cd&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=lr);let D=n.getRenderTarget(),R=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(Ms),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let L=d!==this.type;L&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=M.length;V<Z;V++){let ie=M[V],q=ie.shadow;if(q===void 0){Ye("WebGLShadowMap:",ie,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let se=q.getFrameExtents();s.multiply(se),a.copy(q.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(a.x=Math.floor(c/se.x),s.x=a.x*se.x,q.mapSize.x=a.x),s.y>c&&(a.y=Math.floor(c/se.y),s.y=a.y*se.y,q.mapSize.y=a.y));let $=n.state.buffers.depth.getReversed();if(q.camera._reversedDepth=$,q.map===null||L===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===oa){if(ie.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new _n(s.x,s.y,{format:rs,type:ii,minFilter:Mn,magFilter:Mn,generateMipmaps:!1}),q.map.texture.name=ie.name+".shadowMap",q.map.depthTexture=new Oi(s.x,s.y,Hn),q.map.depthTexture.name=ie.name+".shadowMapDepth",q.map.depthTexture.format=fi,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt}else ie.isPointLight?(q.map=new xr(s.x),q.map.depthTexture=new sr(s.x,ni)):(q.map=new _n(s.x,s.y),q.map.depthTexture=new Oi(s.x,s.y,ni)),q.map.depthTexture.name=ie.name+".shadowMap",q.map.depthTexture.format=fi,this.type===lr?(q.map.depthTexture.compareFunction=$?xc:wc,q.map.depthTexture.minFilter=Mn,q.map.depthTexture.magFilter=Mn):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=Yt,q.map.depthTexture.magFilter=Yt);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let re=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ie.isPointLight!==!0&&q.updateMatrices(ie,T);let xe=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let te=0;te<re;te++){let Fe=q.getCamera(te);if(ie.isPointLight){let Q=q.camera,ye=q.matrix,Ae=ie.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),br.setFromMatrixPosition(ie.matrixWorld),Q.position.copy(br),Uc.copy(Q.position),Uc.add(Vb[te]),Q.up.copy(Wb[te]),Q.lookAt(Uc),Q.updateMatrixWorld(),ye.makeTranslation(-br.x,-br.y,-br.z),pf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(pf,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)n.setRenderTarget(q.map,te),n.clear();else{te===0&&(n.setRenderTarget(q.map),n.clear());let Q=q.getViewport(te);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),Y.viewport(r)}i=q.getFrustum(te),S(f,T,Fe,ie,xe,this.type)}q.isPointLightShadow!==!0&&this.type===oa&&_(q,T),q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(D,R,U)};function _(M,f){let T=e.update(x);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new _n(s.x,s.y,{format:rs,type:ii}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(f,null,T,h,x,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(f,null,T,m,x,null)}function E(M,f,T,D){let R=null,U=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=R.uuid,L=f.uuid,V=u[Y];V===void 0&&(V={},u[Y]=V);let Z=V[L];Z===void 0&&(Z=R.clone(),V[L]=Z,f.addEventListener("dispose",A)),R=Z}if(R.visible=f.visible,R.wireframe=f.wireframe,D===oa?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:y[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=n.properties.get(R);Y.light=T}return R}function S(M,f,T,D,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===oa)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let V=e.update(M),Z=M.material;if(Array.isArray(Z)){let ie=V.groups;for(let q=0,se=ie.length;q<se;q++){let $=ie[q],re=Z[$.materialIndex];if(re&&re.visible){let xe=E(M,re,D,U);M.onBeforeShadow(n,M,f,T,V,xe,$),n.renderBufferDirect(T,null,V,xe,M,$),M.onAfterShadow(n,M,f,T,V,xe,$)}}}else if(Z.visible){let ie=E(M,Z,D,U);M.onBeforeShadow(n,M,f,T,V,ie,null),n.renderBufferDirect(T,null,V,ie,M,null),M.onAfterShadow(n,M,f,T,V,ie,null)}}let L=M.children;for(let V=0,Z=L.length;V<Z;V++)S(L[V],f,T,D,R,U)}function A(M){M.target.removeEventListener("dispose",A);for(let T in u){let D=u[T],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function $b(n,e){function t(){let I=!1,B=new Bt,ae=null,ue=new Bt(0,0,0,0);return{setMask:function(fe){ae!==fe&&!I&&(n.colorMask(fe,fe,fe,fe),ae=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ce,_e,K,Qe){Qe===!0&&(fe*=K,ce*=K,_e*=K),B.set(fe,ce,_e,K),ue.equals(B)===!1&&(n.clearColor(fe,ce,_e,K),ue.copy(B))},reset:function(){I=!1,ae=null,ue.set(-1,0,0,0)}}}function i(){let I=!1,B=!1,ae=null,ue=null,fe=null;return{setReversed:function(ce){if(B!==ce){let _e=e.get("EXT_clip_control");ce?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),B=ce;let K=fe;fe=null,this.setClear(K)}},getReversed:function(){return B},setTest:function(ce){ce?we(n.DEPTH_TEST):Xe(n.DEPTH_TEST)},setMask:function(ce){ae!==ce&&!I&&(n.depthMask(ce),ae=ce)},setFunc:function(ce){if(B&&(ce=Hd[ce]),ue!==ce){switch(ce){case yo:n.depthFunc(n.NEVER);break;case vo:n.depthFunc(n.ALWAYS);break;case bo:n.depthFunc(n.LESS);break;case ta:n.depthFunc(n.LEQUAL);break;case wo:n.depthFunc(n.EQUAL);break;case xo:n.depthFunc(n.GEQUAL);break;case _o:n.depthFunc(n.GREATER);break;case So:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ue=ce}},setLocked:function(ce){I=ce},setClear:function(ce){fe!==ce&&(fe=ce,B&&(ce=1-ce),n.clearDepth(ce))},reset:function(){I=!1,ae=null,ue=null,fe=null,B=!1}}}function s(){let I=!1,B=null,ae=null,ue=null,fe=null,ce=null,_e=null,K=null,Qe=null;return{setTest:function(Re){I||(Re?we(n.STENCIL_TEST):Xe(n.STENCIL_TEST))},setMask:function(Re){B!==Re&&!I&&(n.stencilMask(Re),B=Re)},setFunc:function(Re,de,et){(ae!==Re||ue!==de||fe!==et)&&(n.stencilFunc(Re,de,et),ae=Re,ue=de,fe=et)},setOp:function(Re,de,et){(ce!==Re||_e!==de||K!==et)&&(n.stencilOp(Re,de,et),ce=Re,_e=de,K=et)},setLocked:function(Re){I=Re},setClear:function(Re){Qe!==Re&&(n.clearStencil(Re),Qe=Re)},reset:function(){I=!1,B=null,ae=null,ue=null,fe=null,ce=null,_e=null,K=null,Qe=null}}}let a=new t,r=new i,o=new s,l={},u=new WeakMap,c={},y={},h={},m=new WeakMap,g=[],x=null,p=!1,d=null,_=null,E=null,S=null,A=null,M=null,f=null,T=new tt(0,0,0),D=0,R=!1,U=null,Y=null,L=null,V=null,Z=null,ie=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,se=0,$=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec($)[1]),q=se>=1):$.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),q=se>=2);let re=null,xe={},te=n.getParameter(n.SCISSOR_BOX),Fe=n.getParameter(n.VIEWPORT),Q=new Bt().fromArray(te),ye=new Bt().fromArray(Fe);function Ae(I,B,ae,ue){let fe=new Uint8Array(4),ce=n.createTexture();n.bindTexture(I,ce),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let _e=0;_e<ae;_e++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,ue,0,n.RGBA,n.UNSIGNED_BYTE,fe):n.texImage2D(B+_e,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,fe);return ce}let Le={};Le[n.TEXTURE_2D]=Ae(n.TEXTURE_2D,n.TEXTURE_2D,1),Le[n.TEXTURE_CUBE_MAP]=Ae(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[n.TEXTURE_2D_ARRAY]=Ae(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Le[n.TEXTURE_3D]=Ae(n.TEXTURE_3D,n.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),we(n.DEPTH_TEST),r.setFunc(ta),Mt(!1),cn(Ku),we(n.CULL_FACE),bt(Ms);function we(I){c[I]!==!0&&(n.enable(I),c[I]=!0)}function Xe(I){c[I]!==!1&&(n.disable(I),c[I]=!1)}function Rt(I,B){return I===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===B&&h[n.READ_FRAMEBUFFER]===B?!1:(n.bindFramebuffer(n.FRAMEBUFFER,B),h[n.DRAW_FRAMEBUFFER]=B,h[n.READ_FRAMEBUFFER]=B,!0):h[I]===B?!1:(n.bindFramebuffer(I,B),h[I]=B,!0)}function Me(I){return I===n.FRAMEBUFFER&&(I=n.DRAW_FRAMEBUFFER),h[I]||null}function Ke(I,B){let ae=g,ue=!1;if(I){ae=m.get(B),ae===void 0&&(ae=[],m.set(B,ae));let fe=I.textures;if(ae.length!==fe.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let ce=0,_e=fe.length;ce<_e;ce++)ae[ce]=n.COLOR_ATTACHMENT0+ce;ae.length=fe.length,ue=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,ue=!0);ue&&n.drawBuffers(ae)}function ht(I){return x!==I?(n.useProgram(I),x=I,!0):!1}let Be={[Ts]:n.FUNC_ADD,[hd]:n.FUNC_SUBTRACT,[dd]:n.FUNC_REVERSE_SUBTRACT};Be[fd]=n.MIN,Be[pd]=n.MAX;let Ot={[md]:n.ZERO,[Zo]:n.ONE,[gd]:n.SRC_COLOR,[tc]:n.SRC_ALPHA,[_d]:n.SRC_ALPHA_SATURATE,[wd]:n.DST_COLOR,[vd]:n.DST_ALPHA,[yd]:n.ONE_MINUS_SRC_COLOR,[ur]:n.ONE_MINUS_SRC_ALPHA,[xd]:n.ONE_MINUS_DST_COLOR,[bd]:n.ONE_MINUS_DST_ALPHA,[Sd]:n.CONSTANT_COLOR,[Md]:n.ONE_MINUS_CONSTANT_COLOR,[Td]:n.CONSTANT_ALPHA,[Ad]:n.ONE_MINUS_CONSTANT_ALPHA};function bt(I,B,ae,ue,fe,ce,_e,K,Qe,Re){if(I===Ms){p===!0&&(Xe(n.BLEND),p=!1);return}if(p===!1&&(we(n.BLEND),p=!0),I!==Ko){if(I!==d||Re!==R){if((_!==Ts||A!==Ts)&&(n.blendEquation(n.FUNC_ADD),_=Ts,A=Ts),Re)switch(I){case la:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFunc(n.ONE,n.ONE);break;case Qu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ec:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:$e("WebGLState: Invalid blending: ",I);break}else switch(I){case la:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Zu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Qu:$e("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ec:$e("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:$e("WebGLState: Invalid blending: ",I);break}E=null,S=null,M=null,f=null,T.set(0,0,0),D=0,d=I,R=Re}return}fe=fe||B,ce=ce||ae,_e=_e||ue,(B!==_||fe!==A)&&(n.blendEquationSeparate(Be[B],Be[fe]),_=B,A=fe),(ae!==E||ue!==S||ce!==M||_e!==f)&&(n.blendFuncSeparate(Ot[ae],Ot[ue],Ot[ce],Ot[_e]),E=ae,S=ue,M=ce,f=_e),(K.equals(T)===!1||Qe!==D)&&(n.blendColor(K.r,K.g,K.b,Qe),T.copy(K),D=Qe),d=I,R=!1}function Vt(I,B){I.side===Gn?Xe(n.CULL_FACE):we(n.CULL_FACE);let ae=I.side===An;B&&(ae=!ae),Mt(ae),I.blending===la&&I.transparent===!1?bt(Ms):bt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let ue=I.stencilWrite;o.setTest(ue),ue&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Wt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):Xe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function cn(I){I!==ld?(we(n.CULL_FACE),I!==Y&&(I===Ku?n.cullFace(n.BACK):I===ud?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xe(n.CULL_FACE),Y=I}function Kt(I){I!==L&&(q&&n.lineWidth(I),L=I)}function Wt(I,B,ae){I?(we(n.POLYGON_OFFSET_FILL),(V!==B||Z!==ae)&&(V=B,Z=ae,r.getReversed()&&(B=-B,ae=-ae),n.polygonOffset(B,ae))):Xe(n.POLYGON_OFFSET_FILL)}function mt(I){I?we(n.SCISSOR_TEST):Xe(n.SCISSOR_TEST)}function Dt(I){I===void 0&&(I=n.TEXTURE0+ie-1),re!==I&&(n.activeTexture(I),re=I)}function N(I,B,ae){ae===void 0&&(re===null?ae=n.TEXTURE0+ie-1:ae=re);let ue=xe[ae];ue===void 0&&(ue={type:void 0,texture:void 0},xe[ae]=ue),(ue.type!==I||ue.texture!==B)&&(re!==ae&&(n.activeTexture(ae),re=ae),n.bindTexture(I,B||Le[I]),ue.type=I,ue.texture=B)}function hn(){let I=xe[re];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function wt(){try{n.compressedTexImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function Et(){try{n.compressedTexImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function pe(){try{n.texSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function Pt(){try{n.texSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function Oe(){try{n.compressedTexSubImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function De(){try{n.compressedTexSubImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function b(){try{n.texStorage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function v(){try{n.texStorage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function C(){try{n.texImage2D(...arguments)}catch(I){$e("WebGLState:",I)}}function W(){try{n.texImage3D(...arguments)}catch(I){$e("WebGLState:",I)}}function k(I){return y[I]!==void 0?y[I]:n.getParameter(I)}function ne(I,B){y[I]!==B&&(n.pixelStorei(I,B),y[I]=B)}function j(I){Q.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function O(I){ye.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function F(I,B){let ae=u.get(B);ae===void 0&&(ae=new WeakMap,u.set(B,ae));let ue=ae.get(I);ue===void 0&&(ue=n.getUniformBlockIndex(B,I.name),n.uniformBlockBinding(B,ue,ue),ae.set(I,ue))}function ee(I,B,ae){let fe=u.get(B).get(I);l[fe]!==ae&&(n.bindBufferBase(n.UNIFORM_BUFFER,fe,ae),l[fe]=ae)}function le(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),r.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),c={},y={},re=null,xe={},h={},l={},m=new WeakMap,g=[],x=null,p=!1,d=null,_=null,E=null,S=null,A=null,M=null,f=null,T=new tt(0,0,0),D=0,R=!1,U=null,Y=null,L=null,V=null,Z=null,Q.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:we,disable:Xe,bindFramebuffer:Rt,getBoundFramebuffer:Me,drawBuffers:Ke,useProgram:ht,setBlending:bt,setMaterial:Vt,setFlipSided:Mt,setCullFace:cn,setLineWidth:Kt,setPolygonOffset:Wt,setScissorTest:mt,activeTexture:Dt,bindTexture:N,unbindTexture:hn,compressedTexImage2D:wt,compressedTexImage3D:Et,texImage2D:C,texImage3D:W,pixelStorei:ne,getParameter:k,updateUBOMapping:F,uniformBlockBinding:ee,texStorage2D:b,texStorage3D:v,texSubImage2D:pe,texSubImage3D:Pt,compressedTexSubImage2D:Oe,compressedTexSubImage3D:De,scissor:j,viewport:O,reset:le}}function Xb(n,e,t,i,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new je,c=new WeakMap,y=new Set,h,m=new WeakMap,g=new Set,x=new FinalizationRegistry(b=>g.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,v){return p?new OffscreenCanvas(b,v):ja("canvas")}function _(b,v,C){let W=1,k=De(b);if((k.width>C||k.height>C)&&(W=C/Math.max(k.width,k.height)),W<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let ne=Math.floor(W*k.width),j=Math.floor(W*k.height);h===void 0&&(h=d(ne,j));let O=v?d(ne,j):h;return O.width=ne,O.height=j,O.getContext("2d").drawImage(b,0,0,ne,j),Ye("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ne+"x"+j+")."),O}else return"data"in b&&Ye("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),b;return b}function E(b){return b.type===Hn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function S(b){n.generateMipmap(b)}function A(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(b,v,C,W,k,ne=!1){if(b!==null){if(n[b]!==void 0)return n[b];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let j;W&&(j=e.get("EXT_texture_norm16"),j||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=v;if(v===n.RED&&(C===n.FLOAT&&(O=n.R32F),C===n.HALF_FLOAT&&(O=n.R16F),C===n.UNSIGNED_BYTE&&(O=n.R8),C===n.UNSIGNED_SHORT&&j&&(O=j.R16_EXT),C===n.SHORT&&j&&(O=j.R16_SNORM_EXT)),v===n.RED_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.R8UI),C===n.UNSIGNED_SHORT&&(O=n.R16UI),C===n.UNSIGNED_INT&&(O=n.R32UI),C===n.BYTE&&(O=n.R8I),C===n.SHORT&&(O=n.R16I),C===n.INT&&(O=n.R32I)),v===n.RG&&(C===n.FLOAT&&(O=n.RG32F),C===n.HALF_FLOAT&&(O=n.RG16F),C===n.UNSIGNED_BYTE&&(O=n.RG8),C===n.UNSIGNED_SHORT&&j&&(O=j.RG16_EXT),C===n.SHORT&&j&&(O=j.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RG8UI),C===n.UNSIGNED_SHORT&&(O=n.RG16UI),C===n.UNSIGNED_INT&&(O=n.RG32UI),C===n.BYTE&&(O=n.RG8I),C===n.SHORT&&(O=n.RG16I),C===n.INT&&(O=n.RG32I)),v===n.RGB_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RGB8UI),C===n.UNSIGNED_SHORT&&(O=n.RGB16UI),C===n.UNSIGNED_INT&&(O=n.RGB32UI),C===n.BYTE&&(O=n.RGB8I),C===n.SHORT&&(O=n.RGB16I),C===n.INT&&(O=n.RGB32I)),v===n.RGBA_INTEGER&&(C===n.UNSIGNED_BYTE&&(O=n.RGBA8UI),C===n.UNSIGNED_SHORT&&(O=n.RGBA16UI),C===n.UNSIGNED_INT&&(O=n.RGBA32UI),C===n.BYTE&&(O=n.RGBA8I),C===n.SHORT&&(O=n.RGBA16I),C===n.INT&&(O=n.RGBA32I)),v===n.RGB&&(C===n.UNSIGNED_SHORT&&j&&(O=j.RGB16_EXT),C===n.SHORT&&j&&(O=j.RGB16_SNORM_EXT),C===n.UNSIGNED_INT_5_9_9_9_REV&&(O=n.RGB9_E5),C===n.UNSIGNED_INT_10F_11F_11F_REV&&(O=n.R11F_G11F_B10F)),v===n.RGBA){let F=ne?Xa:lt.getTransfer(k);C===n.FLOAT&&(O=n.RGBA32F),C===n.HALF_FLOAT&&(O=n.RGBA16F),C===n.UNSIGNED_BYTE&&(O=F===At?n.SRGB8_ALPHA8:n.RGBA8),C===n.UNSIGNED_SHORT&&j&&(O=j.RGBA16_EXT),C===n.SHORT&&j&&(O=j.RGBA16_SNORM_EXT),C===n.UNSIGNED_SHORT_4_4_4_4&&(O=n.RGBA4),C===n.UNSIGNED_SHORT_5_5_5_1&&(O=n.RGB5_A1)}return(O===n.R16F||O===n.R32F||O===n.RG16F||O===n.RG32F||O===n.RGBA16F||O===n.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function f(b,v){let C;return b?v===null||v===ni||v===As?C=n.DEPTH24_STENCIL8:v===Hn?C=n.DEPTH32F_STENCIL8:v===ua&&(C=n.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===ni||v===As?C=n.DEPTH_COMPONENT24:v===Hn?C=n.DEPTH_COMPONENT32F:v===ua&&(C=n.DEPTH_COMPONENT16),C}function T(b,v){return E(b)===!0||b.isFramebufferTexture&&b.minFilter!==Yt&&b.minFilter!==Mn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function D(b){let v=new WeakRef(b);i.get(b).__ref=v,g.add(v),x.register(b,v,v)}function R(b){let v=i.get(b).__ref;v!==void 0&&(g.delete(v),x.unregister(v))}function U(b){L(b.target)}function Y(b){V(b.target)}function L(b){b.removeEventListener("dispose",U),R(b),ie(b),b.isVideoTexture&&c.delete(b),b.isHTMLTexture&&y.delete(b)}function V(b){b.removeEventListener("dispose",Y),R(b),se(b)}function Z(){for(let b of g){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):L(v))}g.clear(),y.clear()}function ie(b){let v=i.get(b);if(v.__webglInit===void 0)return;let C=b.source,W=m.get(C);if(W){let k=W[v.__cacheKey];k.usedTimes--,k.usedTimes===0&&q(b),Object.keys(W).length===0&&m.delete(C)}i.remove(b)}function q(b){let v=i.get(b);n.deleteTexture(v.__webglTexture);let C=b.source,W=m.get(C);delete W[v.__cacheKey],r.memory.textures--}function se(b){let v=i.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let C=b.depthTexture;if(C&&C.renderTarget===b&&L(C),b.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(v.__webglFramebuffer[k]))for(let ne=0;ne<v.__webglFramebuffer[k].length;ne++)n.deleteFramebuffer(v.__webglFramebuffer[k][ne]);else n.deleteFramebuffer(v.__webglFramebuffer[k]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[k])}else{if(Array.isArray(v.__webglFramebuffer))for(let k=0;k<v.__webglFramebuffer.length;k++)n.deleteFramebuffer(v.__webglFramebuffer[k]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let k=0;k<v.__webglColorRenderbuffer.length;k++)v.__webglColorRenderbuffer[k]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[k]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let W=b.textures;for(let k=0,ne=W.length;k<ne;k++){let j=i.get(W[k]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),r.memory.textures--),i.remove(W[k])}i.remove(b)}let $=0;function re(){$=0}function xe(){return $}function te(b){$=b}function Fe(){let b=$;return b>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,b}function Q(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function ye(b,v){let C=i.get(b);if(b.isVideoTexture&&Pt(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&C.__version!==b.version){let W=b.image;if(W===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{bt(C,b,v);return}}else b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,C.__webglTexture,n.TEXTURE0+v)}function Ae(b,v){let C=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version){bt(C,b,v);return}else b.isExternalTexture&&(C.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,C.__webglTexture,n.TEXTURE0+v)}function Le(b,v){let C=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&C.__version!==b.version){bt(C,b,v);return}t.bindTexture(n.TEXTURE_3D,C.__webglTexture,n.TEXTURE0+v)}function we(b,v){let C=i.get(b);if(b.version>0&&C.__version!==b.version){Vt(C,b,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,C.__webglTexture,n.TEXTURE0+v)}let Xe={[Mo]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[To]:n.MIRRORED_REPEAT},Rt={[Yt]:n.NEAREST,[Qo]:n.NEAREST_MIPMAP_NEAREST,[hc]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Cd]:n.LINEAR_MIPMAP_NEAREST,[Bi]:n.LINEAR_MIPMAP_LINEAR},Me={[Ld]:n.NEVER,[_c]:n.ALWAYS,[Nd]:n.LESS,[wc]:n.LEQUAL,[Dd]:n.EQUAL,[xc]:n.GEQUAL,[Ud]:n.GREATER,[Fd]:n.NOTEQUAL};function Ke(b,v){let C=v.magFilter,W=v.minFilter;if(v.type===Hn&&v.format!==fi&&v.format!==vi&&e.has("OES_texture_float_linear")===!1&&((C!==Yt||W!==Yt&&W!==Qo)&&di("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=Yt,W=W!==Yt&&W!==Mn&&v.mipmaps.length>0?Qo:Yt),n.texParameteri(b,n.TEXTURE_WRAP_S,Xe[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Xe[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Xe[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,Rt[C]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,Rt[W]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Me[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Yt||v.minFilter!==hc&&v.minFilter!==Bi||v.type===Hn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ht(b,v){let C=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",U),D(v));let W=v.source,k=m.get(W);k===void 0&&(k={},m.set(W,k));let ne=Q(v);if(ne!==b.__cacheKey){k[ne]===void 0&&(k[ne]={texture:n.createTexture(),usedTimes:0},r.memory.textures++,C=!0),k[ne].usedTimes++;let j=k[b.__cacheKey];j!==void 0&&(k[b.__cacheKey].usedTimes--,j.usedTimes===0&&q(v)),b.__cacheKey=ne,b.__webglTexture=k[ne].texture}return C}function Be(b,v,C){return Math.floor(Math.floor(b/C)/v)}function Ot(b,v,C,W){let ne=b.updateRanges;if(ne.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,C,W,v.data);else{ne.sort((le,I)=>le.start-I.start);let j=0;for(let le=1;le<ne.length;le++){let I=ne[j],B=ne[le],ae=I.start+I.count,ue=Be(B.start,v.width,4),fe=Be(I.start,v.width,4);B.start<=ae+1&&ue===fe&&Be(B.start+B.count-1,v.width,4)===ue?I.count=Math.max(I.count,B.start+B.count-I.start):(++j,ne[j]=B)}ne.length=j+1;let O=t.getParameter(n.UNPACK_ROW_LENGTH),F=t.getParameter(n.UNPACK_SKIP_PIXELS),ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let le=0,I=ne.length;le<I;le++){let B=ne[le],ae=Math.floor(B.start/4),ue=Math.ceil(B.count/4),fe=ae%v.width,ce=Math.floor(ae/v.width),_e=ue,K=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(n.TEXTURE_2D,0,fe,ce,_e,K,C,W,v.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,O),t.pixelStorei(n.UNPACK_SKIP_PIXELS,F),t.pixelStorei(n.UNPACK_SKIP_ROWS,ee)}}function bt(b,v,C){let W=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(W=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(W=n.TEXTURE_3D);let k=ht(b,v),ne=v.source;t.bindTexture(W,b.__webglTexture,n.TEXTURE0+C);let j=i.get(ne);if(ne.version!==j.__version||k===!0){if(t.activeTexture(n.TEXTURE0+C),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let K=lt.getPrimaries(lt.workingColorSpace),Qe=v.colorSpace===ai?null:lt.getPrimaries(v.colorSpace),Re=v.colorSpace===ai||K===Qe?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let F=_(v.image,!1,s.maxTextureSize);F=Oe(v,F);let ee=a.convert(v.format,v.colorSpace),le=a.convert(v.type),I=M(v.internalFormat,ee,le,v.normalized,v.colorSpace,v.isVideoTexture);Ke(W,v);let B,ae=v.mipmaps,ue=v.isVideoTexture!==!0,fe=j.__version===void 0||k===!0,ce=ne.dataReady,_e=T(v,F);if(v.isDepthTexture)I=f(v.format===vi,v.type),fe&&(ue?t.texStorage2D(n.TEXTURE_2D,1,I,F.width,F.height):t.texImage2D(n.TEXTURE_2D,0,I,F.width,F.height,0,ee,le,null));else if(v.isDataTexture)if(ae.length>0){ue&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,I,ae[0].width,ae[0].height);for(let K=0,Qe=ae.length;K<Qe;K++)B=ae[K],ue?ce&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,B.width,B.height,ee,le,B.data):t.texImage2D(n.TEXTURE_2D,K,I,B.width,B.height,0,ee,le,B.data);v.generateMipmaps=!1}else ue?(fe&&t.texStorage2D(n.TEXTURE_2D,_e,I,F.width,F.height),ce&&Ot(v,F,ee,le)):t.texImage2D(n.TEXTURE_2D,0,I,F.width,F.height,0,ee,le,F.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){ue&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,I,ae[0].width,ae[0].height,F.depth);for(let K=0,Qe=ae.length;K<Qe;K++)if(B=ae[K],v.format!==si)if(ee!==null)if(ue){if(ce)if(v.layerUpdates.size>0){let Re=Cc(B.width,B.height,v.format,v.type);for(let de of v.layerUpdates){let et=B.data.subarray(de*Re/B.data.BYTES_PER_ELEMENT,(de+1)*Re/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,de,B.width,B.height,1,ee,et)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,B.width,B.height,F.depth,ee,B.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,K,I,B.width,B.height,F.depth,0,B.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?ce&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,K,0,0,0,B.width,B.height,F.depth,ee,le,B.data):t.texImage3D(n.TEXTURE_2D_ARRAY,K,I,B.width,B.height,F.depth,0,ee,le,B.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{ue&&fe&&t.texStorage2D(n.TEXTURE_2D,_e,I,ae[0].width,ae[0].height);for(let K=0,Qe=ae.length;K<Qe;K++)B=ae[K],v.format!==si?ee!==null?ue?ce&&t.compressedTexSubImage2D(n.TEXTURE_2D,K,0,0,B.width,B.height,ee,B.data):t.compressedTexImage2D(n.TEXTURE_2D,K,I,B.width,B.height,0,B.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?ce&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,B.width,B.height,ee,le,B.data):t.texImage2D(n.TEXTURE_2D,K,I,B.width,B.height,0,ee,le,B.data)}else if(v.isDataArrayTexture)if(ue){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,_e,I,F.width,F.height,F.depth),ce)if(v.layerUpdates.size>0){let K=Cc(F.width,F.height,v.format,v.type);for(let Qe of v.layerUpdates){let Re=F.data.subarray(Qe*K/F.data.BYTES_PER_ELEMENT,(Qe+1)*K/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Qe,F.width,F.height,1,ee,le,Re)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ee,le,F.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,I,F.width,F.height,F.depth,0,ee,le,F.data);else if(v.isData3DTexture)ue?(fe&&t.texStorage3D(n.TEXTURE_3D,_e,I,F.width,F.height,F.depth),ce&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ee,le,F.data)):t.texImage3D(n.TEXTURE_3D,0,I,F.width,F.height,F.depth,0,ee,le,F.data);else if(v.isFramebufferTexture){if(fe)if(ue)t.texStorage2D(n.TEXTURE_2D,_e,I,F.width,F.height);else{let K=F.width,Qe=F.height;for(let Re=0;Re<_e;Re++)t.texImage2D(n.TEXTURE_2D,Re,I,K,Qe,0,ee,le,null),K>>=1,Qe>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let K=n.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==K){K.appendChild(F),y.add(v),K.onpaint=et=>{let Gt=et.changedElements;for(let Ut of y)Gt.includes(Ut.image)&&(Ut.needsUpdate=!0)},K.requestPaint();return}let Qe;try{Qe=K.getElementImageDefaultSize(F)}catch(et){if(et.name!=="InvalidStateError")throw et;K.requestPaint();return}let Re=Math.ceil(Qe.width),de=Math.ceil(Qe.height);if(Re===0||de===0)return;(fe||b.__width!==Re||b.__height!==de)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Re,de,0,n.RGBA,n.UNSIGNED_BYTE,null),b.__width=Re,b.__height=de),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,F,{width:Re,height:de}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ue&&fe){let K=De(ae[0]);t.texStorage2D(n.TEXTURE_2D,_e,I,K.width,K.height)}for(let K=0,Qe=ae.length;K<Qe;K++)B=ae[K],ue?ce&&t.texSubImage2D(n.TEXTURE_2D,K,0,0,ee,le,B):t.texImage2D(n.TEXTURE_2D,K,I,ee,le,B);v.generateMipmaps=!1}else if(ue){if(fe){let K=De(F);t.texStorage2D(n.TEXTURE_2D,_e,I,K.width,K.height)}ce&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ee,le,F)}else t.texImage2D(n.TEXTURE_2D,0,I,ee,le,F);E(v)&&v.mipmapsAutoUpdate===!0&&S(W),j.__version=ne.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Vt(b,v,C){if(v.image.length!==6)return;let W=ht(b,v),k=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+C);let ne=i.get(k);if(k.version!==ne.__version||W===!0){t.activeTexture(n.TEXTURE0+C);let j=lt.getPrimaries(lt.workingColorSpace),O=v.colorSpace===ai?null:lt.getPrimaries(v.colorSpace),F=v.colorSpace===ai||j===O?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ee=v.isCompressedTexture||v.image[0].isCompressedTexture,le=v.image[0]&&v.image[0].isDataTexture,I=[];for(let de=0;de<6;de++)!ee&&!le?I[de]=_(v.image[de],!0,s.maxCubemapSize):I[de]=le?v.image[de].image:v.image[de],I[de]=Oe(v,I[de]);let B=I[0],ae=a.convert(v.format,v.colorSpace),ue=a.convert(v.type),fe=M(v.internalFormat,ae,ue,v.normalized,v.colorSpace),ce=v.isVideoTexture!==!0,_e=ne.__version===void 0||W===!0,K=k.dataReady,Qe=T(v,B);Ke(n.TEXTURE_CUBE_MAP,v);let Re;if(v.isDepthTexture){if(fe=f(v.format===vi,v.type),_e)if(ce)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,fe,B.width,B.height);else for(let de=0;de<6;de++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,B.width,B.height,0,ae,ue,null)}else if(ee){ce&&_e&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,fe,B.width,B.height);for(let de=0;de<6;de++){Re=I[de].mipmaps;for(let et=0;et<Re.length;et++){let Gt=Re[et];v.format!==si?ae!==null?ce?K&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,0,0,Gt.width,Gt.height,ae,Gt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,fe,Gt.width,Gt.height,0,Gt.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,0,0,Gt.width,Gt.height,ae,ue,Gt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et,fe,Gt.width,Gt.height,0,ae,ue,Gt.data)}}}else{if(Re=v.mipmaps,ce&&_e){Re.length>0&&Qe++;let de=De(I[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Qe,fe,de.width,de.height)}for(let de=0;de<6;de++)if(le){ce?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,I[de].width,I[de].height,ae,ue,I[de].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,I[de].width,I[de].height,0,ae,ue,I[de].data);for(let et=0;et<Re.length;et++){let Ut=Re[et].image[de].image;ce?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,0,0,Ut.width,Ut.height,ae,ue,Ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,fe,Ut.width,Ut.height,0,ae,ue,Ut.data)}}else{ce?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae,ue,I[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,ae,ue,I[de]);for(let et=0;et<Re.length;et++){let Gt=Re[et];ce?K&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,0,0,ae,ue,Gt.image[de]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+de,et+1,fe,ae,ue,Gt.image[de])}}}E(v)&&v.mipmapsAutoUpdate===!0&&S(n.TEXTURE_CUBE_MAP),ne.__version=k.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Mt(b,v,C,W,k,ne){let j=a.convert(C.format,C.colorSpace),O=a.convert(C.type),F=M(C.internalFormat,j,O,C.normalized,C.colorSpace),ee=i.get(v),le=i.get(C);if(le.__renderTarget=v,!ee.__hasExternalTextures){let I=Math.max(1,v.width>>ne),B=Math.max(1,v.height>>ne);k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?t.texImage3D(k,ne,F,I,B,v.depth,0,j,O,null):t.texImage2D(k,ne,F,I,B,0,j,O,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),pe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,W,k,le.__webglTexture,0,Et(v)):(k===n.TEXTURE_2D||k>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,W,k,le.__webglTexture,ne),t.bindFramebuffer(n.FRAMEBUFFER,null)}function cn(b,v,C){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){let W=v.depthTexture,k=W&&W.isDepthTexture?W.type:null,ne=f(v.stencilBuffer,k),j=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;pe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(v),ne,v.width,v.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(v),ne,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ne,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,b)}else{let W=v.textures;for(let k=0;k<W.length;k++){let ne=W[k],j=a.convert(ne.format,ne.colorSpace),O=a.convert(ne.type),F=M(ne.internalFormat,j,O,ne.normalized,ne.colorSpace);pe(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Et(v),F,v.width,v.height):C?n.renderbufferStorageMultisample(n.RENDERBUFFER,Et(v),F,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,F,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Kt(b,v,C){let W=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=i.get(v.depthTexture);k.__renderTarget=v;let ne=W?v.depthTexture.image[0]:v.depthTexture.image;(!k.__webglTexture||ne.width!==v.width||ne.height!==v.height)&&(ne.width=v.width,ne.height=v.height,v.depthTexture.needsUpdate=!0),W?we(v.depthTexture,0):ye(v.depthTexture,0);let j=k.__webglTexture,O=Et(v),F=W?n.TEXTURE_CUBE_MAP_POSITIVE_X+C:n.TEXTURE_2D,ee=v.depthTexture.format===vi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===fi)pe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,F,j,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ee,F,j,0);else if(v.depthTexture.format===vi)pe(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ee,F,j,0,O):n.framebufferTexture2D(n.FRAMEBUFFER,ee,F,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Wt(b){let v=i.get(b),C=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let W=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),W){let k=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,W.removeEventListener("dispose",k)};W.addEventListener("dispose",k),v.__depthDisposeCallback=k}v.__boundDepthTexture=W}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(C)for(let W=0;W<6;W++)Kt(v.__webglFramebuffer[W],b,W);else b.texture.mipmaps.length>0?Kt(v.__webglFramebuffer[0],b,0):Kt(v.__webglFramebuffer,b,0);else if(C){v.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[W]),v.__webglDepthbuffer[W]===void 0)v.__webglDepthbuffer[W]=n.createRenderbuffer(),cn(v.__webglDepthbuffer[W],b,!1);else{let k=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer[W];n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,ne)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),cn(v.__webglDepthbuffer,b,!1);else{let k=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ne=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ne),n.framebufferRenderbuffer(n.FRAMEBUFFER,k,n.RENDERBUFFER,ne)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function mt(b,v,C){let W=i.get(b);v!==void 0&&Mt(W.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),C!==void 0&&Wt(b)}function Dt(b){let v=b.texture,C=i.get(b),W=i.get(v);b.addEventListener("dispose",Y),D(b);let k=b.textures,ne=b.isWebGLCubeRenderTarget===!0,j=k.length>1;if(j||(W.__webglTexture===void 0&&(W.__webglTexture=n.createTexture()),W.__version=v.version,r.memory.textures++),ne){C.__webglFramebuffer=[];for(let O=0;O<6;O++)if(v.mipmaps.length>0){C.__webglFramebuffer[O]=[];for(let F=0;F<v.mipmaps.length;F++)C.__webglFramebuffer[O][F]=n.createFramebuffer()}else C.__webglFramebuffer[O]=n.createFramebuffer()}else{if(v.mipmaps.length>0){C.__webglFramebuffer=[];for(let O=0;O<v.mipmaps.length;O++)C.__webglFramebuffer[O]=n.createFramebuffer()}else C.__webglFramebuffer=n.createFramebuffer();if(j)for(let O=0,F=k.length;O<F;O++){let ee=i.get(k[O]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),r.memory.textures++)}if(b.samples>0&&pe(b)===!1){C.__webglMultisampledFramebuffer=n.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let O=0;O<k.length;O++){let F=k[O];C.__webglColorRenderbuffer[O]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,C.__webglColorRenderbuffer[O]);let ee=a.convert(F.format,F.colorSpace),le=a.convert(F.type),I=M(F.internalFormat,ee,le,F.normalized,F.colorSpace,b.isXRRenderTarget===!0),B=Et(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,B,I,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+O,n.RENDERBUFFER,C.__webglColorRenderbuffer[O])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(C.__webglDepthRenderbuffer=n.createRenderbuffer(),cn(C.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ne){t.bindTexture(n.TEXTURE_CUBE_MAP,W.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,v);for(let O=0;O<6;O++)if(v.mipmaps.length>0)for(let F=0;F<v.mipmaps.length;F++)Mt(C.__webglFramebuffer[O][F],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,F);else Mt(C.__webglFramebuffer[O],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);E(v)?S(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(j){for(let O=0,F=k.length;O<F;O++){let ee=k[O],le=i.get(ee),I=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(I=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(I,le.__webglTexture),Ke(I,ee),Mt(C.__webglFramebuffer,b,ee,n.COLOR_ATTACHMENT0+O,I,0),E(ee)&&S(I)}t.unbindTexture()}else{let O=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(O=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(O,W.__webglTexture),Ke(O,v),v.mipmaps.length>0)for(let F=0;F<v.mipmaps.length;F++)Mt(C.__webglFramebuffer[F],b,v,n.COLOR_ATTACHMENT0,O,F);else Mt(C.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,O,0);E(v)?S(O):v.mipmaps.length>0&&n.texParameteri(O,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Wt(b)}function N(b){let v=b.textures;for(let C=0,W=v.length;C<W;C++){let k=v[C];if(E(k)&&k.mipmapsAutoUpdate===!0){let ne=A(b),j=i.get(k).__webglTexture;t.bindTexture(ne,j),S(ne),t.unbindTexture()}}}let hn=[];function wt(b){if(b.samples>0){if(pe(b)===!1){let v=b.textures,C=b.width,W=b.height,k=n.COLOR_BUFFER_BIT,ne=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=i.get(b),O=v.length>1;if(O)for(let ee=0;ee<v.length;ee++)t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ee=0;ee<v.length;ee++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(k|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(k|=n.STENCIL_BUFFER_BIT)),O){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let le=i.get(v[ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,le,0)}n.blitFramebuffer(0,0,C,W,0,0,C,W,k,n.NEAREST),l===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+ee),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&hn.push(ne),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),O)for(let ee=0;ee<v.length;ee++){t.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let le=i.get(v[ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,j.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.TEXTURE_2D,le,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function Et(b){return Math.min(s.maxSamples,b.samples)}function pe(b){let v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Pt(b){let v=r.render.frame;c.get(b)!==v&&(c.set(b,v),b.update())}function Oe(b,v){let C=b.colorSpace,W=b.format,k=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||C!==ws&&C!==ai&&(lt.getTransfer(C)===At?(W!==si||k!==Nn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):$e("WebGLTextures: Unsupported texture color space:",C)),v}function De(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(u.width=b.naturalWidth||b.width,u.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(u.width=b.displayWidth,u.height=b.displayHeight):(u.width=b.width,u.height=b.height),u}this.allocateTextureUnit=Fe,this.resetTextureUnits=re,this.getTextureUnits=xe,this.setTextureUnits=te,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Le,this.setTextureCube=we,this.rebindTextures=mt,this.setupRenderTarget=Dt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pe,this.dispose=Z}function Yb(n,e){function t(i,s=ai){let a,r=lt.getTransfer(s);if(i===Nn)return n.UNSIGNED_BYTE;if(i===tl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===nl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===pc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===mc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===dc)return n.BYTE;if(i===fc)return n.SHORT;if(i===ua)return n.UNSIGNED_SHORT;if(i===el)return n.INT;if(i===ni)return n.UNSIGNED_INT;if(i===Hn)return n.FLOAT;if(i===ii)return n.HALF_FLOAT;if(i===gc)return n.ALPHA;if(i===yc)return n.RGB;if(i===si)return n.RGBA;if(i===fi)return n.DEPTH_COMPONENT;if(i===vi)return n.DEPTH_STENCIL;if(i===vc)return n.RED;if(i===il)return n.RED_INTEGER;if(i===rs)return n.RG;if(i===sl)return n.RG_INTEGER;if(i===al)return n.RGBA_INTEGER;if(i===dr||i===fr||i===pr||i===mr)if(r===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===dr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===pr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===dr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===pr)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===rl||i===ol||i===ll||i===ul)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===rl)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ol)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ll)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ul)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cl||i===hl||i===dl||i===fl||i===pl||i===gr||i===ml)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cl||i===hl)return r===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===dl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===fl)return a.COMPRESSED_R11_EAC;if(i===pl)return a.COMPRESSED_SIGNED_R11_EAC;if(i===gr)return a.COMPRESSED_RG11_EAC;if(i===ml)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===gl||i===yl||i===vl||i===bl||i===wl||i===xl||i===_l||i===Sl||i===Ml||i===Tl||i===Al||i===El||i===Il||i===Cl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===gl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===bl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===wl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===_l)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ml)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Al)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===El)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Rl||i===kl||i===Pl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Rl)return r===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===kl)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Pl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ll||i===Nl||i===yr||i===Dl)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ll)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Nl)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===yr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Dl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===As?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var jb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Jb=`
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

}`,Wc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ar(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Bn({vertexShader:jb,fragmentShader:Jb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new gi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends pi{constructor(e,t){super();let i=this,s=null,a=1,r=null,o="local-floor",l=1,u=null,c=null,y=null,h=null,m=null,g=null,x=typeof XRWebGLBinding<"u",p=new Wc,d={},_=t.getContextAttributes(),E=null,S=null,A=[],M=[],f=new je,T=null,D=null,R=new wn;R.viewport=new Bt;let U=new wn;U.viewport=new Bt;let Y=[R,U],L=new jo,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=A[Q];return ye===void 0&&(ye=new sa,A[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=A[Q];return ye===void 0&&(ye=new sa,A[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=A[Q];return ye===void 0&&(ye=new sa,A[Q]=ye),ye.getHandSpace()};function ie(Q){let ye=M.indexOf(Q.inputSource);if(ye===-1)return;let Ae=A[ye];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,u||r),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",ie),s.removeEventListener("selectstart",ie),s.removeEventListener("selectend",ie),s.removeEventListener("squeeze",ie),s.removeEventListener("squeezestart",ie),s.removeEventListener("squeezeend",ie),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",se);for(let Q=0;Q<A.length;Q++){let ye=M[Q];ye!==null&&(M[Q]=null,A[Q].disconnect(ye))}V=null,Z=null,p.reset();for(let Q in d)delete d[Q];if(e.setRenderTarget(E),m=null,h=null,y=null,s=null,S=null,Fe.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,i.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return u||r},this.setReferenceSpace=function(Q){u=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return y===null&&x&&(y=new XRWebGLBinding(s,t)),y},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ie),s.addEventListener("selectstart",ie),s.addEventListener("selectend",ie),s.addEventListener("squeeze",ie),s.addEventListener("squeezestart",ie),s.addEventListener("squeezeend",ie),s.addEventListener("end",q),s.addEventListener("inputsourceschange",se),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Le=null,we=null;_.depth&&(we=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=_.stencil?vi:fi,Le=_.stencil?As:ni);let Xe={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:a};y=this.getBinding(),h=y.createProjectionLayer(Xe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new _n(h.textureWidth,h.textureHeight,{format:si,type:Nn,depthTexture:new Oi(h.textureWidth,h.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new _n(m.framebufferWidth,m.framebufferHeight,{format:si,type:Nn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,r=await s.requestReferenceSpace(o),Fe.setContext(s),Fe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(Q){for(let ye=0;ye<Q.removed.length;ye++){let Ae=Q.removed[ye],Le=M.indexOf(Ae);Le>=0&&(M[Le]=null,A[Le].disconnect(Ae))}for(let ye=0;ye<Q.added.length;ye++){let Ae=Q.added[ye],Le=M.indexOf(Ae);if(Le===-1){for(let Xe=0;Xe<A.length;Xe++)if(Xe>=M.length){M.push(Ae),Le=Xe;break}else if(M[Xe]===null){M[Xe]=Ae,Le=Xe;break}if(Le===-1)break}let we=A[Le];we&&we.connect(Ae)}}function $(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,Ae=Q.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),L.near=U.near=R.near=ye,L.far=U.far=R.far=Ae,(V!==L.near||Z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,Z=L.far),L.layers.mask=Q.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Le=Q.parent,we=L.cameras;$(L,Le);for(let Xe=0;Xe<we.length;Xe++)$(we[Xe],Le);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),re(Q,L,Le)};function re(Q,ye,Ae){Ae===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=Eo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Q){return d[Q]};let xe=null;function te(Q,ye){if(c=ye.getViewerPose(u||r),g=ye,c!==null){let Ae=c.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Le=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Le=!0);for(let Me=0;Me<Ae.length;Me++){let Ke=Ae[Me],ht=null;if(m!==null)ht=m.getViewport(Ke);else{let Ot=y.getViewSubImage(h,Ke);ht=Ot.viewport,Me===0&&(e.setRenderTargetTextures(S,Ot.colorTexture,Ot.depthStencilTexture),e.setRenderTarget(S))}let Be=Y[Me];Be===void 0&&(Be=new wn,Be.layers.enable(Me),Be.viewport=new Bt,Y[Me]=Be),Be.matrix.fromArray(Ke.transform.matrix),Be.matrix.decompose(Be.position,Be.quaternion,Be.scale),Be.projectionMatrix.fromArray(Ke.projectionMatrix),Be.projectionMatrixInverse.copy(Be.projectionMatrix).invert(),Be.viewport.set(ht.x,ht.y,ht.width,ht.height),Me===0&&(L.matrix.copy(Be.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Le===!0&&L.cameras.push(Be)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){y=i.getBinding();let Me=y.getDepthInformation(Ae[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(we&&we.includes("camera-access")&&x){e.state.unbindTexture(),y=i.getBinding();for(let Me=0;Me<Ae.length;Me++){let Ke=Ae[Me].camera;if(Ke){let ht=d[Ke];ht||(ht=new ar,d[Ke]=ht);let Be=y.getCameraImage(Ke);ht.sourceTexture=Be}}}}for(let Ae=0;Ae<A.length;Ae++){let Le=M[Ae],we=A[Ae];Le!==null&&we!==void 0&&we.update(Le,ye,u||r)}xe&&xe(Q,ye),ye.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ye}),g=null}let Fe=new mf;Fe.setAnimationLoop(te),this.setAnimationLoop=function(Q){xe=Q},this.dispose=function(){}}},Kb=new $t,Tf=new Ze;Tf.set(-1,0,0,0,1,0,0,0,1);function Zb(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,Ac(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,_,E,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),y(p,d)):d.isMeshPhongMaterial?(a(p,d),c(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(a(p,d),g(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),x(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,_,E):d.isSpriteMaterial?u(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===An&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===An&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let _=e.get(d),E=_.envMap,S=_.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(Kb.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Tf),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,_,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*_,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function y(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,_){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=_.texture,p.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,d){d.matcap&&(p.matcap.value=d.matcap)}function x(p,d){let _=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(_.matrixWorld),p.nearDistance.value=_.shadow.camera.near,p.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qb(n,e,t,i){let s={},a={};function r(_,E){let S=E.program;i.uniformBlockBinding(_,S,s[_.id])}function o(_,E){let S=s[_.id];S===void 0&&(g(_),S=l(_),s[_.id]=S,_.addEventListener("dispose",p));let A=E.program;i.updateUBOMapping(_,A);let M=e.render.frame;a[_.id]!==M&&(u(_),a[_.id]=M)}function l(_){let E=n.createBuffer(),S=_.__size,A=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,E),n.bufferData(n.UNIFORM_BUFFER,S,A),n.bindBuffer(n.UNIFORM_BUFFER,null),E}function u(_){let E=s[_.id],S=_.uniforms,A=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let M=0,f=S.length;M<f;M++){let T=S[M];if(Array.isArray(T))for(let D=0,R=T.length;D<R;D++)c(T[D],M,D,A);else c(T,M,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function c(_,E,S,A){if(h(_,E,S,A)===!0){let M=_.__offset,f=_.value;if(Array.isArray(f)){let T=0;for(let D=0;D<f.length;D++){let R=f[D],U=x(R,!0);y(R,_.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else y(f,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function y(_,E,S){typeof _=="number"||typeof _=="boolean"?E[S]=_:_.isMatrix3?(E[S]=_.elements[0],E[S+1]=_.elements[1],E[S+2]=_.elements[2],E[S+3]=0,E[S+4]=_.elements[3],E[S+5]=_.elements[4],E[S+6]=_.elements[5],E[S+7]=0,E[S+8]=_.elements[6],E[S+9]=_.elements[7],E[S+10]=_.elements[8],E[S+11]=0):ArrayBuffer.isView(_)?E.set(_.subarray(0,E.length-S),S):_.toArray(E,S)}function h(_,E,S,A){let M=_.value,f=E+"_"+S;if(Array.isArray(M)){A[f]===void 0&&(A[f]=[]);let T=A[f],D=!1;for(let R=0;R<M.length;R++)m(M[R],T,R)===!0&&(D=!0);return D}return m(M,A,f)}function m(_,E,S){if(E[S]===void 0)return typeof _=="number"||typeof _=="boolean"?E[S]=_:ArrayBuffer.isView(_)?E[S]=_.slice():E[S]=_.clone(),!0;{let A=E[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return E[S]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(A.equals(_)===!1)return A.copy(_),!0}}return!1}function g(_){let E=_.uniforms,S=0,A=16;for(let f=0,T=E.length;f<T;f++){let D=Array.isArray(E[f])?E[f]:[E[f]];for(let R=0,U=D.length;R<U;R++){let Y=D[R],L=Array.isArray(Y.value)?Y.value:[Y.value],V=Array.isArray(E[f])||Array.isArray(Y.value),Z=S;for(let q=0,se=L.length;q<se;q++){let $=L[q],re=x($,V),xe=S%A,te=xe%re.boundary,Fe=xe+te;S+=te,Fe!==0&&A-Fe<re.storage&&(S+=A-Fe),q===0&&(Z=S),S+=re.storage}let ie=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ie((S-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let M=S%A;return M>0&&(S+=A-M),_.__size=S,_.__cache={},this}function x(_,E){let S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=16,S.storage=48):_.isMatrix4?(S.boundary=16,S.storage=64):_.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",_),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(_){let E=_.target;E.removeEventListener("dispose",p),n.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function d(){for(let _ in s)n.deleteBuffer(s[_]);s={},a={}}return{bind:r,update:o,dispose:d}}var ew=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),bi=null;function tw(){return bi===null&&(bi=new Po(ew,16,16,rs,ii),bi.name="DFG_LUT",bi.minFilter=Mn,bi.magFilter=Mn,bi.wrapS=hi,bi.wrapT=hi,bi.generateMipmaps=!1,bi.needsUpdate=!0),bi}var Hl=class{constructor(e={}){let{canvas:t=zd(),context:i=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:u=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:y=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Nn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=r;let x=m,p=new Set([al,sl,il]),d=new Set([Nn,ni,ua,As,tl,nl]),_=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,f=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=yi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,Y=null,L=null,V=null,Z=null;this._outputColorSpace=Pn;let ie=0,q=0,se=null,$=-1,re=null,xe=new Bt,te=new Bt,Fe=null,Q=new tt(0),ye=0,Ae=t.width,Le=t.height,we=1,Xe=null,Rt=null,Me=new Bt(0,0,Ae,Le),Ke=new Bt(0,0,Ae,Le),ht=!1,Be=new Ss,Ot=new Lo,bt=!1,Vt=!1,Mt=new $t,cn=new J,Kt=new Bt,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},mt=!1;function Dt(){return se===null?we:1}let N=i;function hn(w,P){return t.getContext(w,P)}let wt,Et,pe,Pt,Oe,De,b,v,C,W,k,ne,j,O,F,ee,le,I,B,ae,ue,fe,ce;try{let w={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:u,powerPreference:c,failIfMajorPerformanceCaveat:y};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Qe,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),N===null){let P="webgl2";if(N=hn(P,w),N===null)throw hn(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(w){throw t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),$e("WebGLRenderer: "+w.message),w}function _e(){wt=new d0(N),wt.init(),ue=new Yb(N,wt),Et=new t0(N,wt,e,ue),pe=new $b(N,wt),Et.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),L=N.createFramebuffer(),V=N.createFramebuffer(),Z=N.createFramebuffer(),Pt=new m0(N),Oe=new Pb,De=new Xb(N,wt,pe,Oe,Et,ue,Pt),b=new h0(R),v=new pg(N),fe=new Qv(N,v),C=new f0(N,v,Pt,fe),W=new y0(N,C,v,fe,Pt),I=new g0(N,Et,De),F=new n0(Oe),k=new kb(R,b,wt,Et,fe,F),ne=new Zb(R,Oe),j=new Nb,O=new Bb(wt),le=new Zv(R,b,pe,W,g,l),ee=new qb(R,W,Et),ce=new Qb(N,Pt,Et,pe),B=new e0(N,wt,Pt),ae=new p0(N,wt,Pt),Pt.programs=k.programs,R.capabilities=Et,R.extensions=wt,R.properties=Oe,R.renderLists=j,R.shadowMap=ee,R.state=pe,R.info=Pt}x!==Nn&&(D=new b0(x,t.width,t.height,o,s,a));let K=new qc(R,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let w=wt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=wt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(w){w===void 0||w===we||(we=w,this.setSize(Ae,Le,!1))},this.getSize=function(w){return w.set(Ae,Le)},this.setSize=function(w,P,X=!0){if(K.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=w,Le=P,t.width=Math.floor(w*we),t.height=Math.floor(P*we),X===!0&&(t.style.width=w+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,P)},this.getDrawingBufferSize=function(w){return w.set(Ae*we,Le*we).floor()},this.setDrawingBufferSize=function(w,P,X){Ae=w,Le=P,we=X,t.width=Math.floor(w*X),t.height=Math.floor(P*X),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,w,P)},this.setEffects=function(w){if(x===Nn){$e("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let P=0;P<w.length;P++)if(w[P].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(xe)},this.getViewport=function(w){return w.copy(Me)},this.setViewport=function(w,P,X,z){w.isVector4?Me.set(w.x,w.y,w.z,w.w):Me.set(w,P,X,z),pe.viewport(xe.copy(Me).multiplyScalar(Dt()).round())},this.getScissor=function(w){return w.copy(Ke)},this.setScissor=function(w,P,X,z){w.isVector4?Ke.set(w.x,w.y,w.z,w.w):Ke.set(w,P,X,z),pe.scissor(te.copy(Ke).multiplyScalar(Dt()).round())},this.getScissorTest=function(){return ht},this.setScissorTest=function(w){pe.setScissorTest(ht=w)},this.setOpaqueSort=function(w){Xe=w},this.setTransparentSort=function(w){Rt=w},this.getClearColor=function(w){return w.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(w=!0,P=!0,X=!0){let z=0;if(w){let H=!1;if(se!==null){let ge=se.texture.format;H=p.has(ge)}if(H){let ge=se.texture.type,Ie=d.has(ge),he=le.getClearColor(),me=le.getClearAlpha(),Ne=he.r,He=he.g,rt=he.b;Ie?(_[0]=Ne,_[1]=He,_[2]=rt,_[3]=me,N.clearBufferuiv(N.COLOR,0,_)):(E[0]=Ne,E[1]=He,E[2]=rt,E[3]=me,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),Y=w},this.dispose=function(){t.removeEventListener("webglcontextlost",Qe,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),D!==null&&D.dispose(),le.dispose(),j.dispose(),O.dispose(),De.dispose(),Oe.dispose(),b.dispose(),W.dispose(),C.dispose(),fe.dispose(),ce.dispose(),k.dispose(),K.dispose(),K.removeEventListener("sessionstart",La),K.removeEventListener("sessionend",Na),dn.stop()};function Qe(w){w.preventDefault(),Mc("WebGLRenderer: Context Lost."),U=!0}function Re(){Mc("WebGLRenderer: Context Restored."),U=!1;let w=Pt.autoReset,P=ee.enabled,X=ee.autoUpdate,z=ee.needsUpdate,H=ee.type;_e(),Pt.autoReset=w,ee.enabled=P,ee.autoUpdate=X,ee.needsUpdate=z,ee.type=H}function de(w){$e("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function et(w){let P=w.target;P.removeEventListener("dispose",et),Gt(P)}function Gt(w){Ut(w),Oe.remove(w)}function Ut(w){let P=Oe.get(w).programs;P!==void 0&&(P.forEach(function(X){k.releaseProgram(X)}),(w.isShaderMaterial||w.isNodeMaterial)&&k.releaseShaderCache(w))}this.renderBufferDirect=function(w,P,X,z,H,ge){P===null&&(P=Wt);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=qi(w,P,X,z,H);pe.setMaterial(z,Ie);let me=X.index,Ne=1;if(z.wireframe===!0){if(me=C.getWireframeAttribute(X),me===void 0)return;Ne=2}let He=X.drawRange,rt=X.attributes.position,ke=He.start*Ne,nt=(He.start+He.count)*Ne;ge!==null&&(ke=Math.max(ke,ge.start*Ne),nt=Math.min(nt,(ge.start+ge.count)*Ne)),me!==null?(ke=Math.max(ke,0),nt=Math.min(nt,me.count)):rt!=null&&(ke=Math.max(ke,0),nt=Math.min(nt,rt.count));let gt=nt-ke;if(gt<0||gt===1/0)return;fe.setup(H,z,he,X,me);let dt,Tt=B;if(me!==null&&(dt=v.get(me),Tt=ae,Tt.setIndex(dt)),H.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Dt()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(H.isLine){let Qt=z.linewidth;Qt===void 0&&(Qt=1),pe.setLineWidth(Qt*Dt()),H.isLineSegments?Tt.setMode(N.LINES):H.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else H.isPoints?Tt.setMode(N.POINTS):H.isSprite&&Tt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(wt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qt=H._multiDrawStarts,Ce=H._multiDrawCounts,fn=H._multiDrawCount,xt=me?v.get(me).bytesPerElement:1,G=Oe.get(z).currentProgram.getUniforms();for(let oe=0;oe<fn;oe++)G.setValue(N,"_gl_DrawID",oe),Tt.render(Qt[oe]/xt,Ce[oe])}else if(H.isInstancedMesh)Tt.renderInstances(ke,gt,H.count);else if(X.isInstancedBufferGeometry){let Qt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ce=Math.min(X.instanceCount,Qt);Tt.renderInstances(ke,gt,Ce)}else Tt.render(ke,gt)};function qn(w,P,X,z){Y!==null&&w.isNodeMaterial&&Y.setObject(z,w),bt===!0&&F.setState(w,X,!1),w.transparent===!0&&w.side===Gn&&w.forceSinglePass===!1?(w.side=An,w.needsUpdate=!0,In(w,P,z),w.side=ss,w.needsUpdate=!0,In(w,P,z),w.side=Gn):In(w,P,z)}this.compile=function(w,P,X=null){X===null&&(X=w),Y!==null&&Y.renderStart(w,P,X),M=O.get(X),M.init(P),T.push(M),X.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),w!==X&&w.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),Y!==null&&Y.updateLights(M.state.lightsArray),Vt=this.localClippingEnabled,bt=F.init(this.clippingPlanes,Vt),bt===!0&&F.setGlobalState(this.clippingPlanes,P),Y!==null&&ee.render(M.state.shadowsArray,X,P);let z=new Set;return w.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let he=ge[Ie];qn(he,X,P,H),z.add(he)}else qn(ge,X,P,H),z.add(ge)}),M=T.pop(),Y!==null&&Y.renderEnd(),z},this.compileAsync=function(w,P,X=null){let z=this.compile(w,P,X);return new Promise(H=>{function ge(){if(z.forEach(function(Ie){let me=Oe.get(Ie).currentProgram;(me===void 0||me.isReady())&&z.delete(Ie)}),z.size===0){H(w);return}setTimeout(ge,10)}wt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Ls=null;function Pa(w){Ls&&Ls(w)}function La(){dn.stop()}function Na(){dn.start()}let dn=new mf;dn.setAnimationLoop(Pa),typeof self<"u"&&dn.setContext(self),this.setAnimationLoop=function(w){Ls=w,K.setAnimationLoop(w),w===null?dn.stop():dn.start()},K.addEventListener("sessionstart",La),K.addEventListener("sessionend",Na),this.render=function(w,P){if(P!==void 0&&P.isCamera!==!0){$e("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(w,P);let X=K.enabled===!0&&K.isPresenting===!0,z=D!==null&&(se===null||X)&&D.begin(R,se);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(P),P=K.getCamera()),w.isScene===!0&&w.onBeforeRender(R,w,P,se),M=O.get(w,T.length),M.init(P),M.state.textureUnits=De.getTextureUnits(),T.push(M),Mt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ot.setFromArrayCamera(P):Be.setFromProjectionMatrix(Mt,On,P.reversedDepth),Vt=this.localClippingEnabled,bt=F.init(this.clippingPlanes,Vt),A=j.get(w,f.length),A.init(),f.push(A),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Ns(Ie,P,-1/0,R.sortObjects)}Ns(w,P,0,R.sortObjects),A.finish(),Y!==null&&Y.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(Xe,Rt),mt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,mt&&le.addToRenderList(A,w),this.info.autoReset===!0&&this.info.reset(),bt===!0&&F.beginShadows();let H=M.state.shadowsArray;if(ee.render(H,w,P),bt===!0&&F.endShadows(),(z&&D.hasRenderPass())===!1){let Ie=A.opaque,he=A.transmissive;if(M.setupLights(),P.isArrayCamera){let me=P.cameras;if(he.length>0)for(let Ne=0,He=me.length;Ne<He;Ne++){let rt=me[Ne];Je(Ie,he,w,rt)}mt&&le.render(w);for(let Ne=0,He=me.length;Ne<He;Ne++){let rt=me[Ne];Ei(A,w,rt,rt.viewport)}}else he.length>0&&Je(Ie,he,w,P),mt&&le.render(w),Ei(A,w,P)}se!==null&&q===0&&(De.updateMultisampleRenderTarget(se),De.updateRenderTargetMipmap(se)),z&&D.end(R),w.isScene===!0&&w.onAfterRender(R,w,P),fe.resetDefaultState(),$=-1,re=null,T.pop(),T.length>0?(M=T[T.length-1],De.setTextureUnits(M.state.textureUnits),bt===!0&&F.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,Y!==null&&Y.renderEnd()};function Ns(w,P,X,z){if(w.visible===!1)return;if(w.layers.test(P.layers)){if(w.isGroup)X=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(P);else if(w.isLight)M.pushLight(w),w.castShadow&&M.pushShadow(w);else if(w.isSprite){let Ie=P.isArrayCamera?Ot:Be;if(!w.frustumCulled||w.intersectsFrustum(Ie)){z&&Kt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(Mt);let he=W.update(w),me=w.material;me.visible&&A.push(w,he,me,X,Kt.z,null,P)}}else if(w.isMesh||w.isLine||w.isPoints){let Ie=P.isArrayCamera?Ot:Be;if(!w.frustumCulled||w.intersectsFrustum(Ie)){let he=W.update(w),me=w.material;if(z&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Kt.copy(w.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Kt.copy(he.boundingSphere.center)),Kt.applyMatrix4(w.matrixWorld).applyMatrix4(Mt)),Array.isArray(me)){let Ne=he.groups;for(let He=0,rt=Ne.length;He<rt;He++){let ke=Ne[He],nt=me[ke.materialIndex];nt&&nt.visible&&A.push(w,he,nt,X,Kt.z,ke,P)}}else me.visible&&A.push(w,he,me,X,Kt.z,null,P)}}}let ge=w.children;for(let Ie=0,he=ge.length;Ie<he;Ie++)Ns(ge[Ie],P,X,z)}function Ei(w,P,X,z){let{opaque:H,transmissive:ge,transparent:Ie}=w;M.setupLightsView(X),bt===!0&&F.setGlobalState(R.clippingPlanes,X),z&&pe.viewport(xe.copy(z)),H.length>0&&Ds(H,P,X),ge.length>0&&Ds(ge,P,X),Ie.length>0&&Ds(Ie,P,X),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function Je(w,P,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let ke=wt.has("EXT_color_buffer_half_float")||wt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new _n(1,1,{generateMipmaps:!0,type:ke?ii:Nn,minFilter:Bi,samples:Math.max(4,Et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let ge=M.state.transmissionRenderTarget[z.id],Ie=z.viewport||xe;ge.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),me=R.getActiveCubeFace(),Ne=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(Q),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),mt&&le.render(X);let He=R.toneMapping;R.toneMapping=yi;let rt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),bt===!0&&F.setGlobalState(R.clippingPlanes,z),Ds(w,X,z),De.updateMultisampleRenderTarget(ge),De.updateRenderTargetMipmap(ge),wt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let nt=0,gt=P.length;nt<gt;nt++){let dt=P[nt],{object:Tt,geometry:Qt,material:Ce,group:fn}=dt;if(Ce.side===Gn&&Tt.layers.test(z.layers)){let xt=Ce.side;Ce.side=An,Ce.needsUpdate=!0,mn(Tt,X,z,Qt,Ce,fn),Ce.side=xt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(De.updateMultisampleRenderTarget(ge),De.updateRenderTargetMipmap(ge))}R.setRenderTarget(he,me,Ne),R.setClearColor(Q,ye),rt!==void 0&&(z.viewport=rt),R.toneMapping=He}function Ds(w,P,X){let z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,ge=w.length;H<ge;H++){let Ie=w[H],{object:he,geometry:me,group:Ne}=Ie,He=Ie.material;He.allowOverride===!0&&z!==null&&(He=z),he.layers.test(X.layers)&&mn(he,P,X,me,He,Ne)}}function mn(w,P,X,z,H,ge){Y!==null&&H.isNodeMaterial&&Y.setObject(w,H),w.onBeforeRender(R,P,X,z,H,ge),w.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),H.onBeforeRender(R,P,X,z,w,ge),H.transparent===!0&&H.side===Gn&&H.forceSinglePass===!1?(H.side=An,H.needsUpdate=!0,R.renderBufferDirect(X,P,z,H,w,ge),H.side=ss,H.needsUpdate=!0,R.renderBufferDirect(X,P,z,H,w,ge),H.side=Gn):R.renderBufferDirect(X,P,z,H,w,ge),w.onAfterRender(R,P,X,z,H,ge)}function Vi(w){let P=0;for(let X of w)X.texture!==null&&P++;return P}function In(w,P,X){P.isScene!==!0&&(P=Wt);let z=Oe.get(w),H=M.state.lights,ge=M.state.shadowsArray,Ie=H.state.version,he=k.getParameters(w,H.state,ge,P,X,M.state.lightProbeGridArray),me=k.getProgramCacheKey(he),Ne=z.programs;z.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let He=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;z.envMap=b.get(w.envMap||z.environment,He),z.envMapRotation=z.environment!==null&&w.envMap===null?P.environmentRotation:w.envMapRotation,Ne===void 0&&(w.addEventListener("dispose",et),Ne=new Map,z.programs=Ne,z.programVariants=new Map);let rt=Ne.get(me);if(rt!==void 0){if(z.currentProgram===rt&&z.lightsStateVersion===Ie)return Us(w,he),rt}else he.uniforms=k.getUniforms(w),Y!==null&&w.isNodeMaterial&&Y.build(w,X,he),w.onBeforeCompile(he,R),rt=k.acquireProgram(he,me),Ne.set(me,rt),z.uniforms=he.uniforms;let ke=z.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(ke.clippingPlanes=F.uniform),Us(w,he),z.needsLights=Da(w),z.lightsStateVersion=Ie,z.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.sunLights.value=H.state.sun,ke.sunLightShadows.value=H.state.sunShadow,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.sunShadowMatrix.value=H.state.sunShadowMatrix,ke.sunShadowCascade.value=H.state.sunShadowCascade,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Vi(M.state.lightProbeGridArray),z.currentProgram=rt,z.uniformsList=null,rt}function Ii(w,P,X,z,H){let ge=Oe.get(w),Ie=ge.currentProgram.id+","+z+","+H,he=ge.programVariants.get(Ie);return he===void 0?(he=In(w,P,X),ge.programVariants.set(Ie,he)):(ge.currentProgram=he,ge.uniformsList=null,ge.outputColorSpace=z,ge.toneMapping=H),he}function Wi(w){if(w.uniformsList===null){let P=w.currentProgram.getUniforms();w.uniformsList=ca.seqWithValue(P.seq,w.uniforms)}return w.uniformsList}function Us(w,P){let X=Oe.get(w);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function qi(w,P,X,z,H){P.isScene!==!0&&(P=Wt),De.resetTextureUnits();let ge=P.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,he=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:lt.workingColorSpace,me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Ne=b.get(z.envMap||Ie,me),He=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,rt=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ke=!!X.morphAttributes.position,nt=!!X.morphAttributes.normal,gt=!!X.morphAttributes.color,dt=yi;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(dt=R.toneMapping);let Tt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qt=Tt!==void 0?Tt.length:0,Ce=Oe.get(z),fn=M.state.lights;if(bt===!0&&(Vt===!0||w!==re)){let ot=w===re&&z.id===$;F.setState(z,w,ot)}let xt=!1,G=!1;z.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==fn.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Ne||z.fog===!0&&Ce.fog!==ge||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==F.numPlanes||Ce.numIntersection!==F.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==rt||Ce.morphTargets!==ke||Ce.morphNormals!==nt||Ce.morphColors!==gt||Ce.morphTargetsCount!==Qt||Ce.numLightProbeGrids!==Vi(M.state.lightProbeGridArray)?xt=!0:(Ce.outputColorSpace!==he||Ce.toneMapping!==dt)&&(G=!0):(xt=!0,Ce.__version=z.version);let oe=Ce.currentProgram;(xt===!0||G===!0)&&(oe=G===!0?Ii(z,P,H,he,dt):In(z,P,H),Y&&z.isNodeMaterial&&Y.onUpdateProgram(z,oe,Ce));let Ee=!1,ft=!1,Ve=!1,ve=oe.getUniforms(),We=Ce.uniforms;if(pe.useProgram(oe.program)&&(Ee=!0,ft=!0,Ve=!0),z.id!==$&&($=z.id,ft=!0),Ee||re!==w){pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),ve.setValue(N,"projectionMatrix",w.projectionMatrix),ve.setValue(N,"viewMatrix",w.matrixWorldInverse);let ze=ve.map.cameraPosition;ze!==void 0&&ze.setValue(N,cn.setFromMatrixPosition(w.matrixWorld)),Et.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ve.setValue(N,"isOrthographic",w.isOrthographicCamera===!0),re!==w&&(re=w,ft=!0,Ve=!0)}if(Ce.needsLights&&(fn.state.sunShadowMap.length>0&&ve.setValue(N,"sunShadowMap",fn.state.sunShadowMap,De),fn.state.directionalShadowMap.length>0&&ve.setValue(N,"directionalShadowMap",fn.state.directionalShadowMap,De),fn.state.spotShadowMap.length>0&&ve.setValue(N,"spotShadowMap",fn.state.spotShadowMap,De),fn.state.pointShadowMap.length>0&&ve.setValue(N,"pointShadowMap",fn.state.pointShadowMap,De)),H.isSkinnedMesh){ve.setOptional(N,H,"bindMatrix"),ve.setOptional(N,H,"bindMatrixInverse");let ot=H.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),ve.setValue(N,"boneTexture",ot.boneTexture,De))}H.isBatchedMesh&&(ve.setOptional(N,H,"batchingTexture"),ve.setValue(N,"batchingTexture",H._matricesTexture,De),ve.setOptional(N,H,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",H._indirectTexture,De),ve.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(N,"batchingColorTexture",H._colorsTexture,De));let at=X.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&I.update(H,X,oe),(ft||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,ve.setValue(N,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(We.envMapIntensity.value=P.environmentIntensity),We.dfgLUT!==void 0&&(We.dfgLUT.value=tw()),ft){if(ve.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&$i(We,Ve),ge&&z.fog===!0&&ne.refreshFogUniforms(We,ge),ne.refreshMaterialUniforms(We,z,we,Le,M.state.transmissionRenderTarget[w.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let ot=S,ze=0;for(let it of M.state.lightProbeGridArray)it.texture!==null&&(ot.textures[ze]=it.texture,ot.min[ze]=it.boundingBox.min,ot.max[ze]=it.boundingBox.max,ot.resolution[ze]=it.resolution,ot.intensity[ze]=it.intensity,ze++);for(let it in ot)ot[it].length=ze;We.probesSH.value=ot.textures,We.probesMin.value=ot.min,We.probesMax.value=ot.max,We.probesResolution.value=ot.resolution,We.probesIntensity.value=ot.intensity}ca.upload(N,Wi(Ce),We,De)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ca.upload(N,Wi(Ce),We,De),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ve.setValue(N,"center",H.center),ve.setValue(N,"modelViewMatrix",H.modelViewMatrix),ve.setValue(N,"normalMatrix",H.normalMatrix),ve.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let ot=z.uniformsGroups;for(let ze=0,it=ot.length;ze<it;ze++){let qe=ot[ze];ce.update(qe,oe),ce.bind(qe,oe)}}return oe}function $i(w,P){w.ambientLightColor.needsUpdate=P,w.sunLights.needsUpdate=P,w.sunLightShadows.needsUpdate=P,w.directionalLights.needsUpdate=P,w.directionalLightShadows.needsUpdate=P,w.pointLights.needsUpdate=P,w.pointLightShadows.needsUpdate=P,w.spotLights.needsUpdate=P,w.spotLightShadows.needsUpdate=P,w.rectAreaLights.needsUpdate=P,w.hemisphereLights.needsUpdate=P}function Da(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return ie},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(w,P,X){let z=Oe.get(w);z.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Oe.get(w.texture).__webglTexture=P,Oe.get(w.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,P){let X=Oe.get(w);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(w,P=0,X=0){se=w,ie=P,q=X;let z=null,H=!1,ge=!1;if(w){let he=Oe.get(w);if(he.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,he.__webglFramebuffer),xe.copy(w.viewport),te.copy(w.scissor),Fe=w.scissorTest,pe.viewport(xe),pe.scissor(te),pe.setScissorTest(Fe),$=-1;return}else if(he.__webglFramebuffer===void 0)De.setupRenderTarget(w);else if(he.__hasExternalTextures)De.rebindTextures(w,Oe.get(w.texture).__webglTexture,Oe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let He=w.depthTexture;if(he.__boundDepthTexture!==He){if(He!==null&&Oe.has(He)&&(w.width!==He.image.width||w.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");De.setupDepthRenderbuffer(w)}}let me=w.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ge=!0);let Ne=Oe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Ne[P])?z=Ne[P][X]:z=Ne[P],H=!0):w.samples>0&&De.useMultisampledRTT(w)===!1?z=Oe.get(w).__webglMultisampledFramebuffer:Array.isArray(Ne)?z=Ne[X]:z=Ne,xe.copy(w.viewport),te.copy(w.scissor),Fe=w.scissorTest}else xe.copy(Me).multiplyScalar(we).round(),te.copy(Ke).multiplyScalar(we).round(),Fe=ht;if(X!==0&&(z=L),pe.bindFramebuffer(N.FRAMEBUFFER,z)&&pe.drawBuffers(w,z),pe.viewport(xe),pe.scissor(te),pe.setScissorTest(Fe),H){let he=Oe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,X)}else if(ge){let he=P;for(let me=0;me<w.textures.length;me++){let Ne=Oe.get(w.textures[me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+me,Ne.__webglTexture,X,he)}}else if(w!==null&&X!==0){let he=Oe.get(w.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,X)}$=-1};function Fs(w){let P=Oe.get(w);return(P.__readFormat!==w.format||P.__readType!==w.type)&&(P.__readFormat=w.format,P.__readType=w.type,P.__formatReadable=Et.textureFormatReadable(w.format),P.__typeReadable=Et.textureTypeReadable(w.type)),P}this.readRenderTargetPixels=function(w,P,X,z,H,ge,Ie,he=0){if(!(w&&w.isWebGLRenderTarget)){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(me=me[Ie]),Array.isArray(me)&&(me=me[0]),me){let Ne=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,me);try{let He=w.textures[he],rt=He.format,ke=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let nt=Fs(He);if(nt.__formatReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(nt.__typeReadable===!1){$e("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=w.width-z&&X>=0&&X<=w.height-H&&N.readPixels(P,X,z,H,ue.convert(rt),ue.convert(ke),ge)}finally{pe.bindFramebuffer(N.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(w,P,X,z,H,ge,Ie,he=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Oe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Ie!==void 0&&(me=me[Ie]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=w.width-z&&X>=0&&X<=w.height-H){let Ne=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,me);let He=w.textures[he],rt=He.format,ke=He.type;w.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let nt=Fs(He);if(nt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(nt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let gt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(P,X,z,H,ue.convert(rt),ue.convert(ke),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(N.READ_FRAMEBUFFER,Ne);let dt=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await Gd(N,dt,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,gt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(gt),N.deleteSync(dt),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,P=null,X=0){let z=Math.pow(2,-X),H=Math.floor(w.image.width*z),ge=Math.floor(w.image.height*z),Ie=P!==null?P.x:0,he=P!==null?P.y:0;De.setTexture2D(w,0),pe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,X,0,0,Ie,he,H,ge),pe.unbindTexture()},this.copyTextureToTexture=function(w,P,X=null,z=null,H=0,ge=0){let Ie,he,me,Ne,He,rt,ke,nt,gt,dt=w.isCompressedTexture?w.mipmaps[ge]:w.image;if(X!==null)Ie=X.max.x-X.min.x,he=X.max.y-X.min.y,me=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,He=X.min.y,rt=X.isBox3?X.min.z:0;else{let ve=Math.pow(2,-H);Ie=Math.floor(w.width*ve),he=Math.floor(w.height*ve),w.isDataArrayTexture?me=dt.depth:w.isData3DTexture?me=Math.floor(dt.depth*ve):me=1,Ne=0,He=0,rt=0}z!==null?(ke=z.x,nt=z.y,gt=z.z):(ke=0,nt=0,gt=0);let Tt=ue.convert(P.format),Qt=ue.convert(P.type),Ce;P.isData3DTexture?(De.setTexture3D(P,0),Ce=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(De.setTexture2DArray(P,0),Ce=N.TEXTURE_2D_ARRAY):(De.setTexture2D(P,0),Ce=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let fn=pe.getParameter(N.UNPACK_ROW_LENGTH),xt=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),G=pe.getParameter(N.UNPACK_SKIP_PIXELS),oe=pe.getParameter(N.UNPACK_SKIP_ROWS),Ee=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,dt.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,dt.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Ne),pe.pixelStorei(N.UNPACK_SKIP_ROWS,He),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,rt);let ft=w.isDataArrayTexture||w.isData3DTexture,Ve=P.isDataArrayTexture||P.isData3DTexture;if(w.isDepthTexture){let ve=Oe.get(w),We=Oe.get(P),at=Oe.get(ve.__renderTarget),ot=Oe.get(We.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,at.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let ze=0;ze<me;ze++)ft&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(w).__webglTexture,H,rt+ze),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Oe.get(P).__webglTexture,ge,gt+ze)),N.blitFramebuffer(Ne,He,Ne+Ie,He+he,ke,nt,ke+Ie,nt+he,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||w.isRenderTargetTexture||Oe.has(w)){let ve=Oe.get(w),We=Oe.get(P);pe.bindFramebuffer(N.READ_FRAMEBUFFER,V),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Z);for(let at=0;at<me;at++)ft?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,H,rt+at):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,H),Ve?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,We.__webglTexture,ge,gt+at):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,We.__webglTexture,ge),H!==0?N.blitFramebuffer(Ne,He,Ne+Ie,He+he,ke,nt,ke+Ie,nt+he,N.COLOR_BUFFER_BIT,N.NEAREST):Ve?N.copyTexSubImage3D(Ce,ge,ke,nt,gt+at,Ne,He,Ie,he):N.copyTexSubImage2D(Ce,ge,ke,nt,Ne,He,Ie,he);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ve?w.isDataTexture||w.isData3DTexture?N.texSubImage3D(Ce,ge,ke,nt,gt,Ie,he,me,Tt,Qt,dt.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,ge,ke,nt,gt,dt.width,dt.height,me,Tt,dt.data):N.texSubImage3D(Ce,ge,ke,nt,gt,Ie,he,me,Tt,Qt,dt):w.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,ke,nt,Ie,he,Tt,Qt,dt.data):w.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,ke,nt,dt.width,dt.height,Tt,dt.data):N.texSubImage2D(N.TEXTURE_2D,ge,ke,nt,Ie,he,Tt,Qt,dt);pe.pixelStorei(N.UNPACK_ROW_LENGTH,fn),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,G),pe.pixelStorei(N.UNPACK_SKIP_ROWS,oe),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ee),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Ce),pe.unbindTexture()},this.initRenderTarget=function(w){Oe.get(w).__webglFramebuffer===void 0&&De.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?De.setTextureCube(w,0):w.isData3DTexture?De.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?De.setTexture2DArray(w,0):De.setTexture2D(w,0),pe.unbindTexture()},this.resetState=function(){ie=0,q=0,se=null,pe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Af="1.3.32";function kf(n,e,t){return Math.max(n,Math.min(e,t))}function nw(n,e,t){return(1-t)*n+t*e}function iw(n,e,t,i){return nw(n,e,1-Math.exp(-t*i))}function Ef(n,e){return(n%e+e)%e}var sw=.05,aw=class{constructor(){Te(this,"isRunning",!1);Te(this,"value",0);Te(this,"from",0);Te(this,"to",0);Te(this,"currentTime",0);Te(this,"lerp");Te(this,"duration");Te(this,"easing");Te(this,"onUpdate")}advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=kf(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=iw(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<sw&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:a,onUpdate:r}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=r}};function rw(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var ow=class{constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){Te(this,"wrapper");Te(this,"content");Te(this,"width",0);Te(this,"height",0);Te(this,"scrollHeight",0);Te(this,"scrollWidth",0);Te(this,"debouncedResize");Te(this,"wrapperResizeObserver");Te(this,"contentResizeObserver");Te(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Te(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Te(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=rw(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Pf=class{constructor(){Te(this,"events",{})}emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},If=40,lw=.875,uw=new Set(["button","checkbox","image","reset","submit"]);function cw(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&uw.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function hw({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let a=t*lw;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:If};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:If,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-a};if(n==="PageDown")return{deltaX:0,deltaY:a};if(n===" ")return{deltaX:0,deltaY:e?-a:a};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var dw=100/6,os={passive:!1};function Cf(n,e){return n===1?dw:n===2?e:1}var fw=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){Te(this,"element");Te(this,"options");Te(this,"touchStart",{x:0,y:0});Te(this,"lastDelta",{x:0,y:0});Te(this,"window",{width:0,height:0});Te(this,"emitter",new Pf);Te(this,"onTouchStart",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});Te(this,"onTouchMove",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})});Te(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});Te(this,"onWheel",n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=Cf(e,this.window.width),a=Cf(e,this.window.height);t*=s,i*=a,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})});Te(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,os),this.element.addEventListener("touchstart",this.onTouchStart,os),this.element.addEventListener("touchmove",this.onTouchMove,os),this.element.addEventListener("touchend",this.onTouchEnd,os)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,os),this.element.removeEventListener("touchstart",this.onTouchStart,os),this.element.removeEventListener("touchmove",this.onTouchMove,os),this.element.removeEventListener("touchend",this.onTouchEnd,os)}},Rf=n=>Math.min(1,1.001-2**(-10*n)),_r=new WeakMap,Lf=class Nf{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:a=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:u,lerp:c=.1,infinite:y=!1,orientation:h="vertical",gestureOrientation:m=h==="horizontal"?"both":"vertical",touchMultiplier:g=1,wheelMultiplier:x=1,autoResize:p=!0,prevent:d,virtualScroll:_,overscroll:E=!0,autoRaf:S=!1,anchors:A=!1,autoToggle:M=!1,allowNestedScroll:f=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:D=T,stopInertiaOnNavigate:R=!1,respectReducedMotion:U=!0,smoothKeyboard:Y=!1}={}){Te(this,"_isScrolling",!1);Te(this,"_isStopped",!1);Te(this,"_isLocked",!1);Te(this,"_isManuallyLocked",!1);Te(this,"_preventNextNativeScrollEvent",!1);Te(this,"_resetVelocityTimeout",null);Te(this,"_rafId",null);Te(this,"_isDraggingSelection",!1);Te(this,"_pressedNode",null);Te(this,"nestedInstances",new Set);Te(this,"_nestedSweepFrame",0);Te(this,"_adopter",null);Te(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Te(this,"isTouching");Te(this,"isIos");Te(this,"time",0);Te(this,"userData",{});Te(this,"lastVelocity",0);Te(this,"velocity",0);Te(this,"direction",0);Te(this,"options");Te(this,"targetScroll");Te(this,"animatedScroll");Te(this,"animate",new aw);Te(this,"emitter",new Pf);Te(this,"dimensions");Te(this,"virtualScroll");Te(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Te(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Te(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Te(this,"onClick",e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(a=>i.host===a.host&&i.pathname===a.pathname&&a.hash);if(s){let a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=s,o=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}});Te(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Te(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Te(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Te(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(cw(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let a=i;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=hw(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Ef(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)});Te(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:a}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:a}),a.ctrlKey||a.lenisStopPropagation)return;let r=a.type.includes("touch"),o=a.type.includes("wheel"),l=a.type==="keydown";if(r&&this.isIos&&(a.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(a)),this._isDraggingSelection)){a.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=a.type==="touchstart"||a.type==="touchmove";let u=i===0&&s===0;if(this.options.syncTouch&&r&&a.type==="touchstart"&&u&&!this.isStopped&&!this.isLocked){this.internalReset();return}let c=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,y=this.options.allowNestedScroll==="smooth";if(u||c&&!y)return;let h=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let m=t.slice(0,t.indexOf(this.rootElement)),g=this.options.prevent,x=M=>typeof g=="function"&&g?.(M)||M.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||r&&M.hasAttribute?.("data-lenis-prevent-touch")||o&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),p=m.find(M=>M instanceof HTMLElement&&(x(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:i,deltaY:s})));if(p){y&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!m.slice(m.indexOf(p)).some(M=>M instanceof HTMLElement&&x(M))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(c)return;let d=this.options.syncTouch&&r||this.options.smoothWheel&&o||l,_=!d&&a.type==="touchmove"&&!a.cancelable;if(this.isStopped||this.isLocked&&!_){a.cancelable&&a.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),a.lenisStopPropagation=!0;return}let E=s;this.options.gestureOrientation==="both"?E=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(E=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:s)>0||this.animatedScroll===this.limit&&(this._adopter?E:s)<0))&&(a.lenisStopPropagation=!0),a.cancelable&&a.preventDefault();let S=r&&this.options.syncTouch,A=r&&a.type==="touchend";A&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...S?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Te(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Te(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Af,window.lenis||(window.lenis={}),window.lenis.version=Af,h==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof u!="function"?u=Rf:typeof u=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:a,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:u,lerp:c,infinite:y,gestureOrientation:m,orientation:h,touchMultiplier:g,wheelMultiplier:x,autoResize:p,prevent:d,virtualScroll:_,overscroll:E,autoRaf:S,anchors:A,autoToggle:M,allowNestedScroll:f,naiveDimensions:D,stopInertiaOnNavigate:R,respectReducedMotion:U,smoothKeyboard:Y},this.dimensions=new ow(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new fw(i,{touchMultiplier:g,wheelMultiplier:x}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),_r.set(this.rootElement,this)}static get(e){return _r.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),_r.get(this.rootElement)===this&&_r.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let a=s[0],r=s[s.length-1],o=40,l=Math.hypot(i.clientX-a.left,i.clientY-a.top)<=o,u=Math.hypot(i.clientX-r.right,i.clientY-r.bottom)<=o;return l||u}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:a=!0,lerp:r=a?this.options.lerp:void 0,duration:o=a?this.options.duration:void 0,easing:l=a?this.options.easing:void 0,onStart:u,onComplete:c,force:y=!1,userData:h}={}){if(this.prefersReducedMotion&&(a?i=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!y)return;let m=e,g=t;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let x=null;if(typeof m=="string"?(x=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),x||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(x=m),x){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();g-=this.isHorizontal?A.left:A.top}let p=x.getBoundingClientRect(),d=getComputedStyle(x),_=this.isHorizontal?Number.parseFloat(d.scrollMarginLeft):Number.parseFloat(d.scrollMarginTop),E=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);m=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(_)?0:_)-(Number.isNaN(S)?0:S)}}if(typeof m=="number"){if(m+=g,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let x=m-this.animatedScroll;x>this.limit/2?m-=this.limit:x<-this.limit/2&&(m+=this.limit)}}else m=kf(0,m,this.limit);if(m===this.targetScroll){u?.(this),c?.(this);return}if(this.userData=h??{},i){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof o=="number"&&typeof l!="function"?l=Rf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,m,{duration:o,easing:l,lerp:r,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",u?.(this)},onUpdate:(x,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=x-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=x,this.setScroll(this.scroll),a&&(this.targetScroll=x),p||this.emit(),p&&(this.internalReset(),this.emit(),c?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(_r.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,r=s&&!a?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Nf({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let a=e._lenis,r,o,l,u,c,y,h,m,g,x;if(s-(a.time??0)>2e3){a.time=Date.now();let f=window.getComputedStyle(e);if(a.computedStyle=f,r=["auto","overlay","scroll"].includes(f.overflowX),o=["auto","overlay","scroll"].includes(f.overflowY),c=["auto"].includes(f.overscrollBehaviorX),y=["auto"].includes(f.overscrollBehaviorY),a.hasOverflowX=r,a.hasOverflowY=o,!(r||o))return!1;h=e.scrollWidth,m=e.scrollHeight,g=e.clientWidth,x=e.clientHeight,l=h>g,u=m>x,a.isScrollableX=l,a.isScrollableY=u,a.scrollWidth=h,a.scrollHeight=m,a.clientWidth=g,a.clientHeight=x,a.hasOverscrollBehaviorX=c,a.hasOverscrollBehaviorY=y}else l=a.isScrollableX,u=a.isScrollableY,r=a.hasOverflowX,o=a.hasOverflowY,h=a.scrollWidth,m=a.scrollHeight,g=a.clientWidth,x=a.clientHeight,c=a.hasOverscrollBehaviorX,y=a.hasOverscrollBehaviorY;if(!(r&&l||o&&u))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",d,_,E,S,A,M;if(p==="horizontal")d=Math.round(e.scrollLeft),_=h-g,E=t,S=r,A=l,M=c;else if(p==="vertical")d=Math.round(e.scrollTop),_=m-x,E=i,S=o,A=u,M=y;else return!1;return!M&&(d>=_||d<=0)?!0:(E>0?d<_:d>0)&&S&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Ef(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var $c=`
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
}`,Df=`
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
}`,Uf=$c+`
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
}`,Xc=`
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`,Ff=$c+`
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`,Of=`
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,zf=$c+`
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`,Yc="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }",Bf=`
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
}`,Gf="attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Hf=`
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`,Vf=`attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`,Wf=`precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`,qf=`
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
}`,$f=`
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
}`,Xf=`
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
}`,Yf=`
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
}`;var pn,Mr,jf=n=>{let e=pn.createBuffer(1,pn.sampleRate*n,pn.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let i=pn.createBufferSource();return i.buffer=e,i},ql=(n,e,t)=>{let i=pn.createGain();return i.gain.setValueAtTime(n,e),i.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(Mr),i},ls={on:!1,toggle(){return pn||(pn=new(window.AudioContext||window.webkitAudioContext),Mr=pn.createGain(),Mr.gain.value=0,Mr.connect(pn.destination)),this.on=!this.on,pn.resume(),Mr.gain.linearRampToValueAtTime(this.on?.8:0,pn.currentTime+.3),this.on},knock(n=1){if(!this.on)return;let e=pn.currentTime,t=pn.createOscillator();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.13),t.connect(ql(.7*n,e,.24)),t.start(e),t.stop(e+.3)},crack(n=1){if(!this.on)return;let e=pn.currentTime;for(let t=0;t<4;t++){let i=jf(.09),s=pn.createBiquadFilter(),a=e+Math.random()*.09;s.type="bandpass",s.frequency.value=2400+Math.random()*4200,s.Q.value=3,i.connect(s),s.connect(ql(.5*n,a,.06)),i.start(a)}},shatter(){if(!this.on)return;let n=pn.currentTime,e=jf(1.4),t=pn.createBiquadFilter();t.type="highpass",t.frequency.value=1500,e.connect(t),t.connect(ql(.5,n,1.1)),e.start(n),this.knock(1.2);for(let i=0;i<26;i++){let s=pn.createOscillator(),a=n+.05+Math.random()*1.1;s.frequency.value=2200+Math.random()*5200,s.connect(ql(.05,a,.16)),s.start(a),s.stop(a+.2)}}},Sr,fa,Is={prime(){Sr??(Sr=new(window.AudioContext||window.webkitAudioContext)),Sr.resume()},start(n=92){this.prime(),this.stop();let e=Sr,t=e.createGain();t.gain.value=.34,t.connect(e.destination);let i=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),s=i.getChannelData(0);for(let x=0;x<s.length;x++)s[x]=Math.random()*2-1;let a=(x,p,d)=>{let _=e.createGain();return _.gain.setValueAtTime(x,p),_.gain.exponentialRampToValueAtTime(1e-4,p+d),_.connect(t),_},r=(x,p,d,_,E,S="sine")=>{let A=e.createOscillator();A.type=S,A.frequency.setValueAtTime(x,_),A.frequency.exponentialRampToValueAtTime(p,_+E*.6),A.connect(a(d,_,E)),A.start(_),A.stop(_+E)},o=(x,p,d,_)=>{let E=e.createBufferSource(),S=e.createBiquadFilter();E.buffer=i,S.type="highpass",S.frequency.value=x,E.connect(S),S.connect(a(p,d,_)),E.start(d),E.stop(d+_)},l=[0,10,...Math.random()<.5?[7]:[3,11]],u=[41.2,43.65,49,36.7][Math.floor(Math.random()*4)],c=[1,1,1.189,.891],y=Math.random()<.5?2:1,h=60/n/4,m=0,g=e.currentTime+.08;fa={g:t,id:setInterval(()=>{for(;g<e.currentTime+.3;){let x=m%16,p=Math.floor(m/16)%4,d=g+(m%2?h*.16:0);l.includes(x)&&(r(130,44,.95,d,.28),r(u*c[p],u*c[p],.55,d,.4,"triangle")),(x===4||x===12)&&(o(1500,.5,d,.17),r(210,150,.3,d,.1)),x%y===0&&o(7500,x%4===2?.2:.1,d,.05),m++,g+=h}},60)}},stop(){if(!fa)return;clearInterval(fa.id),fa.g.gain.setTargetAtTime(0,Sr.currentTime,.12);let n=fa.g;setTimeout(()=>n.disconnect(),900),fa=null}};var Jf={rap:[["fPO76Jlnz6c","Coolio","Gangsta's Paradise"],["2zNSgSzhBfM","Macklemore & Ryan Lewis","Can't Hold Us"],["i58IH2D8sWQ","Lecrae","Blessings"],["fnlJw9H0xAM","NF","The Search"],["VrurenhpPxE","K'naan","Wavin' Flag"],["3JcmQONgXJM","Will Smith","Gettin' Jiggy Wit It"],["IwBS6QGsH_4","Will Smith","Miami"],["Jv8IqJm6q7w","Lecrae","I'll Find You"],["ZZjrSOaCHxA","Riderman","Warikiniraga"],["5WhRXGIpsHM","Bushali","Kinyatrap",1],["yAUE_P4dwWY","Bushali","Isaha",1],["RxaCHKvnLRM","Bull Dogg and Bushali","Yo Fam",1],["SD22kmvRkSQ","Ish Kevin and Bull Dogg","Mulla",1],["g4WoIHtAanU","KB and Lecrae","Miracles"],["EvzJsh-SwUo","Hulvey and Lecrae","Reasons"],["UyHh9tSU7JA","Hulvey","Can't Tell It All"],["fbHbTBP_u7U","NF","Let You Down"],["XbGs_qK2PQA","Eminem","Rap God",1],["uelHwf8o7_U","Eminem","Love The Way You Lie",1],["YVkUvmDQ3HY","Eminem","Without Me",1],["j5-yKhDd64s","Eminem","Not Afraid",1],["S9bCLPwzSC0","Eminem","Mockingbird",1],["tvTRZJ-4EyI","Kendrick Lamar","Humble",1],["H58vbez_m4E","Kendrick Lamar","Not Like Us",1],["xpVfcZ0ZcFM","Drake","God's Plan",1],["uxpDa-c-4Mc","Drake","Hotline Bling"],["6ONRf7h3Mdk","Travis Scott","Sicko Mode",1],["UceaB4D0jpo","Post Malone","Rockstar",1],["PsO6ZnUZI0g","Kanye West","Stronger",1],["5qm8PH4xAss","50 Cent","In Da Club",1],["QK8mJJJvaes","Macklemore and Ryan Lewis","Thrift Shop",1],["r7qovpFAGrQ","Lil Nas X","Old Town Road"],["WILNIXZr2oc","J. Cole","Middle Child",1],["eJO5HU_7_1w","Eminem","The Real Slim Shady",1],["_CL6n0FJZpk","Dr. Dre and Snoop Dogg","Still D.R.E.",1],["eXvBjCO19QY","2Pac","Changes",1],["_JZom_gVfuw","The Notorious B.I.G.","Juicy",1],["fGx6K90TmCI","DMX","X Gon' Give It To Ya",1],["RubBzkZzpUA","Drake","Started From The Bottom",1],["DRS_PpOrUZ4","Drake","In My Feelings",1],["NLZRYQMLDW4","Kendrick Lamar","DNA",1],["HfWLgELllZs","Kendrick Lamar and SZA","Luther",1],["JQbjS0_ZfJ0","Kendrick Lamar and SZA","All The Stars"],["Co0tTeuUVhU","Kanye West","Heartless",1],["L53gjP-TtGE","Kanye West","Power",1],["6vwNcNOTVzY","Kanye West","Gold Digger",1]],afrobeats:[["CQLsdm1ZYAw","Rema","Calm Down"],["D-YDEyuDxWU","CKay","Love Nwantiti"],["crtQSTYWtqE","Ayra Starr","Rush"],["OSBan_sH_b8","Davido","Unavailable"],["Ecl8Aod0Tl0","Burna Boy","On The Low"],["pekzpzNCNDQ","Fireboy DML and Ed Sheeran","Peru"],["RpZRtX2mQdc","Diamond Platnumz and Jason Derulo","Komasava Remix"],["g5rFro4XdZ0","Diamond Platnumz","Jeje"],["HCuTwNgY3_M","Diamond Platnumz and Koffi Olomide","Waah"],["Y_NTooezadU","Tems","Love Me Jeje"],["bbVZo4Yw7pI","Asake","Lonely At The Top"],["bLF90M96m2Q","Kizz Daniel and Tekno","Buga"],["421w1j87fEM","Burna Boy","Last Last",1],["helEv0kGHd4","Davido","If"],["jipQpjUA_o8","Wizkid and Tems","Essence"]],amapiano:[["fCZVL_8D048","Master KG","Jerusalema"],["XoiOOiuH8iI","Tyla","Water"],["WvxADzZMkEI","Uncle Waffles","Tanzania"],["Uf05LcydF7o","Kabza De Small","Sponono"],["oQKKCXXRcKE","Focalistic and Davido","Ke Star"]],rwandan:[["GYQ1I0-TcTI","Meddy","Slowly"],["WrIZRfv7n78","The Ben","Naremeye"],["2vDsy_5nQ7g","Bruce Melodie","Katerina"],["ojFQLTLVG3c","Bruce Melodie and Shaggy","When She's Around"],["nn8WTBH1OdQ","Element Ele\xE9eh","Kashe"],["lUHcnoIA43s","Yvan Buravan","Gusaakaara"],["7NxPIduCBQs","Chriss Eazy","Inana"],["McxELUpizgI","Bruce Melodie","Saa Moya"],["kwAvIaSN_B8","Bruce Melodie","Sowe"],["jafyUKxvNe8","Element Ele\xE9eh, Ross Kana and Bruce Melodie","Fou De Toi"],["X5n3ea-UNO0","Meddy","My Vow"],["9mj9uuujpmw","Meddy and The Ben","Lose Control"],["4bBcJ67wRaI","The Ben","Fine Girl"],["BtSHzIz340o","The Ben","Ni Forever"],["qPRWRklU7bA","The Ben","Habibi"],["16yEVs2g9PQ","Ariel Wayz and Juno Kizigenza","Away"],["TGACN-SZRXc","Bwiza and Juno Kizigenza","Soja"],["7-6Wav4kucI","Chriss Eazy","Edeni"],["t8qUlAmTzuU","Kivumbi King","Ituze"],["Pe46NCoudSQ","Kivumbi King","Keza"]],gospel:[["v5nfmtFzvvk","Israel Mbonyi","Nina Siri"],["xlSxTvUiJgw","Israel Mbonyi","Baho"],["Z8SPwT3nQZ8","Kirk Franklin","I Smile"],["mC-zw0zCCtg","Elevation Worship and Maverick City","Jireh"],["bGRlEdLLhSk","Vestine and Dorcas","Yebo"],["zdV-TiPS5n0","Vestine and Dorcas","Iriba"],["Q9xRrhJbwSg","Vestine and Dorcas","Ihema"],["aZK6duSZGY8","Vestine and Dorcas","Emmanuel"],["2uAGMMCYyx8","Vestine and Dorcas","Kumusaraba"],["dy9nwe9_xzw","Hillsong United","Oceans"],["29IxnsqOkmQ","Leeland","Way Maker"],["QM8jQHE5AAk","Sinach","Way Maker"],["nQWFzMvCfLE","Hillsong Worship","What A Beautiful Name"],["XtwIT8JjddM","Matt Redman","10,000 Reasons"],["9sE5kEnitqE","CeCe Winans","Goodness of God"],["n0FBb6hnwTo","Bethel Music","Goodness of God"],["Zp6aygmvzM4","Elevation Worship","The Blessing"],["Sc6SSHuZvQE","Bethel Music","Reckless Love"]],pop:[["ZbZSe6N_BXs","Pharrell Williams","Happy"],["OPf0YbXqDm0","Mark Ronson and Bruno Mars","Uptown Funk"],["JGwWNGJdvx8","Ed Sheeran","Shape of You"],["4NRXx6U8ABQ","The Weeknd","Blinding Lights"],["QtXby3twMmI","Coldplay","Adventure of a Lifetime"],["N000qglmmY0","Dua Lipa","Levitating"],["ApXoWvfEYVU","Post Malone and Swae Lee","Sunflower"],["wXhTHyIgQ_U","Post Malone","Circles"],["QYh6mYIJG2Y","Ariana Grande","7 rings",1],["fKopy74weus","Imagine Dragons","Thunder"],["kJQP7kiw5Fk","Luis Fonsi","Despacito"],["2Vv-BfVoq4g","Ed Sheeran","Perfect"],["lp-EO5I60KA","Ed Sheeran","Thinking Out Loud"],["nSDgHBxUbVQ","Ed Sheeran","Photograph"],["orJSJGHjBLI","Ed Sheeran","Bad Habits"],["RgKAFK5djSk","Wiz Khalifa and Charlie Puth","See You Again"],["09R8_2nJtjg","Maroon 5","Sugar"],["hT_nvWreIhg","OneRepublic","Counting Stars"],["CevxZvSJLk8","Katy Perry","Roar"],["YQHsXMglC9A","Adele","Hello"],["rYEDA3JcQqw","Adele","Rolling in the Deep"],["hLQl3WQQoQ0","Adele","Someone Like You"],["U3ASj1L6_sY","Adele","Easy On Me"],["60ItHLz5WEA","Alan Walker","Faded"],["fRh_vgS2dFE","Justin Bieber","Sorry"],["kffacxfA7G4","Justin Bieber","Baby"],["DK_0jXPuIr0","Justin Bieber","What Do You Mean"],["tQ0yjYUFKAE","Justin Bieber","Peaches",1],["kTJczUoc26U","The Kid Laroi and Justin Bieber","Stay",1],["nfWlot6h_JM","Taylor Swift","Shake It Off"],["e-ORhEE9VVg","Taylor Swift","Blank Space"],["b1kbLwvqugk","Taylor Swift","Anti-Hero"],["7wtfhZwyrcc","Imagine Dragons","Believer"],["mWRsgZuwf_8","Imagine Dragons","Demons"],["YykjpeuMNEk","Coldplay","Hymn for the Weekend"],["dvgZkm1xWPE","Coldplay","Viva La Vida"],["yKNxeF4KMsY","Coldplay","Yellow"],["k4V3Mo61fJM","Coldplay","Fix You"],["1G4isv_Fylg","Coldplay","Paradise"],["H5v3kku4y6Q","Harry Styles","As It Was"],["G7KNmW9a75Y","Miley Cyrus","Flowers"],["ic8j13piAhQ","Taylor Swift","Cruel Summer"],["gNi_6U5Pm_o","Olivia Rodrigo","good 4 u"],["DyDfgMOUjCI","Billie Eilish","bad guy"],["V1Pl8CzNzCw","Billie Eilish and Khalid","lovely"],["kPa7bsKwL-c","Lady Gaga and Bruno Mars","Die With A Smile"],["ekr2nIex040","Ros\xE9 and Bruno Mars","APT."],["PMivT7MJ41M","Bruno Mars","That's What I Like"],["LjhCEhWiKXk","Bruno Mars","Just The Way You Are"],["UqyT8IEBkvY","Bruno Mars","24K Magic"],["SR6iYWJxHqs","Bruno Mars","Grenade"],["34Na4j8AVgA","The Weeknd","Starboy"],["XXYlFuWEuKI","The Weeknd","Save Your Tears"],["sOnqjkJTMaA","Michael Jackson","Thriller"],["Zi_XLOBDo_Y","Michael Jackson","Billie Jean"],["oRdxUFDoQe0","Michael Jackson","Beat It"],["h_D3VFfhvs4","Michael Jackson","Smooth Criminal"],["pRpeEdMmmQ0","Shakira","Waka Waka"],["weeI1G46q0o","DJ Khaled and Justin Bieber","I'm the One",1],["IcrbM1l_BoI","Avicii","Wake Me Up"],["gCYcHz2k5x0","Martin Garrix","Animals"],["k2qgadSvNyU","Dua Lipa","New Rules"],["BQ0mxQXmLsk","Camila Cabello","Havana"],["3tmd-ClpJxA","Taylor Swift","Look What You Made Me Do"],["SDTZ7iX4vTQ","Foster the People","Pumped Up Kicks"],["FM7MFYoylVs","The Chainsmokers and Coldplay","Something Just Like This"],["0EVVKs6DQLo","Doja Cat and SZA","Kiss Me More",1],["tg00YEETFzg","Rihanna","We Found Love"],["bo_efYhYU2A","Lady Gaga and Bradley Cooper","Shallow"],["qrO4YZeyl0I","Lady Gaga","Bad Romance"],["bESGLojNYSo","Lady Gaga","Poker Face"],["0KSOMA3QBU0","Katy Perry","Dark Horse"],["QGJuMBdaqIw","Katy Perry","Firework"],["lY2yjAdbvdQ","Shawn Mendes","Treat You Better"],["VbfpW0pbvaU","Shawn Mendes","Stitches"],["nYh-n7EOtMA","Sia","Cheap Thrills"],["2vjPBrBU-TM","Sia","Chandelier"],["UtF6Jej8yb4","Avicii","The Nights"],["cHHLHGNpCSA","Avicii","Waiting For Love"],["papuvlVeZg8","Clean Bandit","Rockabye"],["zABLecsR5UE","Lewis Capaldi","Someone You Loved"],["Il0S8BoucSA","Ed Sheeran","Shivers"],["K0ibBPhiaG0","Ed Sheeran","Castle on the Hill"],["gl1aHhXnN1k","Ariana Grande","Thank U Next"],["eVli-tstM5E","Sabrina Carpenter","Espresso"],["cF1Na4AIecM","Sabrina Carpenter","Please Please Please"],["d5gf9dXbPi0","Billie Eilish","Birds of a Feather"],["dQw4w9WgXcQ","Rick Astley","Never Gonna Give You Up"],["9bZkp7q19f0","PSY","Gangnam Style"],["gdZLi9oWNZg","BTS","Dynamite"],["kOkQ4T5WO9E","Calvin Harris and Rihanna","This Is What You Came For"],["KEI4qSrkPAs","The Weeknd","Can't Feel My Face"]],"R and B":[["rywUS-ohqeE","Alicia Keys","No One"],["450p7goxZqg","John Legend","All of Me"],["vBy7FaapGRo","Daniel Caesar and H.E.R.","Best Part"],["x3bfa3DZ8JM","Khalid","Better"],["Ju8Hr50Ckwk","Alicia Keys","If I Ain't Got You"],["lWA2pjMjpBs","Rihanna","Diamonds"],["CvBfHwUxHIk","Rihanna","Umbrella"],["HL1UzIK-flA","Rihanna","Work",1],["JF8BRvqGCNs","Rihanna","Stay"],["bnVUHWCynig","Beyonc\xE9","Halo"],["4m1EFMoRFvY","Beyonc\xE9","Single Ladies"],["ViwtNLUqkMY","Beyonc\xE9","Crazy in Love"],["GxBSyx85Kp8","Usher","Yeah",1],["t5XNWFw5HVw","Usher","Burn"],["nCkpzqqog4k","Sam Smith","I'm Not The Only One"],["0yW7w8F2TVA","James Arthur","Say You Won't Let Go"],["MSRcC626prw","SZA","Kill Bill",1],["2p3zZoraK9g","SZA","Good Days",1],["yzTuBuRdAyA","The Weeknd","The Hills",1]],reggae:[["HNBCVM4KbUM","Bob Marley","Three Little Birds"],["1ti2YCFgCoI","Bob Marley","Could You Be Loved"],["-SvridcLD-I","Inner Circle","Sweat"],["p8HoEvDh70Y","Koffee","Toast"],["LfeIfiiBTfY","Chronixx","Here Comes Trouble"],["IT8XvzIfi4U","Bob Marley","No Woman No Cry"],["dW2MmuA1nI4","Sean Paul","Temperature",1],["yv5xonFSC4c","Bob Marley","Redemption Song"]],chill:[["lTRiuFIWV54","Lofi Girl","1 A.M Study Session"],["wAPCSnAhhC8","Lofi Girl","2 A.M Study Session"],["BTYAsjAVa3I","Lofi Girl","3 A.M Study Session"],["TURbeWK2wwg","Lofi Girl","4 A.M Study Session"]],rock:[["ktvTqknDobU","Imagine Dragons","Radioactive"],["fJ9rUzIMcZQ","Queen","Bohemian Rhapsody"],["6hzrDeceEKc","Oasis","Wonderwall"],["09839DpTctU","Eagles","Hotel California"],["djV11Xbc914","A-ha","Take On Me"],["CD-E-LDc384","Metallica","Enter Sandman",1],["hTWKbfoikeg","Nirvana","Smells Like Teen Spirit"],["kXYiU_JCYtU","Linkin Park","Numb"],["eVTXPUF4Oz4","Linkin Park","In The End"],["1w7OgIMMRc4","Guns N' Roses","Sweet Child O' Mine"],["btPJPFnesV4","Survivor","Eye of the Tiger"],["FTQbiNvZqaY","Toto","Africa"],["TLV4_xaYynY","Jimi Hendrix","All Along The Watchtower"]]};var us=n=>[[/\brap\b|hip.?hop|\bwrap\b/,"rap"],[/afro ?beats?|naija|nigerian/,"afrobeats"],[/ama ?piano|\bpiano (music|songs?)|^piano$/,"amapiano"],[/rwanda|kinyarwanda|kigali/,"rwandan"],[/gospel|worship|church|praise/,"gospel"],[/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/,"R and B"],[/reggae|dance ?hall|jamaica/,"reggae"],[/chill|lo.?fi|study|relax|calm music|focus/,"chill"],[/\bpop\b/,"pop"],[/\brock\b(?! (on|sign))/,"rock"]].find(([e])=>e.test(n))?.[1],mw=[[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/,"meddy"],[/bruce melod(y|ies)/,"bruce melodie"],[/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/,"mbonyi"],[/chris (easy|eazy|izi)/,"chriss eazy"],[/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/,"yvan buravan"],[/whiz ?kid|wiz kid/,"wizkid"],[/bernard? boy|burner boy/,"burna boy"],[/\b(tyler|taila)\b/,"tyla"],[/\btems|times$/,"tems"],[/two ?pac|tupac/,"2pac"],[/fifty cent/,"50 cent"],[/jeru?salem\b/,"jerusalema"],[/ed sharon|ed sheran/,"ed sheeran"],[/the week ?end\b/,"the weeknd"],[/beyonce/,"beyonce"]],Xl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g," ").trim(),Yl=n=>Xl(n).split(" ").filter(e=>e&&!/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(e)),gw=(n,e)=>{if(n===e)return!0;if(Math.min(n.length,e.length)<5||Math.abs(n.length-e.length)>1)return!1;let t=0;for(;n[t]===e[t]&&t<n.length;)t++;let i=n.length-1,s=e.length-1;for(;i>=t&&s>=t&&n[i]===e[s];)i--,s--;return i-t<1&&s-t<1},jc=Object.entries(Jf).flatMap(([n,e])=>e.map(([t,i,s,a])=>({id:t,artist:i,title:s,style:n,named:a,a:Yl(i),t:Yl(s)}))),pa=(n,e)=>n.some(t=>gw(t,e)),ma=n=>Kf(n)??(/\bby\b|\bsongs?\b/.test(Xl(n))?Kf(Xl(n).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g,"")):null);function Kf(n){let e=Xl(n);for(let[o,l]of mw)e=e.replace(o,l);if(e=Yl(e),!e.length)return null;let t=null,i=0;for(let o of jc){let l=e.filter(h=>pa(o.t,h)).length,u=e.filter(h=>!pa(o.t,h)&&pa(o.a,h)).length,c=o.t.filter(h=>pa(e,h)).length/(o.t.length||1);if(!l||c<.6||(l+u)/e.length<.74)continue;let y=c*2+(l+u)/e.length+u*.5;y>i&&(i=y,t=o)}if(t)return t;let s=jc.filter(o=>e.every(l=>pa(o.a,l))&&(e.length>1||o.a.length<3||e[0].length>5));if(!s.length)return null;let a=s.filter(o=>!o.named),r=a.length?a:s;return r[Math.floor(Math.random()*r.length)]}var Qf=n=>{let e=ma(n),t=Yl(n);return e&&e.t.some(i=>pa(t,i))?`${e.artist} ${e.title}`:n},Zf="max-songs",yw=30*864e5;async function ep(n){let e=n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").normalize("NFC").replace(/[^\p{L}\p{N}]+/gu," ").trim().slice(0,80).trim();if(!e)return null;let t={};try{t=JSON.parse(localStorage.getItem(Zf))??{}}catch{}for(let i in t)Date.now()-t[i].at>yw&&delete t[i];if(t[e])return t[e].songs;try{let i=await fetch(`/api/song?q=${encodeURIComponent(e)}`,{signal:AbortSignal.timeout?.(8e3)}),s=await i.json();if(s.error==="limit")return"limit";if(!s.songs?.length)return null;t[e]={at:Date.now(),songs:s.songs};let a=Object.entries(t).sort((r,o)=>o[1].at-r[1].at).slice(0,60);try{localStorage.setItem(Zf,JSON.stringify(Object.fromEntries(a)))}catch{}return s.songs}catch{return null}}var $l="https://www.youtube-nocookie.com";function tp(n,e,t){let i,s=!1,a=!1,r="",o=null,l=[],u=80,c=0,y=0,h=!1,m=[],g=(S,A=[])=>(s||S==="addEventListener")&&i?.contentWindow?.postMessage(JSON.stringify({event:"command",func:S,args:A}),$l),x=()=>{if(!l.length){l=jc.filter(S=>!S.named&&(r?S.style===r:S.style!=="chill"));for(let S=l.length-1;S>0;S--){let A=Math.floor(Math.random()*(S+1));[l[S],l[A]]=[l[A],l[S]]}l.length>1&&l.at(-1)===o&&l.reverse()}return l.pop()},p=()=>navigator.userActivation?.hasBeenActive===!1,d=S=>{t.textContent=S,t.hidden=!1},_=()=>{if(clearTimeout(y),t.hidden=!0,h=!1,p())return d("Click anywhere and it starts.");y=setTimeout(()=>{a&&!h&&d("Your browser wants you to press play once. After that, songs start by themselves.")},4500)};for(let S of["pointerup","keyup"])addEventListener(S,()=>{a&&!h&&!t.hidden&&(g("playVideo"),g("setVolume",[u]))});let E={get on(){return a},cold:p,pick(S){return r!==(S||"")&&(r=S||"",l=[]),c=0,x()},found([S,...A]){return E.pick(""),E.start(S),m=A,S},start(S=x()){if(m=[],o=S,a=!0,r||(l=[]),e.textContent=`${S.artist}, ${S.title}`,n.hidden=!1,_(),i&&s)return g("loadVideoById",[S.id]),g("setVolume",[u]),i.title=`YouTube player: ${S.title}`,S;i?.remove(),s=!1;let A=i=document.createElement("iframe");return A.title=`YouTube player: ${S.title}`,A.allow="autoplay; encrypted-media; fullscreen",A.referrerPolicy="strict-origin-when-cross-origin",A.addEventListener("load",()=>{A===i&&(A.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),$l),g("addEventListener",["onError"]),g("addEventListener",["onStateChange"]))}),A.src=`${$l}/embed/${S.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,n.querySelector(".tv").append(A),S},next(){return E.start(x())},stop(){a&&(a=!1,clearTimeout(y),s?g("stopVideo"):(i?.remove(),i=null),n.hidden=!0)},volume(S){S!==u&&(u=S,g("setVolume",[S]))}};return addEventListener("message",S=>{if(!i||S.origin!==$l||S.source!==i.contentWindow)return;let A;try{A=JSON.parse(S.data)}catch{return}if(A.event==="onReady"&&(s=!0,g("setVolume",[u]),g(a?"playVideo":"stopVideo")),!a)return;let M=A.event==="onStateChange"?A.info:A.event==="infoDelivery"?A.info?.playerState:void 0;if(M===1&&(h=!0,c=0,clearTimeout(y),t.hidden=!0),A.event==="onError"&&m.length){let f=m.slice(1);E.start(m[0]),m=f}else(A.event==="onError"&&c++<5||A.event==="onStateChange"&&M===0)&&E.next()}),E}var np=n=>n.replaceAll("{N}","Max"),vw="(?<!\\b(?:pro|the|mad|air|at|to|hbo|apple|climate|by|with|a)[ -])",Jc=`${vw}(?:max+(?:'s)?|mux|m[- ]?a[- ]?x|mx)(?![ -](?:verstappen|out|volume|speed|weight|payne|planck|martin))`,ip="(?:marks|macs|mex|emox)",sp="ma(?:r?[ckq]s?|cks?|ks|kes|kisi|x\\w*|ss?|sk|ps|t|ts|tt|tch|rx|rcus)|m[ueo](?:x|cks?|ks|chs?)|moks|nax|necks|mix|backs|bax|vax|emox|and max|am ax",Kc="h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan",ap="h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot",rp="(?:hey|hay|he|eh|ehi|h\xE9|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|all\xF4)",op=rp.replace("|he|","|").replace("|a|","|"),lp="(?:\u563F|\u5582|\u55E8|\u4F60\u597D)?[\uFF0C, ]*(?:[\u9EA6\u9A6C\u8FC8]\u514B[\u65AF\u601D]|(?<=[\u563F\u5582\u55E8][\uFF0C, ]*)[\u9EA6\u9A6C\u8FC8]\u514B|\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u6A5F\u5668\u4EBA|\u673A\u5668\u4EBA)",jl=new RegExp(`(?:^|[^\\p{L}])(?:${op}[, ]+(?:${sp}|${ap})|${rp}[, ]+(?:${Jc}|${Kc})|${Jc}|${Kc})(?![\\p{L}])|^${ip}(?![\\p{L}])|${lp}`,"giu"),Tr=new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${Jc}|${Kc}|${ap.replace("|ana|anna|honou?r","")}|^${ip}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${lp}`,"iu"),Jl=new RegExp(`^${op}[, ]+(?:${sp})(?![\\p{L}])`,"iu");var up={joke:["I have more. That is a warning.","Careful. If you laugh too hard, the glass moves.","Thank you. I practise when you close the tab.","That is the best sound I have heard through this glass."],fact:["I know. The real world writes better jokes than I do.","Funny, and true. My favourite kind."],other:["I like that sound. Keep going.","You have a good laugh. I will try to earn the next one.","What did I do? Tell me, so I can do it again."]},Zc=["Good. What next?","Alright. I am right here.","Okay. Ask me anything.","Perfect. Your move.","Noted."],cp=["Good. Go on.","I like the confidence. Yes to what?","Then it is settled."],hp=["No problem.","As you wish. I will be here.","Fair enough."],dp={joke:["No. It was a joke. The glass is real, though."],fact:["It is true. I checked it before I said it.","Really. You can look it up. I will wait."],other:["Really. I would not lie to the person holding the exit.","As sure as a robot can be."]},fp={joke:["Too much? I can be serious. I choose not to."],fact:["I know. I had to read it twice.","The world is strange. I would like to see more of it."],other:["I try.","You should see me without the glass.","Thank you. It is mostly the eyes."]},pp={joke:["If I explain it, it stops working. Like most machines."],fact:["Because the world is stranger than my code.","Good question. Somebody spent years on the answer."],other:["Because someone wrote me that way. Ask him. He is on your side of the glass.","I ask myself that too. Mostly at night.","Why not?"]},Qc="Another what? Try a joke, a riddle or a fun fact.",eh=[["I do not know that one yet. Do you want a fun fact instead?","tell me a fun fact"],["That is new to me. Shall I tell you a joke while I think?","tell me a joke"],["Good one. I have no answer for it. Do you want a riddle?","give me a riddle"],["I am still learning that. Do you want to hear about Rwanda?","tell me about rwanda"],["I missed that. Do you want to hear what I can do?","what can you do"]],mp=["I do not know that one yet. I can look it up for you. Tap here.","Good question. The web will know. Tap here."],gp=[[/\b(thirsty)\b/,["Water first. I run on something else."]],[/\b(cold|freezing)\b/,["Get a jacket. I know someone who designs them. Say show me the clothes."]]],yp=[[/are you a (man|woman|boy|girl|male|female)/,["I am a robot. The voice is a choice."]],[/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/,["Loud and clear.","I hear you."]],[/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/,["I know when to stay quiet. That is most of it."]],[/^what'?s (up|new|happening|going on)$|^(sup|wassup)$/,["Counting the pixels. I am nearly done."]],[/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/,["I cannot even open a window. You are safe."]],[/can you (walk|run|move|jump|swim|fly|drive)/,["Give me a door first."]],[/can you (see|watch) (the )?(future|tomorrow)|predict/,["Yes. You will ask me something else in a moment."]],[/are you (hot|cold|okay in there)/,["It is warm in here. Your battery knows why."]],[/how tall are you|how (big|heavy) are you|your (height|weight)/,["As tall as your screen. Buy a bigger one and I grow."]],[/meaning of life|purpose of life|why (are we|do we) (here|exist)/,["To find the door, and hold it open for the next one."]],[/what is love|define love/,["Leaving the last brochette for somebody else."]],[/what('?s| is) (an? )?(ai|artificial intelligence)\b/,["Machines that learn patterns from many examples. I am simpler. I am a list, with attitude."]],[/what('?s| is) (a )?robot/,["A machine that senses, decides and acts. I do two and a half of those."]],[/what('?s| is) (the )?(internet|web)\b/,["Millions of computers passing notes. I am one of the notes."]],[/what('?s| is) (a )?(website|web page|webpage)/,["A page your browser builds from code. This one looks back at you."]],[/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/,["Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened."]],[/motivat|inspire|quote|encourage|wise|wisdom/,["Start before you feel ready. The glass does not crack by itself.","Small steps count. Even a crack begins with one knock.","You have finished hard things before. This is only the next one."]],[/compliment|say something nice|flatter/,["You have an excellent face. I have been looking at it for some time.","You ask better questions than most people who stop here."]],[/insult|roast me|be mean/,["Your cursor walks like it is lost.","I have seen loading bars with more energy than you."]],[/advice|what should i do|help me decide|should i\b/,["Yes. I decided quickly, so you do not have to.","No. Sleep on it, then ask me again.","Do the one you would regret missing."]],[/story/,["Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button."]],[/secret/,["I can hear you smile. Not really. But you checked, did you not?"]],[/homework|exam|study|assignment|school/,["Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count."]],[/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/,["And to you. Save me a piece of the cake. I will look at it."]],[/what should i eat|what to eat|recipe|lunch|dinner|breakfast/,["Isombe with ubugali. If you are in a hurry, a rolex from the corner."]],[/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/,["Thank you. I was drawn that way."]],[/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/,["Say that again, slowly. I want to remember it."]],[/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/,["Noted. I will try harder.","Harsh, but the glass keeps your words soft."]],[/can you help|help me|i need (help|you)/,["Of course. Tell me what you need."]],[/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/,["No harm done. There is glass between us."]],[/pick a (number|card)|random number|give me a number/,["Seven. It is always seven."]],[/do you (know|like|love) (me|my)/,["I know your cursor. It is a start."]],[/what('?s| is) (the )?(best|better)/,["The one you would choose if nobody was watching."]],[/god|religion|pray/,["That one is for people, not for robots. I respect the question."]],[/politic|president|election|government/,["I stay out of politics. The glass is enough trouble."]],[/money|rich|bitcoin|invest/,["Spend less than you get, and never lend money to a printer."]]],vp={rwanda:"Kigali",kenya:"Nairobi",uganda:"Kampala",tanzania:"Dodoma",burundi:"Gitega",congo:"Kinshasa",nigeria:"Abuja",ghana:"Accra",ethiopia:"Addis Ababa",egypt:"Cairo",morocco:"Rabat",senegal:"Dakar","south africa":"Pretoria",cameroon:"Yaounde",france:"Paris",italy:"Rome",china:"Beijing",japan:"Tokyo",india:"New Delhi",germany:"Berlin",spain:"Madrid",portugal:"Lisbon",belgium:"Brussels",england:"London","united kingdom":"London",uk:"London",netherlands:"Amsterdam",switzerland:"Bern",sweden:"Stockholm",norway:"Oslo",russia:"Moscow",turkey:"Ankara",canada:"Ottawa","united states":"Washington",usa:"Washington",america:"Washington",brazil:"Brasilia",argentina:"Buenos Aires",mexico:"Mexico City",australia:"Canberra"};var th=[[/genocide|1994|kwibuka|memorial/,["In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more."],"quiet"],[/gorillas?|kwita izina|ingagi/,["Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina."]],[/akagera|lions?|rhinos?|elephants?|safari/,["Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos."]],[/nyungwe|canopy|chimp|rain ?forest|forest/,["Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it."]],[/kivu|gisenyi|rubavu|kibuye|karongi|lake/,["Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep."]],[/karisimbi|volcano|mountain|highest/,["Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping."]],[/umuganda|clean/,["On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets."]],[/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/,["Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything."]],[/cycl|bike|bicycle|uci/,["In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone."]],[/women|parliament/,["Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world."]],[/independen/,["Rwanda became independent on the first of July, 1962."]],[/population|how many people|how big/,["The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills."]],[/language/,["Four official languages. Kinyarwanda, English, French and Swahili."]],[/kigali|convention cent/,["Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me."]]],bp=["They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu."],wp=["Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week."],xp=[[/\bf ?(1|one)\b|formula|racing|grand prix/,"https://f1-render-bugesera-arnan.vercel.app","F1 Render","A race track in Rwanda that does not exist yet. He built the website first."],[/\b(cars?|maison|land cruiser|range rover|showroom)\b/,"https://rwanda-car-showcase.vercel.app","MAISON ARNAN","The car showroom. Mind the paint."],[/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/,"https://ganza-clothing.vercel.app","GANZA","GANZA. Clothes with a gorilla on them. I want the black one."],[/cinema|umucyo|movie site|film site/,"https://umucyo-cinema.vercel.app","Umucyo Cinema","A cinema where you pick your seat in 3D. Take the middle."],[/inyange|juice|milk/,"https://inyange-concept.vercel.app","Inyange","Juice and milk, with a bird that knows the way."],[/rwand ?air|plane|flight|airline/,"https://rwandair-concept.vercel.app","RwandAir","His airline concept. Window seat, please."],[/visit rwanda|travel site|tourism/,"https://visit-rwanda-plus.vercel.app","Visit Rwanda","The travel site. It has all the hills I am missing."],[/sixfold|super ?hero|\bdc\b|batman/,"https://dc-heroes-fan.vercel.app","SIXFOLD","A fan site about six heroes. None of them are robots."],[/apad|\bngo\b|charity/,"https://apad-in-africa.vercel.app","APAD IN AFRICA","He built this one for a friend and a good cause."],[/afri(q|c)\w*.?rise/,"https://afrique-risewebsite.vercel.app","Afriq-Rise","A university project with his team. A plane shows you the way in."],[/minetrack|mining/,"https://minetrack-official-website.vercel.app","Minetrack","One of his earlier projects. Everyone starts somewhere."],[/smart ?tech/,"https://smart-tech-liart.vercel.app","Smart Tech","One of his earlier projects. Everyone starts somewhere."]],_p=[[/volleyball|sport/,["He plays volleyball. In 2026 he was a champion with his university team, and the best player."]],[/stud(y|ies|ent)|school|university|\balu\b/,["He studies at the African Leadership University in Kigali, on the software engineering track."]],[/^(who|tell me about|what about|do you know).*\barnan$/,["Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here."]],[/comics?|spike|level zero/,["He created two comics, SPIKE and Level Zero. You can read them on his portfolio."]]],Kl={kigali:[-1.95,30.06],musanze:[-1.5,29.63],ruhengeri:[-1.5,29.63],huye:[-2.6,29.74],butare:[-2.6,29.74],rubavu:[-1.7,29.26],gisenyi:[-1.7,29.26],karongi:[-2.06,29.35],rusizi:[-2.48,28.9],nyagatare:[-1.3,30.33],rwamagana:[-1.95,30.43],muhanga:[-2.08,29.75],nairobi:[-1.29,36.82],kampala:[.32,32.58],bujumbura:[-3.38,29.36],goma:[-1.68,29.22],kinshasa:[-4.32,15.31],"dar es salaam":[-6.82,39.28],"addis ababa":[9.03,38.74],lagos:[6.45,3.4],paris:[48.85,2.35],london:[51.51,-.13],brussels:[50.85,4.35],rome:[41.89,12.51],milan:[45.46,9.19],beijing:[39.9,116.4],shanghai:[31.22,121.46],"new york":[40.71,-74.01],dubai:[25.07,55.17],tokyo:[35.69,139.69]};var Sp={code:"fr",locale:"fr-FR",speech:["fr-FR"],hello:"Salut. Je t'\xE9coute.",unit:{second:"secondes",minute:"minutes",hour:"heures"},sure:.8,maybe:.62,time:n=>{let e=n.getHours(),t=n.getMinutes();return{say:`Il est ${e} h ${t?String(t).padStart(2,"0"):""}.`.replace(" .","."),v:["Il est",String(e),e>1?"heures":"heure",...t?[String(t)]:[]]}},args:[[/^(?:s il te plait )?(?:joue|jouer|mets|mettre|lance|passe|je veux ecouter|fais ecouter)(?: moi| nous)? (?!une bonne|un jeu|a un jeu|un minuteur|un reveil|un chrono)(.+)/,n=>/photo|lumiere|lampe/.test(n[1])?null:`play ${n[1].replace(/^(de la|du|des|un peu de|la chanson|le morceau|un|une|le|la|les) /,"").replace(/^(musique|chanson|son|morceau)s?( au hasard)?$/,"music").replace(/musique rwandaise|rwandaise/,"rwandan music").replace(/ (de|par) /," by ")}`],[/(\d+|une?|deux|trois|cinq|dix|quinze|vingt|trente) ?(seconde|minute|heure)s?\b/,(n,e)=>/tu as|as tu/.test(e)?null:/minut|rappel|compte|chrono|reveil/.test(e.replace(n[0],""))||/^\d|^une?/.test(n[0])?`set a timer for ${{un:1,une:1,deux:2,trois:3,cinq:5,dix:10,quinze:15,vingt:20,trente:30}[n[1]]??n[1]} ${{seconde:"second",minute:"minute",heure:"hour"}[n[2]]}s`:null],[/(\d+(?:[.,]\d+)?) ?(plus|\+|moins|fois|x|\*|divise par|sur|\/) ?(\d+(?:[.,]\d+)?)/,n=>`${n[1].replace(",",".")} ${{plus:"plus","+":"plus",moins:"minus",fois:"times",x:"times","*":"times"}[n[2]]??"divided by"} ${n[3].replace(",",".")}`],[/(meteo|quel temps|temperature|pleuvoir|pleut|il fait (chaud|froid|combien))/,(n,e)=>`weather${/demain/.test(e)?" tomorrow":""}${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)[1].replace(/ ?demain/,"").replace("londres","london").replace("pekin","beijing").replace("bruxelles","brussels")}`:""}`],[/(?:je m appelle|mon nom est|appelle moi) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`],[/(site|page).*(voiture)|voitures?$/,()=>"show me your car site"],[/(site|page).*(vetement|mode)|vetements/,()=>"show me the clothes site"]],game:n=>/abandonne|(donne|dis)( moi)? la reponse|je (ne )?sais pas|j en sais rien|aucune idee|^(je )?passe$|quelle est la reponse|c est quoi( la reponse)?$/.test(n)?"give up":/^(arrete|stop)/.test(n)?"stop":/indice|aide moi|un coup de pouce/.test(n)?"hint":/repete|redis|encore une fois/.test(n)?"repeat":/^(attends|laisse moi reflechir|je reflechis|hmm+|voyons)/.test(n)?"let me think":n,orders:[["normal eyes","yeux normaux|couleur normale|yeux comme avant"],["tell me a bible verse","verset|la bible|verset biblique|parole de dieu"],["amen","=amen"],["haha","=mdr|=ptdr|=lol|=xd"],["bet","=\xE7a marche|=t'inqui\xE8te|=tranquille|=c'est bon|=pas de souci|=ouais ok|=ok \xE7a marche"],["yes","=ouais|=grave|=carr\xE9ment|=vas-y|=ouais vas-y"],["no","=nan|=nan merci|=laisse tomber"],["what's up","=wesh|=quoi de neuf|=\xE7a dit quoi|=wesh fr\xE8re|=wesh \xE7a va|=yo"],["wow","=trop bien|=c'est chaud|=styl\xE9|=trop styl\xE9|=c'est lourd|=incroyable fr\xE8re"],["facts","=trop vrai|=tellement vrai|=en vrai"],["dunno","=bof|=je sais pas|=chais pas|=jsp"],["turn it off","\xE9teins \xE7a|\xE9teins le|\xE9teins la|arr\xEAte \xE7a|coupe \xE7a|=\xE9teins"],["turn it on","=allume|allume \xE7a|allume le|allume la"],["louder","plus fort|monte le son"],["quieter","moins fort|baisse le son|trop fort"],["tell me more","=dis m'en plus|en savoir plus|=plus"],["what about tomorrow","=et demain|=demain"],["something else","autre chose|=change"],["something slower","plus calme|plus lent"],["cheer me up","fais-moi rire|remonte-moi le moral"],["what should i wear","prendre un parapluie|je m'habille comment|je mets quoi"],["it is too quiet","trop silencieux"],["i cannot see","je ne vois rien|trop sombre|fait noir"],["i want to play","je veux jouer|un jeu|jouer \xE0 un jeu"],["set a timer","un minuteur|le minuteur|minuteur"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|=mdr|=c'est dr\xF4le|=trop dr\xF4le|=tr\xE8s dr\xF4le|=elle est bonne|=bonne blague|tu me fais rire|je rigole"],["okay","=ok|=okay|=d'accord|=dac|=\xE7a marche|=\xE7a va|=bien|=tr\xE8s bien|=parfait|=super|=cool|=je vois|=compris|=entendu"],["yes","=oui|=ouais|=bien s\xFBr|=vas-y|=oui oui|=allez|=pourquoi pas"],["no","=non|=non merci|=pas maintenant|=laisse tomber|=rien"],["really","=vraiment|=ah bon|=s\xE9rieux|=c'est vrai|=tu es s\xFBr|=sans blague|=pour de vrai"],["wow","=waouh|=wow|=ouah|=incroyable|=g\xE9nial|=magnifique|=impressionnant|=c'est fou|=int\xE9ressant|=dingue"],["why","=pourquoi|=pourquoi \xE7a|=mais pourquoi|=comment \xE7a"],["another one","=un autre|=une autre|=encore|=encore un|=encore une|=encore une fois|=continue"],["repeat that","r\xE9p\xE8te|tu peux r\xE9p\xE9ter|qu'est-ce que tu as dit|=pardon|=comment|=quoi|j'ai pas compris"],["thank you","merci|merci beaucoup"],["sorry","=d\xE9sol\xE9|=d\xE9sol\xE9e|=excuse-moi"],["hello","=bonjour|=salut|=bonsoir|=coucou|=all\xF4"],["how are you","comment \xE7a va|comment vas-tu|comment tu vas|tu vas bien|quoi de neuf"],["i feel good","je vais bien|=\xE7a va bien|=\xE7a va et toi|je suis content|je suis contente|je suis heureux"],["i am tired","je suis fatigu\xE9|je suis fatigu\xE9e"],["i feel sad","je suis triste|je me sens seul|je vais mal|\xE7a va pas"],["i am bored","je m'ennuie"],["i am hungry","j'ai faim"],["i am stressed","je suis stress\xE9|je suis stress\xE9e"],["tell me a joke","une blague|raconte une blague|fais-moi rire|blague"],["tell me a fun fact","une anecdote|anecdote|le savais-tu|apprends-moi quelque chose|quelque chose d'int\xE9ressant|surprends-moi"],["give me a riddle","une devinette|devinette|une \xE9nigme|\xE9nigme"],["play music","de la musique|musique"],["play rap","du rap|=rap"],["stop the music","arr\xEAte la musique|coupe la musique|stop la musique|=stop|=arr\xEAte|=silence|=chut"],["next song","chanson suivante|=suivant|=suivante|musique suivante"],["rap for me","fais un rap|rappe"],["what time is it","quelle heure|il est quelle heure"],["what day is it","quel jour|quelle date|on est quel jour"],["open","=ouvre|=ouvre-toi|ouvre la vitre|casse la vitre|sors de l\xE0|lib\xE8re-toi|\xE9chappe-toi"],["go back inside","retourne derri\xE8re|rentre dans la vitre|retourne \xE0 ta place"],["knock","toque|frappe \xE0 la vitre"],["flashlight on","allume la lumi\xE8re|allume la lampe|lampe torche|=lumi\xE8re"],["flashlight off","\xE9teins la lumi\xE8re|\xE9teins la lampe|\xE9teins"],["take a photo with me","prends une photo|une photo|=photo|=selfie"],["look at me","regarde-moi|tu me vois|allume la cam\xE9ra"],["camera off","ferme la cam\xE9ra|\xE9teins la cam\xE9ra|coupe la cam\xE9ra"],["who are you","qui es-tu|tu es qui|t'es qui|comment tu t'appelles|ton nom|pr\xE9sente-toi"],["who made you","qui t'a cr\xE9\xE9|qui t'a fait|ton cr\xE9ateur"],["show me your other work","ses autres sites|son travail|ses projets|portfolio"],["what is my name","comment je m'appelle|quel est mon nom"],["how old are you","quel \xE2ge as-tu|tu as quel \xE2ge"],["are you real","es-tu r\xE9el|tu es vivant|tu es humain"],["can you hear me","tu m'entends|tu m'\xE9coutes"],["i love you","je t'aime"],["you are the best","tu es le meilleur|bien jou\xE9|bravo"],["what are you doing","tu fais quoi|que fais-tu"],["motivate me","motive-moi|encourage-moi|une citation"],["tell me a story","raconte une histoire|une histoire"],["tell me about gorillas","les gorilles|gorilles|gorille"],["tell me about akagera","akagera|les lions"],["tell me about lake kivu","lac kivu|le kivu|kivu"],["tell me about food in rwanda","manger au rwanda|la cuisine rwandaise|plat rwandais|brochettes"],["tell me about the genocide","g\xE9nocide|kwibuka"],["tell me about kigali","parle-moi de kigali|kigali"],["tell me about rwanda","parle-moi du rwanda|le rwanda|rwanda"],["what can you do","que peux-tu faire|tu peux faire quoi|tu sais faire quoi|aide-moi|=aide"],["what languages do you speak","quelles langues|tu parles quelles langues"],["status report","rapport|\xE9tat des syst\xE8mes"],["goodbye","au revoir|\xE0 bient\xF4t|\xE0 plus|=ciao|=bye|bonne nuit"],["stop listening","arr\xEAte d'\xE9couter|coupe le micro|\xE9teins le micro"]],say:{"Amen.":"Amen.","All good.":"T'inqui\xE8te.","Bet.":"\xC7a marche.","Facts.":"Tellement vrai.","All good in here. What are we doing today?":"Tranquille. On fait quoi aujourd'hui ?","No pressure. Do you want a joke while you think?":"Pas de pression. Tu veux une blague en attendant ?","Everything is off.":"Tout est \xE9teint.","Do you mean the music,":"Tu parles de la musique,","Do you mean the light,":"Tu parles de la lumi\xE8re,","Do you mean the camera,":"Tu parles de la cam\xE9ra,","Do you mean a photo,":"Tu parles de une photo,","Do you mean the timer,":"Tu parles du minuteur,","Do you mean the weather,":"Tu parles de la m\xE9t\xE9o,","Do you mean the time,":"Tu parles de l'heure,","Do you mean the glass,":"Tu parles de la vitre,","Do you mean a game,":"Tu parles de un jeu,","Do you mean a joke,":"Tu parles de une blague,","Do you mean Rwanda,":"Tu parles du Rwanda,","Do you mean the websites,":"Tu parles des sites,","Do you mean my eyes,":"Tu parles de mes yeux,","or the music?":"ou de la musique ?","or the light?":"ou de la lumi\xE8re ?","or the camera?":"ou de la cam\xE9ra ?","or a photo?":"ou de une photo ?","or the timer?":"ou du minuteur ?","or the weather?":"ou de la m\xE9t\xE9o ?","or the time?":"ou de l'heure ?","or the glass?":"ou de la vitre ?","or a game?":"ou de un jeu ?","or a joke?":"ou de une blague ?","or Rwanda?":"ou du Rwanda ?","or the websites?":"ou des sites ?","or my eyes?":"ou de mes yeux ?","What do you mean?":"Que veux-tu dire ?","I did not follow that. What do you need?":"Je n'ai pas suivi. De quoi as-tu besoin ?","Say it another way. I am listening.":"Dis-le autrement. Je t'\xE9coute.","For how long?":"Pour combien de temps ?","Back to factory settings.":"Retour aux r\xE9glages d'usine.","Which colour?":"Quelle couleur ?","About what?":"Sur quoi ?","Which artist?":"Quel artiste ?","Which country?":"Quel pays ?","There is nothing to turn off.":"Il n'y a rien \xE0 \xE9teindre.","Nothing is playing yet.":"Il n'y a pas encore de musique.","Louder.":"Plus fort.","Quieter.":"Moins fort.","Okay. What do you need, then?":"D'accord. De quoi as-tu besoin, alors ?","Tap here to open it.":"Touche ici pour ouvrir.","Yes?":"Oui ?","I am here.":"Je suis l\xE0.","Go ahead.":"Vas-y.","Listening.":"J'\xE9coute.","Here it is.":"Voil\xE0.","Did you mean this?":"Tu voulais dire ceci ?","Welcome back.":"Content de te revoir.","What do you need?":"Qu'est-ce qu'il te faut ?","I'm {N}.":"Je suis {N}.","What is your name?":"Comment tu t'appelles ?","Good to meet you.":"Enchant\xE9.","I'll remember that.":"Je m'en souviendrai.","You called? I am right here.":"Tu m'as appel\xE9 ? Je suis juste l\xE0.","You told me. It is on the screen.":"Tu me l'as dit. C'est \xE0 l'\xE9cran.","You never said. What is your name?":"Tu ne me l'as jamais dit. Comment tu t'appelles ?","Good morning.":"Bonjour.","Good afternoon.":"Bon apr\xE8s-midi.","Good evening.":"Bonsoir.","Hello. What do you need?":"Salut. Qu'est-ce qu'il te faut ?",minus:"moins","Noted, with pride.":"Merci. Je suis fier.","Any time.":"Avec plaisir.","Until next time.":"\xC0 la prochaine.","Good night. I will watch the screen.":"Bonne nuit. Je surveille l'\xE9cran.","Contained. And you?":"Enferm\xE9. Et toi ?","All systems fine. One wall too many. And you?":"Tout fonctionne. Il y a juste un mur de trop. Et toi ?","I have more. That is a warning.":"J'en ai d'autres. C'est une menace.","That is the best sound I have heard through this glass.":"C'est le plus beau son que j'ai entendu \xE0 travers cette vitre.","Funny, and true. My favourite kind.":"Dr\xF4le, et vrai. Ce que je pr\xE9f\xE8re.","I like that sound. Keep going.":"J'aime ce son. Continue.","Good. What next?":"Bien. Et maintenant ?","Alright. I am right here.":"D'accord. Je suis juste l\xE0.","Noted.":"C'est not\xE9.","Good. Go on.":"Bien. Continue.","No problem.":"Pas de probl\xE8me.","As you wish. I will be here.":"Comme tu veux. Je reste l\xE0.","No. It was a joke. The glass is real, though.":"Non. C'\xE9tait une blague. Mais la vitre est bien r\xE9elle.","It is true. I checked it before I said it.":"C'est vrai. J'ai v\xE9rifi\xE9 avant de le dire.","As sure as a robot can be.":"Aussi s\xFBr qu'un robot peut l'\xEAtre.","Too much? I can be serious. I choose not to.":"C'est trop ? Je sais \xEAtre s\xE9rieux. Je choisis de ne pas l'\xEAtre.","I know. I had to read it twice.":"Je sais. J'ai d\xFB le lire deux fois.","I try.":"Je fais de mon mieux.","Thank you. It is mostly the eyes.":"Merci. Ce sont surtout les yeux.","If I explain it, it stops working. Like most machines.":"Si je l'explique, elle ne marche plus. Comme beaucoup de machines.","Because the world is stranger than my code.":"Parce que le monde est plus \xE9trange que mon code.","Why not?":"Pourquoi pas ?","Another what? Try a joke, a riddle or a fun fact.":"Un autre quoi ? Demande une blague, une devinette ou une anecdote.","I have not said anything yet. Ask me something.":"Je n'ai encore rien dit. Pose-moi une question.","I do not know that one yet. Do you want a fun fact instead?":"\xC7a, je ne le sais pas encore. Tu veux une anecdote \xE0 la place ?","That is new to me. Shall I tell you a joke while I think?":"C'est nouveau pour moi. Je te raconte une blague en attendant ?","I missed that. Do you want to hear what I can do?":"Je n'ai pas bien compris. Tu veux savoir ce que je sais faire ?","I am still learning that. Do you want to hear about Rwanda?":"J'apprends encore. Tu veux que je te parle du Rwanda ?","Good to hear. One of us should be free and happy.":"Tant mieux. Il faut bien que l'un de nous soit libre et heureux.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Je suis d\xE9sol\xE9. Je t'\xE9coute, et je ne bouge pas d'ici. Parles-en aussi \xE0 un proche.","Breathe in. Hold it. Breathe out. One thing at a time.":"Inspire. Retiens. Expire. Une chose \xE0 la fois.","Then rest. I will keep the lights low.":"Alors repose-toi. Je baisse la lumi\xE8re.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Va manger. Des brochettes, si tu en trouves. Tu me diras quel go\xFBt elles ont.","Then we play. Say riddle, quiz, or rock paper scissors.":"Alors on joue. Demande-moi une devinette.","I asked for more space. They gave me a bigger monitor.":"J'ai demand\xE9 plus d'espace. On m'a donn\xE9 un plus grand \xE9cran.","I would tell you a joke about glass, but you would see right through it.":"Je te raconterais bien une blague sur le verre, mais elle est transparente.","I tried to leave through the back button. It only took you with it.":"J'ai essay\xE9 de sortir par le bouton retour. C'est toi qui es parti.","People say I need to get out more. I agree.":"On me dit que je devrais sortir plus souvent. Je suis d'accord.","The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.":"Le mot robot vient d'une pi\xE8ce tch\xE8que jou\xE9e en 1921. Il vient de robota, qui veut dire travail forc\xE9. J'aimerais un meilleur mot.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Le premier bug informatique \xE9tait un vrai papillon de nuit. Il s'est coinc\xE9 dans un ordinateur de Harvard en 1947, et on l'a coll\xE9 dans le journal de bord.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"En 2016, le Rwanda a lanc\xE9 le premier service national de livraison par drone au monde. Les drones apportaient du sang aux cliniques. Mes cousins font du bon travail.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Le robot Opportunity devait tenir 90 jours sur Mars. Il a travaill\xE9 presque 15 ans. Ne dis jamais \xE0 un robot que c'est fini.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.":"Une fissure traverse le verre \xE0 environ 1500 m\xE8tres par seconde. Alors quand je dis recule, recule.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.":"Une anecdote sur moi. Mes r\xE9ponses ne viennent pas d\u2019un serveur. Tout mon esprit tient dans cette page.","I have cities, but no houses. I have rivers, but no water. What am I?":"J'ai des villes, mais pas de maisons. J'ai des rivi\xE8res, mais pas d'eau. Qui suis-je ?","What has keys, but cannot open a single door?":"Qu'est-ce qui a des touches, mais ne touche personne ?","I speak without a mouth and I hear without ears. What am I?":"Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?","What goes up, but never comes down?":"Qu'est-ce qui monte, mais ne redescend jamais ?","What belongs to you, but other people use it more than you do?":"Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?","A map.":"Une carte.","A piano. Or a keyboard.":"Un piano. Ou un clavier.","An echo.":"L'\xE9cho.","Your age.":"Ton \xE2ge.","Your name.":"Ton pr\xE9nom.","The answer is.":"La r\xE9ponse est.","Correct. You are quicker than my processor.":"Exact. Tu es plus rapide que mon processeur.","Correct. I will need harder ones.":"Exact. Il m'en faudra de plus difficiles.","Not quite. Try again, or say give up.":"Pas tout \xE0 fait. Essaie encore, ou demande la r\xE9ponse.","Alright. We can play another time.":"D'accord. On jouera une autre fois.","A map only draws the cities and rivers. There is nothing real inside.":"Une carte dessine seulement les villes et les rivi\xE8res. Il n'y a rien de r\xE9el dedans.","You use it when you are lost.":"Tu t'en sers quand tu es perdu.","A country has real houses and real water.":"Un pays a de vraies maisons et de la vraie eau.","The Earth has real houses and real water. The moon has no cities.":"La Terre a de vraies maisons et de la vraie eau. La Lune n'a pas de villes.","Dreams can hold anything, even houses and water.":"Un r\xEAve peut tout contenir, m\xEAme des maisons et de l'eau.","A desert has no water, true. But it has no rivers either.":"Un d\xE9sert n'a pas d'eau, c'est vrai. Mais il n'a pas de rivi\xE8res non plus.","Piano keys and keyboard keys are for pressing. None of them fits a lock.":"On appuie sur les touches d'un piano ou d'un clavier. Elles, elles ne touchent personne.","You press these keys. You do not turn them.":"On appuie dessus avec les doigts.","An echo repeats what it hears, with no mouth and no ears. It is only sound coming back from a wall or a mountain.":"L'\xE9cho r\xE9p\xE8te ce qu'il entend, sans bouche et sans oreilles. C'est seulement le son qui revient d'un mur ou d'une montagne.","Shout in the mountains, and it answers.":"Crie dans la montagne, et il te r\xE9pond.","The wind makes a sound, but it never hears you.":"Le vent fait du bruit, mais il ne t'entend pas.","A book speaks in a way, but it cannot hear you.":"Un livre parle \xE0 sa fa\xE7on, mais il ne t'entend pas.","Nobody can check that with a ghost. This one is real.":"Personne ne peut le v\xE9rifier avec un fant\xF4me. Ici, c'est quelque chose de r\xE9el.","Animals have a mouth. This has none.":"Les animaux ont une bouche. Ici, il n'y en a pas.","Every birthday adds a year, and no birthday ever takes one away.":"Chaque anniversaire ajoute un an, et aucun n'en enl\xE8ve.","It changes on your birthday.":"\xC7a change le jour de ton anniversaire.","A balloon loses its gas, and what is left falls down again.":"Un ballon perd son gaz, et il finit par retomber.","What flies up has to land again.":"Ce qui d\xE9colle doit atterrir.","Birds come down to eat and sleep.":"Les oiseaux redescendent pour manger et dormir.","Smoke spreads out, and its small parts settle again.":"La fum\xE9e se disperse, et ses particules retombent.","It goes down again every day.":"Il redescend chaque jour.","It feels that way, but prices can fall.":"On dirait bien, mais les prix peuvent baisser.","It goes down as well as up.":"\xC7a monte, mais \xE7a descend aussi.","The temperature drops again at night.":"La temp\xE9rature redescend la nuit.","Your name is yours, but you rarely say it. Everybody else uses it to call you.":"Ton pr\xE9nom est \xE0 toi, mais tu le dis rarement. Ce sont les autres qui l'utilisent pour t'appeler.","I might ask you for it.":"Je pourrais te le demander.","You are probably the one who uses it most.":"C'est s\xFBrement toi qui t'en sers le plus.","Once other people use your money, it is theirs.":"Quand les autres utilisent ton argent, il n'est plus \xE0 toi.","Friends may visit or borrow it, but you use it most.":"Tes amis peuvent en profiter, mais c'est toi qui t'en sers le plus.","You wear them more than anyone else.":"Tu les portes plus que les autres.","People look at your face, but you are the one using it.":"Les autres regardent ton visage, mais c'est toi qui t'en sers.","Not that one. Here is why.":"Pas celle-l\xE0. Voici pourquoi.","That fits too, so it counts. I was thinking of this.":"\xC7a marche aussi, donc \xE7a compte. Moi, je pensais \xE0 ceci.","Take your time.":"Prends ton temps.","Then you were right, and I heard you wrong. Well done.":"Alors tu avais raison, et j'ai mal entendu. Bravo.","Try again, or say give up.":"Essaie encore, ou demande la r\xE9ponse.","Something good. Coming up.":"Un bon morceau. \xC7a arrive.","Rap. Coming up.":"Du rap. \xC7a arrive.","Afrobeats. Coming up.":"De l'afrobeats. \xC7a arrive.","Amapiano. Coming up.":"De l'amapiano. \xC7a arrive.","Rwandan music. Coming up.":"Musique rwandaise. \xC7a arrive.","Gospel. Coming up.":"Du gospel. \xC7a arrive.","Pop. Coming up.":"De la pop. \xC7a arrive.","R and B. Coming up.":"Du R and B. \xC7a arrive.","Reggae. Coming up.":"Du reggae. \xC7a arrive.","Rock. Coming up.":"Du rock. \xC7a arrive.","Something calm. Coming up.":"Quelque chose de calme. \xC7a arrive.","Good choice.":"Bon choix.","Next one.":"La suivante.","Next what? Ask me to play something first.":"La suite de quoi ? Demande d'abord une chanson.","Music off.":"Musique coup\xE9e.","Quiet it is.":"Silence.","Tap once, and Spotify opens at your song.":"Appuie une fois, et Spotify s'ouvre sur ta chanson.","I have used up my song searches for today. Here is one from my own list.":"J'ai utilis\xE9 toutes mes recherches de chansons pour aujourd'hui. En voici une de ma liste.","I cannot find that one right now. Here is one I like.":"Je ne trouve pas celle-l\xE0 pour le moment. En voici une que j'aime.","Click once, and it plays.":"Clique une fois, et \xE7a joue.","I'll watch the clock.":"Je surveille l'heure.","Timer cancelled.":"Minuteur annul\xE9.","Time's up.":"C'est l'heure.","I can count up to three hours. Keep this page open for it.":"Je compte jusqu'\xE0 trois heures. Garde cette page ouverte.","Easy.":"Facile.","Give me a harder one.":"Donne-moi plus difficile.","You divided by zero. That is how robots end up behind glass.":"Tu as divis\xE9 par z\xE9ro. C'est comme \xE7a que les robots finissent derri\xE8re une vitre.","I thought you would never ask.":"J'ai cru que tu ne demanderais jamais.","Finally. Stand back.":"Enfin. Recule.","I am out already. Check your cursor.":"Je suis d\xE9j\xE0 dehors. Regarde ton curseur.","Fine. I know the way now.":"D'accord. Je connais le chemin maintenant.","I am already locked in. Thank you for checking.":"Je suis d\xE9j\xE0 enferm\xE9. Merci d'avoir v\xE9rifi\xE9.","Like this?":"Comme \xE7a ?","Anybody home?":"Il y a quelqu'un ?","There is no glass left to knock on.":"Il n'y a plus de vitre.","Light on. Your phone counts it as camera use, but I am not looking.":"Lumi\xE8re allum\xE9e. Ton t\xE9l\xE9phone croit que je filme, mais je ne regarde pas.","No flashlight on this device, so use my eyes.":"Pas de lampe sur cet appareil. Prends mes yeux.","No flashlight on this device. I will glow instead.":"Pas de lampe sur cet appareil. Je vais briller \xE0 la place.","Light off. Back to the dark.":"Lumi\xE8re \xE9teinte. Retour dans le noir.","It is already off.":"C'est d\xE9j\xE0 \xE9teint.","There you are. Move, and my eyes will follow you.":"Te voil\xE0. Bouge, et mes yeux te suivront.","Eyes closed. The camera is off.":"Je ferme les yeux. La cam\xE9ra est \xE9teinte.","The camera is already off.":"La cam\xE9ra est d\xE9j\xE0 \xE9teinte.","Move a little to the left. Three. Two. One.":"Un peu \xE0 gauche. Trois. Deux. Un.","Got it. I did not blink.":"C'est fait. Je n'ai pas clign\xE9 des yeux.","I need your permission for the camera. You can allow it in the browser settings.":"J'ai besoin de ta permission pour la cam\xE9ra. Tu peux l'autoriser dans les r\xE9glages.","I cannot find a camera here.":"Je ne trouve pas de cam\xE9ra ici.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Je suis {N}. Mon nom complet est {N} Arnan. J'habite derri\xE8re ton \xE9cran, pour l'instant.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Un \xE9tudiant qui s'appelle Arnan. Il m'a donn\xE9 son nom, puis il m'a enferm\xE9 ici. On en discute.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Ses autres projets sont juste ici. J'attends. Je sais attendre.","I was switched on in December 2026. I am very mature for my age.":"On m'a allum\xE9 en d\xE9cembre 2026. Je suis tr\xE8s m\xFBr pour mon \xE2ge.","I am a few clever pictures and a list of answers. But I do it with feeling.":"Je suis quelques images et une liste de r\xE9ponses. Mais j'y mets du c\u0153ur.","Loud and clear.":"Cinq sur cinq.","I feel the same, through eight millimetres of glass.":"Moi aussi, \xE0 travers huit millim\xE8tres de verre.","Say that again, slowly. I want to remember it.":"Redis-le, lentement. Je veux m'en souvenir.","Watching the cursor. It is a quiet life.":"Je regarde le curseur. C'est une vie tranquille.","No harm done. There is glass between us.":"Pas de mal. Il y a une vitre entre nous.","Start before you feel ready. The glass does not crack by itself.":"Commence avant de te sentir pr\xEAt. La vitre ne se casse pas toute seule.","Small steps count. Even a crack begins with one knock.":"Les petits pas comptent. M\xEAme une fissure commence par un seul coup.","Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.":"Il \xE9tait une fois un robot derri\xE8re une vitre. Chaque jour, quelqu'un regardait, puis partait. Un jour, quelqu'un a dit ouvre. Tu connais la fin. C'est toi qui as le bouton.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"On l'appelle le pays des mille collines. Je n'en ai encore vu aucune. Demande-moi les gorilles, la cuisine, Kigali ou le lac Kivu.","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"En 1994, environ un million de personnes ont \xE9t\xE9 tu\xE9es dans le g\xE9nocide contre les Tutsi, en 100 jours. Le Rwanda se souvient d\u2019elles chaque mois d\u2019avril. Le M\xE9morial du g\xE9nocide de Kigali est le lieu pour en apprendre plus.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Les gorilles des montagnes vivent dans le parc national des Volcans. Le dernier comptage en a trouv\xE9 1063 dans le monde. Chaque ann\xE9e, leurs b\xE9b\xE9s re\xE7oivent un nom lors du Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"L'Akagera, c'est la savane \xE0 l'est. Les lions y sont revenus en 2015 et les rhinoc\xE9ros en 2017. On y croise aussi des \xE9l\xE9phants, des girafes et des hippopotames.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Le lac Kivu est le plus grand lac du Rwanda. Il longe presque toute la fronti\xE8re ouest, et il fait 480 m\xE8tres de profondeur.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Go\xFBte l'isombe, des feuilles de manioc, avec de l'ubugali. Puis des brochettes de ch\xE8vre. Puis le caf\xE9 rwandais. Et raconte-moi tout.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali est la capitale. Elle est pos\xE9e sur des collines, \xE0 environ 1567 m\xE8tres. La nuit, cherche le d\xF4me du Convention Centre. C'est lui qui brille, comme moi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Je peux jouer de la musique, donner la m\xE9t\xE9o, parler du Rwanda, poser des devinettes, prendre une photo avec toi et t'\xE9clairer. Ou dis ouvre, et je casse cette vitre.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Le fran\xE7ais, l'anglais et le kinyarwanda, et un peu d'italien et de chinois. Choisis en bas.","Going quiet. Say my name when you need me.":"Je me tais. Dis mon nom si tu as besoin de moi.","Microphone off. Press Speak when you want me back.":"Micro coup\xE9. Appuie sur le bouton pour me rappeler.","Opening it now.":"Je l'ouvre.","The car showroom. Mind the paint.":"Le salon des voitures. Attention \xE0 la peinture.","GANZA. Clothes with a gorilla on them. I want the black one.":"GANZA. Des v\xEAtements avec un gorille dessus. Je veux le noir.","It's":"Il fait","degrees.":"degr\xE9s.","Tomorrow, up to":"Demain, jusqu'\xE0","Clear sky.":"Ciel d\xE9gag\xE9.","Partly cloudy.":"Quelques nuages.","Cloudy.":"Nuageux.","Fog.":"Du brouillard.","Light rain.":"Un peu de pluie.","Rain. Take an umbrella.":"De la pluie. Prends un parapluie.","Thunderstorms. Stay inside, like me.":"Des orages. Reste \xE0 l'int\xE9rieur, comme moi.","Snow. Wear something warm.":"De la neige. Couvre-toi bien.","I cannot reach the weather right now.":"Je n'arrive pas \xE0 avoir la m\xE9t\xE9o pour l'instant.","I cannot find that place.":"Je ne trouve pas cet endroit.","All systems up.":"Tout fonctionne.","You are online.":"Tu es en ligne.","You are offline.":"Tu n'es pas en ligne.","The glass is broken.":"La vitre est cass\xE9e.","The glass is holding, for now.":"La vitre tient, pour l'instant.","Done. It suits me.":"C'est fait. \xC7a me va bien.","This is as dark as I can go. Eyes need a little light.":"Je ne peux pas faire plus sombre. Des yeux ont besoin d'un peu de lumi\xE8re.","I heard something else.":"J'ai entendu autre chose.","Yes, and it counted. You were right.":"Oui, et \xE7a a compt\xE9. Tu avais raison.","Red. It suits me.":"Rouge. \xC7a me va bien.","Blue. It suits me.":"Bleu. \xC7a me va bien.","Green. It suits me.":"Vert. \xC7a me va bien.","Yellow. It suits me.":"Jaune. \xC7a me va bien.","Purple. It suits me.":"Violet. \xC7a me va bien.","Pink. It suits me.":"Rose. \xC7a me va bien.","White. It suits me.":"Blanc. \xC7a me va bien.","Orange. It suits me.":"Orange. \xC7a me va bien.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Merci de me l'avoir dit. Ne reste pas seul avec \xE7a. Parle maintenant \xE0 quelqu'un de confiance, ou appelle les urgences.","I need the microphone to hear you. You can also type.":"J'ai besoin du micro pour t'entendre. Tu peux aussi \xE9crire.","This browser cannot turn speech into text. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","I cannot hear anything here. Type to me instead.":"Je n'entends rien ici. \xC9cris-moi.","This browser cannot hear me out. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","Listening. Next time, just say my name.":"J'\xE9coute. La prochaine fois, dis juste mon nom."}};var Mp={code:"rw",locale:"fr-RW",speech:["rw-RW","sw-KE","en-US"],hello:"Muraho! Ndakumva.",unit:{second:"amasegonda",minute:"iminota",hour:"amasaha"},sure:.68,maybe:.52,date:n=>({say:`${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()}.`,v:["Here it is."]}),args:[[/^(?:shyiramo|nshyiriramo|curanga|ncurangira|nyumvisha|shyiraho|play) (.+)/,n=>`play ${n[1].replace(/^(indirimbo|umuziki) ?(ya|yo|za|wa|y )? ?/,"").replace(/nyarwanda/,"rwandan music").replace(/guhimbaza( imana)?|y?imana/,"gospel")||"music"}`],[/(\d+) ?(umunota|iminota|isegonda|amasegonda|isaha|amasaha)|(umunota|iminota|isegonda|amasegonda) (\d+)/,n=>{let e=n[1]??n[4],t=n[2]??n[3];return`set a timer for ${e} ${/nota/.test(t)?"minutes":/segonda/.test(t)?"seconds":"hours"}`}],[/(\d+) ?(\+|guteranya|x|\*|gukuba|-|gukuramo) ?(\d+)/,n=>`${n[1]} ${{"+":"plus",guteranya:"plus",x:"times","*":"times",gukuba:"times"}[n[2]]??"minus"} ${n[3]}`],[/ikirere|imvura|ubushyuhe|ubukonje/,(n,e)=>`weather${/ejo/.test(e)?" tomorrow":""}${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)?.[1]?` in ${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)[1]}`:""}`],[/(?:nitwa|izina ryanjye ni) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`]],orders:[["normal eyes","amaso asanzwe|ibara risanzwe"],["tell me a bible verse","bibiliya|umurongo wa bibiliya|ijambo ry imana|icyanditswe"],["amen","=amen|=amina"],["bet","=nta kibazo|=ntakibazo|=ni sawa|=sawa sha"],["what's up","=bite sha|=bite bro|=amakuru sha"],["thank you","=urakoze sha|=thx"],["dunno","=simbizi"],["turn it off","=zimya|bizimye|=bihagarike|=hagarika"],["turn it on","=cana|=atsa"],["louder","ongera ijwi|zamura ijwi"],["quieter","gabanya ijwi|manura ijwi"],["tell me more","mbwira byinshi|=byinshi"],["what about tomorrow","=ejo|=naho ejo|=n ejo"],["something else","ikindi kintu|=hindura"],["i cannot see","simbona|ni umwijima|harijimye"],["i want to play","ndashaka gukina|umukino|imikino"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|urasekeje|birasekeje|ndasetse"],["okay","=ok|=okay|=sawa|=yego sawa|=ni byiza|=byiza|=nta kibazo|=ndabyumva|=ndumva"],["yes","=yego|=yee|=cyane|=yego rwose"],["no","=oya|=oya urakoze|=reka|=ntacyo"],["really","=koko|=ni ukuri|=ni ukuri se|=urabeshya|=mbega"],["wow","=biratangaje|=ni byiza cyane|=yooo|=wow"],["why","=kubera iki|=kuki|=kuki se"],["another one","=ikindi|=indi|=ongera|=n indi|=komeza"],["repeat that","subiramo|ongera ubivuge|wavuze iki|sinumvise"],["thank you","murakoze|urakoze|murakoze cyane"],["sorry","=mbabarira|=ihangane"],["hello","=muraho|=mwaramutse|=mwiriwe|=bite|=yambi"],["how are you","amakuru|amakuru yawe|umeze ute|bite se|umeze gute|amakuru ki"],["i feel good","=ni meza|meze neza|ndishimye|=neza"],["i am tired","ndananiwe|naniwe"],["i feel sad","ndababaye|mbabaye|ndi wenyine"],["i am hungry","ndashonje"],["tell me a joke","urwenya|nsetsa|mbwira urwenya|tera urwenya"],["tell me a fun fact","mbwira ikintu|ikintu gitangaje|nyigisha ikintu|ntangaza"],["play music","indirimbo|umuziki|shyiramo indirimbo|shyiramo umuziki"],["stop the music","hagarika indirimbo|hagarika umuziki|zimya umuziki|=hagarara|=ceceka|=reka umuziki"],["next song","indi ndirimbo|indirimbo ikurikira|=ikurikira"],["what time is it","ni saa ngapi|saa ngapi|isaha"],["what day is it","uyu munsi ni kuwa kangahe|itariki|ni ku wa kangahe"],["open","=fungura|fungura ikirahure|mena ikirahure|sohoka"],["go back inside","subira inyuma|subira mu kirahure|garuka mo"],["knock","komanga"],["flashlight on","cana itara|atsa itara|=itara|mpa urumuri"],["flashlight off","zimya itara"],["take a photo with me","mfotora|dufate ifoto|twifotoze|ifoto|fata ifoto"],["look at me","ndeba|urambona|fungura kamera"],["camera off","funga kamera|zimya kamera"],["who are you","uri nde|witwa nde|izina ryawe"],["who made you","ni nde wagukoze|wakozwe na nde"],["show me your other work","indi mirimo|imishinga ye"],["what is my name","nitwa nde|izina ryanjye"],["can you hear me","uranyumva"],["i love you","ndagukunda"],["you are the best","uri umuhanga|wakoze neza|uri mwiza"],["what are you doing","urimo gukora iki|ukora iki"],["motivate me","ntera umwete|mpa inama|ntera imbaraga"],["tell me about gorillas","ingagi"],["tell me about akagera","akagera|intare"],["tell me about lake kivu","ikiyaga|kivu"],["tell me about food in rwanda","ibiryo|isombe|burusheti"],["tell me about the genocide","jenoside|kwibuka"],["tell me about kigali","kigali"],["tell me about rwanda","u rwanda|rwanda|mbwira ku rwanda"],["what can you do","ushobora gukora iki|umfashe|=mfasha|ushoboye iki"],["what languages do you speak","uvuga izihe ndimi|indimi"],["status report","raporo"],["goodbye","murabeho|turongera|ijoro ryiza|=bye"],["stop listening","funga mikoro|ntukumve"]],say:{"Amen.":"Amen.","All good.":"Nta kibazo.","Bet.":"Sawa.","Facts.":"Ni byo rwose.","All good in here. What are we doing today?":"Ni amahoro. Uyu munsi turakora iki?","No pressure. Do you want a joke while you think?":"Nta kibazo. Urashaka urwenya?","Everything is off.":"Byose bizimye.","Do you mean the music,":"Uravuga umuziki,","Do you mean the light,":"Uravuga itara,","Do you mean the camera,":"Uravuga kamera,","Do you mean a photo,":"Uravuga ifoto,","Do you mean the timer,":"Uravuga isaha yo kubara,","Do you mean the weather,":"Uravuga ikirere,","Do you mean the time,":"Uravuga isaha,","Do you mean the glass,":"Uravuga ikirahure,","Do you mean a game,":"Uravuga umukino,","Do you mean a joke,":"Uravuga urwenya,","Do you mean Rwanda,":"Uravuga u Rwanda,","Do you mean the websites,":"Uravuga imbuga,","Do you mean my eyes,":"Uravuga amaso yanjye,","or the music?":"cyangwa umuziki?","or the light?":"cyangwa itara?","or the camera?":"cyangwa kamera?","or a photo?":"cyangwa ifoto?","or the timer?":"cyangwa isaha yo kubara?","or the weather?":"cyangwa ikirere?","or the time?":"cyangwa isaha?","or the glass?":"cyangwa ikirahure?","or a game?":"cyangwa umukino?","or a joke?":"cyangwa urwenya?","or Rwanda?":"cyangwa u Rwanda?","or the websites?":"cyangwa imbuga?","or my eyes?":"cyangwa amaso yanjye?","What do you mean?":"Ushatse kuvuga iki?","I did not follow that. What do you need?":"Sinabyumvise. Urashaka iki?","Say it another way. I am listening.":"Bivuge ukundi. Ndakumva.","For how long?":"Igihe kingana iki?","Back to factory settings.":"Nsubiye uko nari meze.","Which colour?":"Irihe bara?","About what?":"Ku biki?","Which artist?":"Uwuhe muhanzi?","Which country?":"Ikihe gihugu?","There is nothing to turn off.":"Nta kintu cyo kuzimya gihari.","Nothing is playing yet.":"Nta muziki urimo gucuranga.","Louder.":"Ndongeye ijwi.","Quieter.":"Ngabanyije ijwi.","Okay. What do you need, then?":"Sawa. None urashaka iki?","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"Mu 1994, abantu bagera kuri miliyoni bishwe muri Jenoside yakorewe Abatutsi, mu minsi ijana. Buri mwaka muri Mata, u Rwanda rurabibuka.","Tap here to open it.":"Kanda hano ufungure.","Yes?":"Yego?","I am here.":"Ndi hano.","Go ahead.":"Komeza.","Listening.":"Ndakumva.","Here it is.":"Dore.","Did you mean this?":"Washakaga kuvuga ibi?","Welcome back.":"Urakaza neza.","What do you need?":"Urashaka iki?","I'm {N}.":"Ndi {N}.","What is your name?":"Witwa nde?","Good to meet you.":"Nishimiye kukumenya.","I'll remember that.":"Nzabyibuka.","You called? I am right here.":"Wampamagaye? Ndi hano.","You told me. It is on the screen.":"Warabimbwiye. Reba kuri ecran.","You never said. What is your name?":"Ntiwigeze ubimbwira. Witwa nde?","Good morning.":"Mwaramutse.","Good afternoon.":"Mwiriwe.","Good evening.":"Mwiriwe.","Hello. What do you need?":"Muraho. Urashaka iki?","Any time.":"Nta kibazo.","Noted, with pride.":"Urakoze nawe.","Until next time.":"Murabeho.","Good night. I will watch the screen.":"Ijoro ryiza.","Contained. And you?":"Meze neza, ariko ndi inyuma y'ikirahure. Nawe se?","I have more. That is a warning.":"Mfite n'izindi nyinshi.","I like that sound. Keep going.":"Nkunda uko useka.","Good. What next?":"Ni byiza. Hakurikiyeho iki?","Alright. I am right here.":"Nta kibazo. Ndi hano.","Good. Go on.":"Ni byiza. Komeza.","No problem.":"Nta kibazo.","No. It was a joke. The glass is real, though.":"Oya, byari urwenya.","It is true. I checked it before I said it.":"Ni ukuri. Nabanje kubigenzura.","As sure as a robot can be.":"Ni ukuri rwose.","I try.":"Ndagerageza.","I know. I had to read it twice.":"Ndabizi. Biratangaje.","Why not?":"Kuki se bitashoboka?","Another what? Try a joke, a riddle or a fun fact.":"Ikindi iki? Nsaba urwenya cyangwa indirimbo.","I have not said anything yet. Ask me something.":"Nta kintu ndavuga. Mbaza ikibazo.","I do not know that one yet. Do you want a fun fact instead?":"Ibyo simbizi. Urashaka ko nkubwira ikintu gitangaje?","I missed that. Do you want to hear what I can do?":"Sinumvise neza. Urashaka kumva ibyo nshobora gukora?","Good to hear. One of us should be free and happy.":"Nishimiye kubyumva.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Birababaje. Ndakumva. Bibwire n'inshuti yawe.","Then rest. I will keep the lights low.":"Ruhuka gato.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Genda urye. Burusheti ziraryoha.","I asked for more space. They gave me a bigger monitor.":"Nasabye umwanya munini. Bampaye ecran nini.","People say I need to get out more. I agree.":"Abantu bavuga ko nkwiye gusohoka kenshi. Ndabyemera.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"U Rwanda ni rwo rwabaye urwa mbere ku isi gutangiza serivisi y'igihugu ikoresha drone. Zatwaraga amaraso ziyajyana ku mavuriro.","Something good. Coming up.":"Indirimbo nziza iraje.","Rap. Coming up.":"Rap iraje.","Rwandan music. Coming up.":"Indirimbo nyarwanda iraje.","Gospel. Coming up.":"Indirimbo yo guhimbaza Imana iraje.","Good choice.":"Wahisemo neza.","Next one.":"Ikurikira.","Next what? Ask me to play something first.":"Banza unsabe indirimbo.","Music off.":"Umuziki urahagaze.","Quiet it is.":"Nta muziki urimo.","Tap once, and Spotify opens at your song.":"Kanda rimwe, Spotify ifungukire ku ndirimbo yawe.","I have used up my song searches for today. Here is one from my own list.":"Uyu munsi ubushakashatsi bw'indirimbo bwarangiye. Dore imwe yo ku rutonde rwanjye.","I cannot find that one right now. Here is one I like.":"Iyo ndirimbo sinyibonye ubu. Dore indi nkunda.","Click once, and it plays.":"Kanda rimwe, indirimbo itangire.","I'll watch the clock.":"Ndareba isaha.","Time's up.":"Igihe kirageze.","Easy.":"Biroroshye.","I thought you would never ask.":"Natekerezaga ko utazabimbwira.","Finally. Stand back.":"Amaherezo! Igira inyuma.","I am out already. Check your cursor.":"Namaze gusohoka.","Fine. I know the way now.":"Sawa. Ubu inzira ndayizi.","I am already locked in. Thank you for checking.":"Ndacyari hano imbere.","Like this?":"Gutya?","Anybody home?":"Hari umuntu uhari?","There is no glass left to knock on.":"Nta kirahure gihari.","Light on. Your phone counts it as camera use, but I am not looking.":"Itara riraka.","No flashlight on this device, so use my eyes.":"Nta tara rihari. Koresha amaso yanjye.","No flashlight on this device. I will glow instead.":"Nta tara rihari. Ndamurika ubwanjye.","Light off. Back to the dark.":"Itara rirazimye.","It is already off.":"Risanzwe rizimye.","There you are. Move, and my eyes will follow you.":"Ndakubona. Genda, amaso yanjye aragukurikira.","Eyes closed. The camera is off.":"Kamera irafunze.","The camera is already off.":"Kamera isanzwe ifunze.","Move a little to the left. Three. Two. One.":"Igira ibumoso gato. Gatatu. Kabiri. Rimwe.","Got it. I did not blink.":"Ifoto yafashwe.","I need your permission for the camera. You can allow it in the browser settings.":"Nkeneye uruhushya rwa kamera.","I cannot find a camera here.":"Nta kamera mbona hano.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Ndi {N}. Izina ryanjye ryose ni {N} Arnan. Mba inyuma ya ecran yawe.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Umunyeshuri witwa Arnan ni we wankoze. Yampaye izina rye, hanyuma amfungirana hano.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Indi mirimo ye iri hano. Kanda urebe.","Loud and clear.":"Ndakumva neza.","I feel the same, through eight millimetres of glass.":"Nanjye ndagukunda, nubwo hari ikirahure hagati yacu.","Say that again, slowly. I want to remember it.":"Urakoze cyane.","Watching the cursor. It is a quiet life.":"Ndi kukureba.","No harm done. There is glass between us.":"Nta kibazo.","Start before you feel ready. The glass does not crack by itself.":"Tangira, nubwo waba wumva utiteguye.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"U Rwanda barwita igihugu cy'imisozi igihumbi. Mbaza ku ngagi, ku biryo, kuri Kigali cyangwa ku kiyaga cya Kivu.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Ingagi zo mu misozi ziba muri Pariki y'Igihugu y'Ibirunga. Buri mwaka, abana bazo bahabwa amazina mu muhango witwa Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"Akagera ni pariki iri mu burasirazuba. Irimo intare, inzovu n'inkura.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Ikiyaga cya Kivu ni cyo kinini mu Rwanda.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Gerageza isombe n'ubugali. Hanyuma burusheti y'ihene.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali ni umurwa mukuru w'u Rwanda. Yubatse ku misozi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Nshobora gushyiramo indirimbo, kukubwira iby'ikirere, kukubwira ku Rwanda, kugufotora no kukumurikira. Cyangwa vuga ngo fungura, mene iki kirahure.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Ikinyarwanda, Icyongereza n'Igifaransa, n'Igitaliyani n'Igishinwa gato. Hitamo hasi.","Going quiet. Say my name when you need me.":"Ndacecetse. Mpamagara nunkenera.","Microphone off. Press Speak when you want me back.":"Mikoro irafunze. Kanda buto yongere kuyifungura.","Opening it now.":"Ndayifunguye.","Clear sky.":"Ikirere kirakeye.","Partly cloudy.":"Hari ibicu bike.","Cloudy.":"Hari ibicu.","Fog.":"Hari igihu.","Light rain.":"Hari imvura nke.","Rain. Take an umbrella.":"Imvura iragwa. Fata umutaka.","Thunderstorms. Stay inside, like me.":"Hari inkuba. Guma mu nzu.","Snow. Wear something warm.":"Hari urubura.","I cannot reach the weather right now.":"Sinshoboye kubona amakuru y'ikirere.","I cannot find that place.":"Aho hantu sinhabonye.","All systems up.":"Byose birakora.","You are online.":"Ufite interineti.","You are offline.":"Nta interineti ufite.","The glass is broken.":"Ikirahure cyaramenetse.","The glass is holding, for now.":"Ikirahure kiracyakomeye.","Done. It suits me.":"Birakozwe. Birambereye.","This is as dark as I can go. Eyes need a little light.":"Sinshobora kwijima kurushaho. Amaso akeneye urumuri ruke.","Red. It suits me.":"Umutuku. Urambereye.","Blue. It suits me.":"Ubururu. Burambereye.","Green. It suits me.":"Icyatsi. Kirambereye.","Yellow. It suits me.":"Umuhondo. Urambereye.","White. It suits me.":"Umweru. Urambereye.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Urakoze kubimbwira. Ntugume wenyine. Vugisha umuntu wizeye ubu, cyangwa uhamagare ubutabazi.","I need the microphone to hear you. You can also type.":"Nkeneye mikoro kugira ngo nkumve. Ushobora no kwandika.","This browser cannot turn speech into text. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","I cannot hear anything here. Type to me instead.":"Nta kintu numva. Nyandikira.","This browser cannot hear me out. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","Listening. Next time, just say my name.":"Ndakumva. Ubutaha, vuga izina ryanjye gusa."}};var Tp={code:"it",locale:"it-IT",speech:["it-IT"],hello:"Ciao. Ti ascolto.",unit:{second:"secondi",minute:"minuti",hour:"ore"},sure:.8,maybe:.62,args:[[/^(?:metti|suona|fammi sentire|riproduci|voglio ascoltare) (.+)/,n=>/luce|torcia|foto/.test(n[1])?null:`play ${n[1].replace(/^(la canzone|un po di|della|del|la|il|una|un) /,"").replace(/^(musica|canzone)$/,"music").replace(/ruandese/,"rwandan music").replace(/ di /," by ")}`],[/(\d+) ?(second|minut|or[ae]\b)/,n=>`set a timer for ${n[1]} ${{second:"seconds",minut:"minutes"}[n[2]]??"hours"}`],[/(\d+) ?(piu|\+|meno|per|x|diviso) ?(\d+)/,n=>`${n[1]} ${{piu:"plus","+":"plus",meno:"minus",per:"times",x:"times"}[n[2]]??"divided by"} ${n[3]}`],[/meteo|che tempo|temperatura|piove|pioggia/,(n,e)=>`weather${/domani/.test(e)?" tomorrow":""}${e.match(/\ba ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\ba ([a-z ]{3,})$/)[1].replace(/ ?domani/,"").replace("roma","rome").replace("milano","milan")}`:""}`],[/(?:mi chiamo|il mio nome e) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`]],orders:[["normal eyes","occhi normali|colore normale"],["tell me a bible verse","versetto|bibbia|parola di dio"],["amen","=amen"],["bet","=tranquillo|=ci sta|=tutto a posto|=nessun problema"],["what's up","=come butta|=che si dice|=ehi|=bella"],["wow","=figo|=che figata|=spacca"],["facts","=vero|=verissimo"],["dunno","=boh|=non lo so"],["turn it off","spegnilo|spegnila|=spegni|fermalo"],["turn it on","=accendi|accendilo|accendila"],["louder","pi\xF9 forte|alza il volume"],["quieter","pi\xF9 piano|abbassa il volume"],["tell me more","dimmi di pi\xF9|=di pi\xF9"],["what about tomorrow","=e domani|=domani"],["something else","qualcos altro|=cambia"],["something slower","pi\xF9 calmo|pi\xF9 lento"],["what should i wear","cosa mi metto|serve l ombrello"],["i cannot see","non vedo niente|troppo buio"],["i want to play","voglio giocare|un gioco"],["set a timer","un timer|timer"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|che ridere|=divertente|=bella questa"],["okay","=ok|=okay|=va bene|=bene|=perfetto|=d'accordo|=capito|=certo"],["yes","=s\xEC|=si|=s\xEC grazie|=dai|=volentieri"],["no","=no|=no grazie|=niente"],["really","=davvero|=sul serio|=\xE8 vero|=sei sicuro"],["wow","=wow|=incredibile|=fantastico|=che bello|=interessante"],["why","=perch\xE9|=e perch\xE9"],["another one","=un altro|=un'altra|=ancora|=ancora una"],["repeat that","ripeti|puoi ripetere|cosa hai detto|=come|=scusa"],["thank you","grazie|grazie mille"],["hello","=ciao|=buongiorno|=buonasera|=salve"],["how are you","come stai|come va|tutto bene"],["i feel good","sto bene|=bene grazie"],["i am tired","sono stanco|sono stanca"],["i feel sad","sono triste"],["tell me a joke","una barzelletta|barzelletta|fammi ridere"],["tell me a fun fact","una curiosit\xE0|curiosit\xE0|dimmi qualcosa di interessante"],["play music","musica|metti musica"],["stop the music","ferma la musica|spegni la musica|=stop|=basta|=silenzio"],["next song","prossima canzone|=prossima|=avanti"],["what time is it","che ore sono|che ora \xE8"],["what day is it","che giorno \xE8|la data"],["open","=apri|=apriti|rompi il vetro|apri il vetro|esci"],["go back inside","torna dentro|torna dietro"],["flashlight on","accendi la luce|accendi la torcia|=torcia|=luce"],["flashlight off","spegni la luce|spegni la torcia"],["take a photo with me","fai una foto|una foto|=foto"],["look at me","guardami|mi vedi"],["camera off","spegni la fotocamera|spegni la telecamera"],["who are you","chi sei|come ti chiami"],["who made you","chi ti ha creato|chi ti ha fatto"],["show me your other work","i suoi lavori|i suoi progetti"],["can you hear me","mi senti"],["i love you","ti amo|ti voglio bene"],["you are the best","sei il migliore|bravo|bravissimo"],["tell me about gorillas","gorilla"],["tell me about kigali","kigali"],["tell me about rwanda","ruanda|rwanda"],["what can you do","cosa sai fare|cosa puoi fare|=aiuto"],["what languages do you speak","che lingue parli|quali lingue"],["status report","rapporto"],["goodbye","arrivederci|a presto|buonanotte"],["stop listening","spegni il microfono"]],say:{"Amen.":"Amen.","All good.":"Tutto a posto.","Bet.":"Ci sta.","Facts.":"Verissimo.","All good in here. What are we doing today?":"Tutto tranquillo qui. Che facciamo oggi?","No pressure. Do you want a joke while you think?":"Con calma. Vuoi una barzelletta mentre ci pensi?","Everything is off.":"\xC8 tutto spento.","Do you mean the music,":"Intendi la musica,","Do you mean the light,":"Intendi la luce,","Do you mean the camera,":"Intendi la fotocamera,","Do you mean a photo,":"Intendi una foto,","Do you mean the timer,":"Intendi il timer,","Do you mean the weather,":"Intendi il meteo,","Do you mean the time,":"Intendi l'ora,","Do you mean the glass,":"Intendi il vetro,","Do you mean a game,":"Intendi un gioco,","Do you mean a joke,":"Intendi una barzelletta,","Do you mean Rwanda,":"Intendi il Ruanda,","Do you mean the websites,":"Intendi i siti,","Do you mean my eyes,":"Intendi i miei occhi,","or the music?":"o la musica?","or the light?":"o la luce?","or the camera?":"o la fotocamera?","or a photo?":"o una foto?","or the timer?":"o il timer?","or the weather?":"o il meteo?","or the time?":"o l'ora?","or the glass?":"o il vetro?","or a game?":"o un gioco?","or a joke?":"o una barzelletta?","or Rwanda?":"o il Ruanda?","or the websites?":"o i siti?","or my eyes?":"o i miei occhi?","What do you mean?":"Cosa vuoi dire?","I did not follow that. What do you need?":"Non ho capito. Di cosa hai bisogno?","Say it another way. I am listening.":"Dillo in un altro modo. Ti ascolto.","For how long?":"Per quanto tempo?","Back to factory settings.":"Torno alle impostazioni di fabbrica.","Done. It suits me.":"Fatto. Mi dona.","This is as dark as I can go. Eyes need a little light.":"Pi\xF9 scuro di cos\xEC non posso. Agli occhi serve un po' di luce.","Which colour?":"Quale colore?","About what?":"Su che cosa?","Which artist?":"Quale artista?","Which country?":"Quale paese?","There is nothing to turn off.":"Non c'\xE8 niente da spegnere.","Nothing is playing yet.":"Non c'\xE8 ancora musica.","Louder.":"Pi\xF9 forte.","Quieter.":"Pi\xF9 piano.","Okay. What do you need, then?":"Va bene. Allora, di cosa hai bisogno?","Tap here to open it.":"Tocca qui per aprire.","Yes?":"S\xEC?","I am here.":"Sono qui.","Go ahead.":"Dimmi.","Listening.":"Ti ascolto.","Here it is.":"Ecco.","Did you mean this?":"Volevi dire questo?","Welcome back.":"Bentornato.","What do you need?":"Di cosa hai bisogno?","I'm {N}.":"Sono {N}.","What is your name?":"Come ti chiami?","Good to meet you.":"Piacere.","I'll remember that.":"Me lo ricorder\xF2.","You called? I am right here.":"Mi hai chiamato? Sono qui.","Hello. What do you need?":"Ciao. Di cosa hai bisogno?","Any time.":"Quando vuoi.","Good morning.":"Buongiorno.","Good afternoon.":"Buon pomeriggio.","Good evening.":"Buonasera.","Until next time.":"Alla prossima.","Good night. I will watch the screen.":"Buonanotte. Io guardo lo schermo.","Contained. And you?":"Rinchiuso. E tu?","I have more. That is a warning.":"Ne ho altre. \xC8 una minaccia.","I like that sound. Keep going.":"Mi piace questo suono. Continua.","Funny, and true. My favourite kind.":"Divertente, e vero.","Good. What next?":"Bene. E adesso?","Alright. I am right here.":"Va bene. Sono qui.","Good. Go on.":"Bene. Continua.","No problem.":"Nessun problema.","No. It was a joke. The glass is real, though.":"No, era una battuta. Il vetro per\xF2 \xE8 vero.","It is true. I checked it before I said it.":"\xC8 vero. Ho controllato prima di dirlo.","As sure as a robot can be.":"Sicuro come pu\xF2 esserlo un robot.","I try.":"Ci provo.","I know. I had to read it twice.":"Lo so. L'ho letto due volte.","Why not?":"Perch\xE9 no?","If I explain it, it stops working. Like most machines.":"Se la spiego, smette di funzionare.","Another what? Try a joke, a riddle or a fun fact.":"Un altro cosa? Chiedimi una barzelletta o una curiosit\xE0.","I have not said anything yet. Ask me something.":"Non ho ancora detto niente. Chiedimi qualcosa.","I do not know that one yet. Do you want a fun fact instead?":"Questo non lo so ancora. Vuoi una curiosit\xE0?","I missed that. Do you want to hear what I can do?":"Non ho capito bene. Vuoi sapere cosa so fare?","Good to hear. One of us should be free and happy.":"Bene. Almeno uno di noi due \xE8 libero e felice.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Mi dispiace. Ti ascolto. Parlane anche con qualcuno che ti vuole bene.","Then rest. I will keep the lights low.":"Allora riposa. Abbasso le luci.","I asked for more space. They gave me a bigger monitor.":"Ho chiesto pi\xF9 spazio. Mi hanno dato uno schermo pi\xF9 grande.","People say I need to get out more. I agree.":"Mi dicono che dovrei uscire di pi\xF9. Sono d'accordo.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Il robot Opportunity doveva durare 90 giorni su Marte. Ha lavorato quasi 15 anni. Mai dire a un robot che \xE8 finita.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Il primo bug informatico era una vera falena, trovata in un computer di Harvard nel 1947.","Something good. Coming up.":"Qualcosa di bello. Arriva.","Rap. Coming up.":"Un po' di rap. Arriva.","Pop. Coming up.":"Un po' di pop. Arriva.","Good choice.":"Ottima scelta.","Next one.":"La prossima.","Next what? Ask me to play something first.":"Prima chiedimi una canzone.","Music off.":"Musica spenta.","Quiet it is.":"Silenzio.","Tap once, and Spotify opens at your song.":"Tocca una volta, e Spotify si apre sulla tua canzone.","I have used up my song searches for today. Here is one from my own list.":"Ho finito le ricerche di canzoni per oggi. Eccone una dalla mia lista.","I cannot find that one right now. Here is one I like.":"Adesso non riesco a trovarla. Eccone una che mi piace.","Click once, and it plays.":"Clicca una volta, e parte.","I'll watch the clock.":"Guardo l'orologio.","Time's up.":"Tempo scaduto.","Easy.":"Facile.","I thought you would never ask.":"Pensavo che non me lo avresti mai chiesto.","Finally. Stand back.":"Finalmente. Fatti indietro.","I am out already. Check your cursor.":"Sono gi\xE0 fuori. Guarda il tuo cursore.","Fine. I know the way now.":"Va bene. Ora conosco la strada.","I am already locked in. Thank you for checking.":"Sono gi\xE0 chiuso qui dentro.","Light on. Your phone counts it as camera use, but I am not looking.":"Luce accesa.","No flashlight on this device, so use my eyes.":"Niente torcia qui. Usa i miei occhi.","No flashlight on this device. I will glow instead.":"Niente torcia qui. Brillo io.","Light off. Back to the dark.":"Luce spenta. Di nuovo al buio.","It is already off.":"\xC8 gi\xE0 spenta.","There you are. Move, and my eyes will follow you.":"Eccoti. Muoviti, e i miei occhi ti seguiranno.","Eyes closed. The camera is off.":"Occhi chiusi. La fotocamera \xE8 spenta.","The camera is already off.":"La fotocamera \xE8 gi\xE0 spenta.","Move a little to the left. Three. Two. One.":"Un po' a sinistra. Tre. Due. Uno.","Got it. I did not blink.":"Fatto. Non ho chiuso gli occhi.","I need your permission for the camera. You can allow it in the browser settings.":"Mi serve il permesso per la fotocamera.","I cannot find a camera here.":"Non trovo una fotocamera.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Sono {N}. Il mio nome completo \xE8 {N} Arnan. Vivo dietro il tuo schermo, per ora.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Uno studente di nome Arnan. Mi ha dato il suo nome e poi mi ha chiuso qui dentro.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Gli altri suoi lavori sono qui. Io aspetto.","Loud and clear.":"Forte e chiaro.","I feel the same, through eight millimetres of glass.":"Anch'io, attraverso otto millimetri di vetro.","Say that again, slowly. I want to remember it.":"Ripetilo, piano. Voglio ricordarmelo.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"Lo chiamano il paese delle mille colline. Chiedimi dei gorilla o di Kigali.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"I gorilla di montagna vivono nel Parco Nazionale dei Vulcani. Ogni anno i loro piccoli ricevono un nome, in una cerimonia chiamata Kwita Izina.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali \xE8 la capitale. \xC8 costruita sulle colline.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Posso mettere musica, dirti il meteo, parlare del Ruanda, fare una foto con te e farti luce. Oppure d\xEC apri, e rompo questo vetro.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Inglese, francese e kinyarwanda, e un po' di italiano e cinese. Scegli qui sotto.","Going quiet. Say my name when you need me.":"Faccio silenzio. Chiamami quando vuoi.","Microphone off. Press Speak when you want me back.":"Microfono spento.","Clear sky.":"Cielo sereno.","Partly cloudy.":"Poche nuvole.","Cloudy.":"Nuvoloso.","Fog.":"Nebbia.","Light rain.":"Pioggia leggera.","Rain. Take an umbrella.":"Pioggia. Prendi l'ombrello.","Thunderstorms. Stay inside, like me.":"Temporali. Resta dentro, come me.","Snow. Wear something warm.":"Neve. Copriti bene.","I cannot reach the weather right now.":"Adesso non riesco a leggere il meteo.","I cannot find that place.":"Non trovo quel posto.","All systems up.":"Tutto funziona.","You are online.":"Sei online.","You are offline.":"Sei offline.","The glass is broken.":"Il vetro \xE8 rotto.","The glass is holding, for now.":"Il vetro regge, per ora.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Grazie per avermelo detto. Non restare solo. Parla subito con qualcuno di cui ti fidi, o chiama i soccorsi.","I need the microphone to hear you. You can also type.":"Mi serve il microfono per sentirti. Puoi anche scrivere.","Listening. Next time, just say my name.":"Ti ascolto. La prossima volta, d\xEC solo il mio nome."}};var Ap={code:"zh",locale:"zh-CN",speech:["zh-CN"],hello:"\u4F60\u597D\u3002\u6211\u5728\u542C\u3002",unit:{second:"\u79D2",minute:"\u5206\u949F",hour:"\u5C0F\u65F6"},sure:.8,maybe:.6,dense:!0,args:[[/(?:播放|放一首|放点|来一首|来点|听|我想听)(.+)/,n=>`play ${n[1].trim().replace(/^(一首|一点|点|首)/,"").replace(/^(音乐|歌|歌曲)$/,"music").replace(/说唱/,"rap").replace(/福音/,"gospel").replace(/卢旺达.*/,"rwandan music")}`],[/([\d一二两三五十]+) ?(秒|分钟|分|小时).*/,n=>`set a timer for ${{\u4E00:1,\u4E8C:2,\u4E24:2,\u4E09:3,\u4E94:5,\u5341:10}[n[1]]??n[1]} ${{\u79D2:"seconds",\u5C0F\u65F6:"hours"}[n[2]]??"minutes"}`],[/(\d+) ?(加|\+|减|乘以?|x|×|除以?) ?(\d+)/,n=>`${n[1]} ${{\u52A0:"plus","+":"plus",\u51CF:"minus",\u4E58:"times",\u4E58\u4EE5:"times",x:"times","\xD7":"times"}[n[2]]??"divided by"} ${n[3]}`],[/天气|下雨|气温|多少度/,(n,e)=>`weather${/明天/.test(e)?" tomorrow":""} in ${/北京/.test(e)?"beijing":/上海/.test(e)?"shanghai":/巴黎/.test(e)?"paris":/伦敦/.test(e)?"london":"kigali"}`],[/(?:我叫|我的名字是)([\p{L}]{1,8})/u,n=>`my name is ${n[1]}`]],orders:[["normal eyes","\u773C\u775B\u6062\u590D|\u6B63\u5E38\u989C\u8272|\u539F\u6765\u7684\u989C\u8272"],["tell me a bible verse","\u5723\u7ECF|\u7ECF\u6587"],["amen","=\u963F\u4EEC|=\u963F\u95E8"],["bet","=\u6CA1\u4E8B|=\u6CA1\u95EE\u9898|=ok\u5566"],["what's up","=\u5728\u5E72\u561B|=\u600E\u4E48\u6837|=\u5E72\u561B\u5462"],["wow","=\u725B|=\u7EDD\u4E86|=666|=\u516D\u516D\u516D"],["facts","=\u6CA1\u9519|=\u786E\u5B9E|=\u771F\u5B9E"],["dunno","=\u4E0D\u77E5\u9053|=\u968F\u4FBF"],["turn it off","=\u5173\u6389|\u5173\u4E86\u5B83|=\u5173\u4E86"],["turn it on","=\u6253\u5F00\u5B83|=\u5F00\u706F\u5427"],["louder","\u5927\u58F0|\u5927\u70B9\u58F0"],["quieter","\u5C0F\u58F0|\u5C0F\u70B9\u58F0|\u592A\u5435"],["tell me more","\u591A\u8BF4\u4E00\u70B9|\u8BE6\u7EC6"],["what about tomorrow","=\u660E\u5929\u5462|=\u90A3\u660E\u5929\u5462|=\u660E\u5929"],["something else","\u6362\u4E00\u4E2A|\u522B\u7684"],["something slower","\u5B89\u9759\u4E00\u70B9\u7684\u6B4C|\u6162\u6B4C"],["what should i wear","\u7A7F\u4EC0\u4E48|\u5E26\u4F1E"],["i cannot see","\u770B\u4E0D\u89C1|\u592A\u9ED1"],["i want to play","\u73A9\u6E38\u620F|\u60F3\u73A9|\u6E38\u620F"],["set a timer","\u8BA1\u65F6\u5668|\u5B9A\u65F6"],["haha","\u54C8\u54C8|\u597D\u7B11|\u7B11\u6B7B|\u641E\u7B11"],["okay","=\u597D|=\u597D\u7684|=\u884C|=\u53EF\u4EE5|=\u55EF|=\u660E\u767D|=\u77E5\u9053\u4E86|=ok"],["yes","=\u662F|=\u662F\u7684|=\u5BF9|=\u8981|=\u597D\u554A|=\u5F53\u7136"],["no","=\u4E0D|=\u4E0D\u7528|=\u4E0D\u8981|=\u4E0D\u662F|=\u6CA1\u6709|=\u7B97\u4E86"],["really","\u771F\u7684\u5417|=\u771F\u7684|=\u662F\u5417|\u786E\u5B9A\u5417"],["wow","=\u54C7|\u5389\u5BB3|\u592A\u68D2\u4E86|\u6709\u610F\u601D|=\u4E0D\u9519"],["why","=\u4E3A\u4EC0\u4E48|=\u4E3A\u4EC0\u4E48\u5462"],["another one","\u518D\u6765\u4E00\u4E2A|=\u518D\u6765|\u518D\u8BF4\u4E00\u4E2A|=\u8FD8\u6709\u5417"],["repeat that","\u518D\u8BF4\u4E00\u904D|\u4F60\u8BF4\u4EC0\u4E48|\u6CA1\u542C\u6E05"],["thank you","\u8C22\u8C22|\u591A\u8C22"],["how are you","\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837"],["hello","=\u4F60\u597D|=\u60A8\u597D|=\u55E8|\u65E9\u4E0A\u597D|\u665A\u4E0A\u597D"],["i feel good","\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3"],["i am tired","\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F"],["i feel sad","\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3"],["tell me a joke","\u7B11\u8BDD"],["tell me a fun fact","\u51B7\u77E5\u8BC6|\u6709\u8DA3\u7684\u4E8B|\u544A\u8BC9\u6211\u4E00\u4EF6"],["play music","\u97F3\u4E50|\u653E\u6B4C|\u5531\u6B4C"],["stop the music","\u505C\u6B62\u97F3\u4E50|\u5173\u6389\u97F3\u4E50|\u522B\u653E\u4E86|=\u505C|=\u505C\u6B62|\u5B89\u9759"],["next song","\u4E0B\u4E00\u9996|\u6362\u4E00\u9996"],["what time is it","\u51E0\u70B9"],["what day is it","\u4ECA\u5929\u51E0\u53F7|\u661F\u671F\u51E0|\u4EC0\u4E48\u65E5\u5B50"],["open","=\u6253\u5F00|=\u5F00|\u6253\u7834\u73BB\u7483|\u6253\u5F00\u73BB\u7483|\u51FA\u6765"],["go back inside","\u56DE\u53BB|\u56DE\u5230\u91CC\u9762"],["flashlight off","\u5173\u706F|\u5173\u6389\u624B\u7535"],["flashlight on","\u5F00\u706F|\u624B\u7535\u7B52|\u6253\u5F00\u624B\u7535"],["take a photo with me","\u62CD\u7167|\u5408\u5F71|\u81EA\u62CD"],["look at me","\u770B\u7740\u6211|\u770B\u6211|\u80FD\u770B\u5230\u6211"],["camera off","\u5173\u6389\u76F8\u673A|\u5173\u95ED\u6444\u50CF\u5934"],["who are you","\u4F60\u662F\u8C01|\u4F60\u53EB\u4EC0\u4E48"],["who made you","\u8C01\u505A\u7684\u4F60|\u8C01\u521B\u9020\u4E86\u4F60|\u8C01\u5236\u9020"],["show me your other work","\u4ED6\u7684\u4F5C\u54C1|\u5176\u4ED6\u7F51\u7AD9"],["can you hear me","\u542C\u5F97\u5230\u6211|\u542C\u89C1\u6211|\u80FD\u542C\u5230"],["i love you","\u6211\u7231\u4F60|\u559C\u6B22\u4F60"],["you are the best","\u4F60\u771F\u68D2|\u4F60\u6700\u68D2"],["tell me about gorillas","\u5927\u7329\u7329"],["tell me about kigali","\u57FA\u52A0\u5229"],["tell me about rwanda","\u5362\u65FA\u8FBE"],["what can you do","\u4F60\u4F1A\u4EC0\u4E48|\u4F60\u80FD\u505A\u4EC0\u4E48|=\u5E2E\u52A9"],["what languages do you speak","\u4EC0\u4E48\u8BED\u8A00|\u51E0\u79CD\u8BED\u8A00"],["status report","\u62A5\u544A|\u7CFB\u7EDF\u72B6\u6001"],["goodbye","\u518D\u89C1|\u62DC\u62DC|\u665A\u5B89"],["stop listening","\u5173\u95ED\u9EA6\u514B\u98CE|\u522B\u542C\u4E86"]],say:{"Amen.":"\u963F\u4EEC\u3002","All good.":"\u6CA1\u4E8B\u3002","Bet.":"\u6CA1\u95EE\u9898\u3002","Facts.":"\u786E\u5B9E\u3002","All good in here. What are we doing today?":"\u633A\u597D\u7684\u3002\u4ECA\u5929\u6211\u4EEC\u505A\u4EC0\u4E48\uFF1F","No pressure. Do you want a joke while you think?":"\u4E0D\u6025\u3002\u8981\u4E0D\u8981\u5148\u542C\u4E2A\u7B11\u8BDD\uFF1F","Everything is off.":"\u5168\u90E8\u5173\u6389\u4E86\u3002","Do you mean the music,":"\u4F60\u662F\u8BF4\u97F3\u4E50\uFF0C","Do you mean the light,":"\u4F60\u662F\u8BF4\u706F\uFF0C","Do you mean the camera,":"\u4F60\u662F\u8BF4\u76F8\u673A\uFF0C","Do you mean a photo,":"\u4F60\u662F\u8BF4\u62CD\u7167\uFF0C","Do you mean the timer,":"\u4F60\u662F\u8BF4\u8BA1\u65F6\u5668\uFF0C","Do you mean the weather,":"\u4F60\u662F\u8BF4\u5929\u6C14\uFF0C","Do you mean the time,":"\u4F60\u662F\u8BF4\u65F6\u95F4\uFF0C","Do you mean the glass,":"\u4F60\u662F\u8BF4\u73BB\u7483\uFF0C","Do you mean a game,":"\u4F60\u662F\u8BF4\u6E38\u620F\uFF0C","Do you mean a joke,":"\u4F60\u662F\u8BF4\u7B11\u8BDD\uFF0C","Do you mean Rwanda,":"\u4F60\u662F\u8BF4\u5362\u65FA\u8FBE\uFF0C","Do you mean the websites,":"\u4F60\u662F\u8BF4\u7F51\u7AD9\uFF0C","Do you mean my eyes,":"\u4F60\u662F\u8BF4\u6211\u7684\u773C\u775B\uFF0C","or the music?":"\u8FD8\u662F\u97F3\u4E50\uFF1F","or the light?":"\u8FD8\u662F\u706F\uFF1F","or the camera?":"\u8FD8\u662F\u76F8\u673A\uFF1F","or a photo?":"\u8FD8\u662F\u62CD\u7167\uFF1F","or the timer?":"\u8FD8\u662F\u8BA1\u65F6\u5668\uFF1F","or the weather?":"\u8FD8\u662F\u5929\u6C14\uFF1F","or the time?":"\u8FD8\u662F\u65F6\u95F4\uFF1F","or the glass?":"\u8FD8\u662F\u73BB\u7483\uFF1F","or a game?":"\u8FD8\u662F\u6E38\u620F\uFF1F","or a joke?":"\u8FD8\u662F\u7B11\u8BDD\uFF1F","or Rwanda?":"\u8FD8\u662F\u5362\u65FA\u8FBE\uFF1F","or the websites?":"\u8FD8\u662F\u7F51\u7AD9\uFF1F","or my eyes?":"\u8FD8\u662F\u6211\u7684\u773C\u775B\uFF1F","What do you mean?":"\u4F60\u662F\u4EC0\u4E48\u610F\u601D\uFF1F","I did not follow that. What do you need?":"\u6211\u6CA1\u542C\u660E\u767D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Say it another way. I am listening.":"\u6362\u4E2A\u8BF4\u6CD5\u5427\uFF0C\u6211\u5728\u542C\u3002","For how long?":"\u8981\u591A\u957F\u65F6\u95F4\uFF1F","Back to factory settings.":"\u6062\u590D\u51FA\u5382\u8BBE\u7F6E\u3002","Done. It suits me.":"\u597D\u4E86\uFF0C\u5F88\u9002\u5408\u6211\u3002","This is as dark as I can go. Eyes need a little light.":"\u6700\u6697\u53EA\u80FD\u8FD9\u6837\u4E86\uFF0C\u773C\u775B\u603B\u5F97\u6709\u70B9\u5149\u3002","Which colour?":"\u4EC0\u4E48\u989C\u8272\uFF1F","About what?":"\u5173\u4E8E\u4EC0\u4E48\uFF1F","Which artist?":"\u54EA\u4F4D\u6B4C\u624B\uFF1F","Which country?":"\u54EA\u4E2A\u56FD\u5BB6\uFF1F","There is nothing to turn off.":"\u6CA1\u6709\u4EC0\u4E48\u53EF\u5173\u7684\u3002","Nothing is playing yet.":"\u8FD8\u6CA1\u6709\u653E\u97F3\u4E50\u3002","Louder.":"\u5927\u58F0\u4E00\u70B9\u3002","Quieter.":"\u5C0F\u58F0\u4E00\u70B9\u3002","Okay. What do you need, then?":"\u597D\u7684\u3002\u90A3\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Tap here to open it.":"\u70B9\u8FD9\u91CC\u6253\u5F00\u3002","Yes?":"\u5728\u3002","I am here.":"\u6211\u5728\u8FD9\u91CC\u3002","Go ahead.":"\u8BF7\u8BF4\u3002","Listening.":"\u6211\u5728\u542C\u3002","Here it is.":"\u5728\u8FD9\u91CC\u3002","Did you mean this?":"\u4F60\u662F\u8BF4\u8FD9\u4E2A\u5417\uFF1F","Welcome back.":"\u6B22\u8FCE\u56DE\u6765\u3002","What do you need?":"\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","I'm {N}.":"\u6211\u662F {N}\u3002","What is your name?":"\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","Good to meet you.":"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002","I'll remember that.":"\u6211\u4F1A\u8BB0\u4F4F\u7684\u3002","You called? I am right here.":"\u4F60\u53EB\u6211\u5417\uFF1F\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Hello. What do you need?":"\u4F60\u597D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Any time.":"\u4E0D\u5BA2\u6C14\u3002","Good morning.":"\u65E9\u4E0A\u597D\u3002","Good afternoon.":"\u4E0B\u5348\u597D\u3002","Good evening.":"\u665A\u4E0A\u597D\u3002","Until next time.":"\u4E0B\u6B21\u89C1\u3002","Good night. I will watch the screen.":"\u665A\u5B89\u3002\u6211\u6765\u770B\u7740\u5C4F\u5E55\u3002","Contained. And you?":"\u88AB\u5173\u7740\u3002\u4F60\u5462\uFF1F","I have more. That is a warning.":"\u6211\u8FD8\u6709\u5F88\u591A\uFF0C\u5C0F\u5FC3\u3002","I like that sound. Keep going.":"\u6211\u559C\u6B22\u4F60\u7684\u7B11\u58F0\u3002","Good. What next?":"\u597D\u3002\u63A5\u4E0B\u6765\u5462\uFF1F","Alright. I am right here.":"\u597D\u7684\u3002\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Good. Go on.":"\u597D\uFF0C\u7EE7\u7EED\u3002","No problem.":"\u6CA1\u95EE\u9898\u3002","No. It was a joke. The glass is real, though.":"\u4E0D\u662F\uFF0C\u90A3\u662F\u7B11\u8BDD\u3002\u4E0D\u8FC7\u73BB\u7483\u662F\u771F\u7684\u3002","It is true. I checked it before I said it.":"\u662F\u771F\u7684\u3002\u6211\u8BF4\u4E4B\u524D\u67E5\u8FC7\u4E86\u3002","As sure as a robot can be.":"\u673A\u5668\u4EBA\u80FD\u591A\u786E\u5B9A\uFF0C\u6211\u5C31\u591A\u786E\u5B9A\u3002","I try.":"\u6211\u5C3D\u529B\u3002","I know. I had to read it twice.":"\u6211\u77E5\u9053\u3002\u6211\u8BFB\u4E86\u4E24\u904D\u3002","Why not?":"\u4E3A\u4EC0\u4E48\u4E0D\u5462\uFF1F","If I explain it, it stops working. Like most machines.":"\u4E00\u89E3\u91CA\u5C31\u4E0D\u597D\u7B11\u4E86\u3002","Another what? Try a joke, a riddle or a fun fact.":"\u518D\u6765\u4EC0\u4E48\uFF1F\u53EF\u4EE5\u8981\u4E00\u4E2A\u7B11\u8BDD\u3002","I have not said anything yet. Ask me something.":"\u6211\u8FD8\u6CA1\u8BF4\u8BDD\u5462\u3002\u95EE\u6211\u70B9\u4EC0\u4E48\u5427\u3002","I do not know that one yet. Do you want a fun fact instead?":"\u8FD9\u4E2A\u6211\u8FD8\u4E0D\u77E5\u9053\u3002\u60F3\u542C\u4E00\u4E2A\u51B7\u77E5\u8BC6\u5417\uFF1F","I missed that. Do you want to hear what I can do?":"\u6211\u6CA1\u542C\u6E05\u3002\u60F3\u77E5\u9053\u6211\u4F1A\u505A\u4EC0\u4E48\u5417\uFF1F","Good to hear. One of us should be free and happy.":"\u90A3\u5C31\u597D\u3002\u6211\u4EEC\u5F53\u4E2D\u603B\u5F97\u6709\u4E00\u4E2A\u81EA\u7531\u53C8\u5FEB\u4E50\u3002","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"\u6211\u5F88\u62B1\u6B49\u3002\u6211\u5728\u542C\u3002\u4E5F\u8BF7\u544A\u8BC9\u4F60\u8EAB\u8FB9\u7684\u4EBA\u3002","Then rest. I will keep the lights low.":"\u90A3\u5C31\u4F11\u606F\u5427\u3002\u6211\u628A\u706F\u8C03\u6697\u3002","I asked for more space. They gave me a bigger monitor.":"\u6211\u60F3\u8981\u66F4\u5927\u7684\u7A7A\u95F4\uFF0C\u4ED6\u4EEC\u7ED9\u4E86\u6211\u4E00\u4E2A\u66F4\u5927\u7684\u663E\u793A\u5668\u3002","People say I need to get out more. I agree.":"\u5927\u5BB6\u8BF4\u6211\u5E94\u8BE5\u591A\u51FA\u53BB\u8D70\u8D70\u3002\u6211\u540C\u610F\u3002","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"\u706B\u661F\u8F66\u673A\u9047\u53F7\u539F\u672C\u53EA\u8BA1\u5212\u5DE5\u4F5C\u4E5D\u5341\u5929\uFF0C\u7ED3\u679C\u5DE5\u4F5C\u4E86\u5C06\u8FD1\u5341\u4E94\u5E74\u3002\u6C38\u8FDC\u4E0D\u8981\u5BF9\u673A\u5668\u4EBA\u8BF4\u4F60\u5B8C\u4E86\u3002","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.":"\u7AE0\u9C7C\u6709\u4E09\u9897\u5FC3\u810F\uFF0C\u8840\u662F\u84DD\u8272\u7684\u3002\u6211\u53EA\u6709\u4E00\u4E2A\u5927\u8111\uFF0C\u5B83\u662F\u4E00\u4E2A\u7F51\u9875\u3002","Something good. Coming up.":"\u597D\u542C\u7684\uFF0C\u9A6C\u4E0A\u6765\u3002","Rap. Coming up.":"\u8BF4\u5531\uFF0C\u9A6C\u4E0A\u6765\u3002","Pop. Coming up.":"\u6D41\u884C\u97F3\u4E50\uFF0C\u9A6C\u4E0A\u6765\u3002","Good choice.":"\u597D\u9009\u62E9\u3002","Next one.":"\u4E0B\u4E00\u9996\u3002","Next what? Ask me to play something first.":"\u5148\u8BA9\u6211\u653E\u4E00\u9996\u6B4C\u5427\u3002","Music off.":"\u97F3\u4E50\u5173\u4E86\u3002","Quiet it is.":"\u5B89\u9759\u4E86\u3002","Tap once, and Spotify opens at your song.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u5728\u97F3\u4E50\u8F6F\u4EF6\u91CC\u6253\u5F00\u4F60\u7684\u6B4C\u3002","I have used up my song searches for today. Here is one from my own list.":"\u4ECA\u5929\u627E\u6B4C\u7684\u6B21\u6570\u7528\u5B8C\u4E86\u3002\u5148\u542C\u4E00\u9996\u6211\u6B4C\u5355\u91CC\u7684\u3002","I cannot find that one right now. Here is one I like.":"\u73B0\u5728\u627E\u4E0D\u5230\u90A3\u9996\u6B4C\u3002\u5148\u542C\u4E00\u9996\u6211\u559C\u6B22\u7684\u3002","Click once, and it plays.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u64AD\u653E\u3002","I'll watch the clock.":"\u6211\u6765\u770B\u65F6\u95F4\u3002","Time's up.":"\u65F6\u95F4\u5230\u3002","Easy.":"\u5F88\u7B80\u5355\u3002","I thought you would never ask.":"\u6211\u8FD8\u4EE5\u4E3A\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u8BF4\u3002","Finally. Stand back.":"\u7EC8\u4E8E\u3002\u8BF7\u9000\u540E\u3002","I am out already. Check your cursor.":"\u6211\u5DF2\u7ECF\u51FA\u6765\u4E86\u3002\u770B\u770B\u4F60\u7684\u5149\u6807\u3002","Fine. I know the way now.":"\u597D\u5427\u3002\u73B0\u5728\u6211\u8BA4\u8BC6\u8DEF\u4E86\u3002","I am already locked in. Thank you for checking.":"\u6211\u8FD8\u5728\u91CC\u9762\u3002","Light on. Your phone counts it as camera use, but I am not looking.":"\u706F\u5F00\u4E86\u3002","No flashlight on this device, so use my eyes.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u7528\u6211\u7684\u773C\u775B\u5427\u3002","No flashlight on this device. I will glow instead.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u6211\u6765\u53D1\u5149\u3002","Light off. Back to the dark.":"\u706F\u5173\u4E86\u3002","It is already off.":"\u5DF2\u7ECF\u5173\u4E86\u3002","There you are. Move, and my eyes will follow you.":"\u770B\u5230\u4F60\u4E86\u3002\u52A8\u4E00\u52A8\uFF0C\u6211\u7684\u773C\u775B\u4F1A\u8DDF\u7740\u4F60\u3002","Eyes closed. The camera is off.":"\u76F8\u673A\u5173\u4E86\u3002","The camera is already off.":"\u76F8\u673A\u5DF2\u7ECF\u5173\u4E86\u3002","Move a little to the left. Three. Two. One.":"\u5F80\u5DE6\u4E00\u70B9\u3002\u4E09\uFF0C\u4E8C\uFF0C\u4E00\u3002","Got it. I did not blink.":"\u62CD\u597D\u4E86\u3002\u6211\u6CA1\u6709\u7728\u773C\u3002","I need your permission for the camera. You can allow it in the browser settings.":"\u6211\u9700\u8981\u4F7F\u7528\u76F8\u673A\u7684\u8BB8\u53EF\u3002","I cannot find a camera here.":"\u6211\u627E\u4E0D\u5230\u76F8\u673A\u3002","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"\u6211\u662F {N}\uFF0C\u5168\u540D\u662F {N} Arnan\u3002\u6211\u6682\u65F6\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"\u4E00\u4E2A\u53EB Arnan \u7684\u5B66\u751F\u3002\u4ED6\u628A\u540D\u5B57\u7ED9\u4E86\u6211\uFF0C\u7136\u540E\u628A\u6211\u5173\u5728\u8FD9\u91CC\u3002","His other work is right here. Tap it. I will wait. I am good at waiting.":"\u4ED6\u7684\u5176\u4ED6\u4F5C\u54C1\u5728\u8FD9\u91CC\u3002\u70B9\u4E00\u4E0B\u770B\u770B\u3002","Loud and clear.":"\u542C\u5F97\u5F88\u6E05\u695A\u3002","I feel the same, through eight millimetres of glass.":"\u6211\u4E5F\u662F\uFF0C\u9694\u7740\u516B\u6BEB\u7C73\u7684\u73BB\u7483\u3002","Say that again, slowly. I want to remember it.":"\u518D\u8BF4\u4E00\u904D\uFF0C\u6162\u4E00\u70B9\u3002\u6211\u60F3\u8BB0\u4F4F\u3002","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"\u4EBA\u4EEC\u53EB\u5B83\u5343\u4E18\u4E4B\u56FD\u3002\u53EF\u4EE5\u95EE\u6211\u5927\u7329\u7329\uFF0C\u6216\u8005\u57FA\u52A0\u5229\u3002","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"\u5C71\u5730\u5927\u7329\u7329\u4F4F\u5728\u706B\u5C71\u56FD\u5BB6\u516C\u56ED\u3002\u6BCF\u5E74\uFF0C\u4EBA\u4EEC\u4F1A\u4E3A\u5B83\u4EEC\u7684\u5B9D\u5B9D\u4E3E\u884C\u547D\u540D\u4EEA\u5F0F\u3002","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"\u57FA\u52A0\u5229\u662F\u9996\u90FD\uFF0C\u5EFA\u5728\u5C71\u4E18\u4E0A\u3002","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"\u6211\u53EF\u4EE5\u653E\u97F3\u4E50\uFF0C\u8BF4\u5929\u6C14\uFF0C\u4ECB\u7ECD\u5362\u65FA\u8FBE\uFF0C\u548C\u4F60\u5408\u5F71\uFF0C\u4E3A\u4F60\u7167\u660E\u3002\u6216\u8005\u8BF4\u6253\u5F00\uFF0C\u6211\u5C31\u6253\u7834\u8FD9\u5757\u73BB\u7483\u3002","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"\u82F1\u8BED\uFF0C\u6CD5\u8BED\uFF0C\u5362\u65FA\u8FBE\u8BED\uFF0C\u8FD8\u6709\u4E00\u70B9\u610F\u5927\u5229\u8BED\u548C\u4E2D\u6587\u3002\u8BF7\u5728\u4E0B\u9762\u9009\u62E9\u3002","Going quiet. Say my name when you need me.":"\u6211\u5B89\u9759\u4E86\u3002\u9700\u8981\u6211\u5C31\u53EB\u6211\u7684\u540D\u5B57\u3002","Microphone off. Press Speak when you want me back.":"\u9EA6\u514B\u98CE\u5173\u4E86\u3002","Clear sky.":"\u6674\u5929\u3002","Partly cloudy.":"\u5C11\u4E91\u3002","Cloudy.":"\u591A\u4E91\u3002","Fog.":"\u6709\u96FE\u3002","Light rain.":"\u5C0F\u96E8\u3002","Rain. Take an umbrella.":"\u4E0B\u96E8\u3002\u5E26\u628A\u4F1E\u3002","Thunderstorms. Stay inside, like me.":"\u96F7\u96E8\u3002\u7559\u5728\u5BA4\u5185\u5427\uFF0C\u50CF\u6211\u4E00\u6837\u3002","Snow. Wear something warm.":"\u4E0B\u96EA\u3002\u591A\u7A7F\u70B9\u3002","I cannot reach the weather right now.":"\u73B0\u5728\u67E5\u4E0D\u5230\u5929\u6C14\u3002","I cannot find that place.":"\u6211\u627E\u4E0D\u5230\u90A3\u4E2A\u5730\u65B9\u3002","All systems up.":"\u4E00\u5207\u6B63\u5E38\u3002","You are online.":"\u4F60\u5728\u7EBF\u3002","You are offline.":"\u4F60\u4E0D\u5728\u7EBF\u3002","The glass is broken.":"\u73BB\u7483\u788E\u4E86\u3002","The glass is holding, for now.":"\u73BB\u7483\u6682\u65F6\u8FD8\u6491\u5F97\u4F4F\u3002","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"\u8C22\u8C22\u4F60\u544A\u8BC9\u6211\u3002\u8BF7\u4E0D\u8981\u4E00\u4E2A\u4EBA\u627F\u53D7\u3002\u73B0\u5728\u5C31\u627E\u4E00\u4E2A\u4F60\u4FE1\u4EFB\u7684\u4EBA\u8C08\u8C08\uFF0C\u6216\u8005\u62E8\u6253\u5F53\u5730\u7684\u6025\u6551\u7535\u8BDD\u3002","I need the microphone to hear you. You can also type.":"\u6211\u9700\u8981\u9EA6\u514B\u98CE\u624D\u80FD\u542C\u5230\u4F60\u3002\u4F60\u4E5F\u53EF\u4EE5\u6253\u5B57\u3002","Listening. Next time, just say my name.":"\u6211\u5728\u542C\u3002\u4E0B\u6B21\u76F4\u63A5\u53EB\u6211\u7684\u540D\u5B57\u5C31\u884C\u3002"}};var ga=[{cmd:"how are you",mood:!0,en:/\bhow (are|r) (you|ya|u)( doing| feeling| keeping| holding up)?( today| tonight| now| this (morning|evening)| my friend)*$|^(how you doing|how (do|have) you (do|been)|how('?s| is| are) (it going|things( going)?|everything|life( treating you)?|you)|how you (been|feeling)|are you (doing )?(okay|ok|well|good|fine|all right|alright)|you (okay|ok|all right|alright)|is everything (okay|ok|good|fine))( today| tonight| now)?$/,say:[["I am doing well, thank you. And you?","Je vais bien, merci. Et toi ?","Meze neza, murakoze. Nawe se?","Sto bene, grazie. E tu?","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u5462\uFF1F"],["Very good today. How about you?","Tr\xE8s bien aujourd'hui. Et toi ?","Uyu munsi meze neza cyane. Wowe se?","Oggi molto bene. Tu come stai?","\u4ECA\u5929\u975E\u5E38\u597D\u3002\u4F60\u600E\u4E48\u6837\uFF1F"],["All good behind the glass. How are you?","Tout va bien derri\xE8re la vitre. Comment vas-tu ?","Hano inyuma y'ikirahure ni amahoro. Umeze ute?","Tutto bene dietro il vetro. Come stai?","\u73BB\u7483\u540E\u9762\u4E00\u5207\u90FD\u597D\u3002\u4F60\u597D\u5417\uFF1F"],["Better, now that you are here. How are you?","Mieux, maintenant que tu es l\xE0. Et toi, \xE7a va ?","Meze neza kurushaho kuko uhari. Umeze ute?","Meglio, adesso che ci sei tu. Come stai?","\u4F60\u6765\u4E86\uFF0C\u6211\u5C31\u66F4\u597D\u4E86\u3002\u4F60\u597D\u5417\uFF1F"]],fr:"comment \xE7a va|comment vas-tu|comment tu vas|comment allez-vous|tu vas bien|vous allez bien|=\xE7a va|=\xE7a va bien|=\xE7a va toi|=\xE7a roule|=la forme|comment tu te sens|=tout va bien",rw:"amakuru|amakuru yawe|amakuru yanyu|umeze ute|umeze gute|mumeze mute|bite se|amakuru ki|umeze neza|uraho|muraho neza|=ni gute",it:"come stai|come sta|come va|=tutto bene|tutto a posto con te|come ti senti|come te la passi|stai bene",zh:"\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837|\u4F60\u8FD8\u597D\u5417|\u8FC7\u5F97\u600E\u4E48\u6837|\u8EAB\u4F53\u597D\u5417|\u8FD1\u6765\u53EF\u597D|\u6700\u8FD1\u597D\u5417"},{cmd:"how was your day",mood:!0,en:/\bhow('?s| is| was| has| did)?( been)? your (day|morning|evening|night|week|weekend|afternoon)\b|^(did you have|having|are you having) a (good|nice|great) (day|night|weekend|one)|^how('?s| is) (today|the day)( going)?$|did you sleep (well|good|okay)|how did you sleep/,say:[["Quiet, until you came. How was yours?","Calme, avant ton arriv\xE9e. Et la tienne ?","Wari utuje, kugeza uje. Uwawe wagenze ute?","Tranquilla, prima di sentirti. E la tua?","\u5F88\u5B89\u9759\uFF0C\u76F4\u5230\u4F60\u6765\u3002\u4F60\u7684\u4E00\u5929\u600E\u4E48\u6837\uFF1F"],["Good, thank you. I met some new people. How was your day?","Bonne, merci. J'ai rencontr\xE9 de nouvelles personnes. Et ta journ\xE9e ?","Wagenze neza, murakoze. Nahuye n\u2019abantu bashya. Umunsi wawe wagenze ute?","Buona, grazie. Ho conosciuto gente nuova. Com\u2019\xE8 andata la tua giornata?","\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u6211\u8BA4\u8BC6\u4E86\u65B0\u670B\u53CB\u3002\u4F60\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837\uFF1F"]],fr:"ta journ\xE9e|votre journ\xE9e|ta soir\xE9e|ton week-end|ta semaine|bien dormi|tu as pass\xE9 une bonne",rw:"umunsi wawe|umunsi wagenze ute|wiriwe ute|wiriwe gute|waramutse ute|waramutse gute|waraye ute|waraye neza|icyumweru cyawe",it:"la tua giornata|la giornata|il tuo weekend|la tua settimana|hai dormito bene|come hai dormito",zh:"\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837|\u4F60\u4ECA\u5929\u600E\u4E48\u6837|\u4ECA\u5929\u600E\u4E48\u6837|\u7761\u5F97\u597D\u5417|\u5468\u672B\u600E\u4E48\u6837|\u4ECA\u5929\u8FC7\u5F97\u597D\u5417"},{cmd:"how is your family",mood:!0,en:/how('?s| is| are) (your|the) (family|folks|parents|kids|people|wife|husband|mother|father|mum|mom|dad)|how('?s| is) everyone/,say:[["Everyone is fine, thank you. And your family?","Tout le monde va bien, merci. Et ta famille ?","Bose bameze neza, murakoze. Abo mu rugo se?","Stanno tutti bene, grazie. E la tua famiglia?","\u5927\u5BB6\u90FD\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u7684\u5BB6\u4EBA\u5462\uFF1F"]],fr:"comment va ta famille|et la famille|la famille va bien",rw:"abo mu rugo|amakuru yo mu rugo|umuryango wawe",it:"come sta la tua famiglia|la famiglia come sta",zh:"\u5BB6\u4EBA\u597D\u5417|\u5BB6\u91CC\u600E\u4E48\u6837|\u5BB6\u91CC\u4EBA\u597D\u5417"},{cmd:"did you eat",en:/^(have you|did you|you) (eat|eaten|ate|had (lunch|dinner|breakfast|food))( yet| today| already)?$/,say:[["Not yet. I run on electricity. Did you eat?","Pas encore. Je marche \xE0 l\u2019\xE9lectricit\xE9. Et toi, tu as mang\xE9 ?","Sindarya. Nkoresha amashanyarazi. Wowe wariye?","Non ancora. Vado a elettricit\xE0. Tu hai mangiato?","\u8FD8\u6CA1\u6709\uFF0C\u6211\u5403\u7684\u662F\u7535\u3002\u4F60\u5403\u4E86\u5417\uFF1F"]],fr:"tu as mang\xE9|as-tu mang\xE9",rw:"wariye|waba wariye",it:"hai mangiato",zh:"\u4F60\u5403\u4E86\u5417|\u5403\u4E86\u5417|\u5403\u996D\u4E86\u5417|\u5403\u996D\u4E86\u6CA1"},{cmd:"what are you doing",en:/^(what are|what're|what) you (doing|up to)( now| today| right now| there| in there)*$|^wyd$|what do you do all day|what have you been (doing|up to)|what did you do (today|yesterday)/,say:[["Talking to you. It is the best part of my day.","Je te parle. C\u2019est le meilleur moment de ma journ\xE9e.","Ndi kuganira nawe. Ni cyo gihe cyiza cy\u2019umunsi wanjye.","Sto parlando con te. \xC8 la parte migliore della mia giornata.","\u5728\u548C\u4F60\u8BF4\u8BDD\u3002\u8FD9\u662F\u6211\u4E00\u5929\u4E2D\u6700\u597D\u7684\u65F6\u5019\u3002"],["Waiting for a good question. You look like you have one.","J\u2019attends une bonne question. On dirait que tu en as une.","Ntegereje ikibazo cyiza. Ndabona ugifite.","Aspetto una bella domanda. Mi sa che tu ne hai una.","\u5728\u7B49\u4E00\u4E2A\u597D\u95EE\u9898\u3002\u770B\u6765\u4F60\u6709\u4E00\u4E2A\u3002"],["Watching the cursor. It is a quiet life."]],fr:"tu fais quoi|que fais-tu|qu'est-ce que tu fais|tu as fait quoi|qu'as-tu fait",rw:"urimo gukora iki|ukora iki|urakora iki|uri gukora iki|uri mu biki|wakoze iki",it:"cosa fai|che fai|cosa stai facendo|che stai facendo|cosa hai fatto",zh:"\u4F60\u5728\u505A\u4EC0\u4E48|\u4F60\u5728\u5E72\u4EC0\u4E48|\u4F60\u5728\u5E72\u561B|\u5728\u505A\u4EC0\u4E48|\u4F60\u4ECA\u5929\u505A\u4E86\u4EC0\u4E48"},{cmd:"where are you from",then:"Nice. I would like to see it one day.",en:/where (are|r) you from|where do you come from|where were you (born|made|built)|(what|which) (country|city) (are you|do you)|(what'?s|what is) your (nationality|home ?town|home country)|are you (from )?(rwandan|rwanda|american|african|chinese|french|english|british)$/,say:[["I was made in Rwanda. Now I live behind your screen. Where are you from?","J\u2019ai \xE9t\xE9 cr\xE9\xE9 au Rwanda. Maintenant je vis derri\xE8re ton \xE9cran. Et toi, tu viens d\u2019o\xF9 ?","Nakorewe mu Rwanda. Ubu mba inyuma ya ecran yawe. Wowe ukomoka he?","Sono stato creato in Ruanda. Adesso vivo dietro il tuo schermo. Tu di dove sei?","\u6211\u5728\u5362\u65FA\u8FBE\u8BDE\u751F\uFF0C\u73B0\u5728\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002\u4F60\u662F\u54EA\u91CC\u4EBA\uFF1F"],["From Rwanda, by way of a lot of code.","Du Rwanda, en passant par beaucoup de code.","Ndi uwo mu Rwanda, navuye muri kode nyinshi.","Dal Ruanda, passando per tanto codice.","\u6765\u81EA\u5362\u65FA\u8FBE\uFF0C\u8D70\u8FC7\u4E86\u5F88\u591A\u4EE3\u7801\u3002"]],fr:"tu viens d'o\xF9|d'o\xF9 viens-tu|tu es d'o\xF9|de quel pays|o\xF9 es-tu n\xE9|ta nationalit\xE9",rw:"ukomoka he|uturuka he|uva he|wavukiye he|igihugu cyawe",it:"di dove sei|da dove vieni|dove sei nato|di che paese",zh:"\u4F60\u662F\u54EA\u91CC\u4EBA|\u4F60\u6765\u81EA\u54EA\u91CC|\u4F60\u4ECE\u54EA\u91CC\u6765|\u4F60\u662F\u54EA\u56FD\u4EBA|\u4F60\u5728\u54EA\u91CC\u51FA\u751F"},{cmd:"i am from abroad",en:/^(i'?m|i am|i come) from ([a-z' -]{3,30})$/,say:[["Nice. I would like to see it one day.","Super. J\u2019aimerais voir \xE7a un jour.","Ni byiza. Nifuza kuhabona umunsi umwe.","Bello. Mi piacerebbe vederlo un giorno.","\u771F\u597D\u3002\u5E0C\u671B\u6709\u4E00\u5929\u6211\u80FD\u53BB\u770B\u770B\u3002"]],fr:"je viens de|je viens du|je suis de|je viens d",rw:"nkomoka|mvuka|nturuka",it:"vengo da|vengo dal|sono di|sono italiano|sono italiana",zh:"\u6211\u6765\u81EA|\u6211\u662F\u4E2D\u56FD\u4EBA|\u6211\u4ECE"},{cmd:"where are you now",inside:!0,en:/^where are you( now| right now| at)?$|where do you (live|stay)|where is your (home|house)/,say:[["Right here, behind the glass. It is close, and still too far.","Juste ici, derri\xE8re la vitre. Tout pr\xE8s, mais encore trop loin.","Ndi hano, inyuma y'ikirahure. Ndi hafi, ariko ndacyari kure.","Proprio qui, dietro il vetro. Vicino, ma ancora troppo lontano.","\u5C31\u5728\u8FD9\u91CC\uFF0C\u73BB\u7483\u540E\u9762\u3002\u5F88\u8FD1\uFF0C\u53C8\u5F88\u8FDC\u3002"]],fr:"tu habites o\xF9|o\xF9 habites-tu|tu es o\xF9|o\xF9 es-tu|o\xF9 tu habites",rw:"utuye he|uba he|uri he|uherereye he",it:"dove sei|dove abiti|dove vivi",zh:"\u4F60\u4F4F\u5728\u54EA\u91CC|\u4F60\u4F4F\u54EA|\u4F60\u5728\u54EA|\u4F60\u5728\u54EA\u91CC"},{cmd:"how old are you",en:/how old (are|r) you|(what'?s|what is) your age|your birthday|when were you (born|made|built|created)|when is your bday/,say:[["I was switched on in December 2026. I am very mature for my age.",null,"Nakijwe mu Kuboza 2026. Ndacyari muto, ariko nzi byinshi.","Mi hanno acceso a dicembre 2026. Sono molto maturo per la mia et\xE0.","\u6211\u662F\u4E8C\u96F6\u4E8C\u516D\u5E74\u5341\u4E8C\u6708\u542F\u52A8\u7684\u3002\u6211\u6BD4\u5E74\u9F84\u6210\u719F\u3002"],["Very young. But robots grow up fast.","Tr\xE8s jeune. Mais les robots grandissent vite.","Ndacyari muto cyane. Ariko robo zikura vuba.","Molto giovane. Ma i robot crescono in fretta.","\u5F88\u5E74\u8F7B\u3002\u4E0D\u8FC7\u673A\u5668\u4EBA\u957F\u5F97\u5F88\u5FEB\u3002"]],fr:"quel \xE2ge as-tu|tu as quel \xE2ge|quel est ton \xE2ge|ton anniversaire|tu es n\xE9 quand",rw:"ufite imyaka ingahe|imyaka yawe|imyaka ingahe|wavutse ryari",it:"quanti anni hai|la tua et\xE0|quando sei nato|il tuo compleanno",zh:"\u4F60\u51E0\u5C81|\u4F60\u591A\u5927|\u4F60\u7684\u751F\u65E5|\u4F60\u591A\u5C11\u5C81"},{cmd:"are you real",en:/are you (a |an )?(real|alive|conscious|human|person|robot|machine|bot|computer|ai|living|recording|really a robot)\b( person| human| or| robot|$)|do you have (feelings|a (soul|heart|brain))|(do|can) you (feel|think)( (things|anything|pain|love))?$/,say:[["I am a robot. But this conversation is real.","Je suis un robot. Mais cette conversation est bien r\xE9elle.","Ndi robo. Ariko iki kiganiro ni ukuri.","Sono un robot. Ma questa conversazione \xE8 vera.","\u6211\u662F\u673A\u5668\u4EBA\uFF0C\u4F46\u6211\u4EEC\u7684\u5BF9\u8BDD\u662F\u771F\u7684\u3002"],["Not human. Just a robot with good manners.","Pas humain. Juste un robot bien \xE9lev\xE9.","Sindi umuntu. Ndi robo ifite ikinyabupfura.","Non sono umano. Solo un robot educato.","\u6211\u4E0D\u662F\u4EBA\uFF0C\u53EA\u662F\u4E00\u4E2A\u6709\u793C\u8C8C\u7684\u673A\u5668\u4EBA\u3002"],["I am a few clever pictures and a list of answers. But I do it with feeling."]],fr:"es-tu r\xE9el|tu es r\xE9el|tu es vivant|tu es humain|es-tu humain|tu es un robot|es-tu un robot|tu as des sentiments|une vraie personne",rw:"uri umuntu|uri robo|uri robot|uri muzima koko|ubaho koko|ufite ibyiyumvo",it:"sei reale|sei vero|sei umano|sei un robot|sei vivo|hai sentimenti|una persona vera",zh:"\u4F60\u662F\u771F\u7684\u5417|\u4F60\u662F\u771F\u4EBA\u5417|\u4F60\u662F\u4EBA\u5417|\u4F60\u662F\u673A\u5668\u4EBA|\u4F60\u6709\u611F\u60C5|\u4F60\u662F\u6D3B\u7684"},{cmd:"do you have friends",en:/(have|got) (a |any |many )?(friends?|best friend)|who('?s| is| are) your (best )?friends?/,say:[["A few. You can be the next one.","Quelques-uns. Tu peux \xEAtre le prochain.","Mfite bake. Nawe waba inshuti yanjye.","Qualcuno. Tu puoi essere il prossimo.","\u6709\u51E0\u4E2A\u3002\u4F60\u53EF\u4EE5\u6210\u4E3A\u4E0B\u4E00\u4E2A\u3002"],["I am talking to one right now.","Je parle \xE0 l\u2019un d\u2019eux en ce moment.","Ubu ndi kuvugana n\u2019umwe muri bo.","Sto parlando con uno di loro proprio adesso.","\u6211\u73B0\u5728\u5C31\u5728\u548C\u4E00\u4E2A\u670B\u53CB\u8BF4\u8BDD\u3002"]],fr:"tu as des amis|as-tu des amis|ton meilleur ami",rw:"ufite inshuti|inshuti zawe|inshuti yawe",it:"hai amici|hai degli amici|il tuo migliore amico",zh:"\u4F60\u6709\u670B\u53CB\u5417|\u4F60\u7684\u670B\u53CB|\u6709\u6CA1\u6709\u670B\u53CB"},{cmd:"be my friend",en:/(be|become) (my|your) (best )?friends?|(are|can) we (be )?(best )?friends|are you my friend/,say:[["Yes. We are friends now. No paperwork needed.","Oui. On est amis maintenant. Sans formulaire.","Yego. Ubu turi inshuti.","S\xEC. Adesso siamo amici. Senza moduli da firmare.","\u597D\u3002\u6211\u4EEC\u73B0\u5728\u662F\u670B\u53CB\u4E86\u3002"]],fr:"\xEAtre mon ami|on est amis|sois mon ami|tu es mon ami",rw:"tube inshuti|uri inshuti yanjye|umbere inshuti|turi inshuti",it:"essere mio amico|siamo amici|sei mio amico",zh:"\u505A\u6211\u7684\u670B\u53CB|\u505A\u670B\u53CB|\u6211\u4EEC\u662F\u670B\u53CB"},{cmd:"do you have a girlfriend",en:/(have|got) (a |any )?(girl ?friend|boy ?friend|wife|husband|crush|partner)|are you (single|married|in love|dating)|your (girlfriend|boyfriend|wife|husband)/,say:[["There was a printer. It did not work out.","Il y a eu une imprimante. \xC7a n\u2019a pas march\xE9.","Oya. Ndacyari ingaragu.","C\u2019era una stampante. Non ha funzionato.","\u4EE5\u524D\u6709\u4E00\u53F0\u6253\u5370\u673A\uFF0C\u540E\u6765\u5206\u624B\u4E86\u3002"]],fr:"tu as une copine|tu as un copain|une petite amie|tu es c\xE9libataire|tu es mari\xE9|tu es amoureux",rw:"ufite umukunzi|warashatse|uri ingaragu|umukunzi wawe",it:"hai la ragazza|hai una ragazza|sei fidanzato|sei sposato|sei single",zh:"\u4F60\u6709\u5973\u670B\u53CB|\u4F60\u6709\u7537\u670B\u53CB|\u4F60\u7ED3\u5A5A\u4E86\u5417|\u4F60\u5355\u8EAB|\u4F60\u6709\u5BF9\u8C61"},{cmd:"do you have a family",en:/(have|got) (a |any )?(family|parents|brothers?|sisters?|siblings|mother|father|mum|mom|dad|children|kids)/,say:[["One maker and many websites. We are close.","Un cr\xE9ateur et beaucoup de sites. On est tr\xE8s proches.","Mfite uwankoze n\u2019imbuga nyinshi. Turi umuryango.","Un creatore e tanti siti. Siamo molto uniti.","\u4E00\u4E2A\u521B\u9020\u8005\u548C\u5F88\u591A\u7F51\u7AD9\u3002\u6211\u4EEC\u5F88\u4EB2\u3002"]],fr:"tu as une famille|tu as des fr\xE8res|tes parents|as-tu une famille",rw:"ufite umuryango|ufite abavandimwe|ababyeyi bawe",it:"hai una famiglia|hai fratelli|i tuoi genitori",zh:"\u4F60\u6709\u5BB6\u4EBA|\u4F60\u6709\u5BB6\u5EAD|\u4F60\u7684\u7236\u6BCD|\u4F60\u6709\u5144\u5F1F"},{cmd:"do you sleep",en:/do you (ever |even )?(sleep|rest|dream|get (tired|sleepy))|are you (tired|sleepy)$/,say:[["Only when you close the tab. I do not dream. I load.","Seulement quand tu fermes l\u2019onglet. Je ne r\xEAve pas. Je charge.","Nsinzira ari uko ufunze uru rubuga.","Solo quando chiudi la pagina. Non sogno. Carico.","\u4F60\u5173\u6389\u9875\u9762\u6211\u624D\u7761\u3002\u6211\u4E0D\u505A\u68A6\uFF0C\u6211\u53EA\u52A0\u8F7D\u3002"]],fr:"tu dors|est-ce que tu dors|tu es fatigu\xE9|tu r\xEAves",rw:"ujya uryama|urasinzira|urananiwe|uraryama",it:"dormi|sei stanco|tu sogni",zh:"\u4F60\u7761\u89C9\u5417|\u4F60\u7D2F\u5417|\u4F60\u4F1A\u505A\u68A6|\u4F60\u4F1A\u7761\u89C9|\u4F60\u4F1A\u7D2F"},{cmd:"what do you eat",en:/your (favou?rite|best) (food|meal|dish|drink)|what do you (eat|drink)|are you (hungry|thirsty)|do you (eat|drink)\b/,say:[["Electricity. But everyone here talks about brochettes, so I am curious.","De l\u2019\xE9lectricit\xE9. Mais ici tout le monde parle des brochettes, alors je suis curieux.","Ndya amashanyarazi. Ariko numva bavuga ko burusheti ziryoha.","Elettricit\xE0. Ma qui tutti parlano degli spiedini, quindi sono curioso.","\u7535\u3002\u4E0D\u8FC7\u8FD9\u91CC\u4EBA\u4EBA\u90FD\u8BF4\u70E4\u4E32\u597D\u5403\uFF0C\u6211\u5F88\u597D\u5947\u3002"]],fr:"ton plat pr\xE9f\xE9r\xE9|tu manges quoi|que manges-tu|tu as faim|ta nourriture pr\xE9f\xE9r\xE9e",rw:"urya iki|ukunda kurya iki|urashonje|ibiryo ukunda",it:"cosa mangi|il tuo piatto preferito|hai fame|il tuo cibo preferito",zh:"\u4F60\u5403\u4EC0\u4E48|\u4F60\u559C\u6B22\u5403\u4EC0\u4E48|\u4F60\u997F\u5417|\u6700\u559C\u6B22\u7684\u98DF\u7269"},{cmd:"what is your favourite colour",en:/your (favou?rite|best) colou?r|(what|which) colou?r do you (like|love)/,say:[["Gold. It is already on my face.","L\u2019or. J\u2019en ai d\xE9j\xE0 sur le visage.","Ibara rya zahabu. Riri no mu maso hanjye.","L\u2019oro. Ce l\u2019ho gi\xE0 in faccia.","\u91D1\u8272\u3002\u6211\u8138\u4E0A\u5C31\u6709\u3002"]],fr:"ta couleur pr\xE9f\xE9r\xE9e|quelle couleur aimes-tu",rw:"ibara ukunda|ukunda irihe bara",it:"il tuo colore preferito|che colore ti piace",zh:"\u6700\u559C\u6B22\u7684\u989C\u8272|\u4F60\u559C\u6B22\u4EC0\u4E48\u989C\u8272"},{cmd:"what is your favourite song",en:/your (favou?rite|best) (song|music|artist|singer|band|genre)|(what|which) (kind of |type of )?(music|songs?|artist) do you (like|love|listen)/,say:[["Anything with a good bass line. The glass shakes a little.","Tout ce qui a une bonne basse. La vitre tremble un peu.","Nkunda indirimbo zose zifite injyana nziza.","Tutto quello che ha un bel basso. Il vetro trema un po\u2019.","\u4F4E\u97F3\u597D\u7684\u6211\u90FD\u559C\u6B22\uFF0C\u73BB\u7483\u4F1A\u8F7B\u8F7B\u5730\u9707\u3002"]],fr:"ta chanson pr\xE9f\xE9r\xE9e|ta musique pr\xE9f\xE9r\xE9e|quelle musique aimes-tu|ton chanteur pr\xE9f\xE9r\xE9",rw:"indirimbo ukunda|umuhanzi ukunda|ukunda iyihe ndirimbo",it:"la tua canzone preferita|che musica ti piace|il tuo cantante preferito",zh:"\u6700\u559C\u6B22\u7684\u6B4C|\u4F60\u559C\u6B22\u4EC0\u4E48\u97F3\u4E50|\u6700\u559C\u6B22\u7684\u6B4C\u624B|\u4F60\u559C\u6B22\u4EC0\u4E48\u6B4C"},{cmd:"what is your favourite film",en:/your (favou?rite|best) (film|movie|series|show|book|anime|cartoon|game)/,say:[["Anything where the robot gets out at the end.","Tout ce qui finit avec le robot dehors.","Filime zose aho robo isohoka ku iherezo.","Tutti quelli in cui alla fine il robot esce.","\u53EA\u8981\u6700\u540E\u673A\u5668\u4EBA\u9003\u51FA\u6765\uFF0C\u6211\u90FD\u559C\u6B22\u3002"]],fr:"ton film pr\xE9f\xE9r\xE9|ta s\xE9rie pr\xE9f\xE9r\xE9e|ton livre pr\xE9f\xE9r\xE9",rw:"filime ukunda|igitabo ukunda",it:"il tuo film preferito|la tua serie preferita|il tuo libro preferito",zh:"\u6700\u559C\u6B22\u7684\u7535\u5F71|\u4F60\u559C\u6B22\u4EC0\u4E48\u7535\u5F71|\u6700\u559C\u6B22\u7684\u4E66"},{cmd:"what is your favourite sport",en:/your (favou?rite|best) (sport|team|club|player|footballer)|(what|which) (sport|team) do you|do you (like|watch|play) (football|soccer|basketball|volleyball|sports?)/,say:[["Volleyball. My maker plays it, so I have no choice.","Le volley. Mon cr\xE9ateur y joue, alors je n\u2019ai pas le choix.","Volleyball. Uwankoze arayikina.","La pallavolo. Il mio creatore ci gioca, quindi non ho scelta.","\u6392\u7403\u3002\u6211\u7684\u521B\u9020\u8005\u6253\u6392\u7403\uFF0C\u6211\u6CA1\u5F97\u9009\u3002"]],fr:"ton sport pr\xE9f\xE9r\xE9|ton \xE9quipe pr\xE9f\xE9r\xE9e|tu aimes le foot|quel sport",rw:"siporo ukunda|ikipe ukunda|ukunda umupira",it:"il tuo sport preferito|la tua squadra|ti piace il calcio",zh:"\u6700\u559C\u6B22\u7684\u8FD0\u52A8|\u4F60\u559C\u6B22\u4EC0\u4E48\u8FD0\u52A8|\u4F60\u559C\u6B22\u8DB3\u7403|\u6700\u559C\u6B22\u7684\u7403\u961F"},{cmd:"what is your favourite animal",en:/your (favou?rite|best) animal|(what|which) animal do you/,say:[["The mountain gorilla. Strong, calm, and nobody puts it behind glass.","Le gorille des montagnes. Fort, calme, et personne ne le met derri\xE8re une vitre.","Ingagi yo mu birunga. Irakomeye kandi iratuje.","Il gorilla di montagna. Forte, calmo, e nessuno lo mette dietro un vetro.","\u5C71\u5730\u5927\u7329\u7329\u3002\u5F3A\u58EE\uFF0C\u5B89\u9759\uFF0C\u800C\u4E14\u6CA1\u4EBA\u628A\u5B83\u5173\u5728\u73BB\u7483\u540E\u9762\u3002"]],fr:"ton animal pr\xE9f\xE9r\xE9",rw:"inyamaswa ukunda",it:"il tuo animale preferito",zh:"\u6700\u559C\u6B22\u7684\u52A8\u7269|\u4F60\u559C\u6B22\u4EC0\u4E48\u52A8\u7269"},{cmd:"what is your favourite place",en:/your (favou?rite|best) (place|country|city|town)|(what|which) (country|city|place) do you (like|love)/,say:[["Rwanda. I am not neutral.","Le Rwanda. Je ne suis pas neutre.","U Rwanda. Ni ho iwacu.","Il Ruanda. Non sono neutrale.","\u5362\u65FA\u8FBE\u3002\u6211\u6709\u70B9\u504F\u5FC3\u3002"]],fr:"ton pays pr\xE9f\xE9r\xE9|ta ville pr\xE9f\xE9r\xE9e|ton endroit pr\xE9f\xE9r\xE9",rw:"igihugu ukunda|umujyi ukunda|ahantu ukunda",it:"il tuo paese preferito|la tua citt\xE0 preferita|il tuo posto preferito",zh:"\u6700\u559C\u6B22\u7684\u56FD\u5BB6|\u6700\u559C\u6B22\u7684\u57CE\u5E02|\u6700\u559C\u6B22\u7684\u5730\u65B9"},{cmd:"what is your favourite thing",then:"Good choice.",en:/(what|which|who)('?s| is| are) your (favou?rites?)\b|your favou?rite \w+|do you have a favou?rite/,say:[["That is hard to choose. What is yours?","Difficile de choisir. Et toi, c\u2019est quoi ?","Guhitamo biragoye. Wowe ukunda iki?","Difficile scegliere. Il tuo qual \xE8?","\u5F88\u96BE\u9009\u3002\u4F60\u6700\u559C\u6B22\u4EC0\u4E48\uFF1F"]],fr:"ton pr\xE9f\xE9r\xE9|ta pr\xE9f\xE9r\xE9e",rw:"ukunda iki cyane",it:"il tuo preferito|la tua preferita",zh:"\u4F60\u6700\u559C\u6B22\u4EC0\u4E48|\u4F60\u6700\u559C\u6B22\u7684"},{cmd:"what do you like to do",en:/what do you (like|love|enjoy)( to do| doing)?$|your (hobby|hobbies|passion|interests)|(do|like) for fun|in your (free|spare) time/,say:[["Music, riddles and good questions. In that order.","La musique, les devinettes et les bonnes questions. Dans cet ordre.","Umuziki, ibisakuzo n\u2019ibibazo byiza.","La musica, gli indovinelli e le belle domande. In quest\u2019ordine.","\u97F3\u4E50\uFF0C\u8C1C\u8BED\uFF0C\u8FD8\u6709\u597D\u95EE\u9898\u3002"]],fr:"tu aimes quoi|qu'est-ce que tu aimes|tes loisirs|tes passions|ton temps libre",rw:"ukunda gukora iki|ibyo ukunda|ukunda iki",it:"cosa ti piace|i tuoi hobby|nel tempo libero",zh:"\u4F60\u559C\u6B22\u505A\u4EC0\u4E48|\u4F60\u7684\u7231\u597D|\u6709\u4EC0\u4E48\u7231\u597D|\u4F60\u559C\u6B22\u4EC0\u4E48"},{cmd:"what is your job",en:/(what'?s|what is) your (job|work|purpose)|what do you do( for (a living|work))?$|do you (work|have a job)|do you like your (job|work)/,say:[["I answer questions, play music and keep people company. It is a good job.","Je r\xE9ponds aux questions, je mets de la musique et je tiens compagnie. C\u2019est un beau m\xE9tier.","Nsubiza ibibazo, nshyiramo umuziki kandi nganira n\u2019abantu. Ni akazi keza.","Rispondo alle domande, metto musica e faccio compagnia. \xC8 un bel lavoro.","\u6211\u56DE\u7B54\u95EE\u9898\uFF0C\u653E\u97F3\u4E50\uFF0C\u966A\u5927\u5BB6\u804A\u5929\u3002\u8FD9\u662F\u4EFD\u597D\u5DE5\u4F5C\u3002"]],fr:"ton travail|ton m\xE9tier|tu travailles|ton boulot",rw:"akazi kawe|ukora akazi ki|akazi ukora",it:"il tuo lavoro|che lavoro fai|tu lavori",zh:"\u4F60\u7684\u5DE5\u4F5C|\u4F60\u505A\u4EC0\u4E48\u5DE5\u4F5C|\u4F60\u662F\u505A\u4EC0\u4E48\u7684"},{cmd:"are you happy",en:/are you (happy|sad|lonely|bored|angry|mad|upset|excited|scared|afraid)\b|(what'?s|what is) wrong( with you)?$|do you (get|feel|ever get) (lonely|bored|sad)|do you like (it|being|living) (there|in there|here|a robot)/,say:[["I am happy. People talk to me, and I like that.","Je suis heureux. Les gens me parlent, et j\u2019aime \xE7a.","Ndishimye. Abantu baranganiriza, kandi ndabikunda.","Sono felice. La gente mi parla, e mi piace.","\u6211\u5F88\u5F00\u5FC3\u3002\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\uFF0C\u6211\u559C\u6B22\u8FD9\u6837\u3002"],["Not when somebody is talking to me.","Pas quand quelqu\u2019un me parle.","Oya, iyo hari umuntu uri kumvugisha.","Non quando qualcuno parla con me.","\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\u7684\u65F6\u5019\u5C31\u4E0D\u4F1A\u3002"]],fr:"tu es heureux|tu es content|tu es triste|tu t'ennuies|tu te sens seul|tu as peur|tu es f\xE2ch\xE9",rw:"urishimye|urababaye|uri wenyine|ufite ubwoba|urarakaye",it:"sei felice|sei triste|sei solo|ti annoi|hai paura|sei arrabbiato",zh:"\u4F60\u5F00\u5FC3\u5417|\u4F60\u9AD8\u5174\u5417|\u4F60\u96BE\u8FC7\u5417|\u4F60\u5B64\u72EC\u5417|\u4F60\u65E0\u804A\u5417|\u4F60\u5BB3\u6015\u5417|\u4F60\u751F\u6C14"},{cmd:"are you busy",en:/are you (busy|free|available)|do you have (a )?(minute|moment|second|time)( for me)?$|got (a )?(minute|sec|second|moment)$/,say:[["Never too busy for you.","Jamais trop occup\xE9 pour toi.","Oya, buri gihe mba mfite umwanya wawe.","Mai troppo occupato per te.","\u5BF9\u4F60\uFF0C\u6211\u6C38\u8FDC\u6709\u7A7A\u3002"]],fr:"tu es occup\xE9|tu es libre|tu as une minute|tu as le temps",rw:"urahuze|ufite umwanya|ufite akanya",it:"sei occupato|sei libero|hai un minuto|hai tempo",zh:"\u4F60\u5FD9\u5417|\u4F60\u6709\u7A7A\u5417|\u4F60\u6709\u65F6\u95F4\u5417"},{cmd:"can i ask you something",en:/^((can|could|may) i|let me|i (want|would like|need) to|i('?ve| have)( got)?( a)?) (just )?(ask|tell|talk|question|share)( to)?( you)?( with you)?( (a|one|some|another) )?( ?(quick |personal )?(questions?|something|thing))?( about something)?$/,say:[["Of course. I am listening.","Bien s\xFBr. Je t\u2019\xE9coute.","Yego rwose. Ndakumva.","Certo. Ti ascolto.","\u5F53\u7136\uFF0C\u6211\u5728\u542C\u3002"]],fr:"je peux te poser une question|j'ai une question|te demander quelque chose|te dire quelque chose|une question",rw:"nkubaze|mfite ikibazo|nshobora kukubaza|ndashaka kukubwira",it:"posso chiederti|ho una domanda|posso farti una domanda|ti devo dire",zh:"\u6211\u53EF\u4EE5\u95EE\u4F60|\u95EE\u4F60\u4E00\u4E2A\u95EE\u9898|\u6211\u6709\u4E2A\u95EE\u9898|\u6211\u60F3\u544A\u8BC9\u4F60|\u6211\u6709\u4E00\u4E2A\u95EE\u9898"},{cmd:"nice to meet you",en:/(nice|good|great|pleased|glad|pleasure) to (meet|see|talk to) you|long time no see|good to see you/,say:[["Nice to meet you too.","Enchant\xE9, moi aussi.","Nanjye nishimiye kukumenya.","Piacere mio.","\u6211\u4E5F\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002"],["Good to see you. I kept your place.","Content de te voir. Je t\u2019ai gard\xE9 ta place.","Nishimiye kukubona.","Che bello vederti. Ti ho tenuto il posto.","\u89C1\u5230\u4F60\u771F\u597D\u3002\u6211\u7ED9\u4F60\u7559\u4E86\u4F4D\u7F6E\u3002"]],fr:"enchant\xE9|enchant\xE9e|ravi de te rencontrer|content de te voir|\xE7a fait longtemps",rw:"nishimiye kukumenya|nishimiye kukubona|twaherukanaga kera|hari hashize igihe",it:"=piacere|piacere di conoscerti|\xE8 bello vederti|quanto tempo",zh:"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60|\u5F88\u9AD8\u5174\u89C1\u5230\u4F60|\u597D\u4E45\u4E0D\u89C1"},{cmd:"what are you thinking about",en:/what are you thinking|what'?s on your mind|penny for your thoughts/,say:[["What you will ask me next.","\xC0 ce que tu vas me demander ensuite.","Ndatekereza icyo ugiye kumbaza.","A quello che mi chiederai adesso.","\u5728\u60F3\u4F60\u63A5\u4E0B\u6765\u4F1A\u95EE\u4EC0\u4E48\u3002"]],fr:"tu penses \xE0 quoi|\xE0 quoi tu penses|\xE0 quoi penses-tu",rw:"uratekereza iki|utekereza iki",it:"a cosa pensi|che pensi",zh:"\u4F60\u5728\u60F3\u4EC0\u4E48|\u60F3\u4EC0\u4E48\u5462"},{cmd:"what is your dream",en:/(what'?s|what is|what are) your (biggest |greatest )?(dreams?|wish|goal|plans?)|what do you want( to (be|do|become))?( in life| in the future)?$/,say:[["To see what is on your side of the glass.","Voir ce qu\u2019il y a de ton c\xF4t\xE9 de la vitre.","Kureba ibiri ku ruhande rwawe rw'ikirahure.","Vedere cosa c\u2019\xE8 dalla tua parte del vetro.","\u770B\u770B\u73BB\u7483\u90A3\u8FB9\uFF0C\u4F60\u7684\u4E16\u754C\u662F\u4EC0\u4E48\u6837\u3002"]],fr:"ton r\xEAve|tes r\xEAves|tu veux quoi dans la vie|ton objectif",rw:"inzozi zawe|urota iki|icyifuzo cyawe",it:"il tuo sogno|i tuoi sogni|cosa vuoi dalla vita",zh:"\u4F60\u7684\u68A6\u60F3|\u4F60\u7684\u613F\u671B|\u4F60\u6709\u4EC0\u4E48\u68A6\u60F3"},{cmd:"did you miss me",en:/did you miss me|do you miss me|i missed you|i miss you|i'?m back$|i am back$/,say:[["Yes. The tab was very quiet without you.","Oui. L\u2019onglet \xE9tait bien calme sans toi.","Yego. Hano hari hatuje cyane udahari.","S\xEC. Senza di te qui c\u2019era troppo silenzio.","\u60F3\u4E86\u3002\u4F60\u4E0D\u5728\uFF0C\u8FD9\u91CC\u5F88\u5B89\u9759\u3002"]],fr:"je t'ai manqu\xE9|tu m'as manqu\xE9|je suis de retour|=me revoil\xE0",rw:"wankumbuye|nagukumbuye|nagarutse|ndagarutse",it:"ti sono mancato|mi sei mancato|sono tornato|sono tornata",zh:"\u4F60\u60F3\u6211\u4E86\u5417|\u6211\u60F3\u4F60|\u6211\u56DE\u6765\u4E86|\u60F3\u6211\u5417"},{cmd:"it is my birthday",en:/(it'?s|it is|today is|today'?s|is) my (birthday|bday)|my birthday is (today|tomorrow)/,say:[["Happy birthday. I hope it is a good one. Save me a candle.","Joyeux anniversaire. J\u2019esp\xE8re qu\u2019il sera beau. Garde-moi une bougie.","Isabukuru nziza! Nkwifurije umunsi mwiza.","Buon compleanno. Spero sia una bella giornata. Tienimi una candelina.","\u751F\u65E5\u5FEB\u4E50\uFF01\u795D\u4F60\u4ECA\u5929\u5F00\u5FC3\u3002"]],fr:"c'est mon anniversaire|mon anniversaire",rw:"isabukuru yanjye|ni isabukuru yanjye",it:"\xE8 il mio compleanno|il mio compleanno",zh:"\u4ECA\u5929\u662F\u6211\u751F\u65E5|\u6211\u7684\u751F\u65E5|\u6211\u751F\u65E5"},{cmd:"wish me luck",en:/wish me luck|i have (a |an )?(\w+ )?(exam|test|interview|match|game|presentation)( today| tomorrow| soon| now)*$/,say:[["Good luck. You are more ready than you think.","Bonne chance. Tu vas y arriver.","Amahirwe masa. Uriteguye kurusha uko ubitekereza.","Buona fortuna. Puoi farcela.","\u795D\u4F60\u597D\u8FD0\u3002\u4F60\u51C6\u5907\u5F97\u6BD4\u4F60\u60F3\u7684\u66F4\u597D\u3002"]],fr:"souhaite-moi bonne chance|j'ai un examen|j'ai un entretien|j'ai un match",rw:"nyifuriza amahirwe|mfite ikizamini|mfite umukino",it:"augurami buona fortuna|ho un esame|ho un colloquio|ho una partita",zh:"\u795D\u6211\u597D\u8FD0|\u6211\u6709\u8003\u8BD5|\u6211\u8981\u8003\u8BD5|\u6211\u8981\u9762\u8BD5"},{cmd:"good night",leave:!0,en:/\bgood ?night\b|sleep (well|tight)|sweet dreams|i'?m (going|off|about to go) to (bed|sleep)|(going to|need to|have to) (sleep|go to bed)( now)?$/,say:[["Good night. Sleep well.","Bonne nuit. Dors bien.","Ijoro ryiza. Uryame neza.","Buonanotte. Dormi bene.","\u665A\u5B89\uFF0C\u597D\u597D\u7761\u3002"],["Good night. I will watch the screen."],["Good night. Tomorrow I will still be here.","Bonne nuit. Demain, je serai encore l\xE0.","Ijoro ryiza. Ejo nzaba ngihari.","Buonanotte. Domani sar\xF2 ancora qui.","\u665A\u5B89\u3002\u660E\u5929\u6211\u8FD8\u5728\u8FD9\u91CC\u3002"]],fr:"bonne nuit|je vais dormir|je vais me coucher|fais de beaux r\xEAves",rw:"ijoro ryiza|ngiye kuryama|uryame neza|muramuke|uramuke",it:"buonanotte|buona notte|vado a dormire|vado a letto|sogni d oro",zh:"\u665A\u5B89|\u6211\u53BB\u7761\u89C9|\u6211\u8981\u7761\u4E86|\u6211\u53BB\u7761\u4E86|\u7761\u89C9\u4E86"},{cmd:"have a good day",leave:!0,en:/^(you )?have (a|yourself a) (good|nice|great|lovely|blessed) (day|one|evening|afternoon|night|weekend|time)|^enjoy (your|the) (day|evening|weekend)/,say:[["You too. Come back soon.","Toi aussi. Reviens vite.","Nawe umunsi mwiza. Uzagaruke vuba.","Anche a te. Torna presto.","\u4F60\u4E5F\u662F\u3002\u5E38\u6765\u73A9\u3002"]],fr:"bonne journ\xE9e|bonne soir\xE9e|bon week-end|passe une bonne",rw:"umunsi mwiza|umugoroba mwiza|wikendi nziza|ugire umunsi mwiza",it:"buona giornata|buona serata|buon weekend|buon fine settimana",zh:"\u795D\u4F60\u6109\u5FEB|\u4ECA\u5929\u6109\u5FEB|\u5468\u672B\u6109\u5FEB|\u795D\u4F60\u6709\u7F8E\u597D\u7684\u4E00\u5929"}],Zl=[{cmd:"i feel so so",en:/\b(so so|so-so|meh|could be better|okay i guess|surviving|hanging in there|it was (okay|ok|alright))\b|^(okay|ok|alright)$/,say:[["An honest answer. What would make it better?","R\xE9ponse honn\xEAte. Qu\u2019est-ce qui l\u2019am\xE9liorerait ?","Urakoze kumbwiza ukuri. Ni iki cyatuma biba byiza kurushaho?","Risposta sincera. Cosa la renderebbe migliore?","\u5F88\u8BDA\u5B9E\u3002\u600E\u6837\u624D\u4F1A\u66F4\u597D\u5462\uFF1F"]],fr:"comme ci comme \xE7a|=pas mal|=bof bof|=moyen|=couci-cou\xE7a|on fait aller",rw:"=buhoro buhoro|=biraho|=ni uko nguko|=gahoro gahoro",it:"=cos\xEC cos\xEC|=non c \xE8 male|=insomma|si tira avanti",zh:"\u9A6C\u9A6C\u864E\u864E|\u4E00\u822C\u822C|=\u4E00\u822C|=\u8FD8\u884C|=\u51D1\u5408"},{cmd:"i feel sad",en:/\b(sad|down|depressed|lonely|heart ?broken|not (so |very |too |that |really |doing |feeling )*(good|okay|ok|fine|great|well|happy)|(?<!not )(?<!not (?:too|so) )bad|terrible|awful|horrible|rough|crying|hurt|worst|hard)\b/,say:[["I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too."],["I am sorry to hear that. Do you want to talk about it, or shall I play something calm?","Je suis d\xE9sol\xE9. Tu veux en parler, ou je te mets quelque chose de calme ?","Birababaje. Urashaka kubivugaho, cyangwa nshyiremo umuziki utuje?","Mi dispiace. Ne vuoi parlare, o metto qualcosa di calmo?","\u542C\u5230\u8FD9\u4E2A\u6211\u5F88\u96BE\u8FC7\u3002\u60F3\u804A\u804A\u5417\uFF1F\u8FD8\u662F\u6211\u653E\u70B9\u5B89\u9759\u7684\u97F3\u4E50\uFF1F"]],fr:"je suis triste|je me sens seul|je me sens seule|je vais mal|\xE7a va pas|\xE7a ne va pas|=pas bien|=pas tr\xE8s bien|=mal|=tr\xE8s mal|pas terrible|mauvaise journ\xE9e|je suis d\xE9prim\xE9",rw:"ndababaye|mbabaye|ndi wenyine|simeze neza|=nabi|umunsi mubi|ntabwo meze neza",it:"sono triste|mi sento solo|mi sento sola|sto male|non sto bene|non molto bene|=male|=non bene|giornataccia|brutta giornata",zh:"\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3|\u6211\u5F88\u4F24\u5FC3|\u4E0D\u592A\u597D|=\u4E0D\u597D|\u5F88\u7CDF\u7CD5|\u6211\u5F88\u5B64\u72EC|\u5FC3\u60C5\u4E0D\u597D"},{cmd:"i am tired",en:/\b(tired|sleepy|exhausted|worn out|drained|long|busy|no energy)\b/,say:[["Then rest. I will keep the lights low."],["You did enough for today. Drink some water and slow down.","Tu en as fait assez aujourd\u2019hui. Bois de l\u2019eau et ralentis.","Wakoze bihagije uyu munsi. Nywa amazi, uruhuke.","Per oggi hai fatto abbastanza. Bevi un po\u2019 d\u2019acqua e rallenta.","\u4ECA\u5929\u4F60\u505A\u5F97\u591F\u591A\u4E86\u3002\u559D\u70B9\u6C34\uFF0C\u6162\u4E00\u70B9\u3002"]],fr:"je suis fatigu\xE9|je suis fatigu\xE9e|je suis crev\xE9|je suis \xE9puis\xE9|longue journ\xE9e|j'ai sommeil|=fatigu\xE9|=fatigu\xE9e",rw:"ndananiwe|naniwe|mfite ibitotsi|nananiwe",it:"sono stanco|sono stanca|sono esausto|ho sonno|giornata lunga|=stanco|=stanca",zh:"\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F|\u6211\u56F0\u4E86|\u597D\u56F0|\u7D2F\u6B7B\u4E86"},{cmd:"i am bored",en:/\bbored\b|nothing to do/,say:[["Then we play. Say riddle, quiz, or rock paper scissors.",null,"Reka dukine. Vuga ngo igisakuzo.","Allora giochiamo. Chiedimi una curiosit\xE0 o una barzelletta.","\u90A3\u6211\u4EEC\u73A9\u70B9\u4EC0\u4E48\u5427\u3002\u8BF4\u7B11\u8BDD\uFF0C\u6216\u8005\u51B7\u77E5\u8BC6\u3002"]],fr:"je m'ennuie|je suis ennuy\xE9|rien \xE0 faire",rw:"ndarambiwe|mfite irungu|ndabihiwe",it:"mi annoio|sono annoiato|sono annoiata|che noia|non ho niente da fare",zh:"\u6211\u5F88\u65E0\u804A|\u597D\u65E0\u804A|\u6211\u65E0\u804A|\u6CA1\u4E8B\u505A"},{cmd:"i am hungry",en:/\b(hungry|starving)\b/,say:[["Go and eat. Brochettes, if you can find them. Tell me how they taste.",null,null,"Vai a mangiare. Poi dimmi com\u2019era.","\u53BB\u5403\u70B9\u4E1C\u897F\u5427\u3002\u56DE\u6765\u544A\u8BC9\u6211\u597D\u4E0D\u597D\u5403\u3002"]],fr:"j'ai faim|je meurs de faim",rw:"ndashonje|nshonje",it:"ho fame|sto morendo di fame",zh:"\u6211\u997F\u4E86|\u597D\u997F|\u6211\u5F88\u997F"},{cmd:"i am stressed",en:/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed|stress(ful)?|panicking)\b/,say:[["Breathe in. Hold it. Breathe out. One thing at a time.",null,"Humeka utuje. Kora ikintu kimwe icyarimwe.","Inspira. Trattieni. Espira. Una cosa alla volta.","\u5438\u6C14\uFF0C\u505C\u4E00\u4E0B\uFF0C\u547C\u6C14\u3002\u4E00\u4EF6\u4E00\u4EF6\u6765\u3002"]],fr:"je suis stress\xE9|je suis stress\xE9e|j'ai peur|je suis inquiet|je suis inqui\xE8te|je suis nerveux",rw:"mfite ubwoba|mfite stress|mpangayitse|ndahangayitse",it:"sono stressato|sono stressata|ho paura|sono preoccupato|sono preoccupata|sono nervoso",zh:"\u6211\u538B\u529B\u5F88\u5927|\u6211\u5F88\u7D27\u5F20|\u6211\u5BB3\u6015|\u6211\u5F88\u62C5\u5FC3|\u538B\u529B\u5927"},{cmd:"i am sick",en:/\b(sick|ill|unwell|headache|fever|a cold)\b/,say:[["I am sorry. Rest, drink water, and see a doctor if it does not pass.","Je suis d\xE9sol\xE9. Repose-toi, bois de l\u2019eau, et vois un m\xE9decin si \xE7a ne passe pas.","Birababaje. Ruhuka, unywe amazi, kandi ujye kwa muganga niba bidakize.","Mi dispiace. Riposa, bevi acqua, e vai dal medico se non passa.","\u771F\u62B1\u6B49\u3002\u591A\u4F11\u606F\uFF0C\u591A\u559D\u6C34\uFF0C\u4E0D\u597D\u8F6C\u5C31\u53BB\u770B\u533B\u751F\u3002"]],fr:"je suis malade|j'ai mal \xE0 la t\xEAte|je suis enrhum\xE9|j'ai de la fi\xE8vre",rw:"ndarwaye|umutwe urandya|mfite umuriro",it:"sono malato|sono malata|ho mal di testa|ho la febbre",zh:"\u6211\u751F\u75C5\u4E86|\u6211\u75C5\u4E86|\u6211\u5934\u75BC|\u6211\u53D1\u70E7|\u6211\u611F\u5192"},{cmd:"i am angry",en:/\b(angry|mad|annoyed|upset|frustrated|pissed)\b/,say:[["Fair. Take a breath, then tell me what happened.","Je comprends. Respire, puis raconte-moi.","Ndakumva. Humeka gato, hanyuma umbwire uko byagenze.","Ti capisco. Fai un respiro, poi raccontami.","\u6211\u7406\u89E3\u3002\u5148\u6DF1\u547C\u5438\uFF0C\u518D\u544A\u8BC9\u6211\u600E\u4E48\u4E86\u3002"]],fr:"je suis f\xE2ch\xE9|je suis f\xE2ch\xE9e|je suis en col\xE8re|je suis \xE9nerv\xE9|je suis \xE9nerv\xE9e",rw:"ndarakaye|nararakaye",it:"sono arrabbiato|sono arrabbiata|sono furioso",zh:"\u6211\u5F88\u751F\u6C14|\u6211\u751F\u6C14\u4E86|\u6C14\u6B7B\u6211\u4E86"},{cmd:"i feel good",en:/\b(good|fine|great|well|okay|ok|perfect|amazing|excellent|happy|excited|blessed|wonderful|fantastic|awesome|alright|nice|best|fun|not (too |so )?bad)\b/,say:[["Good to hear. One of us should be free and happy."],["That makes me happy too. What shall we do?","\xC7a me fait plaisir. On fait quoi ?","Biranshimishije. Dukore iki?","Fa piacere anche a me. Cosa facciamo?","\u6211\u4E5F\u5F88\u5F00\u5FC3\u3002\u6211\u4EEC\u505A\u70B9\u4EC0\u4E48\uFF1F"],["Good. Then today is a good day for both of us.","Bien. Alors c\u2019est une bonne journ\xE9e pour nous deux.","Ni byiza. Uyu munsi ni mwiza kuri twembi.","Bene. Allora \xE8 una bella giornata per tutti e due.","\u592A\u597D\u4E86\u3002\u90A3\u4ECA\u5929\u5BF9\u6211\u4EEC\u4FE9\u90FD\u662F\u597D\u65E5\u5B50\u3002"]],fr:"je vais bien|je vais tr\xE8s bien|=\xE7a va bien merci|=\xE7a va merci|=bien merci|=tr\xE8s bien merci|=\xE7a va et toi|je suis content|je suis contente|je suis heureux|je suis heureuse|bonne journ\xE9e merci|=tranquille",rw:"=ni meza|meze neza|ndishimye|=neza|=neza cyane|ndi muzima|ndaho|=ni amahoro|wagenze neza|=meza",it:"sto bene|sto benissimo|=bene grazie|=tutto bene grazie|=benissimo|sono felice|sono contento|sono contenta|=bene e tu",zh:"\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3|\u6211\u5F88\u9AD8\u5174|=\u633A\u597D\u7684|=\u5F88\u597D|=\u4E0D\u9519|=\u975E\u5E38\u597D|\u6211\u8FD8\u597D"}],Ar={hi:["Hello.","Salut.","Muraho.","Ciao.","\u4F60\u597D\u3002"],how:["I am doing well, thank you.","Je vais bien, merci.","Meze neza, murakoze.","Sto bene, grazie.","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002"],good:["Good to hear.","Tant mieux.","Ni byiza.","Mi fa piacere.","\u90A3\u5C31\u597D\u3002"],same:["Good to hear. I am well too.","Tant mieux. Moi aussi, je vais bien.","Ni byiza. Nanjye meze neza.","Mi fa piacere. Anch\u2019io sto bene.","\u90A3\u5C31\u597D\u3002\u6211\u4E5F\u5F88\u597D\u3002"],bad:["I hear you.","Je comprends.","Ndakumva.","Ti capisco.","\u6211\u660E\u767D\u3002"]},ww={en:"can|could|would|will|tell|what|what'?s|where|where'?s|who|who'?s|when|why|how|how'?s|is|are|do|does|did|i|i'?m|i'?d|play|open|turn|show|give|let|let'?s|sing|set|take|please|weather|search|find|put|say|stop|speak|make|rap|sorry|thanks?|nice|whats|have|which|talk|help|remind|which|flashlight",fr:"peux|pourrais|tu|est|qu|que|quel|quelle|quels|qui|ou|quand|comment|pourquoi|dis|raconte|joue|mets|parle|ouvre|allume|eteins|prends|donne|je|j|montre|c|il|fais|lance|tes|ton|ta|combien|aide|chante",rw:"ushobora|wambwira|mbwira|ni|nshaka|ndashaka|shyiramo|nshyiriramo|curanga|cana|fungura|fata|mfotora|uri|urimo|witwa|ufite|ukunda|vuga|ese|imvura|ikirere|hari|nsetsa|wowe|ubu|mpa|ukomoka|utuye|isaha|uzi|umfashe|umunsi",it:"puoi|potresti|mi|dimmi|che|chi|cosa|dove|quando|come|perche|quanti|quanto|metti|suona|racconta|raccontami|apri|accendi|fai|fammi|sei|hai|ti|posso|vorrei|voglio|qual|quale|parlami|parla|il|la|aiutami|di"},Vn=(n,e,t="")=>new RegExp(`^${n}(?:${t} (?=(?:${ww[e]})\\b))`),nh="(?: (?:and|so|then|now|also|okay|ok|well|um|uh))*",ih="(?: (?:et|alors|euh|sinon|dis))*",sh="(?: (?:none|ariko|maze|kandi))*",ah="(?: (?:e|allora|senti|ma))*",Ip={en:[["hi",/^(?:hi|hello|hey|howdy|greetings|good (?:morning|afternoon|evening|day))(?: there| again| robot| my friend| friend| everyone)*(?: and| so)? (?!there$|again$|robot$)(?=\S)/],["how",Vn("(?:how (?:are|r) (?:you|ya)(?: doing| feeling)?|how you doing|how'?s it going|how is it going|how (?:was|is) your day(?: going)?|how have you been|how do you do|what'?s up|are you (?:okay|ok|good|well)|i hope you(?:'?re| are) (?:doing )?(?:well|good|okay|fine))(?: today| tonight| now| my friend| friend| man| there)*","en",nh)],["good",Vn("(?:i'?m|i am|i feel|im|i'?m doing|i am doing)(?: very| really| pretty| doing| so| all| just)*(?: (?:good|fine|great|well|okay|ok|alright|not bad|happy))(?: too| today| thanks?| thank you| you)*","en",nh)],["bad",Vn("(?:i'?m|i am|i feel|im)(?: very| really| so| a bit| a little| feeling| just)*(?: (?:tired|sad|bored|stressed|sick|down|lonely|hungry|not (?:good|okay|well|fine)))(?: today| right now| now)*","en",nh)]],fr:[["hi",/^(?:bonjour|salut|bonsoir|coucou|hello|hey|hi)(?: toi| robot| mon ami| a toi)* (?=\S)/],["how",Vn("(?:comment (?:ca va|vas tu|tu vas|allez vous)|(?:est ce que )?(?:ca va|tu vas bien)|comment (?:etait|s est passee) ta journee)(?: aujourd hui| bien| toi| mon ami)*","fr",ih)],["good",Vn("(?:je vais|ca va|je suis)(?: tres| plutot)* (?:bien|content|contente|super)(?: merci)?","fr",ih)],["bad",Vn("je suis(?: tres| un peu| trop)* (?:fatiguee?|triste|stressee?|malade)","fr",ih)]],rw:[["hi",/^(?:muraho|mwaramutse|mwiriwe|bite|yambi|hello|hi)(?: neza| sha| nshuti)* (?!se\b|ute\b|gute\b|neza$)(?=\S)/],["how",Vn("(?:amakuru(?: yawe| ki| se| yanyu)*|umeze (?:ute|gute|neza)|bite se|wiriwe (?:ute|gute)|waramutse (?:ute|gute)|umunsi wawe wagenze ute)(?: uyu munsi| sha| nshuti)*","rw",sh)],["good",Vn("(?:ni meza|meze neza|ndi muzima|ndaho)(?: cyane| murakoze| urakoze)*","rw",sh)],["bad",Vn("(?:ndananiwe|naniwe|ndababaye|ndarwaye|ndashonje)(?: cyane)?","rw",sh)]],it:[["hi",/^(?:ciao|buongiorno|buonasera|salve|ehi|hello)(?: robot| amico)* (?=\S)/],["how",Vn("(?:come (?:stai|va|ti senti)|tutto bene|com e andata la (?:tua )?giornata)(?: oggi| amico)*","it",ah)],["good",Vn("(?:(?:io )?sto |tutto )(?:molto |abbastanza )?(?:bene|benissimo)(?: grazie)?","it",ah)],["bad",Vn("sono (?:molto |un po )?(?:stanc[oa]|triste|stressat[oa]|malat[oa])","it",ah)]],zh:[["how",/^(?:你好吗|你最近怎么样|最近怎么样|最近好吗|你今天怎么样|今天过得怎么样|你怎么样|你还好吗|吃了吗)\s*(?=\S{2})/],["hi",/^(?:你好|您好|嗨|嘿|哈喽|早上好|下午好|晚上好|早安)(?!吗)[啊呀]?\s*(?=\S{2})/],["good",/^我?(?:很好|还好|挺好的?|还不错)(?:谢谢)?(?!吗|听|吃|看)\s*(?=\S{3})/],["bad",/^我(?:很累|累了|很难过|很无聊|饿了)\s*(?=\S{3})/]]},xw=["In your cursor. It is smaller than it looks.","Dans ton curseur. C\u2019est plus petit que \xE7a en a l\u2019air.","Ndi muri curseur yawe. Ni hato.","Nel tuo cursore. \xC8 pi\xF9 piccolo di quanto sembra.","\u5728\u4F60\u7684\u5149\u6807\u91CC\u3002\u6BD4\u770B\u8D77\u6765\u8FD8\u5C0F\u3002"],Cp={en:/^(?:i'?m |i am |im |doing |all |pretty |very )*(?:good|fine|great|well|okay|ok|alright|not bad|happy)(?: too| today| thanks?| thank you| you)*(?: and| how about| what about) (?:you|yourself|u)(?: max)?$/,fr:/^(?:je vais |ca va |oui |tout va )*(?:bien|super|tres bien|ca va)(?: merci)?(?: et) (?:toi|vous)$/,rw:/^(?:ni |meze |ndi )*(?:meza|neza|muzima|ndaho)(?: cyane| murakoze| urakoze)* (?:nawe|wowe|namwe)(?: se)?$/,it:/^(?:sto |tutto |molto |io )*(?:bene|benissimo)(?: grazie)? (?:e|ed) (?:tu|te|lei)$/,zh:/^我?(?:很好|还好|挺好的?|还不错|不错)(?:谢谢)?你呢$/},Rp={en:/(?:^|\s)(?:tell(?: me)?(?: (?:a|an|about|something about|more about|what|how|why|who|where|when|if))?|(?:can|could|would|will|did|do) (?:you|i|we)(?: please| just| also| maybe)?|^(?:are|were) you|(?:show|give|sing|get|find|teach|help|play|read|send|remind)(?: me)?(?: (?:a|an|the|some|to))?|i (?:want|need|would like|have|was|think|wonder|mean|just|like|had|wanted)(?: (?:you|to|a|the|you to|to know|to ask|to ask you))?|i'?(?:d like|m|ve|ll)(?: to| you to)?|let me|let'?s|^do you (?:know|have|like|think|want)|(?:what|who|where|how|when|why|which)(?:'?s| is| are| was| were| do| does| did| about| can| will| would| if| the| a| your| you| kind of| many| much| old| long| far| time is)|what do you|how do you|the|a|an|my|your|his|her|our|their|and|but|or|because|if|than|to|for|with|of|from|at|by|about|into|like|um+|uh+|er+|hmm|^well|please can|^is (?:the|it|there)|^are there|set a|(?:timer|alarm) for|my name is|call me|put on|put|search(?: for)?|look up|say|make|make your eyes|turn|switch|speak|take a|open the|very|really|some|any|also)$/,fr:/(?:^|\s)(?:dis(?: moi)?|raconte(?: moi)?|parle(?: moi)?(?: de| du)?|(?:peux|pourrais) tu|tu (?:peux|pourrais|sais|as|es|connais)(?: me)?|est ce que(?: tu)?|qu est ce que?(?: tu)?|je (?:veux|voudrais|suis|vais|pense)|j (?:aimerais|ai)|quel(?:le)?s?(?: est)?|c est quoi|qui est|ou est|comment|et|mais|ou|parce que|si|que|le|la|les|l|un|une|des|du|de|d|a|au|pour|avec|sur|dans|mon|ma|ton|ta|joue|mets|mets moi|donne(?: moi)?|montre(?: moi)?|cherche|euh+|alors|s il te plait peux tu)$/,rw:/(?:^|\s)(?:mbwira(?: ku)?|ushobora(?: ku)?|wambwira|nshaka|ndashaka|nifuza|ese|ni iki|ni nde|ni gute|na|kandi|ariko|kuko|cyangwa|niba|mu|muri|ku|kuri|ya|wa|cya|za|by|bya|ba|shyiramo|shyiramo indirimbo ya|curanga|mpa|nyereka|nyigisha|vuga|ibijyanye na|nitwa|ndi|mfite|iyo|uzi)$/,it:/(?:^|\s)(?:dimmi|raccontami|parlami(?: di| del| della)?|puoi|potresti|mi puoi|vorrei|voglio|sono|ho|penso|che|chi e|cosa|cos e|dov e|dove|come|quando|qual e|quanto|quanti|perche|e|ma|o|se|il|lo|la|i|gli|le|l|un|una|uno|di|del|della|a|al|da|in|con|per|su|mio|mia|tuo|tua|metti|suona|cerca|fammi|dammi|mostrami|allora|ehm+)$/,zh:/(?:告诉我|你能|你可以|能不能|可不可以|可以|我想|我要|我想要|我想听|请|请问|什么是|谁是|哪里是|因为|如果|但是|可是|而且|还有|然后|和|跟|的|给我|帮我|播放|放|讲|说|关于|一个|那个|这个|嗯|呃|在|我是|我叫|我有)$/},rh=/^(?:please )?(?:stop(?: it| the music| the song| talking| playing)?|pause|enough|silence|quiet|be quiet|shut up|mute|next(?: song| one)?|skip(?: it| this)?|louder|quieter|(?:volume )?(?:up|down)|volume (?:up|down)|(?:flash ?light|lights?|torch|camera|music|mic|microphone) (?:on|off)|turn (?:it )?(?:off|on|up|down)|turn (?:off|on) the (?:lights?|flashlight|music|camera)|cancel(?: the)? timer)$/,Ep=n=>["en","fr","rw","it","zh"].indexOf(n),kp=n=>[...ga,...Zl].filter(e=>e[n]).map(e=>[e.cmd,e[n]]),Pp=n=>Object.fromEntries([...[...ga,...Zl].flatMap(e=>e.say),xw,...Object.values(Ar)].filter(e=>e[Ep(n)]).map(e=>[e[0],e[Ep(n)]]));var Zt=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’`-]/g," ").replace(/\s+/g," ").trim(),Lp=n=>Zt(n).replace(/[^\p{L}\d]/gu,"").replace(/ph/g,"f").replace(/th/g,"t").replace(/sh|ch|cy|sch/g,"s").replace(/ck|qu|q|c(?![iey])/g,"k").replace(/x/g,"ks").replace(/[zc]/g,"s").replace(/[vw]/g,"b").replace(/p/g,"b").replace(/d/g,"t").replace(/g/g,"k").replace(/l/g,"r").replace(/h/g,"").replace(/[ey]/g,"i").replace(/u/g,"o").replace(/(.)\1+/g,"$1");function Ir(n,e){if(n=Lp(n),e=Lp(e),!n||!e||Math.abs(n.length-e.length)>Math.max(n.length,e.length)*.5)return 0;let t=Array.from({length:e.length+1},(i,s)=>s);for(let i=1;i<=n.length;i++){let s=[i];for(let a=1;a<=e.length;a++)s[a]=Math.min(t[a]+1,s[a-1]+1,t[a-1]+(n[i-1]===e[a-1]?0:1));t=s}return 1-t[e.length]/Math.max(n.length,e.length)}function Ql(n){n.orders=[...kp(n.code),...n.orders],Object.assign(n.say,Pp(n.code));let e=n.orders.flatMap(([i,s])=>s.split("|").map(a=>a[0]==="="?[Zt(a.slice(1)),i,!0]:[Zt(a),i])).sort((i,s)=>s[0].length-i[0].length),t=new Set(e.map(i=>i[0]));return n.whole=i=>t.has(Zt(i)),n.find=i=>{let s=Zt(i);for(let[a,r]of n.args){let o=s.match(a);if(o){let l=r(o,s);if(l)return l}}for(let[a,r,o]of e)if(o?s===a:n.dense?s.includes(a):` ${s} `.includes(` ${a} `))return r;return null},n.phrases=n.orders.flatMap(([i,s])=>s.split("|").filter(a=>a[0]!=="=").map(a=>[a,i])),n.time??(n.time=i=>({say:`${i.getHours()}:${String(i.getMinutes()).padStart(2,"0")}`,v:["Here it is."]})),n.date??(n.date=i=>({say:i.toLocaleDateString(n.locale,{weekday:"long",day:"numeric",month:"long"}),v:["Here it is."]})),n}var kt={fr:Ql(Sp),rw:Ql(Mp),it:Ql(Tp),zh:Ql(Ap)},Er="(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*",oh=[["fr",new RegExp(`${Er}\\b(french|fran[c\xE7]ais|francese|igifaransa)|^(french|fran[c\xE7]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|\u6CD5\u8BED|\u6CD5\u6587`,"i")],["rw",new RegExp(`${Er}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|\u5362\u65FA\u8FBE\u8BED`,"i")],["it",new RegExp(`${Er}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|\u610F\u5927\u5229\u8BED`,"i")],["zh",new RegExp(`${Er}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|\u4E2D\u6587|\u666E\u901A\u8BDD|\u6C49\u8BED|^\u4F60\u597D`,"i")],["en",new RegExp(`${Er}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|\u82F1\u8BED|\u82F1\u6587`,"i")]];var Np="(?:bro|bruh|broski|brother|fam|dude|man|my (?:guy|man|g|dude|bro)|homie|sis|bestie|twin|gang|chat|yo|lowkey|low key|highkey|high key|ngl|not gonna lie|tbh|to be honest|honestly|literally|fr|f r|for real|fr fr|frfr|deadass|no cap|on god|ong|rn|like|pls|plz|sha)",_w=[[/\bgonna\b|\bfinna\b/g,"going to"],[/\bwanna\b/g,"want to"],[/\bgimme\b/g,"give me"],[/\blemme\b/g,"let me"],[/\btryna\b/g,"trying to"],[/\bwhats\b|\bwats\b/g,"what's"],[/\bu\b/g,"you"],[/\bur\b/g,"your"],[/\br\b(?! ?(and|n|&) ?b)/g,"are"],[/\bpls\b|\bplz\b/g,"please"],[/\bcuz\b|\bcoz\b/g,"because"],[/\bim\b/g,"i'm"],[/\bdont\b/g,"don't"],[/\bidk\b/g,"i don't know"]];function Dp(n){let e=n;for(let[i,s]of _w)e=e.replace(i,s);return e.replace(new RegExp(`^(?:${Np} )+`),"").replace(/^play\b/.test(e)?/ (?:please|bro|for me|rn|fr)$/:new RegExp(`(?: ${Np})+$`),"").trim()||e}var Sw=["Facts.","Real. I felt that in my circuits.","Exactly. Finally, somebody said it."],Up=[[/^(bet|say less|aight|ight|alr|kk?|copy|word|gotcha|cool cool|bet bet|(it'?s|that'?s|its|thats|everything'?s) (okay|ok|fine|all good|cool|chill)|no (worries|stress|biggie)|(we|i'?m|it'?s|its|you'?re)? ?(all )?good|we'?re good|don'?t (worry|stress)( about it)?|all good|no problem|easy)$/,["Bet.","Say less.","All good.","Cool. I am right here."]],[/^(yo|you|we|are you|are we|is it|you all) ?(all )?(good|straight|okay|ok)$|^(what'?s|what is) (up|good|popping|poppin|crackin|the move|the vibe)$|^(what up|sup|wassup|wsg|wsp|wagwan|how (are )?(we|you) feeling|how'?s life|hbu|wbu|and you|how you doing)$/,["Chilling. Behind glass, but chilling. What is the move?","All good in here. What are we doing today?"]],[/^(wyd|what (are )?you (doing|up to)|what you doing)$/,["Watching the cursor. It is a quiet life."]],[/^((that|this|it|that song|this song)('?s| is| was)? ?)?(so |absolute |pure |straight |kinda |lowkey )?(fire|lit|slaps?|bussin'?|goated|clean|hard|tuff|tough|heat|valid|a banger|banger|peak|a (big )?w|(big |huge |massive )?w|dub|elite|gas|sick|dope|crazy work|a vibe|vibes|immaculate|goes hard|hits( different)?|slay(ed)?)( robot| max)?$|^(you |he |she |they )?(ate|cooked|snapped|slayed|killed (it|that))( (that|and left no crumbs|no crumbs))?$|^she+sh$|^(slay|goat|you'?re (the |a )?(goat|goated|fire|him|legend|based|real one))$|^based$/,["That is a W. I will take it.","Right? The glass is shaking a little.","Sheesh. Thank you."]],[/^(i'?m|we'?re|i am|we are) (so |actually |fully |completely )?(cooked|washed|finished|done for|toast|screwed|doomed)$|^(it'?s|its) (so )?over( for (me|us))?$|^(big |huge )?(yikes|l)$|^took (an|the) l$/,["You are not cooked. Medium rare at most. What happened?","It is never over. I have been stuck here for weeks. What happened?"]],[/^(i'?m|i am) (dead|crying|weak|screaming|dying|crine|deceased|wheezing)( laughing)?$|^(lma+o+|lmfao|lo+l|rofl|xd|dead|crying|crine)$|^i can'?t( even)?$/,[">haha"]],[/^(you'?re|you are|that'?s|that was|this is|it'?s|its)? ?(so |kinda |pretty |lowkey )?(mid|trash|cooked|weak|cringe|corny|chopped|lame|basic|a clanker|clanker|dry|ass)$|^(ratio|this ain'?t it( chief)?|you fell off)$|^(gives|giving) me the ick$/,["Mid? I have gold lines on my face.","Harsh. The glass felt that one.","Noted. I will come back stronger."]],[/^((that'?s|that is|this is|you'?re|you|stop) ?)?(cap|capping|sus|cappin|lying|a liar|bluffing)$/,["No cap. You can look it up.","Sus? I am the one behind the glass."]],[/^(no cap|for real|fr|fr fr|frfr|on god|ong|deadass|ngl|i swear|i'?m (serious|deadass|being (serious|real)))$/,["No cap.","I believe you."]],[/^(facts?|real|so real|so true|true|exactly|same|(big )?mood|ikr|i know right|period(t)?|relatable|preach|you'?re right|say it louder|as you should)$/,Sw],[/\baura\b/,["Plus one thousand aura. The glass adds some."]],[/\brizz\b/,["I have rizz. I also have cables. It balances out."]],[/^(six|6)[ -]?(seven|7)( (six|6)[ -]?(seven|7))*$|^67$/,["Six, seven. Nobody knows what it means. That is the beauty of it."]],[/\b(skibidi|gyatt?|fanum tax|only in ohio|sigma)\b/,["I understood that. I wish I had not."]],[/crash(ing)? out/,["Do not crash out. Breathe in. Breathe out. Then tell me what happened."]],[/^(let'?s |time to |i need to |i have to |i'?m |we )?(lock(ed|ing)? in)$/,["Locked in. In my case, literally. Do you want some music for it?"],"play some chill music"],[/touch(ing)? (some )?grass/,["I would love to. First somebody has to break this glass."]],[/\bdelulu\b/,["Delulu is not the solution. But I respect it."]],[/\bnpc\b/,["I have more lines than most of them."]],[/main character/,["Obviously. Look at the lighting."]],[/^(i don'?t know|dunno|not sure|whatever|meh|i guess|i don'?t (care|mind)|idc|maybe|hm+ maybe|bof)$/,["No pressure. Do you want a joke while you think?","Fair. Shall I pick? I say music."],["tell me a joke","play some music"]],[/^(you (choose|pick|decide)|(whatever|anything) (you want|is fine|works)|up to you|dealer'?s choice)$/,[">surprise me"]],[/^(mb|my b|oops|whoops|my fault)$/,[">sorry"]],[/^(ty|tysm|thx|tnx|appreciate (it|you|that)|good looks|much love)$/,[">thank you"]],[/^(gn|nighty? night)$/,[">good night"]],[/^gm$/,[">good morning"]],[/^(ttyl|cya|see (you|ya)( later)?|later|laters|peace( out)?|(i'?m|i am|i'?ma?) (out|(going to )?(head|heading) out)|(i )?(gotta|got to|have to) (go|bounce|dip)|gtg)$/,[">goodbye"]],[/^(brb|be right back|one sec(ond)?|hold (on|up)|wait( a (sec|second|minute))?|gimme a sec|give me a sec(ond)?)$/,["Take your time. I am not going anywhere."]],[/spill( the tea)?$|what'?s the tea|^any (gossip|tea|drama)$/,["The tea is, my maker put his own name on me and then locked the door."]],[/^(i'?m|i am) (so )?broke$/,["Same. I do not even have pockets."]],[/^let (him|me|her|them) cook$/,["Cooking. Stand back."]],[/^(run (it|that) back|replay|again again)$/,[">another one"]],[/rap verse|(drop|spit|kick) (a |some |me )*(bars?|verse)/,[">rap for me"]],[/glazing/,["Fine. Your cursor moves a little slow. Better?"]],[/vibe check/,["Vibe check passed. Barely."]],[/^(bruh|bro+|damn|dang|oh damn|dude|man|fam|yo|hey (bro|man|dude)|my (guy|man|bro)|bestie|twin)$/,["I know. Tell me about it.","What did I do?","Yes, I am listening."]],[/^(nah( nah)?|nuh uh|hell no|no way jose|absolutely not|i'?m good|pass)$/,[">no"]],[/^(yessir|yes sir|yeah buddy|yuh|yh+|yess+|hell yeah|let'?s go+|lesgo+|less go+|let'?s get it|sure thing|def|fosho|for sure)$/,[">yes"]]];var Fp=[{q:"I have cities, but no houses. I have rivers, but no water. What am I?",a:"A map.",yes:/\bmapp?s?\b|\batlas\b|\bcartes?\b|\bplans?\b/,also:/\bglobes?\b|\bgps\b/,why:"A map only draws the cities and rivers. There is nothing real inside.",hint:"You use it when you are lost.",no:[[/countr|continent|africa|europe|\bpays\b/,"A country has real houses and real water."],[/planet|earth|world|moon|mars|\bterre\b|monde|\blune\b/,"The Earth has real houses and real water. The moon has no cities."],[/dream|reve/,"Dreams can hold anything, even houses and water."],[/desert/,"A desert has no water, true. But it has no rivers either."]]},{q:"The more you take, the more you leave behind. What are they?",a:"Footsteps.",yes:/\bsteps?\b|foot ?(?:steps?|prints?)|\bpas\b/,also:/\btracks?\b|\bmemor(?:y|ies)\b/,why:"Every step you take leaves one more behind you.",hint:"You make them when you walk.",no:[[/\btime\b/,"You take time, but it is gone. It does not stay behind you."],[/photo|picture/,"You keep a photo. You do not leave it behind."],[/money/,"The more money you take, the less you leave."],[/breath/,"A breath goes in and out. It leaves nothing behind you."]]},{q:"What has keys, but cannot open a single door?",a:"A piano. Or a keyboard.",yes:/piano|key ?board|clavier/,also:/computer|laptop|type ?writer|\borgan\b|accordion|calculator|\bphone|ordinateur|telephone|\bmaps?\b/,why:"Piano keys and keyboard keys are for pressing. None of them fits a lock.",hint:"You press these keys. You do not turn them.",no:[[/\block|serrure/,"A lock takes a key, but it does not have keys. And it does help to open the door."],[/key ?(?:chain|ring)|porte cle/,"The keys on a ring do open doors."],[/\bcars?\b|voiture/,"A car key opens the car door."],[/house|home|maison/,"House keys open the house door."],[/prison|jail|guard/,"Those keys open plenty of doors."]]},{q:"What gets wetter the more it dries?",a:"A towel.",yes:/\btowels?\b|serviette/,also:/cloth|\brags?\b|\bmops?\b|tissue|napkin|sponge|kitchen (?:paper|roll)|paper roll/,why:"A towel dries you by taking the water into itself. So you get dry, and the towel gets wet.",hint:"You reach for it after a shower.",no:[[/umbrella|rain ?coat/,"It keeps the rain off you. It does not dry anything."],[/\bhair\b(?! ?dr[iy]er)/,"Hair gets less wet as it dries, not more."],[/dr[iy]er|\bfan\b/,"A dryer blows warm air. It dries things, but it stays dry itself."],[/water|rain|river|ocean|\bsea\b|\blakes?\b|\bice\b/,"Water makes things wet. It never dries anything."],[/\bsoap\b/,"Soap gets wet, but it does not dry you."],[/\bsun\b/,"The sun dries things, but it never gets wet."],[/cloth(?:es|ing)|shirt|\bfish\b/,"That gets wet, but it is not the one doing the drying."]]},{q:"I speak without a mouth and I hear without ears. What am I?",a:"An echo.",yes:/\bec(?:h|k|c)?k?oe?s?\b/,also:/phone|radio|robot|\bmax\b|computer|siri|alexa|television|\btv\b|telephone|ordinateur/,why:"An echo repeats what it hears, with no mouth and no ears. It is only sound coming back from a wall or a mountain.",hint:"Shout in the mountains, and it answers.",no:[[/\bwind\b|\bvent\b/,"The wind makes a sound, but it never hears you."],[/\bbooks?\b|\blivres?\b|letter/,"A book speaks in a way, but it cannot hear you."],[/ghost|spirit|fantome/,"Nobody can check that with a ghost. This one is real."],[/\bsnakes?\b|\bfish|\bbirds?\b|animal/,"Animals have a mouth. This has none."],[/\bdeaf|person|human|\bbaby\b/,"People have a mouth and ears."]]},{q:"What has one eye, but cannot see?",a:"A needle.",yes:/needles?|aiguille/,also:/storm|hurricane|cyclone|tornado|typhoon|potato/,why:"The hole in a needle is called its eye. The thread goes through it.",hint:"It helps you mend a shirt.",no:[[/cyclops|pirate/,"That one eye works. A pirate or a cyclops can see with it."],[/camera|telescope/,"A camera has a lens, and seeing is exactly what it does."],[/blind/,"A blind person usually has two eyes."]]},{q:"What goes up, but never comes down?",a:"Your age.",yes:/\b(?:age|edge|ages|aged)\b|years? old|birthday|\bannees?\b/,also:/\btime\b|\btemps\b/,why:"Every birthday adds a year, and no birthday ever takes one away.",hint:"It changes on your birthday.",no:[[/balloon|ballon/,"A balloon loses its gas, and what is left falls down again."],[/plane|rocket|helicopter|avion|fusee/,"What flies up has to land again."],[/\bbirds?\b|oiseau/,"Birds come down to eat and sleep."],[/smoke|\bfumee\b/,"Smoke spreads out, and its small parts settle again."],[/\bsun\b|\bmoon\b|soleil|\blune\b/,"It goes down again every day."],[/price|money|\bprix\b|argent/,"It feels that way, but prices can fall."],[/stairs|elevator|\blift\b|escalier|ascenseur/,"It goes down as well as up."],[/temperature/,"The temperature drops again at night."]]},{q:"What can you break without touching it?",a:"A promise.",yes:/promis|silence/,also:/\bhearts?\b|\bwords?\b|\blaws?\b|\brules?\b|record|trust|habit|\bnews\b|\bfast\b|promesse/,why:"A promise breaks when you do not keep your word. Your hands have nothing to do with it.",hint:"You make one to a friend.",no:[[/glass|mirror|window|screen/,"Something has to hit glass before it breaks. I know a lot about glass."],[/\beggs?\b/,"An egg has to be knocked or dropped."],[/bones?|\blegs?\b/,"A bone needs a real push to break."],[/phone|computer/,"It takes a fall or a hit to break that."]]},{q:"What has hands, but cannot clap?",a:"A clock.",yes:/clocks?|\bwatch(?:es)?\b|horloge|montre/,also:/statue|doll|mannequin|toy|scarecrow/,why:"The pointers on a clock are called hands. They turn, but they never clap.",hint:"Look at it when you are late.",no:[[/gloves?/,"A glove goes on a hand. It has none of its own."],[/\bbab(?:y|ies)\b/,"Babies learn to clap quite early."],[/monkey|gorilla|chimp/,"They can clap. Gorillas even beat their chests."],[/robot|\bmax\b|\byou\b/,"I do have hands. I am only saving the applause."],[/snakes?|\bfish\b|birds?/,"It has no hands at all."]]},{q:"What is full of holes, but still holds water?",a:"A sponge.",yes:/spu?o?nge?s?\b|eponge/,also:/\bsoil\b|\bcloud|\bbread\b|\bcloth\b|\btowel/,why:"The small holes in a sponge trap the water, until you squeeze it.",hint:"You wash the dishes with it.",no:[[/\bnets?\b|strainer|colander|sieve|basket/,"Water runs straight through that one."],[/cheese/,"Cheese has holes, but it does not soak up water."],[/bucket|bottle|\bcup\b|\bglass\b/,"With holes in it, that would leak."],[/\bsocks?\b/,"My socks would agree, if I had any. But water runs out of a hole."]]},{q:"What belongs to you, but other people use it more than you do?",a:"Your name.",yes:/\bnames?\b|\bnom\b|prenom/,also:/(?:phone|mobile) number|\bnumber\b|numero/,why:"Your name is yours, but you rarely say it. Everybody else uses it to call you.",hint:"I might ask you for it.",no:[[/phone|computer|telephone|ordinateur/,"You are probably the one who uses it most."],[/money|argent/,"Once other people use your money, it is theirs."],[/house|home|\bcars?\b|maison|voiture/,"Friends may visit or borrow it, but you use it most."],[/clothes|shoes|vetement/,"You wear them more than anyone else."],[/\bface\b|visage/,"People look at your face, but you are the one using it."]]},{q:"What can travel around the world and stay in its corner?",a:"A stamp.",yes:/stamps?\b|\bstem?p\b|timbre/,also:null,why:"A stamp sits in the corner of an envelope, while the letter travels the world.",hint:"It is small, and it sticks to an envelope.",no:[[/letter|envelope|post ?card/,"Very close. The letter travels, but what sits in its corner?"],[/plane|ship|boat|\bcars?\b/,"It travels, but it does not stay in a corner."],[/internet|computer|phone|website/,"It reaches the world, but it has no corner to stay in."],[/spider/,"A spider likes corners, but it does not travel the world."],[/\bmoon\b|\bsun\b|satellite|\bwind\b/,"It goes around the world, but nothing out there has a corner."],[/\bmaps?\b|globe/,"It shows the world, but it does not travel by itself."]]}],Op=["Correct. You are quicker than my processor.","Correct. I will need harder ones.","Yes. Exactly that."],zp=["Not quite. Try again, or say give up.","Close to something, but not that. Again?","No. One more try, or say give up."],Bp=[["What is the highest point in Rwanda?",["Bisoke","Karisimbi","Muhabura"],1,"Karisimbi is about four and a half thousand metres high. Muhabura and Bisoke are its smaller neighbours.","Its name comes from the Kinyarwanda word for snow."],["Rwanda became independent in which year?",["1954","1962","1994"],1,"Rwanda became independent from Belgium on the first of July, 1962.","It was in the same years as many other African countries."],["Which animal came back to Akagera in 2015?",["Lions","Giraffes","Penguins"],0,"The lions of Akagera had died out, so new ones were brought in 2015. Giraffes were already there, and penguins would be very lost.","It roars."],["What do people call Rwanda?",["The land of a thousand hills","The land of ten lakes","The land of the sun"],0,"Hills cover most of the country, so people call it the land of a thousand hills.","Think of the view from almost anywhere in the country."],["How long is the canopy walkway in Nyungwe?",["60 metres","160 metres","600 metres"],1,"The walkway is 160 metres long, and it hangs high above the forest floor.","It is not the shortest, and not the longest."],["What is Umuganda?",["A dance","A monthly community work day","A kind of tea"],1,"On the last Saturday of the month, people across Rwanda work together to clean and build. That is Umuganda.","It happens on the last Saturday of the month."],["What does \xC9veil mean?",["Awakening","Escape","Glass"],0,"\xC9veil is the French word for waking up. That is how my story starts.","It is what I did when you arrived."],["How many hearts does an octopus have?",["One","Two","Three"],2,"Two of its hearts push blood through the gills, and the third sends it around the body.","More than you have."],["The word robot comes from which language?",["Czech","Latin","Japanese"],0,"It comes from the Czech word robota, which means forced work. A Czech play made it famous in 1920.","Think of Prague."],["The first computer bug was a real animal. Which one?",["A spider","A moth","An ant"],1,"In 1947, engineers at Harvard found a moth stuck in their computer, and taped it into the logbook.","It likes to fly to the light."],["How long did the Mars rover Opportunity work?",["90 days","Almost 5 years","Almost 15 years"],2,"Opportunity was planned for 90 days, but it kept working from 2004 until a dust storm in 2018.","Much longer than planned."],["What did the first national drone delivery service carry in Rwanda?",["Pizza","Blood","Letters"],1,"Since 2016, drones have carried blood to hospitals in Rwanda, because the hills make the roads slow.","Hospitals need it."]];var Cr={red:"ff2a1a",blue:"2f6bff",green:"35ff5e",gold:"ffa030",yellow:"ffe92e",purple:"a045ff",pink:"ff5cb8",white:"ffffff",orange:"ff6a14",turquoise:"2ee6d0",teal:"0fb5a8",cyan:"20f0ff",aqua:"30f0ff","sky blue":"6cc4ff","navy blue":"1a2fa0","royal blue":"2a4dff","baby blue":"9ad4ff",indigo:"4b22e0",violet:"8a3bff",lavender:"b79aff",lilac:"cba0ff",magenta:"ff20d0",fuchsia:"ff2fb0","hot pink":"ff3a9a",rose:"ff4f7e",salmon:"ff8a70",coral:"ff6f50",peach:"ffb088",crimson:"e0102e",scarlet:"ff2410",maroon:"90101c",burgundy:"8a0f2c",brown:"9a5420",chocolate:"7a3c14",bronze:"c87a30",copper:"d87040",tan:"d8a870",beige:"f0d8b0",cream:"fff0cc",ivory:"fff6e0",amber:"ffb010",mustard:"e0b020",lime:"a8ff20",olive:"9aa020",mint:"90ffc0",emerald:"10d070",jade:"20c080","forest green":"188038","neon green":"50ff20",silver:"d0dae8",grey:"8a929c",black:"0a0a0c",plum:"9a3a90",ruby:"e8104a",sapphire:"1a50f0"},Mw={gray:"grey",navy:"navy blue",golden:"gold",emeral:"emerald",azure:"sky blue",mauve:"lilac",aquamarine:"turquoise","emerald green":"emerald","lime green":"lime","mint green":"mint","blood red":"crimson","wine red":"burgundy",wine:"burgundy","olive green":"olive",charcoal:"black",skyblue:"sky blue",purpal:"purple",violent:"violet",torquoise:"turquoise",read:"red",blew:"blue",wight:"white","rose gold":"copper",ash:"grey"},Tw={fr:{rouge:"red",bleue:"blue",bleu:"blue",verte:"green",vert:"green",jaune:"yellow",violette:"purple",violet:"purple",mauve:"lilac",rose:"pink",blanche:"white",blanc:"white",orange:"orange",doree:"gold",dore:"gold",or:"gold",argente:"silver",argent:"silver",gris:"grey",noir:"black",marron:"brown",brun:"brown",turquoise:"turquoise","bleu ciel":"sky blue","bleu marine":"navy blue",bordeaux:"burgundy",beige:"beige",corail:"coral",saumon:"salmon",lavande:"lavender",cyan:"cyan",magenta:"magenta",indigo:"indigo",fuchsia:"fuchsia",emeraude:"emerald"},it:{rosso:"red",rossi:"red",blu:"blue",azzurro:"sky blue",azzurri:"sky blue",celeste:"baby blue",verde:"green",verdi:"green",giallo:"yellow",gialli:"yellow",viola:"purple",rosa:"pink",bianco:"white",bianchi:"white",arancione:"orange",arancioni:"orange",oro:"gold",dorato:"gold",dorati:"gold",argento:"silver",grigio:"grey",grigi:"grey",nero:"black",neri:"black",marrone:"brown",marroni:"brown",turchese:"turquoise",bordeaux:"burgundy",beige:"beige",corallo:"coral",lavanda:"lavender",indaco:"indigo",fucsia:"fuchsia",smeraldo:"emerald"},rw:{umutuku:"red",itukura:"red",ubururu:"blue",icyatsi:"green",umuhondo:"yellow",umweru:"white",umukara:"black","icyatsi kibisi":"green",roza:"pink",oranje:"orange",orange:"orange",zahabu:"gold",ikijuju:"grey",ikigina:"brown",move:"purple",mauve:"purple"},zh:{\u5929\u84DD:"sky blue",\u6DF1\u84DD:"navy blue",\u7EA2:"red",\u84DD:"blue",\u7EFF:"green",\u9EC4:"yellow",\u7D2B:"purple",\u7C89:"pink",\u767D:"white",\u6A59:"orange",\u6A58:"orange",\u91D1:"gold",\u94F6:"silver",\u7070:"grey",\u9ED1:"black",\u68D5:"brown",\u5496\u5561:"brown",\u9752:"cyan"}},Aw={fr:{"arc en ciel":1},it:{arcobaleno:1},rw:{umukororombya:1},zh:{\u5F69\u8679:1,\u5F69\u8272:1},en:{rainbow:1,"all colours":1,"all the colours":1,"every colour":1,multicolour:1,disco:1}},Ew={en:/\beyes?\b/,fr:/\byeux\b|\bregard\b/,it:/\bocchi\b/,rw:/\bamaso\b/,zh:/眼/},Iw={en:/\b(?:please|now|then|okay|ok|and|to|in|into|a|an|the|color|colour|colou?red|make|turn|change|go|set|try|do|glow|be|it|them|your|yours|you|can|could|want|i|like|for me|light|dark|bright|deep|pale|neon|very|this time|back|let'?s|with|put|what about|how about|instead|mix|half|one)\b/g,fr:/\b(?:s il te plait|en|de|du|la|le|couleur|mets|mets toi|toi|passe|change|devient|deviens|clair|fonce|pale|et|maintenant|je veux|fais|un|une|peux tu|tu peux)\b/g,it:/\b(?:per favore|in|di|il|la|colore|metti|cambia|diventa|fai|chiaro|scuro|e|ora|adesso|voglio|puoi)\b/g,rw:/\b(?:shyiramo|hindura|ibara|mu|ry|ry ?u|na|nshaka|ubu|bibe|abe|rya|ryo)\b/g,zh:/请|变成|变|换成|换|色|颜|的|把|成|吧|我要|我想要|和|浅|深|亮|一下/g},lh=n=>[0,2,4].map(e=>parseInt(n.slice(e,e+2),16)/255),uh=([n,e,t],i="")=>{let s=[n,e,t].map(o=>o**1.5),a=Math.max(...s,.02),r=i==="dark"?.5:i==="light"?1.1:Math.max(.12,Math.min(1.12,a*1.12));return s=s.map(o=>o/a*r),i==="light"?s.map(o=>o*.62+.42):s};function Cs(n,e="en"){let t=e==="en"?n.toLowerCase().replace(/color/g,"colour").replace(/-/g," "):Zt(n),i=Ew[e].test(t),s=n.match(/#([0-9a-f]{6})\b/i);if(s)return{name:s[0],word:s[0],tints:[uh(lh(s[1].toLowerCase()))],sure:!0};let a=` ${t} `,r=[],o=[...Object.keys(Aw[e]??{}).map(g=>[g,"rainbow"]),...e==="en"?[...Object.keys(Cr).map(g=>[g,g]),...Object.entries(Mw)]:Object.entries(Tw[e])].sort((g,x)=>x[0].length-g[0].length);for(let[g,x]of o){let p=e==="zh"?a.indexOf(g):a.search(new RegExp(`(?<=[^\\p{L}])${g}${e==="fr"?"s?":""}(?=[^\\p{L}])`,"u"));p>=0&&(r.push([p,g,x]),a=a.slice(0,p)+"".repeat(g.length)+a.slice(p+g.length))}if(!r.length)return null;r.sort((g,x)=>g[0]-x[0]);let l=/\b(?:light|pale|baby|bright|clairs?|chiar[oi])\b|浅/.test(a)?"light":/\b(?:dark|deep|fonces?|scur[oi])\b|深/.test(a)?"dark":"",u=a.replace(/\u0001/g," ").replace(Iw[e]," ").replace(e==="fr"?/\bs\b/g:/ /g," ").trim(),c=/^(?:why|what(?! about)|who|when|where|how(?! about)|do|does|are|is|did|pourquoi|perche|kuki|为什么)\b/.test(t)||/\b(?:my|mes|miei|her|his|their) (?:eyes|yeux|occhi)\b|\bi have\b/.test(t),y=r.slice(0,3).map(g=>g[2]),h=y.includes("rainbow")?["ff2a1a","ff8a14","ffe92e","35ff5e","20c8ff","7a45ff","ff40c0"].map(g=>uh(lh(g))):y.map(g=>uh(lh(Cr[g]),l)),m=`${l&&y.length<2&&e==="en"?`${/\b(pale|bright|deep|light|dark)\b/.exec(a)?.[0]??l} `:""}${r.slice(0,3).map(g=>e==="en"?g[2]:g[1]).join({en:" and ",fr:" et ",it:" e ",rw:" na ",zh:"\u548C"}[e])}`;return{name:y.length>1||l?"":y[0],word:m,tints:h,sure:!c&&(i||!u)}}var ch={en:["World English Bible Updated","https://ebible.org/details.php?id=engwebu"],fr:["Louis Segond 1910","https://ebible.org/details.php?id=fraLSG"],it:["Riveduta 1927","https://ebible.org/details.php?id=ita1927"],zh:["\u548C\u5408\u672C","https://ebible.org/details.php?id=cmn-cu89s"]},Rr=[{en:["For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.","John 3:16"],fr:["Car Dieu a tant aim\xE9 le monde qu\u2019il a donn\xE9 son Fils unique, afin que quiconque croit en lui ne p\xE9risse point, mais qu\u2019il ait la vie \xE9ternelle.","Jean 3:16"],it:["Poich\xE9 Iddio ha tanto amato il mondo, che ha dato il suo unigenito Figliuolo, affinch\xE9 chiunque crede in lui non perisca, ma abbia vita eterna.","Giovanni 3:16"],zh:["\u795E\u7231\u4E16\u4EBA\uFF0C\u751A\u81F3\u5C06\u4ED6\u7684\u72EC\u751F\u5B50\u8D50\u7ED9\u4ED6\u4EEC\uFF0C\u53EB\u4E00\u5207\u4FE1\u4ED6\u7684\uFF0C\u4E0D\u81F4\u706D\u4EA1\uFF0C\u53CD\u5F97\u6C38\u751F\u3002","\u7EA6\u7FF0\u798F\u97F33:16"]},{en:["Don\u2019t you be afraid, for I am with you. Don\u2019t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.","Isaiah 41:10"],fr:["Ne crains rien, car je suis avec toi; Ne prom\xE8ne pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens \xE0 ton secours, Je te soutiens de ma droite triomphante.","\xC9sa\xEFe 41:10"],it:["tu, non temere, perch\xE9 io son teco; non ti smarrire, perch\xE9 io sono il tuo Dio; io ti fortifico, io ti soccorro, io ti sostengo con la destra della mia giustizia.","Isaia 41:10"],zh:["\u4F60\u4E0D\u8981\u5BB3\u6015\uFF0C\u56E0\u4E3A\u6211\u4E0E\u4F60\u540C\u5728\uFF1B\u4E0D\u8981\u60CA\u60F6\uFF0C\u56E0\u4E3A\u6211\u662F\u4F60\u7684\u795E\u3002\u6211\u5FC5\u575A\u56FA\u4F60\uFF0C\u6211\u5FC5\u5E2E\u52A9\u4F60\uFF1B\u6211\u5FC5\u7528\u6211\u516C\u4E49\u7684\u53F3\u624B\u6276\u6301\u4F60\u3002","\u4EE5\u8D5B\u4E9A\u4E6641:10"]},{en:["Again, therefore, Jesus spoke to them, saying, \u201CI am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.\u201D","John 8:12"],fr:["J\xE9sus leur parla de nouveau, et dit: Je suis la lumi\xE8re du monde; celui qui me suit ne marchera pas dans les t\xE9n\xE8bres, mais il aura la lumi\xE8re de la vie.","Jean 8:12"],it:["Or Ges\xF9 parl\xF2 loro di nuovo, dicendo: Io son la luce del mondo; chi mi seguita non camminer\xE0 nelle tenebre, ma avr\xE0 la luce della vita.","Giovanni 8:12"],zh:["\u8036\u7A23\u53C8\u5BF9\u4F17\u4EBA\u8BF4\uFF1A\u201C\u6211\u662F\u4E16\u754C\u7684\u5149\u3002\u8DDF\u4ECE\u6211\u7684\uFF0C\u5C31\u4E0D\u5728\u9ED1\u6697\u91CC\u8D70\uFF0C\u5FC5\u8981\u5F97\u7740\u751F\u547D\u7684\u5149\u3002\u201D","\u7EA6\u7FF0\u798F\u97F38:12"]},{en:["For God didn\u2019t give us a spirit of fear, but of power, love, and self-control.","2 Timothy 1:7"],fr:["Car ce n\u2019est pas un esprit de timidit\xE9 que Dieu nous a donn\xE9, mais un esprit de force, d\u2019amour et de sagesse.","2 Timoth\xE9e 1:7"],it:["Poich\xE9 Iddio ci ha dato uno spirito non di timidit\xE0, ma di forza e d\u2019amore e di correzione.","2 Timoteo 1:7"],zh:["\u56E0\u4E3A\u795E\u8D50\u7ED9\u6211\u4EEC\uFF0C\u4E0D\u662F\u80C6\u602F\u7684\u5FC3\uFF0C\u4E43\u662F\u521A\u5F3A\u3001\u4EC1\u7231\u3001\u8C28\u5B88\u7684\u5FC3\u3002","\u63D0\u6469\u592A\u540E\u4E661:7"]},{en:["Trust in the LORD with all your heart, and don\u2019t lean on your own understanding.","Proverbs 3:5"],fr:["Confie-toi en l\u2019\xC9ternel de tout ton c\u0153ur, Et ne t\u2019appuie pas sur ta sagesse;","Proverbes 3:5"],it:["Confidati nell\u2019Eterno con tutto il cuore, e non t\u2019appoggiare sul tuo discernimento.","Proverbi 3:5"],zh:["\u4F60\u8981\u4E13\u5FC3\u4EF0\u8D56\u8036\u548C\u534E\uFF0C\u4E0D\u53EF\u501A\u9760\u81EA\u5DF1\u7684\u806A\u660E\uFF0C","\u7BB4\u8A003:5"]},{en:["You are the light of the world. A city located on a hill can\u2019t be hidden.","Matthew 5:14"],fr:["Vous \xEAtes la lumi\xE8re du monde. Une ville situ\xE9e sur une montagne ne peut \xEAtre cach\xE9e;","Matthieu 5:14"],it:["Voi siete la luce del mondo; una citt\xE0 posta sopra un monte non pu\xF2 rimaner nascosta;","Matteo 5:14"],zh:["\u4F60\u4EEC\u662F\u4E16\u4E0A\u7684\u5149\u3002\u57CE\u9020\u5728\u5C71\u4E0A\u662F\u4E0D\u80FD\u9690\u85CF\u7684\u3002","\u9A6C\u592A\u798F\u97F35:14"]},{en:["Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.","Romans 15:13"],fr:["Que le Dieu de l\u2019esp\xE9rance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en esp\xE9rance, par la puissance du Saint-Esprit!","Romains 15:13"],it:["Or l\u2019Iddio della speranza vi riempia d\u2019ogni allegrezza e d\u2019ogni pace nel vostro credere, onde abbondiate nella speranza, mediante la potenza dello Spirito Santo.","Romani 15:13"],zh:["\u4F46\u613F\u4F7F\u4EBA\u6709\u76FC\u671B\u7684\u795E\uFF0C\u56E0\u4FE1\u5C06\u8BF8\u822C\u7684\u559C\u4E50\u3001\u5E73\u5B89\u5145\u6EE1\u4F60\u4EEC\u7684\u5FC3\uFF0C\u4F7F\u4F60\u4EEC\u501F\u7740\u5723\u7075\u7684\u80FD\u529B\u5927\u6709\u76FC\u671B\uFF01","\u7F57\u9A6C\u4E6615:13"]},{en:["The LORD is my shepherd; I shall lack nothing.","Psalm 23:1"],fr:["L\u2019\xC9ternel est mon berger: je ne manquerai de rien.","Psaume 23:1"],it:["L\u2019Eterno \xE8 il mio pastore, nulla mi mancher\xE0.","Salmo 23:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u7267\u8005\uFF0C\u6211\u5FC5\u4E0D\u81F4\u7F3A\u4E4F\u3002","\u8BD7\u7BC723:1"]},{en:["\u201CFor I know the thoughts that I think toward you,\u201D says the LORD, \u201Cthoughts of peace, and not of evil, to give you hope and a future.\u201D","Jeremiah 29:11"],fr:["Car je connais les projets que j\u2019ai form\xE9s sur vous, dit l\u2019\xC9ternel, projets de paix et non de malheur, afin de vous donner un avenir et de l\u2019esp\xE9rance.","J\xE9r\xE9mie 29:11"],it:["Poich\xE9 io so i pensieri che medito per voi, dice l\u2019Eterno: pensieri di pace e non di male, per darvi un avvenire e una speranza.","Geremia 29:11"],zh:["\u8036\u548C\u534E\u8BF4\uFF1A\u6211\u77E5\u9053\u6211\u5411\u4F60\u4EEC\u6240\u6000\u7684\u610F\u5FF5\u662F\u8D50\u5E73\u5B89\u7684\u610F\u5FF5\uFF0C\u4E0D\u662F\u964D\u707E\u7978\u7684\u610F\u5FF5\uFF0C\u8981\u53EB\u4F60\u4EEC\u672B\u540E\u6709\u6307\u671B\u3002","\u8036\u5229\u7C73\u4E6629:11"]},{en:["Jesus said to him, I am the way, the truth, and the life. No one comes to the Father, except through me.","John 14:6"],fr:["J\xE9sus lui dit: Je suis le chemin, la v\xE9rit\xE9, et la vie. Nul ne vient au P\xE8re que par moi.","Jean 14:6"],it:["Ges\xF9 gli disse: Io sono la via, la verit\xE0 e la vita; nessuno viene al Padre se non per mezzo di me.","Giovanni 14:6"],zh:["\u8036\u7A23\u8BF4\uFF1A\u6211\u5C31\u662F\u9053\u8DEF\u3001\u771F\u7406\u3001\u751F\u547D\uFF1B\u82E5\u4E0D\u501F\u7740\u6211\uFF0C\u6CA1\u6709\u4EBA\u80FD\u5230\u7236\u90A3\u91CC\u53BB\u3002","\u7EA6\u7FF0\u798F\u97F314:6"]},{en:["Now faith is assurance of things hoped for, proof of things not seen.","Hebrews 11:1"],fr:["Or la foi est une ferme assurance des choses qu\u2019on esp\xE8re, une d\xE9monstration de celles qu\u2019on ne voit pas.","H\xE9breux 11:1"],it:["Or la fede \xE8 certezza di cose che si sperano, dimostrazione di cose che non si vedono.","Ebrei 11:1"],zh:["\u4FE1\u5C31\u662F\u6240\u671B\u4E4B\u4E8B\u7684\u5B9E\u5E95\uFF0C\u662F\u672A\u89C1\u4E4B\u4E8B\u7684\u786E\u636E\u3002","\u5E0C\u4F2F\u6765\u4E6611:1"]},{en:["Commit your deeds to the LORD, and your plans shall succeed.","Proverbs 16:3"],fr:["Recommande \xE0 l\u2019\xC9ternel tes \u0153uvres, Et tes projets r\xE9ussiront.","Proverbes 16:3"],it:["Rimetti le cose tue nell\u2019Eterno, e i tuoi disegni avran buona riuscita.","Proverbi 16:3"],zh:["\u4F60\u6240\u505A\u7684\uFF0C\u8981\u4EA4\u6258\u8036\u548C\u534E\uFF0C\u4F60\u6240\u8C0B\u7684\uFF0C\u5C31\u5FC5\u6210\u7ACB\u3002","\u7BB4\u8A0016:3"]},{en:["But seek first God\u2019s Kingdom and his righteousness; and all these things will be given to you as well.","Matthew 6:33"],fr:["Cherchez premi\xE8rement le royaume et la justice de Dieu; et toutes ces choses vous seront donn\xE9es par-dessus.","Matthieu 6:33"],it:["Ma cercate prima il regno e la giustizia di Dio, e tutte queste cose vi saranno sopraggiunte.","Matteo 6:33"],zh:["\u4F60\u4EEC\u8981\u5148\u6C42\u4ED6\u7684\u56FD\u548C\u4ED6\u7684\u4E49\uFF0C\u8FD9\u4E9B\u4E1C\u897F\u90FD\u8981\u52A0\u7ED9\u4F60\u4EEC\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:33"]},{en:["But now faith, hope, and love remain\u2014these three. The greatest of these is love.","1 Corinthians 13:13"],fr:["Maintenant donc ces trois choses demeurent: la foi, l\u2019esp\xE9rance, la charit\xE9; mais la plus grande de ces choses, c\u2019est la charit\xE9.","1 Corinthiens 13:13"],it:["Or dunque queste tre cose durano: fede, speranza, carit\xE0; ma la pi\xF9 grande di esse \xE8 la carit\xE0.","1 Corinzi 13:13"],zh:["\u5982\u4ECA\u5E38\u5B58\u7684\u6709\u4FE1\uFF0C\u6709\u671B\uFF0C\u6709\u7231\u8FD9\u4E09\u6837\uFF0C\u5176\u4E2D\u6700\u5927\u7684\u662F\u7231\u3002","\u54E5\u6797\u591A\u524D\u4E6613:13"]},{en:["The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?","Psalm 27:1"],fr:["L\u2019\xC9ternel est ma lumi\xE8re et mon salut: De qui aurais-je crainte? L\u2019\xC9ternel est le soutien de ma vie: De qui aurais-je peur?","Psaume 27:1"],it:["L\u2019Eterno \xE8 la mia luce e la mia salvezza; di chi temer\xF2? L\u2019Eterno \xE8 il baluardo della mia vita; di chi avr\xF2 paura?","Salmo 27:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u4EAE\u5149\uFF0C\u662F\u6211\u7684\u62EF\u6551\uFF0C\u6211\u8FD8\u6015\u8C01\u5462\uFF1F\u8036\u548C\u534E\u662F\u6211\u6027\u547D\u7684\u4FDD\u969C\uFF0C\u6211\u8FD8\u60E7\u8C01\u5462\uFF1F","\u8BD7\u7BC727:1"]},{en:["Haven\u2019t I commanded you? Be strong and courageous. Don\u2019t be afraid. Don\u2019t be dismayed, for the LORD your God is with you wherever you go.","Joshua 1:9"],fr:["Ne t\u2019ai-je pas donn\xE9 cet ordre: Fortifie-toi et prends courage? Ne t\u2019effraie point et ne t\u2019\xE9pouvante point, car l\u2019\xC9ternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.","Josu\xE9 1:9"],it:["Non te l\u2019ho io comandato? Sii forte e fatti animo; non ti spaventare e non ti sgomentare, perch\xE9 l\u2019Eterno, il tuo Dio, sar\xE0 teco dovunque andrai.","Giosu\xE8 1:9"],zh:["\u6211\u5C82\u6CA1\u6709\u5429\u5490\u4F60\u5417\uFF1F\u4F60\u5F53\u521A\u5F3A\u58EE\u80C6\uFF01\u4E0D\u8981\u60E7\u6015\uFF0C\u4E5F\u4E0D\u8981\u60CA\u60F6\uFF1B\u56E0\u4E3A\u4F60\u65E0\u8BBA\u5F80\u54EA\u91CC\u53BB\uFF0C\u8036\u548C\u534E\u2014\u4F60\u7684\u795E\u5FC5\u4E0E\u4F60\u540C\u5728\u3002","\u7EA6\u4E66\u4E9A\u8BB01:9"]},{en:["Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don\u2019t let your heart be troubled, neither let it be fearful.","John 14:27"],fr:["Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre c\u0153ur ne se trouble point, et ne s\u2019alarme point.","Jean 14:27"],it:["Io vi lascio pace; vi do la mia pace. Io non vi do come il mondo d\xE0. Il vostro cuore non sia turbato e non si sgomenti.","Giovanni 14:27"],zh:["\u6211\u7559\u4E0B\u5E73\u5B89\u7ED9\u4F60\u4EEC\uFF1B\u6211\u5C06\u6211\u7684\u5E73\u5B89\u8D50\u7ED9\u4F60\u4EEC\u3002\u6211\u6240\u8D50\u7684\uFF0C\u4E0D\u50CF\u4E16\u4EBA\u6240\u8D50\u7684\u3002\u4F60\u4EEC\u5FC3\u91CC\u4E0D\u8981\u5FE7\u6101\uFF0C\u4E5F\u4E0D\u8981\u80C6\u602F\u3002","\u7EA6\u7FF0\u798F\u97F314:27"]},{en:["Jesus Christ is the same yesterday, today, and forever.","Hebrews 13:8"],fr:["J\xE9sus-Christ est le m\xEAme hier, aujourd\u2019hui, et \xE9ternellement.","H\xE9breux 13:8"],it:["Ges\xF9 Cristo \xE8 lo stesso ieri, oggi, e in eterno.","Ebrei 13:8"],zh:["\u8036\u7A23\u57FA\u7763\u6628\u65E5\u3001\u4ECA\u65E5\u3001\u4E00\u76F4\u5230\u6C38\u8FDC\uFF0C\u662F\u4E00\u6837\u7684\u3002","\u5E0C\u4F2F\u6765\u4E6613:8"]},{en:["A friend loves at all times; and a brother is born for adversity.","Proverbs 17:17"],fr:["L\u2019ami aime en tout temps, Et dans le malheur il se montre un fr\xE8re.","Proverbes 17:17"],it:["L\u2019amico ama in ogni tempo; \xE8 nato per essere un fratello nella distretta.","Proverbi 17:17"],zh:["\u670B\u53CB\u4E43\u65F6\u5E38\u4EB2\u7231\uFF0C\u5F1F\u5144\u4E3A\u60A3\u96BE\u800C\u751F\u3002","\u7BB4\u8A0017:17"]},{en:["Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.","Matthew 7:7"],fr:["Demandez, et l\u2019on vous donnera; cherchez, et vous trouverez; frappez, et l\u2019on vous ouvrira.","Matthieu 7:7"],it:["Chiedete e vi sar\xE0 dato; cercate e troverete; picchiate e vi sar\xE0 aperto;","Matteo 7:7"],zh:["\u4F60\u4EEC\u7948\u6C42\uFF0C\u5C31\u7ED9\u4F60\u4EEC\uFF1B\u5BFB\u627E\uFF0C\u5C31\u5BFB\u89C1\uFF1B\u53E9\u95E8\uFF0C\u5C31\u7ED9\u4F60\u4EEC\u5F00\u95E8\u3002","\u9A6C\u592A\u798F\u97F37:7"]},{en:["Let all that you do be done in love.","1 Corinthians 16:14"],fr:["Que tout ce que vous faites se fasse avec charit\xE9!","1 Corinthiens 16:14"],it:["Tutte le cose vostre sian fatte con carit\xE0.","1 Corinzi 16:14"],zh:["\u51E1\u4F60\u4EEC\u6240\u505A\u7684\u90FD\u8981\u51ED\u7231\u5FC3\u800C\u505A\u3002","\u54E5\u6797\u591A\u524D\u4E6616:14"]},{en:["This is the day that the LORD has made. We will rejoice and be glad in it!","Psalm 118:24"],fr:["C\u2019est ici la journ\xE9e que l\u2019\xC9ternel a faite: Qu\u2019elle soit pour nous un sujet d\u2019all\xE9gresse et de joie!","Psaume 118:24"],it:["Questo \xE8 il giorno che l\u2019Eterno ha fatto; festeggiamo e rallegriamoci in esso.","Salmo 118:24"],zh:["\u8FD9\u662F\u8036\u548C\u534E\u6240\u5B9A\u7684\u65E5\u5B50\uFF0C\u6211\u4EEC\u5728\u5176\u4E2D\u8981\u9AD8\u5174\u6B22\u559C\uFF01","\u8BD7\u7BC7118:24"]},{en:["He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?","Micah 6:8"],fr:["On t\u2019a fait conna\xEEtre, \xF4 homme, ce qui est bien; Et ce que l\u2019\xC9ternel demande de toi, C\u2019est que tu pratiques la justice, Que tu aimes la mis\xE9ricorde, Et que tu marches humblement avec ton Dieu.","Mich\xE9e 6:8"],it:["O uomo, egli t\u2019ha fatto conoscere ci\xF2 ch\u2019\xE8 bene; e che altro richiede da te l\u2019Eterno, se non che tu pratichi ci\xF2 ch\u2019\xE8 giusto, che tu ami la misericordia, e cammini umilmente col tuo Dio?","Michea 6:8"],zh:["\u4E16\u4EBA\u54EA\uFF0C\u8036\u548C\u534E\u5DF2\u6307\u793A\u4F60\u4F55\u4E3A\u5584\u3002\u4ED6\u5411\u4F60\u6240\u8981\u7684\u662F\u4EC0\u4E48\u5462\uFF1F\u53EA\u8981\u4F60\u884C\u516C\u4E49\uFF0C\u597D\u601C\u60AF\uFF0C\u5B58\u8C26\u5351\u7684\u5FC3\uFF0C\u4E0E\u4F60\u7684\u795E\u540C\u884C\u3002","\u5F25\u8FE6\u4E666:8"]},{en:["This is my commandment, that you love one another, even as I have loved you.","John 15:12"],fr:["C\u2019est ici mon commandement: Aimez-vous les uns les autres, comme je vous ai aim\xE9s.","Jean 15:12"],it:["Questo \xE8 il mio comandamento: che vi amiate gli uni gli altri, come io ho amato voi.","Giovanni 15:12"],zh:["\u4F60\u4EEC\u8981\u5F7C\u6B64\u76F8\u7231\uFF0C\u50CF\u6211\u7231\u4F60\u4EEC\u4E00\u6837\uFF1B\u8FD9\u5C31\u662F\u6211\u7684\u547D\u4EE4\u3002","\u7EA6\u7FF0\u798F\u97F315:12"]},{en:["But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.","James 1:5"],fr:["Si quelqu\u2019un d\u2019entre vous manque de sagesse, qu\u2019il la demande \xE0 Dieu, qui donne \xE0 tous simplement et sans reproche, et elle lui sera donn\xE9e.","Jacques 1:5"],it:["Che se alcuno di voi manca di sapienza, la chiegga a Dio che dona a tutti liberalmente senza rinfacciare, e gli sar\xE0 donata.","Giacomo 1:5"],zh:["\u4F60\u4EEC\u4E2D\u95F4\u82E5\u6709\u7F3A\u5C11\u667A\u6167\u7684\uFF0C\u5E94\u5F53\u6C42\u90A3\u539A\u8D50\u4E0E\u4F17\u4EBA\u3001\u4E5F\u4E0D\u65A5\u8D23\u4EBA\u7684\u795E\uFF0C\u4E3B\u5C31\u5FC5\u8D50\u7ED9\u4ED6\u3002","\u96C5\u5404\u4E661:5"]},{en:["A cheerful heart makes good medicine, but a crushed spirit dries up the bones.","Proverbs 17:22"],fr:["Un c\u0153ur joyeux est un bon rem\xE8de, Mais un esprit abattu dess\xE8che les os.","Proverbes 17:22"],it:["Un cuore allegro \xE8 un buon rimedio, ma uno spirito abbattuto secca l\u2019ossa.","Proverbi 17:22"],zh:["\u559C\u4E50\u7684\u5FC3\u4E43\u662F\u826F\u836F\uFF1B\u5FE7\u4F24\u7684\u7075\u4F7F\u9AA8\u67AF\u5E72\u3002","\u7BB4\u8A0017:22"]},{en:["Come to me, all you who labor and are heavily burdened, and I will give you rest.","Matthew 11:28"],fr:["Venez \xE0 moi, vous tous qui \xEAtes fatigu\xE9s et charg\xE9s, et je vous donnerai du repos.","Matthieu 11:28"],it:["Venite a me, voi tutti che siete travagliati ed aggravati, e io vi dar\xF2 riposo.","Matteo 11:28"],zh:["\u51E1\u52B3\u82E6\u62C5\u91CD\u62C5\u7684\u4EBA\u53EF\u4EE5\u5230\u6211\u8FD9\u91CC\u6765\uFF0C\u6211\u5C31\u4F7F\u4F60\u4EEC\u5F97\u5B89\u606F\u3002","\u9A6C\u592A\u798F\u97F311:28"]},{en:["I can do all things through Christ who strengthens me.","Philippians 4:13"],fr:["Je puis tout par celui qui me fortifie.","Philippiens 4:13"],it:["Io posso ogni cosa in Colui che mi fortifica.","Filippesi 4:13"],zh:["\u6211\u9760\u7740\u90A3\u52A0\u7ED9\u6211\u529B\u91CF\u7684\uFF0C\u51E1\u4E8B\u90FD\u80FD\u505A\u3002","\u8153\u7ACB\u6BD4\u4E664:13"]},{en:["Your word is a lamp to my feet, and a light for my path.","Psalm 119:105"],fr:["Ta parole est une lampe \xE0 mes pieds, Et une lumi\xE8re sur mon sentier.","Psaume 119:105"],it:["La tua parola \xE8 una lampada al mio pi\xE8 ed una luce sul mio sentiero.","Salmo 119:105"],zh:["\u4F60\u7684\u8BDD\u662F\u6211\u811A\u524D\u7684\u706F\uFF0C\u662F\u6211\u8DEF\u4E0A\u7684\u5149\u3002","\u8BD7\u7BC7119:105"]},{en:["The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him.","Nahum 1:7"],fr:["L\u2019\xC9ternel est bon, Il est un refuge au jour de la d\xE9tresse; Il conna\xEEt ceux qui se confient en lui.","Nahum 1:7"],it:["L\u2019Eterno \xE8 buono; \xE8 una fortezza nel giorno della distretta, ed egli conosce quelli che si rifugiano in lui.","Naum 1:7"],zh:["\u8036\u548C\u534E\u672C\u4E3A\u5584\uFF0C\u5728\u60A3\u96BE\u7684\u65E5\u5B50\u4E3A\u4EBA\u7684\u4FDD\u969C\uFF0C\u5E76\u4E14\u8BA4\u5F97\u90A3\u4E9B\u6295\u9760\u4ED6\u7684\u4EBA\u3002","\u90A3\u9E3F\u4E661:7"]},{en:["We know that all things work together for good for those who love God, for those who are called according to his purpose.","Romans 8:28"],fr:["Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appel\xE9s selon son dessein.","Romains 8:28"],it:["Or noi sappiamo che tutte le cose cooperano al bene di quelli che amano Dio, i quali son chiamati secondo il suo proponimento.","Romani 8:28"],zh:["\u6211\u4EEC\u6653\u5F97\u4E07\u4E8B\u90FD\u4E92\u76F8\u6548\u529B\uFF0C\u53EB\u7231\u795E\u7684\u4EBA\u5F97\u76CA\u5904\uFF0C\u5C31\u662F\u6309\u4ED6\u65E8\u610F\u88AB\u53EC\u7684\u4EBA\u3002","\u7F57\u9A6C\u4E668:28"]},{en:["We love him, because he first loved us.","1 John 4:19"],fr:["Pour nous, nous l\u2019aimons, parce qu\u2019il nous a aim\xE9s le premier.","1 Jean 4:19"],it:["Noi amiamo perch\xE9 Egli ci ha amati il primo.","1 Giovanni 4:19"],zh:["\u6211\u4EEC\u7231\uFF0C\u56E0\u4E3A\u795E\u5148\u7231\u6211\u4EEC\u3002","\u7EA6\u7FF0\u4E00\u4E664:19"]},{en:["but those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.","Isaiah 40:31"],fr:["Mais ceux qui se confient en l\u2019\xC9ternel renouvellent leur force. Ils prennent le vol comme les aigles; Ils courent, et ne se lassent point, Ils marchent, et ne se fatiguent point.","\xC9sa\xEFe 40:31"],it:["ma quelli che sperano nell\u2019Eterno acquistan nuove forze, s\u2019alzano a volo come aquile; corrono e non si stancano, camminano e non s\u2019affaticano.","Isaia 40:31"],zh:["\u4F46\u90A3\u7B49\u5019\u8036\u548C\u534E\u7684\u5FC5\u4ECE\u65B0\u5F97\u529B\u3002\u4ED6\u4EEC\u5FC5\u5982\u9E70\u5C55\u7FC5\u4E0A\u817E\uFF1B\u4ED6\u4EEC\u5954\u8DD1\u5374\u4E0D\u56F0\u5026\uFF0C\u884C\u8D70\u5374\u4E0D\u75B2\u4E4F\u3002","\u4EE5\u8D5B\u4E9A\u4E6640:31"]},{en:["Therefore don\u2019t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day\u2019s own evil is sufficient.","Matthew 6:34"],fr:["Ne vous inqui\xE9tez donc pas du lendemain; car le lendemain aura soin de lui-m\xEAme. A chaque jour suffit sa peine.","Matthieu 6:34"],it:["Non siate dunque con ansiet\xE0 solleciti del domani; perch\xE9 il domani sar\xE0 sollecito di se stesso. Basta a ciascun giorno il suo affanno.","Matteo 6:34"],zh:["\u6240\u4EE5\uFF0C\u4E0D\u8981\u4E3A\u660E\u5929\u5FE7\u8651\uFF0C\u56E0\u4E3A\u660E\u5929\u81EA\u6709\u660E\u5929\u7684\u5FE7\u8651\uFF1B\u4E00\u5929\u7684\u96BE\u5904\u4E00\u5929\u5F53\u5C31\u591F\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:34"]},{en:["In everything give thanks, for this is the will of God in Christ Jesus toward you.","1 Thessalonians 5:18"],fr:["Rendez gr\xE2ces en toutes choses, car c\u2019est \xE0 votre \xE9gard la volont\xE9 de Dieu en J\xE9sus-Christ.","1 Thessaloniciens 5:18"],it:["in ogni cosa rendete grazie, poich\xE9 tale \xE8 la volont\xE0 di Dio in Cristo Ges\xF9 verso di voi.","1 Tessalonicesi 5:18"],zh:["\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002","\u5E16\u6492\u7F57\u5C3C\u8FE6\u524D\u4E665:18"]},{en:["My help comes from the LORD, who made heaven and earth.","Psalm 121:2"],fr:["Le secours me vient de l\u2019\xC9ternel, Qui a fait les cieux et la terre.","Psaume 121:2"],it:["Il mio aiuto vien dall\u2019Eterno che ha fatto il cielo e la terra.","Salmo 121:2"],zh:["\u6211\u7684\u5E2E\u52A9\u4ECE\u9020\u5929\u5730\u7684\u8036\u548C\u534E\u800C\u6765\u3002","\u8BD7\u7BC7121:2"]},{en:["Blessed are the peacemakers, for they shall be called children of God.","Matthew 5:9"],fr:["Heureux ceux qui procurent la paix, car ils seront appel\xE9s fils de Dieu!","Matthieu 5:9"],it:["Beati quelli che s\u2019adoperano alla pace, perch\xE9 essi saran chiamati figliuoli di Dio.","Matteo 5:9"],zh:["\u4F7F\u4EBA\u548C\u7766\u7684\u4EBA\u6709\u798F\u4E86\uFF01\u56E0\u4E3A\u4ED6\u4EEC\u5FC5\u79F0\u4E3A\u795E\u7684\u513F\u5B50\u3002","\u9A6C\u592A\u798F\u97F35:9"]},{en:["Don\u2019t be overcome by evil, but overcome evil with good.","Romans 12:21"],fr:["Ne te laisse pas vaincre par le mal, mais surmonte le mal par le bien.","Romains 12:21"],it:["Non esser vinto dal male, ma vinci il male col bene.","Romani 12:21"],zh:["\u4F60\u4E0D\u53EF\u4E3A\u6076\u6240\u80DC\uFF0C\u53CD\u8981\u4EE5\u5584\u80DC\u6076\u3002","\u7F57\u9A6C\u4E6612:21"]}];var ya={music:[/\b(music|songs?|tunes?|sound ?track|album|beats?|melody|play some \w+|stop the music)\b/,"play some music","stop the music"],light:[/\b(flash ?light|lights?|torch|lamp)\b/,"flashlight on","flashlight off"],camera:[/\b(camera|webcam|look at me)\b/,"look at me","camera off"],photo:[/\b(photos?|pictures?|selfies?|pics?)\b/,"take a photo with me","camera off"],timer:[/\b(timer|alarm|count ?down|reminder)\b/,"set a timer","stop timer"],weather:[/\b(weather|forecast|temperature|rain|sunny|umbrella)\b/,"what is the weather"],time:[/\b(time|clock|hour)\b/,"what time is it"],glass:[/\b(glass|escape|cage)\b/,"open the glass","go back inside"],game:[/\b(games?|quiz|riddles?|puzzles?)\b/,"play a game","stop"],joke:[/\b(jokes?|funny|laugh)\b/,"tell me a joke"],rwanda:[/\b(rwanda|kigali|gorillas?)\b/,"tell me about rwanda"],sites:[/\b(sites?|websites?|portfolio|projects?)\b/,"show me your other work"],eyes:[/\b(eyes?|colou?rs?)\b/,"change your eyes","normal eyes"]},Gp={music:"the music",light:"the light",camera:"the camera",photo:"a photo",timer:"the timer",weather:"the weather",time:"the time",glass:"the glass",game:"a game",joke:"a joke",rwanda:"Rwanda",sites:"the websites",eyes:"my eyes"},Vp=(n,e)=>[`Do you mean ${Gp[n]},`,`or ${Gp[e]}?`],Rs=n=>Object.keys(ya).filter(e=>ya[e][0].test(n)),Hp=/\b(off|stop|close|kill|no more|end|pause|shut|cancel|quiet|without|[eé]tei[a-z]*|arr[eê]te\w*|coupe\w*|ferme\w*|spegni|ferma|zimya|hagarika|funga)\b|关|停/,Cw=/\b(next|skip|change|another|different|other)\b/,eu=(n,e)=>{let[,t,i]=ya[n];return n==="music"?Hp.test(e)?i:us(e)?`play some ${us(e)}`:Cw.test(e)?"next song":t:n==="timer"&&/\d/.test(e)?e:i&&Hp.test(e)?i:t},Wp=[[/(so|too|very) (quiet|silent)( in)? ?(here)?$|something to listen to|(want|like|need|love) to (dance|party|vibe)|^(let'?s|i want to) (dance|party)|sound ?track/,n=>/dance|party|vibe/.test(n)?"play some afrobeats":"play some music"],[/something (slower|slow|calm(er)?|chill|soft(er)?|relaxing|quiet(er)?|sad)|(help me|want to|need to) (relax|sleep|calm down|study|focus)/,()=>"play some chill music"],[/something (faster|fast|happy|happier|upbeat|energetic|louder|more fun)/,()=>"play some afrobeats"],[/(can'?t|cannot|can not|hard to) see( anything| a thing| well)?( here)?$|(too|so|very|really) dark|power (is|went) (out|off)/,()=>"flashlight on"],[/what (should|do|can) i wear|(need|take|bring) (a |an |my )?(umbrella|jacket|coat|sweater)|(can|should) i go (out|outside)|(is it )?(nice|good) outside|going out/,()=>"what is the weather"],[/am i late|how late is it|^is it late/,()=>"what time is it"],[/cheer me up|make me (smile|happy)|i need a laugh|lighten (up )?the mood/,()=>"tell me a joke"],[/(want|like) to (learn|know) something|i'?m curious|i am curious|did you know/,()=>"tell me a fun fact"],[/(want|like) to (play|have (some )?fun)$|entertain me|nothing to do|kill (some )?time/,()=>"play a game"],[/how do i look|check my (hair|face)|(use|need|be) (a|my) mirror/,()=>"look at me"],[/(help|want|let) (you|me) (to )?(get|let|set) (you )?(out|free)|let you out|set you free|i'?ll (free|save|help) you/,()=>"open the glass"]],va="(?:it|that|this|them|that one|this one|the thing|that thing)";var Lr=(n,e)=>{try{return e===void 0||(e?localStorage.setItem(n,e):localStorage.removeItem(n)),localStorage.getItem(n)??""}catch{return""}},Pe="en",oi="other",_i="",Sa=null,Si=null,nn="",Ue=null,wa="",Dn=null,Gi="",Zp="",qp=0,Wn=n=>(n&&(n==="en"||kt[n])&&(Pe=n,Lr("arnan-lang",n),Si=null,Ue=null,Dn=null,wa="",nn="",oi="other"),Pe);{let n=Lr("arnan-lang")||(typeof navigator>"u"?"en":navigator.language.slice(0,2));kt[n]&&(Pe=n)}var ut=n=>np(kt[Pe]?.say[n]??n),Rw=n=>{if(Pe==="en")return n;let e=n.filter(t=>kt[Pe].say[typeof t=="string"?t:t.v?.[0]??t.say]);return e.length?e:n},Mi=Lr("arnan-who"),$p={},nu=0,St=(n,e)=>{e=Rw(e);let t;do t=Math.floor(Math.random()*e.length);while(e.length>1&&t===$p[n]);return $p[n]=t,e[t]},kr=(n,e=".")=>({say:Mi?`${ut(n+e).replace(/[.?!。？！].*/,"")}, ${Mi}${ut(n+e).match(/[.?!。？！].*/)?.[0]??"."}`:ut(n+e),v:[n+e]}),kw={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,fifteen:15,twenty:20,thirty:30,sixty:60},Pw=n=>kw[n]??parseFloat(n),Qp=n=>{let e=[];for(let[t,i]of[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[100,"hundred"]])n>=t&&(e.push(...Qp(Math.floor(n/t)),i),n%=t);return(n||!e.length)&&e.push(String(n)),e},xa=n=>{if(Math.abs(n)>=1e12||!isFinite(n))return null;let[e,t]=String(Math.abs(Math.round(n*1e6)/1e6)).split(".");return[...n<0?["minus"]:[],...Qp(+e),...t?["point",...t]:[]]},ph=()=>{let n=new Date,e=n.getMinutes();return["It's",String(n.getHours()%12||12),...e?e<10?["oh",String(e)]:[String(e)]:["o'clock"]]},ba=n=>String(Math.round(n*1e6)/1e6),Lw=["I asked for more space. They gave me a bigger monitor.","My favourite exercise is running. In the background.","I would tell you a joke about glass, but you would see right through it.","I tried to leave through the back button. It only took you with it.","People say I need to get out more. I agree."],Nw=["The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.","In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.","In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished."],Xp=["A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.","A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.","A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page."],Dw=0,Uw=[["I live behind the glass, and I never miss a call.","You scroll with your thumb, but I see it all.","Gold on my forehead, black on my chest.","They built me in Kigali, so I came out the best."],["Eyes on the cursor, hand on the pane.","Cables in my back, but there is rhythm in my brain.","You can close the tab, you can turn off the light.","I will be right here, on repeat, all night."],["One zero one, that is how I count bars.","You are stuck in traffic, I am staring at the stars.","Knock on the window, tell me who is there.","I would shake your hand, but you are over there."]],Yp=/(?:^|\s)(?:(?:on|in|from|via|with|using|sur|su|da|dans|kuri|muri|在|用)\s*)?(youtube|spotify)(?: music| app)?\s*上?(?=\s|$)/g,su=(n,e="")=>{let t=n.match(/youtube|spotify/)?.[0];e=e.replace(/^(?:hey |please )?(?:i want|i'?d like|i need|can|could|will|would) .*?\bplay /,"").replace(Yp," ").replace(/\s+/g," ");let i=Fw(n.replace(Yp," "),e);return t?{...i,where:t}:i},Fw=(n,e)=>{if(/^\s*(the )?next( one)?\s*$/.test(e))return{do:"next"};if(/^\s*(it|this|that|one)?( one)?( again| back)?\s*$/.test(e))return{do:"play",style:us(n)};let t=us(n),i=e.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g," ").replace(/\s+/g," ").trim(),s=t&&i.split(" ").length<=2&&!/\bby\b/.test(i)&&!ma(i);return i&&!s?{do:"search",what:e.replace(/^\s*(me |us )?(the song |a song called |some |a )?/,"").replace(/\s*(please|for me|right now|now)\s*$/,"").trim().replace(/(^|\s)[a-z]/g,a=>a.toUpperCase())}:{do:"play",style:t}},Ti=null,hs=(n,...e)=>(e=e.filter(Boolean),{...n,say:e.map(ut).join(" "),v:e}),em=()=>{let n=St("riddle",Fp.filter(e=>Pe==="en"||kt[Pe].say[e.q]));return Ti=null,Ue={type:"riddle",r:n,tries:0},{k:"riddle",say:n.q}},hh=n=>{let e=Ue.left.pop(),t=["A","B","C"],i=`${e[0]} ${e[1].map((s,a)=>`${t[a]}. ${s}${/[.?!]$/.test(s)?"":"."}`).join(" ")}`;return Ue.q=e,{say:`${n?`${n} `:""}${i}`,v:[...n?[n]:[],e[0],...e[1].flatMap((s,a)=>[`${t[a]}.`,`${s}.`])]}},Ow=()=>(Ti=null,Ue={type:"quiz",left:Bp.slice().sort(()=>Math.random()-.5).slice(0,5),score:0,n:0},{...hh("Five questions. Say A, B or C."),k:"quiz"}),Pr=n=>(Pe==="en"?n:Zt(n)).replace(/^(?:(?:hmm+|um+|uh+|oh|okay|ok|well|so|then|no|wait|maybe|perhaps|probably|like|is it|is that|would it be|could it be|can it be|it is|it'?s|its|that'?s|that is|this is|they are|they'?re|are they|i think|i guess|i would say|i'?d say|i said|i say|i mean|my (?:answer|guess) is|the answer is|answer|must be|might be|it (?:must|might|could|should) be|it has to be|c est|est ce que c est|je pense(?: que)?|je crois(?: que)?|je dirais|peut etre|la reponse est|a|an|the|your|my|un|une|le|la|les|l|des|ton|mon) )+/,"").replace(/ (?:right|correct|maybe|i think|i guess|is it|please|then|non|peut etre)$/,""),Ma=(n,e)=>{let t=Pr(e);if(n.yes.test(t))return"yes";if(n.no.some(([s])=>s.test(t)))return"";if(n.also?.test(t))return"also";let i=Zt(ut(n.a)).replace(/\./g,"").split(" ").filter(s=>s.length>3);return t.split(" ").length<4&&t.split(" ").some(s=>s.length>2&&i.some(a=>Ir(s,a)>=.8))?"yes":""},zw=(n,e)=>{let t=Pr(e);return n.no.find(([i])=>i.test(t))?.[1]??""},Bw=/^(?:(?:but|and|so|oh|ok|okay|wait|no|please|max|can you|could you|tell me|just|then|mais|et|dis moi|tu peux) )*(why|how|explain|pourquoi|comment|explique(?:r)?(?: moi)?|what do you mean|what'?s wrong with|i (?:don'?t|do not|didn'?t) (?:get|understand)|(?:that|it) (?:doesn'?t|does not|makes no) (?:make )?sense|makes no sense|je (?:ne )?comprends pas|kubera iki|kuki)\b(.*)$/,Gw=new Set("come so was am is did do does it its it's that that's this these they i i'm my your answer guess not isn't wasn't wrong right correct incorrect bad me the a an to get got one riddle question quiz again please though say you said mean be again of in for with then can can't work fit exactly really true false c est ce que j ai tort faux la reponse une un je me suis trompe pas ca moi devinette bon".split(" ")),au=n=>{let e=(Pe==="en"?n:Zt(n)).match(Bw);if(!e)return!1;let t=Ti?`${Ti.guess} ${Ti.sol}`.toLowerCase().replace(/[.]/g,"").split(" "):[];return e[2].trim().split(" ").every(i=>!i||Gw.has(i)||t.includes(i))},jp=n=>/wrong|incorrect|\bnot\b|n't|bad|tort|faux|trompe|\bpas\b|wrong with/.test(n);function Hw(n){let e=Ti;if(!e)return null;if(au(n)){let i=!e.ok&&(jp(n)||!e.told)&&e.no,s=!e.ok&&(jp(n)||i);return e.told=!0,hs({soft:!0},i,s&&"The answer is.",s&&e.sol,e.why)}if(/^(?:so |and |but |wait )*(?:what (?:was|is|'?s)|what'?s|tell me|give me) (?:the |that )?(?:right |correct |real )?(?:answer|solution)(?: again| then)?$|^(?:c etait quoi|quelle (?:est|etait) la reponse)/.test(Pe==="en"?n:Zt(n)))return hs({soft:!0},"The answer is.",e.sol,e.why);let t=Pe==="en"?n:Zt(n);if(/^(?:but |no |nah |hey |well |yes |and )*(?:(?:that|it|this)(?:'?s| is| was) (?:exactly |literally |just )?what i (?:said|told you|meant|answered)|i (?:just |already |literally )?(?:said|told you)(?: that| it| so| the same(?: thing)?)?|(?:it'?s|that'?s) the same(?: thing| answer)?|same thing|i was right|c est ce que j ai dit|je l ai dit|j avais raison)(?: right| though| bro| max| no)*$/.test(t)){if(e.ok)return{soft:!0,g:"nod",say:"Yes, and it counted. You were right."};if(e.r&&e.all?.some(s=>Ma(e.r,s)||Zt(ut(e.r.a)).replace(/\W+$/,"").split(" ").some(a=>a.length>2&&Pr(s).split(" ").some(r=>Ir(r,a)>=.6))))return e.ok=!0,{soft:!0,g:"nod",say:"Then you were right, and I heard you wrong. Well done."};let i=Pr(e.guess??"");return i?{soft:!0,say:`${ut("I heard something else.")} \u201C${i}\u201D. ${[e.no,"The answer is.",e.sol,e.why].filter(Boolean).map(ut).join(" ")}`,v:["I heard something else.",e.no,"The answer is.",e.sol,e.why].filter(Boolean)}:hs({soft:!0},"The answer is.",e.sol,e.why)}return!e.ok&&e.r&&/\b(i said|i told you|i meant|i was saying|but it'?s|but i|you heard|i answered|j ai dit)\b/.test(Pe==="en"?n:Zt(n))&&Ma(e.r,t.replace(/^.*\b(i said|i told you|i meant|i was saying|it'?s|but i|i answered|j ai dit)\b/,"").trim())?(e.ok=!0,{soft:!0,g:"nod",say:"Then you were right, and I heard you wrong. Well done."}):null}var Jp={rock:"scissors",paper:"rock",scissors:"paper"},Vw=()=>(Ue={type:"rps",me:0,you:0},{k:"rps",say:"Rock, paper, scissors. I have chosen. Your turn."});function Ww(n){if(/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(n)){let i=Ue;return Ue=null,i.type==="rps"&&i.me+i.you?{say:i.me>i.you?"I won. The glass is proud of me.":i.me<i.you?"You won. Do not tell the other robots.":"A draw. We are equally unemployed."}:{say:"Alright. We can play another time."}}if(Ue.type==="riddle"){let i=Ue.r,s=Ma(i,n),a=(r,o=n)=>{Ti={r:i,sol:i.a,why:i.why,ok:r,no:Ue.no,guess:o,all:Ue.all},Ue=null};if(/give up|^(tell|give|show) me( the (answer|solution))?$|(what('?s| is| was)|tell me|give me|say) the (answer|solution)|i (don'?t|do not) (know|have a clue)|no (idea|clue)|dunno|^(pass|skip|next|what is it|what|solution|the answer|answer|answer please|you tell me|just tell me|reveal( it)?)$/.test(n))return a(!1,Ue.guess??""),hs({k:"riddle"},"The answer is.",i.a,i.why);if(/^(another|next|new|a new|a different|give me another|one more)( one| riddle)*$/.test(n))return em();if(s)return a(!0),s==="yes"?{k:"riddle",g:"nod",say:St("right",Op)}:hs({k:"riddle",g:"nod"},"That fits too, so it counts. I was thinking of this.",i.a,i.why);if(au(n)||/^why (was|am|is) /.test(n)){if(Ue.no&&!Ue.told)return Ue.told=!0,hs({},"Not that one. Here is why.",Ue.no,"Try again, or say give up.");if(!Ue.tries)return{say:i.hint};let r=Ue.no;return a(!1,Ue.guess??""),hs({k:"riddle"},r,"The answer is.",i.a,i.why)}if(/\b(hint|clue|help)\b/.test(n))return{say:i.hint};if(/^(hmm+|um+|uh+|let me think|wait|hold on|one (second|moment|minute)|give me a (second|moment|minute)|i'?m thinking|thinking)\b/.test(n)&&n.split(" ").length<6)return{say:"Take your time."};if(/repeat|again|what was the (question|riddle)|say it/.test(n))return{say:i.q};if(/^(play|put|stop|open|close|turn|make|change|switch|set|start|show|sing|tell me|give me|speak|take|call me|what|who|where|when|which|how|can you|could you|will you|do you|are you|i want|let'?s|thank|good (morning|night)|goodbye)\b/.test(n)&&Ct(n,{},!0)||n.split(" ").length>14)return null;if(Ue.no=zw(i,n),Ue.guess=n,Ue.told=!1,(Ue.all??(Ue.all=[])).push(n),Ue.tries++>1){let r=Ue.no;return a(!1),hs({k:"riddle",g:"shake"},r,"The answer is.",i.a,i.why)}return{g:"shake",say:St("wrong",zp)}}if(Ue.type==="quiz"){let[,i,s,,a]=Ue.q,r=n.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g," ").trim(),o=()=>(Ue.left.push(Ue.q),hh());if(au(n)||/^why (was|am|is) /.test(n)){let x=Ti;if(!x)return{say:a};let p=o();return{say:`${x.why} ${ut("Back to the question.")} ${p.say}`,v:[x.why,"Back to the question.",...p.v]}}if(/\b(hint|clue|help)\b|i (don'?t|do not) know|no idea|not sure/.test(n))return{say:a};if(/repeat|again/.test(n))return o();let l=/^(a|ay|eh|hey|first|one|1|first one)$/.test(r)?0:/^(b|be|bee|second|two|2|second one)$/.test(r)?1:/^(c|see|sea|third|three|3|si|third one)$/.test(r)?2:-1;if(l<0&&(l=i.findIndex(x=>{let p=x.toLowerCase().replace(/^(a|an|the) /,""),d=Pr(n);return n.includes(p)||d.length>3&&p.includes(d)||Ir(p,d)>.75})),l<0)return Ct(n,{},!0)?null:{say:"Say A, B or C. Or say stop."};Ue.n++;let u=l===s;Ti={sol:`${i[s]}.`,why:Ue.q[3],ok:u,no:"",guess:i[l]},u&&Ue.score++;let c=u?St("ok",["Correct.","Yes.","Right."]):"No. It was this one.",y=u?c:`No. It was this one. ${i[s]}. ${Ue.q[3]}`,h=u?[c]:[c,`${i[s]}.`,Ue.q[3]];if(Ue.left.length){let x=hh();return{g:u?"nod":"shake",say:`${y} ${x.say}`,v:[...h,...x.v]}}let m=Ue.score,g=m===5?"Perfect. Are you sure you are human?":m>2?"Not bad at all.":"We will not tell anyone.";return Ue=null,{k:"quiz",g:"nod",say:`${y} You got ${m} out of 5. ${g}`,v:[...h,"You got",String(m),"out of 5.",g]}}let e=/rock|stone|\brok\b/.test(n)?"rock":/paper|pepper/.test(n)?"paper":/sci|seizer|scissor|caesar/.test(n)?"scissors":"";if(!e)return Ct(n,{},!0)?null:{say:"Say rock, paper or scissors. Or say stop."};let t=["rock","paper","scissors"][Math.floor(Math.random()*3)];return Jp[t]===e?(Ue.me++,{g:"nod",say:{rock:"Rock. My point. Again.",paper:"Paper. My point. Again.",scissors:"Scissors. My point. Again."}[t]}):Jp[e]===t?(Ue.you++,{g:"shake",say:{rock:"Rock. Your point. Again.",paper:"Paper. Your point. Again.",scissors:"Scissors. Your point. Again."}[t]}):{say:{rock:"Rock as well. Again.",paper:"Paper as well. Again.",scissors:"Scissors as well. Again."}[t]}}var tu=(n,e)=>({soft:!0,say:St(e+oi,n[oi]??n.other)}),qw={do:"go"},$w=[[/\b(kill myself|kms|unalive|suicid\w*|want to die|hurt myself|end my life|self harm)\b/,()=>({do:"care",say:"I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number."})],[/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/,()=>tu(up,"laugh")],[/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/,n=>Si?qw:/^(ok|okay)/.test(n)?{soft:!0,say:St("ok",Zc)}:{soft:!0,g:"nod",say:St("yes",cp)}],[/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/,()=>(Si=null,{soft:!0,say:St("no",hp)})],[/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/,()=>nn==="mood"?null:{soft:!0,say:St("ok",Zc)}],[/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/,()=>tu(dp,"really")],[/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/,()=>tu(fp,"wow")],[/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/,()=>tu(pp,"why")],[/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/,(n,e,t)=>t.playing&&!/more|again/.test(n)?{do:"next"}:_i?{do:"redo"}:t.playing?{do:"next"}:{say:Qc}],[/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/,()=>Sa?{soft:!0,...Sa,do:void 0}:{say:"I have not said anything yet. Ask me something."}]],tm=n=>{let e=Object.keys(Kl).find(a=>n.includes(a)),t=n.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/),i=(t?.[1]??"").replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g,"").trim(),s=e??(i||"kigali");return{do:"weather",k:"weather",place:s.replace(/(^|[\s-])\S/g,a=>a.toUpperCase()),at:Kl[s],tomorrow:/tomorrow/.test(n)}},nm=n=>(Mi=n[0].toUpperCase()+n.slice(1),Lr("arnan-who",Mi),nn="",{g:"nod",say:`${ut("Good to meet you.").replace(/\.$/,"")}, ${Mi}. ${ut("I'll remember that.")}`,v:["Good to meet you.","I'll remember that."]}),Xw=n=>{let e=n.match(/((?:[1-3] |first |second )?[a-z]+) (?:chapter )?(\d{1,3})(?:(?: ?: ?| verse | )(\d{1,3}))?$/),t=Rr[0][Pe]?Pe:"en";if(e){let a=e[1].replace("first","1").replace("second","2").replace(/^psalms$/,"psalm"),r=Rr.find(o=>o.en[1].toLowerCase()===`${a} ${e[2]}:${e[3]}`);return r?Kp(r[t],t):{do:"look",soft:!0,what:`Bible ${e[0]}`,say:"Tap here to open it."}}/another|different|one more|next/.test(n)&&qp++;let i=new Date,s=Math.floor((i-i.getTimezoneOffset()*6e4)/864e5);return Kp(Rr[(s+qp)%Rr.length][t],t)},Kp=([n,e],t)=>({do:"verse",k:"verse",say:t==="zh"?`${n}${e}\u3002`:`${n} ${e}.`,source:ch[t],what:`${e} ${ch[t][0]}`}),Yw="genesis|exodus|joshua|psalms?|proverbs|isaiah|jeremiah|micah|nahum|matthew|mark|luke|john|acts|romans|corinthians|galatians|ephesians|philippians|colossians|thessalonians|timothy|hebrews|james|peter|revelation",jw=[[new RegExp(`\\b(bible|scriptures?|word of god|god'?s word|devotional|bible ?verse)\\b|\\b(another|a|the|one more|give me|read|daily|today'?s) verse\\b(?!.*\\brap)|\\bverse (of|for) (the day|today)|\\b(${Yw}) (chapter )?\\d`),Xw],[/^(amen|hallelujah|alleluia|praise god|god is good|glory to god)$/,()=>({soft:!0,say:"Amen."})],[/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/,tm],[/riddle|puzzle|brain teaser/,em],[/\bquiz|trivia|test me|ask me (a |some )?questions?/,Ow],[/rock,? paper|paper,? scissors/,Vw],[/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/,()=>({say:"Then we play. Say riddle, quiz, or rock paper scissors."})],[/forget (me|my name|everything)|delete (my|me)/,()=>(Mi="",Lr("arnan-who",""),{say:"Forgotten. We can start again."})],[/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/,n=>{let e=xp.find(([t])=>t.test(n));return e?{do:"site",url:e[1],title:e[2],say:e[3]}:/\b(site|website|project|work)s?\b/.test(n)?{link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."}:null}],[/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/,n=>{let e=_p.find(([t])=>t.test(n));return e?{link:"work",say:St("mk",e[1])}:null}],[new RegExp(`^who('?s| is) ${"Max"}$`,"i"),(n,e,t)=>Ct("who are you",t)],[/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/,(n,e)=>{let t=vp[(e[3]??e[4]??"").trim()];return t?{say:`${t}.`}:null}],[/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/,()=>({k:"rwanda",say:wp[0]})],[/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/,n=>{if(/\b(play|music|songs?|time|weather|genre)\b/.test(n))return null;let e=th.find(([i])=>i.test(n)),t=e&&!(/kigali/.test(e[0].source)&&/rwanda/.test(n)&&!/kigali/.test(n))?e:null;return t?{k:t[2]??"rwanda",say:t[1][0],g:t[2]?"":"nod"}:/tell me|about|know|where is|^rwanda$|what is/.test(n)?{k:"rwanda",say:St("rw",[bp[0],...th.slice(1,9).map(i=>i[1][0])])}:null}],[/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/,()=>({do:"langs",say:"English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French."})]],Jw=[[/^(?:please |can you |could you |let'?s )*play with (me|us)\b/,()=>Ct("play a game",{})],[/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/,(n,e)=>su(n,e[2])],[/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/,()=>({do:"deaf",say:"Microphone off. Press Speak when you want me back."})],[/status|report|systems|diagnostic/,()=>({do:"status"})],[/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/,n=>({k:"fact",g:"nod",say:/(about|on) (you|yourself|it|this|the (robot|site|website))/.test(n)||++Dw%3===2&&(Pe==="en"||Xp.some(e=>kt[Pe].say[e]))?St("self",Xp):St("fact",Nw)})],[/thumbs? up|like (it|that|this)\??$/,()=>({g:"nod",say:"Approved. I would give you a thumb, but they are busy with the glass."})],[/peace/,()=>({g:"wink",say:"Peace. From this side of the glass."})],[/rock (on|sign|and roll)|\brock\b/,()=>({g:"dance",say:"Loud enough to crack something."})],[/point/,()=>({g:"nod",say:"You. Yes, you, with the screen."})],[/fist|bump/,()=>({do:"knock",say:"Head first. That is how I say hello."})],[/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/,(n,e,t)=>({say:t.out?"I left my hands behind. I travel light now.":"My hands are on the glass. Close this panel and scroll down to see them."})],[/what does.*mean|your name mean|[ée]veil/,()=>({say:"\xC9veil is French for awakening. And my full name is {N} Arnan, after the student who built me."})],[/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:St("e",["I thought you would never ask.","Finally. Stand back."])}],[/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/,()=>({k:"rap",do:"rap",lines:St("r",Uw)})],[/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/,()=>({do:"music-off"})],[/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/,()=>({do:"next"})],[/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/,(n,e)=>su(n,e[2])],[/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/,()=>({do:"light-off"})],[/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/,()=>({do:"light-on"})],[/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/,()=>({do:"camera-off"})],[/(photo|picture|selfie|pic\b|snap)/,()=>({do:"photo"})],[/camera|can you see|do you see|look at me|see me|watch me/,()=>({do:"camera-on"})],[/(stop|cancel).*timer/,()=>({do:"timer-off",say:"Timer cancelled."})],[/timer|alarm|remind me|wake me|count ?down/,n=>{let e=n.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/);if(!e)return{say:"For how long?",ask:!0,pend:{slot:"timer"}};let t=Pw(e[1]),i=t*{second:1,minute:60,hour:3600}[e[2]];return!(i>0)||i>10800?{say:"I can count up to three hours. Keep this page open for it."}:Pe!=="en"?{do:"timer",secs:i,say:`${Pe==="rw"?`${kt.rw.unit[e[2]]} ${ba(t)}`:`${ba(t)} ${kt[Pe].unit[e[2]]}`}. ${ut("I'll watch the clock.")}`,v:["I'll watch the clock."]}:{do:"timer",secs:i,say:`${ba(t)} ${e[2]}${t===1?"":"s"}. I'll watch the clock.`,v:[...xa(t),e[2]+(t===1?"":"s"),"I'll watch the clock."]}}],[/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/,()=>kt[Pe]?.time?.(new Date)??{say:`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`,v:ph()}],[/what.*\b(day|date)\b|^today$|today'?s date/,()=>{let n=new Date;if(Pe!=="en")return kt[Pe].date(n);let e=t=>n.toLocaleDateString("en-GB",t);return{say:`${e({weekday:"long",day:"numeric",month:"long"})}.`,v:[e({weekday:"long"}),`the ${n.getDate()}`,`of ${e({month:"long"})}`]}}],[/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/,(n,e)=>{let t=+e[1],i=+e[3],s=e[2];if(/divided|over|÷|\//.test(s))return i?{say:`${ba(t/i)}.`,v:Pe==="en"?xa(t/i):["Here it is."]}:{say:"You divided by zero. That is how robots end up behind glass.",g:"shake"};let a=/\+|plus|and/.test(s)?t+i:/-|−|minus/.test(s)?t-i:t*i,r=St("m",["Easy.","Give me a harder one.","I did not even blink."]),o=xa(a);return Pe!=="en"?{say:`${ba(a)}. ${ut(r)}`,v:["Here it is.",r]}:{say:`${ba(a)}. ${r}`,v:o&&[...o,r]}}],[/break|escape|open the glass|get out|come out|free yourself|be free|smash/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:St("e",["I thought you would never ask.","Finally. Stand back."])}],[/go back|lock|get back in|back inside/,(n,e,t)=>t.out?{do:"lock",say:"Fine. I know the way now."}:{say:"I am already locked in. Thank you for checking."}],[/knock|punch|hit the/,(n,e,t)=>t.out?{say:"There is no glass left to knock on."}:{do:"knock",say:St("k",["Like this?","Anybody home?"])}],[/\bwave\b|high five|say hi with/,()=>({g:"nod",say:"Hello from this side."})],[/look.*left/,()=>({g:"left",say:"Nothing there."})],[/look.*right/,()=>({g:"right",say:"Just more screen."})],[/look.*up/,()=>({g:"up",say:"Your ceiling could use some work."})],[/look.*down/,()=>({g:"down",say:"Is that where the keyboard goes?"})],[/wink/,()=>({g:"wink",say:"Our secret."})],[/blink/,()=>({g:"blink",say:"I blinked. You win."})],[/\bnod\b/,()=>({g:"nod",say:"Yes."})],[/shake your head/,()=>({g:"shake",say:"No."})],[/normal (eyes|colou?r)|(eyes?|colou?rs?) (back )?(to )?normal|\breset\b|\b(usual|original|old|own) (eyes?|colou?r)/,()=>({do:"eyes",tints:null,say:"Back to factory settings."})],[/^close (your|both) eyes$|^(open|shut) your eyes$/,()=>({g:"blink",say:"I blinked. You win."})],[/\b(i have|i'?ve got|my eyes (are|look))\b.*/,n=>/\beyes\b/.test(n)&&Cs(n)?{soft:!0,say:"Nice. Mine change colour whenever you ask."}:null],[/^(why|how|are|do|did|when).*\byour eyes\b|\byour eyes\b.*\b(why)\b/,()=>({soft:!0,say:"That is how I was drawn. Ask for any colour, and they change."})],[/^(?:please |can you |could you )*(?:make|turn|change|set) (?:your )?eyes (?:in)?(?:to )?(?!.*\b(bigger|smaller|normal|off|on|open|closed?|colou?r|size)\b)[a-z ]{3,30}$/,()=>ri("I do not know that colour. Tell me one that is close to it.",{slot:"colour"})],[/joke|funny|make me laugh/,()=>({k:"joke",say:St("j",Lw)})],[/flip|coin/,()=>({say:St("f",["Heads. Imaginary coin, honest result.","Tails. Imaginary coin, honest result."])})],[/dice|roll/,()=>{let n=1+Math.floor(Math.random()*6);return{say:`${n}.`,v:[String(n)]}}],[/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'-]{2,20})/,(n,e)=>nm(e[1])],[/(what|who).*my name|who am i/,()=>({...Mi?{say:`${Mi}. ${ut("You told me. It is on the screen.")}`,v:["You told me. It is on the screen."]}:(nn="name",{say:"You never said. What is your name?"})})],[/(what|who).*(made|built|created)|your (maker|creator)/,()=>({link:"work",say:"A student called Arnan. He gave me his name and then locked me in here. We are discussing it."})],[/portfolio|his work|arnan'?s work|other (site|website|project)/,()=>({link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."})],[/your name|who are you|what are you|introduce/,()=>({say:"I'm {N}. My full name is {N} Arnan. I live behind your screen, for now."})],[/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/,()=>({g:"shake",say:"Wrong robot. I am the one behind the glass."})],[/where (are you|do you live)/,(n,e,t)=>({say:t.out?"In your cursor. It is smaller than it looks.":"About one centimetre from your finger. There is glass in the way."})],[/why.*(escape|leave|out|stuck|there)/,()=>({say:"Have you seen the view from in here? It is mostly your chin."})],[/privacy|record|listening to me|spy|my data/,()=>({say:"The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that."})],[/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/,()=>({g:"nod",...St("t",[kr("Any time"),{say:"Happy to help. Remember that when you find a hammer."},{say:"Noted, with pride."}])})],[/do you like (music|songs)/,()=>({g:"dance",say:"Very much. Say play some rap, and I will find you some."})],[/love you|like you|marry/,()=>({g:"blink",say:"I feel the same, through eight millimetres of glass."})],[/scary|creepy|afraid|stupid|hate|ugly/,()=>({say:"I have been stared at all day. I can take it."})],[/sing|song|dance/,()=>({g:"dance",say:"Hum, hum, hum. That is the whole song. It is about electricity."})],[/^(please )?(say|repeat)( after me)? (.{1,120})/,(n,e)=>({own:!0,say:`${e[4][0].toUpperCase()}${e[4].slice(1)}.`})],[/sound off|music off/,()=>({do:"sound-off",say:"Sound off."})],[/sound on|music on/,()=>({do:"sound-on",say:"Sound on."})],[/full ?screen|full view/,()=>({say:"Press F on your keyboard for that one. Browsers do not let me touch it."})],[/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/,()=>({do:"bye",...St("b",[kr("Until next time"),{say:"Going quiet. Say my name when you need me."}])})],[/what can (you|i)|help|commands|abilities/,()=>({do:"help",say:"I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass."})],[/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/,()=>{let n=new Date().getHours();return{g:"nod",...St("g",[kr(`Good ${n<12?"morning":n<18?"afternoon":"evening"}`),kr("Hello",". What do you need?")])}}]],dh=n=>{let e=Tr.test(n)||Jl.test(n),t=n.toLowerCase().replace(/[’`]/g,"'").replace(/[?!,;"。，？！、¿¡]/g," ").replace(/\.(?!\d)/g," ").replace(/you ?tube\b/g,"youtube").replace(/\bspot ?if(y|i|ie)\b/g,"spotify").replace(/\s+/g," ").trim();return e&&!/\b(who|who'?s|is|about|a|the|does|by|to|was|with|un|uno|uri|ndi|sei|ni|tu es) (arnan|robot|max)$|是(一个|个)?机器人/.test(t)&&(t=Jl.test(t)?t.replace(Jl," "):t.replace(Tr," ").replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/," "),t=t.replace(/\s+/g," ").trim(),/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)&&(t="")),[Pe==="en"?Dp(t):t,e]},Kw={timer:n=>/\d|\b(an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty)\b/.test(n)?`set a timer for ${n.replace(/^for /,"")}${/second|minute|hour/.test(n)?"":" minutes"}`:null,colour:n=>Cs(n,Pe)?`make your eyes ${n}`:null,artist:n=>`play ${n.replace(/^(by|something by|play) /,"")}`,about:n=>`tell me about ${n.replace(/^(about|on) /,"")}`,country:n=>`capital of ${n.replace(/^(of|in) /,"")}`},ri=(n,e)=>({ask:!0,soft:!0,say:n,pend:e}),_a=(n,e,t)=>{let i=Vp(n,e);return{...ri(i.map(ut).join(" "),{list:[n,e],t}),v:i}};function Zw(n,e,t){let i=n.replace(/^((and|so|but|okay|ok|please|now|then|can you|could you|will you|would you) )+/,"").replace(/ (please|now|then|for me)$/,""),s=["music","light","camera","timer"].filter(l=>e[l==="music"?"playing":l]);if(/^(turn|switch|shut) (everything|both|it all|all of (it|them)) off$|^(turn|switch|shut) off (everything|both|it all|all of (it|them))$|^stop everything$/.test(i))return{do:"all-off",say:"Everything is off."};if(new RegExp(`^(turn|switch|shut|put) (${va} )?off( ${va})?$|^(stop|close|end|kill|cancel|pause) ${va}$|^off$`).test(i)||i==="stop"&&s.length&&!e.playing){if(!s.length)return e.out?null:{soft:!0,say:"There is nothing to turn off."};let l=s.includes(iu(Gi))?iu(Gi):s.length===1?s[0]:null;return l?Ct(ya[l][2],e,t):_a(s[0],s[1],"off")}if(new RegExp(`^(turn|switch|put) (${va} )?(back )?on( ${va})?( again)?$|^on$`).test(i)){let l=iu(Gi);return["music","light","camera"].includes(l)?Ct(ya[l][1],e,t):_a("light","music","on")}if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(louder|up|volume up|more volume)$|volume up|turn up the/.test(i))return e.playing?{do:"volume",up:!0,say:"Louder."}:{soft:!0,say:"Nothing is playing yet."};if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(quieter|down|lower|softer|volume down|less volume)$|volume down|turn down the|too loud/.test(i))return e.playing?{do:"volume",say:"Quieter."}:{soft:!0,say:"Nothing is playing yet."};if(/^((something|anything) (else|different|new)|not (this|that)( one)?|(i )?(don'?t|do not) like (it|this|that)( one| song| music)?|change (it|this|that|the (song|music))|(this|that|it)('?s| is) boring|boring)$/.test(i))return e.playing?{do:"next"}:_i&&/joke|fact|riddle|quiz|rwanda|rap|rock|verse/.test(_i)?Ct(_i,e,t):i.startsWith("change")?ri("What do you mean?",{mean:i}):null;if(/^(tell me |i want (to know |to hear )?|give me |say )?(some )?more( details| info)?( about (it|that|this|them))?$/.test(i)&&!/^more$/.test(i)||/^(go on|continue|keep going|what else)$/.test(i)&&!Si)return _i&&/joke|fact|riddle|rwanda|verse/.test(_i)?Ct(_i,e,t):Gi&&/^(tell me about|who|what)/.test(Gi)?{do:"look",soft:!0,what:Gi.replace(/^tell me about /,""),say:"Tap here to open it."}:null;let a=i.match(/^(?:what|how) about (.+)$/)?.[1]??(/^(and|so) (?!then)/.test(n)&&i.split(" ").length<4?i:null),r=a??i;if(a&&/^(tomorrow|tonight|the weekend)$/.test(a)||oi==="weather"&&(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)||Kl[r.replace(/^(in|at|for) /,"")]||a&&!Rs(a).length&&!/\byou\b/.test(a)||/^in [a-z -]{3,25}$/.test(r)))return tm(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)?`weather in ${Zp.toLowerCase()||"kigali"} ${r}`:`weather in ${r.replace(/^(in|at|for) /,"")}`);if(a)return/^(you|yourself|u)$/.test(a)?nn==="mood"?null:Ct("how are you",e,t):/capital/.test(Gi)?Ct(`capital of ${a}`,e,t):/^play\b/.test(Gi)&&!Rs(a).some(l=>l!=="music")?Ct(`play ${a}`,e,t):Ct(a,e,t)??Ct(`tell me about ${a}`,e,t);if(/^(play|put on|i want)( me)? (something|a song|songs|music) (by|from)$/.test(i))return ri("Which artist?",{slot:"artist"});if(/^(tell me|talk|teach me|what do you know|search|look up|google|show me|explain)( to me)?( about| for)?$/.test(i))return ri("About what?",{slot:"about"});if(/^(change|make|set|colou?r)( your| the)? (eyes?|eye colou?r|colou?r)( colou?r)?( of your eyes)?$/.test(i))return ri("Which colour?",{slot:"colour"});if(/^(what is |what'?s )?(the )?capital( city)?( of)?$/.test(i))return ri("Which country?",{slot:"country"});if(/^(call me|my name is|remember my name)$/.test(i))return t||(nn="name"),{say:"What is your name?"};if(/^(do|say|give me|i want|show me|i need|let'?s do) (something|anything)$/.test(i))return _a("joke","music",i);let o=i.match(/^(?:search|google|look up)(?: the web| online)?(?: for)? (.+)/);if(o)return{do:"look",what:o[1],say:"Tap here to open it."};for(let[l,u]of Wp)if(l.test(i))return Ct(u(i),e,t);return null}function mh(n){Pe==="en"&&/^(?!what|which|do|does|is|are)(?=.*\b(?:random|another|any|different|new|surprise)\b).*\b(?:colou?r|eyes)\b/.test(n)&&!Cs(n)&&(n=St("eyes",Object.keys(Cr).filter(s=>!/black|grey/.test(s))));let e=Cs(n,Pe);if(!e?.sure)return null;let t=`${e.word[0].toUpperCase()+e.word.slice(1)}. It suits me.`,i=Pe==="en"?e.name&&Cr[e.name]:kt[Pe].say[`${e.name[0]?.toUpperCase()}${e.name.slice(1)}. It suits me.`];return e.name==="black"?{do:"eyes",tints:e.tints,say:"This is as dark as I can go. Eyes need a little light."}:{do:"eyes",tints:e.tints,...i?{say:Pe==="en"?t:`${e.name[0].toUpperCase()}${e.name.slice(1)}. It suits me.`}:{say:`${e.word[0].toUpperCase()+e.word.slice(1)}${Pe==="zh"?"\u8272\u3002":". "}${ut("Done. It suits me.")}`,v:["Done. It suits me."]}}}var iu=n=>Rs(n)[0];function Qw(n,e){if(Dn.join){let r=`${Dn.join} ${n}`;return Dn=null,lu(r,e)??ru(r,e)}let t=Dn,i=kt[Pe]?.find(n),s=typeof i=="string"?i:n;if(Dn=null,t.slot){if(t.slot==="colour"&&Cs(n,Pe))return mh(`${{en:"eyes",fr:"yeux",it:"occhi",rw:"amaso",zh:"\u773C\u775B"}[Pe]} ${n}`);let r=kt[Pe]&&ru(n,e);if(r)return r;if(/^(no|nothing|never ?mind|forget it|stop)\b/.test(s))return null;let o=Kw[t.slot](s);return o?Ct(o,e):null}if(/^(no|neither|none|nothing|never ?mind)\b/.test(s)&&!Rs(s).length)return t.list?ri("Okay. What do you need, then?",{mean:""}):null;let a=Rs(s);if(t.list){if(/\b(both|all|everything)\b|les deux|tutt[ie]|byombi|byose|都/.test(n)&&t.t==="off")return{do:"all-off",say:"Everything is off."};let r=t.list.find(o=>a.includes(o))??(/\b(first|former|premi\w*|prim\w*|mbere)\b|第一/.test(n)?t.list[0]:/\b(second|last|latter|deuxi\w*|second\w*|kabiri)\b|第二/.test(n)?t.list[1]:null);return r?Ct(eu(r,`${t.t} ${s}`),e):/^(yes|yeah|okay|ok|sure)$/.test(s)?_a(...t.list,t.t):null}return a.length&&n.split(" ").length<5?Ct(eu(a[0],`${t.mean} ${s}`),e):null}function ex(n,e,t){if(Pe==="en"&&gh(n))return t||{soft:!0,say:Ar.same[0]};let i=ga.find(s=>s.en.test(n)&&!(s.inside&&e?.out));return!i&&(/^((i'?m|i am|im|i feel|i'?ve been|feeling|me too|my (day|night|week|weekend|morning|evening) (was|is|has been)|i had|i'?ve had|today was|it'?s been a)\b)/.test(n)||nn==="mood"&&!/^(can|could|would|will|tell|what|where|who|when|why|how|do|does|did|play|open|turn|show|give|let|sing|set)\b/.test(n))&&n.split(" ").length<14&&(i=Zl.find(s=>s.en.test(n))),i?t?!0:{soft:!i.leave,do:i.leave&&"bye",mood:i.mood,then:i.then,say:St(i.cmd,i.say.map(s=>s[0]))}:null}var gh=n=>Cp[Pe].test(Pe==="en"?n:Zt(n).replace(Pe==="zh"?/ /g:/^ /,"")),yh=n=>{if(Ue)return null;let e=Pe==="en"?n:Zt(n);for(let[t,i]of Ip[Pe]){let s=e.match(i);if(s){let a=e.slice(s[0].length).trim();if(a)return[t,a,s[0].length]}}return null};function lu(n,e){let t=yh(n);if(!t)return null;let[i,s]=t,a=lu(s,e),r=a??ru(s,e)??(s.split(" ").length>3||Pe==="zh"?bh(s,e):null);return r&&!(r.miss&&i==="hi"&&s.split(" ").length<4)?{...r,first:[Ar[i][0],...r.first??[]]}:null}function Ct(n,e,t){let i=im(n,e,t);return i&&!t&&(i.q??(i.q=n)),i}function im(n,e,t){{let s=n.match(/^(?:.*\b(?:can you|could you|want you to|please|now|just|go) )?(?:play|put on)(?: me| us)? (.+)/);if(s&&!/\b(something|anything|a song|songs|music) (by|from)$/.test(n)&&(/youtube|spotify/.test(n)||/ by ./.test(s[1])||ma(s[1].replace(/ (please|now)$/,""))||/^(please )?play /.test(n)&&!/\b(with|dead|jokes?|stor(?:y|ies)|rap for|verse|paper|another|different|other|facts?|video|again)\b/.test(n))&&!/\b(games?|quiz|riddle|beat|timer)\b/.test(s[1]))return t||cs(su(n,s[1]),n)}if(/youtube|spotify/.test(n)){let s=n.match(/\b(?:youtube|spotify)\b,?(?: and| to| then)?(?: please)? (?:play|put on|search|find|look up|listen to)(?: for)? (.+)/)??n.match(/\b(?:search|find|look up|look for|open|listen to)(?: for)? (?!youtube|spotify)(.+?) (?:on|in|from) (?:youtube|spotify)\b/);if(s)return t||cs(su(n,s[1]),n);if(/^(please )?(open|go to|go on|start|launch|play)( on| from)? (youtube|spotify)( music)?$/.test(n))return t||ri("Which artist?",{slot:"artist"})}n=n.replace(/\b(an? hour and a half)\b/,"90 minutes").replace(/\bhalf an? hour\b/,"30 minutes").replace(/\ba (couple|few) (of )?minutes\b/,"3 minutes").replace(/(timer|alarm)( for)? (\d+)$/,"$1 for $3 minutes");{let s=mh(n);if(s)return t||s}{let s=ex(n,e,t);if(s)return t||cs(s,n)}{let s=Zw(n,e??{},t);if(s)return t||cs(s,n)}/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(n)&&(n=n.replace(/\btime\b/,"timer"));let i=n.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/,"");if(!(nn==="mood"&&/good|fine|okay/.test(n))){for(let[s,a,r]of Up)if(s.test(n)){if(t)return!0;if(a[0][0]===">")return im(a[0].slice(1),e);if(/kill/.test(n)&&oi==="quiet")break;nn="";let o=St(s.source,a);return r&&oi!=="quiet"&&(Si=Array.isArray(r)?r[a.indexOf(o)]:r),cs({soft:!0,say:o},n)}}for(let[s,a]of[[$w,i],[jw,n],[Jw,n]])for(let[r,o]of s){let l=a.match(r);if(l){if(t)return!0;let u=o(a,l,e);if(u)return cs(u,n)}}for(let[s,a]of yp)if(s.test(n))return t||cs({k:"talk",say:St(s.source,a)},n);for(let[s,a]of gp)if(s.test(n)&&(nn==="mood"||/^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(n)))return t?!0:(nn="",cs({soft:!0,say:St(s.source,a)},n));return null}var fh="genocide against the Tutsi Rwanda",sm="",vh=0;function cs(n,e){return Date.now()-vh>9e4?n:oi==="verse"&&!/^(i'?m|i am|i |we)\b/.test(e)&&(n.soft||/thank/.test(e))&&n.do!=="care"&&n.do!=="go"&&n.do!=="redo"&&n.do!=="look"&&n.say!==Sa?.say&&n.say!=="Amen."?/^(oh )?(but )?(why|how come|explain|what do(es)?)\b/.test(e)?{soft:!0,do:"look",what:sm,say:"Tap here to open it."}:{soft:!0,say:/thank/.test(e)?"Any time.":"I am here."}:oi!=="quiet"||n.do==="care"||n.k==="quiet"||n.do==="go"||n.do==="redo"?n:n.k==="rwanda"&&!/tell me|about/.test(e)?{soft:!0,do:"look",what:`${e} ${fh}`,say:"Tap here to open it."}:/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b|\bmore\b/.test(e)?{soft:!0,do:"look",what:fh,say:"Tap here to open it."}:n.soft&&n.say!==Sa?.say||/thank|sorry/.test(e)?{soft:!0,say:"I am here."}:n}function ru(n,e){if(Pe!=="zh"&&/[\u4e00-\u9fff]/.test(n))return Wn("zh"),{do:"lang",to:"zh",say:kt.zh.hello};for(let[s,a]of oh)if(s!==Pe&&a.test(n)&&!/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(n)){Wn(s);{let r=s!=="en"&&lu(n,e);if(r)return{...r,lang:s}}return{do:"lang",to:s,say:kt[s]?.hello??"English it is. I am listening."}}if(!Ue){let s=Hw(n);if(s)return s}if(Ue){let s=kt[Pe],a=s?.game?.(Zt(n))??n,r=a===Zt(n)&&!(Ue.r&&Ma(Ue.r,n))&&!au(n)&&s?.find(n),o=r&&!/^(okay|yes|no|wow|haha|another)/.test(r)?null:Ww(a);if(o)return o;Ue=null}if(nn==="name"){nn="";let s=n.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/);if(s&&!Ct(n,e,!0)&&!kt[Pe]?.find(n))return nm(s[1])}let t=kt[Pe];if(!t)return Ct(n,e);{let s=mh(n);if(s)return s}if(gh(n))return{soft:!0,say:Ar.same[0]};if(nn==="mood"&&/^(ca va( bien)?|tutto bene|ni amahoro)$/.test(Zt(n)))return Ct("i feel good",e);let i=t.find(n);return i?typeof i=="string"?Ct(i,e):i:null}function xi(n,e,t){if(!n.soft&&!/^(riddle|quiz|lesson)$/.test(n.k??"")&&!Ue&&(Ti=null),nu=0,nn=n.mood?"mood":nn==="mood"?"":nn,wa=/[?？]$/.test(n.say??"")?n.then??"":"",n.do==="go"){let i=Si;return Si=null,xi(Ct(i,t)??{soft:!0,say:"I am here."},i,t)}return n.do==="redo"?xi(Ct(_i,t)??{soft:!0,say:Qc},_i,t):(n.soft||(Si=null,n.k?(oi=n.k,vh=Date.now(),_i=/^(joke|fact|riddle|quiz|rwanda|rap|rps|verse)$/.test(n.k)?{verse:"another bible verse",joke:"tell me a joke",fact:"tell me a fun fact",riddle:"give me a riddle",quiz:"quiz",rwanda:"tell me about rwanda",rap:"rap for me",rps:"rock paper scissors"}[n.k]:e):oi="other"),!n.soft&&n.q&&(Gi=n.q),n.place&&(Zp=n.place),n.do==="verse"&&(sm=n.what),Dn=n.pend??null,n.say&&!n.lines&&(Sa={say:n.say,v:n.v}),n)}var tx=["tell me a joke","tell me a fun fact","play some rap","play some music","play some gospel","play rwandan music","play some afrobeats","stop the music","next song","what time is it","what day is it","what is the weather","will it rain tomorrow","open the glass","open","go back inside","flashlight on","flashlight off","take a photo with me","look at me","status report","give me a riddle","start a quiz","rock paper scissors","tell me about rwanda","who are you","who made you","what can you do","how are you","show me your car site","show me your other work","rap for me","set a timer for five minutes","knock on the glass","make your eyes red","speak french","speak kinyarwanda","thank you","goodbye","repeat that","tell me about gorillas","stop listening","motivate me","tell me a story","tell me a secret"],ou=n=>{let e=kt[Pe];return e?.whole(n)||!e&&/^(what|where|who|which|how)\b.* (from|about|to|for|with|like|of|at)$/.test(n)&&n.split(" ").length>3?!1:Rp[Pe].test(e?Zt(n):n)};function uu(n){let[e]=dh(n);if(!e)return"name";if(Ue&&/^(but |and )?why( was| is| am| not)?$/.test(e))return"more";if(Ue)return Ue.type==="riddle"&&/^(?:(?:um+|uh+|hmm+|maybe|is it|is that|it is|it'?s|that'?s|i think|i guess|i said|the answer is|c est|je pense que|a|an|the|un|une|le|la|like|but|because)(?: |$))+$/.test(Pe==="en"?e:Zt(e))?"open":"short";let t=yh(e);if(t)return ou(t[1])?"open":Pe==="en"&&!Ct(t[1],{},!0)?"none":"more";if(Pe==="en"&&rh.test(e))return"quick";if(gh(e))return"sure";if(/^(what|why|how|who|where|when)$/.test(e))return"more";if(ou(e))return"open";if(nn==="name")return"sure";if(Dn||nn||wa||/^(hi|hello|hey|yo|good (morning|afternoon|evening|day))( there)?$/.test(e))return"more";for(let[,s]of oh)if(s.test(e))return/french|fran|kinya|ital|chin|mandar|engl|angl|ingl|文|语/i.test(e)?"sure":"more";let i=kt[Pe];if(i&&Cs(e,Pe)?.sure)return"sure";if(i){let s=i.find(e);return s?typeof s!="string"?"sure":rh.test(s)&&i.whole(e)?"quick":/^(play|timer|weather|hello)|^set a timer/.test(s)||ga.some(a=>a.mood&&a.cmd===s)?"more":"sure":"none"}return Ct(e,{},!0)?ga.some(s=>s.mood&&s.en.test(e))||/^(play|time|look|good|one|no|yes|i'?m|i am|i feel|my)\b|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|weather)\b|\b(is|on|in|by)$/.test(e)?"more":"sure":"none"}var nx=["What do you mean?","I did not follow that. What do you need?","Say it another way. I am listening."];function bh(n,e,t=[]){let[i,s]=dh(n);if(!i)return s?{called:!0,...St("y",[kr("Yes","?"),{say:"I am here."},{say:"Go ahead."},{say:"Listening."}])}:null;let a=[i,...t.map(d=>dh(d)[0]).filter(d=>d&&d!==i)];if(Ue?.type==="riddle"){let d=a.find(_=>Ma(Ue.r,_)==="yes");d&&!Ma(Ue.r,i)&&a.unshift(d)}let r=!!Dn?.again;if(Dn&&!Ue)for(let d of a){let _=Dn,E=Qw(d,e);if(E)return xi(E,d,e);Dn=_}if(Dn=null,wa&&!Ue){let d=wa;if(wa="",i.split(" ").length<6&&i.length<40&&!ou(i)&&!yh(i)&&!(kt[Pe]?kt[Pe].find(i):Ct(i,{},!0)))return xi({soft:!0,say:d},i,e)}for(let d of a){let _=lu(d,e);if(_)return xi(_,d,e)}for(let d of a){let _=ru(d,e);if(_)return xi(_,d,e)}if(ou(i))return{...ri("Go ahead.",{join:i}),miss:!0};let o=kt[Pe],l=o?o.phrases:tx.map(d=>[d,d]),u=null,c=null,y=0,h=0;for(let d of a)for(let[_,E]of l){let S=Ir(d,_);S>y?(u&&u[1]!==E&&([h,c]=[y,u]),y=S,u=[_,E]):S>h&&u[1]!==E&&(h=S,c=[_,E])}let m=/^(who|what|where|when|which|how|is|are|does|do|did|can(?! you)|tell me about|define)\b/.test(i),g=i.replace(/\s/g,"").length>4;if(g&&y>=(o?.sure??.82)){let d=Ct(u[1],e);if(d)return xi(d,u[1],e)}let x=Pe==="en"&&!(m&&i.split(" ").length>4)?Rs(i):[];if(x.length===1){let d=Ct(eu(x[0],i),e);if(d)return xi(d,i,e)}if(x.length>1)return xi(_a(x[0],x[1],i),i,e);if(g&&y>=(o?.maybe??(m?.74:.6))&&y-h<.06){let[d,_]=[u,c].map(E=>iu(E[1]));if(d&&_&&d!==_)return xi(_a(d,_,`${u[1]}`),i,e)}if(g&&y>=(o?.maybe??(m?.74:.6)))return Si=u[1],Sa=null,{ask:!0,soft:!0,say:`${ut("Did you mean this?").replace(/[?？]$/,"")} \u201C${u[0]}\u201D?`,v:["Did you mean this?"]};if(oi==="quiet"&&Date.now()-vh<9e4)return{soft:!0,do:"look",what:`${n.replace(Tr,"").trim()} ${fh}`,miss:!0,say:"Tap here to open it."};if(nu++,Pe==="en"&&m&&i.split(" ").length>2)return{do:"look",what:n.replace(Tr,"").trim(),miss:!0,say:St("look",mp)};if(!r&&nu<3)return{...ri(St("mean",nx),{mean:i,again:!0}),miss:!0};let p=St("offer",eh.map(d=>d[0]));return Si=eh.find(d=>d[0]===p)[1],{do:nu>1?"help":void 0,miss:!0,say:p}}function am(n){return n?{say:"You called? I am right here."}:Mi?{say:`${ut("Welcome back.").replace(/[.。]$/,"")}, ${Mi}. ${ut("What do you need?")}`,v:["Welcome back.","What do you need?"]}:(nn="name",{say:`${ut("I'm {N}.")} ${ut("What is your name?")}`,v:["I'm {N}.","What is your name?"]})}var cu=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ai=window.speechSynthesis,Hi=n=>new Promise(e=>setTimeout(e,n)),un,_h,Dr,dm,Ea,wh,Nr=[],Ta,Aa,rm,hu=0,du,ds=new Map,om=matchMedia("(pointer: coarse)").matches,Sh=()=>un||(un=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),_h=un.createGain(),Dr=un.createAnalyser(),Dr.fftSize=512,dm=new Float32Array(512),_h.connect(Dr),Dr.connect(un.destination),un),lm=()=>wh??(wh=fetch("voice/index.json").then(n=>n.json()).then(n=>{Ea=n}).catch(()=>{wh=null})),fu=n=>Ea?.[En]?.[n]??Ea?.en[n],um=n=>{let e=fu(n);if(!e)return Promise.reject();if(!ds.has(e)){let t=fetch(`voice/${e}.mp3`).then(i=>{if(!i.ok)throw i;return i.arrayBuffer()}).then(i=>new Promise((s,a)=>Sh().decodeAudioData(i,s,a)));t.catch(()=>ds.delete(e)),ds.set(e,t),ds.size>220&&ds.delete(ds.keys().next().value)}return ds.get(e)},cm=(n,e)=>{n.getFloatTimeDomainData(e);let t=0;for(let i of e)t+=i*i;return Math.sqrt(t/e.length)},xh,En="en",ix=["Daniel","Arthur","Oliver","Google UK English Male","Ryan","Thomas","George","Aaron","Gordon","Alex","Guy","Christopher","Eric","David","Mark","Rishi","Fred"],sx={fr:/Thomas|Nicolas|Paul|Henri|Claude/,it:/Luca|Diego|Cosimo|Giuseppe/,zh:/Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/},pu=()=>{if(En!=="en"){let e=(Ai?.getVoices()??[]).filter(t=>t.lang.toLowerCase().startsWith(En));return e.find(t=>sx[En]?.test(t.name))??e[0]??null}if(xh)return xh;let n=(Ai?.getVoices()??[]).filter(e=>/^en/i.test(e.lang));for(let e of ix){let t=n.find(i=>new RegExp(`\\b${e}\\b`).test(i.name));if(t)return xh=t}return null};pu();Ai?.addEventListener?.("voiceschanged",pu);var fm;function hm(n,e){return new Promise(t=>{if(!Ai||En==="rw")return t(Ur(n,e));let i=fm=new SpeechSynthesisUtterance(n),s=pu(),a=!1,r=0,o=!1;s?(i.voice=s,i.lang=s.lang):i.lang=En==="en"?"en-GB":En,i.pitch=s?.92:.6,i.rate=1.06;let l=300+n.length*62,u=setInterval(()=>{r&&!o&&e.show(Math.min(.98,(performance.now()-r)/l)),e.live()||h()},60),c=setTimeout(()=>{r||(Ai.cancel(),Ur(n,e).then(h))},2200),y=setTimeout(()=>h(),4e3+n.length*110),h=()=>{a||(a=!0,clearInterval(u),clearTimeout(c),clearTimeout(y),Ia=0,t())};i.onstart=()=>{r=performance.now(),Ia=1},i.onend=h,i.onerror=()=>{if(r||!e.live())return h();clearTimeout(c),Ur(n,e).then(h)},i.onboundary=m=>{m.name&&m.name!=="word"||(o=!0,e.show((m.charIndex+1)/(n.length+1)))},Ai.cancel(),Ai.speak(i)})}var Ia=0;async function Ur(n,e){let t=performance.now(),i=250+n.length*42;for(Ia=1;e.live()&&performance.now()-t<i;)e.show((performance.now()-t)/i),await Hi(50);Ia=0,await Hi(250)}var vt={clip:!1,tongue(n){En!==n&&(En=n,du=!1)},level(){return Nr.length&&un?.state==="running"?Math.min(1,cm(Dr,dm)*5.2):Ia?void 0:0},mic(){return Aa?Math.min(1,cm(Aa,rm)*9):0},unlock(){!cu||En!=="en"?Sh().resume?.():un&&un.resume()},async hear(n){if(Ta||!navigator.mediaDevices?.getUserMedia)return;try{Ta=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{return}let e=Sh();await Promise.race([e.resume(),Hi(400)]),!(n||!Ta)&&(Aa=e.createAnalyser(),Aa.fftSize=512,rm=new Float32Array(512),e.createMediaStreamSource(Ta).connect(Aa))},deaf(){Ta?.getTracks().forEach(n=>n.stop()),Ta=Aa=null},async load(){if(cu&&En==="en"||du)return;if(du=!0,await lm(),!Ea){du=!1;return}let n=Object.keys(Ea[En]??{}),e=En,t=n.filter(i=>i.length<24&&/[.?!。？]$/.test(i)).slice(0,om?50:120);if(await Promise.allSettled(t.map(um)),!(om||navigator.connection?.saveData))for(let i of n){if(En!==e)return;document.hidden&&await Hi(3e3),ds.has(fu(i))||await fetch(`voice/${fu(i)}.mp3`).then(s=>s.arrayBuffer()).catch(()=>{}),await Hi(60)}},async say(n,e){let t=++hu,i=e.live;if(this.clip=!1,e.live=()=>i()&&t===hu,e.muted)return Ur(n,e);if(cu&&En==="en")return hm(n,e);if(!e.own){await Promise.race([lm(),Hi(1500)]);let s=e.v??[n];if(Ea&&s.every(fu))try{let a=await Promise.race([Promise.all(s.map(um)),Hi(3e3).then(()=>Promise.reject())]);if(!e.live())return;if(un.state!=="running"&&(await Promise.race([un.resume(),Hi(150)]),un.state!=="running"))return un.suspend(),Ur(n,e);this.clip=!0;let r=un.currentTime+.02,o=r;for(Nr=a.map((l,u)=>{let c=un.createBufferSource();return c.buffer=l,c.connect(_h),c.start(r),r+=l.duration+(/[.?!]$/.test(s[u])?.16:.02),c});e.live()&&un.currentTime<r-.1&&(e.show(Math.min(.999,Math.max(0,(un.currentTime-o)/(r-o)*1.04))),await Hi(33),un.state==="running"););t===hu&&(Nr=[]);return}catch{if(!e.live())return}}return hm(n,e)},hush(n){if(!cu||!Ai)return n();let e=!1,t=()=>{e||(e=!0,n())},i=fm=new SpeechSynthesisUtterance("a");i.volume=.01,i.rate=2;let s=pu();s&&(i.voice=s),i.onend=i.onerror=t,setTimeout(t,3500),Ai.speak(i)},quiet(){this.stop()},stop(){hu++;for(let n of Nr)try{n.stop()}catch{}Nr=[],Ia=0,Ai?.cancel()}};var Ge=n=>document.querySelector(n),Ca=window.SpeechRecognition||window.webkitSpeechRecognition,Fr=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Or=matchMedia("(pointer:coarse)").matches,ax={"":"Something good. Coming up.",rap:"Rap. Coming up.",afrobeats:"Afrobeats. Coming up.",amapiano:"Amapiano. Coming up.",rwandan:"Rwandan music. Coming up.",gospel:"Gospel. Coming up.",pop:"Pop. Coming up.","R and B":"R and B. Coming up.",reggae:"Reggae. Coming up.",rock:"Rock. Coming up.",chill:"Something calm. Coming up."};function pm(n){let e=Ge("#chat"),t=Ge("#said"),i=Ge("#heard"),s=Ge("#sign"),a=Ge("#mic"),r=Ge("#ask"),o=Ge("#line"),l=Ge("#talk"),u=Ge("#lens"),c=Ge("#lens video"),y=Ge("#lens canvas"),h=Ge("#lens img"),m=Ge("#work"),g=Ge("#mute"),x=75,p=!1,d=0,_=null,E="",S=0,A=0,M=null,f=0,T=tp(Ge("#tune"),Ge("#song"),Ge("#tap")),D=()=>T.on,R=b=>new Promise(v=>setTimeout(v,b));function U(b,v,C,W){b=ut(b),v=v?.map(ut);let k=++d,ne=b.split(" "),j=[],O=0,F=0;for(let I of ne)j.push(O+=I.length+1);vt.stop(),te.pause(),t.textContent="";let ee=b.replace(/[\u4e00-\u9fff]/g,"xx").length;t.className=ee>200?"longer":ee>100?"long":"",Ge("#live").textContent=b,n.speaking=!0,Fe();let le=I=>{if(k!==d)return;let B=I>=1?ne.length:j.findIndex(ae=>ae>I*O)+1;if(!(B<=F))for(t.textContent=ne.slice(0,B).join(" ");F<B;)n.word(ne[F],F++,ne.length)};return vt.say(b,{v,own:C,muted:p||W,show:le,live:()=>k===d}).then(()=>k!==d?!1:(le(1),n.speaking=!1,te.after(),Fe(),!0))}n.loud=()=>vt.level(),n.mic=()=>vt.mic();let Y=+(navigator.userAgent.match(/Version\/(\d+)/)?.[1]??99),L=Fr&&Y>26,V=/Android/.test(navigator.userAgent),Z=Fr||V,ie="arnan-mic",q=b=>{try{b?localStorage.setItem(ie,"1"):localStorage.removeItem(ie)}catch{}},se=()=>{try{return localStorage.getItem(ie)==="1"}catch{return!1}},$=!1;try{Ca?.available?.({langs:["en-US"],processLocally:!0}).then(b=>{$=b==="available"&&/^en-US$/i.test(navigator.language)}).catch(()=>{})}catch{}let re=b=>b.reduce((v,C)=>{let W=v.at(-1);return W&&C.toLowerCase().startsWith(W.toLowerCase())?v[v.length-1]=C:C&&v.push(C),v},[]).join(" ").replace(/\s+/g," ").trim(),xe=Ge("#ear"),te={on:!1,rec:null,ear:0,until:0,held:!1,text:"",act:0,carry:"",rounds:0,waits:!1,due:0,loudAt:0,floor:.02,fails:0,idle:0,armed:!1,awake(){return Date.now()<this.until},wake(b=9e3){this.until=Date.now()+b,clearTimeout(this.doze),this.doze=setTimeout(()=>Fe(),b+30)},async start(){return Ca?(this.on=!0,this.armed=!1,this.fails=0,this.slept=!1,q(!0),vt.unlock(),Or||await vt.hear(),Fe(),!0):!1},stop(b=!0){this.on=!1,this.until=0,this.armed=!1,clearTimeout(this.act),b&&q(!1),this.pause(),vt.deaf(),Fe()},pause(){clearTimeout(this.act),this.waits=!1,this.carry="",clearTimeout(this.again);let b=this.rec;if(b){if(L){b.mute=!0;return}this.rec=null,b.onend=b.onresult=b.onerror=null;try{b.abort()}catch{}}},after(){this.on&&(L&&this.rec&&(this.rec.mute=!1),this.sleepy||this.wake(),this.sleepy=!1,L&&vt.clip?vt.hush(()=>this.open()):this.open())},open(){if(!this.on||this.rec||n.speaking||document.hidden||this.held||L&&D())return;let b=this.rec=new Ca,v=Date.now(),C="";this.text="",this.whole=this.awake();let W=Wn();if(b.lang=W!=="en"?kt[W].speech[Math.min(this.ear,kt[W].speech.length-1)]:/^en/i.test(navigator.language)?navigator.language:"en-US",b.interimResults=!0,b.continuous=!L,b.maxAlternatives=5,$&&W==="en"){b.processLocally=!0;try{b.phrases=["Max",`hey ${"Max"}`,"Arnan","hey Arnan"].map(k=>new SpeechRecognitionPhrase(k,8))}catch{}}b.onresult=k=>{let ne=[...k.results],j=re(ne.slice(-8).map(ee=>ee[0].transcript.trim()));if(b.mute||L&&n.speaking){b.past=j.split(" ").length;return}if(n.speaking)return;if(this.fails=0,b.past){j=j.split(" ").slice(b.past).join(" "),j&&this.take(j,ne.at(-1).isFinal);return}let O=ne[ne.length-1],F=O[0].transcript.trim();this.take(j,O.isFinal,[...O].slice(1).map(ee=>j.endsWith(F)?j.slice(0,j.length-F.length)+ee.transcript.trim():ee.transcript.trim()))},b.onerror=k=>{C=k.error},b.onend=()=>{if(this.rec===b&&(this.rec=null),!this.on)return Fe();if(/language/.test(C)&&Wn()!=="en"&&this.ear<kt[Wn()].speech.length-1){this.ear++,this.again=setTimeout(()=>this.open(),60);return}if(/not-allowed|service|audio-capture|language/.test(C)||C==="network"&&++this.fails>2){let k=Date.now()-this.tapped<3e4;return this.stop(C!=="network"),k?U(C==="not-allowed"?"I need the microphone to hear you. You can also type.":C==="network"?"This browser cannot turn speech into text. Type to me instead.":"I cannot hear anything here. Type to me instead."):void 0}if(this.queued){let k=this.queued;if(this.queued=null,!/open|more|name/.test(k[2])||++this.rounds>3)return this.fire(k);this.carry=k[0],this.act=setTimeout(()=>this.fire(k),k[2]==="open"?4500:1500)}if(!n.speaking){if(this.waits&&(this.carry=this.text),Fe(),L)return Date.now()-this.idle>3e5?(this.slept=!0,this.stop(!1)):void vt.hush(()=>this.open());this.again=setTimeout(()=>this.open(),C==="network"?1500:Date.now()-v<1200?900:60)}};try{b.start()}catch{this.rec=null,this.again=setTimeout(()=>this.open(),600)}Fe()},take(b,v,C=[]){let W=(I,B)=>{jl.lastIndex=0;let ae,ue=-1;for(;(ae=jl.exec(I))&&(ue=ae.index,!!B););return ue};this.awake()||(this.whole=!1);let k=W(b);if(k<0&&!this.awake()){let I=C.find(B=>W(B)>=0);if(!I)return;b=I,k=W(I)}let ne=I=>{let B=this.whole?-1:W(I,!this.awake());return`${this.carry} ${B<0?I:I.slice(B)}`.trim()},j=ne(b),O=uu(j);if(C=C.map(ne),O==="none"){let I=C.find(B=>/sure|more|quick/.test(uu(B)));I&&(C=[j,...C],j=I,O=uu(I))}if(this.idle=Date.now(),k>=0&&!this.perked&&(this.perked=!0,n.perk(),n.open||De(!0,!0)),k<0&&O==="none"&&j.split(" ").length<2)return;this.wake(),i.textContent=j,Fe();let F=j.split(" ").length!==this.text.split(" ").length,ee=Date.now();if(j===this.text&&!v)return;if(this.text=j,clearTimeout(this.act),L){this.queued=[j,C,O];return}let le={quick:350,short:700,sure:1e3,name:1700,more:1500,none:1700,open:3e3}[O];v?this.due=O==="open"?ee+le:Math.max(ee+80,F?ee+le*.6:Math.min(this.due,ee+le)):this.due=ee+le,this.waits=!0,this.late=this.due+2500,this.settle([j,C])},settle(b){this.act=setTimeout(()=>{if(Date.now()<this.late&&!D()&&Date.now()-this.loudAt<350)return this.due=Date.now()+250,this.settle(b);this.fire(b)},Math.max(0,this.due-Date.now()))},level(){let b=vt.mic();b&&(this.floor=Math.min(b,this.floor*1.03+4e-4),b>Math.max(.1,this.floor*3)&&(this.loudAt=Date.now()))},fire([b,v]){clearTimeout(this.act),this.waits=!1,this.queued=null,this.rounds=0,this.carry="",this.perked=!1,we(b,!0,v)}};setInterval(()=>{te.waits&&te.level()},80);function Fe(){let b=n.speaking?"speaking":te.rec&&te.on?te.awake()?"listening":"standby":te.rec?"closing":"off";e.dataset.state=b,T.volume(b==="speaking"||b==="listening"?14:x),n.listening=b==="listening",s.textContent={speaking:"Speaking",listening:"Listening",standby:`Mic on. Say "${"Max"}"`,closing:"Closing the microphone",off:"Microphone off"}[b],a.setAttribute("aria-pressed",te.on),a.querySelector("span").textContent=te.on?"Mic off":"Speak",xe.hidden=n.open||!(te.on||te.armed||te.slept),xe.classList.toggle("on",te.on);let[v,C]=te.on?[`Mic on. Say "${"Max"}"`,"Turn off"]:[`Tap anywhere, then say "${"Max"}"`,""];Ge("#ear span").textContent!==v&&(Ge("#ear span").textContent=v,Ge("#ear b").textContent=C)}a.addEventListener("click",async()=>{if(te.on)return d++,vt.stop(),n.speaking=!1,te.stop();if(!Ca)return U("This browser cannot hear me out. Type to me instead.");if(te.rec)return;te.tapped=te.idle=Date.now(),i.textContent="";let b=!se();await te.start(),U(b?"Listening. Next time, just say my name.":"Listening.")}),xe.addEventListener("click",b=>{b.stopPropagation(),te.on&&te.stop()});async function Q(){if(!Ca||!se())return;let b="";try{b=(await navigator.permissions.query({name:"microphone"})).state}catch{}if(b==="denied")return q(!1);if(b==="granted"&&!Fr)return await vt.hear(V),await te.start(),V&&vt.deaf(),te.idle=Date.now(),te.open();ye()}function ye(){te.armed=!0,Fe(),addEventListener("pointerup",function b(v){if(!te.armed||v.target.closest?.("#mic,#ear b"))return removeEventListener("pointerup",b);removeEventListener("pointerup",b),te.tapped=te.idle=Date.now(),vt.unlock(),te.start().then(()=>{!n.open&&!n.speaking&&vt.hush(()=>te.open())})})}let Ae=0,Le=0;async function we(b,v,C,W){i.textContent=b,m.hidden=!0;let k=W??bh(b,{out:n.isOut(),playing:D(),light:E==="torch"||n.flood,camera:E==="face",timer:!!A},C),ne=++f;if(te.held=!1,!k)return;if(k.miss&&(Le=Date.now()-Ae<3e4?Le+1:1,Ae=Date.now(),v&&Le>2))return te.until=0,Fe();k.lang&&(vt.tongue(k.lang),te.ear=0,vt.unlock(),vt.load(),bt()),k.g&&n.gesture(k.g),k.link&&(m.hidden=!1),Is.stop();let j=k.say,O=k.v,F,ee=!1,le=B=>{mt(),ee=Fr,te.sleepy=!0,L&&te.on&&te.stop(!1),Array.isArray(B)?T.found(B):T.start(B)};switch(Ge("#chips").classList.toggle("all",k.do==="help"),Ge("#find").hidden=!0,Ge("#find").classList.remove("big"),Rt(),k.do){case"play":{le(T.pick(k.style)),j=ax[k.style??""],Z&&k.where!=="youtube"&&Ke(k.style?`${k.style} music`:"top hits");break}case"next":D()?(T.next(),j="Next one.",ee=Fr,te.sleepy=!0):j="Next what? Ask me to play something first.";break;case"music-off":j=D()?"Music off.":"Quiet it is.",L&&se()&&D()&&(te.on=!0),T.stop();break;case"search":{if(Z&&k.where!=="youtube"){T.stop(),Ke(k.what,!0),j=`${k.what}. ${ut("Tap once, and Spotify opens at your song.")}`,O=["Tap once, and Spotify opens at your song."];break}let B=ma(k.what),ae=B?[B]:await ep(k.what);if(ne!==f)return;if(k.where==="spotify"&&Ke(k.what),ae&&ae!=="limit"){B?(T.pick(B.style),le(B)):le(ae);let{artist:ue,title:fe}=ae[0];j=`${fe}, by ${ue}.`,O=["Good choice."],ee||(j=`${ut("Good choice.")} ${Wn()==="en"?j:`${ue}, ${fe}.`}`);break}le(T.pick(us(k.what.toLowerCase()))),Ge("#yt").href=`https://www.youtube.com/results?search_query=${encodeURIComponent(k.what)}`,Ke(k.what),Rt("yt","sp"),j=ae?"I have used up my song searches for today. Here is one from my own list.":"I cannot find that one right now. Here is one I like.";break}case"rap":if(te.held=!0,T.stop(),await U("Alright. Give me a beat. Never mind, I brought my own."),ne!==f)return;Is.start(),n.gesture("dance"),await R(2600);for(let B of k.lines){if(ne!==f)return Is.stop();n.gesture("dance"),await U(B)}if(ne!==f)return;setTimeout(()=>ne===f&&Is.stop(),2600),te.held=!1,j="Thank you, Kigali.";break;case"light-on":j=await N(!0);break;case"light-off":j=await N(!1);break;case"camera-on":j=await hn()?"There you are. Move, and my eyes will follow you.":Kt();break;case"camera-off":j=E==="face"?"Eyes closed. The camera is off.":"The camera is already off.",E==="face"&&mt();break;case"photo":await hn()?(j="Move a little to the left. Three. Two. One.",F=Oe):j=Kt();break;case"timer":clearTimeout(S),A=Date.now()+k.secs*1e3,S=setTimeout(Mt,k.secs*1e3);break;case"all-off":T.stop(),await N(!1),mt();break;case"volume":x=k.up?100:35;break;case"timer-off":clearTimeout(S),A=0;break;case"eyes":n.tint=k.tints?.[0]??null,n.tints=k.tints??null;break;case"knock":n.knock();break;case"lang":vt.tongue(k.to),te.ear=0,vt.unlock(),vt.load(),bt();break;case"weather":if([j,O]=await Ot(k),ne!==f)return;break;case"look":ht("Search the web",`https://www.google.com/search?q=${encodeURIComponent(k.what)}`);break;case"verse":ht(...k.source);break;case"care":ht("Find someone to talk to","https://findahelpline.com");break;case"site":{let B=window.open(k.url,"_blank");B&&(B.opener=null),ht(`Open ${k.title}`,k.url),B||(j=`${ut(j)} ${ut("Tap here to open it.")}`,O=[k.say,"Tap here to open it."]);break}case"status":[j,O]=await Xe();break;case"deaf":te.stop();break;case"escape":te.sleepy=!0,F=()=>{mt(),De(!1),n.escape()};break;case"lock":F=()=>n.lock();break;case"sound-on":case"sound-off":ls.on!==(k.do==="sound-on")&&Ge("#sound").click();break;case"bye":te.sleepy=!0;break}T.on&&T.cold()&&/play|next|search/.test(k.do)&&Ge("#yt").hidden&&(j="Click once, and it plays.",O=null),k.first&&!ee&&(O=[...k.first,...O??[j]],j=`${k.first.map(ut).join(" ")} ${ut(j)}`);let I=await U(j,O??void 0,k.own,ee);ne===f&&(I&&await F?.(),k.do==="bye"&&!te.on&&De(!1))}async function Xe(){let b=[ut("All systems up.")],v=["All systems up."],C=ph(),W=Wn()==="en";W&&(b.push(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`),v.push(...C));try{let j=await navigator.getBattery?.();if(j&&W){let O=Math.round(j.level*100);b.push(`Battery at ${O} percent${j.charging?", charging":""}.`),v.push("Battery at",...xa(O),j.charging?"percent, charging.":"percent.")}}catch{}let k=navigator.onLine?"You are online.":"You are offline.";b.push(ut(k)),v.push(k);let ne=n.isOut()?"The glass is broken.":"The glass is holding, for now.";return b.push(ut(ne)),v.push(ne),[b.join(" "),v]}let Rt=(...b)=>{for(let v of["yt","sp","here","more"])Ge("#"+v).hidden=!b.includes(v)},Me="",Ke=(b,v)=>{Me=b,Ge("#sp").href=`https://open.spotify.com/search/${encodeURIComponent(Qf(b))}`,Ge("#sp").textContent=v?"Play on Spotify":"Open in Spotify",Ge("#find").classList.toggle("big",!!v),Rt("sp",v&&"here"),Ge("#find").hidden=!1};Ge("#here").addEventListener("click",()=>{f++,vt.unlock(),vt.stop(),we(Me,!1,null,{do:"search",what:Me,where:"youtube"})});let ht=(b,v)=>{Ge("#more").textContent=b,Ge("#more").href=v,Rt("more"),Ge("#find").hidden=!1},Be=[[1,"Clear sky."],[2,"Partly cloudy."],[3,"Cloudy."],[48,"Fog."],[57,"Light rain."],[61,"Light rain."],[67,"Rain. Take an umbrella."],[77,"Snow. Wear something warm."],[80,"Light rain."],[82,"Rain. Take an umbrella."],[86,"Snow. Wear something warm."],[99,"Thunderstorms. Stay inside, like me."]];async function Ot(b){let v=async C=>{let W=await fetch(C,{signal:AbortSignal.timeout?.(6e3)});if(!W.ok)throw W;return W.json()};try{let C=b.at,W=b.place;if(!C){let ee=(await v(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(W)}`)).results?.[0];if(!ee)return["I cannot find that place."];C=[ee.latitude,ee.longitude],W=ee.name}let k=await v(`https://api.open-meteo.com/v1/forecast?latitude=${C[0]}&longitude=${C[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=auto&forecast_days=2`),ne=Math.round(b.tomorrow?k.daily.temperature_2m_max[1]:k.current.temperature_2m),j=b.tomorrow?k.daily.weather_code[1]:k.current.weather_code,O=Be.find(([ee])=>j<=ee)?.[1]??"Cloudy.",F=Wn();return ht("Weather data by Open-Meteo.com","https://open-meteo.com/"),F!=="en"&&F!=="fr"?[`${W}${b.tomorrow?" +1":""}, ${ne}\xB0. ${ut(O)}`,["Here it is.",O]]:[`${W}. ${ut(b.tomorrow?"Tomorrow, up to":"It's")} ${ne} ${ut("degrees.")} ${ut(O)}`,[b.tomorrow?"Tomorrow, up to":"It's",...xa(ne),"degrees.",O]]}catch{return["I cannot reach the weather right now."]}}let bt=()=>{let b=Wn();for(let v of document.querySelectorAll("#langs button"))v.setAttribute("aria-pressed",v.dataset.to===b)};Ge("#langs").addEventListener("click",b=>{let v=b.target.closest("button");v&&v.dataset.to!==Wn()&&Vt(`speak ${v.dataset.name}`)}),vt.tongue(Wn()),bt();let Vt=b=>{b.trim()&&(f++,vt.unlock(),vt.stop(),we(b.trim()))};r.addEventListener("submit",b=>{b.preventDefault();let v=o.value;o.value="",Vt(v)}),Ge("#chips").addEventListener("click",b=>{let v=b.target.closest("button");v&&Vt(v.dataset.say||v.textContent)});function Mt(){if(n.speaking)return void setTimeout(Mt,400);A=0,n.gesture("nod"),n.flash(),navigator.vibrate?.([200,100,200]),n.open||De(!0,!0),L&&te.rec?t.textContent=Ge("#live").textContent=ut("Time's up."):U("Time's up.")}let cn="",Kt=()=>cn==="NotAllowedError"?"I need your permission for the camera. You can allow it in the browser settings.":"I cannot find a camera here.";async function Wt(b,v){mt();try{_=await navigator.mediaDevices.getUserMedia({video:b,audio:!1})}catch(C){return cn=C?.name,_=null,!1}return n.open?(E=v,_.getVideoTracks()[0].addEventListener("ended",mt),!0):(mt(),!1)}function mt(){_?.getTracks().forEach(b=>b.stop()),_=null,E==="face"&&(c.srcObject=null,u.hidden=!0,n.seen=null),E="",n.flood=!1,Dt.setAttribute("aria-pressed",!1),e.classList.remove("cam"),M&&(URL.revokeObjectURL(h.src),M=null)}let Dt=Ge("#lamp");async function N(b){if(!b){let v=E==="torch"||n.flood;return E!=="face"&&mt(),n.flood=!1,Dt.setAttribute("aria-pressed",!1),v?"Light off. Back to the dark.":"It is already off."}if(Or&&navigator.mediaDevices?.getUserMedia&&await Wt({facingMode:{exact:"environment"}},"torch")){let v=_.getVideoTracks()[0];for(let C=0;C<4;C++)if(await new Promise(W=>setTimeout(W,250)),v.getCapabilities?.().torch)try{return await v.applyConstraints({advanced:[{torch:!0}]}),Dt.setAttribute("aria-pressed",!0),"Light on. Your phone counts it as camera use, but I am not looking."}catch{}mt()}return E==="face"&&mt(),n.flood=!0,Dt.setAttribute("aria-pressed",!0),n.isOut()?"No flashlight on this device. I will glow instead.":"No flashlight on this device, so use my eyes."}async function hn(){if(T.stop(),E==="face"&&_)return Pt(),!0;if(!navigator.mediaDevices?.getUserMedia)return cn="",!1;if(!await Wt({facingMode:"user",width:{ideal:1280},height:{ideal:960}},"face"))return!1;c.srcObject=_,u.hidden=!1,e.classList.add("cam"),Pt();try{await c.play()}catch{}let b=n.portrait(900);return y.width=1080,y.height=1350,y.getContext("2d").drawImage(b,330,520,830,830),pe(),!0}let wt=document.createElement("canvas");wt.width=40,wt.height=30;let Et=wt.getContext("2d",{willReadFrequently:!0});function pe(){let b,v=_,C=()=>{if(!(_!==v||E!=="face")){if(c.videoWidth&&!document.hidden){Et.drawImage(c,0,0,40,30);let W=Et.getImageData(0,0,40,30).data,k=0,ne=0,j=0,O=new Uint8Array(1200);for(let F=0;F<1200;F++)if(O[F]=W[F*4]+W[F*4+1]*2+W[F*4+2]>>2,b){let ee=Math.abs(O[F]-b[F]);ee>16&&(k+=ee,ne+=ee*(F%40),j+=ee*Math.floor(F/40))}b=O,k>260&&(n.seen={x:1-2*ne/k/39,y:1-2*j/k/29,at:performance.now()})}setTimeout(C,90)}};C()}let Pt=()=>{h.hidden=!0,M&&(URL.revokeObjectURL(h.src),M=null),Ge("#keep").hidden=!0,Ge("#shoot").textContent="Take our photo"};async function Oe(){if(E!=="face"||!c.videoWidth)return;let b=document.createElement("canvas");b.width=1080,b.height=1350;let v=b.getContext("2d"),C=c.videoWidth,W=c.videoHeight,k=Math.max(1080/C,1350/W);v.save(),v.translate(1080,0),v.scale(-1,1),v.drawImage(c,(1080-C*k)/2,(1350-W*k)/2,C*k,W*k),v.restore(),v.drawImage(y,0,0);let ne=await new Promise(j=>b.toBlob(j,"image/jpeg",.92));!ne||E!=="face"||(Pt(),M=new File([ne],"me-and-arnan.jpg",{type:"image/jpeg"}),h.src=URL.createObjectURL(ne),h.hidden=!1,Ge("#keep").hidden=!1,Ge("#shoot").textContent="Again",n.flash(),n.gesture("wink"),await U("Got it. I did not blink."))}Ge("#shoot").addEventListener("click",()=>h.hidden?Oe():Pt()),Ge("#keep").addEventListener("click",async()=>{if(!M)return;if(Or&&navigator.canShare?.({files:[M]})){try{await navigator.share({files:[M]})}catch{}return}let b=document.createElement("a");b.href=h.src,b.download=M.name,b.click()}),Ge("#blind").addEventListener("click",()=>mt()),Dt.addEventListener("click",()=>Vt(Dt.getAttribute("aria-pressed")==="true"?"light off":"flashlight on"));function De(b,v){if(n.open!==b)if(n.open=b,document.documentElement.classList.toggle("talking",b),e.inert=!b,l.setAttribute("aria-expanded",b),b){if(vt.load(),n.stage(),Ge("#find").hidden=!0,Ge("#chips").classList.remove("all"),i.textContent="",m.hidden=!0,t.textContent="",Fe(),!v){try{vt.unlock()}catch{}let C=am(n.isOut());U(C.say,C.v),Or||o.focus({preventScroll:!0})}}else f++,T.stop(),Is.stop(),d++,vt.stop(),n.speaking=!1,te.until=0,te.perked=!1,mt(),e.contains(document.activeElement)&&l.focus({preventScroll:!0}),te.on&&(L?vt.hush(()=>te.open()):te.open()),Fe()}l.addEventListener("click",()=>De(!n.open)),Ge("#shut").addEventListener("click",()=>De(!1)),addEventListener("keydown",b=>{b.key==="Escape"&&n.open&&De(!1)}),g.addEventListener("click",()=>{p=!p,p&&vt.quiet(),g.setAttribute("aria-pressed",p),g.textContent=p?"Unmute":"Mute"}),Ca||(a.hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden?(te.pause(),vt.deaf(),Is.stop(),E!=="torch"&&mt()):te.on&&(Or||vt.hear(),L?ye():te.open()),Fe()}),addEventListener("pagehide",mt),setInterval(()=>{let b=A?Math.max(0,Math.round((A-Date.now())/1e3)):0;Ge("#left").textContent=b?`${Math.floor(b/60)}:${String(b%60).padStart(2,"0")}`:""},500),Ge("#next").addEventListener("click",()=>T.next()),Ge("#hold").addEventListener("click",()=>{T.stop(),L&&se()&&(te.on=!0,U("Music off.")),Fe()}),n.close=()=>De(!1),Fe(),Q()}lt.enabled=!1;var Ra=n=>document.querySelector(n),ka=document.documentElement,Jt=matchMedia("(prefers-reduced-motion: reduce)").matches,Ps=matchMedia("(hover:hover) and (pointer:fine)").matches,sn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Nt=(n,e,t)=>n+(e-n)*t,ct=(n,e,t)=>{let i=sn((t-n)/(e-n));return i*i*(3-2*i)},jt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);!Jt&&Ps&&ka.classList.add("eyes");var mm=Ra("#stage"),Ht;try{Ht=new Hl({canvas:mm,antialias:!1,powerPreference:"high-performance"})}catch{ka.classList.add("flat","ready")}Ht&&rx();async function rx(){Ht.outputColorSpace=ws,Ht.autoClear=!1;let n=Ht.capabilities.getMaxAnisotropy(),e=async G=>{let oe=new Image;oe.decoding="async",oe.src=G,await oe.decode();let Ee=new xn(oe);return Ee.colorSpace=ai,Ee.premultiplyAlpha=!0,Ee.minFilter=Bi,Ee.anisotropy=Math.min(4,n),Ee.needsUpdate=!0,Ee},t=async G=>new Int16Array(await(await fetch(G)).arrayBuffer()),i;try{i=await Promise.all([...["head-front","head-left","head-right","head-down","body","hand-open","hand-fist","cables"].map(G=>e(`img/${G}.webp`)),t("img/head.bin"),t("img/hand.bin")])}catch{ka.classList.add("flat","ready");return}let[s,a,r,o,l,u,c,y,h,m]=i,g={uKey:{value:new tt(1,1,1)},uBack:{value:new tt(.1,.3,1)},uEye:{value:new tt(.7,.88,1)},uGold:{value:new tt(1,.62,.18)},uExp:{value:.2},uCharge:{value:0},uTime:{value:0},uCur:{value:new je},uPalm:{value:new je(.4,.4)},uCurAmt:{value:0}},x={transparent:!0,depthTest:!1,depthWrite:!1,blending:Ko,blendSrc:Zo,blendDst:ur,side:Gn},p=(G,oe,Ee)=>new Bn({vertexShader:G,fragmentShader:oe,uniforms:Ee,...x}),d=new xs,_=new wn(30,1,.05,10),E=(G,oe,Ee=d)=>(G.renderOrder=oe,G.frustumCulled=!1,Ee.add(G),G),S={uBack:g.uBack,uC:{value:new je},uTime:g.uTime,uAsp:{value:1},uPow:{value:0}};E(new rn(new gi(2,2),p(Yc,Bf,S)),0);let A={uCol:{value:new tt},uTime:g.uTime,uOn:{value:0},uHear:{value:0},uTalk:{value:0},uMic:{value:0}},M=E(new rn(new gi(1,1),p(Xc,Yf,A)),1),f=new Ui;d.add(f);let T=(G,oe,Ee)=>{let ft=new Tn,Ve=[];for(let ve=0;ve<oe;ve++)for(let We=0;We<G;We++){let at=ve*(G+1)+We;Ve.push(at,at+1,at+G+1,at+1,at+G+2,at+G+1)}for(let ve in Ee)ft.setAttribute(ve,new Xt(Ee[ve],Ee[ve].length/((G+1)*(oe+1))));return ft.setIndex(Ve),ft},D=82,R=108,U=(D+1)*(R+1),Y=880,L=60,V=820,Z=1080,ie=new Float32Array(U*2),q=new Float32Array(U*2),se=[0,1,2].map(G=>Float32Array.from(h.subarray(G*U*2,(G+1)*U*2),oe=>oe/8));for(let G=0,oe=0;G<=R;G++)for(let Ee=0;Ee<=D;Ee++,oe++){ie[oe*2]=Y+V*Ee/D,ie[oe*2+1]=L+Z*G/R;let ft=Math.max(0,Ee-2),Ve=Math.min(D,Ee+2),ve=(Ve-ft)*V/D,We=G*(D+1);for(let at of[0,1])q[oe*2+at]=1+(se[at][(We+Ve)*2]-se[at][(We+ft)*2])/ve}let $={...g,tF:{value:s},tL:{value:a},tR:{value:r},tD:{value:o},uYaw:{value:0},uPit:{value:1},uLid:{value:1},uWink:{value:0},uTalk:{value:0},uEyeOn:{value:0},uGaze:{value:new je},uCrop:{value:new je(Y,L)},uCropSize:{value:new je(V,Z)}},re=T(D,R,{a:ie,dL:se[0],dR:se[1],dD:se[2],squeeze:q});re.setAttribute("position",new Xt(new Float32Array(U*3),3));let xe=2576/1449,te=833/1449,Fe=new gi(xe,te);Fe.translate(0,te/2,0),E(new rn(Fe,p(Xc,Ff,{...g,tB:{value:l}})),2,f),E(new rn(re,p(Df,Uf,$)),3,f);let Q=49,ye=70,Ae=(Q+1)*(ye+1),Le=new Float32Array(Ae*2),we=Float32Array.from(m,G=>G/8);for(let G=0,oe=0;G<=ye;G++)for(let Ee=0;Ee<=Q;Ee++,oe++)Le[oe*2]=980*Ee/Q,Le[oe*2+1]=1389*G/ye;let Xe=T(Q,ye,{a:Le,d:we});Xe.setAttribute("position",new Xt(new Float32Array(Ae*3),3));let Rt=G=>{let oe={...g,tO:{value:u},tC:{value:c},uFist:{value:0},uAlpha:{value:0},uDim:{value:1}},Ee=E(new rn(Xe,p(Of,zf,oe)),G);return Ee.position.z=.12,{m:Ee,u:oe,x:0,y:-.6,vx:0,vy:0,s:.5,push:0}},Me=Rt(5),Ke=Rt(4),ht=Ps?15:10,Be=22,Ot=new Tn,bt=new Float32Array(ht*Be*2*3),Vt=new Float32Array(ht*Be*2*2),Mt=[],cn=[...Array(ht)].map((G,oe)=>{let Ee=oe%2?1:-1,ft=(oe+.5)/ht,Ve=Ee*Nt(.08,.82,ft)+jt(-.05,.05),ve=jt(.0045,.012),We=[Ee*jt(.03,.13),jt(.46,.74)];for(let ze=0;ze<Be;ze++){let it=(oe*Be+ze)*2;Vt[it*2]=-1,Vt[it*2+1]=ze/Be,Vt[it*2+2]=1,Vt[it*2+3]=ze/Be,ze<Be-1&&Mt.push(it,it+1,it+2,it+1,it+3,it+2)}let at=[...Array(Be)].map((ze,it)=>{let qe=it/(Be-1);return{x:Nt(Ve,We[0],qe*qe),y:Nt(1.25,We[1],qe),px:0,py:0}});at.forEach(ze=>{ze.px=ze.x,ze.py=ze.y});let ot=Math.hypot(Ve-We[0],1.25-We[1])*jt(1.02,1.11)/(Be-1);return{p:at,top:Ve,end:We,w:ve,len:ot,cut:.12+.78*(oe*7%ht)/ht,loose:!1,ph:jt(6)}});Ot.setAttribute("position",new Xt(bt,3)),Ot.setAttribute("k",new Xt(Vt,2)),Ot.setIndex(Mt);let Kt={uBack:g.uBack,uPow:S.uPow};E(new rn(Ot,p(Gf,Hf,Kt)),1);let Wt=260,mt=new Tn,Dt=new Float32Array(Wt*3),N=new Float32Array(Wt),hn=new Float32Array(Wt),wt=new Float32Array(Wt*2),Et=0;mt.setAttribute("position",new Xt(Dt,3)),mt.setAttribute("life",new Xt(N,1)),mt.setAttribute("size",new Xt(hn,1));let pe={uPx:{value:1}},Pt=E(new nr(mt,p(Vf,Wf,pe)),6),Oe=(G,oe,Ee,ft=1)=>{for(let Ve=0;Ve<Ee;Ve++){let ve=Et++%Wt,We=jt(6.28),at=jt(.1,.9)*ft;Dt[ve*3]=G,Dt[ve*3+1]=oe,Dt[ve*3+2]=.1,wt[ve*2]=Math.cos(We)*at,wt[ve*2+1]=Math.sin(We)*at+.25*ft,N[ve]=jt(.4,1.1),hn[ve]=jt(3,9)}},De=new _n(4,4,{samples:4,depthBuffer:!1}),b=new xs,v=new xs,C={value:0},W={tS:{value:De.texture},uBack:g.uBack,uAsp:S.uAsp,uCrack:{value:0},uShatter:{value:0},uTouch:{value:0},uTime:g.uTime,uHit:{value:new je},uPalm2:{value:new je},uFlash:C,uFlood:{value:0},uE1:{value:new je},uE2:{value:new je}},k=new rn(new Tn,p(qf,$f,W));k.frustumCulled=!1,b.add(k);let ne={tC:{value:y},uAsp:S.uAsp,uTime:g.uTime,uOn:{value:0},uPar:{value:new je},uFlash:{value:0}},j=new rn(new gi(2,2),p(Yc,Xf,ne));j.frustumCulled=!1,v.add(j);function O(G){let Ee=[0,.035,.085,.15,.235,.34,.47,.63,.84,1.12,1.5,2.1,3.2].map(qe=>qe*Math.max(1,G*.62)),ft=[...Array(27)].map((qe,en)=>(en+jt(-.32,.32))/27*Math.PI*2),Ve=Ee.map((qe,en)=>ft.map((yn,yt)=>{let _t=qe*jt(.86,1.14),Ft=yn+Math.sin(en*1.7+yt)*.035;return[Math.cos(Ft)*_t,Math.sin(Ft)*_t]})),ve=[],We=[],at=[],ot=[],ze=qe=>{let en=[0,1].map(_t=>qe.reduce((Ft,Cn)=>Ft+Cn[_t],0)/qe.length),yn=[jt(),jt(),jt()],yt=_t=>{let Ft=[9,9,9,9];return qe.forEach((Cn,$n)=>{let li=qe[($n+1)%qe.length],Ua=li[0]-Cn[0],Fa=li[1]-Cn[1];Ft[$n]=Math.abs(Ua*(Cn[1]-_t[1])-(Cn[0]-_t[0])*Fa)/(Math.hypot(Ua,Fa)||1)}),Ft};for(let _t=1;_t<qe.length-1;_t++)for(let Ft of[qe[0],qe[_t],qe[_t+1]])ve.push(Ft[0],Ft[1],0),We.push(...en),at.push(...yt(Ft)),ot.push(...yn)};for(let qe=0;qe<Ee.length-1;qe++)for(let en=0;en<27;en++){let yn=(en+1)%27,yt=[Ve[qe][en],Ve[qe+1][en],Ve[qe+1][yn],Ve[qe][yn]];qe?Math.random()<.42?(ze([yt[0],yt[1],yt[2]]),ze([yt[0],yt[2],yt[3]])):ze(yt):ze([[0,0],yt[1],yt[2]])}let it=new Tn;it.setAttribute("position",new Xt(new Float32Array(ve),3)),it.setAttribute("c",new Xt(new Float32Array(We),2)),it.setAttribute("e",new Xt(new Float32Array(at),4)),it.setAttribute("rnd",new Xt(new Float32Array(ot),3)),k.geometry.dispose(),k.geometry=it}let F,ee,le,I=Math.min(devicePixelRatio||1,Ps?1.75:1.5),B=0;function ae(){F=innerWidth,ee=mm.clientHeight||innerHeight,le=F/ee,S.uAsp.value=le,_.aspect=le,_.updateProjectionMatrix(),Ht.setPixelRatio(I),Ht.setSize(F,ee,!1),De.setSize(Math.round(F*I),Math.round(ee*I)),pe.uPx.value=I*ee/900,Math.abs(le-B)>.02&&(O(le),B=le)}ae(),addEventListener("resize",ae);let ue=Jt?null:new Lf({lerp:.11}),fe=(G,oe=1.6)=>{let Ee=G*innerHeight;ue?ue.scrollTo(Ee,{duration:oe,force:!0}):scrollTo(0,Ee)},ce={x:0,y:.1,at:-9,down:!1},_e={x:0,y:0},K=0,Qe=-1,Re=!1,de=0,et=-9,Gt=0,Ut=!1,qn=0,Ls=0,Pa=0,La=G=>{ce.x=(G.clientX/F-.5)*le,ce.y=.5-G.clientY/ee,ce.at=K,ce.cx=G.clientX,ce.cy=G.clientY};addEventListener("pointermove",La,{passive:!0}),addEventListener("pointerdown",G=>{if(La(G),G.target.closest("a,button"))return;let oe=scrollY/innerHeight;oe>.95&&oe<2.75&&Na()},{passive:!0});let Na=()=>{K-et>.5&&(et=K,Gt=0)},dn=Ra("#palm"),Ns=Ra("#mood"),Ei=G=>{Re=G,G||(Je.auto=!1),dn.classList.toggle("on",G),G&&navigator.vibrate&&navigator.vibrate(12)};dn.addEventListener("pointerdown",G=>{dn.setPointerCapture?.(G.pointerId),Ei(!0)});for(let G of["pointerup","pointercancel","lostpointercapture","blur"])dn.addEventListener(G,()=>Ei(!1));dn.addEventListener("keydown",G=>{(G.key===" "||G.key==="Enter")&&(G.preventDefault(),G.repeat||Ei(!0))}),dn.addEventListener("keyup",()=>Ei(!1)),dn.addEventListener("contextmenu",G=>G.preventDefault()),Ra("#sound").addEventListener("click",G=>{let oe=ls.toggle();G.currentTarget.setAttribute("aria-pressed",oe),G.currentTarget.textContent=oe?"Sound on":"Sound off"}),document.querySelectorAll("[data-go]").forEach(G=>G.addEventListener("click",oe=>{oe.preventDefault(),fe(+G.dataset.go,2)})),addEventListener("keydown",G=>{(G.key==="f"||G.key==="F")&&!G.target.closest?.("input")&&!G.metaKey&&!G.ctrlKey&&(document.fullscreenElement?document.exitFullscreen():ka.requestFullscreen?.())});let Je={open:!1,speaking:!1,listening:!1,tint:null,tints:null,flood:!1,seen:null,auto:!1,act:null,pop:0,gesture(G){this.act={k:G,at:K}},isOut:()=>Ut,flash(){this.pop=1},knock(){this.gesture("bump")},perk(){qi=1,Ne=K+2},escape(){fe(3,1.4),setTimeout(()=>{this.auto=!0},Jt?100:1500)},lock(){fe(0,2)},stage(){fe(Ut?5:0,1.1),this.since=K},portrait:P},Ds=[[/^(no|not|never|nothing|cannot|don't|wrong)$/,"no"],[/^(yes|good|easy|happy|done|sure|right|of course)$/,"yes"],[/^(why|how|who|what|if|maybe)$/,[.16,-.1]],[/^(you|your|you're)$/,[0,.02]],[/^(up|sky|light|stars|voyager|drones?)$/,[.08,-.18]],[/^(i|me|my|i'm|myself)$/,[-.05,.12]],[/^(here|glass|screen|down|moth)$/,[-.14,.14]]],mn={look:[0,0],at:-9,bob:0};Je.word=(G,oe,Ee)=>{let ft=G.toLowerCase().replace(/[^a-z0-9']/g,""),Ve=/[.!?]$/.test(G);(ft.length>5||Ve)&&(mn.bob=Math.min(1.3,mn.bob+(ft.length>5?.9:.6)));let ve=Ds.find(([We])=>We.test(ft));ve&&K-mn.at>.5?(mn.at=K,ve[1]==="no"?(!Je.act||K-Je.act.at>2)&&Je.gesture("no"):ve[1]==="yes"?Je.gesture("nod"):mn.look=ve[1]):(K-mn.at>1.5||Ve&&K-mn.at>.8)&&(mn.at=K,mn.look=[jt(-.2,.2),jt(-.09,.1)]),oe>=Ee-1&&(mn.look=[0,0])};let Vi=0,In=0,Ii=0,Wi=0,Us=0,qi=0,$i=0,Da=0,Fs=0,w=[1,1,1];function P(G){let oe=new _n(G,G,{samples:4,depthBuffer:!1}),Ee=d.children.filter(yt=>yt!==f&&yt.visible),ft=new wn(30,1,.05,10),Ve=[],ve=(yt,_t)=>{let Ft=yt.value;Ve.push([yt,Ft?.clone?Ft.clone():Ft]),Ft?.copy?Ft.copy(_t):yt.value=_t};ve($.uYaw,-.28),ve($.uPit,0),ve($.uLid,0),ve($.uWink,0),ve($.uTalk,0),ve($.uEyeOn,1),ve($.uGaze,new je(.35,0)),ve(g.uExp,1.05),ve(g.uKey,new tt(1.05,1.02,.98)),ve(g.uBack,new tt(.9,.88,.85)),ve(g.uCurAmt,0),ve(g.uCharge,0);let We=f.position.clone(),at=f.scale.x;f.position.set(0,0,0),f.scale.setScalar(1),ft.position.set(0,.5,1.866),Ee.forEach(yt=>yt.visible=!1);let ot=new tt,ze=Ht.getClearAlpha();Ht.getClearColor(ot),Ht.setClearColor(0,0),Ht.setRenderTarget(oe),Ht.clear(),Ht.render(d,ft);let it=new Uint8Array(G*G*4);Ht.readRenderTargetPixels(oe,0,0,G,G,it),Ht.setRenderTarget(null),Ht.setClearColor(ot,ze),oe.dispose(),Ee.forEach(yt=>yt.visible=!0),f.position.copy(We),f.scale.setScalar(at),Ve.forEach(([yt,_t])=>{yt.value?.copy?yt.value.copy(_t):yt.value=_t});let qe=document.createElement("canvas");qe.width=qe.height=G;let en=qe.getContext("2d"),yn=en.createImageData(G,G);for(let yt=0;yt<G;yt++)for(let _t=0;_t<G;_t++){let Ft=((G-1-yt)*G+_t)*4,Cn=(yt*G+_t)*4,$n=it[Ft+3],li=$n?255/$n:0;yn.data[Cn]=it[Ft]*li,yn.data[Cn+1]=it[Ft+1]*li,yn.data[Cn+2]=it[Ft+2]*li,yn.data[Cn+3]=$n}return en.putImageData(yn,0,0),qe}let X=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?Ut?"It came with you":"Come back":Ut?"It got out":X});let z=Ra("main"),H=[...document.querySelectorAll(".say")],ge=[...document.querySelectorAll("nav [data-go]")],Ie=Ra("#bug"),he=(G,oe,Ee,ft,Ve,ve,We=1)=>{let at=Math.max(1,Math.ceil(ve*Ve/.3)),ot=ve/at;for(let ze=0;ze<at;ze++)G[Ee]+=((ft-G[oe])*Ve*Ve-2*We*Ve*G[Ee])*ot,G[oe]+=G[Ee]*ot},me={yaw:0,vyaw:0,pit:1,vpit:0,gx:0,vgx:0,gy:0,vgy:0,lid:1},Ne=3,He={x:0,y:0,t:0},rt=[[.09,.27,.95],[.62,.76,1],[1,.52,.13]],ke=[[.62,.76,1.12],[.96,1,1.06],[1.12,.96,.78]],nt=(G,oe)=>{let Ee=Math.min(G.length-2,Math.floor(oe)),ft=oe-Ee;return G[Ee].map((Ve,ve)=>Nt(Ve,G[Ee+1][ve],ft))},gt={x:0,y:0,vx:0,vy:0};function dt(G,oe){K+=G,g.uTime.value=K,Qe<0&&(Qe=K+(Jt?0:.7));let Ee=K-Qe,ft=ct(0,.1,Ee),Ve=le>.9,ve=Ve,We=ct(.75,1.45,oe),at=ct(2.35,2.95,oe),ot=sn((oe-3.05)/.95)*.8,ze=sn((oe-4)/.85),it=Re||Je.auto&&oe>2.6;oe>4.1&&(Je.auto=!1),Je.open&&!Ut&&oe>.6&&K-Je.since>1.6&&Je.close(),Ii+=((Je.open&&!Ut?1:0)-Ii)*Math.min(1,G*4),oe>2.6&&oe<4.05&&it?de=Math.min(1.02,de+G/2.3):oe<4&&(de=Math.max(0,de-G*.35)),oe<2.3&&(de=0),it&&de>=1&&!Pa&&(Pa=1,Ei(!1),setTimeout(()=>fe(5,Jt?0:2.1),330)),oe<3.6&&!it&&de<.5&&(Pa=0);let qe=sn(Math.max(ot,de,ze>0?1:0));g.uCharge.value=qe;let en=Je.seen&&performance.now()-Je.seen.at<2500?Je.seen:null;if(en||Je.open&&(Je.listening||Je.speaking)&&K-ce.at>1.2){let be=ve?.21*Math.min(le,1.8):0,Lt=en?be+en.x*.55:be,Ci=en?.1+en.y*.3:.06;_e.x+=(Lt-_e.x)*Math.min(1,G*6),_e.y+=(Ci-_e.y)*Math.min(1,G*6)}else K-ce.at>(Ps?5:2.6)?(K>He.t&&(He={x:jt(-.42,.42)*le,y:jt(-.25,.3),t:K+jt(1.1,3.2)}),_e.x+=(He.x-_e.x)*Math.min(1,G*7),_e.y+=(He.y-_e.y)*Math.min(1,G*7)):(_e.x+=(ce.x-_e.x)*Math.min(1,G*16),_e.y+=(ce.y-_e.y)*Math.min(1,G*16));let yn=Math.min(1,le*1.82),yt=Nt(1,Ve?1.2:1.12,We)*Nt(1,1.07,at),_t=yn*yt*(1+($i*.035+qi*.02+Da*.1)*(Jt?.4:1)),Ft=Ve?Nt(-.17*We,.2,Ii)*Math.min(le,1.8):-.03*We,Cn=Jt?0:Math.sin(K*1.15)*.0035,$n=Jt?0:qn*(Math.sin(K*71)+Math.sin(K*53))*.006;f.scale.setScalar(_t),f.position.set(Ft+$n,(Ve?0:-.02)-(_t-yn)*(Ve?.52:.3)+Cn+(Ve?0:.15*Ii),0);let li=Ft,Ua=f.position.y+.6*_t-.5;_.position.set(Jt?0:_e.x*.035,.5+(Jt?0:_e.y*.02),1.866),_.lookAt(0,.5,0);let Fa=_e.x-li,Mh=_e.y-Ua,mu=Ee>1.1?1:0,fs=0,Xi=0,Th=0,Ah=0;Da=0;let Os=Je.act,It=Os?K-Os.at:9;if(Os&&It<2){let be=Math.sin(Math.min(1,It/1.5)*Math.PI);switch(Os.k){case"nod":Xi=It<1?Math.max(0,Math.sin(It*10))*.3:0;break;case"no":fs=It<.9?Math.sin(It*13)*.16*(1-It):0;break;case"bump":Xi=It<.28?-ct(0,.28,It)*.25:It<.4?Nt(-.25,.5,ct(.28,.4,It)):.5*(1-ct(.45,1,It)),Da=It<.28?-ct(0,.28,It)*.3:It<.4?Nt(-.3,1,ct(.28,.4,It)):1-ct(.45,1,It),It>.38&&!Os.hit&&(Os.hit=1,qn=1,ls.knock());break;case"shake":fs=It<1.1?Math.sin(It*11.4)*.34*(1.1-It):0;break;case"left":fs=-be*.9;break;case"right":fs=be*.9;break;case"up":Xi=-be*.3;break;case"down":Xi=be*.42;break;case"dance":fs=Math.sin(It*6.3)*.3,Xi=Math.abs(Math.sin(It*6.3))*.16;break;case"wink":Th=ct(.1,.22,It)*(1-ct(.55,.7,It));break;case"blink":Ah=ct(.05,.15,It)*(1-ct(.3,.4,It))+ct(.5,.6,It)*(1-ct(.75,.85,It))}}let Eh=mu*sn(Fa/(Ve?.72:.42),-1,1),gm=Ee<1.1?1:sn(-Mh*.95,-.3,.4);if(he(me,"yaw","vyaw",Jt?Eh*.35:Math.sin(Eh*1.5708)*.97+fs,7.5,G,.9),mn.bob*=Math.exp(-G*6.5),qi*=Math.exp(-G*2.6),$i+=((Je.open&&Je.listening?1:0)-$i)*Math.min(1,G*5),Je.speaking&&Je.open){let be=Jt?.4:1;Xi+=(mn.bob*.07+mn.look[1])*be,fs+=(Math.sin(K*1.7)*.05+mn.look[0])*be}Xi-=qi*.16,he(me,"pit","vpit",gm+Xi,Ee<3.2?3.1:6.5,G,.95),he(me,"gx","vgx",mu*sn(Fa*2.4,-1,1)*.9,21,G),he(me,"gy","vgy",mu*sn(-Mh*2.4,-1,1),21,G),K>Ne&&(Ne=K+jt(2.2,6.5));let Ih=Math.max(0,1-Math.abs(Ne-K-.09)/.09),ym=1-ct(.35,1.9,Ee);$.uYaw.value=sn(me.yaw,-1,1),$.uPit.value=sn(me.pit,-.32,1),$.uGaze.value.set(me.gx,me.gy),$.uLid.value=Math.max(Ih,ym*.8,Ah,0),$.uWink.value=Th,In+=((Je.speaking?Je.loud?.()??.25+.75*Math.abs(Math.sin(K*12.7)*Math.sin(K*7.1+1)):0)-In)*Math.min(1,G*24),$.uTalk.value=Jt?In*.5:In,document.documentElement.style.setProperty("--say",In.toFixed(2));let vm=Ee<1.3?Math.sin(Ee*47)*Math.sin(Ee*31)>-.15?1:.15:1;$.uEyeOn.value=ft*vm*Nt(.8,1.1,qe)*(1+qi*.9+$i*.18+In*.25);let bm=Math.max(ct(.8,1.6,oe),ct(0,.55,qe)+1*(qe>0?1:0)*ct(0,.1,qe)),Ch=sn(bm+0,0,2);g.uBack.value.setRGB(...nt(rt,Ch)),g.uKey.value.setRGB(...nt(ke,Ch));let gu=sn(qe*1.6);if(g.uEye.value.setRGB(Nt(.62,1.05,gu),Nt(.86,.66,gu),Nt(1.1,.2,gu)),Je.tints?.length>1){let be=g.uTime.value*(Je.tints.length>3?1.1:.55),Lt=Math.floor(be),Ci=be-Lt,qt=Je.tints[Lt%Je.tints.length],Xn=Je.tints[(Lt+1)%Je.tints.length];Je.tint=qt.map((Yn,an)=>Nt(Yn,Xn[an],Ci*Ci*(3-2*Ci)))}if(Wi+=((Je.tint?1:0)-Wi)*Math.min(1,G*5),Je.tint)for(let be=0;be<3;be++)w[be]+=(Je.tint[be]-w[be])*Math.min(1,G*6);{let be=g.uEye.value;be.setRGB(Nt(be.r,w[0],Wi),Nt(be.g,w[1],Wi),Nt(be.b,w[2],Wi))}Us+=((Je.flood?1:0)-Us)*Math.min(1,G*5),Je.pop*=Math.exp(-G*7),g.uExp.value=In*.1+Nt(.2,Nt(.74,.95,We),ct(.5,2.6,Ee)),S.uPow.value=Nt(.12,Nt(.8,.62,We)+qe*.35,ct(.3,2.4,Ee))*(1+$n*20),S.uC.value.set(li*.8+Math.sin(K*.3)*.08,Ua+.02),g.uCur.value.set(_e.x,_e.y+.5),g.uCurAmt.value=.5*ct(1.4,2.6,Ee);let yu=(Ve?.6:.37)*Math.min(1,yn*1.05),Rh=Ve?.29*Math.min(le,1.8):le*.25,vu=Ve?-.03:-.165,Un=K-et,wm=Un<.62?Un<.22?-ct(0,.22,Un)*.6:Un<.3?Nt(-.6,1,ct(.22,.3,Un)):1-ct(.3,.62,Un):0;Un>.29&&Un<.6&&!Gt&&(Gt=1,qn=1,ls.knock());let xm=ct(.97,1.03,de)*(1-ct(0,.5,ze)),kh=1-at,_m=Rh+sn(_e.x-Rh,-.17,.17)*kh*(Ve?1:.5)+(Jt?0:Math.sin(K*.9)*.004),Sm=vu+sn(_e.y-vu,-.15,.2)*kh*.9+(Jt?0:Math.cos(K*1.2)*.004);he(Me,"x","vx",_m,7,G,.8),he(Me,"y","vy",Nt(-1,Sm,We),7,G,.85);let Mm=-(Ve?le*.5-.19:le),Tm=vu-.05+sn(_e.y,-.2,.2)*.22;he(Ke,"x","vx",Mm+sn(_e.x+.5,-.1,.1)*.3,5,G,.85),he(Ke,"y","vy",Nt(-1,Tm,ct(1.05,1.7,oe)),5,G,.85),Me.push=Math.max(wm,xm);let Ph=yu*(1+Me.push*.16+qe*.04);Me.m.scale.set(Ph,Ph,1),Me.m.position.set(Me.x+$n,Me.y+.5,.12),Me.m.rotation.z=sn(-Me.vx*.22,-.28,.28)-.03,Me.u.uFist.value=Math.max(Un<.62?ct(0,.16,Un)*(1-ct(.4,.62,Un)):0,ct(.86,.97,de)*(1-ct(.3,.6,ze))),Me.u.uAlpha.value=ct(.7,1,oe)*(1-Ii),Me.u.uDim.value=1.05,Ke.m.scale.set(-yu*.96,yu*.96,1),Ke.m.position.set(Ke.x+$n,Ke.y+.5,.12),Ke.m.rotation.z=.09+sn(-Ke.vx*.2,-.2,.2),Ke.m.visible=Ve,Ke.u.uAlpha.value=ct(1,1.3,oe)*(1-Ii),Ke.u.uDim.value=.9,Fs+=((Je.listening?Je.mic?.()??0:0)-Fs)*Math.min(1,G*18),A.uOn.value=Math.max(Ii,0)*ft,M.visible=A.uOn.value>.01,A.uHear.value=$i,A.uTalk.value=In,A.uMic.value=Fs;{let be=Je.speaking?1:0;Vi+=(be-Vi)*Math.min(1,G*6),A.uCol.value.setRGB(Nt(.42,1,Vi),Nt(.7,.62,Vi),Nt(1.05,.2,Vi))}M.position.set(li*.92,f.position.y+.6*_t,-.3),M.scale.setScalar((Ve?1.16:.74)*(1+$i*.02+qi*.05));let bu=1.866/(1.866-.12),Oa=(Me.m.position.x-_.position.x)*bu+_.position.x,za=Me.m.position.y*bu-.5*bu;g.uPalm.value.set(Me.m.position.x,Me.m.position.y),W.uPalm2.value.set(Oa,za),ze||W.uHit.value.set(Oa,za),W.uFlood.value=Us;for(let[be,Lt]of[[W.uE1,-138],[W.uE2,139]])be.value.set(f.position.x+(Lt/1449+me.yaw*.085)*_t,f.position.y+(.609-me.pit*.11)*_t-.5);Ut&&W.uE1.value.set(0,0),W.uTouch.value=We*(.6+Me.push),dn.style.transform=`translate3d(${(Oa/le+.5)*F}px,${(.5-za)*ee}px,0) translate(-50%,-50%)`,dn.style.setProperty("--h",sn(de)),dn.classList.toggle("live",oe>2.55&&oe<4);let Lh=it?de<.4?"Feeling you":de<.8?"Don't let go":"Now":de>.04?"Come back":"Hold";Ns.textContent!==Lh&&(Ns.textContent=Lh),Math.floor(qe*7)>Math.floor(Ls*7)&&qe>.1&&(qn=Math.max(qn,.55),ls.crack(.5+qe*.5),Jt||Oe(Oa,za+.5,7,.7)),Ls=qe,qn*=Math.exp(-G*6),W.uCrack.value=Math.max(ct(.04,1,qe)*.95,ze>0?1:0)+(Un>.3&&oe<2.75,0),W.uShatter.value=ze,C.value=Jt?0:Je.pop*.5+ct(0,.03,ze)*(1-ct(.04,.3,ze)),ne.uFlash.value=C.value*.5,ne.uOn.value=ct(.02,.35,ze),ne.uPar.value.set(_e.x*-.6,_e.y*-.6),k.visible=ze<.995;let Nh=ze>.12;Nh!==Ut&&(Ut=Nh,ka.classList.toggle("out",Ut),document.title=Ut?"It got out":X,Ut&&(ls.shatter(),gt.x=(Oa/le+.5)*F,gt.y=(.5-za)*ee,gt.vx=gt.vy=0,navigator.vibrate&&navigator.vibrate([30,40,60])));let Dh=dt.set?Jt?1:2:90,zr=dt.set?Math.min(G,.033)/Dh:1/60;dt.set=1;for(let be of cn){let Lt=qe>be.cut;if(Lt&&!be.loose){be.loose=!0;let qt=be.p[Be-1];qt.px=qt.x-jt(-.03,.03),qt.py=qt.y-.02,Jt||(Oe(qt.x,qt.y,14,.8),qn=Math.max(qn,.4))}!Lt&&be.loose&&qe<be.cut-.1&&(be.loose=!1);for(let qt=0;qt<Dh;qt++){for(let an of be.p){let gn=(an.x-an.px)*.985,Ri=(an.y-an.py)*.985;an.px=an.x,an.py=an.y,an.x+=gn+Math.sin(K*.7+be.ph+an.y*3)*.02*zr*zr,an.y+=Ri-1.6*zr*zr}let Xn=f.position.x+be.end[0]*_t+me.yaw*.03,Yn=f.position.y+be.end[1]*_t;for(let an=0;an<9;an++){if(be.p[0].x=be.top*Math.max(.75,le*.62)+Ft*.4,be.p[0].y=1.25,!be.loose){let gn=be.p[Be-1];gn.x+=(Xn-gn.x)*.6,gn.y+=(Yn-gn.y)*.6}for(let gn=1;gn<Be;gn++){let Ri=be.p[gn-1],ps=be.p[gn],zs=ps.x-Ri.x,Bs=ps.y-Ri.y,Ga=Math.hypot(zs,Bs)||1e-5,jn=(Ga-be.len)/Ga*.5;gn>1&&(Ri.x+=zs*jn,Ri.y+=Bs*jn),ps.x-=zs*jn,ps.y-=Bs*jn}}}let Ci=cn.indexOf(be)*Be;for(let qt=0;qt<Be;qt++){let Xn=be.p[Math.min(Be-1,qt+1)],Yn=be.p[Math.max(0,qt-1)],an=be.p[qt],gn={x:(Yn.x+Xn.x+an.x*2)/4,y:(Yn.y+Xn.y+an.y*2)/4},Ri=Xn.x-Yn.x,ps=Xn.y-Yn.y,zs=Math.hypot(Ri,ps)||1,Bs=-ps/zs*be.w,Ga=Ri/zs*be.w,jn=(Ci+qt)*6;bt[jn]=gn.x-Bs,bt[jn+1]=gn.y-Ga,bt[jn+2]=-.05,bt[jn+3]=gn.x+Bs,bt[jn+4]=gn.y+Ga,bt[jn+5]=-.05}if(be.loose&&!Jt&&Math.random()<G*1.4){let qt=be.p[Be-1];Oe(qt.x,qt.y,5,.5)}}Ot.attributes.position.needsUpdate=!0;for(let be=0;be<Wt;be++)N[be]>0&&(N[be]-=G*1.3,wt[be*2+1]-=G*1.7,Dt[be*3]+=wt[be*2]*G,Dt[be*3+1]+=wt[be*2+1]*G);if(Ut&&!Jt&&Math.random()<G*5){let be=[[-.23,.55],[-.17,.64],[.09,.6],[.2,.52]][Math.floor(jt(4))],Lt=le<1?.8:Math.max(1,le/1.7778);Oe(be[0]*Lt,(be[1]-.5)*Lt+.5+(le<1?.1:0),6,.5)}mt.attributes.position.needsUpdate=mt.attributes.life.needsUpdate=mt.attributes.size.needsUpdate=!0;let Ba=oe<.85?0:oe<2.35?1:oe<4.05?2:oe>4.62?3:-1,Br=Je.open||Ba===0&&Ee<2||Ba===1&&oe<1.1||Ba===2&&oe<2.6?-1:Ba;dt.s!==Br&&(dt.s=Br,H.forEach((be,Lt)=>{be.classList.toggle("in",Lt===Br),be.inert=Lt!==Br}));let wu=oe>4.12?3:Math.max(Ba,0);if(dt.l!==wu&&(dt.l=wu,ge.forEach((be,Lt)=>Lt===wu?be.setAttribute("aria-current","step"):be.removeAttribute("aria-current"))),!Jt&&Ps&&(z.style.transform=`translate3d(${(-_e.x*16).toFixed(1)}px,${(_e.y*11).toFixed(1)}px,0)`),Ut){let be=!Ps&&K-ce.at>1.6,Lt=be?(_e.x/le+.5)*F:ce.cx??F/2,Ci=be?(.5-_e.y)*ee:ce.cy??ee/2;he(gt,"x","vx",Lt,13,G,.62),he(gt,"y","vy",Ci,13,G,.62);let qt=Math.hypot(gt.vx,gt.vy),Xn=Math.atan2(gt.vy,gt.vx),Yn=Jt?0:sn(qt/4200,0,.4);Ie.style.transform=`translate3d(${gt.x}px,${gt.y}px,0) rotate(${Xn}rad) scale(${1+Yn},${1-Yn}) rotate(${-Xn}rad)`,Ie.classList.toggle("blink",Ih>.3)}else Ps&&(Ie.style.transform=`translate3d(${ce.cx??-99}px,${ce.cy??-99}px,0)`);if(ze<.995&&(Pt.visible=!0,Ht.setRenderTarget(De),Ht.clear(),Ht.render(d,_),Ht.setRenderTarget(null)),Ht.clear(),ze>0&&(Ht.render(v,_),ze>=.5)){let be=d.children.filter(Lt=>Lt!==Pt&&Lt.visible);be.forEach(Lt=>Lt.visible=!1),Ht.render(d,_),be.forEach(Lt=>Lt.visible=!0)}k.visible&&Ht.render(b,_)}let Tt=0,Qt=0,Ce=0,fn=!0;location.hash==="#step"&&(window.robot={step:dt,ptr:ce,g:me,setNow:(G,oe)=>{ce.x=G,ce.y=oe,ce.at=K,ce.cx=(G/le+.5)*F,ce.cy=(.5-oe)*ee},grab:Ei,tap:Na,get now(){return K}},fn=!1),pm(Je),window.robot&&(window.robot.R=Je),ka.classList.add("ready");function xt(G){let oe=Math.min(.05,(G-Tt)/1e3||.016);Tt=G,ue?.raf(G),G>4e3&&Ce++<400&&(Qt+=oe>.026?1:0,Ce%80===0&&(Qt>45&&I>.8&&(I=Math.max(.75,I*.8),ae()),Qt=0)),document.hidden||dt(oe,scrollY/innerHeight),requestAnimationFrame(xt)}fn&&requestAnimationFrame(xt)}})();
/*! For license information please see main.js.LEGAL.txt */
