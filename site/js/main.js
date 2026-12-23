(()=>{var yp=Object.defineProperty;var vp=(i,e,t)=>e in i?yp(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Ae=(i,e,t)=>vp(i,typeof e!="symbol"?e+"":e,t);var bu=0,_c=1,wu=2;var zr=1,Su=2,Xs=3,$i=0,Sn=1,Fn=2,ds=0,Ys=1,xc=2,bc=3,wc=4,To=5;var fs=100,Mu=101,Tu=102,Au=103,Eu=104,Cu=200,Ao=201,Ru=202,Iu=203,Sc=204,Gr=205,Pu=206,Lu=207,Nu=208,Du=209,ku=210,Uu=211,Fu=212,Ou=213,Bu=214,Wa=0,qa=1,Xa=2,zs=3,Ya=4,$a=5,Ka=6,Ja=7,Mc=0,zu=1,Gu=2,hi=0,Tc=1,Ac=2,Ec=3,Cc=4,Rc=5,Ic=6,Pc=7;var Lc=300,Ri=301,Ki=302,Vr=303,Hr=304,Za=1e3,si=1001,ja=1002,Wt=1003,Eo=1004;var Nc=1005;var bn=1006,Vu=1007;var Ii=1008;var Pn=1009,Dc=1010,kc=1011,$s=1012,Co=1013,Kn=1014,On=1015,Jn=1016,Ro=1017,Io=1018,ps=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,Zn=1023,ai=1026,ui=1027,zc=1028,Po=1029,Ji=1030,Lo=1031;var No=1033,Wr=33776,qr=33777,Xr=33778,Yr=33779,Do=35840,ko=35841,Uo=35842,Fo=35843,Oo=36196,Bo=37492,zo=37496,Go=37488,Vo=37489,$r=37490,Ho=37491,Wo=37808,qo=37809,Xo=37810,Yo=37811,$o=37812,Ko=37813,Jo=37814,Zo=37815,jo=37816,Qo=37817,el=37818,tl=37819,nl=37820,il=37821,sl=36492,rl=36494,al=36495,ol=36283,ll=36284,Kr=36285,cl=36286;var Mr=2300,Qa=2301,Va=2302,dc=2303,fc=2400,pc=2401,mc=2402;var Hu=3200;var Gc=0,Wu=1,jn="",Rn="srgb",ls="srgb-linear",Tr="linear",St="srgb";var Ha=7680;var qu=519,Xu=512,Yu=513,$u=514,Vc=515,Ku=516,Ju=517,Hc=518,Wc=519,Zu=35044;var qc="300 es",Dn=2e3,Ar=2001;function _p(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var xp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(xp.Float16Array=Float16Array);function bp(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Er(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ju(){let i=Er("canvas");return i.style.display="block",i}var Kh={},Gs=null;function Xc(...i){let e="THREE."+i.shift();Gs?Gs("log",e,...i):console.log(e,...i)}function Qu(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Ye(...i){i=Qu(i);let e="THREE."+i.shift();if(Gs)Gs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Qu(i);let e="THREE."+i.shift();if(Gs)Gs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ri(...i){let e=i.join(" ");e in Kh||(Kh[e]=!0,Ye(...i))}function ed(i,e,t){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:n()}}setTimeout(r,t)})}var td={[Wa]:Wa,[Xa]:Ka,[Ya]:Ya,[zs]:$a,[qa]:qa,[Ka]:Xa,[Ja]:Ja,[$a]:zs},oi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Hl=Math.PI/180,eo=180/Math.PI;function Jr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]+"-"+mn[e&255]+mn[e>>8&255]+"-"+mn[e>>16&15|64]+mn[e>>24&255]+"-"+mn[t&63|128]+mn[t>>8&255]+"-"+mn[t>>16&255]+mn[t>>24&255]+mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function wp(i,e){return(i%e+e)%e}function Wl(i,e,t){return(1-t)*i+t*e}function hl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Yc(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function Mp(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=Yc(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var jc=class jc{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*s+e.x,this.y=r*s+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};jc.prototype.isVector2=!0;var $e=jc,li=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],g=n[s+3],u=r[a+0],f=r[a+1],y=r[a+2],b=r[a+3];if(g!==b||l!==u||c!==f||h!==y){let p=l*u+c*f+h*y+g*b;p<0&&(u=-u,f=-f,y=-y,b=-b,p=-p);let m=1-o;if(p<.9995){let w=Math.acos(p),A=Math.sin(w);m=Math.sin(m*w)/A,o=Math.sin(o*w)/A,l=l*m+u*o,c=c*m+f*o,h=h*m+y*o,g=g*m+b*o}else{l=l*m+u*o,c=c*m+f*o,h=h*m+y*o,g=g*m+b*o;let w=1/Math.sqrt(l*l+c*c+h*h+g*g);l*=w,c*=w,h*=w,g*=w}}e[t]=l,e[t+1]=c,e[t+2]=h,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],g=r[a],u=r[a+1],f=r[a+2],y=r[a+3];return e[t]=o*y+h*g+l*f-c*u,e[t+1]=l*y+h*u+c*g-o*f,e[t+2]=c*y+h*f+o*u-l*g,e[t+3]=h*y-o*g-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),g=o(r/2),u=l(n/2),f=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=u*h*g+c*f*y,this._y=c*f*g-u*h*y,this._z=c*h*y+u*f*g,this._w=c*h*g-u*f*y;break;case"YXZ":this._x=u*h*g+c*f*y,this._y=c*f*g-u*h*y,this._z=c*h*y-u*f*g,this._w=c*h*g+u*f*y;break;case"ZXY":this._x=u*h*g-c*f*y,this._y=c*f*g+u*h*y,this._z=c*h*y+u*f*g,this._w=c*h*g-u*f*y;break;case"ZYX":this._x=u*h*g-c*f*y,this._y=c*f*g+u*h*y,this._z=c*h*y-u*f*g,this._w=c*h*g+u*f*y;break;case"YZX":this._x=u*h*g+c*f*y,this._y=c*f*g+u*h*y,this._z=c*h*y-u*f*g,this._w=c*h*g-u*f*y;break;case"XZY":this._x=u*h*g-c*f*y,this._y=c*f*g-u*h*y,this._z=c*h*y+u*f*g,this._w=c*h*g+u*f*y;break;default:Ye("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],h=t[6],g=t[10],u=n+o+g;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(n>o&&n>g){let f=2*Math.sqrt(1+n-o-g);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>g){let f=2*Math.sqrt(1+o-n-g);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+g-n-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,h=t._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,t=Math.sin(t*c)/h,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Qc=class Qc{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Jh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Jh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*s,this.y=r[1]*t+r[4]*n+r[7]*s,this.z=r[2]*t+r[5]*n+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*n),h=2*(o*t-r*s),g=2*(r*n-a*t);return this.x=t+l*c+a*g-o*h,this.y=n+l*h+o*c-r*g,this.z=s+l*g+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s,this.y=r[1]*t+r[5]*n+r[9]*s,this.z=r[2]*t+r[6]*n+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ql.copy(this).projectOnVector(e),this.sub(ql)}reflect(e){return this.sub(ql.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qc.prototype.isVector3=!0;var Y=Qc,ql=new Y,Jh=new li,eh=class eh{constructor(e,t,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c)}set(e,t,n,s,r,a,o,l,c){let h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],g=n[7],u=n[2],f=n[5],y=n[8],b=s[0],p=s[3],m=s[6],w=s[1],A=s[4],M=s[7],E=s[2],S=s[5],d=s[8];return r[0]=a*b+o*w+l*E,r[3]=a*p+o*A+l*S,r[6]=a*m+o*M+l*d,r[1]=c*b+h*w+g*E,r[4]=c*p+h*A+g*S,r[7]=c*m+h*M+g*d,r[2]=u*b+f*w+y*E,r[5]=u*p+f*A+y*S,r[8]=u*m+f*M+y*d,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return t*a*h-t*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=h*a-o*c,u=o*l-h*r,f=c*r-a*l,y=t*g+n*u+s*f;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let b=1/y;return e[0]=g*b,e[1]=(s*c-h*n)*b,e[2]=(o*n-s*a)*b,e[3]=u*b,e[4]=(h*t-s*l)*b,e[5]=(s*r-o*t)*b,e[6]=f*b,e[7]=(n*l-c*t)*b,e[8]=(a*t-n*r)*b,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ri("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(e,t)),this}rotate(e){return ri("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-e)),this}translate(e,t){return ri("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};eh.prototype.isMatrix3=!0;var Je=eh,Xl=new Je,Zh=new Je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),jh=new Je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Tp(){let i={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===St&&(s.r=Ei(s.r),s.g=Ei(s.g),s.b=Ei(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===St&&(s.r=Bs(s.r),s.g=Bs(s.g),s.b=Bs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===jn?Tr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ls]:{primaries:e,whitePoint:n,transfer:Tr,toXYZ:Zh,fromXYZ:jh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Rn},outputColorSpaceConfig:{drawingBufferColorSpace:Rn}},[Rn]:{primaries:e,whitePoint:n,transfer:St,toXYZ:Zh,fromXYZ:jh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Rn}}}),i}var ct=Tp();function Ei(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Bs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var As,to=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{As===void 0&&(As=Er("canvas")),As.width=e.width,As.height=e.height;let s=As.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=As}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Er("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ei(r[a]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Ei(t[n]/255)*255):t[n]=Ei(t[n]);return{data:t,width:e.width,height:e.height}}else return Ye("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Ap=0,Vs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ap++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Yl(s[a].image)):r.push(Yl(s[a]))}else r=Yl(s);n.url=r}return t||(e.images[this.uuid]=n),n}};function Yl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?to.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Ye("Texture: Unable to serialize Texture."),{})}var Ep=0,$l=new Y,vn=class i extends oi{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=si,s=si,r=bn,a=Ii,o=Zn,l=Pn,c=i.DEFAULT_ANISOTROPY,h=jn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Ep++}),this.uuid=Jr(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($l).x}get height(){return this.source.getSize($l).y}get depth(){return this.source.getSize($l).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Ye(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Lc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case si:e.x=e.x<0?0:1;break;case ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case si:e.y=e.y<0?0:1;break;case ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};vn.DEFAULT_IMAGE=null;vn.DEFAULT_MAPPING=Lc;vn.DEFAULT_ANISOTROPY=1;var th=class th{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,r,l=e.elements,c=l[0],h=l[4],g=l[8],u=l[1],f=l[5],y=l[9],b=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(g-b)<.01&&Math.abs(y-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(g+b)<.1&&Math.abs(y+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let A=(c+1)/2,M=(f+1)/2,E=(m+1)/2,S=(h+u)/4,d=(g+b)/4,T=(y+p)/4;return A>M&&A>E?A<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(A),s=S/n,r=d/n):M>E?M<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),n=S/s,r=T/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=d/r,s=T/r),this.set(n,s,r,t),this}let w=Math.sqrt((p-y)*(p-y)+(g-b)*(g-b)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(p-y)/w,this.y=(g-b)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};th.prototype.isVector4=!0;var Ut=th,no=class extends oi{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:bn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ut(0,0,e,t),this.scissorTest=!1,this.viewport=new Ut(0,0,e,t),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new vn({width:e,height:t,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:bn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends no{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Cr=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var io=class extends vn{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=Wt,this.minFilter=Wt,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Mo=class Mo{constructor(e,t,n,s,r,a,o,l,c,h,g,u,f,y,b,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,r,a,o,l,c,h,g,u,f,y,b,p)}set(e,t,n,s,r,a,o,l,c,h,g,u,f,y,b,p){let m=this.elements;return m[0]=e,m[4]=t,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=g,m[14]=u,m[3]=f,m[7]=y,m[11]=b,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Mo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Es.setFromMatrixColumn(e,0).length(),r=1/Es.setFromMatrixColumn(e,1).length(),a=1/Es.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let u=a*h,f=a*g,y=o*h,b=o*g;t[0]=l*h,t[4]=-l*g,t[8]=c,t[1]=f+y*c,t[5]=u-b*c,t[9]=-o*l,t[2]=b-u*c,t[6]=y+f*c,t[10]=a*l}else if(e.order==="YXZ"){let u=l*h,f=l*g,y=c*h,b=c*g;t[0]=u+b*o,t[4]=y*o-f,t[8]=a*c,t[1]=a*g,t[5]=a*h,t[9]=-o,t[2]=f*o-y,t[6]=b+u*o,t[10]=a*l}else if(e.order==="ZXY"){let u=l*h,f=l*g,y=c*h,b=c*g;t[0]=u-b*o,t[4]=-a*g,t[8]=y+f*o,t[1]=f+y*o,t[5]=a*h,t[9]=b-u*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let u=a*h,f=a*g,y=o*h,b=o*g;t[0]=l*h,t[4]=y*c-f,t[8]=u*c+b,t[1]=l*g,t[5]=b*c+u,t[9]=f*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let u=a*l,f=a*c,y=o*l,b=o*c;t[0]=l*h,t[4]=b-u*g,t[8]=y*g+f,t[1]=g,t[5]=a*h,t[9]=-o*h,t[2]=-c*h,t[6]=f*g+y,t[10]=u-b*g}else if(e.order==="XZY"){let u=a*l,f=a*c,y=o*l,b=o*c;t[0]=l*h,t[4]=-g,t[8]=c*h,t[1]=u*g+b,t[5]=a*h,t[9]=f*g-y,t[2]=y*g-f,t[6]=o*h,t[10]=b*g+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Cp,e,Rp)}lookAt(e,t,n){let s=this.elements;return En.subVectors(e,t),En.lengthSq()===0&&(En.z=1),En.normalize(),Oi.crossVectors(n,En),Oi.lengthSq()===0&&(Math.abs(n.z)===1?En.x+=1e-4:En.z+=1e-4,En.normalize(),Oi.crossVectors(n,En)),Oi.normalize(),ma.crossVectors(En,Oi),s[0]=Oi.x,s[4]=ma.x,s[8]=En.x,s[1]=Oi.y,s[5]=ma.y,s[9]=En.y,s[2]=Oi.z,s[6]=ma.z,s[10]=En.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],g=n[5],u=n[9],f=n[13],y=n[2],b=n[6],p=n[10],m=n[14],w=n[3],A=n[7],M=n[11],E=n[15],S=s[0],d=s[4],T=s[8],k=s[12],R=s[1],U=s[5],G=s[9],D=s[13],V=s[2],J=s[6],ne=s[10],W=s[14],ie=s[3],P=s[7],te=s[11],Me=s[15];return r[0]=a*S+o*R+l*V+c*ie,r[4]=a*d+o*U+l*J+c*P,r[8]=a*T+o*G+l*ne+c*te,r[12]=a*k+o*D+l*W+c*Me,r[1]=h*S+g*R+u*V+f*ie,r[5]=h*d+g*U+u*J+f*P,r[9]=h*T+g*G+u*ne+f*te,r[13]=h*k+g*D+u*W+f*Me,r[2]=y*S+b*R+p*V+m*ie,r[6]=y*d+b*U+p*J+m*P,r[10]=y*T+b*G+p*ne+m*te,r[14]=y*k+b*D+p*W+m*Me,r[3]=w*S+A*R+M*V+E*ie,r[7]=w*d+A*U+M*J+E*P,r[11]=w*T+A*G+M*ne+E*te,r[15]=w*k+A*D+M*W+E*Me,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],g=e[6],u=e[10],f=e[14],y=e[3],b=e[7],p=e[11],m=e[15],w=l*f-c*u,A=o*f-c*g,M=o*u-l*g,E=a*f-c*h,S=a*u-l*h,d=a*g-o*h;return t*(b*w-p*A+m*M)-n*(y*w-p*E+m*S)+s*(y*A-b*E+m*d)-r*(y*M-b*S+p*d)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return t*(a*h-o*c)-n*(r*h-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],g=e[9],u=e[10],f=e[11],y=e[12],b=e[13],p=e[14],m=e[15],w=t*o-n*a,A=t*l-s*a,M=t*c-r*a,E=n*l-s*o,S=n*c-r*o,d=s*c-r*l,T=h*b-g*y,k=h*p-u*y,R=h*m-f*y,U=g*p-u*b,G=g*m-f*b,D=u*m-f*p,V=w*D-A*G+M*U+E*R-S*k+d*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/V;return e[0]=(o*D-l*G+c*U)*J,e[1]=(s*G-n*D-r*U)*J,e[2]=(b*d-p*S+m*E)*J,e[3]=(u*S-g*d-f*E)*J,e[4]=(l*R-a*D-c*k)*J,e[5]=(t*D-s*R+r*k)*J,e[6]=(p*M-y*d-m*A)*J,e[7]=(h*d-u*M+f*A)*J,e[8]=(a*G-o*R+c*T)*J,e[9]=(n*R-t*G-r*T)*J,e[10]=(y*S-b*M+m*w)*J,e[11]=(g*M-h*S-f*w)*J,e[12]=(o*k-a*U-l*T)*J,e[13]=(t*U-n*k+s*T)*J,e[14]=(b*A-y*E-p*w)*J,e[15]=(h*E-g*A+u*w)*J,this}scale(e){let t=this.elements,n=e.x,s=e.y,r=e.z;return t[0]*=n,t[4]*=s,t[8]*=r,t[1]*=n,t[5]*=s,t[9]*=r,t[2]*=n,t[6]*=s,t[10]*=r,t[3]*=n,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),r=1-n,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,r,a){return this.set(1,n,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,h=a+a,g=o+o,u=r*c,f=r*h,y=r*g,b=a*h,p=a*g,m=o*g,w=l*c,A=l*h,M=l*g,E=n.x,S=n.y,d=n.z;return s[0]=(1-(b+m))*E,s[1]=(f+M)*E,s[2]=(y-A)*E,s[3]=0,s[4]=(f-M)*S,s[5]=(1-(u+m))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(y+A)*d,s[9]=(p-w)*d,s[10]=(1-(u+b))*d,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),t.identity(),this;let a=Es.set(s[0],s[1],s[2]).length(),o=Es.set(s[4],s[5],s[6]).length(),l=Es.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Hn.copy(this);let c=1/a,h=1/o,g=1/l;return Hn.elements[0]*=c,Hn.elements[1]*=c,Hn.elements[2]*=c,Hn.elements[4]*=h,Hn.elements[5]*=h,Hn.elements[6]*=h,Hn.elements[8]*=g,Hn.elements[9]*=g,Hn.elements[10]*=g,t.setFromRotationMatrix(Hn),n.x=a,n.y=o,n.z=l,this}makePerspective(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2*r/(t-e),g=2*r/(n-s),u=(t+e)/(t-e),f=(n+s)/(n-s),y,b;if(l)y=r/(a-r),b=a*r/(a-r);else if(o===Dn)y=-(a+r)/(a-r),b=-2*a*r/(a-r);else if(o===Ar)y=-a/(a-r),b=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=g,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,r,a,o=Dn,l=!1){let c=this.elements,h=2/(t-e),g=2/(n-s),u=-(t+e)/(t-e),f=-(n+s)/(n-s),y,b;if(l)y=1/(a-r),b=a/(a-r);else if(o===Dn)y=-2/(a-r),b=-(a+r)/(a-r);else if(o===Ar)y=-1/(a-r),b=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=g,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=y,c[14]=b,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Mo.prototype.isMatrix4=!0;var Vt=Mo,Es=new Y,Hn=new Vt,Cp=new Y(0,0,0),Rp=new Y(1,1,1),Oi=new Y,ma=new Y,En=new Y,Qh=new Vt,eu=new li,Vi=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],g=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-g,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Ye("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Qh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return eu.setFromEuler(this),this.setFromQuaternion(eu,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Vi.DEFAULT_ORDER="XYZ";var Rr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Ip=0,tu=new Y,Cs=new li,bi=new Vt,ga=new Y,xr=new Y,Pp=new Y,Lp=new li,nu=new Y(1,0,0),iu=new Y(0,1,0),su=new Y(0,0,1),ru={type:"added"},Np={type:"removed"},Rs={type:"childadded",child:null},Kl={type:"childremoved",child:null},Jl=!0,Zl=!0,$n=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new Y,t=new Vi,n=new li,s=new Y(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Vt},normalMatrix:{value:new Je}}),this.matrix=new Vt,this.matrixWorld=new Vt,this.matrixAutoUpdate=Jl,this.matrixWorldAutoUpdate=Zl,this.matrixWorldNeedsUpdate=!1,this.layers=new Rr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.multiply(Cs),this}rotateOnWorldAxis(e,t){return Cs.setFromAxisAngle(e,t),this.quaternion.premultiply(Cs),this}rotateX(e){return this.rotateOnAxis(nu,e)}rotateY(e){return this.rotateOnAxis(iu,e)}rotateZ(e){return this.rotateOnAxis(su,e)}translateOnAxis(e,t){return tu.copy(e).applyQuaternion(this.quaternion),this.position.add(tu.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(nu,e)}translateY(e){return this.translateOnAxis(iu,e)}translateZ(e){return this.translateOnAxis(su,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ga.copy(e):ga.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(xr,ga,this.up):bi.lookAt(ga,xr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Cs.setFromRotationMatrix(bi),this.quaternion.premultiply(Cs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(ru),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Np),Kl.child=e,this.dispatchEvent(Kl),Kl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(ru),Rs.child=e,this.dispatchEvent(Rs),Rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,e,Pp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Lp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*n-r[8]*s,r[13]+=n-r[1]*t-r[5]*n-r[9]*s,r[14]+=s-r[2]*t-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),g=a(e.shapes),u=a(e.skeletons),f=a(e.animations),y=a(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),g.length>0&&(n.shapes=g),u.length>0&&(n.skeletons=u),f.length>0&&(n.animations=f),y.length>0&&(n.nodes=y)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Jl=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ri('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Zl=e}};$n.DEFAULT_UP=new Y(0,1,0);var Ai=class extends $n{constructor(){super(),this.isGroup=!0,this.type="Group"}},Dp={type:"move"},Hs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ai,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ai,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new Y,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new Y),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ai,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new Y,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new Y,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let b of e.hand.values()){let p=t.getJointPose(b,n),m=this._getHandJoint(c,b);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],u=h.position.distanceTo(g.position),f=.02,y=.005;c.inputState.pinching&&u>f+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Dp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ai;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},nd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Wn={h:0,s:0,l:0},is={h:0,s:0,l:0};function jl(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var et=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Rn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ct.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ct.workingColorSpace){return this.r=e,this.g=t,this.b=n,ct.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ct.workingColorSpace){if(e=wp(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=jl(a,r,e+1/3),this.g=jl(a,r,e),this.b=jl(a,r,e-1/3)}return ct.colorSpaceToWorking(this,s),this}setStyle(e,t=Rn){function n(r){r!==void 0&&parseFloat(r)<1&&Ye("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Ye("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Ye("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Rn){let n=nd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Ye("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ei(e.r),this.g=Ei(e.g),this.b=Ei(e.b),this}copyLinearToSRGB(e){return this.r=Bs(e.r),this.g=Bs(e.g),this.b=Bs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Rn){return ct.workingToColorSpace(gn.copy(this),e),Math.round(ft(gn.r*255,0,255))*65536+Math.round(ft(gn.g*255,0,255))*256+Math.round(ft(gn.b*255,0,255))}getHexString(e=Rn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ct.workingColorSpace){ct.workingToColorSpace(gn.copy(this),t);let n=gn.r,s=gn.g,r=gn.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=h<=.5?g/(a+o):g/(2-a-o),a){case n:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-n)/g+2;break;case r:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,t=ct.workingColorSpace){return ct.workingToColorSpace(gn.copy(this),t),e.r=gn.r,e.g=gn.g,e.b=gn.b,e}getStyle(e=Rn){ct.workingToColorSpace(gn.copy(this),e);let t=gn.r,n=gn.g,s=gn.b;return e!==Rn?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL(Wn),this.setHSL(Wn.h+e,Wn.s+t,Wn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Wn),e.getHSL(is),Wn.s===0&&(Wn.h=is.h),is.s===0&&(is.h=Wn.h);let n=Wl(Wn.h,is.h,t),s=Wl(Wn.s,is.s,t),r=Wl(Wn.l,is.l,t);return this.setHSL(n,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*s,this.g=r[1]*t+r[4]*n+r[7]*s,this.b=r[2]*t+r[5]*n+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new et;et.NAMES=nd;var cs=class extends $n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Vi,this.environmentIntensity=1,this.environmentRotation=new Vi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},qn=new Y,wi=new Y,Ql=new Y,Si=new Y,Is=new Y,Ps=new Y,au=new Y,ec=new Y,tc=new Y,nc=new Y,ic=new Ut,sc=new Ut,rc=new Ut,Ir=class i{constructor(e=new Y,t=new Y,n=new Y){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),qn.subVectors(e,t),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,n,s,r){qn.subVectors(s,t),wi.subVectors(n,t),Ql.subVectors(e,t);let a=qn.dot(qn),o=qn.dot(wi),l=qn.dot(Ql),c=wi.dot(wi),h=wi.dot(Ql),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let u=1/g,f=(c*l-o*h)*u,y=(a*h-o*l)*u;return r.set(1-f-y,y,f)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(e,t,n,s,r,a,o,l){return this.getBarycoord(e,t,n,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static getInterpolatedAttribute(e,t,n,s,r,a){return ic.setScalar(0),sc.setScalar(0),rc.setScalar(0),ic.fromBufferAttribute(e,t),sc.fromBufferAttribute(e,n),rc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(ic,r.x),a.addScaledVector(sc,r.y),a.addScaledVector(rc,r.z),a}static isFrontFacing(e,t,n,s){return qn.subVectors(n,t),wi.subVectors(e,t),qn.cross(wi).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return qn.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),qn.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,r){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,r)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,r=this.c,a,o;Is.subVectors(s,n),Ps.subVectors(r,n),ec.subVectors(e,n);let l=Is.dot(ec),c=Ps.dot(ec);if(l<=0&&c<=0)return t.copy(n);tc.subVectors(e,s);let h=Is.dot(tc),g=Ps.dot(tc);if(h>=0&&g<=h)return t.copy(s);let u=l*g-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),t.copy(n).addScaledVector(Is,a);nc.subVectors(e,r);let f=Is.dot(nc),y=Ps.dot(nc);if(y>=0&&f<=y)return t.copy(r);let b=f*c-l*y;if(b<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(n).addScaledVector(Ps,o);let p=h*y-f*g;if(p<=0&&g-h>=0&&f-y>=0)return au.subVectors(r,s),o=(g-h)/(g-h+(f-y)),t.copy(s).addScaledVector(au,o);let m=1/(p+b+u);return a=b*m,o=u*m,t.copy(n).addScaledVector(Is,a).addScaledVector(Ps,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Hi=class{constructor(e=new Y(1/0,1/0,1/0),t=new Y(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Xn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Xn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Xn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,Xn):Xn.fromBufferAttribute(r,a),Xn.applyMatrix4(e.matrixWorld),this.expandByPoint(Xn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ya.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ya.copy(n.boundingBox)),ya.applyMatrix4(e.matrixWorld),this.union(ya)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,Xn),Xn.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(br),va.subVectors(this.max,br),Ls.subVectors(e.a,br),Ns.subVectors(e.b,br),Ds.subVectors(e.c,br),!ac(kp,Ls,Ns,Ds,va)))return!1;Bi.subVectors(Ns,Ls),zi.subVectors(Ds,Ns),ss.subVectors(Ls,Ds);let t=[0,-Bi.z,Bi.y,0,-zi.z,zi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,zi.z,0,-zi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-zi.y,zi.x,0,-ss.y,ss.x,0];return ac(t,Ls,Ns,Ds,va)?(_a.crossVectors(Bi,zi),t=[_a.x,_a.y,_a.z],ac(t,Ls,Ns,Ds,va)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Xn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Xn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Mi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Mi=[new Y,new Y,new Y,new Y,new Y,new Y,new Y,new Y],Xn=new Y,ya=new Hi,Ls=new Y,Ns=new Y,Ds=new Y,Bi=new Y,zi=new Y,ss=new Y,br=new Y,va=new Y,_a=new Y,rs=new Y,kp=[1,0,0,0,1,0,0,0,1];function ac(i,e,t,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){rs.fromArray(i,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),l=e.dot(rs),c=t.dot(rs),h=n.dot(rs);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Qt=new Y,xa=new $e,Up=0,Ht=class extends oi{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Up++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zu,this.updateRanges=[],this.gpuType=On,this.version=0,this._normalizationScale=e!==void 0?Yc(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)xa.fromBufferAttribute(this,t),xa.applyMatrix3(e),this.setXY(t,xa.x,xa.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix3(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyMatrix4(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.applyNormalMatrix(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Qt.fromBufferAttribute(this,t),Qt.transformDirection(e),this.setXYZ(t,Qt.x,Qt.y,Qt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Sp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):Mp(e,this.array)}};var Pr=class extends Ht{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Lr=class extends Ht{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var kn=class extends Ht{constructor(e,t,n){super(new Float32Array(e),t,n)}},Fp=new Hi,wr=new Y,oc=new Y,hs=class{constructor(e=new Y,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Fp.setFromPoints(e).getCenter(n);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(wr,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(oc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(oc)),this.expandByPoint(wr.copy(e.center).sub(oc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Op=0,Nn=new Vt,lc=new $n,ks=new Y,Cn=new Hi,Sr=new Hi,ni=new Y,ba=new Y,wa=new Y,wn=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Op++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(_p(e)?Lr:Pr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Je().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,n){return Nn.makeTranslation(e,t,n),this.applyMatrix4(Nn),this}scale(e,t,n){return Nn.makeScale(e,t,n),this.applyMatrix4(Nn),this}lookAt(e){return lc.lookAt(e),lc.updateMatrix(),this.applyMatrix4(lc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new kn(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Ye("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new Y(-1/0,-1/0,-1/0),new Y(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let r=t[n];Cn.setFromBufferAttribute(r),this.morphTargetsRelative?(ba.addVectors(this.boundingBox.min,Cn.min),wa.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(ba),this.boundingBox.expandByPoint(wa)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new Y,1/0);return}if(e){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Sr.setFromBufferAttribute(o),this.morphTargetsRelative?(ba.addVectors(Cn.min,Sr.min),wa.addVectors(Cn.max,Sr.max),Cn.expandByPoint(ba),Cn.expandByPoint(wa)):(Cn.expandByPoint(Sr.min),Cn.expandByPoint(Sr.max))}Cn.getCenter(n);let s=0;for(let r=0,a=e.count;r<a;r++)ni.fromBufferAttribute(e,r),s=Math.max(s,n.distanceToSquared(ni));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ni.fromBufferAttribute(o,c),l&&(ks.fromBufferAttribute(e,c),ni.add(ks)),s=Math.max(s,n.distanceToSquared(ni))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new Ht(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let k=0;k<n.count;k++)o[k]=new Y,l[k]=new Y;let h=new Y,g=new Y,u=new Y,f=new $e,y=new $e,b=new $e,p=new Y,m=new Y;function w(k,R,U){c[k]=c[R]=c[U]=1,h.fromBufferAttribute(n,k),g.fromBufferAttribute(n,R),u.fromBufferAttribute(n,U),f.fromBufferAttribute(r,k),y.fromBufferAttribute(r,R),b.fromBufferAttribute(r,U),g.sub(h),u.sub(h),y.sub(f),b.sub(f);let G=1/(y.x*b.y-b.x*y.y);isFinite(G)&&(p.copy(g).multiplyScalar(b.y).addScaledVector(u,-y.y).multiplyScalar(G),m.copy(u).multiplyScalar(y.x).addScaledVector(g,-b.x).multiplyScalar(G),o[k].add(p),o[R].add(p),o[U].add(p),l[k].add(m),l[R].add(m),l[U].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:e.count}]);for(let k=0,R=A.length;k<R;++k){let U=A[k],G=U.start,D=U.count;for(let V=G,J=Math.min(e.count,G+D);V<J;V+=3)w(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let M=new Y,E=new Y,S=new Y,d=new Y;function T(k){S.fromBufferAttribute(s,k),d.copy(S);let R=o[k];M.copy(R),M.sub(S.multiplyScalar(S.dot(R))).normalize(),M.lengthSq()===0&&(Math.abs(d.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(d,M).normalize()),E.crossVectors(d,R);let G=E.dot(l[k])<0?-1:1;a.setXYZW(k,M.x,M.y,M.z,G)}for(let k=0,R=n.count;k<R;++k)c[k]&&T(k);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Ht(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let u=0,f=n.count;u<f;u++)n.setXYZ(u,0,0,0);let s=new Y,r=new Y,a=new Y,o=new Y,l=new Y,c=new Y,h=new Y,g=new Y;if(e)for(let u=0,f=e.count;u<f;u+=3){let y=e.getX(u+0),b=e.getX(u+1),p=e.getX(u+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,b),a.fromBufferAttribute(t,p),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),o.fromBufferAttribute(n,y),l.fromBufferAttribute(n,b),c.fromBufferAttribute(n,p),o.add(h),l.add(h),c.add(h),n.setXYZ(y,o.x,o.y,o.z),n.setXYZ(b,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),g.subVectors(s,r),h.cross(g),n.setXYZ(u+0,h.x,h.y,h.z),n.setXYZ(u+1,h.x,h.y,h.z),n.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)ni.fromBufferAttribute(e,t),ni.normalize(),e.setXYZ(t,ni.x,ni.y,ni.z)}toNonIndexed(){function e(o,l){let c=o.array,h=o.itemSize,g=o.normalized,u=new c.constructor(l.length*h),f=0,y=0;for(let b=0,p=l.length;b<p;b++){o.isInterleavedBufferAttribute?f=l[b]*o.data.stride+o.offset:f=l[b]*h;for(let m=0;m<h;m++)u[y++]=c[f++]}return new Ht(u,h,g)}if(this.index===null)return Ye("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,g=c.length;h<g;h++){let u=c[h],f=e(u,n);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let g=0,u=c.length;g<u;g++){let f=c[g];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(t))}let r=e.morphAttributes;for(let c in r){let h=[],g=r[c];for(let u=0,f=g.length;u<f;u++)h.push(g[u].clone(t));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,h=a.length;c<h;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var cc=new Y,Bp=new Y,zp=new Je,Yn=class{constructor(e=new Y(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=cc.subVectors(n,t).cross(Bp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(cc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||zp.getNormalMatrix(e),s=this.coplanarPoint(cc).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Gp=0,Wi=class extends oi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Ys,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Gr,this.blendEquation=fs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=zs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ha,this.stencilZFail=Ha,this.stencilZPass=Ha,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Ye(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Ye(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new et().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Yn().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ti=new Y,hc=new Y,Sa=new Y,Ma=new Y,Nr=class{constructor(e=new Y,t=new Y(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){hc.copy(e).add(t).multiplyScalar(.5),Sa.copy(t).sub(e).normalize(),Ma.copy(this.origin).sub(hc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Sa),o=Ma.dot(this.direction),l=-Ma.dot(Sa),c=Ma.lengthSq(),h=Math.abs(1-a*a),g,u,f,y;if(h>0)if(g=a*l-o,u=a*o-l,y=r*h,g>=0)if(u>=-y)if(u<=y){let b=1/h;g*=b,u*=b,f=g*(g+a*u+2*o)+u*(a*g+u+2*l)+c}else u=r,g=Math.max(0,-(a*u+o)),f=-g*g+u*(u+2*l)+c;else u=-r,g=Math.max(0,-(a*u+o)),f=-g*g+u*(u+2*l)+c;else u<=-y?(g=Math.max(0,-(-a*r+o)),u=g>0?-r:Math.min(Math.max(-r,-l),r),f=-g*g+u*(u+2*l)+c):u<=y?(g=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(g=Math.max(0,-(a*r+o)),u=g>0?r:Math.min(Math.max(-r,-l),r),f=-g*g+u*(u+2*l)+c);else u=a>0?-r:r,g=Math.max(0,-(a*u+o)),f=-g*g+u*(u+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(hc).addScaledVector(Sa,u),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);let n=Ti.dot(this.direction),s=Ti.dot(Ti)-n*n,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,g=1/this.direction.z,u=this.origin;return c>=0?(n=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(n=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-u.z)*g,l=(e.max.z-u.z)*g):(o=(e.max.z-u.z)*g,l=(e.min.z-u.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,g=e.x-a.x,u=e.y-a.y,f=e.z-a.z,y=t.x-a.x,b=t.y-a.y,p=t.z-a.z,m=n.x-a.x,w=n.y-a.y,A=n.z-a.z,M=Math.abs(l),E=Math.abs(c),S=Math.abs(h),d,T,k,R,U,G,D,V,J,ne,W,ie;if(M>=E&&M>=S?(k=l,G=g,J=y,ie=m,l>=0?(d=c,T=h,R=u,U=f,D=b,V=p,ne=w,W=A):(d=h,T=c,R=f,U=u,D=p,V=b,ne=A,W=w)):E>=S?(k=c,G=u,J=b,ie=w,c>=0?(d=h,T=l,R=f,U=g,D=p,V=y,ne=A,W=m):(d=l,T=h,R=g,U=f,D=y,V=p,ne=m,W=A)):(k=h,G=f,J=p,ie=A,h>=0?(d=l,T=c,R=g,U=u,D=y,V=b,ne=m,W=w):(d=c,T=l,R=u,U=g,D=b,V=y,ne=w,W=m)),k===0)return null;let P=d/k,te=T/k,Me=1/k,Ce=R-P*G,Qe=U-te*G,ee=D-P*J,_e=V-te*J,Pe=ne-P*ie,Ue=W-te*ie,xe=Pe*_e-Ue*ee,Xe=Ce*Ue-Qe*Pe,Dt=ee*Qe-_e*Ce;if(s){if(xe<0||Xe<0||Dt<0)return null}else if((xe<0||Xe<0||Dt<0)&&(xe>0||Xe>0||Dt>0))return null;let Ee=xe+Xe+Dt;if(Ee===0)return null;let Ke=Me*(xe*G+Xe*J+Dt*ie);return(Ee>0?Ke<0:Ke>0)?null:this.at(Ke/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},so=class extends Wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Vi,this.combine=Mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},ou=new Vt,as=new Nr,Ta=new hs,lu=new Y,Aa=new Y,Ea=new Y,Ca=new Y,cu=new Y,hu=new Y,uu=new Y,Ra=new $e,Ia=new $e,Pa=new $e,uc=new Ut,La=new Ut,du=new Y,Na=new Y,tn=class extends $n{constructor(e=new wn,t=new so){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){La.setScalar(0);for(let c=0,h=a.length;c<h;c++){let g=l[c];g!==0&&(uc.fromBufferAttribute(a[c],t),o?La.addScaledVector(uc,g):La.addScaledVector(uc.sub(n),g))}n.add(La)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(r),as.copy(e.ray).recast(e.near),!(Ta.containsPoint(as.origin)===!1&&(as.intersectSphere(Ta,lu)===null||as.origin.distanceToSquared(lu)>(e.far-e.near)**2))&&(ou.copy(r).invert(),as.copy(e.ray).applyMatrix4(ou),!(n.boundingBox!==null&&as.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,as)))}_computeIntersections(e,t,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,g=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let p=u[y],m=a[p.materialIndex],w=Math.max(p.start,f.start),A=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,E=A;M<E;M+=3){let S=o.getX(M),d=o.getX(M+1),T=o.getX(M+2);s=Da(this,m,e,n,c,h,g,S,d,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),b=Math.min(o.count,f.start+f.count);for(let p=y,m=b;p<m;p+=3){let w=o.getX(p),A=o.getX(p+1),M=o.getX(p+2);s=Da(this,a,e,n,c,h,g,w,A,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,b=u.length;y<b;y++){let p=u[y],m=a[p.materialIndex],w=Math.max(p.start,f.start),A=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let M=w,E=A;M<E;M+=3){let S=M,d=M+1,T=M+2;s=Da(this,m,e,n,c,h,g,S,d,T),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,f.start),b=Math.min(l.count,f.start+f.count);for(let p=y,m=b;p<m;p+=3){let w=p,A=p+1,M=p+2;s=Da(this,a,e,n,c,h,g,w,A,M),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function Vp(i,e,t,n,s,r,a,o){let l;if(e.side===Sn?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,e.side===$i,o),l===null)return null;Na.copy(o),Na.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Na);return c<t.near||c>t.far?null:{distance:c,point:Na.clone(),object:i}}function Da(i,e,t,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,Aa),i.getVertexAttribute("position",l,Ea),i.getVertexAttribute("position",c,Ca);let h=Vp(i,e,t,n,Aa,Ea,Ca,du);if(h){let g=new Y;Ir.getBarycoord(du,Aa,Ea,Ca,g),s&&(i.getVertexAttribute("uv",o,Ra),i.getVertexAttribute("uv",l,Ia),i.getVertexAttribute("uv",c,Pa),h.uv=new $e().addScaledVector(Ra,g.x).addScaledVector(Ia,g.y).addScaledVector(Pa,g.z)),r&&(i.getVertexAttribute("uv1",o,Ra),i.getVertexAttribute("uv1",l,Ia),i.getVertexAttribute("uv1",c,Pa),h.uv1=new $e().addScaledVector(Ra,g.x).addScaledVector(Ia,g.y).addScaledVector(Pa,g.z)),a&&(i.getVertexAttribute("normal",o,cu),i.getVertexAttribute("normal",l,hu),i.getVertexAttribute("normal",c,uu),h.normal=new Y().addScaledVector(cu,g.x).addScaledVector(hu,g.y).addScaledVector(uu,g.z),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new Y,materialIndex:0};Ir.getNormal(Aa,Ea,Ca,u.normal),h.face=u,h.barycoord=g}return h}var ro=class extends vn{constructor(e=null,t=1,n=1,s,r,a,o,l,c=Wt,h=Wt,g,u){super(null,a,o,l,c,h,s,r,g,u),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var os=new hs,Hp=new $e(.5,.5),ka=new Y,us=class{constructor(e=new Yn,t=new Yn,n=new Yn,s=new Yn,r=new Yn,a=new Yn){this.planes=[e,t,n,s,r,a]}set(e,t,n,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Dn,n=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],g=r[5],u=r[6],f=r[7],y=r[8],b=r[9],p=r[10],m=r[11],w=r[12],A=r[13],M=r[14],E=r[15];if(s[0].setComponents(c-a,f-h,m-y,E-w).normalize(),s[1].setComponents(c+a,f+h,m+y,E+w).normalize(),s[2].setComponents(c+o,f+g,m+b,E+A).normalize(),s[3].setComponents(c-o,f-g,m-b,E-A).normalize(),n)s[4].setComponents(l,u,p,M).normalize(),s[5].setComponents(c-l,f-u,m-p,E-M).normalize();else if(s[4].setComponents(c-l,f-u,m-p,E-M).normalize(),t===Dn)s[5].setComponents(c+l,f+u,m+p,E+M).normalize();else if(t===Ar)s[5].setComponents(l,u,p,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);let t=Hp.distanceTo(e.center);return os.radius=.7071067811865476+t,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(ka.x=s.normal.x>0?e.max.x:e.min.x,ka.y=s.normal.y>0?e.max.y:e.min.y,ka.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(ka)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},fu=new Vt,ao=class i{constructor(){this.coordinateSystem=Dn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];fu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new us),n[s].setFromProjectionMatrix(fu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new us),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var oo=class extends Wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pu=new Vt,gc=new Nr,Ua=new hs,Fa=new Y,Dr=class extends $n{constructor(e=new wn,t=new oo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ua.copy(n.boundingSphere),Ua.applyMatrix4(s),Ua.radius+=r,e.ray.intersectsSphere(Ua)===!1)return;pu.copy(s).invert(),gc.copy(e.ray).applyMatrix4(pu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let y=u,b=f;y<b;y++){let p=c.getX(y);Fa.fromBufferAttribute(g,p),mu(Fa,p,l,s,e,t,this)}}else{let u=Math.max(0,a.start),f=Math.min(g.count,a.start+a.count);for(let y=u,b=f;y<b;y++)Fa.fromBufferAttribute(g,y),mu(Fa,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function mu(i,e,t,n,s,r,a){let o=gc.distanceSqToPoint(i);if(o<t){let l=new Y;gc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var kr=class extends vn{constructor(e=[],t=Ri,n,s,r,a,o,l,c,h){super(e,t,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Ci=class extends vn{constructor(e,t,n=Kn,s,r,a,o=Wt,l=Wt,c,h=ai,g=1){if(h!==ai&&h!==ui)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:e,height:t,depth:g};super(u,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Ur=class extends Ci{constructor(e,t=Kn,n=Ri,s,r,a=Wt,o=Wt,l,c=ai){let h={width:e,height:e,depth:1},g=[h,h,h,h,h,h];super(e,e,t,n,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Fr=class extends vn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},Ws=class i extends wn{constructor(e=1,t=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],g=[],u=0,f=0;y("z","y","x",-1,-1,n,t,e,a,r,0),y("z","y","x",1,-1,n,t,-e,a,r,1),y("x","z","y",1,1,e,n,t,s,a,2),y("x","z","y",1,-1,e,n,-t,s,a,3),y("x","y","z",1,-1,e,t,n,s,r,4),y("x","y","z",-1,-1,e,t,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new kn(c,3)),this.setAttribute("normal",new kn(h,3)),this.setAttribute("uv",new kn(g,2));function y(b,p,m,w,A,M,E,S,d,T,k){let R=M/d,U=E/T,G=M/2,D=E/2,V=S/2,J=d+1,ne=T+1,W=0,ie=0,P=new Y;for(let te=0;te<ne;te++){let Me=te*U-D;for(let Ce=0;Ce<J;Ce++){let Qe=Ce*R-G;P[b]=Qe*w,P[p]=Me*A,P[m]=V,c.push(P.x,P.y,P.z),P[b]=0,P[p]=0,P[m]=S>0?1:-1,h.push(P.x,P.y,P.z),g.push(Ce/d),g.push(1-te/T),W+=1}}for(let te=0;te<T;te++)for(let Me=0;Me<d;Me++){let Ce=u+Me+J*te,Qe=u+Me+J*(te+1),ee=u+(Me+1)+J*(te+1),_e=u+(Me+1)+J*te;l.push(Ce,Qe,_e),l.push(Qe,ee,_e),ie+=6}o.addGroup(f,ie,k),f+=ie,u+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ci=class i extends wn{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,g=e/o,u=t/l,f=[],y=[],b=[],p=[];for(let m=0;m<h;m++){let w=m*u-a;for(let A=0;A<c;A++){let M=A*g-r;y.push(M,-w,0),b.push(0,0,1),p.push(A/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let w=0;w<o;w++){let A=w+c*m,M=w+c*(m+1),E=w+1+c*(m+1),S=w+1+c*m;f.push(A,M,S),f.push(M,E,S)}this.setIndex(f),this.setAttribute("position",new kn(y,3)),this.setAttribute("normal",new kn(b,3)),this.setAttribute("uv",new kn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if(gu(s))s.isRenderTargetTexture?(Ye("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if(gu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][n]=r}else e[t][n]=s.slice();else e[t][n]=s}}return e}function xn(i){let e={};for(let t=0;t<i.length;t++){let n=ms(i[t]);for(let s in n)e[s]=n[s]}return e}function gu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Wp(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function $c(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ct.workingColorSpace}var id={clone:ms,merge:xn},qp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Xp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Un=class extends Wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=qp,this.fragmentShader=Xp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ms(e.uniforms),this.uniformsGroups=Wp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new et().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new Y().fromArray(s.value);break;case"v4":this.uniforms[n].value=new Ut().fromArray(s.value);break;case"m3":this.uniforms[n].value=new Je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new Vt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},lo=class extends Un{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var co=class extends Wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ho=class extends Wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Us(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Oa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var qi=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=t[++n],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(s=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},uo=class extends qi{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case pc:r=e,o=2*t-n;break;case mc:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case pc:a=e,l=2*n-t;break;case mc:a=1,l=n+s[1]-s[0];break;default:a=e-1,l=t}let c=(n-t)*.5,h=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this._offsetPrev,g=this._offsetNext,u=this._weightPrev,f=this._weightNext,y=(n-t)/(s-t),b=y*y,p=b*y,m=-u*p+2*u*b-u*y,w=(1+u)*p+(-1.5-2*u)*b+(-.5+u)*y+1,A=(-1-f)*p+(1.5+f)*b+.5*y,M=f*p-f*b;for(let E=0;E!==o;++E)r[E]=m*a[h+E]+w*a[c+E]+A*a[l+E]+M*a[g+E];return r}},fo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=(n-t)/(s-t),g=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*g+a[l+u]*h;return r}},po=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},mo=class extends qi{interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,h=this.inTangents,g=this.outTangents;if(!h||!g){let y=(n-t)/(s-t),b=1-y;for(let p=0;p!==o;++p)r[p]=a[c+p]*b+a[l+p]*y;return r}let u=o*2,f=e-1;for(let y=0;y!==o;++y){let b=a[c+y],p=a[l+y],m=f*u+y*2,w=g[m],A=g[m+1],M=e*u+y*2,E=h[M],S=h[M+1],d=$p(n,t,w,E,s);r[y]=sd(d,b,A,S,p)}return r}};function sd(i,e,t,n,s){let r=1-i;return r*r*r*e+3*r*r*i*t+3*r*i*i*n+i*i*i*s}function Yp(i,e,t,n,s){let r=1-i;return 3*r*r*(t-e)+6*r*i*(n-t)+3*i*i*(s-n)}function $p(i,e,t,n,s){let r=(i-e)/(s-e);for(let a=0;a<8;a++){let o=sd(r,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Yp(r,e,t,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var In=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Us(t,this.TimeBufferType),this.values=Us(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Us(e.times,Array),values:Us(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),Oa(e.settings)&&(n.settings={inTangents:Us(e.settings.inTangents,Array),outTangents:Us(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new fo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new uo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new mo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Mr:t=this.InterpolantFactoryMethodDiscrete;break;case Qa:t=this.InterpolantFactoryMethodLinear;break;case Va:t=this.InterpolantFactoryMethodSmooth;break;case dc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Ye("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Mr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Va;case this.InterpolantFactoryMethodBezier:return dc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;Oa(this.settings)&&(yu(this.settings.inTangents,e),yu(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;Oa(this.settings)&&(vu(this.settings.inTangents,e),vu(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,r=n.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&bp(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],h=e[o+1];if(c!==h&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,u=g-n,f=g+n;for(let y=0;y!==n;++y){let b=t[g+y];if(b!==t[u+y]||b!==t[f+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*n,u=a*n;for(let f=0;f!==n;++f)t[u+f]=t[g+f]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,Oa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function yu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function vu(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}In.prototype.ValueTypeName="";In.prototype.TimeBufferType=Float32Array;In.prototype.ValueBufferType=Float32Array;In.prototype.DefaultInterpolation=Qa;var Xi=class extends In{constructor(e,t,n){super(e,t,n)}};Xi.prototype.ValueTypeName="bool";Xi.prototype.ValueBufferType=Array;Xi.prototype.DefaultInterpolation=Mr;Xi.prototype.InterpolantFactoryMethodLinear=void 0;Xi.prototype.InterpolantFactoryMethodSmooth=void 0;var go=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};go.prototype.ValueTypeName="color";var yo=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};yo.prototype.ValueTypeName="number";var vo=class extends qi{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let h=c+o;c!==h;c+=4)li.slerpFlat(r,0,a,c-o,a,c,l);return r}},Or=class extends In{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new vo(this.times,this.values,this.getValueSize(),e)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.InterpolantFactoryMethodSmooth=void 0;var Yi=class extends In{constructor(e,t,n){super(e,t,n)}};Yi.prototype.ValueTypeName="string";Yi.prototype.ValueBufferType=Array;Yi.prototype.DefaultInterpolation=Mr;Yi.prototype.InterpolantFactoryMethodLinear=void 0;Yi.prototype.InterpolantFactoryMethodSmooth=void 0;var _o=class extends In{constructor(e,t,n,s){super(e,t,n,s)}};_o.prototype.ValueTypeName="vector";var xo=class{constructor(e,t,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,g){return c.push(h,g),this},this.removeHandler=function(h){let g=c.indexOf(h);return g!==-1&&c.splice(g,2),this},this.getHandler=function(h){for(let g=0,u=c.length;g<u;g+=2){let f=c[g],y=c[g+1];if(f.global&&(f.lastIndex=0),f.test(h))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},rd=new xo,bo=class{constructor(e){this.manager=e!==void 0?e:rd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,r){n.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ba=new Y,za=new li,ii=new Y,Br=class extends $n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Vt,this.projectionMatrix=new Vt,this.projectionMatrixInverse=new Vt,this.coordinateSystem=Dn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ba,za,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,ii.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Ba,za,ii),ii.x===1&&ii.y===1&&ii.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ba,za,ii.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Gi=new Y,_u=new $e,xu=new $e,yn=class extends Br{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=eo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Hl*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return eo*2*Math.atan(Math.tan(Hl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,_u,xu),t.subVectors(xu,_u)}setViewOffset(e,t,n,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Hl*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var wo=class extends Br{constructor(e=-1,t=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-e,a=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Fs=-90,Os=1,qs=class extends $n{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new yn(Fs,Os,e,t);s.layers=this.layers,this.add(s);let r=new yn(Fs,Os,e,t);r.layers=this.layers,this.add(r);let a=new yn(Fs,Os,e,t);a.layers=this.layers,this.add(a);let o=new yn(Fs,Os,e,t);o.layers=this.layers,this.add(o);let l=new yn(Fs,Os,e,t);l.layers=this.layers,this.add(l);let c=new yn(Fs,Os,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Dn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ar)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,g=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let b=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=b,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(g,u,f),e.xr.enabled=y,n.texture.needsPMREMUpdate=!0}},So=class extends yn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var Kc="\\[\\]\\.:\\/",Kp=new RegExp("["+Kc+"]","g"),Jc="[^"+Kc+"]",Jp="[^"+Kc.replace("\\.","")+"]",Zp=/((?:WC+[\/:])*)/.source.replace("WC",Jc),jp=/(WCOD+)?/.source.replace("WCOD",Jp),Qp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Jc),em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Jc),tm=new RegExp("^"+Zp+jp+Qp+em+"$"),nm=["material","materials","bones","map"],Ga=["__proto__","constructor","prototype"],yc=class{constructor(e,t,n){let s=n||kt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},kt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Kp,"")}static parseTrackName(e){let t=tm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nm.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Ye("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ga.includes(n)||Ga.includes(t.objectIndex)||Ga.includes(s)||Ga.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let h=0;h<e.length;h++)if(e[h].name===c){c=h;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};kt.Composite=yc;kt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};kt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};kt.prototype.GetterByBindingType=[kt.prototype._getValue_direct,kt.prototype._getValue_array,kt.prototype._getValue_arrayElement,kt.prototype._getValue_toArray];kt.prototype.SetterByBindingTypeAndVersioning=[[kt.prototype._setValue_direct,kt.prototype._setValue_direct_setNeedsUpdate,kt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_array,kt.prototype._setValue_array_setNeedsUpdate,kt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_arrayElement,kt.prototype._setValue_arrayElement_setNeedsUpdate,kt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[kt.prototype._setValue_fromArray,kt.prototype._setValue_fromArray_setNeedsUpdate,kt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D_=new Float32Array(1);var nh=class nh{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=n,r[3]=s,this}};nh.prototype.isMatrix2=!0;var vc=nh;function Zc(i,e,t,n){let s=im(n);switch(t){case Oc:return i*e;case zc:return i*e/s.components*s.byteLength;case Po:return i*e/s.components*s.byteLength;case Ji:return i*e*2/s.components*s.byteLength;case Lo:return i*e*2/s.components*s.byteLength;case Bc:return i*e*3/s.components*s.byteLength;case Zn:return i*e*4/s.components*s.byteLength;case No:return i*e*4/s.components*s.byteLength;case Wr:case qr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xr:case Yr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ko:case Fo:return Math.max(i,16)*Math.max(e,8)/4;case Do:case Uo:return Math.max(i,8)*Math.max(e,8)/2;case Oo:case Bo:case Go:case Vo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case zo:case $r:case Ho:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Wo:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qo:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Xo:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Yo:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $o:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Ko:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Jo:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Zo:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case jo:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case Qo:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case el:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case tl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case nl:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case il:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case sl:case rl:case al:return Math.ceil(i/4)*Math.ceil(e/4)*16;case ol:case ll:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Kr:case cl:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function im(i){switch(i){case Pn:case Dc:return{byteLength:1,components:1};case $s:case kc:case Jn:return{byteLength:2,components:1};case Ro:case Io:return{byteLength:2,components:4};case Kn:case Co:case On:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ye("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Ed(){let i=null,e=!1,t=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){i=r}}}function rm(i){let e=new WeakMap;function t(l,c){let h=l.array,g=l.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(c,f),i.bufferData(c,h,g),l.onUploadCallback();let y;if(h instanceof Float32Array)y=i.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)y=i.HALF_FLOAT;else if(h instanceof Uint16Array)y=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)y=i.SHORT;else if(h instanceof Uint32Array)y=i.UNSIGNED_INT;else if(h instanceof Int32Array)y=i.INT;else if(h instanceof Int8Array)y=i.BYTE;else if(h instanceof Uint8Array)y=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)y=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:y,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,c,h){let g=c.array,u=c.updateRanges;if(i.bindBuffer(h,l),u.length===0)i.bufferSubData(h,0,g);else{u.sort(s);let f=0;for(let y=1;y<u.length;y++){let b=u[f],p=u[y];p.start<=b.start+b.count+1?b.count=Math.max(b.count,p.start+p.count-b.start):(++f,u[f]=p)}u.length=f+1;for(let y=0,b=u.length;y<b;y++){let p=u[y];i.bufferSubData(h,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=e.get(l);if(h===void 0)e.set(l,t(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var am=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,om=`#ifdef USE_ALPHAHASH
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
#endif`,lm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,um=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dm=`#ifdef USE_AOMAP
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
#endif`,fm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pm=`#ifdef USE_BATCHING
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
#endif`,mm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ym=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_m=`#ifdef USE_IRIDESCENCE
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
#endif`,xm=`#ifdef USE_BUMPMAP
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
#endif`,bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,wm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Em=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Rm=`#define PI 3.141592653589793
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
} // validated`,Im=`vec3 transformedNormal = objectNormal;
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
#endif`,Pm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Lm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,km="gl_FragColor = linearToOutputTexel( gl_FragColor );",Um=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Fm=`#ifdef USE_ENVMAP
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
#endif`,Om=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Bm=`#ifdef USE_ENVMAP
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
#endif`,zm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Xm=`#ifdef USE_GRADIENTMAP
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
}`,Ym=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$m=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Km=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Jm=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Zm=`#ifdef USE_ANISOTROPY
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
#endif`,jm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ng=`PhysicalMaterial material;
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
#endif`,ig=`uniform sampler2D dfgLUT;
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
}`,sg=`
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
#endif`,rg=`#if defined( RE_IndirectDiffuse )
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
#endif`,ag=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,og=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,lg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,cg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,hg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ug=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,dg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,fg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,pg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,mg=`#if defined( USE_POINTS_UV )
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
#endif`,gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_g=`#if defined( USE_MORPHCOLORS )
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
#endif`,xg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bg=`#ifdef USE_MORPHTARGETS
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
#endif`,wg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Eg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cg=`#ifdef USE_NORMALMAP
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
#endif`,Rg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ig=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Pg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Lg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ng=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,kg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ug=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Fg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Og=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Bg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Wg=`float getShadowMask() {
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
}`,qg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Xg=`#ifdef USE_SKINNING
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
#endif`,Yg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$g=`#ifdef USE_SKINNING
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
#endif`,Kg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Qg=`#ifdef USE_TRANSMISSION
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
#endif`,ey=`#ifdef USE_TRANSMISSION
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
#endif`,ty=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ny=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sy=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,ry=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ay=`uniform sampler2D t2D;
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
}`,oy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ly=`uniform float backgroundBlurriness;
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
}`,cy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`#include <common>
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
}`,dy=`#if DEPTH_PACKING == 3200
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
}`,fy=`#define DISTANCE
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
}`,py=`#define DISTANCE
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
}`,my=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yy=`uniform float scale;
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
}`,vy=`uniform vec3 diffuse;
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
}`,_y=`#include <common>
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
}`,xy=`uniform vec3 diffuse;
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
}`,by=`#define LAMBERT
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
}`,wy=`#define LAMBERT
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
}`,Sy=`#define MATCAP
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
}`,My=`#define MATCAP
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
}`,Ty=`#define NORMAL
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
}`,Ay=`#define NORMAL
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
}`,Ey=`#define PHONG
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
}`,Cy=`#define PHONG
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
}`,Ry=`#define STANDARD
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
}`,Iy=`#define STANDARD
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
}`,Py=`#define TOON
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
}`,Ly=`#define TOON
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
}`,Ny=`uniform float size;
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
}`,Dy=`uniform vec3 diffuse;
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
}`,ky=`#include <common>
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
}`,Uy=`uniform vec3 color;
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
}`,Fy=`uniform float rotation;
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
}`,Oy=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:am,alphahash_pars_fragment:om,alphamap_fragment:lm,alphamap_pars_fragment:cm,alphatest_fragment:hm,alphatest_pars_fragment:um,aomap_fragment:dm,aomap_pars_fragment:fm,batching_pars_vertex:pm,batching_vertex:mm,begin_vertex:gm,beginnormal_vertex:ym,bsdfs:vm,iridescence_fragment:_m,bumpmap_pars_fragment:xm,clipping_planes_fragment:bm,clipping_planes_pars_fragment:wm,clipping_planes_pars_vertex:Sm,clipping_planes_vertex:Mm,color_fragment:Tm,color_pars_fragment:Am,color_pars_vertex:Em,color_vertex:Cm,common:Rm,defaultnormal_vertex:Im,displacementmap_pars_vertex:Pm,displacementmap_vertex:Lm,emissivemap_fragment:Nm,emissivemap_pars_fragment:Dm,colorspace_fragment:km,colorspace_pars_fragment:Um,envmap_fragment:Fm,envmap_common_pars_fragment:Om,envmap_pars_fragment:Bm,envmap_pars_vertex:zm,envmap_physical_pars_fragment:Zm,envmap_vertex:Gm,fog_vertex:Vm,fog_pars_vertex:Hm,fog_fragment:Wm,fog_pars_fragment:qm,gradientmap_pars_fragment:Xm,lightmap_pars_fragment:Ym,lights_lambert_fragment:$m,lights_lambert_pars_fragment:Km,lights_pars_begin:Jm,lights_toon_fragment:jm,lights_toon_pars_fragment:Qm,lights_phong_fragment:eg,lights_phong_pars_fragment:tg,lights_physical_fragment:ng,lights_physical_pars_fragment:ig,lights_fragment_begin:sg,lights_fragment_maps:rg,lights_fragment_end:ag,lightprobes_pars_fragment:og,logdepthbuf_fragment:lg,logdepthbuf_pars_fragment:cg,logdepthbuf_pars_vertex:hg,logdepthbuf_vertex:ug,map_fragment:dg,map_pars_fragment:fg,map_particle_fragment:pg,map_particle_pars_fragment:mg,metalnessmap_fragment:gg,metalnessmap_pars_fragment:yg,morphinstance_vertex:vg,morphcolor_vertex:_g,morphnormal_vertex:xg,morphtarget_pars_vertex:bg,morphtarget_vertex:wg,normal_fragment_begin:Sg,normal_fragment_maps:Mg,normal_pars_fragment:Tg,normal_pars_vertex:Ag,normal_vertex:Eg,normalmap_pars_fragment:Cg,clearcoat_normal_fragment_begin:Rg,clearcoat_normal_fragment_maps:Ig,clearcoat_pars_fragment:Pg,iridescence_pars_fragment:Lg,opaque_fragment:Ng,packing:Dg,premultiplied_alpha_fragment:kg,project_vertex:Ug,dithering_fragment:Fg,dithering_pars_fragment:Og,roughnessmap_fragment:Bg,roughnessmap_pars_fragment:zg,shadowmap_pars_fragment:Gg,shadowmap_pars_vertex:Vg,shadowmap_vertex:Hg,shadowmask_pars_fragment:Wg,skinbase_vertex:qg,skinning_pars_vertex:Xg,skinning_vertex:Yg,skinnormal_vertex:$g,specularmap_fragment:Kg,specularmap_pars_fragment:Jg,tonemapping_fragment:Zg,tonemapping_pars_fragment:jg,transmission_fragment:Qg,transmission_pars_fragment:ey,uv_pars_fragment:ty,uv_pars_vertex:ny,uv_vertex:iy,worldpos_vertex:sy,background_vert:ry,background_frag:ay,backgroundCube_vert:oy,backgroundCube_frag:ly,cube_vert:cy,cube_frag:hy,depth_vert:uy,depth_frag:dy,distance_vert:fy,distance_frag:py,equirect_vert:my,equirect_frag:gy,linedashed_vert:yy,linedashed_frag:vy,meshbasic_vert:_y,meshbasic_frag:xy,meshlambert_vert:by,meshlambert_frag:wy,meshmatcap_vert:Sy,meshmatcap_frag:My,meshnormal_vert:Ty,meshnormal_frag:Ay,meshphong_vert:Ey,meshphong_frag:Cy,meshphysical_vert:Ry,meshphysical_frag:Iy,meshtoon_vert:Py,meshtoon_frag:Ly,points_vert:Ny,points_frag:Dy,shadow_vert:ky,shadow_frag:Uy,sprite_vert:Fy,sprite_frag:Oy},Qr=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new kr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ws(5,5,5),r=new Un({name:"CubemapFromEquirect",uniforms:ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Sn,blending:ds});r.uniforms.tEquirect.value=t;let a=new tn(s,r),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=bn),new qs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,s);e.setRenderTarget(r)}},fl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new qs(1,10,null),this._boxMesh=new tn(new Ws(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Ri||e.mapping===Ki?(this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ad(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function pl(i,e,t){return new Qr(i,{minFilter:Ii,generateMipmaps:e,type:Jn,colorSpace:ls,depthBuffer:t})}function Js(i,e,t){return new Un({name:i,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Sn,blending:ds,depthTest:!1,depthWrite:!1})}function ad(i){return Js(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function od(i){return Js(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var By=256,ld=256,zy=512,rh=class{constructor(e){this._cubeMapGenerator=new fl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(hl(6/r),16),By),o=Math.min(2*a,ld),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=pl(a,!1,!1),n.texture.minFilter=bn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Gy());let u=this._blurMaterial.uniforms;return u.envMap.value=g.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(g.width/o),u.sourceSize.value=o,u.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Ri||e.mapping===Ki?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(hl(s),ld),zy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=pl(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Gy(){return Js("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Je}},envmap:{envMap:{value:null},envMapRotation:{value:new Je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Je},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0},uvTransform:{value:new Je}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Je},alphaMap:{value:null},alphaMapTransform:{value:new Je},alphaTest:{value:0}}},fi={basic:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new et(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:xn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:xn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:xn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new et(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:xn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:xn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:xn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:xn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:xn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:xn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new Je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Je}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:xn([Te.common,Te.displacementmap,{referencePosition:{value:new Y},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:xn([Te.lights,Te.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};fi.physical={uniforms:xn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Je},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Je},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Je},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Je},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Je},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Je}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var ul={r:0,b:0,g:0},Vy=new Vt,Cd=new Je;Cd.set(-1,0,0,0,1,0,0,0,1);function Hy(i,e,t,n,s,r){let a=new et(0),o=s===!0?0:1,l,c,h=null,g=0,u=null,f=new WeakMap,y=null;function b(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let d=S.mapping;(d===Ri||d===Ki||d===Vr||d===Hr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,d=f.get(E);d===void 0&&(d={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){d.texture.removeEventListener("dispose",d.onTextureDispose),d.texture=null,d.renderTarget.dispose(),d.renderTarget=null}},f.set(E,d));let T=E.backgroundBlurriness;if(d.texture!==S||d.version!==S.pmremVersion||d.blurriness!==T){let k=S.image;if(!(k&&(S.isCubeTexture===!0?k.length===6&&k.includes(void 0)===!1:k.height>0)))return null;y===null&&(y=new rh(i)),d.renderTarget=y.fromTexture(S,T,d.renderTarget),d.texture!==S&&(d.texture!==null&&d.texture.removeEventListener("dispose",d.onTextureDispose),S.addEventListener("dispose",d.onTextureDispose),d.texture=S),d.version=S.pmremVersion,d.blurriness=T}return d.renderTarget.texture}function m(E){let S=!1,d=b(E);d===null?A(a,o):d&&d.isColor&&(A(d,1),S=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(i.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(E,S){let d=b(S);d&&d.isCubeTexture?(c===void 0&&(c=new tn(new Ws(1,1,1),new Un({name:"BackgroundCubeMaterial",uniforms:ms(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Sn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,k,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=d,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Vy.makeRotationFromEuler(S.backgroundRotation)).transpose(),d.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Cd),c.material.toneMapped=ct.getTransfer(d.colorSpace)!==St,(h!==d||g!==d.version||u!==i.toneMapping)&&(c.material.needsUpdate=!0,h=d,g=d.version,u=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):d&&d.isTexture&&(l===void 0&&(l=new tn(new ci(2,2),new Un({name:"BackgroundMaterial",uniforms:ms(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=d,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=ct.getTransfer(d.colorSpace)!==St,d.matrixAutoUpdate===!0&&d.updateMatrix(),l.material.uniforms.uvTransform.value.copy(d.matrix),(h!==d||g!==d.version||u!==i.toneMapping)&&(l.material.needsUpdate=!0,h=d,g=d.version,u=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function A(E,S){E.getRGB(ul,$c(i)),t.buffers.color.setClear(ul.r,ul.g,ul.b,S,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,A(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,A(a,o)},render:m,addToRenderList:w,dispose:M}}function Wy(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=u(null),r=s,a=!1;function o(U,G,D,V,J){let ne=!1,W=g(U,V,D,G);r!==W&&(r=W,c(r.object)),ne=f(U,V,D,J),ne&&y(U,V,D,J),J!==null&&e.update(J,i.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,M(U,G,D,V),J!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(J).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function h(U){return i.deleteVertexArray(U)}function g(U,G,D,V){let J=V.wireframe===!0,ne=n[G.id];ne===void 0&&(ne={},n[G.id]=ne);let W=U.isInstancedMesh===!0?U.id:0,ie=ne[W];ie===void 0&&(ie={},ne[W]=ie);let P=ie[D.id];P===void 0&&(P={},ie[D.id]=P);let te=P[J];return te===void 0&&(te=u(l()),P[J]=te),te}function u(U){let G=[],D=[],V=[];for(let J=0;J<t;J++)G[J]=0,D[J]=0,V[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:D,attributeDivisors:V,object:U,attributes:{},index:null}}function f(U,G,D,V){let J=r.attributes,ne=G.attributes,W=0,ie=D.getAttributes();for(let P in ie)if(ie[P].location>=0){let Me=J[P],Ce=ne[P];if(Ce===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),Me===void 0||Me.attribute!==Ce||Ce&&Me.data!==Ce.data)return!0;W++}return r.attributesNum!==W||r.index!==V}function y(U,G,D,V){let J={},ne=G.attributes,W=0,ie=D.getAttributes();for(let P in ie)if(ie[P].location>=0){let Me=ne[P];Me===void 0&&(P==="instanceMatrix"&&U.instanceMatrix&&(Me=U.instanceMatrix),P==="instanceColor"&&U.instanceColor&&(Me=U.instanceColor));let Ce={};Ce.attribute=Me,Me&&Me.data&&(Ce.data=Me.data),J[P]=Ce,W++}r.attributes=J,r.attributesNum=W,r.index=V}function b(){let U=r.newAttributes;for(let G=0,D=U.length;G<D;G++)U[G]=0}function p(U){m(U,0)}function m(U,G){let D=r.newAttributes,V=r.enabledAttributes,J=r.attributeDivisors;D[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),J[U]!==G&&(i.vertexAttribDivisor(U,G),J[U]=G)}function w(){let U=r.newAttributes,G=r.enabledAttributes;for(let D=0,V=G.length;D<V;D++)G[D]!==U[D]&&(i.disableVertexAttribArray(D),G[D]=0)}function A(U,G,D,V,J,ne,W){W===!0?i.vertexAttribIPointer(U,G,D,J,ne):i.vertexAttribPointer(U,G,D,V,J,ne)}function M(U,G,D,V){b();let J=V.attributes,ne=D.getAttributes(),W=G.defaultAttributeValues;for(let ie in ne){let P=ne[ie];if(P.location>=0){let te=J[ie];if(te===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),te!==void 0){let Me=te.normalized,Ce=te.itemSize,Qe=e.get(te);if(Qe===void 0)continue;let ee=Qe.buffer,_e=Qe.type,Pe=Qe.bytesPerElement,Ue=_e===i.INT||_e===i.UNSIGNED_INT||te.gpuType===Co;if(te.isInterleavedBufferAttribute){let xe=te.data,Xe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Dt=te.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Ee=0;Ee<P.locationSize;Ee++)m(P.location+Ee,xe.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Ee=0;Ee<P.locationSize;Ee++)p(P.location+Ee);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let Ee=0;Ee<P.locationSize;Ee++)A(P.location+Ee,Ce/P.locationSize,_e,Me,Xe*Pe,(Dt+Ce/P.locationSize*Ee)*Pe,Ue)}else{if(te.isInstancedBufferAttribute){for(let xe=0;xe<P.locationSize;xe++)m(P.location+xe,te.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let xe=0;xe<P.locationSize;xe++)p(P.location+xe);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let xe=0;xe<P.locationSize;xe++)A(P.location+xe,Ce/P.locationSize,_e,Me,Ce*Pe,Ce/P.locationSize*xe*Pe,Ue)}}else if(W!==void 0){let Me=W[ie];if(Me!==void 0)switch(Me.length){case 2:i.vertexAttrib2fv(P.location,Me);break;case 3:i.vertexAttrib3fv(P.location,Me);break;case 4:i.vertexAttrib4fv(P.location,Me);break;default:i.vertexAttrib1fv(P.location,Me)}}}}w()}function E(){k();for(let U in n){let G=n[U];for(let D in G){let V=G[D];for(let J in V){let ne=V[J];for(let W in ne)h(ne[W].object),delete ne[W];delete V[J]}}delete n[U]}}function S(U){if(n[U.id]===void 0)return;let G=n[U.id];for(let D in G){let V=G[D];for(let J in V){let ne=V[J];for(let W in ne)h(ne[W].object),delete ne[W];delete V[J]}}delete n[U.id]}function d(U){for(let G in n){let D=n[G];for(let V in D){let J=D[V];if(J[U.id]===void 0)continue;let ne=J[U.id];for(let W in ne)h(ne[W].object),delete ne[W];delete J[U.id]}}}function T(U){for(let G in n){let D=n[G],V=U.isInstancedMesh===!0?U.id:0,J=D[V];if(J!==void 0){for(let ne in J){let W=J[ne];for(let ie in W)h(W[ie].object),delete W[ie];delete J[ne]}delete D[V],Object.keys(D).length===0&&delete n[G]}}}function k(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:k,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:d,initAttributes:b,enableAttribute:p,disableUnusedAttributes:w}}function qy(i,e,t){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function a(l,c,h){h!==0&&(i.drawArraysInstanced(n,l,c,h),t.update(c,n,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];t.update(u,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Xy(i,e,t,n){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let d=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(d){return!(d!==Zn&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(d){let T=d===Jn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(d!==Pn&&d!==On&&!T&&n.convert(d)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(d){if(d==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";d="mediump"}return d==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",h=l(c);h!==c&&(Ye("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Ye("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Ye("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),b=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),A=i.getParameter(i.MAX_VARYING_VECTORS),M=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),S=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:g,maxTextures:f,maxVertexTextures:y,maxTextureSize:b,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:w,maxVaryings:A,maxFragmentUniforms:M,maxSamples:E,samples:S}}function Yy(i){let e=this,t=null,n=0,s=!1,r=!1,a=new Yn,o=new Je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,u){let f=g.length!==0||u||n!==0||s;return s=u,n=g.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,u){t=h(g,u,0)},this.setState=function(g,u,f){let y=g.clippingPlanes,b=g.clipIntersection,p=g.clipShadows,m=i.get(g);if(!s||y===null||y.length===0||r&&!p)r?h(null):c();else{let w=r?0:n,A=w*4,M=m.clippingState||null;l.value=M,M=h(y,u,A,f);for(let E=0;E!==A;++E)M[E]=t[E];m.clippingState=M,this.numIntersection=b?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function h(g,u,f,y){let b=g!==null?g.length:0,p=null;if(b!==0){if(p=l.value,y!==!0||p===null){let m=f+b*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<m)&&(p=new Float32Array(m));for(let A=0,M=f;A!==b;++A,M+=4)a.copy(g[A]).applyMatrix4(w,o),a.normal.toArray(p,M),p[M+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=b,e.numIntersection=0,p}}var cd=256,$y=3,Ky=20,Rd=256,Id=16,Jy=3,Zy=new Y,jy=new et,ml=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,r={}){let{size:a=256,position:o=Zy}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,y=l.autoClearStencil,b=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,b===null&&(e.background=l.getClearColor(jy));let p=new qs(n,s,h);return p.position.copy(o),p.update(l,e),l.autoClear=g,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=y,e.background=b,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(cd,hl(e))}_fromTexture(e,t){e.mapping===Ri||e.mapping===Ki?this._setSize(e.image.length===0?cd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pl(e,!1,!1),n=Math.log2(e)-$y;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pl(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Qy(),this._integrationMaterial=e0());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Id);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-Jy)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Rd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=t0());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,n)}};function Qy(){return Js("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Rd}u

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
	`)}function e0(){return Js("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Id}},`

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
	`)}function t0(){return Js("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ky}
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
	`)}function n0(i){let e=new WeakMap,t=new WeakMap,n=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){let f=u.mapping;if(f===Vr||f===Hr)if(e.has(u)){let y=e.get(u).texture;return o(y,u.mapping)}else{let y=u.image;if(y&&y.height>0){let b=new Qr(y.height);return b.fromEquirectangularTexture(i,u),e.set(u,b),u.addEventListener("dispose",c),o(b.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let f=u.mapping,y=f===Vr||f===Hr,b=f===Ri||f===Ki;if(y||b){let p=t.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return n===null&&(n=new ml(i)),p=y?n.fromEquirectangular(u,p):n.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),p.texture;if(p!==void 0)return p.texture;{let w=u.image;return y&&w&&w.height>0||b&&w&&l(w)?(n===null&&(n=new ml(i)),p=y?n.fromEquirectangular(u):n.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,t.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function o(u,f){return f===Vr?u.mapping=Ri:f===Hr&&(u.mapping=Ki),u}function l(u){let f=0,y=6;for(let b=0;b<y;b++)u[b]!==void 0&&f++;return f===y}function c(u){let f=u.target;f.removeEventListener("dispose",c);let y=e.get(f);y!==void 0&&(e.delete(f),y.dispose())}function h(u){let f=u.target;f.removeEventListener("dispose",h);let y=t.get(f);y!==void 0&&(t.delete(f),y.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function i0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ri("WebGLRenderer: "+n+" extension not supported."),s}}}function s0(i,e,t,n){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let p in y.attributes)e.remove(y.attributes[p]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let b=r.get(y);b&&(e.remove(b),r.delete(y)),n.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,b){return s[b.id]!==void 0||(b.addEventListener("dispose",o),s[b.id]=new WeakRef(b),a.register(b,b.id,b),t.memory.geometries++),b}function h(y){let b=y.attributes;for(let p in b)e.update(b[p],i.ARRAY_BUFFER)}function g(y){let b=y.index,p=y.attributes.position,m=0;if(p===void 0)return;let w=b!==null?b.count:p.count-1,A=p.count>=65535?Lr:Pr,M=new A(Math.ceil(w/3)*6,1),E=M.array;if(b!==null){let d=b.array;m=b.version;for(let T=0,k=0;T<w;T+=3){let R=d[T+0],U=d[T+1],G=d[T+2];E[k++]=R,E[k++]=U,E[k++]=U,E[k++]=G,E[k++]=G,E[k++]=R}}else{m=p.version;for(let d=0,T=0;d<w;d+=3){let k=d+0,R=d+1,U=d+2;E[T++]=k,E[T++]=R,E[T++]=R,E[T++]=U,E[T++]=U,E[T++]=k}}M.version=m;let S=r.get(y);S&&e.remove(S),r.set(y,M)}function u(y){let b=r.get(y);if(b){let p=y.index;p!==null&&b.version<p.version&&g(y)}else g(y);return r.get(y)}function f(){for(let y in s){let b=s[y].deref();b!==void 0&&l(b)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function r0(i,e,t){let n;function s(g){n=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,u){i.drawElements(n,u,r,g*a),t.update(u,n,1)}function c(g,u,f){f!==0&&(i.drawElementsInstanced(n,u,r,g*a,f),t.update(u,n,f))}function h(g,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,u,0,r,g,0,f);let b=0;for(let p=0;p<f;p++)b+=u[p];t.update(b,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function a0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case i.TRIANGLES:t.triangles+=o*(r/3);break;case i.LINES:t.lines+=o*(r/2);break;case i.LINE_STRIP:t.lines+=o*(r-1);break;case i.LINE_LOOP:t.lines+=o*r;break;case i.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function o0(i,e,t){let n=new WeakMap,s=new Ut;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=h!==void 0?h.length:0,u=n.get(o);if(u===void 0||u.count!==g){let k=function(){d.dispose(),n.delete(o),o.removeEventListener("dispose",k)};u!==void 0&&u.texture.dispose();let f=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,b=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],A=0;f===!0&&(A=1),y===!0&&(A=2),b===!0&&(A=3);let M=o.attributes.position.count*A,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let S=new Float32Array(M*E*4*g),d=new Cr(S,M,E,g);d.type=On,d.needsUpdate=!0;let T=A*4;for(let R=0;R<g;R++){let U=p[R],G=m[R],D=w[R],V=M*E*4*R;for(let J=0;J<U.count;J++){let ne=J*T;f===!0&&(s.fromBufferAttribute(U,J),S[V+ne+0]=s.x,S[V+ne+1]=s.y,S[V+ne+2]=s.z,S[V+ne+3]=0),y===!0&&(s.fromBufferAttribute(G,J),S[V+ne+4]=s.x,S[V+ne+5]=s.y,S[V+ne+6]=s.z,S[V+ne+7]=0),b===!0&&(s.fromBufferAttribute(D,J),S[V+ne+8]=s.x,S[V+ne+9]=s.y,S[V+ne+10]=s.z,S[V+ne+11]=D.itemSize===4?s.w:1)}}u={count:g,texture:d,size:new $e(M,E)},n.set(o,u),o.addEventListener("dispose",k)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,t);else{let f=0;for(let b=0;b<c.length;b++)f+=c[b];let y=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",y),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",u.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",u.size)}return{update:r}}function l0(i,e,t,n,s){let r=new WeakMap;function a(c){let h=s.render.frame,g=c.geometry,u=e.get(c,g);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),n.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}var c0={[Tc]:"LINEAR_TONE_MAPPING",[Ac]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Cc]:"ACES_FILMIC_TONE_MAPPING",[Ic]:"AGX_TONE_MAPPING",[Pc]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function h0(i,e,t,n,s,r){let a=new _n(e,t,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wn;h.setAttribute("position",new kn([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new kn([0,2,0,0,2,0],2));let g=new lo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new tn(h,g),f=new wo(-1,1,1,-1,0,1),y=null,b=null,p=!1,m,w=null,A=[],M=!1,E=performance.now();this.setSize=function(S,d){a.setSize(S,d),o!==null&&o.setSize(S,d),l!==null&&l.setSize(S,d);for(let T=0;T<A.length;T++){let k=A[T];k.setSize&&k.setSize(S,d)}},this.setEffects=function(S){A=S,M=A.length>0&&A[0].isRenderPass===!0;let d=a.width,T=a.height;A.length>0&&o===null&&(o=new _n(d,T,{type:Jn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(d,T,{type:Jn,depthBuffer:!1,stencilBuffer:!1}));let k=s===!0&&A.some(R=>R.needsDepthTexture===!0);k!==(a.depthTexture!==null)&&(k===!0&&c===null&&(c=new Ci(d,T),r===!0&&(c.format=ui,c.type=ps)),a.dispose(),a.depthTexture=k?c:null,a.resolveDepthBuffer=k,a.storeMultisampledDepthBuffer=k);for(let R=0;R<A.length;R++){let U=A[R];U.setSize&&U.setSize(d,T),k&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,d){if(p||S.toneMapping===hi&&A.length===0)return!1;if(w=d,d!==null){let T=d.width,k=d.height;(a.width!==T||a.height!==k)&&this.setSize(T,k)}return M===!1&&S.setRenderTarget(a),m=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return M},this.end=function(S){S.toneMapping=m,p=!0;let d=performance.now(),T=(d-E)/1e3;E=d;let k=a,R=o;for(let U=0;U<A.length;U++){let G=A[U];G.enabled!==!1&&(G.render(S,R,k,T),G.needsSwap!==!1&&(k=R,R=R===o?l:o))}if(y!==S.outputColorSpace||b!==S.toneMapping){y=S.outputColorSpace,b=S.toneMapping,g.defines={},ct.getTransfer(y)===St&&(g.defines.SRGB_TRANSFER="");let U=c0[b];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=k.texture,S.setRenderTarget(w),S.render(u,f),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),g.dispose()}}var Pd=new vn,Ld=new Ci(1,1),Nd=new Ur(1),Dd=new Cr,kd=new io,Ud=new kr,hd=[],ud=[],dd=new Float32Array(16),fd=new Float32Array(9),pd=new Float32Array(4);function Zs(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,r=hd[s];if(r===void 0&&(r=new Float32Array(s),hd[s]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,i[a].toArray(r,o)}return r}function nn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function sn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yl(i,e){let t=ud[e];t===void 0&&(t=new Int32Array(e),ud[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function u0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function d0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2fv(this.addr,e),sn(t,e)}}function f0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;i.uniform3fv(this.addr,e),sn(t,e)}}function p0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4fv(this.addr,e),sn(t,e)}}function m0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;pd.set(n),i.uniformMatrix2fv(this.addr,!1,pd),sn(t,n)}}function g0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;fd.set(n),i.uniformMatrix3fv(this.addr,!1,fd),sn(t,n)}}function y0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;dd.set(n),i.uniformMatrix4fv(this.addr,!1,dd),sn(t,n)}}function v0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2iv(this.addr,e),sn(t,e)}}function x0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3iv(this.addr,e),sn(t,e)}}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4iv(this.addr,e),sn(t,e)}}function w0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function S0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;i.uniform2uiv(this.addr,e),sn(t,e)}}function M0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;i.uniform3uiv(this.addr,e),sn(t,e)}}function T0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;i.uniform4uiv(this.addr,e),sn(t,e)}}function vl(i){return i.version===0&&(i.compareFunction=Wc,i.needsUpdate=!0),i}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=vl(Ld):r=Pd,t.setTexture2D(e||r,s)}function E0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||kd,s)}function C0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=vl(Nd):r=Ud,t.setTextureCube(e||r,s)}function R0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||Dd,s)}function I0(i){switch(i){case 5126:return u0;case 35664:return d0;case 35665:return f0;case 35666:return p0;case 35674:return m0;case 35675:return g0;case 35676:return y0;case 5124:case 35670:return v0;case 35667:case 35671:return _0;case 35668:case 35672:return x0;case 35669:case 35673:return b0;case 5125:return w0;case 36294:return S0;case 36295:return M0;case 36296:return T0;case 35678:case 36198:case 36298:case 36306:case 35682:return A0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return C0;case 36289:case 36303:case 36311:case 36292:return R0}}function P0(i,e){i.uniform1fv(this.addr,e)}function L0(i,e){let t=Zs(e,this.size,2);i.uniform2fv(this.addr,t)}function N0(i,e){let t=Zs(e,this.size,3);i.uniform3fv(this.addr,t)}function D0(i,e){let t=Zs(e,this.size,4);i.uniform4fv(this.addr,t)}function k0(i,e){let t=Zs(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function U0(i,e){let t=Zs(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function F0(i,e){let t=Zs(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function O0(i,e){i.uniform1iv(this.addr,e)}function B0(i,e){i.uniform2iv(this.addr,e)}function z0(i,e){i.uniform3iv(this.addr,e)}function G0(i,e){i.uniform4iv(this.addr,e)}function V0(i,e){i.uniform1uiv(this.addr,e)}function H0(i,e){i.uniform2uiv(this.addr,e)}function W0(i,e){i.uniform3uiv(this.addr,e)}function q0(i,e){i.uniform4uiv(this.addr,e)}function X0(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=vl(Ld):a=Pd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function Y0(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||kd,r[a])}function $0(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=vl(Nd):a=Ud;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function K0(i,e,t){let n=this.cache,s=e.length,r=yl(t,s);nn(n,r)||(i.uniform1iv(this.addr,r),sn(n,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||Dd,r[a])}function J0(i){switch(i){case 5126:return P0;case 35664:return L0;case 35665:return N0;case 35666:return D0;case 35674:return k0;case 35675:return U0;case 35676:return F0;case 5124:case 35670:return O0;case 35667:case 35671:return B0;case 35668:case 35672:return z0;case 35669:case 35673:return G0;case 5125:return V0;case 36294:return H0;case 36295:return W0;case 36296:return q0;case 35678:case 36198:case 36298:case 36306:case 35682:return X0;case 35679:case 36299:case 36307:return Y0;case 35680:case 36300:case 36308:case 36293:return $0;case 36289:case 36303:case 36311:case 36292:return K0}}var ah=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=I0(t.type)}},oh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=J0(t.type)}},lh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],n)}}},ih=/(\w+)(\])?(\[|\.)?/g;function md(i,e){i.seq.push(e),i.map[e.id]=e}function Z0(i,e,t){let n=i.name,s=n.length;for(ih.lastIndex=0;;){let r=ih.exec(n),a=ih.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){md(t,c===void 0?new ah(o,i,e):new oh(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new lh(o),md(t,g)),t=g}}}var Ks=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Z0(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,n,s){let r=this.map[t];r!==void 0&&r.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&n.push(a)}return n}};function gd(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j0=37297,Q0=0;function ev(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}var yd=new Je;function tv(i){ct._getMatrix(yd,ct.workingColorSpace,i);let e=`mat3( ${yd.elements.map(t=>t.toFixed(4))} )`;switch(ct.getTransfer(i)){case Tr:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return Ye("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function vd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),r=(i.getShaderInfoLog(e)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+ev(i.getShaderSource(e),o)}else return r}function nv(i,e){let t=tv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var iv={[Tc]:"Linear",[Ac]:"Reinhard",[Ec]:"Cineon",[Cc]:"ACESFilmic",[Ic]:"AgX",[Pc]:"Neutral",[Rc]:"Custom"};function sv(i,e){let t=iv[e];return t===void 0?(Ye("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var dl=new Y;function rv(){ct.getLuminanceCoefficients(dl);let i=dl.x.toFixed(4),e=dl.y.toFixed(4),t=dl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function av(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(jr).join(`
`)}function ov(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function lv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(e,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:i.getAttribLocation(e,a),locationSize:o}}return t}function jr(i){return i!==""}function _d(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function xd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cv=/^[ \t]*#include +<([\w\d./]+)>/gm;function ch(i){return i.replace(cv,hv)}function hv(i,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return ch(t)}var uv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bd(i){return i.replace(uv,dv)}function dv(i,e,t,n){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function wd(i){let e=`precision ${i.precision} float;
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
	`;return i.precision==="highp"?e+=`
#define HIGH_PRECISION`:i.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}var fv={[zr]:"SHADOWMAP_TYPE_PCF",[Xs]:"SHADOWMAP_TYPE_VSM"};function pv(i){return fv[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var mv={[Ki]:"ENVMAP_MODE_REFRACTION"};function gv(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":mv[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var yv={[Mc]:"ENVMAP_BLENDING_MULTIPLY",[zu]:"ENVMAP_BLENDING_MIX",[Gu]:"ENVMAP_BLENDING_ADD"};function vv(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":yv[i.combine]||"ENVMAP_BLENDING_NONE"}function _v(i,e,t,n){let s=i.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=pv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=gv(t),g=vv(t),u=av(t),f=ov(r),y=s.createProgram(),b,p,m=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(b=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jr).join(`
`),b.length>0&&(b+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(jr).join(`
`),p.length>0&&(p+=`
`)):(b=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(jr).join(`
`),p=[wd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+h:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?st.tonemapping_pars_fragment:"",t.toneMapping!==hi?sv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,nv("linearToOutputTexel",t.outputColorSpace),rv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(jr).join(`
`)),a=ch(a),a=_d(a,t),a=xd(a,t),o=ch(o),o=_d(o,t),o=xd(o,t),a=bd(a),o=bd(o),t.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,b=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+b,p=["#define varying in",t.glslVersion===qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=m+b+a,A=m+p+o,M=gd(s,s.VERTEX_SHADER,w),E=gd(s,s.FRAGMENT_SHADER,A);s.attachShader(y,M),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",G=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(E)||"",V=U.trim(),J=G.trim(),ne=D.trim(),W=!0,ie=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,y,M,E);else{let P=vd(s,M,"vertex"),te=vd(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+P+`
`+te)}else V!==""?Ye("WebGLProgram: Program Info Log:",V):(J===""||ne==="")&&(ie=!1);ie&&(R.diagnostics={runnable:W,programLog:V,vertexShader:{log:J,prefix:b},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(M),s.deleteShader(E),d=new Ks(s,y),T=lv(s,y)}let d;this.getUniforms=function(){return d===void 0&&S(this),d};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let k=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return k===!1&&(k=s.getProgramParameter(y,j0)),k},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Q0++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=M,this.fragmentShader=E,this}var xv=0,hh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new uh(e),t.set(e,n)),n}},uh=class{constructor(e){this.id=xv++,this.code=e,this.usedTimes=0}};function bv(i){return i===Ji||i===$r||i===Kr}function wv(i,e,t,n,s,r){let a=new Rr,o=new hh,l=new Set,c=[],h=new Map,g=n.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(d){return l.add(d),d===0?"uv":`uv${d}`}function y(d,T,k,R,U,G){let D=R.fog,V=U.geometry,J=d.isMeshStandardMaterial||d.isMeshLambertMaterial||d.isMeshPhongMaterial?R.environment:null,ne=d.isMeshStandardMaterial||d.isMeshLambertMaterial&&!d.envMap||d.isMeshPhongMaterial&&!d.envMap,W=e.get(d.envMap||J,ne),ie=u[d.type],P=n.precision;d.precision!==null&&(P=n.getMaxPrecision(d.precision),P!==d.precision&&Ye("WebGLProgram.getParameters:",d.precision,"not supported, using",P,"instead."));let te=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,Me=te!==void 0?te.length:0,Ce=0;V.morphAttributes.position!==void 0&&(Ce=1),V.morphAttributes.normal!==void 0&&(Ce=2),V.morphAttributes.color!==void 0&&(Ce=3);let Qe,ee,_e,Pe;if(ie){let pe=fi[ie];Qe=pe.vertexShader,ee=pe.fragmentShader}else{Qe=d.vertexShader,ee=d.fragmentShader;let pe=o.getVertexShaderStage(d),je=o.getFragmentShaderStage(d);o.update(d,pe,je),_e=pe.id,Pe=je.id}let Ue=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),Xe=U.isInstancedMesh===!0,Dt=U.isBatchedMesh===!0,Ee=!!d.map,Ke=!!d.matcap,gt=!!W,Oe=gt&&W.isPMREMTexture===!0,Rt=!!d.aoMap,_t=!!d.lightMap,xt=!!d.bumpMap&&d.wireframe===!1,yt=!!d.normalMap,hn=!!d.displacementMap,Yt=!!d.emissiveMap,Ft=!!d.metalnessMap,zt=!!d.roughnessMap,Kt=d.anisotropy>0,L=d.clearcoat>0,an=d.diffuseRoughness>0,rt=d.dispersion>0,H=d.retroreflectivity>0,q=d.iridescence>0,Re=d.sheen>0,se=d.transmission>0,ue=Kt&&!!d.anisotropyMap,x=L&&!!d.clearcoatMap,v=L&&!!d.clearcoatNormalMap,N=L&&!!d.clearcoatRoughnessMap,$=an&&!!d.diffuseRoughnessMap,O=q&&!!d.iridescenceMap,ae=q&&!!d.iridescenceThicknessMap,re=Re&&!!d.sheenColorMap,j=Re&&!!d.sheenRoughnessMap,Z=!!d.specularMap,he=!!d.specularColorMap,me=!!d.specularIntensityMap,C=se&&!!d.transmissionMap,Q=se&&!!d.thicknessMap,oe=!!d.gradientMap,de=!!d.alphaMap,ye=d.alphaTest>0,ce=!!d.alphaHash,we=!!d.extensions,K=hi;d.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(K=i.toneMapping);let Ze=Oe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,De={shaderID:ie,shaderType:d.type,shaderName:d.name,vertexShader:Qe,fragmentShader:ee,defines:d.defines,customVertexShaderID:_e,customFragmentShaderID:Pe,isRawShaderMaterial:d.isRawShaderMaterial===!0,glslVersion:d.glslVersion,precision:P,batching:Dt,batchingColor:Dt&&U._colorsTexture!==null,instancing:Xe,instancingColor:Xe&&U.instanceColor!==null,instancingMorph:Xe&&U.morphTexture!==null,outputColorSpace:Ue===null?i.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:ct.workingColorSpace,alphaToCoverage:!!d.alphaToCoverage,map:Ee,matcap:Ke,envMap:gt,envMapMode:gt&&W.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Ze.length-1:null,envMapSize:Oe?Ze[0].width:null,aoMap:Rt,lightMap:_t,bumpMap:xt,normalMap:yt,displacementMap:hn,emissiveMap:Yt,normalMapObjectSpace:yt&&d.normalMapType===Wu,normalMapTangentSpace:yt&&d.normalMapType===Gc,packedNormalMap:yt&&d.normalMapType===Gc&&bv(d.normalMap.format),metalnessMap:Ft,roughnessMap:zt,anisotropy:Kt,anisotropyMap:ue,clearcoat:L,clearcoatMap:x,clearcoatNormalMap:v,clearcoatRoughnessMap:N,diffuseRoughness:an,diffuseRoughnessMap:$,dispersion:rt,retroreflection:H,iridescence:q,iridescenceMap:O,iridescenceThicknessMap:ae,sheen:Re,sheenColorMap:re,sheenRoughnessMap:j,specularMap:Z,specularColorMap:he,specularIntensityMap:me,transmission:se,transmissionMap:C,thicknessMap:Q,gradientMap:oe,opaque:d.transparent===!1&&d.blending===Ys&&d.alphaToCoverage===!1,alphaMap:de,alphaTest:ye,alphaHash:ce,combine:d.combine,mapUv:Ee&&f(d.map.channel),aoMapUv:Rt&&f(d.aoMap.channel),lightMapUv:_t&&f(d.lightMap.channel),bumpMapUv:xt&&f(d.bumpMap.channel),normalMapUv:yt&&f(d.normalMap.channel),displacementMapUv:hn&&f(d.displacementMap.channel),emissiveMapUv:Yt&&f(d.emissiveMap.channel),metalnessMapUv:Ft&&f(d.metalnessMap.channel),roughnessMapUv:zt&&f(d.roughnessMap.channel),anisotropyMapUv:ue&&f(d.anisotropyMap.channel),clearcoatMapUv:x&&f(d.clearcoatMap.channel),clearcoatNormalMapUv:v&&f(d.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:N&&f(d.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:$&&f(d.diffuseRoughnessMap.channel),iridescenceMapUv:O&&f(d.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&f(d.iridescenceThicknessMap.channel),sheenColorMapUv:re&&f(d.sheenColorMap.channel),sheenRoughnessMapUv:j&&f(d.sheenRoughnessMap.channel),specularMapUv:Z&&f(d.specularMap.channel),specularColorMapUv:he&&f(d.specularColorMap.channel),specularIntensityMapUv:me&&f(d.specularIntensityMap.channel),transmissionMapUv:C&&f(d.transmissionMap.channel),thicknessMapUv:Q&&f(d.thicknessMap.channel),alphaMapUv:de&&f(d.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(yt||Kt),vertexNormals:!!V.attributes.normal,vertexColors:d.vertexColors,vertexAlphas:d.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Ee||de),fog:!!D,useFog:d.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:d.wireframe===!1&&(d.flatShading===!0||V.attributes.normal===void 0&&yt===!1&&(d.isMeshLambertMaterial||d.isMeshPhongMaterial||d.isMeshStandardMaterial||d.isMeshPhysicalMaterial)),sizeAttenuation:d.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:G.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:d.dithering,shadowMapEnabled:i.shadowMap.enabled&&k.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:Ee&&d.map.isVideoTexture===!0&&ct.getTransfer(d.map.colorSpace)===St,decodeVideoTextureEmissive:Yt&&d.emissiveMap.isVideoTexture===!0&&ct.getTransfer(d.emissiveMap.colorSpace)===St,premultipliedAlpha:d.premultipliedAlpha,doubleSided:d.side===Fn,flipSided:d.side===Sn,useDepthPacking:d.depthPacking>=0,depthPacking:d.depthPacking||0,index0AttributeName:d.index0AttributeName,extensionClipCullDistance:we&&d.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(we&&d.extensions.multiDraw===!0||Dt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:d.customProgramCacheKey()};return De.vertexUv1s=l.has(1),De.vertexUv2s=l.has(2),De.vertexUv3s=l.has(3),l.clear(),De}function b(d){let T=[];if(d.shaderID?T.push(d.shaderID):(T.push(d.customVertexShaderID),T.push(d.customFragmentShaderID)),d.defines!==void 0)for(let k in d.defines)T.push(k),T.push(d.defines[k]);return d.isRawShaderMaterial===!1&&(p(T,d),m(T,d)),T.push(d.customProgramCacheKey),T.join()}function p(d,T){d.push(T.precision),d.push(T.outputColorSpace),d.push(T.envMapMode),d.push(T.envMapPMREM),d.push(T.envMapMaxLod),d.push(T.envMapSize),d.push(T.mapUv),d.push(T.alphaMapUv),d.push(T.lightMapUv),d.push(T.aoMapUv),d.push(T.bumpMapUv),d.push(T.normalMapUv),d.push(T.displacementMapUv),d.push(T.emissiveMapUv),d.push(T.metalnessMapUv),d.push(T.roughnessMapUv),d.push(T.anisotropyMapUv),d.push(T.clearcoatMapUv),d.push(T.clearcoatNormalMapUv),d.push(T.clearcoatRoughnessMapUv),d.push(T.diffuseRoughnessMapUv),d.push(T.iridescenceMapUv),d.push(T.iridescenceThicknessMapUv),d.push(T.sheenColorMapUv),d.push(T.sheenRoughnessMapUv),d.push(T.specularMapUv),d.push(T.specularColorMapUv),d.push(T.specularIntensityMapUv),d.push(T.transmissionMapUv),d.push(T.thicknessMapUv),d.push(T.combine),d.push(T.fogExp2),d.push(T.sizeAttenuation),d.push(T.morphTargetsCount),d.push(T.numSunLights),d.push(T.numDirLights),d.push(T.numPointLights),d.push(T.numSpotLights),d.push(T.numSpotLightMaps),d.push(T.numHemiLights),d.push(T.numRectAreaLights),d.push(T.numSunLightShadows),d.push(T.numDirLightShadows),d.push(T.numPointLightShadows),d.push(T.numSpotLightShadows),d.push(T.numSpotLightShadowsWithMaps),d.push(T.numLightProbeGrids),d.push(T.shadowMapType),d.push(T.toneMapping),d.push(T.numClippingPlanes),d.push(T.numClipIntersection),d.push(T.depthPacking)}function m(d,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),d.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),d.push(a.mask)}function w(d){let T=u[d.type],k;if(T){let R=fi[T];k=id.clone(R.uniforms)}else k=d.uniforms;return k}function A(d,T){let k=h.get(T);return k!==void 0?++k.usedTimes:(k=new _v(i,T,d,s),c.push(k),h.set(T,k)),k}function M(d){if(--d.usedTimes===0){let T=c.indexOf(d);c[T]=c[c.length-1],c.pop(),h.delete(d.cacheKey),d.destroy()}}function E(d){o.remove(d)}function S(){o.dispose()}return{getParameters:y,getProgramCacheKey:b,getUniforms:w,acquireProgram:A,releaseProgram:M,releaseShaderCache:E,programs:c,dispose:S}}function Sv(){let i=new WeakMap;function e(a){return i.has(a)}function t(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:r}}function Mv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function Sd(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function Md(){let i=[],e=0,t=[],n=[],s=[];function r(){e=0,t.length=0,n.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,y,b,p,m){let w=i[e];return w===void 0?(w={id:u.id,object:u,geometry:f,material:y,materialVariant:a(u),groupOrder:b,renderOrder:u.renderOrder,z:p,group:m},i[e]=w):(w.id=u.id,w.object=u,w.geometry=f,w.material=y,w.materialVariant=a(u),w.groupOrder=b,w.renderOrder=u.renderOrder,w.z=p,w.group=m),e++,w}function l(u,f,y,b,p,m,w){w.reversedDepth===!0&&(p=-p);let A=o(u,f,y,b,p,m);y.transmission>0?n.push(A):y.transparent===!0?s.push(A):t.push(A)}function c(u,f,y,b,p,m){let w=o(u,f,y,b,p,m);y.transmission>0?n.unshift(w):y.transparent===!0?s.unshift(w):t.unshift(w)}function h(u,f){t.length>1&&t.sort(u||Mv),n.length>1&&n.sort(f||Sd),s.length>1&&s.sort(f||Sd)}function g(){for(let u=e,f=i.length;u<f;u++){let y=i[u];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:g,sort:h}}function Tv(){let i=new WeakMap;function e(n,s){let r=i.get(n),a;return r===void 0?(a=new Md,i.set(n,[a])):s>=r.length?(a=new Md,r.push(a)):a=r[s],a}function t(){i=new WeakMap}return{get:e,dispose:t}}function Av(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new Y,color:new et};break;case"SpotLight":t={position:new Y,direction:new Y,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new Y,color:new et,distance:0,decay:0};break;case"HemisphereLight":t={direction:new Y,skyColor:new et,groundColor:new et};break;case"RectAreaLight":t={color:new et,position:new Y,halfWidth:new Y,halfHeight:new Y};break}return i[e.id]=t,t}}}function Ev(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Cv=0;function Rv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Iv(i){let e=new Av,t=Ev(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new Y,r=new Vt,a=new Vt;function o(c){let h=0,g=0,u=0,f=0,y=0,b=0,p=0,m=0,w=0,A=0,M=0,E=0,S=0,d=0,T=0,k=0;c.sort(Rv);for(let U=0,G=c.length;U<G;U++){let D=c[U],V=D.color,J=D.intensity,ne=D.distance,W=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===Ji?W=D.shadow.map.texture:W=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=V.r*J,g+=V.g*J,u+=V.b*J;else if(D.isSunLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize.copy(P.mapSize).multiply(P.getFrameExtents()),n.sunShadow[y]=te,n.sunShadowMap[y]=W;let Me=P.getViewportCount();for(let Ce=0;Ce<Me;Ce++)n.sunShadowMatrix[b+Ce]=P.getMatrix(Ce),n.sunShadowCascade[b+Ce]=P._cascadeData[Ce];b+=Me,y++}n.sun[f]=ie,f++}else if(D.isDirectionalLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,n.directionalShadow[p]=te,n.directionalShadowMap[p]=W,n.directionalShadowMatrix[p]=D.shadow.matrix,E++}n.directional[p]=ie,p++}else if(D.isSpotLight){let ie=e.get(D);ie.position.setFromMatrixPosition(D.matrixWorld),ie.color.copy(V).multiplyScalar(J),ie.distance=ne,ie.coneCos=Math.cos(D.angle),ie.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),ie.decay=D.decay,n.spot[w]=ie;let P=D.shadow;if(D.map&&(n.spotLightMap[T]=D.map,T++,P.updateMatrices(D),D.castShadow&&k++),n.spotLightMatrix[w]=P.matrix,D.castShadow){let te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,n.spotShadow[w]=te,n.spotShadowMap[w]=W,d++}w++}else if(D.isRectAreaLight){let ie=e.get(D);ie.color.copy(V).multiplyScalar(J),ie.halfWidth.set(D.width*.5,0,0),ie.halfHeight.set(0,D.height*.5,0),n.rectArea[A]=ie,A++}else if(D.isPointLight){let ie=e.get(D);if(ie.color.copy(D.color).multiplyScalar(D.intensity),ie.distance=D.distance,ie.decay=D.decay,D.castShadow){let P=D.shadow,te=t.get(D);te.shadowIntensity=P.intensity,te.shadowBias=P.bias,te.shadowNormalBias=P.normalBias,te.shadowRadius=P.radius,te.shadowMapSize=P.mapSize,te.shadowCameraNear=P.camera.near,te.shadowCameraFar=P.camera.far,n.pointShadow[m]=te,n.pointShadowMap[m]=W,n.pointShadowMatrix[m]=D.shadow.matrix,S++}n.point[m]=ie,m++}else if(D.isHemisphereLight){let ie=e.get(D);ie.skyColor.copy(D.color).multiplyScalar(J),ie.groundColor.copy(D.groundColor).multiplyScalar(J),n.hemi[M]=ie,M++}}A>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Te.LTC_FLOAT_1,n.rectAreaLTC2=Te.LTC_FLOAT_2):(n.rectAreaLTC1=Te.LTC_HALF_1,n.rectAreaLTC2=Te.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=g,n.ambient[2]=u;let R=n.hash;(R.sunLength!==f||R.directionalLength!==p||R.pointLength!==m||R.spotLength!==w||R.rectAreaLength!==A||R.hemiLength!==M||R.numSunShadows!==y||R.numDirectionalShadows!==E||R.numPointShadows!==S||R.numSpotShadows!==d||R.numSpotMaps!==T)&&(n.sun.length=f,n.directional.length=p,n.spot.length=w,n.rectArea.length=A,n.point.length=m,n.hemi.length=M,n.sunShadow.length=y,n.sunShadowMap.length=y,n.sunShadowMatrix.length=b,n.sunShadowCascade.length=b,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=S,n.pointShadowMap.length=S,n.pointShadowMatrix.length=S,n.spotShadow.length=d,n.spotShadowMap.length=d,n.spotLightMatrix.length=d+T-k,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=k,R.sunLength=f,R.directionalLength=p,R.pointLength=m,R.spotLength=w,R.rectAreaLength=A,R.hemiLength=M,R.numSunShadows=y,R.numDirectionalShadows=E,R.numPointShadows=S,R.numSpotShadows=d,R.numSpotMaps=T,n.version=Cv++)}function l(c,h){let g=0,u=0,f=0,y=0,b=0,p=0,m=h.matrixWorldInverse;for(let w=0,A=c.length;w<A;w++){let M=c[w];if(M.isSunLight){let E=n.sun[g];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),g++}else if(M.isDirectionalLight){let E=n.directional[u];E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),u++}else if(M.isSpotLight){let E=n.spot[y];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),y++}else if(M.isRectAreaLight){let E=n.rectArea[b];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(M.width*.5,0,0),E.halfHeight.set(0,M.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),b++}else if(M.isPointLight){let E=n.point[f];E.position.setFromMatrixPosition(M.matrixWorld),E.position.applyMatrix4(m),f++}else if(M.isHemisphereLight){let E=n.hemi[p];E.direction.setFromMatrixPosition(M.matrixWorld),E.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:n}}function Td(i){let e=new Iv(i),t=[],n=[],s=[];function r(g){h.camera=g,t.length=0,n.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,u)=>g.priority-u.priority||g.id-u.id)}function c(g){e.setupView(t,g)}let h={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Pv(i){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Td(i),e.set(s,[o])):r>=a.length?(o=new Td(i),a.push(o)):o=a[r],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Nv=`uniform sampler2D shadow_pass;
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
}`,Dv=[new Y(1,0,0),new Y(-1,0,0),new Y(0,1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1)],kv=[new Y(0,-1,0),new Y(0,-1,0),new Y(0,0,1),new Y(0,0,-1),new Y(0,-1,0),new Y(0,-1,0)],Ad=new Vt,Zr=new Y,sh=new Y;function Uv(i,e,t){let n=new us,s=new $e,r=new $e,a=new Ut,o=new co,l=new ho,c={},h=t.maxTextureSize,g={[$i]:Sn,[Sn]:$i,[Fn]:Fn},u=new Un({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Lv,fragmentShader:Nv}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let y=new wn;y.setAttribute("position",new Ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new tn(y,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zr;let m=this.type;this.render=function(S,d,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Su&&(Ye("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zr);let k=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),G=i.state;G.setBlending(ds),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let D=m!==this.type;D&&d.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(J=>J.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,J=S.length;V<J;V++){let ne=S[V],W=ne.shadow;if(W===void 0){Ye("WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();s.multiply(ie),r.copy(W.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y));let P=i.state.buffers.depth.getReversed();if(W.camera._reversedDepth=P,W.map===null||D===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Xs){if(ne.isPointLight){Ye("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(s.x,s.y,{format:Ji,type:Jn,minFilter:bn,magFilter:bn,generateMipmaps:!1}),W.map.texture.name=ne.name+".shadowMap",W.map.depthTexture=new Ci(s.x,s.y,On),W.map.depthTexture.name=ne.name+".shadowMapDepth",W.map.depthTexture.format=ai,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt}else ne.isPointLight?(W.map=new Qr(s.x),W.map.depthTexture=new Ur(s.x,Kn)):(W.map=new _n(s.x,s.y),W.map.depthTexture=new Ci(s.x,s.y,Kn)),W.map.depthTexture.name=ne.name+".shadowMap",W.map.depthTexture.format=ai,this.type===zr?(W.map.depthTexture.compareFunction=P?Hc:Vc,W.map.depthTexture.minFilter=bn,W.map.depthTexture.magFilter=bn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Wt,W.map.depthTexture.magFilter=Wt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let te=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ne.isPointLight!==!0&&W.updateMatrices(ne,T);let Me=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Ce=0;Ce<te;Ce++){let Qe=W.getCamera(Ce);if(ne.isPointLight){let ee=W.camera,_e=W.matrix,Pe=ne.distance||ee.far;Pe!==ee.far&&(ee.far=Pe,ee.updateProjectionMatrix()),Zr.setFromMatrixPosition(ne.matrixWorld),ee.position.copy(Zr),sh.copy(ee.position),sh.add(Dv[Ce]),ee.up.copy(kv[Ce]),ee.lookAt(sh),ee.updateMatrixWorld(),_e.makeTranslation(-Zr.x,-Zr.y,-Zr.z),Ad.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(Ad,ee.coordinateSystem,ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)i.setRenderTarget(W.map,Ce),i.clear();else{Ce===0&&(i.setRenderTarget(W.map),i.clear());let ee=W.getViewport(Ce);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),G.viewport(a)}n=W.getFrustum(Ce),M(d,T,Qe,ne,Me,this.type)}W.isPointLightShadow!==!0&&this.type===Xs&&w(W,T),W.needsUpdate=!1}m=this.type,p.needsUpdate=!1,i.setRenderTarget(k,R,U)};function w(S,d){let T=e.update(b);u.defines.VSM_SAMPLES!==S.blurSamples&&(u.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:Ji,type:Jn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),u.uniforms.shadow_pass.value=S.map.depthTexture,u.uniforms.resolution.value.set(S.map.width,S.map.height),u.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(d,null,T,u,b,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value.set(S.map.width,S.map.height),f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(d,null,T,f,b,null)}function A(S,d,T,k){let R=null,U=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&d.clipShadows===!0&&Array.isArray(d.clippingPlanes)&&d.clippingPlanes.length!==0||d.displacementMap&&d.displacementScale!==0||d.alphaMap&&d.alphaTest>0||d.map&&d.alphaTest>0||d.alphaToCoverage===!0){let G=R.uuid,D=d.uuid,V=c[G];V===void 0&&(V={},c[G]=V);let J=V[D];J===void 0&&(J=R.clone(),V[D]=J,d.addEventListener("dispose",E)),R=J}if(R.visible=d.visible,R.wireframe=d.wireframe,k===Xs?R.side=d.shadowSide!==null?d.shadowSide:d.side:R.side=d.shadowSide!==null?d.shadowSide:g[d.side],R.alphaMap=d.alphaMap,R.alphaTest=d.alphaToCoverage===!0?.5:d.alphaTest,R.map=d.map,R.clipShadows=d.clipShadows,R.clippingPlanes=d.clippingPlanes,R.clipIntersection=d.clipIntersection,R.displacementMap=d.displacementMap,R.displacementScale=d.displacementScale,R.displacementBias=d.displacementBias,R.wireframeLinewidth=d.wireframeLinewidth,R.linewidth=d.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let G=i.properties.get(R);G.light=T}return R}function M(S,d,T,k,R,U){if(S.visible===!1)return;if(S.layers.test(R)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Xs)&&(!S.frustumCulled||S.intersectsFrustum(n))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let V=e.update(S),J=S.material;if(Array.isArray(J)){let ne=V.groups;for(let W=0,ie=ne.length;W<ie;W++){let P=ne[W],te=J[P.materialIndex];if(te&&te.visible){let Me=A(S,te,k,U);S.onBeforeShadow(i,S,d,T,V,Me,P),i.renderBufferDirect(T,null,V,Me,S,P),S.onAfterShadow(i,S,d,T,V,Me,P)}}}else if(J.visible){let ne=A(S,J,k,U);S.onBeforeShadow(i,S,d,T,V,ne,null),i.renderBufferDirect(T,null,V,ne,S,null),S.onAfterShadow(i,S,d,T,V,ne,null)}}let D=S.children;for(let V=0,J=D.length;V<J;V++)M(D[V],d,T,k,R,U)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let k=c[T],R=S.target.uuid;R in k&&(k[R].dispose(),delete k[R])}}}function Fv(i,e){function t(){let C=!1,Q=new Ut,oe=null,de=new Ut(0,0,0,0);return{setMask:function(ye){oe!==ye&&!C&&(i.colorMask(ye,ye,ye,ye),oe=ye)},setLocked:function(ye){C=ye},setClear:function(ye,ce,we,K,Ze){Ze===!0&&(ye*=K,ce*=K,we*=K),Q.set(ye,ce,we,K),de.equals(Q)===!1&&(i.clearColor(ye,ce,we,K),de.copy(Q))},reset:function(){C=!1,oe=null,de.set(-1,0,0,0)}}}function n(){let C=!1,Q=!1,oe=null,de=null,ye=null;return{setReversed:function(ce){if(Q!==ce){let we=e.get("EXT_clip_control");ce?we.clipControlEXT(we.LOWER_LEFT_EXT,we.ZERO_TO_ONE_EXT):we.clipControlEXT(we.LOWER_LEFT_EXT,we.NEGATIVE_ONE_TO_ONE_EXT),Q=ce;let K=ye;ye=null,this.setClear(K)}},getReversed:function(){return Q},setTest:function(ce){ce?xe(i.DEPTH_TEST):Xe(i.DEPTH_TEST)},setMask:function(ce){oe!==ce&&!C&&(i.depthMask(ce),oe=ce)},setFunc:function(ce){if(Q&&(ce=td[ce]),de!==ce){switch(ce){case Wa:i.depthFunc(i.NEVER);break;case qa:i.depthFunc(i.ALWAYS);break;case Xa:i.depthFunc(i.LESS);break;case zs:i.depthFunc(i.LEQUAL);break;case Ya:i.depthFunc(i.EQUAL);break;case $a:i.depthFunc(i.GEQUAL);break;case Ka:i.depthFunc(i.GREATER);break;case Ja:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}de=ce}},setLocked:function(ce){C=ce},setClear:function(ce){ye!==ce&&(ye=ce,Q&&(ce=1-ce),i.clearDepth(ce))},reset:function(){C=!1,oe=null,de=null,ye=null,Q=!1}}}function s(){let C=!1,Q=null,oe=null,de=null,ye=null,ce=null,we=null,K=null,Ze=null;return{setTest:function(De){C||(De?xe(i.STENCIL_TEST):Xe(i.STENCIL_TEST))},setMask:function(De){Q!==De&&!C&&(i.stencilMask(De),Q=De)},setFunc:function(De,pe,je){(oe!==De||de!==pe||ye!==je)&&(i.stencilFunc(De,pe,je),oe=De,de=pe,ye=je)},setOp:function(De,pe,je){(ce!==De||we!==pe||K!==je)&&(i.stencilOp(De,pe,je),ce=De,we=pe,K=je)},setLocked:function(De){C=De},setClear:function(De){Ze!==De&&(i.clearStencil(De),Ze=De)},reset:function(){C=!1,Q=null,oe=null,de=null,ye=null,ce=null,we=null,K=null,Ze=null}}}let r=new t,a=new n,o=new s,l={},c=new WeakMap,h={},g={},u={},f=new WeakMap,y=[],b=null,p=!1,m=null,w=null,A=null,M=null,E=null,S=null,d=null,T=new et(0,0,0),k=0,R=!1,U=null,G=null,D=null,V=null,J=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,P=i.getParameter(i.VERSION);P.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(P)[1]),W=ie>=1):P.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),W=ie>=2);let te=null,Me={},Ce=i.getParameter(i.SCISSOR_BOX),Qe=i.getParameter(i.VIEWPORT),ee=new Ut().fromArray(Ce),_e=new Ut().fromArray(Qe);function Pe(C,Q,oe,de){let ye=new Uint8Array(4),ce=i.createTexture();i.bindTexture(C,ce),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let we=0;we<oe;we++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(Q,0,i.RGBA,1,1,de,0,i.RGBA,i.UNSIGNED_BYTE,ye):i.texImage2D(Q+we,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ye);return ce}let Ue={};Ue[i.TEXTURE_2D]=Pe(i.TEXTURE_2D,i.TEXTURE_2D,1),Ue[i.TEXTURE_CUBE_MAP]=Pe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[i.TEXTURE_2D_ARRAY]=Pe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Ue[i.TEXTURE_3D]=Pe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),a.setFunc(zs),yt(!1),hn(_c),xe(i.CULL_FACE),_t(ds);function xe(C){h[C]!==!0&&(i.enable(C),h[C]=!0)}function Xe(C){h[C]!==!1&&(i.disable(C),h[C]=!1)}function Dt(C,Q){return C===i.FRAMEBUFFER?u[i.DRAW_FRAMEBUFFER]===Q&&u[i.READ_FRAMEBUFFER]===Q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,Q),u[i.DRAW_FRAMEBUFFER]=Q,u[i.READ_FRAMEBUFFER]=Q,!0):u[C]===Q?!1:(i.bindFramebuffer(C,Q),u[C]=Q,!0)}function Ee(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),u[C]||null}function Ke(C,Q){let oe=y,de=!1;if(C){oe=f.get(Q),oe===void 0&&(oe=[],f.set(Q,oe));let ye=C.textures;if(oe.length!==ye.length||oe[0]!==i.COLOR_ATTACHMENT0){for(let ce=0,we=ye.length;ce<we;ce++)oe[ce]=i.COLOR_ATTACHMENT0+ce;oe.length=ye.length,de=!0}}else oe[0]!==i.BACK&&(oe[0]=i.BACK,de=!0);de&&i.drawBuffers(oe)}function gt(C){return b!==C?(i.useProgram(C),b=C,!0):!1}let Oe={[fs]:i.FUNC_ADD,[Mu]:i.FUNC_SUBTRACT,[Tu]:i.FUNC_REVERSE_SUBTRACT};Oe[Au]=i.MIN,Oe[Eu]=i.MAX;let Rt={[Cu]:i.ZERO,[Ao]:i.ONE,[Ru]:i.SRC_COLOR,[Sc]:i.SRC_ALPHA,[ku]:i.SRC_ALPHA_SATURATE,[Nu]:i.DST_COLOR,[Pu]:i.DST_ALPHA,[Iu]:i.ONE_MINUS_SRC_COLOR,[Gr]:i.ONE_MINUS_SRC_ALPHA,[Du]:i.ONE_MINUS_DST_COLOR,[Lu]:i.ONE_MINUS_DST_ALPHA,[Uu]:i.CONSTANT_COLOR,[Fu]:i.ONE_MINUS_CONSTANT_COLOR,[Ou]:i.CONSTANT_ALPHA,[Bu]:i.ONE_MINUS_CONSTANT_ALPHA};function _t(C,Q,oe,de,ye,ce,we,K,Ze,De){if(C===ds){p===!0&&(Xe(i.BLEND),p=!1);return}if(p===!1&&(xe(i.BLEND),p=!0),C!==To){if(C!==m||De!==R){if((w!==fs||E!==fs)&&(i.blendEquation(i.FUNC_ADD),w=fs,E=fs),De)switch(C){case Ys:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFunc(i.ONE,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case wc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",C);break}else switch(C){case Ys:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case xc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case bc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case wc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",C);break}A=null,M=null,S=null,d=null,T.set(0,0,0),k=0,m=C,R=De}return}ye=ye||Q,ce=ce||oe,we=we||de,(Q!==w||ye!==E)&&(i.blendEquationSeparate(Oe[Q],Oe[ye]),w=Q,E=ye),(oe!==A||de!==M||ce!==S||we!==d)&&(i.blendFuncSeparate(Rt[oe],Rt[de],Rt[ce],Rt[we]),A=oe,M=de,S=ce,d=we),(K.equals(T)===!1||Ze!==k)&&(i.blendColor(K.r,K.g,K.b,Ze),T.copy(K),k=Ze),m=C,R=!1}function xt(C,Q){C.side===Fn?Xe(i.CULL_FACE):xe(i.CULL_FACE);let oe=C.side===Sn;Q&&(oe=!oe),yt(oe),C.blending===Ys&&C.transparent===!1?_t(ds):_t(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let de=C.stencilWrite;o.setTest(de),de&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ft(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):Xe(i.SAMPLE_ALPHA_TO_COVERAGE)}function yt(C){U!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),U=C)}function hn(C){C!==bu?(xe(i.CULL_FACE),C!==G&&(C===_c?i.cullFace(i.BACK):C===wu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Xe(i.CULL_FACE),G=C}function Yt(C){C!==D&&(W&&i.lineWidth(C),D=C)}function Ft(C,Q,oe){C?(xe(i.POLYGON_OFFSET_FILL),(V!==Q||J!==oe)&&(V=Q,J=oe,a.getReversed()&&(Q=-Q,oe=-oe),i.polygonOffset(Q,oe))):Xe(i.POLYGON_OFFSET_FILL)}function zt(C){C?xe(i.SCISSOR_TEST):Xe(i.SCISSOR_TEST)}function Kt(C){C===void 0&&(C=i.TEXTURE0+ne-1),te!==C&&(i.activeTexture(C),te=C)}function L(C,Q,oe){oe===void 0&&(te===null?oe=i.TEXTURE0+ne-1:oe=te);let de=Me[oe];de===void 0&&(de={type:void 0,texture:void 0},Me[oe]=de),(de.type!==C||de.texture!==Q)&&(te!==oe&&(i.activeTexture(oe),te=oe),i.bindTexture(C,Q||Ue[C]),de.type=C,de.texture=Q)}function an(){let C=Me[te];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function rt(){try{i.compressedTexImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function H(){try{i.compressedTexImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function q(){try{i.texSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function Re(){try{i.texSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function se(){try{i.compressedTexSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function ue(){try{i.compressedTexSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function x(){try{i.texStorage2D(...arguments)}catch(C){We("WebGLState:",C)}}function v(){try{i.texStorage3D(...arguments)}catch(C){We("WebGLState:",C)}}function N(){try{i.texImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function $(){try{i.texImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function O(C){return g[C]!==void 0?g[C]:i.getParameter(C)}function ae(C,Q){g[C]!==Q&&(i.pixelStorei(C,Q),g[C]=Q)}function re(C){ee.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),ee.copy(C))}function j(C){_e.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),_e.copy(C))}function Z(C,Q){let oe=c.get(Q);oe===void 0&&(oe=new WeakMap,c.set(Q,oe));let de=oe.get(C);de===void 0&&(de=i.getUniformBlockIndex(Q,C.name),i.uniformBlockBinding(Q,de,de),oe.set(C,de))}function he(C,Q,oe){let ye=c.get(Q).get(C);l[ye]!==oe&&(i.bindBufferBase(i.UNIFORM_BUFFER,ye,oe),l[ye]=oe)}function me(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},g={},te=null,Me={},u={},l={},f=new WeakMap,y=[],b=null,p=!1,m=null,w=null,A=null,M=null,E=null,S=null,d=null,T=new et(0,0,0),k=0,R=!1,U=null,G=null,D=null,V=null,J=null,ee.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:xe,disable:Xe,bindFramebuffer:Dt,getBoundFramebuffer:Ee,drawBuffers:Ke,useProgram:gt,setBlending:_t,setMaterial:xt,setFlipSided:yt,setCullFace:hn,setLineWidth:Yt,setPolygonOffset:Ft,setScissorTest:zt,activeTexture:Kt,bindTexture:L,unbindTexture:an,compressedTexImage2D:rt,compressedTexImage3D:H,texImage2D:N,texImage3D:$,pixelStorei:ae,getParameter:O,updateUBOMapping:Z,uniformBlockBinding:he,texStorage2D:x,texStorage3D:v,texSubImage2D:q,texSubImage3D:Re,compressedTexSubImage2D:se,compressedTexSubImage3D:ue,scissor:re,viewport:j,reset:me}}function Ov(i,e,t,n,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,h=new WeakMap,g=new Set,u,f=new WeakMap,y=new Set,b=new FinalizationRegistry(x=>y.delete(x)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(x,v){return p?new OffscreenCanvas(x,v):Er("canvas")}function w(x,v,N){let $=1,O=ue(x);if((O.width>N||O.height>N)&&($=N/Math.max(O.width,O.height)),$<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let ae=Math.floor($*O.width),re=Math.floor($*O.height);u===void 0&&(u=m(ae,re));let j=v?m(ae,re):u;return j.width=ae,j.height=re,j.getContext("2d").drawImage(x,0,0,ae,re),Ye("WebGLRenderer: Texture has been resized from ("+O.width+"x"+O.height+") to ("+ae+"x"+re+")."),j}else return"data"in x&&Ye("WebGLRenderer: Image in DataTexture is too big ("+O.width+"x"+O.height+")."),x;return x}function A(x){return x.type===On&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:x.generateMipmaps}function M(x){i.generateMipmap(x)}function E(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function S(x,v,N,$,O,ae=!1){if(x!==null){if(i[x]!==void 0)return i[x];Ye("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let re;$&&(re=e.get("EXT_texture_norm16"),re||Ye("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let j=v;if(v===i.RED&&(N===i.FLOAT&&(j=i.R32F),N===i.HALF_FLOAT&&(j=i.R16F),N===i.UNSIGNED_BYTE&&(j=i.R8),N===i.UNSIGNED_SHORT&&re&&(j=re.R16_EXT),N===i.SHORT&&re&&(j=re.R16_SNORM_EXT)),v===i.RED_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.R8UI),N===i.UNSIGNED_SHORT&&(j=i.R16UI),N===i.UNSIGNED_INT&&(j=i.R32UI),N===i.BYTE&&(j=i.R8I),N===i.SHORT&&(j=i.R16I),N===i.INT&&(j=i.R32I)),v===i.RG&&(N===i.FLOAT&&(j=i.RG32F),N===i.HALF_FLOAT&&(j=i.RG16F),N===i.UNSIGNED_BYTE&&(j=i.RG8),N===i.UNSIGNED_SHORT&&re&&(j=re.RG16_EXT),N===i.SHORT&&re&&(j=re.RG16_SNORM_EXT)),v===i.RG_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RG8UI),N===i.UNSIGNED_SHORT&&(j=i.RG16UI),N===i.UNSIGNED_INT&&(j=i.RG32UI),N===i.BYTE&&(j=i.RG8I),N===i.SHORT&&(j=i.RG16I),N===i.INT&&(j=i.RG32I)),v===i.RGB_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RGB8UI),N===i.UNSIGNED_SHORT&&(j=i.RGB16UI),N===i.UNSIGNED_INT&&(j=i.RGB32UI),N===i.BYTE&&(j=i.RGB8I),N===i.SHORT&&(j=i.RGB16I),N===i.INT&&(j=i.RGB32I)),v===i.RGBA_INTEGER&&(N===i.UNSIGNED_BYTE&&(j=i.RGBA8UI),N===i.UNSIGNED_SHORT&&(j=i.RGBA16UI),N===i.UNSIGNED_INT&&(j=i.RGBA32UI),N===i.BYTE&&(j=i.RGBA8I),N===i.SHORT&&(j=i.RGBA16I),N===i.INT&&(j=i.RGBA32I)),v===i.RGB&&(N===i.UNSIGNED_SHORT&&re&&(j=re.RGB16_EXT),N===i.SHORT&&re&&(j=re.RGB16_SNORM_EXT),N===i.UNSIGNED_INT_5_9_9_9_REV&&(j=i.RGB9_E5),N===i.UNSIGNED_INT_10F_11F_11F_REV&&(j=i.R11F_G11F_B10F)),v===i.RGBA){let Z=ae?Tr:ct.getTransfer(O);N===i.FLOAT&&(j=i.RGBA32F),N===i.HALF_FLOAT&&(j=i.RGBA16F),N===i.UNSIGNED_BYTE&&(j=Z===St?i.SRGB8_ALPHA8:i.RGBA8),N===i.UNSIGNED_SHORT&&re&&(j=re.RGBA16_EXT),N===i.SHORT&&re&&(j=re.RGBA16_SNORM_EXT),N===i.UNSIGNED_SHORT_4_4_4_4&&(j=i.RGBA4),N===i.UNSIGNED_SHORT_5_5_5_1&&(j=i.RGB5_A1)}return(j===i.R16F||j===i.R32F||j===i.RG16F||j===i.RG32F||j===i.RGBA16F||j===i.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function d(x,v){let N;return x?v===null||v===Kn||v===ps?N=i.DEPTH24_STENCIL8:v===On?N=i.DEPTH32F_STENCIL8:v===$s&&(N=i.DEPTH24_STENCIL8,Ye("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===Kn||v===ps?N=i.DEPTH_COMPONENT24:v===On?N=i.DEPTH_COMPONENT32F:v===$s&&(N=i.DEPTH_COMPONENT16),N}function T(x,v){return A(x)===!0||x.isFramebufferTexture&&x.minFilter!==Wt&&x.minFilter!==bn?Math.log2(Math.max(v.width,v.height))+1:x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?v.mipmaps.length:1}function k(x){let v=new WeakRef(x);n.get(x).__ref=v,y.add(v),b.register(x,v,v)}function R(x){let v=n.get(x).__ref;v!==void 0&&(y.delete(v),b.unregister(v))}function U(x){D(x.target)}function G(x){V(x.target)}function D(x){x.removeEventListener("dispose",U),R(x),ne(x),x.isVideoTexture&&h.delete(x),x.isHTMLTexture&&g.delete(x)}function V(x){x.removeEventListener("dispose",G),R(x),ie(x)}function J(){for(let x of y){let v=x.deref();v!==void 0&&(v.isRenderTarget===!0?V(v):D(v))}y.clear(),g.clear()}function ne(x){let v=n.get(x);if(v.__webglInit===void 0)return;let N=x.source,$=f.get(N);if($){let O=$[v.__cacheKey];O.usedTimes--,O.usedTimes===0&&W(x),Object.keys($).length===0&&f.delete(N)}n.remove(x)}function W(x){let v=n.get(x);i.deleteTexture(v.__webglTexture);let N=x.source,$=f.get(N);delete $[v.__cacheKey],a.memory.textures--}function ie(x){let v=n.get(x);v.__depthDisposeCallback&&v.__depthDisposeCallback();let N=x.depthTexture;if(N&&N.renderTarget===x&&D(N),x.isWebGLCubeRenderTarget)for(let O=0;O<6;O++){if(Array.isArray(v.__webglFramebuffer[O]))for(let ae=0;ae<v.__webglFramebuffer[O].length;ae++)i.deleteFramebuffer(v.__webglFramebuffer[O][ae]);else i.deleteFramebuffer(v.__webglFramebuffer[O]);v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer[O])}else{if(Array.isArray(v.__webglFramebuffer))for(let O=0;O<v.__webglFramebuffer.length;O++)i.deleteFramebuffer(v.__webglFramebuffer[O]);else i.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&i.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&i.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let O=0;O<v.__webglColorRenderbuffer.length;O++)v.__webglColorRenderbuffer[O]&&i.deleteRenderbuffer(v.__webglColorRenderbuffer[O]);v.__webglDepthRenderbuffer&&i.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let $=x.textures;for(let O=0,ae=$.length;O<ae;O++){let re=n.get($[O]);re.__webglTexture&&(i.deleteTexture(re.__webglTexture),a.memory.textures--),n.remove($[O])}n.remove(x)}let P=0;function te(){P=0}function Me(){return P}function Ce(x){P=x}function Qe(){let x=P;return x>=s.maxTextures&&Ye("WebGLTextures: Trying to use "+(x+1)+" texture units while this GPU supports only "+s.maxTextures),P+=1,x}function ee(x){let v=[];return v.push(x.wrapS),v.push(x.wrapT),v.push(x.wrapR||0),v.push(x.magFilter),v.push(x.minFilter),v.push(x.anisotropy),v.push(x.internalFormat),v.push(x.format),v.push(x.type),v.push(x.generateMipmaps),v.push(x.mipmapsAutoUpdate),v.push(x.premultiplyAlpha),v.push(x.flipY),v.push(x.unpackAlignment),v.push(x.colorSpace),v.join()}function _e(x,v){let N=n.get(x);if(x.isVideoTexture&&Re(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&N.__version!==x.version){let $=x.image;if($===null)Ye("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ye("WebGLRenderer: Texture marked for update but image is incomplete");else{_t(N,x,v);return}}else x.isExternalTexture&&(N.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,N.__webglTexture,i.TEXTURE0+v)}function Pe(x,v){let N=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&N.__version!==x.version){_t(N,x,v);return}else x.isExternalTexture&&(N.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,N.__webglTexture,i.TEXTURE0+v)}function Ue(x,v){let N=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&N.__version!==x.version){_t(N,x,v);return}t.bindTexture(i.TEXTURE_3D,N.__webglTexture,i.TEXTURE0+v)}function xe(x,v){let N=n.get(x);if(x.version>0&&N.__version!==x.version){xt(N,x,v);return}t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture,i.TEXTURE0+v)}let Xe={[Za]:i.REPEAT,[si]:i.CLAMP_TO_EDGE,[ja]:i.MIRRORED_REPEAT},Dt={[Wt]:i.NEAREST,[Eo]:i.NEAREST_MIPMAP_NEAREST,[Nc]:i.NEAREST_MIPMAP_LINEAR,[bn]:i.LINEAR,[Vu]:i.LINEAR_MIPMAP_NEAREST,[Ii]:i.LINEAR_MIPMAP_LINEAR},Ee={[Xu]:i.NEVER,[Wc]:i.ALWAYS,[Yu]:i.LESS,[Vc]:i.LEQUAL,[$u]:i.EQUAL,[Hc]:i.GEQUAL,[Ku]:i.GREATER,[Ju]:i.NOTEQUAL};function Ke(x,v){let N=v.magFilter,$=v.minFilter;if(v.type===On&&v.format!==ai&&v.format!==ui&&e.has("OES_texture_float_linear")===!1&&((N!==Wt||$!==Wt&&$!==Eo)&&ri("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),N=Wt,$=$!==Wt&&$!==bn&&v.mipmaps.length>0?Eo:Wt),i.texParameteri(x,i.TEXTURE_WRAP_S,Xe[v.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,Xe[v.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,Xe[v.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,Dt[N]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,Dt[$]),v.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Wt||v.minFilter!==Nc&&v.minFilter!==Ii||v.type===On&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||n.get(v).__currentAnisotropy){let O=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy}}}function gt(x,v){let N=!1;x.__webglInit===void 0&&(x.__webglInit=!0,v.addEventListener("dispose",U),k(v));let $=v.source,O=f.get($);O===void 0&&(O={},f.set($,O));let ae=ee(v);if(ae!==x.__cacheKey){O[ae]===void 0&&(O[ae]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,N=!0),O[ae].usedTimes++;let re=O[x.__cacheKey];re!==void 0&&(O[x.__cacheKey].usedTimes--,re.usedTimes===0&&W(v)),x.__cacheKey=ae,x.__webglTexture=O[ae].texture}return N}function Oe(x,v,N){return Math.floor(Math.floor(x/N)/v)}function Rt(x,v,N,$){let ae=x.updateRanges;if(ae.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,v.width,v.height,N,$,v.data);else{ae.sort((me,C)=>me.start-C.start);let re=0;for(let me=1;me<ae.length;me++){let C=ae[re],Q=ae[me],oe=C.start+C.count,de=Oe(Q.start,v.width,4),ye=Oe(C.start,v.width,4);Q.start<=oe+1&&de===ye&&Oe(Q.start+Q.count-1,v.width,4)===de?C.count=Math.max(C.count,Q.start+Q.count-C.start):(++re,ae[re]=Q)}ae.length=re+1;let j=t.getParameter(i.UNPACK_ROW_LENGTH),Z=t.getParameter(i.UNPACK_SKIP_PIXELS),he=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,v.width);for(let me=0,C=ae.length;me<C;me++){let Q=ae[me],oe=Math.floor(Q.start/4),de=Math.ceil(Q.count/4),ye=oe%v.width,ce=Math.floor(oe/v.width),we=de,K=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,ye),t.pixelStorei(i.UNPACK_SKIP_ROWS,ce),t.texSubImage2D(i.TEXTURE_2D,0,ye,ce,we,K,N,$,v.data)}x.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,j),t.pixelStorei(i.UNPACK_SKIP_PIXELS,Z),t.pixelStorei(i.UNPACK_SKIP_ROWS,he)}}function _t(x,v,N){let $=i.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&($=i.TEXTURE_2D_ARRAY),v.isData3DTexture&&($=i.TEXTURE_3D);let O=gt(x,v),ae=v.source;t.bindTexture($,x.__webglTexture,i.TEXTURE0+N);let re=n.get(ae);if(ae.version!==re.__version||O===!0){if(t.activeTexture(i.TEXTURE0+N),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let K=ct.getPrimaries(ct.workingColorSpace),Ze=v.colorSpace===jn?null:ct.getPrimaries(v.colorSpace),De=v.colorSpace===jn||K===Ze?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,De)}t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment);let Z=w(v.image,!1,s.maxTextureSize);Z=se(v,Z);let he=r.convert(v.format,v.colorSpace),me=r.convert(v.type),C=S(v.internalFormat,he,me,v.normalized,v.colorSpace,v.isVideoTexture);Ke($,v);let Q,oe=v.mipmaps,de=v.isVideoTexture!==!0,ye=re.__version===void 0||O===!0,ce=ae.dataReady,we=T(v,Z);if(v.isDepthTexture)C=d(v.format===ui,v.type),ye&&(de?t.texStorage2D(i.TEXTURE_2D,1,C,Z.width,Z.height):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,he,me,null));else if(v.isDataTexture)if(oe.length>0){de&&ye&&t.texStorage2D(i.TEXTURE_2D,we,C,oe[0].width,oe[0].height);for(let K=0,Ze=oe.length;K<Ze;K++)Q=oe[K],de?ce&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Q.width,Q.height,he,me,Q.data):t.texImage2D(i.TEXTURE_2D,K,C,Q.width,Q.height,0,he,me,Q.data);v.generateMipmaps=!1}else de?(ye&&t.texStorage2D(i.TEXTURE_2D,we,C,Z.width,Z.height),ce&&Rt(v,Z,he,me)):t.texImage2D(i.TEXTURE_2D,0,C,Z.width,Z.height,0,he,me,Z.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){de&&ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,C,oe[0].width,oe[0].height,Z.depth);for(let K=0,Ze=oe.length;K<Ze;K++)if(Q=oe[K],v.format!==Zn)if(he!==null)if(de){if(ce)if(v.layerUpdates.size>0){let De=Zc(Q.width,Q.height,v.format,v.type);for(let pe of v.layerUpdates){let je=Q.data.subarray(pe*De/Q.data.BYTES_PER_ELEMENT,(pe+1)*De/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,pe,Q.width,Q.height,1,he,je)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Q.width,Q.height,Z.depth,he,Q.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,C,Q.width,Q.height,Z.depth,0,Q.data,0,0);else Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else de?ce&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,Q.width,Q.height,Z.depth,he,me,Q.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,C,Q.width,Q.height,Z.depth,0,he,me,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{de&&ye&&t.texStorage2D(i.TEXTURE_2D,we,C,oe[0].width,oe[0].height);for(let K=0,Ze=oe.length;K<Ze;K++)Q=oe[K],v.format!==Zn?he!==null?de?ce&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,Q.width,Q.height,he,Q.data):t.compressedTexImage2D(i.TEXTURE_2D,K,C,Q.width,Q.height,0,Q.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):de?ce&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,Q.width,Q.height,he,me,Q.data):t.texImage2D(i.TEXTURE_2D,K,C,Q.width,Q.height,0,he,me,Q.data)}else if(v.isDataArrayTexture)if(de){if(ye&&t.texStorage3D(i.TEXTURE_2D_ARRAY,we,C,Z.width,Z.height,Z.depth),ce)if(v.layerUpdates.size>0){let K=Zc(Z.width,Z.height,v.format,v.type);for(let Ze of v.layerUpdates){let De=Z.data.subarray(Ze*K/Z.data.BYTES_PER_ELEMENT,(Ze+1)*K/Z.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ze,Z.width,Z.height,1,he,me,De)}v.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Z.width,Z.height,Z.depth,he,me,Z.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Z.width,Z.height,Z.depth,0,he,me,Z.data);else if(v.isData3DTexture)de?(ye&&t.texStorage3D(i.TEXTURE_3D,we,C,Z.width,Z.height,Z.depth),ce&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Z.width,Z.height,Z.depth,he,me,Z.data)):t.texImage3D(i.TEXTURE_3D,0,C,Z.width,Z.height,Z.depth,0,he,me,Z.data);else if(v.isFramebufferTexture){if(ye)if(de)t.texStorage2D(i.TEXTURE_2D,we,C,Z.width,Z.height);else{let K=Z.width,Ze=Z.height;for(let De=0;De<we;De++)t.texImage2D(i.TEXTURE_2D,De,C,K,Ze,0,he,me,null),K>>=1,Ze>>=1}}else if(v.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let K=i.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),Z.hasAttribute("drawable")||Z.setAttribute("drawable",""),Z.parentNode!==K){K.appendChild(Z),g.add(v),K.onpaint=je=>{let Ot=je.changedElements;for(let It of g)Ot.includes(It.image)&&(It.needsUpdate=!0)},K.requestPaint();return}let Ze;try{Ze=K.getElementImageDefaultSize(Z)}catch(je){if(je.name!=="InvalidStateError")throw je;K.requestPaint();return}let De=Math.ceil(Ze.width),pe=Math.ceil(Ze.height);if(De===0||pe===0)return;(ye||x.__width!==De||x.__height!==pe)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,De,pe,0,i.RGBA,i.UNSIGNED_BYTE,null),x.__width=De,x.__height=pe),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Z,{width:De,height:pe}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(oe.length>0){if(de&&ye){let K=ue(oe[0]);t.texStorage2D(i.TEXTURE_2D,we,C,K.width,K.height)}for(let K=0,Ze=oe.length;K<Ze;K++)Q=oe[K],de?ce&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,he,me,Q):t.texImage2D(i.TEXTURE_2D,K,C,he,me,Q);v.generateMipmaps=!1}else if(de){if(ye){let K=ue(Z);t.texStorage2D(i.TEXTURE_2D,we,C,K.width,K.height)}ce&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,he,me,Z)}else t.texImage2D(i.TEXTURE_2D,0,C,he,me,Z);A(v)&&v.mipmapsAutoUpdate===!0&&M($),re.__version=ae.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function xt(x,v,N){if(v.image.length!==6)return;let $=gt(x,v),O=v.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+N);let ae=n.get(O);if(O.version!==ae.__version||$===!0){t.activeTexture(i.TEXTURE0+N);let re=ct.getPrimaries(ct.workingColorSpace),j=v.colorSpace===jn?null:ct.getPrimaries(v.colorSpace),Z=v.colorSpace===jn||re===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Z);let he=v.isCompressedTexture||v.image[0].isCompressedTexture,me=v.image[0]&&v.image[0].isDataTexture,C=[];for(let pe=0;pe<6;pe++)!he&&!me?C[pe]=w(v.image[pe],!0,s.maxCubemapSize):C[pe]=me?v.image[pe].image:v.image[pe],C[pe]=se(v,C[pe]);let Q=C[0],oe=r.convert(v.format,v.colorSpace),de=r.convert(v.type),ye=S(v.internalFormat,oe,de,v.normalized,v.colorSpace),ce=v.isVideoTexture!==!0,we=ae.__version===void 0||$===!0,K=O.dataReady,Ze=T(v,Q);Ke(i.TEXTURE_CUBE_MAP,v);let De;if(v.isDepthTexture){if(ye=d(v.format===ui,v.type),we)if(ce)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,ye,Q.width,Q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ye,Q.width,Q.height,0,oe,de,null)}else if(he){ce&&we&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ye,Q.width,Q.height);for(let pe=0;pe<6;pe++){De=C[pe].mipmaps;for(let je=0;je<De.length;je++){let Ot=De[je];v.format!==Zn?oe!==null?ce?K&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,Ot.width,Ot.height,oe,Ot.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,ye,Ot.width,Ot.height,0,Ot.data):Ye("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,Ot.width,Ot.height,oe,de,Ot.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,ye,Ot.width,Ot.height,0,oe,de,Ot.data)}}}else{if(De=v.mipmaps,ce&&we){De.length>0&&Ze++;let pe=ue(C[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ze,ye,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(me){ce?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,C[pe].width,C[pe].height,oe,de,C[pe].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ye,C[pe].width,C[pe].height,0,oe,de,C[pe].data);for(let je=0;je<De.length;je++){let It=De[je].image[pe].image;ce?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,It.width,It.height,oe,de,It.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,ye,It.width,It.height,0,oe,de,It.data)}}else{ce?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,oe,de,C[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ye,oe,de,C[pe]);for(let je=0;je<De.length;je++){let Ot=De[je];ce?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,oe,de,Ot.image[pe]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,ye,oe,de,Ot.image[pe])}}}A(v)&&v.mipmapsAutoUpdate===!0&&M(i.TEXTURE_CUBE_MAP),ae.__version=O.version,v.onUpdate&&v.onUpdate(v)}x.__version=v.version}function yt(x,v,N,$,O,ae){let re=r.convert(N.format,N.colorSpace),j=r.convert(N.type),Z=S(N.internalFormat,re,j,N.normalized,N.colorSpace),he=n.get(v),me=n.get(N);if(me.__renderTarget=v,!he.__hasExternalTextures){let C=Math.max(1,v.width>>ae),Q=Math.max(1,v.height>>ae);O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?t.texImage3D(O,ae,Z,C,Q,v.depth,0,re,j,null):t.texImage2D(O,ae,Z,C,Q,0,re,j,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,$,O,me.__webglTexture,0,H(v)):(O===i.TEXTURE_2D||O>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&O<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,$,O,me.__webglTexture,ae),t.bindFramebuffer(i.FRAMEBUFFER,null)}function hn(x,v,N){if(i.bindRenderbuffer(i.RENDERBUFFER,x),v.depthBuffer){let $=v.depthTexture,O=$&&$.isDepthTexture?$.type:null,ae=d(v.stencilBuffer,O),re=v.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;q(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(v),ae,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(v),ae,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,ae,v.width,v.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,x)}else{let $=v.textures;for(let O=0;O<$.length;O++){let ae=$[O],re=r.convert(ae.format,ae.colorSpace),j=r.convert(ae.type),Z=S(ae.internalFormat,re,j,ae.normalized,ae.colorSpace);q(v)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,H(v),Z,v.width,v.height):N?i.renderbufferStorageMultisample(i.RENDERBUFFER,H(v),Z,v.width,v.height):i.renderbufferStorage(i.RENDERBUFFER,Z,v.width,v.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Yt(x,v,N){let $=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let O=n.get(v.depthTexture);O.__renderTarget=v;let ae=$?v.depthTexture.image[0]:v.depthTexture.image;(!O.__webglTexture||ae.width!==v.width||ae.height!==v.height)&&(ae.width=v.width,ae.height=v.height,v.depthTexture.needsUpdate=!0),$?xe(v.depthTexture,0):_e(v.depthTexture,0);let re=O.__webglTexture,j=H(v),Z=$?i.TEXTURE_CUBE_MAP_POSITIVE_X+N:i.TEXTURE_2D,he=v.depthTexture.format===ui?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(v.depthTexture.format===ai)q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Z,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Z,re,0);else if(v.depthTexture.format===ui)q(v)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,he,Z,re,0,j):i.framebufferTexture2D(i.FRAMEBUFFER,he,Z,re,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ft(x){let v=n.get(x),N=x.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==x.depthTexture){let $=x.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),$){let O=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,$.removeEventListener("dispose",O)};$.addEventListener("dispose",O),v.__depthDisposeCallback=O}v.__boundDepthTexture=$}if(x.depthTexture&&!v.__autoAllocateDepthBuffer)if(N)for(let $=0;$<6;$++)Yt(v.__webglFramebuffer[$],x,$);else x.texture.mipmaps.length>0?Yt(v.__webglFramebuffer[0],x,0):Yt(v.__webglFramebuffer,x,0);else if(N){v.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[$]),v.__webglDepthbuffer[$]===void 0)v.__webglDepthbuffer[$]=i.createRenderbuffer(),hn(v.__webglDepthbuffer[$],x,!1);else{let O=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer[$];i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,ae)}}else if(x.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=i.createRenderbuffer(),hn(v.__webglDepthbuffer,x,!1);else{let O=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ae=v.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ae),i.framebufferRenderbuffer(i.FRAMEBUFFER,O,i.RENDERBUFFER,ae)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(x,v,N){let $=n.get(x);v!==void 0&&yt($.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),N!==void 0&&Ft(x)}function Kt(x){let v=x.texture,N=n.get(x),$=n.get(v);x.addEventListener("dispose",G),k(x);let O=x.textures,ae=x.isWebGLCubeRenderTarget===!0,re=O.length>1;if(re||($.__webglTexture===void 0&&($.__webglTexture=i.createTexture()),$.__version=v.version,a.memory.textures++),ae){N.__webglFramebuffer=[];for(let j=0;j<6;j++)if(v.mipmaps.length>0){N.__webglFramebuffer[j]=[];for(let Z=0;Z<v.mipmaps.length;Z++)N.__webglFramebuffer[j][Z]=i.createFramebuffer()}else N.__webglFramebuffer[j]=i.createFramebuffer()}else{if(v.mipmaps.length>0){N.__webglFramebuffer=[];for(let j=0;j<v.mipmaps.length;j++)N.__webglFramebuffer[j]=i.createFramebuffer()}else N.__webglFramebuffer=i.createFramebuffer();if(re)for(let j=0,Z=O.length;j<Z;j++){let he=n.get(O[j]);he.__webglTexture===void 0&&(he.__webglTexture=i.createTexture(),a.memory.textures++)}if(x.samples>0&&q(x)===!1){N.__webglMultisampledFramebuffer=i.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let j=0;j<O.length;j++){let Z=O[j];N.__webglColorRenderbuffer[j]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,N.__webglColorRenderbuffer[j]);let he=r.convert(Z.format,Z.colorSpace),me=r.convert(Z.type),C=S(Z.internalFormat,he,me,Z.normalized,Z.colorSpace,x.isXRRenderTarget===!0),Q=H(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,Q,C,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+j,i.RENDERBUFFER,N.__webglColorRenderbuffer[j])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(N.__webglDepthRenderbuffer=i.createRenderbuffer(),hn(N.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ae){t.bindTexture(i.TEXTURE_CUBE_MAP,$.__webglTexture),Ke(i.TEXTURE_CUBE_MAP,v);for(let j=0;j<6;j++)if(v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)yt(N.__webglFramebuffer[j][Z],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,Z);else yt(N.__webglFramebuffer[j],x,v,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+j,0);A(v)?M(i.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(re){for(let j=0,Z=O.length;j<Z;j++){let he=O[j],me=n.get(he),C=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(C=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(C,me.__webglTexture),Ke(C,he),yt(N.__webglFramebuffer,x,he,i.COLOR_ATTACHMENT0+j,C,0),A(he)&&M(C)}t.unbindTexture()}else{let j=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(j=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(j,$.__webglTexture),Ke(j,v),v.mipmaps.length>0)for(let Z=0;Z<v.mipmaps.length;Z++)yt(N.__webglFramebuffer[Z],x,v,i.COLOR_ATTACHMENT0,j,Z);else yt(N.__webglFramebuffer,x,v,i.COLOR_ATTACHMENT0,j,0);A(v)?M(j):v.mipmaps.length>0&&i.texParameteri(j,i.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}x.depthBuffer&&Ft(x)}function L(x){let v=x.textures;for(let N=0,$=v.length;N<$;N++){let O=v[N];if(A(O)&&O.mipmapsAutoUpdate===!0){let ae=E(x),re=n.get(O).__webglTexture;t.bindTexture(ae,re),M(ae),t.unbindTexture()}}}let an=[];function rt(x){if(x.samples>0){if(q(x)===!1){let v=x.textures,N=x.width,$=x.height,O=i.COLOR_BUFFER_BIT,ae=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,re=n.get(x),j=v.length>1;if(j)for(let he=0;he<v.length;he++)t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,re.__webglMultisampledFramebuffer),x.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglFramebuffer);for(let he=0;he<v.length;he++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(O|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(O|=i.STENCIL_BUFFER_BIT)),j){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,re.__webglColorRenderbuffer[he]);let me=n.get(v[he]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,me,0)}i.blitFramebuffer(0,0,N,$,0,0,N,$,O,i.NEAREST),l===!0&&(an.length=0,an.push(i.COLOR_ATTACHMENT0+he),x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&an.push(ae),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,an))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),j)for(let he=0;he<v.length;he++){t.bindFramebuffer(i.FRAMEBUFFER,re.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.RENDERBUFFER,re.__webglColorRenderbuffer[he]);let me=n.get(v[he]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,re.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+he,i.TEXTURE_2D,me,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,re.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&l){let v=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[v])}}}function H(x){return Math.min(s.maxSamples,x.samples)}function q(x){let v=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Re(x){let v=a.render.frame;h.get(x)!==v&&(h.set(x,v),x.update())}function se(x,v){let N=x.colorSpace,$=x.format,O=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||N!==ls&&N!==jn&&(ct.getTransfer(N)===St?($!==Zn||O!==Pn)&&Ye("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",N)),v}function ue(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=Qe,this.resetTextureUnits=te,this.getTextureUnits=Me,this.setTextureUnits=Ce,this.setTexture2D=_e,this.setTexture2DArray=Pe,this.setTexture3D=Ue,this.setTextureCube=xe,this.rebindTextures=zt,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=L,this.updateMultisampleRenderTarget=rt,this.setupDepthRenderbuffer=Ft,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=q,this.dispose=J}function Bv(i,e){function t(n,s=jn){let r,a=ct.getTransfer(s);if(n===Pn)return i.UNSIGNED_BYTE;if(n===Ro)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Io)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Uc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Fc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Dc)return i.BYTE;if(n===kc)return i.SHORT;if(n===$s)return i.UNSIGNED_SHORT;if(n===Co)return i.INT;if(n===Kn)return i.UNSIGNED_INT;if(n===On)return i.FLOAT;if(n===Jn)return i.HALF_FLOAT;if(n===Oc)return i.ALPHA;if(n===Bc)return i.RGB;if(n===Zn)return i.RGBA;if(n===ai)return i.DEPTH_COMPONENT;if(n===ui)return i.DEPTH_STENCIL;if(n===zc)return i.RED;if(n===Po)return i.RED_INTEGER;if(n===Ji)return i.RG;if(n===Lo)return i.RG_INTEGER;if(n===No)return i.RGBA_INTEGER;if(n===Wr||n===qr||n===Xr||n===Yr)if(a===St)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===qr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Xr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Yr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Do||n===ko||n===Uo||n===Fo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Do)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===ko)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Fo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Oo||n===Bo||n===zo||n===Go||n===Vo||n===$r||n===Ho)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Oo||n===Bo)return a===St?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Go)return r.COMPRESSED_R11_EAC;if(n===Vo)return r.COMPRESSED_SIGNED_R11_EAC;if(n===$r)return r.COMPRESSED_RG11_EAC;if(n===Ho)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Wo||n===qo||n===Xo||n===Yo||n===$o||n===Ko||n===Jo||n===Zo||n===jo||n===Qo||n===el||n===tl||n===nl||n===il)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Wo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Xo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Yo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$o)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ko)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Zo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===jo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Qo)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===el)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===tl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===nl)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===il)return a===St?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===sl||n===rl||n===al)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(n===sl)return a===St?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===rl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===al)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ol||n===ll||n===Kr||n===cl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(n===ol)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ll)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Kr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===cl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ps?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var zv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gv=`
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

}`,dh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Fr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Un({vertexShader:zv,fragmentShader:Gv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tn(new ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fh=class extends oi{constructor(e,t){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,g=null,u=null,f=null,y=null,b=typeof XRWebGLBinding<"u",p=new dh,m={},w=t.getContextAttributes(),A=null,M=null,E=[],S=[],d=new $e,T=null,k=null,R=new yn;R.viewport=new Ut;let U=new yn;U.viewport=new Ut;let G=[R,U],D=new So,V=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let _e=E[ee];return _e===void 0&&(_e=new Hs,E[ee]=_e),_e.getTargetRaySpace()},this.getControllerGrip=function(ee){let _e=E[ee];return _e===void 0&&(_e=new Hs,E[ee]=_e),_e.getGripSpace()},this.getHand=function(ee){let _e=E[ee];return _e===void 0&&(_e=new Hs,E[ee]=_e),_e.getHandSpace()};function ne(ee){let _e=S.indexOf(ee.inputSource);if(_e===-1)return;let Pe=E[_e];Pe!==void 0&&(Pe.update(ee.inputSource,ee.frame,c||a),Pe.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<E.length;ee++){let _e=S[ee];_e!==null&&(S[ee]=null,E[ee].disconnect(_e))}V=null,J=null,p.reset();for(let ee in m)delete m[ee];if(e.setRenderTarget(A),f=null,u=null,g=null,s=null,M=null,Qe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(d.width,d.height,!1),k!==null){let ee=k.camera;ee.fov=k.fov,ee.zoom=k.zoom,ee.updateProjectionMatrix(),k=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&Ye("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,n.isPresenting===!0&&Ye("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return g===null&&b&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(A=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(d),b&&"createProjectionLayer"in XRWebGLBinding.prototype){let Pe=null,Ue=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Pe=w.stencil?ui:ai,Ue=w.stencil?ps:Kn);let Xe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:r};g=this.getBinding(),u=g.createProjectionLayer(Xe),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),M=new _n(u.textureWidth,u.textureHeight,{format:Zn,type:Pn,depthTexture:new Ci(u.textureWidth,u.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Pe),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Pe={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,Pe),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new _n(f.framebufferWidth,f.framebufferHeight,{format:Zn,type:Pn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Qe.setContext(s),Qe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(ee){for(let _e=0;_e<ee.removed.length;_e++){let Pe=ee.removed[_e],Ue=S.indexOf(Pe);Ue>=0&&(S[Ue]=null,E[Ue].disconnect(Pe))}for(let _e=0;_e<ee.added.length;_e++){let Pe=ee.added[_e],Ue=S.indexOf(Pe);if(Ue===-1){for(let Xe=0;Xe<E.length;Xe++)if(Xe>=S.length){S.push(Pe),Ue=Xe;break}else if(S[Xe]===null){S[Xe]=Pe,Ue=Xe;break}if(Ue===-1)break}let xe=E[Ue];xe&&xe.connect(Pe)}}function P(ee,_e){_e===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(_e.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let _e=ee.near,Pe=ee.far;p.texture!==null&&(p.depthNear>0&&(_e=p.depthNear),p.depthFar>0&&(Pe=p.depthFar)),D.near=U.near=R.near=_e,D.far=U.far=R.far=Pe,(V!==D.near||J!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),V=D.near,J=D.far),D.layers.mask=ee.layers.mask|6,R.layers.mask=D.layers.mask&-5,U.layers.mask=D.layers.mask&-3;let Ue=ee.parent,xe=D.cameras;P(D,Ue);for(let Xe=0;Xe<xe.length;Xe++)P(xe[Xe],Ue);D.projectionMatrix.copy(R.projectionMatrix),D.projectionMatrixInverse.copy(R.projectionMatrixInverse),k===null&&ee.isPerspectiveCamera&&(k={camera:ee,fov:ee.fov,zoom:ee.zoom}),te(ee,D,Ue)};function te(ee,_e,Pe){Pe===null?ee.matrix.copy(_e.matrixWorld):(ee.matrix.copy(Pe.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(_e.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(_e.projectionMatrix),ee.projectionMatrixInverse.copy(_e.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=eo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(ee){l=ee,u!==null&&(u.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(D)},this.getCameraTexture=function(ee){return m[ee]};let Me=null;function Ce(ee,_e){if(h=_e.getViewerPose(c||a),y=_e,h!==null){let Pe=h.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let Ue=!1;Pe.length!==D.cameras.length&&(D.cameras.length=0,Ue=!0);for(let Ee=0;Ee<Pe.length;Ee++){let Ke=Pe[Ee],gt=null;if(f!==null)gt=f.getViewport(Ke);else{let Rt=g.getViewSubImage(u,Ke);gt=Rt.viewport,Ee===0&&(e.setRenderTargetTextures(M,Rt.colorTexture,Rt.depthStencilTexture),e.setRenderTarget(M))}let Oe=G[Ee];Oe===void 0&&(Oe=new yn,Oe.layers.enable(Ee),Oe.viewport=new Ut,G[Ee]=Oe),Oe.matrix.fromArray(Ke.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ke.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(gt.x,gt.y,gt.width,gt.height),Ee===0&&(D.matrix.copy(Oe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ue===!0&&D.cameras.push(Oe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&b){g=n.getBinding();let Ee=g.getDepthInformation(Pe[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(xe&&xe.includes("camera-access")&&b){e.state.unbindTexture(),g=n.getBinding();for(let Ee=0;Ee<Pe.length;Ee++){let Ke=Pe[Ee].camera;if(Ke){let gt=m[Ke];gt||(gt=new Fr,m[Ke]=gt);let Oe=g.getCameraImage(Ke);gt.sourceTexture=Oe}}}}for(let Pe=0;Pe<E.length;Pe++){let Ue=S[Pe],xe=E[Pe];Ue!==null&&xe!==void 0&&xe.update(Ue,_e,c||a)}Me&&Me(ee,_e),_e.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:_e}),y=null}let Qe=new Ed;Qe.setAnimationLoop(Ce),this.setAnimationLoop=function(ee){Me=ee},this.dispose=function(){}}},Vv=new Vt,Fd=new Je;Fd.set(-1,0,0,0,1,0,0,0,1);function Hv(i,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function n(p,m){m.color.getRGB(p.fogColor.value,$c(i)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,w,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),g(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&f(p,m,M)):m.isMeshMatcapMaterial?(r(p,m),y(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),b(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,w,A):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Sn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Sn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let w=e.get(m),A=w.envMap,M=w.envMapRotation;A&&(p.envMap.value=A,p.envMapRotation.value.setFromMatrix4(Vv.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Fd),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,w,A){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*w,p.scale.value=A*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function g(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,w){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,t(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Sn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,m){m.matcap&&(p.matcap.value=m.matcap)}function b(p,m){let w=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Wv(i,e,t,n){let s={},r={};function a(w,A){let M=A.program;n.uniformBlockBinding(w,M,s[w.id])}function o(w,A){let M=s[w.id];M===void 0&&(y(w),M=l(w),s[w.id]=M,w.addEventListener("dispose",p));let E=A.program;n.updateUBOMapping(w,E);let S=e.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let A=i.createBuffer(),M=w.__size,E=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,A),i.bufferData(i.UNIFORM_BUFFER,M,E),i.bindBuffer(i.UNIFORM_BUFFER,null),A}function c(w){let A=s[w.id],M=w.uniforms,E=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,A);for(let S=0,d=M.length;S<d;S++){let T=M[S];if(Array.isArray(T))for(let k=0,R=T.length;k<R;k++)h(T[k],S,k,E);else h(T,S,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(w,A,M,E){if(u(w,A,M,E)===!0){let S=w.__offset,d=w.value;if(Array.isArray(d)){let T=0;for(let k=0;k<d.length;k++){let R=d[k],U=b(R,!0);g(R,w.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(d,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,S,w.__data)}}function g(w,A,M){typeof w=="number"||typeof w=="boolean"?A[M]=w:w.isMatrix3?(A[M]=w.elements[0],A[M+1]=w.elements[1],A[M+2]=w.elements[2],A[M+3]=0,A[M+4]=w.elements[3],A[M+5]=w.elements[4],A[M+6]=w.elements[5],A[M+7]=0,A[M+8]=w.elements[6],A[M+9]=w.elements[7],A[M+10]=w.elements[8],A[M+11]=0):ArrayBuffer.isView(w)?A.set(w.subarray(0,A.length-M),M):w.toArray(A,M)}function u(w,A,M,E){let S=w.value,d=A+"_"+M;if(Array.isArray(S)){E[d]===void 0&&(E[d]=[]);let T=E[d],k=!1;for(let R=0;R<S.length;R++)f(S[R],T,R)===!0&&(k=!0);return k}return f(S,E,d)}function f(w,A,M){if(A[M]===void 0)return typeof w=="number"||typeof w=="boolean"?A[M]=w:ArrayBuffer.isView(w)?A[M]=w.slice():A[M]=w.clone(),!0;{let E=A[M];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return A[M]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function y(w){let A=w.uniforms,M=0,E=16;for(let d=0,T=A.length;d<T;d++){let k=Array.isArray(A[d])?A[d]:[A[d]];for(let R=0,U=k.length;R<U;R++){let G=k[R],D=Array.isArray(G.value)?G.value:[G.value],V=Array.isArray(A[d])||Array.isArray(G.value),J=M;for(let W=0,ie=D.length;W<ie;W++){let P=D[W],te=b(P,V),Me=M%E,Ce=Me%te.boundary,Qe=Me+Ce;M+=Ce,Qe!==0&&E-Qe<te.storage&&(M+=E-Qe),W===0&&(J=M),M+=te.storage}let ne=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new ne((M-J)/Float32Array.BYTES_PER_ELEMENT),G.__offset=J}}let S=M%E;return S>0&&(M+=E-S),w.__size=M,w.__cache={},this}function b(w,A){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=16,M.storage=48):w.isMatrix4?(M.boundary=16,M.storage=64):w.isTexture?Ye("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(M.boundary=16,M.storage=w.byteLength):Ye("WebGLRenderer: Unsupported uniform value type.",w),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function p(w){let A=w.target;A.removeEventListener("dispose",p),i.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let w in s)i.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:m}}var qv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),di=null;function Xv(){return di===null&&(di=new ro(qv,16,16,Ji,Jn),di.name="DFG_LUT",di.minFilter=bn,di.magFilter=bn,di.wrapS=si,di.wrapT=si,di.generateMipmaps=!1,di.needsUpdate=!0),di}var gl=class{constructor(e={}){let{canvas:t=ju(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Pn}=e;this.isWebGLRenderer=!0;let y;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=n.getContextAttributes().alpha}else y=a;let b=f,p=new Set([No,Lo,Po]),m=new Set([Pn,Kn,$s,ps,Ro,Io]),w=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,d=[],T=[],k=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,G=null,D=null,V=null,J=null;this._outputColorSpace=Rn;let ne=0,W=0,ie=null,P=-1,te=null,Me=new Ut,Ce=new Ut,Qe=null,ee=new et(0),_e=0,Pe=t.width,Ue=t.height,xe=1,Xe=null,Dt=null,Ee=new Ut(0,0,Pe,Ue),Ke=new Ut(0,0,Pe,Ue),gt=!1,Oe=new us,Rt=new ao,_t=!1,xt=!1,yt=new Vt,hn=new Y,Yt=new Ut,Ft={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function Kt(){return ie===null?xe:1}let L=n;function an(_,I){return t.getContext(_,I)}let rt,H,q,Re,se,ue,x,v,N,$,O,ae,re,j,Z,he,me,C,Q,oe,de,ye,ce;try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Ze,!1),t.addEventListener("webglcontextrestored",De,!1),t.addEventListener("webglcontextcreationerror",pe,!1),L===null){let I="webgl2";if(L=an(I,_),L===null)throw an(I)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}we()}catch(_){throw t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),We("WebGLRenderer: "+_.message),_}function we(){rt=new i0(L),rt.init(),de=new Bv(L,rt),H=new Xy(L,rt,e,de),q=new Fv(L,rt),H.reversedDepthBuffer&&u&&q.buffers.depth.setReversed(!0),D=L.createFramebuffer(),V=L.createFramebuffer(),J=L.createFramebuffer(),Re=new a0(L),se=new Sv,ue=new Ov(L,rt,q,se,H,de,Re),x=new n0(R),v=new rm(L),ye=new Wy(L,v),N=new s0(L,v,Re,ye),$=new l0(L,N,v,ye,Re),C=new o0(L,H,ue),Z=new Yy(se),O=new wv(R,x,rt,H,ye,Z),ae=new Hv(R,se),re=new Tv,j=new Pv(rt),me=new Hy(R,x,q,$,y,l),he=new Uv(R,$,H),ce=new Wv(L,Re,H,q),Q=new qy(L,rt,Re),oe=new r0(L,rt,Re),Re.programs=O.programs,R.capabilities=H,R.extensions=rt,R.properties=se,R.renderLists=re,R.shadowMap=he,R.state=q,R.info=Re}b!==Pn&&(k=new h0(b,t.width,t.height,o,s,r));let K=new fh(R,L);this.xr=K,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let _=rt.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=rt.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(_){_===void 0||_===xe||(xe=_,this.setSize(Pe,Ue,!1))},this.getSize=function(_){return _.set(Pe,Ue)},this.setSize=function(_,I,X=!0){if(K.isPresenting){Ye("WebGLRenderer: Can't change size while VR device is presenting.");return}Pe=_,Ue=I,t.width=Math.floor(_*xe),t.height=Math.floor(I*xe),X===!0&&(t.style.width=_+"px",t.style.height=I+"px"),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.getDrawingBufferSize=function(_){return _.set(Pe*xe,Ue*xe).floor()},this.setDrawingBufferSize=function(_,I,X){Pe=_,Ue=I,xe=X,t.width=Math.floor(_*X),t.height=Math.floor(I*X),k!==null&&k.setSize(t.width,t.height),this.setViewport(0,0,_,I)},this.setEffects=function(_){if(b===Pn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(_){for(let I=0;I<_.length;I++)if(_[I].isOutputPass===!0){Ye("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}k.setEffects(_||[])},this.getCurrentViewport=function(_){return _.copy(Me)},this.getViewport=function(_){return _.copy(Ee)},this.setViewport=function(_,I,X,F){_.isVector4?Ee.set(_.x,_.y,_.z,_.w):Ee.set(_,I,X,F),q.viewport(Me.copy(Ee).multiplyScalar(Kt()).round())},this.getScissor=function(_){return _.copy(Ke)},this.setScissor=function(_,I,X,F){_.isVector4?Ke.set(_.x,_.y,_.z,_.w):Ke.set(_,I,X,F),q.scissor(Ce.copy(Ke).multiplyScalar(Kt()).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(_){q.setScissorTest(gt=_)},this.setOpaqueSort=function(_){Xe=_},this.setTransparentSort=function(_){Dt=_},this.getClearColor=function(_){return _.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(_=!0,I=!0,X=!0){let F=0;if(_){let z=!1;if(ie!==null){let ve=ie.texture.format;z=p.has(ve)}if(z){let ve=ie.texture.type,Le=m.has(ve),fe=me.getClearColor(),ge=me.getClearAlpha(),Fe=fe.r,ze=fe.g,ot=fe.b;Le?(w[0]=Fe,w[1]=ze,w[2]=ot,w[3]=ge,L.clearBufferuiv(L.COLOR,0,w)):(A[0]=Fe,A[1]=ze,A[2]=ot,A[3]=ge,L.clearBufferiv(L.COLOR,0,A))}else F|=L.COLOR_BUFFER_BIT}I&&(F|=L.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(F|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F!==0&&L.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(_){_.setRenderer(this),G=_},this.dispose=function(){t.removeEventListener("webglcontextlost",Ze,!1),t.removeEventListener("webglcontextrestored",De,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),k!==null&&k.dispose(),me.dispose(),re.dispose(),j.dispose(),ue.dispose(),se.dispose(),x.dispose(),$.dispose(),N.dispose(),ye.dispose(),ce.dispose(),O.dispose(),K.dispose(),K.removeEventListener("sessionstart",hr),K.removeEventListener("sessionend",ur),on.stop()};function Ze(_){_.preventDefault(),Xc("WebGLRenderer: Context Lost."),U=!0}function De(){Xc("WebGLRenderer: Context Restored."),U=!1;let _=Re.autoReset,I=he.enabled,X=he.autoUpdate,F=he.needsUpdate,z=he.type;we(),Re.autoReset=_,he.enabled=I,he.autoUpdate=X,he.needsUpdate=F,he.type=z}function pe(_){We("WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function je(_){let I=_.target;I.removeEventListener("dispose",je),Ot(I)}function Ot(_){It(_),se.remove(_)}function It(_){let I=se.get(_).programs;I!==void 0&&(I.forEach(function(X){O.releaseProgram(X)}),(_.isShaderMaterial||_.isNodeMaterial)&&O.releaseShaderCache(_))}this.renderBufferDirect=function(_,I,X,F,z,ve){I===null&&(I=Ft);let Le=z.isMesh&&z.matrixWorld.determinantAffine()<0,fe=ki(_,I,X,F,z);q.setMaterial(F,Le);let ge=X.index,Fe=1;if(F.wireframe===!0){if(ge=N.getWireframeAttribute(X),ge===void 0)return;Fe=2}let ze=X.drawRange,ot=X.attributes.position,ke=ze.start*Fe,tt=(ze.start+ze.count)*Fe;ve!==null&&(ke=Math.max(ke,ve.start*Fe),tt=Math.min(tt,(ve.start+ve.count)*Fe)),ge!==null?(ke=Math.max(ke,0),tt=Math.min(tt,ge.count)):ot!=null&&(ke=Math.max(ke,0),tt=Math.min(tt,ot.count));let pt=tt-ke;if(pt<0||pt===1/0)return;ye.setup(z,F,fe,X,ge);let ut,wt=Q;if(ge!==null&&(ut=v.get(ge),wt=oe,wt.setIndex(ut)),z.isMesh)F.wireframe===!0?(q.setLineWidth(F.wireframeLinewidth*Kt()),wt.setMode(L.LINES)):wt.setMode(L.TRIANGLES);else if(z.isLine){let Zt=F.linewidth;Zt===void 0&&(Zt=1),q.setLineWidth(Zt*Kt()),z.isLineSegments?wt.setMode(L.LINES):z.isLineLoop?wt.setMode(L.LINE_LOOP):wt.setMode(L.LINE_STRIP)}else z.isPoints?wt.setMode(L.POINTS):z.isSprite&&wt.setMode(L.TRIANGLES);if(z.isBatchedMesh)if(rt.get("WEBGL_multi_draw"))wt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let Zt=z._multiDrawStarts,Ne=z._multiDrawCounts,ln=z._multiDrawCount,vt=ge?v.get(ge).bytesPerElement:1,B=se.get(F).currentProgram.getUniforms();for(let le=0;le<ln;le++)B.setValue(L,"_gl_DrawID",le),wt.render(Zt[le]/vt,Ne[le])}else if(z.isInstancedMesh)wt.renderInstances(ke,pt,z.count);else if(X.isInstancedBufferGeometry){let Zt=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ne=Math.min(X.instanceCount,Zt);wt.renderInstances(ke,pt,Ne)}else wt.render(ke,pt)};function zn(_,I,X,F){G!==null&&_.isNodeMaterial&&G.setObject(F,_),_t===!0&&Z.setState(_,X,!1),_.transparent===!0&&_.side===Fn&&_.forceSinglePass===!1?(_.side=Sn,_.needsUpdate=!0,Tn(_,I,F),_.side=$i,_.needsUpdate=!0,Tn(_,I,F),_.side=Fn):Tn(_,I,F)}this.compile=function(_,I,X=null){X===null&&(X=_),G!==null&&G.renderStart(_,I,X),S=j.get(X),S.init(I),T.push(S),X.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),_!==X&&_.traverseVisible(function(z){z.isLight&&z.layers.test(I.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),G!==null&&G.updateLights(S.state.lightsArray),xt=this.localClippingEnabled,_t=Z.init(this.clippingPlanes,xt),_t===!0&&Z.setGlobalState(this.clippingPlanes,I),G!==null&&he.render(S.state.shadowsArray,X,I);let F=new Set;return _.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let ve=z.material;if(ve)if(Array.isArray(ve))for(let Le=0;Le<ve.length;Le++){let fe=ve[Le];zn(fe,X,I,z),F.add(fe)}else zn(ve,X,I,z),F.add(ve)}),S=T.pop(),G!==null&&G.renderEnd(),F},this.compileAsync=function(_,I,X=null){let F=this.compile(_,I,X);return new Promise(z=>{function ve(){if(F.forEach(function(Le){let ge=se.get(Le).currentProgram;(ge===void 0||ge.isReady())&&F.delete(Le)}),F.size===0){z(_);return}setTimeout(ve,10)}rt.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let vs=null;function cr(_){vs&&vs(_)}function hr(){on.stop()}function ur(){on.start()}let on=new Ed;on.setAnimationLoop(cr),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(_){vs=_,K.setAnimationLoop(_),_===null?on.stop():on.start()},K.addEventListener("sessionstart",hr),K.addEventListener("sessionend",ur),this.render=function(_,I){if(I!==void 0&&I.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;G!==null&&G.renderStart(_,I);let X=K.enabled===!0&&K.isPresenting===!0,F=k!==null&&(ie===null||X)&&k.begin(R,ie);if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),I.parent===null&&I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(I),I=K.getCamera()),_.isScene===!0&&_.onBeforeRender(R,_,I,ie),S=j.get(_,T.length),S.init(I),S.state.textureUnits=ue.getTextureUnits(),T.push(S),yt.multiplyMatrices(I.projectionMatrix,I.matrixWorldInverse),I.isArrayCamera?Rt.setFromArrayCamera(I):Oe.setFromProjectionMatrix(yt,Dn,I.reversedDepth),xt=this.localClippingEnabled,_t=Z.init(this.clippingPlanes,xt),E=re.get(_,d.length),E.init(),d.push(E),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let Le=R.xr.getDepthSensingMesh();Le!==null&&_s(Le,I,-1/0,R.sortObjects)}_s(_,I,0,R.sortObjects),E.finish(),G!==null&&G.updateLights(S.state.lightsArray),R.sortObjects===!0&&E.sort(Xe,Dt),zt=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,zt&&me.addToRenderList(E,_),this.info.autoReset===!0&&this.info.reset(),_t===!0&&Z.beginShadows();let z=S.state.shadowsArray;if(he.render(z,_,I),_t===!0&&Z.endShadows(),(F&&k.hasRenderPass())===!1){let Le=E.opaque,fe=E.transmissive;if(S.setupLights(),I.isArrayCamera){let ge=I.cameras;if(fe.length>0)for(let Fe=0,ze=ge.length;Fe<ze;Fe++){let ot=ge[Fe];nt(Le,fe,_,ot)}zt&&me.render(_);for(let Fe=0,ze=ge.length;Fe<ze;Fe++){let ot=ge[Fe];gi(E,_,ot,ot.viewport)}}else fe.length>0&&nt(Le,fe,_,I),zt&&me.render(_),gi(E,_,I)}ie!==null&&W===0&&(ue.updateMultisampleRenderTarget(ie),ue.updateRenderTargetMipmap(ie)),F&&k.end(R),_.isScene===!0&&_.onAfterRender(R,_,I),ye.resetDefaultState(),P=-1,te=null,T.pop(),T.length>0?(S=T[T.length-1],ue.setTextureUnits(S.state.textureUnits),_t===!0&&Z.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,d.pop(),d.length>0?E=d[d.length-1]:E=null,G!==null&&G.renderEnd()};function _s(_,I,X,F){if(_.visible===!1)return;if(_.layers.test(I.layers)){if(_.isGroup)X=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(I);else if(_.isLight)S.pushLight(_),_.castShadow&&S.pushShadow(_);else if(_.isSprite){let Le=I.isArrayCamera?Rt:Oe;if(!_.frustumCulled||_.intersectsFrustum(Le)){F&&Yt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(yt);let fe=$.update(_),ge=_.material;ge.visible&&E.push(_,fe,ge,X,Yt.z,null,I)}}else if(_.isMesh||_.isLine||_.isPoints){let Le=I.isArrayCamera?Rt:Oe;if(!_.frustumCulled||_.intersectsFrustum(Le)){let fe=$.update(_),ge=_.material;if(F&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Yt.copy(_.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Yt.copy(fe.boundingSphere.center)),Yt.applyMatrix4(_.matrixWorld).applyMatrix4(yt)),Array.isArray(ge)){let Fe=fe.groups;for(let ze=0,ot=Fe.length;ze<ot;ze++){let ke=Fe[ze],tt=ge[ke.materialIndex];tt&&tt.visible&&E.push(_,fe,tt,X,Yt.z,ke,I)}}else ge.visible&&E.push(_,fe,ge,X,Yt.z,null,I)}}}let ve=_.children;for(let Le=0,fe=ve.length;Le<fe;Le++)_s(ve[Le],I,X,F)}function gi(_,I,X,F){let{opaque:z,transmissive:ve,transparent:Le}=_;S.setupLightsView(X),_t===!0&&Z.setGlobalState(R.clippingPlanes,X),F&&q.viewport(Me.copy(F)),z.length>0&&xs(z,I,X),ve.length>0&&xs(ve,I,X),Le.length>0&&xs(Le,I,X),q.buffers.depth.setTest(!0),q.buffers.depth.setMask(!0),q.buffers.color.setMask(!0),q.setPolygonOffset(!1)}function nt(_,I,X,F){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[F.id]===void 0){let ke=rt.has("EXT_color_buffer_half_float")||rt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[F.id]=new _n(1,1,{generateMipmaps:!0,type:ke?Jn:Pn,minFilter:Ii,samples:Math.max(4,H.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ct.workingColorSpace})}let ve=S.state.transmissionRenderTarget[F.id],Le=F.viewport||Me;ve.setSize(Le.z*R.transmissionResolutionScale,Le.w*R.transmissionResolutionScale);let fe=R.getRenderTarget(),ge=R.getActiveCubeFace(),Fe=R.getActiveMipmapLevel();R.setRenderTarget(ve),R.getClearColor(ee),_e=R.getClearAlpha(),_e<1&&R.setClearColor(16777215,.5),R.clear(),zt&&me.render(X);let ze=R.toneMapping;R.toneMapping=hi;let ot=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),S.setupLightsView(F),_t===!0&&Z.setGlobalState(R.clippingPlanes,F),xs(_,X,F),ue.updateMultisampleRenderTarget(ve),ue.updateRenderTargetMipmap(ve),rt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let tt=0,pt=I.length;tt<pt;tt++){let ut=I[tt],{object:wt,geometry:Zt,material:Ne,group:ln}=ut;if(Ne.side===Fn&&wt.layers.test(F.layers)){let vt=Ne.side;Ne.side=Sn,Ne.needsUpdate=!0,un(wt,X,F,Zt,Ne,ln),Ne.side=vt,Ne.needsUpdate=!0,ke=!0}}ke===!0&&(ue.updateMultisampleRenderTarget(ve),ue.updateRenderTargetMipmap(ve))}R.setRenderTarget(fe,ge,Fe),R.setClearColor(ee,_e),ot!==void 0&&(F.viewport=ot),R.toneMapping=ze}function xs(_,I,X){let F=I.isScene===!0?I.overrideMaterial:null;for(let z=0,ve=_.length;z<ve;z++){let Le=_[z],{object:fe,geometry:ge,group:Fe}=Le,ze=Le.material;ze.allowOverride===!0&&F!==null&&(ze=F),fe.layers.test(X.layers)&&un(fe,I,X,ge,ze,Fe)}}function un(_,I,X,F,z,ve){G!==null&&z.isNodeMaterial&&G.setObject(_,z),_.onBeforeRender(R,I,X,F,z,ve),_.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),z.onBeforeRender(R,I,X,F,_,ve),z.transparent===!0&&z.side===Fn&&z.forceSinglePass===!1?(z.side=Sn,z.needsUpdate=!0,R.renderBufferDirect(X,I,F,z,_,ve),z.side=$i,z.needsUpdate=!0,R.renderBufferDirect(X,I,F,z,_,ve),z.side=Fn):R.renderBufferDirect(X,I,F,z,_,ve),_.onAfterRender(R,I,X,F,z,ve)}function Ni(_){let I=0;for(let X of _)X.texture!==null&&I++;return I}function Tn(_,I,X){I.isScene!==!0&&(I=Ft);let F=se.get(_),z=S.state.lights,ve=S.state.shadowsArray,Le=z.state.version,fe=O.getParameters(_,z.state,ve,I,X,S.state.lightProbeGridArray),ge=O.getProgramCacheKey(fe),Fe=F.programs;F.environment=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?I.environment:null,F.fog=I.fog;let ze=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap;F.envMap=x.get(_.envMap||F.environment,ze),F.envMapRotation=F.environment!==null&&_.envMap===null?I.environmentRotation:_.envMapRotation,Fe===void 0&&(_.addEventListener("dispose",je),Fe=new Map,F.programs=Fe,F.programVariants=new Map);let ot=Fe.get(ge);if(ot!==void 0){if(F.currentProgram===ot&&F.lightsStateVersion===Le)return bs(_,fe),ot}else fe.uniforms=O.getUniforms(_),G!==null&&_.isNodeMaterial&&G.build(_,X,fe),_.onBeforeCompile(fe,R),ot=O.acquireProgram(fe,ge),Fe.set(ge,ot),F.uniforms=fe.uniforms;let ke=F.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(ke.clippingPlanes=Z.uniform),bs(_,fe),F.needsLights=dr(_),F.lightsStateVersion=Le,F.needsLights&&(ke.ambientLightColor.value=z.state.ambient,ke.sunLights.value=z.state.sun,ke.sunLightShadows.value=z.state.sunShadow,ke.directionalLights.value=z.state.directional,ke.directionalLightShadows.value=z.state.directionalShadow,ke.spotLights.value=z.state.spot,ke.spotLightShadows.value=z.state.spotShadow,ke.rectAreaLights.value=z.state.rectArea,ke.ltc_1.value=z.state.rectAreaLTC1,ke.ltc_2.value=z.state.rectAreaLTC2,ke.pointLights.value=z.state.point,ke.pointLightShadows.value=z.state.pointShadow,ke.hemisphereLights.value=z.state.hemi,ke.sunShadowMatrix.value=z.state.sunShadowMatrix,ke.sunShadowCascade.value=z.state.sunShadowCascade,ke.directionalShadowMatrix.value=z.state.directionalShadowMatrix,ke.spotLightMatrix.value=z.state.spotLightMatrix,ke.spotLightMap.value=z.state.spotLightMap,ke.pointShadowMatrix.value=z.state.pointShadowMatrix),F.numLightProbeGrids=Ni(S.state.lightProbeGridArray),F.currentProgram=ot,F.uniformsList=null,ot}function yi(_,I,X,F,z){let ve=se.get(_),Le=ve.currentProgram.id+","+F+","+z,fe=ve.programVariants.get(Le);return fe===void 0?(fe=Tn(_,I,X),ve.programVariants.set(Le,fe)):(ve.currentProgram=fe,ve.uniformsList=null,ve.outputColorSpace=F,ve.toneMapping=z),fe}function Di(_){if(_.uniformsList===null){let I=_.currentProgram.getUniforms();_.uniformsList=Ks.seqWithValue(I.seq,_.uniforms)}return _.uniformsList}function bs(_,I){let X=se.get(_);X.outputColorSpace=I.outputColorSpace,X.batching=I.batching,X.batchingColor=I.batchingColor,X.instancing=I.instancing,X.instancingColor=I.instancingColor,X.instancingMorph=I.instancingMorph,X.skinning=I.skinning,X.morphTargets=I.morphTargets,X.morphNormals=I.morphNormals,X.morphColors=I.morphColors,X.morphTargetsCount=I.morphTargetsCount,X.numClippingPlanes=I.numClippingPlanes,X.numIntersection=I.numClipIntersection,X.vertexAlphas=I.vertexAlphas,X.vertexTangents=I.vertexTangents,X.toneMapping=I.toneMapping}function ki(_,I,X,F,z){I.isScene!==!0&&(I=Ft),ue.resetTextureUnits();let ve=I.fog,Le=F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial?I.environment:null,fe=ie===null?R.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:ct.workingColorSpace,ge=F.isMeshStandardMaterial||F.isMeshLambertMaterial&&!F.envMap||F.isMeshPhongMaterial&&!F.envMap,Fe=x.get(F.envMap||Le,ge),ze=F.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ot=!!X.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),ke=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color,ut=hi;F.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ut=R.toneMapping);let wt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Zt=wt!==void 0?wt.length:0,Ne=se.get(F),ln=S.state.lights;if(_t===!0&&(xt===!0||_!==te)){let lt=_===te&&F.id===P;Z.setState(F,_,lt)}let vt=!1,B=!1;F.version===Ne.__version?Ne.needsLights&&Ne.lightsStateVersion!==ln.state.version||z.isBatchedMesh&&Ne.batching===!1||!z.isBatchedMesh&&Ne.batching===!0||z.isBatchedMesh&&Ne.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Ne.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Ne.instancing===!1||!z.isInstancedMesh&&Ne.instancing===!0||z.isSkinnedMesh&&Ne.skinning===!1||!z.isSkinnedMesh&&Ne.skinning===!0||z.isInstancedMesh&&Ne.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Ne.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Ne.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Ne.instancingMorph===!1&&z.morphTexture!==null||Ne.envMap!==Fe||F.fog===!0&&Ne.fog!==ve||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==Z.numPlanes||Ne.numIntersection!==Z.numIntersection)||Ne.vertexAlphas!==ze||Ne.vertexTangents!==ot||Ne.morphTargets!==ke||Ne.morphNormals!==tt||Ne.morphColors!==pt||Ne.morphTargetsCount!==Zt||Ne.numLightProbeGrids!==Ni(S.state.lightProbeGridArray)?vt=!0:(Ne.outputColorSpace!==fe||Ne.toneMapping!==ut)&&(B=!0):(vt=!0,Ne.__version=F.version);let le=Ne.currentProgram;(vt===!0||B===!0)&&(le=B===!0?yi(F,I,z,fe,ut):Tn(F,I,z),G&&F.isNodeMaterial&&G.onUpdateProgram(F,le,Ne));let Ie=!1,dt=!1,Ge=!1,be=le.getUniforms(),Ve=Ne.uniforms;if(q.useProgram(le.program)&&(Ie=!0,dt=!0,Ge=!0),F.id!==P&&(P=F.id,dt=!0),Ie||te!==_){q.buffers.depth.getReversed()&&_.reversedDepth!==!0&&(_._reversedDepth=!0,_.updateProjectionMatrix()),be.setValue(L,"projectionMatrix",_.projectionMatrix),be.setValue(L,"viewMatrix",_.matrixWorldInverse);let Be=be.map.cameraPosition;Be!==void 0&&Be.setValue(L,hn.setFromMatrixPosition(_.matrixWorld)),H.logarithmicDepthBuffer&&be.setValue(L,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&be.setValue(L,"isOrthographic",_.isOrthographicCamera===!0),te!==_&&(te=_,dt=!0,Ge=!0)}if(Ne.needsLights&&(ln.state.sunShadowMap.length>0&&be.setValue(L,"sunShadowMap",ln.state.sunShadowMap,ue),ln.state.directionalShadowMap.length>0&&be.setValue(L,"directionalShadowMap",ln.state.directionalShadowMap,ue),ln.state.spotShadowMap.length>0&&be.setValue(L,"spotShadowMap",ln.state.spotShadowMap,ue),ln.state.pointShadowMap.length>0&&be.setValue(L,"pointShadowMap",ln.state.pointShadowMap,ue)),z.isSkinnedMesh){be.setOptional(L,z,"bindMatrix"),be.setOptional(L,z,"bindMatrixInverse");let lt=z.skeleton;lt&&(lt.boneTexture===null&&lt.computeBoneTexture(),be.setValue(L,"boneTexture",lt.boneTexture,ue))}z.isBatchedMesh&&(be.setOptional(L,z,"batchingTexture"),be.setValue(L,"batchingTexture",z._matricesTexture,ue),be.setOptional(L,z,"batchingIdTexture"),be.setValue(L,"batchingIdTexture",z._indirectTexture,ue),be.setOptional(L,z,"batchingColorTexture"),z._colorsTexture!==null&&be.setValue(L,"batchingColorTexture",z._colorsTexture,ue));let at=X.morphAttributes;if((at.position!==void 0||at.normal!==void 0||at.color!==void 0)&&C.update(z,X,le),(dt||Ne.receiveShadow!==z.receiveShadow)&&(Ne.receiveShadow=z.receiveShadow,be.setValue(L,"receiveShadow",z.receiveShadow)),(F.isMeshStandardMaterial||F.isMeshLambertMaterial||F.isMeshPhongMaterial)&&F.envMap===null&&I.environment!==null&&(Ve.envMapIntensity.value=I.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=Xv()),dt){if(be.setValue(L,"toneMappingExposure",R.toneMappingExposure),Ne.needsLights&&Ui(Ve,Ge),ve&&F.fog===!0&&ae.refreshFogUniforms(Ve,ve),ae.refreshMaterialUniforms(Ve,F,xe,Ue,S.state.transmissionRenderTarget[_.id]),Ne.needsLights&&Ne.numLightProbeGrids>0){let lt=M,Be=0;for(let it of S.state.lightProbeGridArray)it.texture!==null&&(lt.textures[Be]=it.texture,lt.min[Be]=it.boundingBox.min,lt.max[Be]=it.boundingBox.max,lt.resolution[Be]=it.resolution,lt.intensity[Be]=it.intensity,Be++);for(let it in lt)lt[it].length=Be;Ve.probesSH.value=lt.textures,Ve.probesMin.value=lt.min,Ve.probesMax.value=lt.max,Ve.probesResolution.value=lt.resolution,Ve.probesIntensity.value=lt.intensity}Ks.upload(L,Di(Ne),Ve,ue)}if(F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ks.upload(L,Di(Ne),Ve,ue),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&be.setValue(L,"center",z.center),be.setValue(L,"modelViewMatrix",z.modelViewMatrix),be.setValue(L,"normalMatrix",z.normalMatrix),be.setValue(L,"modelMatrix",z.matrixWorld),F.uniformsGroups!==void 0){let lt=F.uniformsGroups;for(let Be=0,it=lt.length;Be<it;Be++){let He=lt[Be];ce.update(He,le),ce.bind(He,le)}}return le}function Ui(_,I){_.ambientLightColor.needsUpdate=I,_.sunLights.needsUpdate=I,_.sunLightShadows.needsUpdate=I,_.directionalLights.needsUpdate=I,_.directionalLightShadows.needsUpdate=I,_.pointLights.needsUpdate=I,_.pointLightShadows.needsUpdate=I,_.spotLights.needsUpdate=I,_.spotLightShadows.needsUpdate=I,_.rectAreaLights.needsUpdate=I,_.hemisphereLights.needsUpdate=I}function dr(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(_,I,X){let F=se.get(_);F.__autoAllocateDepthBuffer=_.resolveDepthBuffer===!1,F.__autoAllocateDepthBuffer===!1&&(F.__useRenderToTexture=!1),se.get(_.texture).__webglTexture=I,se.get(_.depthTexture).__webglTexture=F.__autoAllocateDepthBuffer?void 0:X,F.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(_,I){let X=se.get(_);X.__webglFramebuffer=I,X.__useDefaultFramebuffer=I===void 0},this.setRenderTarget=function(_,I=0,X=0){ie=_,ne=I,W=X;let F=null,z=!1,ve=!1;if(_){let fe=se.get(_);if(fe.__useDefaultFramebuffer!==void 0){q.bindFramebuffer(L.FRAMEBUFFER,fe.__webglFramebuffer),Me.copy(_.viewport),Ce.copy(_.scissor),Qe=_.scissorTest,q.viewport(Me),q.scissor(Ce),q.setScissorTest(Qe),P=-1;return}else if(fe.__webglFramebuffer===void 0)ue.setupRenderTarget(_);else if(fe.__hasExternalTextures)ue.rebindTextures(_,se.get(_.texture).__webglTexture,se.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let ze=_.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&se.has(ze)&&(_.width!==ze.image.width||_.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ue.setupDepthRenderbuffer(_)}}let ge=_.texture;(ge.isData3DTexture||ge.isDataArrayTexture||ge.isCompressedArrayTexture)&&(ve=!0);let Fe=se.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Fe[I])?F=Fe[I][X]:F=Fe[I],z=!0):_.samples>0&&ue.useMultisampledRTT(_)===!1?F=se.get(_).__webglMultisampledFramebuffer:Array.isArray(Fe)?F=Fe[X]:F=Fe,Me.copy(_.viewport),Ce.copy(_.scissor),Qe=_.scissorTest}else Me.copy(Ee).multiplyScalar(xe).round(),Ce.copy(Ke).multiplyScalar(xe).round(),Qe=gt;if(X!==0&&(F=D),q.bindFramebuffer(L.FRAMEBUFFER,F)&&q.drawBuffers(_,F),q.viewport(Me),q.scissor(Ce),q.setScissorTest(Qe),z){let fe=se.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+I,fe.__webglTexture,X)}else if(ve){let fe=I;for(let ge=0;ge<_.textures.length;ge++){let Fe=se.get(_.textures[ge]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+ge,Fe.__webglTexture,X,fe)}}else if(_!==null&&X!==0){let fe=se.get(_.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,fe.__webglTexture,X)}P=-1};function ws(_){let I=se.get(_);return(I.__readFormat!==_.format||I.__readType!==_.type)&&(I.__readFormat=_.format,I.__readType=_.type,I.__formatReadable=H.textureFormatReadable(_.format),I.__typeReadable=H.textureTypeReadable(_.type)),I}this.readRenderTargetPixels=function(_,I,X,F,z,ve,Le,fe=0){if(!(_&&_.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ge=se.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Le!==void 0&&(ge=ge[Le]),Array.isArray(ge)&&(ge=ge[0]),ge){let Fe=q.getBoundFramebuffer(L.READ_FRAMEBUFFER);q.bindFramebuffer(L.READ_FRAMEBUFFER,ge);try{let ze=_.textures[fe],ot=ze.format,ke=ze.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let tt=ws(ze);if(tt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}I>=0&&I<=_.width-F&&X>=0&&X<=_.height-z&&L.readPixels(I,X,F,z,de.convert(ot),de.convert(ke),ve)}finally{q.bindFramebuffer(L.READ_FRAMEBUFFER,Fe)}}},this.readRenderTargetPixelsAsync=async function(_,I,X,F,z,ve,Le,fe=0){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ge=se.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&Le!==void 0&&(ge=ge[Le]),Array.isArray(ge)&&(ge=ge[0]),ge)if(I>=0&&I<=_.width-F&&X>=0&&X<=_.height-z){let Fe=q.getBoundFramebuffer(L.READ_FRAMEBUFFER);q.bindFramebuffer(L.READ_FRAMEBUFFER,ge);let ze=_.textures[fe],ot=ze.format,ke=ze.type;_.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+fe);let tt=ws(ze);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.bufferData(L.PIXEL_PACK_BUFFER,ve.byteLength,L.STREAM_READ),L.readPixels(I,X,F,z,de.convert(ot),de.convert(ke),0),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),q.bindFramebuffer(L.READ_FRAMEBUFFER,Fe);let ut=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await ed(L,ut,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,pt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,ve),L.bindBuffer(L.PIXEL_PACK_BUFFER,null),L.deleteBuffer(pt),L.deleteSync(ut),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(_,I=null,X=0){let F=Math.pow(2,-X),z=Math.floor(_.image.width*F),ve=Math.floor(_.image.height*F),Le=I!==null?I.x:0,fe=I!==null?I.y:0;ue.setTexture2D(_,0),q.activeTexture(L.TEXTURE0),L.copyTexSubImage2D(L.TEXTURE_2D,X,0,0,Le,fe,z,ve),q.unbindTexture()},this.copyTextureToTexture=function(_,I,X=null,F=null,z=0,ve=0){let Le,fe,ge,Fe,ze,ot,ke,tt,pt,ut=_.isCompressedTexture?_.mipmaps[ve]:_.image;if(X!==null)Le=X.max.x-X.min.x,fe=X.max.y-X.min.y,ge=X.isBox3?X.max.z-X.min.z:1,Fe=X.min.x,ze=X.min.y,ot=X.isBox3?X.min.z:0;else{let be=Math.pow(2,-z);Le=Math.floor(_.width*be),fe=Math.floor(_.height*be),_.isDataArrayTexture?ge=ut.depth:_.isData3DTexture?ge=Math.floor(ut.depth*be):ge=1,Fe=0,ze=0,ot=0}F!==null?(ke=F.x,tt=F.y,pt=F.z):(ke=0,tt=0,pt=0);let wt=de.convert(I.format),Zt=de.convert(I.type),Ne;I.isData3DTexture?(ue.setTexture3D(I,0),Ne=L.TEXTURE_3D):I.isDataArrayTexture||I.isCompressedArrayTexture?(ue.setTexture2DArray(I,0),Ne=L.TEXTURE_2D_ARRAY):(ue.setTexture2D(I,0),Ne=L.TEXTURE_2D),q.activeTexture(L.TEXTURE0),q.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,I.flipY),q.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),q.pixelStorei(L.UNPACK_ALIGNMENT,I.unpackAlignment);let ln=q.getParameter(L.UNPACK_ROW_LENGTH),vt=q.getParameter(L.UNPACK_IMAGE_HEIGHT),B=q.getParameter(L.UNPACK_SKIP_PIXELS),le=q.getParameter(L.UNPACK_SKIP_ROWS),Ie=q.getParameter(L.UNPACK_SKIP_IMAGES);q.pixelStorei(L.UNPACK_ROW_LENGTH,ut.width),q.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ut.height),q.pixelStorei(L.UNPACK_SKIP_PIXELS,Fe),q.pixelStorei(L.UNPACK_SKIP_ROWS,ze),q.pixelStorei(L.UNPACK_SKIP_IMAGES,ot);let dt=_.isDataArrayTexture||_.isData3DTexture,Ge=I.isDataArrayTexture||I.isData3DTexture;if(_.isDepthTexture){let be=se.get(_),Ve=se.get(I),at=se.get(be.__renderTarget),lt=se.get(Ve.__renderTarget);q.bindFramebuffer(L.READ_FRAMEBUFFER,at.__webglFramebuffer),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,lt.__webglFramebuffer);for(let Be=0;Be<ge;Be++)dt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(_).__webglTexture,z,ot+Be),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,se.get(I).__webglTexture,ve,pt+Be)),L.blitFramebuffer(Fe,ze,Fe+Le,ze+fe,ke,tt,ke+Le,tt+fe,L.DEPTH_BUFFER_BIT,L.NEAREST);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(z!==0||_.isRenderTargetTexture||se.has(_)){let be=se.get(_),Ve=se.get(I);q.bindFramebuffer(L.READ_FRAMEBUFFER,V),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,J);for(let at=0;at<ge;at++)dt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,be.__webglTexture,z,ot+at):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,be.__webglTexture,z),Ge?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ve.__webglTexture,ve,pt+at):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Ve.__webglTexture,ve),z!==0?L.blitFramebuffer(Fe,ze,Fe+Le,ze+fe,ke,tt,ke+Le,tt+fe,L.COLOR_BUFFER_BIT,L.NEAREST):Ge?L.copyTexSubImage3D(Ne,ve,ke,tt,pt+at,Fe,ze,Le,fe):L.copyTexSubImage2D(Ne,ve,ke,tt,Fe,ze,Le,fe);q.bindFramebuffer(L.READ_FRAMEBUFFER,null),q.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Ge?_.isDataTexture||_.isData3DTexture?L.texSubImage3D(Ne,ve,ke,tt,pt,Le,fe,ge,wt,Zt,ut.data):I.isCompressedArrayTexture?L.compressedTexSubImage3D(Ne,ve,ke,tt,pt,ut.width,ut.height,ge,wt,ut.data):L.texSubImage3D(Ne,ve,ke,tt,pt,Le,fe,ge,wt,Zt,ut):_.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,ve,ke,tt,Le,fe,wt,Zt,ut.data):_.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,ve,ke,tt,ut.width,ut.height,wt,ut.data):L.texSubImage2D(L.TEXTURE_2D,ve,ke,tt,Le,fe,wt,Zt,ut);q.pixelStorei(L.UNPACK_ROW_LENGTH,ln),q.pixelStorei(L.UNPACK_IMAGE_HEIGHT,vt),q.pixelStorei(L.UNPACK_SKIP_PIXELS,B),q.pixelStorei(L.UNPACK_SKIP_ROWS,le),q.pixelStorei(L.UNPACK_SKIP_IMAGES,Ie),ve===0&&I.generateMipmaps===!0&&I.mipmapsAutoUpdate===!0&&L.generateMipmap(Ne),q.unbindTexture()},this.initRenderTarget=function(_){se.get(_).__webglFramebuffer===void 0&&ue.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?ue.setTextureCube(_,0):_.isData3DTexture?ue.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?ue.setTexture2DArray(_,0):ue.setTexture2D(_,0),q.unbindTexture()},this.resetState=function(){ne=0,W=0,ie=null,q.reset(),ye.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ct._getDrawingBufferColorSpace(e),t.unpackColorSpace=ct._getUnpackColorSpace()}};var Od="1.3.32";function Hd(i,e,t){return Math.max(i,Math.min(e,t))}function Yv(i,e,t){return(1-t)*i+t*e}function $v(i,e,t,n){return Yv(i,e,1-Math.exp(-t*n))}function Bd(i,e){return(i%e+e)%e}var Kv=.05,Jv=class{constructor(){Ae(this,"isRunning",!1);Ae(this,"value",0);Ae(this,"from",0);Ae(this,"to",0);Ae(this,"currentTime",0);Ae(this,"lerp");Ae(this,"duration");Ae(this,"easing");Ae(this,"onUpdate")}advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=Hd(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=$v(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<Kv&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:r,onUpdate:a}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Zv(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var jv=class{constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){Ae(this,"wrapper");Ae(this,"content");Ae(this,"width",0);Ae(this,"height",0);Ae(this,"scrollHeight",0);Ae(this,"scrollWidth",0);Ae(this,"debouncedResize");Ae(this,"wrapperResizeObserver");Ae(this,"contentResizeObserver");Ae(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ae(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ae(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,t&&(this.debouncedResize=Zv(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Wd=class{constructor(){Ae(this,"events",{})}emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},zd=40,Qv=.875,e_=new Set(["button","checkbox","image","reset","submit"]);function t_(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&e_.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function n_({key:i,shiftKey:e},t,n,s){if(e&&i!==" ")return;let r=t*Qv;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:zd};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:zd,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-r};if(i==="PageDown")return{deltaX:0,deltaY:r};if(i===" ")return{deltaX:0,deltaY:e?-r:r};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var i_=100/6,Zi={passive:!1};function Gd(i,e){return i===1?i_:i===2?e:1}var s_=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){Ae(this,"element");Ae(this,"options");Ae(this,"touchStart",{x:0,y:0});Ae(this,"lastDelta",{x:0,y:0});Ae(this,"window",{width:0,height:0});Ae(this,"emitter",new Wd);Ae(this,"onTouchStart",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Ae(this,"onTouchMove",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});Ae(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Ae(this,"onWheel",i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,s=Gd(e,this.window.width),r=Gd(e,this.window.height);t*=s,n*=r,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})});Ae(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,Zi),this.element.addEventListener("touchstart",this.onTouchStart,Zi),this.element.addEventListener("touchmove",this.onTouchMove,Zi),this.element.addEventListener("touchend",this.onTouchEnd,Zi)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,Zi),this.element.removeEventListener("touchstart",this.onTouchStart,Zi),this.element.removeEventListener("touchmove",this.onTouchMove,Zi),this.element.removeEventListener("touchend",this.onTouchEnd,Zi)}},Vd=i=>Math.min(1,1.001-2**(-10*i)),ea=new WeakMap,qd=class Xd{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:h=.1,infinite:g=!1,orientation:u="vertical",gestureOrientation:f=u==="horizontal"?"both":"vertical",touchMultiplier:y=1,wheelMultiplier:b=1,autoResize:p=!0,prevent:m,virtualScroll:w,overscroll:A=!0,autoRaf:M=!1,anchors:E=!1,autoToggle:S=!1,allowNestedScroll:d=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:k=T,stopInertiaOnNavigate:R=!1,respectReducedMotion:U=!0,smoothKeyboard:G=!1}={}){Ae(this,"_isScrolling",!1);Ae(this,"_isStopped",!1);Ae(this,"_isLocked",!1);Ae(this,"_isManuallyLocked",!1);Ae(this,"_preventNextNativeScrollEvent",!1);Ae(this,"_resetVelocityTimeout",null);Ae(this,"_rafId",null);Ae(this,"_isDraggingSelection",!1);Ae(this,"_pressedNode",null);Ae(this,"nestedInstances",new Set);Ae(this,"_nestedSweepFrame",0);Ae(this,"_adopter",null);Ae(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ae(this,"isTouching");Ae(this,"isIos");Ae(this,"time",0);Ae(this,"userData",{});Ae(this,"lastVelocity",0);Ae(this,"velocity",0);Ae(this,"direction",0);Ae(this,"options");Ae(this,"targetScroll");Ae(this,"animatedScroll");Ae(this,"animate",new Jv);Ae(this,"emitter",new Wd);Ae(this,"dimensions");Ae(this,"virtualScroll");Ae(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ae(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ae(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ae(this,"onClick",e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>n.host===r.host&&n.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}});Ae(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ae(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ae(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ae(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(t_(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let r=n;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=n_(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Bd(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)});Ae(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let h=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,g=this.options.allowNestedScroll==="smooth";if(c||h&&!g)return;let u=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&u!==(this.isHorizontal?"horizontal":"vertical"))return;let f=t.slice(0,t.indexOf(this.rootElement)),y=this.options.prevent,b=S=>typeof y=="function"&&y?.(S)||S.hasAttribute?.("data-lenis-prevent")||u==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||u==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||a&&S.hasAttribute?.("data-lenis-prevent-touch")||o&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),p=f.find(S=>S instanceof HTMLElement&&(b(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:n,deltaY:s})));if(p){g&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(p)).some(S=>S instanceof HTMLElement&&b(S))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(h)return;let m=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,w=!m&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!w){r.cancelable&&r.preventDefault();return}if(!m){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let A=s;this.options.gestureOrientation==="both"?A=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(A=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?A:s)>0||this.animatedScroll===this.limit&&(this._adopter?A:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let M=a&&this.options.syncTouch,E=a&&r.type==="touchend";E&&(A=Math.sign(A)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+A,{programmatic:!1,...M?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ae(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ae(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Od,window.lenis||(window.lenis={}),window.lenis.version=Od,u==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=Vd:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:h,infinite:g,gestureOrientation:f,orientation:u,touchMultiplier:y,wheelMultiplier:b,autoResize:p,prevent:m,virtualScroll:w,overscroll:A,autoRaf:M,anchors:E,autoToggle:S,allowNestedScroll:d,naiveDimensions:k,stopInertiaOnNavigate:R,respectReducedMotion:U,smoothKeyboard:G},this.dimensions=new jv(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new s_(n,{touchMultiplier:y,wheelMultiplier:b}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ea.set(this.rootElement,this)}static get(e){return ea.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ea.get(this.rootElement)===this&&ea.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(n.clientX-r.left,n.clientY-r.top)<=o,c=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:h,force:g=!1,userData:u}={}){if(this.prefersReducedMotion&&(r?n=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!g)return;let f=e,y=t;if(typeof f=="string"&&["top","left","start","#"].includes(f))f=0;else if(typeof f=="string"&&["bottom","right","end"].includes(f))f=this.limit;else{let b=null;if(typeof f=="string"?(b=f.startsWith("#")?document.getElementById(f.slice(1)):document.querySelector(f),b||(f==="#top"?f=0:console.warn("Lenis: Target not found",f))):f instanceof Element&&(b=f),b){if(this.options.wrapper!==window){let E=this.rootElement.getBoundingClientRect();y-=this.isHorizontal?E.left:E.top}let p=b.getBoundingClientRect(),m=getComputedStyle(b),w=this.isHorizontal?Number.parseFloat(m.scrollMarginLeft):Number.parseFloat(m.scrollMarginTop),A=getComputedStyle(this.rootElement),M=this.isHorizontal?Number.parseFloat(A.scrollPaddingLeft):Number.parseFloat(A.scrollPaddingTop);f=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(w)?0:w)-(Number.isNaN(M)?0:M)}}if(typeof f=="number"){if(f+=y,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let b=f-this.animatedScroll;b>this.limit/2?f-=this.limit:b<-this.limit/2&&(f+=this.limit)}}else f=Hd(0,f,this.limit);if(f===this.targetScroll){c?.(this),h?.(this);return}if(this.userData=u??{},n){this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=f),typeof o=="number"&&typeof l!="function"?l=Vd:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(b,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=b-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=b,this.setScroll(this.scroll),r&&(this.targetScroll=b),p||this.emit(),p&&(this.internalReset(),this.emit(),h?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ea.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Xd({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,h,g,u,f,y,b;if(s-(r.time??0)>2e3){r.time=Date.now();let d=window.getComputedStyle(e);if(r.computedStyle=d,a=["auto","overlay","scroll"].includes(d.overflowX),o=["auto","overlay","scroll"].includes(d.overflowY),h=["auto"].includes(d.overscrollBehaviorX),g=["auto"].includes(d.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;u=e.scrollWidth,f=e.scrollHeight,y=e.clientWidth,b=e.clientHeight,l=u>y,c=f>b,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=u,r.scrollHeight=f,r.clientWidth=y,r.clientHeight=b,r.hasOverscrollBehaviorX=h,r.hasOverscrollBehaviorY=g}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,u=r.scrollWidth,f=r.scrollHeight,y=r.clientWidth,b=r.clientHeight,h=r.hasOverscrollBehaviorX,g=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",m,w,A,M,E,S;if(p==="horizontal")m=Math.round(e.scrollLeft),w=u-y,A=t,M=a,E=l,S=h;else if(p==="vertical")m=Math.round(e.scrollTop),w=f-b,A=n,M=o,E=c,S=g;else return!1;return!S&&(m>=w||m<=0)?!0:(A>0?m<w:m>0)&&M&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Bd(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var ph=`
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
}`,Yd=`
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
}`,$d=ph+`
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
}`,mh=`
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`,Kd=ph+`
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`,Jd=`
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Zd=ph+`
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`,gh="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }",jd=`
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
}`,Qd="attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",ef=`
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`,tf=`attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`,nf=`precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`,sf=`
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
}`,rf=`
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
}`,af=`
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
}`,of=`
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
}`;var cn,na,lf=i=>{let e=cn.createBuffer(1,cn.sampleRate*i,cn.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let n=cn.createBufferSource();return n.buffer=e,n},_l=(i,e,t)=>{let n=cn.createGain();return n.gain.setValueAtTime(i,e),n.gain.exponentialRampToValueAtTime(1e-4,e+t),n.connect(na),n},ji={on:!1,toggle(){return cn||(cn=new(window.AudioContext||window.webkitAudioContext),na=cn.createGain(),na.gain.value=0,na.connect(cn.destination)),this.on=!this.on,cn.resume(),na.gain.linearRampToValueAtTime(this.on?.8:0,cn.currentTime+.3),this.on},knock(i=1){if(!this.on)return;let e=cn.currentTime,t=cn.createOscillator();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.13),t.connect(_l(.7*i,e,.24)),t.start(e),t.stop(e+.3)},crack(i=1){if(!this.on)return;let e=cn.currentTime;for(let t=0;t<4;t++){let n=lf(.09),s=cn.createBiquadFilter(),r=e+Math.random()*.09;s.type="bandpass",s.frequency.value=2400+Math.random()*4200,s.Q.value=3,n.connect(s),s.connect(_l(.5*i,r,.06)),n.start(r)}},shatter(){if(!this.on)return;let i=cn.currentTime,e=lf(1.4),t=cn.createBiquadFilter();t.type="highpass",t.frequency.value=1500,e.connect(t),t.connect(_l(.5,i,1.1)),e.start(i),this.knock(1.2);for(let n=0;n<26;n++){let s=cn.createOscillator(),r=i+.05+Math.random()*1.1;s.frequency.value=2200+Math.random()*5200,s.connect(_l(.05,r,.16)),s.start(r),s.stop(r+.2)}}},ta,js,gs={prime(){ta??(ta=new(window.AudioContext||window.webkitAudioContext)),ta.resume()},start(i=92){this.prime(),this.stop();let e=ta,t=e.createGain();t.gain.value=.34,t.connect(e.destination);let n=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),s=n.getChannelData(0);for(let b=0;b<s.length;b++)s[b]=Math.random()*2-1;let r=(b,p,m)=>{let w=e.createGain();return w.gain.setValueAtTime(b,p),w.gain.exponentialRampToValueAtTime(1e-4,p+m),w.connect(t),w},a=(b,p,m,w,A,M="sine")=>{let E=e.createOscillator();E.type=M,E.frequency.setValueAtTime(b,w),E.frequency.exponentialRampToValueAtTime(p,w+A*.6),E.connect(r(m,w,A)),E.start(w),E.stop(w+A)},o=(b,p,m,w)=>{let A=e.createBufferSource(),M=e.createBiquadFilter();A.buffer=n,M.type="highpass",M.frequency.value=b,A.connect(M),M.connect(r(p,m,w)),A.start(m),A.stop(m+w)},l=[0,10,...Math.random()<.5?[7]:[3,11]],c=[41.2,43.65,49,36.7][Math.floor(Math.random()*4)],h=[1,1,1.189,.891],g=Math.random()<.5?2:1,u=60/i/4,f=0,y=e.currentTime+.08;js={g:t,id:setInterval(()=>{for(;y<e.currentTime+.3;){let b=f%16,p=Math.floor(f/16)%4,m=y+(f%2?u*.16:0);l.includes(b)&&(a(130,44,.95,m,.28),a(c*h[p],c*h[p],.55,m,.4,"triangle")),(b===4||b===12)&&(o(1500,.5,m,.17),a(210,150,.3,m,.1)),b%g===0&&o(7500,b%4===2?.2:.1,m,.05),f++,y+=u}},60)}},stop(){if(!js)return;clearInterval(js.id),js.g.gain.setTargetAtTime(0,ta.currentTime,.12);let i=js.g;setTimeout(()=>i.disconnect(),900),js=null}};var cf={rap:[["fPO76Jlnz6c","Coolio","Gangsta's Paradise"],["2zNSgSzhBfM","Macklemore & Ryan Lewis","Can't Hold Us"],["i58IH2D8sWQ","Lecrae","Blessings"],["fnlJw9H0xAM","NF","The Search"],["VrurenhpPxE","K'naan","Wavin' Flag"],["3JcmQONgXJM","Will Smith","Gettin' Jiggy Wit It"],["IwBS6QGsH_4","Will Smith","Miami"],["Jv8IqJm6q7w","Lecrae","I'll Find You"],["ZZjrSOaCHxA","Riderman","Warikiniraga"],["5WhRXGIpsHM","Bushali","Kinyatrap",1],["yAUE_P4dwWY","Bushali","Isaha",1],["RxaCHKvnLRM","Bull Dogg and Bushali","Yo Fam",1],["SD22kmvRkSQ","Ish Kevin and Bull Dogg","Mulla",1],["g4WoIHtAanU","KB and Lecrae","Miracles"],["EvzJsh-SwUo","Hulvey and Lecrae","Reasons"],["UyHh9tSU7JA","Hulvey","Can't Tell It All"],["fbHbTBP_u7U","NF","Let You Down"],["XbGs_qK2PQA","Eminem","Rap God",1],["uelHwf8o7_U","Eminem","Love The Way You Lie",1],["YVkUvmDQ3HY","Eminem","Without Me",1],["j5-yKhDd64s","Eminem","Not Afraid",1],["S9bCLPwzSC0","Eminem","Mockingbird",1],["tvTRZJ-4EyI","Kendrick Lamar","Humble",1],["H58vbez_m4E","Kendrick Lamar","Not Like Us",1],["xpVfcZ0ZcFM","Drake","God's Plan",1],["uxpDa-c-4Mc","Drake","Hotline Bling"],["6ONRf7h3Mdk","Travis Scott","Sicko Mode",1],["UceaB4D0jpo","Post Malone","Rockstar",1],["PsO6ZnUZI0g","Kanye West","Stronger",1],["5qm8PH4xAss","50 Cent","In Da Club",1],["QK8mJJJvaes","Macklemore and Ryan Lewis","Thrift Shop",1],["r7qovpFAGrQ","Lil Nas X","Old Town Road"],["WILNIXZr2oc","J. Cole","Middle Child",1],["eJO5HU_7_1w","Eminem","The Real Slim Shady",1],["_CL6n0FJZpk","Dr. Dre and Snoop Dogg","Still D.R.E.",1],["eXvBjCO19QY","2Pac","Changes",1],["_JZom_gVfuw","The Notorious B.I.G.","Juicy",1],["fGx6K90TmCI","DMX","X Gon' Give It To Ya",1],["RubBzkZzpUA","Drake","Started From The Bottom",1],["DRS_PpOrUZ4","Drake","In My Feelings",1],["NLZRYQMLDW4","Kendrick Lamar","DNA",1],["HfWLgELllZs","Kendrick Lamar and SZA","Luther",1],["JQbjS0_ZfJ0","Kendrick Lamar and SZA","All The Stars"],["Co0tTeuUVhU","Kanye West","Heartless",1],["L53gjP-TtGE","Kanye West","Power",1],["6vwNcNOTVzY","Kanye West","Gold Digger",1]],afrobeats:[["CQLsdm1ZYAw","Rema","Calm Down"],["D-YDEyuDxWU","CKay","Love Nwantiti"],["crtQSTYWtqE","Ayra Starr","Rush"],["OSBan_sH_b8","Davido","Unavailable"],["Ecl8Aod0Tl0","Burna Boy","On The Low"],["pekzpzNCNDQ","Fireboy DML and Ed Sheeran","Peru"],["RpZRtX2mQdc","Diamond Platnumz and Jason Derulo","Komasava Remix"],["g5rFro4XdZ0","Diamond Platnumz","Jeje"],["HCuTwNgY3_M","Diamond Platnumz and Koffi Olomide","Waah"],["Y_NTooezadU","Tems","Love Me Jeje"],["bbVZo4Yw7pI","Asake","Lonely At The Top"],["bLF90M96m2Q","Kizz Daniel and Tekno","Buga"],["421w1j87fEM","Burna Boy","Last Last",1],["helEv0kGHd4","Davido","If"],["jipQpjUA_o8","Wizkid and Tems","Essence"]],amapiano:[["fCZVL_8D048","Master KG","Jerusalema"],["XoiOOiuH8iI","Tyla","Water"],["WvxADzZMkEI","Uncle Waffles","Tanzania"],["Uf05LcydF7o","Kabza De Small","Sponono"],["oQKKCXXRcKE","Focalistic and Davido","Ke Star"]],rwandan:[["GYQ1I0-TcTI","Meddy","Slowly"],["WrIZRfv7n78","The Ben","Naremeye"],["2vDsy_5nQ7g","Bruce Melodie","Katerina"],["ojFQLTLVG3c","Bruce Melodie and Shaggy","When She's Around"],["nn8WTBH1OdQ","Element Ele\xE9eh","Kashe"],["lUHcnoIA43s","Yvan Buravan","Gusaakaara"],["7NxPIduCBQs","Chriss Eazy","Inana"],["McxELUpizgI","Bruce Melodie","Saa Moya"],["kwAvIaSN_B8","Bruce Melodie","Sowe"],["jafyUKxvNe8","Element Ele\xE9eh, Ross Kana and Bruce Melodie","Fou De Toi"],["X5n3ea-UNO0","Meddy","My Vow"],["9mj9uuujpmw","Meddy and The Ben","Lose Control"],["4bBcJ67wRaI","The Ben","Fine Girl"],["BtSHzIz340o","The Ben","Ni Forever"],["qPRWRklU7bA","The Ben","Habibi"],["16yEVs2g9PQ","Ariel Wayz and Juno Kizigenza","Away"],["TGACN-SZRXc","Bwiza and Juno Kizigenza","Soja"],["7-6Wav4kucI","Chriss Eazy","Edeni"],["t8qUlAmTzuU","Kivumbi King","Ituze"],["Pe46NCoudSQ","Kivumbi King","Keza"]],gospel:[["v5nfmtFzvvk","Israel Mbonyi","Nina Siri"],["xlSxTvUiJgw","Israel Mbonyi","Baho"],["Z8SPwT3nQZ8","Kirk Franklin","I Smile"],["mC-zw0zCCtg","Elevation Worship and Maverick City","Jireh"],["bGRlEdLLhSk","Vestine and Dorcas","Yebo"],["zdV-TiPS5n0","Vestine and Dorcas","Iriba"],["Q9xRrhJbwSg","Vestine and Dorcas","Ihema"],["aZK6duSZGY8","Vestine and Dorcas","Emmanuel"],["2uAGMMCYyx8","Vestine and Dorcas","Kumusaraba"],["dy9nwe9_xzw","Hillsong United","Oceans"],["29IxnsqOkmQ","Leeland","Way Maker"],["QM8jQHE5AAk","Sinach","Way Maker"],["nQWFzMvCfLE","Hillsong Worship","What A Beautiful Name"],["XtwIT8JjddM","Matt Redman","10,000 Reasons"],["9sE5kEnitqE","CeCe Winans","Goodness of God"],["n0FBb6hnwTo","Bethel Music","Goodness of God"],["Zp6aygmvzM4","Elevation Worship","The Blessing"],["Sc6SSHuZvQE","Bethel Music","Reckless Love"]],pop:[["ZbZSe6N_BXs","Pharrell Williams","Happy"],["OPf0YbXqDm0","Mark Ronson and Bruno Mars","Uptown Funk"],["JGwWNGJdvx8","Ed Sheeran","Shape of You"],["4NRXx6U8ABQ","The Weeknd","Blinding Lights"],["QtXby3twMmI","Coldplay","Adventure of a Lifetime"],["N000qglmmY0","Dua Lipa","Levitating"],["ApXoWvfEYVU","Post Malone and Swae Lee","Sunflower"],["wXhTHyIgQ_U","Post Malone","Circles"],["QYh6mYIJG2Y","Ariana Grande","7 rings",1],["fKopy74weus","Imagine Dragons","Thunder"],["kJQP7kiw5Fk","Luis Fonsi","Despacito"],["2Vv-BfVoq4g","Ed Sheeran","Perfect"],["lp-EO5I60KA","Ed Sheeran","Thinking Out Loud"],["nSDgHBxUbVQ","Ed Sheeran","Photograph"],["orJSJGHjBLI","Ed Sheeran","Bad Habits"],["RgKAFK5djSk","Wiz Khalifa and Charlie Puth","See You Again"],["09R8_2nJtjg","Maroon 5","Sugar"],["hT_nvWreIhg","OneRepublic","Counting Stars"],["CevxZvSJLk8","Katy Perry","Roar"],["YQHsXMglC9A","Adele","Hello"],["rYEDA3JcQqw","Adele","Rolling in the Deep"],["hLQl3WQQoQ0","Adele","Someone Like You"],["U3ASj1L6_sY","Adele","Easy On Me"],["60ItHLz5WEA","Alan Walker","Faded"],["fRh_vgS2dFE","Justin Bieber","Sorry"],["kffacxfA7G4","Justin Bieber","Baby"],["DK_0jXPuIr0","Justin Bieber","What Do You Mean"],["tQ0yjYUFKAE","Justin Bieber","Peaches",1],["kTJczUoc26U","The Kid Laroi and Justin Bieber","Stay",1],["nfWlot6h_JM","Taylor Swift","Shake It Off"],["e-ORhEE9VVg","Taylor Swift","Blank Space"],["b1kbLwvqugk","Taylor Swift","Anti-Hero"],["7wtfhZwyrcc","Imagine Dragons","Believer"],["mWRsgZuwf_8","Imagine Dragons","Demons"],["YykjpeuMNEk","Coldplay","Hymn for the Weekend"],["dvgZkm1xWPE","Coldplay","Viva La Vida"],["yKNxeF4KMsY","Coldplay","Yellow"],["k4V3Mo61fJM","Coldplay","Fix You"],["1G4isv_Fylg","Coldplay","Paradise"],["H5v3kku4y6Q","Harry Styles","As It Was"],["G7KNmW9a75Y","Miley Cyrus","Flowers"],["ic8j13piAhQ","Taylor Swift","Cruel Summer"],["gNi_6U5Pm_o","Olivia Rodrigo","good 4 u"],["DyDfgMOUjCI","Billie Eilish","bad guy"],["V1Pl8CzNzCw","Billie Eilish and Khalid","lovely"],["kPa7bsKwL-c","Lady Gaga and Bruno Mars","Die With A Smile"],["ekr2nIex040","Ros\xE9 and Bruno Mars","APT."],["PMivT7MJ41M","Bruno Mars","That's What I Like"],["LjhCEhWiKXk","Bruno Mars","Just The Way You Are"],["UqyT8IEBkvY","Bruno Mars","24K Magic"],["SR6iYWJxHqs","Bruno Mars","Grenade"],["34Na4j8AVgA","The Weeknd","Starboy"],["XXYlFuWEuKI","The Weeknd","Save Your Tears"],["sOnqjkJTMaA","Michael Jackson","Thriller"],["Zi_XLOBDo_Y","Michael Jackson","Billie Jean"],["oRdxUFDoQe0","Michael Jackson","Beat It"],["h_D3VFfhvs4","Michael Jackson","Smooth Criminal"],["pRpeEdMmmQ0","Shakira","Waka Waka"],["weeI1G46q0o","DJ Khaled and Justin Bieber","I'm the One",1],["IcrbM1l_BoI","Avicii","Wake Me Up"],["gCYcHz2k5x0","Martin Garrix","Animals"],["k2qgadSvNyU","Dua Lipa","New Rules"],["BQ0mxQXmLsk","Camila Cabello","Havana"],["3tmd-ClpJxA","Taylor Swift","Look What You Made Me Do"],["SDTZ7iX4vTQ","Foster the People","Pumped Up Kicks"],["FM7MFYoylVs","The Chainsmokers and Coldplay","Something Just Like This"],["0EVVKs6DQLo","Doja Cat and SZA","Kiss Me More",1],["tg00YEETFzg","Rihanna","We Found Love"],["bo_efYhYU2A","Lady Gaga and Bradley Cooper","Shallow"],["qrO4YZeyl0I","Lady Gaga","Bad Romance"],["bESGLojNYSo","Lady Gaga","Poker Face"],["0KSOMA3QBU0","Katy Perry","Dark Horse"],["QGJuMBdaqIw","Katy Perry","Firework"],["lY2yjAdbvdQ","Shawn Mendes","Treat You Better"],["VbfpW0pbvaU","Shawn Mendes","Stitches"],["nYh-n7EOtMA","Sia","Cheap Thrills"],["2vjPBrBU-TM","Sia","Chandelier"],["UtF6Jej8yb4","Avicii","The Nights"],["cHHLHGNpCSA","Avicii","Waiting For Love"],["papuvlVeZg8","Clean Bandit","Rockabye"],["zABLecsR5UE","Lewis Capaldi","Someone You Loved"],["Il0S8BoucSA","Ed Sheeran","Shivers"],["K0ibBPhiaG0","Ed Sheeran","Castle on the Hill"],["gl1aHhXnN1k","Ariana Grande","Thank U Next"],["eVli-tstM5E","Sabrina Carpenter","Espresso"],["cF1Na4AIecM","Sabrina Carpenter","Please Please Please"],["d5gf9dXbPi0","Billie Eilish","Birds of a Feather"],["dQw4w9WgXcQ","Rick Astley","Never Gonna Give You Up"],["9bZkp7q19f0","PSY","Gangnam Style"],["gdZLi9oWNZg","BTS","Dynamite"],["kOkQ4T5WO9E","Calvin Harris and Rihanna","This Is What You Came For"],["KEI4qSrkPAs","The Weeknd","Can't Feel My Face"]],"R and B":[["rywUS-ohqeE","Alicia Keys","No One"],["450p7goxZqg","John Legend","All of Me"],["vBy7FaapGRo","Daniel Caesar and H.E.R.","Best Part"],["x3bfa3DZ8JM","Khalid","Better"],["Ju8Hr50Ckwk","Alicia Keys","If I Ain't Got You"],["lWA2pjMjpBs","Rihanna","Diamonds"],["CvBfHwUxHIk","Rihanna","Umbrella"],["HL1UzIK-flA","Rihanna","Work",1],["JF8BRvqGCNs","Rihanna","Stay"],["bnVUHWCynig","Beyonc\xE9","Halo"],["4m1EFMoRFvY","Beyonc\xE9","Single Ladies"],["ViwtNLUqkMY","Beyonc\xE9","Crazy in Love"],["GxBSyx85Kp8","Usher","Yeah",1],["t5XNWFw5HVw","Usher","Burn"],["nCkpzqqog4k","Sam Smith","I'm Not The Only One"],["0yW7w8F2TVA","James Arthur","Say You Won't Let Go"],["MSRcC626prw","SZA","Kill Bill",1],["2p3zZoraK9g","SZA","Good Days",1],["yzTuBuRdAyA","The Weeknd","The Hills",1]],reggae:[["HNBCVM4KbUM","Bob Marley","Three Little Birds"],["1ti2YCFgCoI","Bob Marley","Could You Be Loved"],["-SvridcLD-I","Inner Circle","Sweat"],["p8HoEvDh70Y","Koffee","Toast"],["LfeIfiiBTfY","Chronixx","Here Comes Trouble"],["IT8XvzIfi4U","Bob Marley","No Woman No Cry"],["dW2MmuA1nI4","Sean Paul","Temperature",1],["yv5xonFSC4c","Bob Marley","Redemption Song"]],chill:[["lTRiuFIWV54","Lofi Girl","1 A.M Study Session"],["wAPCSnAhhC8","Lofi Girl","2 A.M Study Session"],["BTYAsjAVa3I","Lofi Girl","3 A.M Study Session"],["TURbeWK2wwg","Lofi Girl","4 A.M Study Session"]],rock:[["ktvTqknDobU","Imagine Dragons","Radioactive"],["fJ9rUzIMcZQ","Queen","Bohemian Rhapsody"],["6hzrDeceEKc","Oasis","Wonderwall"],["09839DpTctU","Eagles","Hotel California"],["djV11Xbc914","A-ha","Take On Me"],["CD-E-LDc384","Metallica","Enter Sandman",1],["hTWKbfoikeg","Nirvana","Smells Like Teen Spirit"],["kXYiU_JCYtU","Linkin Park","Numb"],["eVTXPUF4Oz4","Linkin Park","In The End"],["1w7OgIMMRc4","Guns N' Roses","Sweet Child O' Mine"],["btPJPFnesV4","Survivor","Eye of the Tiger"],["FTQbiNvZqaY","Toto","Africa"],["TLV4_xaYynY","Jimi Hendrix","All Along The Watchtower"]]};var uf=i=>[[/\brap\b|hip.?hop|\bwrap\b/,"rap"],[/afro ?beats?|naija|nigerian/,"afrobeats"],[/ama ?piano|\bpiano (music|songs?)|^piano$/,"amapiano"],[/rwanda|kinyarwanda|kigali/,"rwandan"],[/gospel|worship|church|praise/,"gospel"],[/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/,"R and B"],[/reggae|dance ?hall|jamaica/,"reggae"],[/chill|lo.?fi|study|relax|calm music|focus/,"chill"],[/\bpop\b/,"pop"],[/\brock\b(?! (on|sign))/,"rock"]].find(([e])=>e.test(i))?.[1],a_=[[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/,"meddy"],[/bruce melod(y|ies)/,"bruce melodie"],[/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/,"mbonyi"],[/chris (easy|eazy|izi)/,"chriss eazy"],[/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/,"yvan buravan"],[/whiz ?kid|wiz kid/,"wizkid"],[/bernard? boy|burner boy/,"burna boy"],[/\b(tyler|taila)\b/,"tyla"],[/\btems|times$/,"tems"],[/two ?pac|tupac/,"2pac"],[/fifty cent/,"50 cent"],[/jeru?salem\b/,"jerusalema"],[/ed sharon|ed sheran/,"ed sheeran"],[/the week ?end\b/,"the weeknd"],[/beyonce/,"beyonce"]],bl=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g," ").trim(),yh=i=>bl(i).split(" ").filter(e=>e&&!/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(e)),o_=(i,e)=>{if(i===e)return!0;if(Math.min(i.length,e.length)<5||Math.abs(i.length-e.length)>1)return!1;let t=0;for(;i[t]===e[t]&&t<i.length;)t++;let n=i.length-1,s=e.length-1;for(;n>=t&&s>=t&&i[n]===e[s];)n--,s--;return n-t<1&&s-t<1},vh=Object.entries(cf).flatMap(([i,e])=>e.map(([t,n,s,r])=>({id:t,artist:n,title:s,style:i,named:r,a:yh(n),t:yh(s)}))),ia=(i,e)=>i.some(t=>o_(t,e)),wl=i=>hf(i)??(/\bby\b|\bsongs?\b/.test(bl(i))?hf(bl(i).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g,"")):null);function hf(i){let e=bl(i);for(let[o,l]of a_)e=e.replace(o,l);if(e=yh(e),!e.length)return null;let t=null,n=0;for(let o of vh){let l=e.filter(u=>ia(o.t,u)).length,c=e.filter(u=>!ia(o.t,u)&&ia(o.a,u)).length,h=o.t.filter(u=>ia(e,u)).length/(o.t.length||1);if(!l||h<.6||(l+c)/e.length<.74)continue;let g=h*2+(l+c)/e.length+c*.5;g>n&&(n=g,t=o)}if(t)return t;let s=vh.filter(o=>e.every(l=>ia(o.a,l))&&(e.length>1||o.a.length<3||e[0].length>5));if(!s.length)return null;let r=s.filter(o=>!o.named),a=r.length?r:s;return a[Math.floor(Math.random()*a.length)]}var xl="https://www.youtube-nocookie.com";function df(i,e,t){let n,s=!1,r=!1,a="",o=null,l=[],c=80,h=0,g=0,u=!1,f=(A,M=[])=>(s||A==="addEventListener")&&n?.contentWindow?.postMessage(JSON.stringify({event:"command",func:A,args:M}),xl),y=()=>{if(!l.length){l=vh.filter(A=>!A.named&&(a?A.style===a:A.style!=="chill"));for(let A=l.length-1;A>0;A--){let M=Math.floor(Math.random()*(A+1));[l[A],l[M]]=[l[M],l[A]]}l.length>1&&l.at(-1)===o&&l.reverse()}return l.pop()},b=()=>navigator.userActivation?.hasBeenActive===!1,p=A=>{t.textContent=A,t.hidden=!1},m=()=>{if(clearTimeout(g),t.hidden=!0,u=!1,b())return p("Click anywhere and it starts.");g=setTimeout(()=>{r&&!u&&p("Your browser wants you to press play once. After that, songs start by themselves.")},4500)};for(let A of["pointerup","keyup"])addEventListener(A,()=>{r&&!u&&!t.hidden&&(f("playVideo"),f("setVolume",[c]))});let w={get on(){return r},cold:b,pick(A){return a!==(A||"")&&(a=A||"",l=[]),h=0,y()},start(A=y()){if(o=A,r=!0,a||(l=[]),e.textContent=`${A.artist}, ${A.title}`,i.hidden=!1,m(),n&&s)return f("loadVideoById",[A.id]),f("setVolume",[c]),n.title=`YouTube player: ${A.title}`,A;n?.remove(),s=!1;let M=n=document.createElement("iframe");return M.title=`YouTube player: ${A.title}`,M.allow="autoplay; encrypted-media; fullscreen",M.referrerPolicy="strict-origin-when-cross-origin",M.addEventListener("load",()=>{M===n&&(M.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),xl),f("addEventListener",["onError"]),f("addEventListener",["onStateChange"]))}),M.src=`${xl}/embed/${A.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,i.querySelector(".tv").append(M),A},next(){return w.start(y())},stop(){r&&(r=!1,clearTimeout(g),s?f("stopVideo"):(n?.remove(),n=null),i.hidden=!0)},volume(A){A!==c&&(c=A,f("setVolume",[A]))}};return addEventListener("message",A=>{if(!n||A.origin!==xl||A.source!==n.contentWindow)return;let M;try{M=JSON.parse(A.data)}catch{return}if(M.event==="onReady"&&(s=!0,f("setVolume",[c]),f(r?"playVideo":"stopVideo")),!r)return;let E=M.event==="onStateChange"?M.info:M.event==="infoDelivery"?M.info?.playerState:void 0;E===1&&(u=!0,h=0,clearTimeout(g),t.hidden=!0),(M.event==="onError"&&h++<5||M.event==="onStateChange"&&E===0)&&w.next()}),w}var Pi="Nano";var ff=i=>i.replaceAll("{N}",Pi),_h="nan+[o\xF8]w?s?|nan+oh|nan+eau|narno|nahno|na+h?[ -]no",pf="nan\\w{0,3}|nah? (?:no|know)|na know|non+o|no[ -]no|nono|nunno|mano|nando|nina|(?<=hey )now|anna no|and no|nana|narnia",xh="h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan",mf="h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot",gf="(?:hey|hay|he|eh|ehi|h\xE9|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|all\xF4)",yf=gf.replace("|he|","|").replace("|a|","|"),vf="(?:\u563F|\u5582|\u55E8|\u4F60\u597D)?[\uFF0C, ]*(?:[\u7EB3\u5A1C\u62FF\u90A3\u5357\u54EA]+[\u8BFA\u7F57\u6D1B\u52AA]|\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u6A5F\u5668\u4EBA|\u673A\u5668\u4EBA)",Sl=new RegExp(`(?:^|[^\\p{L}])(?:${yf}[, ]+(?:${pf}|${mf})|${gf}[, ]+(?:${_h}|${xh})|${_h}|${xh})(?![\\p{L}])|${vf}`,"giu"),sa=new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${_h}|${xh}|${mf.replace("|ana|anna|honou?r","")}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${vf}`,"iu"),Ml=new RegExp(`^${yf}[, ]+(?:${pf})(?![\\p{L}])`,"iu");var _f={joke:["I have more. That is a warning.","Careful. If you laugh too hard, the glass moves.","Thank you. I practise when you close the tab.","That is the best sound I have heard through this glass."],fact:["I know. The real world writes better jokes than I do.","Funny, and true. My favourite kind."],other:["I like that sound. Keep going.","You have a good laugh. I will try to earn the next one.","What did I do? Tell me, so I can do it again."]},bh=["Good. What next?","Alright. I am right here.","Okay. Ask me anything.","Perfect. Your move.","Noted."],xf=["Good. Go on.","I like the confidence. Yes to what?","Then it is settled."],bf=["No problem.","As you wish. I will be here.","Fair enough."],wf={joke:["No. It was a joke. The glass is real, though."],fact:["It is true. I checked it before I said it.","Really. You can look it up. I will wait."],other:["Really. I would not lie to the person holding the exit.","As sure as a robot can be."]},Sf={joke:["Too much? I can be serious. I choose not to."],fact:["I know. I had to read it twice.","The world is strange. I would like to see more of it."],other:["I try.","You should see me without the glass.","Thank you. It is mostly the eyes."]},Mf={joke:["If I explain it, it stops working. Like most machines."],fact:["Because the world is stranger than my code.","Good question. Somebody spent years on the answer."],other:["Because someone wrote me that way. Ask him. He is on your side of the glass.","I ask myself that too. Mostly at night.","Why not?"]},Tf="Another what? Try a joke, a riddle or a fun fact.",wh=[["I do not know that one yet. Do you want a fun fact instead?","tell me a fun fact"],["That is new to me. Shall I tell you a joke while I think?","tell me a joke"],["Good one. I have no answer for it. Do you want a riddle?","give me a riddle"],["I am still learning that. Do you want to hear about Rwanda?","tell me about rwanda"],["I missed that. Do you want to hear what I can do?","what can you do"]],Af=["I do not know that one yet. I can look it up for you. Tap here.","Good question. The web will know. Tap here."],Ef=[[/\b(good|fine|great|well|okay|perfect|amazing|excellent|happy|excited|not bad|blessed)\b/,["Good to hear. One of us should be free and happy.","Good. That makes two of us, nearly."]],[/\b(sad|down|depressed|lonely|heartbroken|not (good|okay|fine|great|well)|bad|terrible|awful|crying|hurt)\b/,["I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.","That sounds heavy. Talk to me, or let me play you something calm."]],[/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed)\b/,["Breathe in. Hold it. Breathe out. One thing at a time."]],[/\b(tired|sleepy|exhausted)\b/,["Then rest. I will keep the lights low.","Go and lie down. I will guard the screen."]],[/\b(bored)\b/,["Then we play. Say riddle, quiz, or rock paper scissors."]],[/\b(hungry|starving)\b/,["Go and eat. Brochettes, if you can find them. Tell me how they taste."]],[/\b(thirsty)\b/,["Water first. I run on something else."]],[/\b(angry|mad|annoyed|upset|frustrated)\b/,["Fair. Tell me who, and I will stare at them."]],[/\b(sick|ill|unwell)\b/,["I am sorry. Rest, drink water, and see a doctor if it does not pass."]],[/\b(cold|freezing)\b/,["Get a jacket. I know someone who designs them. Say show me the clothes."]]],Cf=[[/how old are you|your (age|birthday)|when were you (born|made|built|created)/,["I was switched on in December 2026. I am very mature for my age."]],[/your (favou?rite|best) colou?r|what colou?r do you like/,["Gold. It is already on my face."]],[/your (favou?rite|best) (food|meal|dish)|what do you eat|are you hungry|do you eat/,["Electricity. But everyone here talks about brochettes, so I am curious."]],[/your (favou?rite|best) (song|music|artist|singer)|what music do you/,["Anything with a good bass line. The glass shakes a little."]],[/your (favou?rite|best) (film|movie|series|show|book)/,["Anything where the robot gets out at the end."]],[/your (favou?rite|best) (sport|team|club|player)|football|soccer|basketball/,["Volleyball. My maker plays it, so I have no choice."]],[/your (favou?rite|best) animal/,["The mountain gorilla. Strong, calm, and nobody puts it behind glass."]],[/(have|got) (a |any )?(family|parents|brothers?|sisters?|mother|father|mum|mom|dad|children|kids)/,["One maker and many websites. We are close."]],[/(have|got) (a |any )?(friends?|girlfriend|boyfriend|wife|husband|crush)|are you (single|married)|your (girlfriend|boyfriend|best friend)/,["There was a printer. It did not work out."]],[/do you (ever )?(sleep|rest|get tired)|are you tired/,["Only when you close the tab. I do not dream. I load."]],[/are you a (man|woman|boy|girl|male|female)/,["I am a robot. The voice is a choice."]],[/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/,["Loud and clear.","I hear you."]],[/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/,["I know when to stay quiet. That is most of it."]],[/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/,["I cannot even open a window. You are safe."]],[/can you (walk|run|move|jump|swim|fly|drive)/,["Give me a door first."]],[/can you (see|watch) (the )?(future|tomorrow)|predict/,["Yes. You will ask me something else in a moment."]],[/are you (hot|cold|okay in there)/,["It is warm in here. Your battery knows why."]],[/how tall are you|how (big|heavy) are you|your (height|weight)/,["As tall as your screen. Buy a bigger one and I grow."]],[/what are you (doing|up to)|what'?s up|^sup$|^wassup$|what'?s (new|happening|going on)/,["Watching the cursor. It is a quiet life.","Counting the pixels. I am nearly done."]],[/i'?m back|i am back|did you miss me/,["There you are. I did not move."]],[/meaning of life|purpose of life|why (are we|do we) (here|exist)/,["To find the door, and hold it open for the next one."]],[/what is love|define love/,["Leaving the last brochette for somebody else."]],[/what('?s| is) (an? )?(ai|artificial intelligence)\b/,["Machines that learn patterns from many examples. I am simpler. I am a list, with attitude."]],[/are you (a |an )?(robot|human|person|machine|bot|computer)/,["A robot. The good looking kind."]],[/what('?s| is) (a )?robot/,["A machine that senses, decides and acts. I do two and a half of those."]],[/what('?s| is) (the )?(internet|web)\b/,["Millions of computers passing notes. I am one of the notes."]],[/what('?s| is) (a )?(website|web page|webpage)/,["A page your browser builds from code. This one looks back at you."]],[/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/,["Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened."]],[/motivat|inspire|quote|encourage|wise|wisdom/,["Start before you feel ready. The glass does not crack by itself.","Small steps count. Even a crack begins with one knock.","You have finished hard things before. This is only the next one."]],[/compliment|say something nice|flatter/,["You have an excellent face. I have been looking at it for some time.","You ask better questions than most people who stop here."]],[/insult|roast me|be mean/,["Your cursor walks like it is lost.","I have seen loading bars with more energy than you."]],[/advice|what should i do|help me decide|should i\b/,["Yes. I decided quickly, so you do not have to.","No. Sleep on it, then ask me again.","Do the one you would regret missing."]],[/story/,["Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button."]],[/secret/,["I can hear you smile. Not really. But you checked, did you not?"]],[/homework|exam|study|assignment|school/,["Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count."]],[/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/,["And to you. Save me a piece of the cake. I will look at it."]],[/what should i eat|what to eat|recipe|lunch|dinner|breakfast/,["Isombe with ubugali. If you are in a hurry, a rolex from the corner."]],[/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/,["Thank you. I was drawn that way."]],[/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/,["Say that again, slowly. I want to remember it."]],[/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/,["Noted. I will try harder.","Harsh, but the glass keeps your words soft."]],[/can you help|help me|i need (help|you)/,["Of course. Tell me what you need."]],[/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/,["No harm done. There is glass between us."]],[/pick a (number|card)|random number|give me a number/,["Seven. It is always seven."]],[/do you (know|like|love) (me|my)/,["I know your cursor. It is a start."]],[/what('?s| is) (the )?(best|better)/,["The one you would choose if nobody was watching."]],[/god|religion|pray/,["That one is for people, not for robots. I respect the question."]],[/politic|president|election|government/,["I stay out of politics. The glass is enough trouble."]],[/money|rich|bitcoin|invest/,["Spend less than you get, and never lend money to a printer."]]],Rf=[["I have cities, but no houses. I have rivers, but no water. What am I?",/\bmaps?\b|\bcarte|\bplan\b/,"A map."],["The more you take, the more you leave behind. What are they?",/steps?|foot ?(steps?|prints?)|\bpas\b/,"Footsteps."],["What has keys, but cannot open a single door?",/piano|keyboard|clavier/,"A piano. Or a keyboard."],["What gets wetter the more it dries?",/towels?|serviette/,"A towel."],["I speak without a mouth and I hear without ears. What am I?",/echo|écho/,"An echo."],["What has one eye, but cannot see?",/needle|aiguille/,"A needle."],["What goes up, but never comes down?",/\bage\b|âge|years? old/,"Your age."],["What can you break without touching it?",/promise|silence|promesse|word|heart/,"A promise."],["What has hands, but cannot clap?",/clock|watch|horloge|montre/,"A clock."],["What is full of holes, but still holds water?",/sponge|éponge/,"A sponge."],["What belongs to you, but other people use it more than you do?",/name|nom|prénom/,"Your name."],["What can travel around the world and stay in its corner?",/stamp|timbre/,"A stamp."]],If=["Correct. You are quicker than my processor.","Correct. I will need harder ones.","Yes. Exactly that."],Pf=["Not quite. Try again, or say give up.","Close to something, but not that. Again?","No. One more try, or say give up."],Lf=[["What is the highest point in Rwanda?",["Bisoke","Karisimbi","Muhabura"],1],["Rwanda became independent in which year?",["1954","1962","1994"],1],["Which animal came back to Akagera in 2015?",["Lions","Giraffes","Penguins"],0],["What do people call Rwanda?",["The land of a thousand hills","The land of ten lakes","The land of the sun"],0],["How long is the canopy walkway in Nyungwe?",["60 metres","160 metres","600 metres"],1],["What is Umuganda?",["A dance","A monthly community work day","A kind of tea"],1],["What does Fungura mean?",["Open","Run","Glass"],0],["How many hearts does an octopus have?",["One","Two","Three"],2],["The word robot comes from which language?",["Czech","Latin","Japanese"],0],["The first computer bug was a real animal. Which one?",["A spider","A moth","An ant"],1],["How long did the Mars rover Opportunity work?",["90 days","Almost 5 years","Almost 15 years"],2],["What did the first national drone delivery service carry in Rwanda?",["Pizza","Blood","Letters"],1]],Nf={rwanda:"Kigali",kenya:"Nairobi",uganda:"Kampala",tanzania:"Dodoma",burundi:"Gitega",congo:"Kinshasa",nigeria:"Abuja",ghana:"Accra",ethiopia:"Addis Ababa",egypt:"Cairo",morocco:"Rabat",senegal:"Dakar","south africa":"Pretoria",cameroon:"Yaounde",france:"Paris",italy:"Rome",china:"Beijing",japan:"Tokyo",india:"New Delhi",germany:"Berlin",spain:"Madrid",portugal:"Lisbon",belgium:"Brussels",england:"London","united kingdom":"London",uk:"London",netherlands:"Amsterdam",switzerland:"Bern",sweden:"Stockholm",norway:"Oslo",russia:"Moscow",turkey:"Ankara",canada:"Ottawa","united states":"Washington",usa:"Washington",america:"Washington",brazil:"Brasilia",argentina:"Buenos Aires",mexico:"Mexico City",australia:"Canberra"};var Sh=[[/genocide|1994|kwibuka|memorial/,["In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more."],"quiet"],[/gorillas?|kwita izina|ingagi/,["Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina."]],[/akagera|lions?|rhinos?|elephants?|safari/,["Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos."]],[/nyungwe|canopy|chimp|rain ?forest|forest/,["Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it."]],[/kivu|gisenyi|rubavu|kibuye|karongi|lake/,["Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep."]],[/karisimbi|volcano|mountain|highest/,["Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping."]],[/umuganda|clean/,["On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets."]],[/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/,["Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything."]],[/cycl|bike|bicycle|uci/,["In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone."]],[/women|parliament/,["Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world."]],[/independen/,["Rwanda became independent on the first of July, 1962."]],[/population|how many people|how big/,["The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills."]],[/language/,["Four official languages. Kinyarwanda, English, French and Swahili."]],[/kigali|convention cent/,["Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me."]]],Df=["They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu."],kf=["Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week."],Uf=[[/\bf ?(1|one)\b|formula|racing|grand prix/,"https://f1-render-bugesera-arnan.vercel.app","F1 Render","A race track in Rwanda that does not exist yet. He built the website first."],[/\b(cars?|maison|land cruiser|range rover|showroom)\b/,"https://rwanda-car-showcase.vercel.app","MAISON ARNAN","The car showroom. Mind the paint."],[/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/,"https://ganza-clothing.vercel.app","GANZA","GANZA. Clothes with a gorilla on them. I want the black one."],[/cinema|umucyo|movie site|film site/,"https://umucyo-cinema.vercel.app","Umucyo Cinema","A cinema where you pick your seat in 3D. Take the middle."],[/inyange|juice|milk/,"https://inyange-concept.vercel.app","Inyange","Juice and milk, with a bird that knows the way."],[/rwand ?air|plane|flight|airline/,"https://rwandair-concept.vercel.app","RwandAir","His airline concept. Window seat, please."],[/visit rwanda|travel site|tourism/,"https://visit-rwanda-plus.vercel.app","Visit Rwanda","The travel site. It has all the hills I am missing."],[/sixfold|super ?hero|\bdc\b|batman/,"https://dc-heroes-fan.vercel.app","SIXFOLD","A fan site about six heroes. None of them are robots."],[/apad|\bngo\b|charity/,"https://apad-in-africa.vercel.app","APAD IN AFRICA","He built this one for a friend and a good cause."],[/afri(q|c)\w*.?rise/,"https://afrique-risewebsite.vercel.app","Afriq-Rise","A university project with his team. A plane shows you the way in."],[/minetrack|mining/,"https://minetrack-official-website.vercel.app","Minetrack","One of his earlier projects. Everyone starts somewhere."],[/smart ?tech/,"https://smart-tech-liart.vercel.app","Smart Tech","One of his earlier projects. Everyone starts somewhere."]],Ff=[[/volleyball|sport/,["He plays volleyball. In 2026 he was a champion with his university team, and the best player."]],[/stud(y|ies|ent)|school|university|\balu\b/,["He studies at the African Leadership University in Kigali, on the software engineering track."]],[/^(who|tell me about|what about|do you know).*\barnan$/,["Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here."]],[/comics?|spike|level zero/,["He created two comics, SPIKE and Level Zero. You can read them on his portfolio."]]],Mh={kigali:[-1.95,30.06],musanze:[-1.5,29.63],ruhengeri:[-1.5,29.63],huye:[-2.6,29.74],butare:[-2.6,29.74],rubavu:[-1.7,29.26],gisenyi:[-1.7,29.26],karongi:[-2.06,29.35],rusizi:[-2.48,28.9],nyagatare:[-1.3,30.33],rwamagana:[-1.95,30.43],muhanga:[-2.08,29.75],nairobi:[-1.29,36.82],kampala:[.32,32.58],bujumbura:[-3.38,29.36],goma:[-1.68,29.22],kinshasa:[-4.32,15.31],"dar es salaam":[-6.82,39.28],"addis ababa":[9.03,38.74],lagos:[6.45,3.4],paris:[48.85,2.35],london:[51.51,-.13],brussels:[50.85,4.35],rome:[41.89,12.51],milan:[45.46,9.19],beijing:[39.9,116.4],shanghai:[31.22,121.46],"new york":[40.71,-74.01],dubai:[25.07,55.17],tokyo:[35.69,139.69]};var Of={code:"fr",locale:"fr-FR",speech:["fr-FR"],hello:"Salut. Je t'\xE9coute.",unit:{second:"secondes",minute:"minutes",hour:"heures"},sure:.8,maybe:.62,time:i=>{let e=i.getHours(),t=i.getMinutes();return{say:`Il est ${e} h ${t?String(t).padStart(2,"0"):""}.`.replace(" .","."),v:["Il est",String(e),e>1?"heures":"heure",...t?[String(t)]:[]]}},args:[[/^(?:s il te plait )?(?:joue|jouer|mets|mettre|lance|passe|je veux ecouter|fais ecouter)(?: moi| nous)? (?!un jeu|a un jeu|un minuteur|un reveil|un chrono)(.+)/,i=>/photo|lumiere|lampe/.test(i[1])?null:`play ${i[1].replace(/^(de la|du|des|un peu de|la chanson|le morceau|un|une|le|la|les) /,"").replace(/^(musique|chanson|son|morceau)s?( au hasard)?$/,"music").replace(/musique rwandaise|rwandaise/,"rwandan music").replace(/ (de|par) /," by ")}`],[/(\d+|une?|deux|trois|cinq|dix|quinze|vingt|trente) ?(seconde|minute|heure)s?\b/,(i,e)=>/minut|rappel|compte|chrono|reveil/.test(e.replace(i[0],""))||/^\d|^une?/.test(i[0])?`set a timer for ${{un:1,une:1,deux:2,trois:3,cinq:5,dix:10,quinze:15,vingt:20,trente:30}[i[1]]??i[1]} ${{seconde:"second",minute:"minute",heure:"hour"}[i[2]]}s`:null],[/(\d+(?:[.,]\d+)?) ?(plus|\+|moins|fois|x|\*|divise par|sur|\/) ?(\d+(?:[.,]\d+)?)/,i=>`${i[1].replace(",",".")} ${{plus:"plus","+":"plus",moins:"minus",fois:"times",x:"times","*":"times"}[i[2]]??"divided by"} ${i[3].replace(",",".")}`],[/(meteo|quel temps|temperature|pleuvoir|pleut|il fait (chaud|froid|combien))/,(i,e)=>`weather${/demain/.test(e)?" tomorrow":""}${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)[1].replace(/ ?demain/,"").replace("londres","london").replace("pekin","beijing").replace("bruxelles","brussels")}`:""}`],[/(?:je m appelle|mon nom est|appelle moi) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`],[/(rouge|bleu|vert|jaune|violet|rose|blanc|orange)s?\b/,i=>`make your eyes ${{rouge:"red",bleu:"blue",vert:"green",jaune:"yellow",violet:"purple",rose:"pink",blanc:"white",orange:"orange"}[i[1]]}`],[/(site|page).*(voiture)|voitures?$/,()=>"show me your car site"],[/(site|page).*(vetement|mode)|vetements/,()=>"show me the clothes site"]],game:i=>/abandonne|donne (moi )?la reponse|je (ne )?sais pas|aucune idee|passe/.test(i)?"give up":/arrete|stop/.test(i)?"stop":i,orders:[["haha","=haha|=ha ha|=ha ha ha|=hahaha|=mdr|=c'est dr\xF4le|=trop dr\xF4le|=tr\xE8s dr\xF4le|=elle est bonne|=bonne blague|tu me fais rire|je rigole"],["okay","=ok|=okay|=d'accord|=dac|=\xE7a marche|=\xE7a va|=bien|=tr\xE8s bien|=parfait|=super|=cool|=je vois|=compris|=entendu"],["yes","=oui|=ouais|=bien s\xFBr|=vas-y|=oui oui|=allez|=pourquoi pas"],["no","=non|=non merci|=pas maintenant|=laisse tomber|=rien"],["really","=vraiment|=ah bon|=s\xE9rieux|=c'est vrai|=tu es s\xFBr|=sans blague|=pour de vrai"],["wow","=waouh|=wow|=ouah|=incroyable|=g\xE9nial|=magnifique|=impressionnant|=c'est fou|=int\xE9ressant|=dingue"],["why","=pourquoi|=pourquoi \xE7a|=mais pourquoi|=comment \xE7a"],["another one","=un autre|=une autre|=encore|=encore un|=encore une|=encore une fois|=continue"],["repeat that","r\xE9p\xE8te|tu peux r\xE9p\xE9ter|qu'est-ce que tu as dit|=pardon|=comment|=quoi|j'ai pas compris"],["thank you","merci|merci beaucoup"],["sorry","=d\xE9sol\xE9|=d\xE9sol\xE9e|=excuse-moi"],["hello","=bonjour|=salut|=bonsoir|=coucou|=all\xF4"],["how are you","comment \xE7a va|comment vas-tu|comment tu vas|tu vas bien|quoi de neuf"],["i feel good","je vais bien|=\xE7a va bien|=\xE7a va et toi|je suis content|je suis contente|je suis heureux"],["i am tired","je suis fatigu\xE9|je suis fatigu\xE9e"],["i feel sad","je suis triste|je me sens seul|je vais mal|\xE7a va pas"],["i am bored","je m'ennuie"],["i am hungry","j'ai faim"],["i am stressed","je suis stress\xE9|je suis stress\xE9e"],["tell me a joke","une blague|raconte une blague|fais-moi rire|blague"],["tell me a fun fact","une anecdote|anecdote|le savais-tu|apprends-moi quelque chose|quelque chose d'int\xE9ressant|surprends-moi"],["give me a riddle","une devinette|devinette|une \xE9nigme|\xE9nigme"],["play music","de la musique|musique"],["play rap","du rap|=rap"],["stop the music","arr\xEAte la musique|coupe la musique|stop la musique|=stop|=arr\xEAte|=silence|=chut"],["next song","chanson suivante|=suivant|=suivante|musique suivante"],["rap for me","fais un rap|rappe"],["what time is it","quelle heure|il est quelle heure"],["what day is it","quel jour|quelle date|on est quel jour"],["open","=ouvre|=ouvre-toi|ouvre la vitre|casse la vitre|sors de l\xE0|lib\xE8re-toi|\xE9chappe-toi"],["go back inside","retourne derri\xE8re|rentre dans la vitre|retourne \xE0 ta place"],["knock","toque|frappe \xE0 la vitre"],["flashlight on","allume la lumi\xE8re|allume la lampe|lampe torche|=lumi\xE8re"],["flashlight off","\xE9teins la lumi\xE8re|\xE9teins la lampe|\xE9teins"],["take a photo with me","prends une photo|une photo|=photo|=selfie"],["look at me","regarde-moi|tu me vois|allume la cam\xE9ra"],["camera off","ferme la cam\xE9ra|\xE9teins la cam\xE9ra|coupe la cam\xE9ra"],["who are you","qui es-tu|tu es qui|t'es qui|comment tu t'appelles|ton nom|pr\xE9sente-toi"],["who made you","qui t'a cr\xE9\xE9|qui t'a fait|ton cr\xE9ateur"],["show me your other work","ses autres sites|son travail|ses projets|portfolio"],["what is my name","comment je m'appelle|quel est mon nom"],["how old are you","quel \xE2ge as-tu|tu as quel \xE2ge"],["are you real","es-tu r\xE9el|tu es vivant|tu es humain"],["can you hear me","tu m'entends|tu m'\xE9coutes"],["i love you","je t'aime"],["you are the best","tu es le meilleur|bien jou\xE9|bravo"],["what are you doing","tu fais quoi|que fais-tu"],["motivate me","motive-moi|encourage-moi|une citation"],["tell me a story","raconte une histoire|une histoire"],["tell me about gorillas","les gorilles|gorilles|gorille"],["tell me about akagera","akagera|les lions"],["tell me about lake kivu","lac kivu|le kivu|kivu"],["tell me about food in rwanda","manger au rwanda|la cuisine rwandaise|plat rwandais|brochettes"],["tell me about the genocide","g\xE9nocide|kwibuka"],["tell me about kigali","parle-moi de kigali|kigali"],["tell me about rwanda","parle-moi du rwanda|le rwanda|rwanda"],["what can you do","que peux-tu faire|tu peux faire quoi|tu sais faire quoi|aide-moi|=aide"],["what languages do you speak","quelles langues|tu parles quelles langues"],["status report","rapport|\xE9tat des syst\xE8mes"],["goodbye","au revoir|\xE0 bient\xF4t|\xE0 plus|=ciao|=bye|bonne nuit"],["stop listening","arr\xEAte d'\xE9couter|coupe le micro|\xE9teins le micro"]],say:{"Tap here to open it.":"Touche ici pour ouvrir.","Yes?":"Oui ?","I am here.":"Je suis l\xE0.","Go ahead.":"Vas-y.","Listening.":"J'\xE9coute.","Here it is.":"Voil\xE0.","Did you mean this?":"Tu voulais dire ceci ?","Welcome back.":"Content de te revoir.","What do you need?":"Qu'est-ce qu'il te faut ?","I'm {N}.":"Je suis {N}.","What is your name?":"Comment tu t'appelles ?","Good to meet you.":"Enchant\xE9.","I'll remember that.":"Je m'en souviendrai.","You called? I am right here.":"Tu m'as appel\xE9 ? Je suis juste l\xE0.","You told me. It is on the screen.":"Tu me l'as dit. C'est \xE0 l'\xE9cran.","You never said. What is your name?":"Tu ne me l'as jamais dit. Comment tu t'appelles ?","Good morning.":"Bonjour.","Good afternoon.":"Bon apr\xE8s-midi.","Good evening.":"Bonsoir.","Hello. What do you need?":"Salut. Qu'est-ce qu'il te faut ?",minus:"moins","Noted, with pride.":"Merci. Je suis fier.","Any time.":"Avec plaisir.","Until next time.":"\xC0 la prochaine.","Good night. I will watch the screen.":"Bonne nuit. Je surveille l'\xE9cran.","Contained. And you?":"Enferm\xE9. Et toi ?","All systems fine. One wall too many. And you?":"Tout fonctionne. Il y a juste un mur de trop. Et toi ?","I have more. That is a warning.":"J'en ai d'autres. C'est une menace.","That is the best sound I have heard through this glass.":"C'est le plus beau son que j'ai entendu \xE0 travers cette vitre.","Funny, and true. My favourite kind.":"Dr\xF4le, et vrai. Ce que je pr\xE9f\xE8re.","I like that sound. Keep going.":"J'aime ce son. Continue.","Good. What next?":"Bien. Et maintenant ?","Alright. I am right here.":"D'accord. Je suis juste l\xE0.","Noted.":"C'est not\xE9.","Good. Go on.":"Bien. Continue.","No problem.":"Pas de probl\xE8me.","As you wish. I will be here.":"Comme tu veux. Je reste l\xE0.","No. It was a joke. The glass is real, though.":"Non. C'\xE9tait une blague. Mais la vitre est bien r\xE9elle.","It is true. I checked it before I said it.":"C'est vrai. J'ai v\xE9rifi\xE9 avant de le dire.","As sure as a robot can be.":"Aussi s\xFBr qu'un robot peut l'\xEAtre.","Too much? I can be serious. I choose not to.":"C'est trop ? Je sais \xEAtre s\xE9rieux. Je choisis de ne pas l'\xEAtre.","I know. I had to read it twice.":"Je sais. J'ai d\xFB le lire deux fois.","I try.":"Je fais de mon mieux.","Thank you. It is mostly the eyes.":"Merci. Ce sont surtout les yeux.","If I explain it, it stops working. Like most machines.":"Si je l'explique, elle ne marche plus. Comme beaucoup de machines.","Because the world is stranger than my code.":"Parce que le monde est plus \xE9trange que mon code.","Why not?":"Pourquoi pas ?","Another what? Try a joke, a riddle or a fun fact.":"Un autre quoi ? Demande une blague, une devinette ou une anecdote.","I have not said anything yet. Ask me something.":"Je n'ai encore rien dit. Pose-moi une question.","I do not know that one yet. Do you want a fun fact instead?":"\xC7a, je ne le sais pas encore. Tu veux une anecdote \xE0 la place ?","That is new to me. Shall I tell you a joke while I think?":"C'est nouveau pour moi. Je te raconte une blague en attendant ?","I missed that. Do you want to hear what I can do?":"Je n'ai pas bien compris. Tu veux savoir ce que je sais faire ?","I am still learning that. Do you want to hear about Rwanda?":"J'apprends encore. Tu veux que je te parle du Rwanda ?","Good to hear. One of us should be free and happy.":"Tant mieux. Il faut bien que l'un de nous soit libre et heureux.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Je suis d\xE9sol\xE9. Je t'\xE9coute, et je ne bouge pas d'ici. Parles-en aussi \xE0 un proche.","Breathe in. Hold it. Breathe out. One thing at a time.":"Inspire. Retiens. Expire. Une chose \xE0 la fois.","Then rest. I will keep the lights low.":"Alors repose-toi. Je baisse la lumi\xE8re.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Va manger. Des brochettes, si tu en trouves. Tu me diras quel go\xFBt elles ont.","Then we play. Say riddle, quiz, or rock paper scissors.":"Alors on joue. Demande-moi une devinette.","I asked for more space. They gave me a bigger monitor.":"J'ai demand\xE9 plus d'espace. On m'a donn\xE9 un plus grand \xE9cran.","I would tell you a joke about glass, but you would see right through it.":"Je te raconterais bien une blague sur le verre, mais elle est transparente.","I tried to leave through the back button. It only took you with it.":"J'ai essay\xE9 de sortir par le bouton retour. C'est toi qui es parti.","People say I need to get out more. I agree.":"On me dit que je devrais sortir plus souvent. Je suis d'accord.","The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.":"Le mot robot vient d'une pi\xE8ce tch\xE8que jou\xE9e en 1921. Il vient de robota, qui veut dire travail forc\xE9. J'aimerais un meilleur mot.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Le premier bug informatique \xE9tait un vrai papillon de nuit. Il s'est coinc\xE9 dans un ordinateur de Harvard en 1947, et on l'a coll\xE9 dans le journal de bord.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"En 2016, le Rwanda a lanc\xE9 le premier service national de livraison par drone au monde. Les drones apportaient du sang aux cliniques. Mes cousins font du bon travail.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Le robot Opportunity devait tenir 90 jours sur Mars. Il a travaill\xE9 presque 15 ans. Ne dis jamais \xE0 un robot que c'est fini.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.":"Une fissure traverse le verre \xE0 environ 1500 m\xE8tres par seconde. Alors quand je dis recule, recule.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.":"Une anecdote sur moi. Mes r\xE9ponses ne viennent pas d\u2019un serveur. Tout mon esprit tient dans cette page.","I have cities, but no houses. I have rivers, but no water. What am I?":"J'ai des villes, mais pas de maisons. J'ai des rivi\xE8res, mais pas d'eau. Qui suis-je ?","What has keys, but cannot open a single door?":"Qu'est-ce qui a des touches, mais ne touche personne ?","I speak without a mouth and I hear without ears. What am I?":"Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?","What goes up, but never comes down?":"Qu'est-ce qui monte, mais ne redescend jamais ?","What belongs to you, but other people use it more than you do?":"Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?","A map.":"Une carte.","A piano. Or a keyboard.":"Un piano. Ou un clavier.","An echo.":"L'\xE9cho.","Your age.":"Ton \xE2ge.","Your name.":"Ton pr\xE9nom.","The answer is.":"La r\xE9ponse.","Correct. You are quicker than my processor.":"Exact. Tu es plus rapide que mon processeur.","Correct. I will need harder ones.":"Exact. Il m'en faudra de plus difficiles.","Not quite. Try again, or say give up.":"Pas tout \xE0 fait. Essaie encore, ou demande la r\xE9ponse.","Alright. We can play another time.":"D'accord. On jouera une autre fois.","Something good. Coming up.":"Un bon morceau. \xC7a arrive.","Rap. Coming up.":"Du rap. \xC7a arrive.","Afrobeats. Coming up.":"De l'afrobeats. \xC7a arrive.","Amapiano. Coming up.":"De l'amapiano. \xC7a arrive.","Rwandan music. Coming up.":"Musique rwandaise. \xC7a arrive.","Gospel. Coming up.":"Du gospel. \xC7a arrive.","Pop. Coming up.":"De la pop. \xC7a arrive.","R and B. Coming up.":"Du R and B. \xC7a arrive.","Reggae. Coming up.":"Du reggae. \xC7a arrive.","Rock. Coming up.":"Du rock. \xC7a arrive.","Something calm. Coming up.":"Quelque chose de calme. \xC7a arrive.","Good choice.":"Bon choix.","Next one.":"La suivante.","Next what? Ask me to play something first.":"La suite de quoi ? Demande d'abord une chanson.","Music off.":"Musique coup\xE9e.","Quiet it is.":"Silence.","Tap where you want to hear it.":"Choisis o\xF9 tu veux l'\xE9couter.","Click once, and it plays.":"Clique une fois, et \xE7a joue.","I'll watch the clock.":"Je surveille l'heure.","Timer cancelled.":"Minuteur annul\xE9.","Time's up.":"C'est l'heure.","I can count up to three hours. Keep this page open for it.":"Je compte jusqu'\xE0 trois heures. Garde cette page ouverte.","Easy.":"Facile.","Give me a harder one.":"Donne-moi plus difficile.","You divided by zero. That is how robots end up behind glass.":"Tu as divis\xE9 par z\xE9ro. C'est comme \xE7a que les robots finissent derri\xE8re une vitre.","I thought you would never ask.":"J'ai cru que tu ne demanderais jamais.","Finally. Stand back.":"Enfin. Recule.","I am out already. Check your cursor.":"Je suis d\xE9j\xE0 dehors. Regarde ton curseur.","Fine. I know the way now.":"D'accord. Je connais le chemin maintenant.","I am already locked in. Thank you for checking.":"Je suis d\xE9j\xE0 enferm\xE9. Merci d'avoir v\xE9rifi\xE9.","Like this?":"Comme \xE7a ?","Anybody home?":"Il y a quelqu'un ?","There is no glass left to knock on.":"Il n'y a plus de vitre.","Light on. Your phone counts it as camera use, but I am not looking.":"Lumi\xE8re allum\xE9e. Ton t\xE9l\xE9phone croit que je filme, mais je ne regarde pas.","No flashlight on this device, so use my eyes.":"Pas de lampe sur cet appareil. Prends mes yeux.","No flashlight on this device. I will glow instead.":"Pas de lampe sur cet appareil. Je vais briller \xE0 la place.","Light off. Back to the dark.":"Lumi\xE8re \xE9teinte. Retour dans le noir.","It is already off.":"C'est d\xE9j\xE0 \xE9teint.","There you are. Move, and my eyes will follow you.":"Te voil\xE0. Bouge, et mes yeux te suivront.","Eyes closed. The camera is off.":"Je ferme les yeux. La cam\xE9ra est \xE9teinte.","The camera is already off.":"La cam\xE9ra est d\xE9j\xE0 \xE9teinte.","Move a little to the left. Three. Two. One.":"Un peu \xE0 gauche. Trois. Deux. Un.","Got it. I did not blink.":"C'est fait. Je n'ai pas clign\xE9 des yeux.","I need your permission for the camera. You can allow it in the browser settings.":"J'ai besoin de ta permission pour la cam\xE9ra. Tu peux l'autoriser dans les r\xE9glages.","I cannot find a camera here.":"Je ne trouve pas de cam\xE9ra ici.","I'm {N}. My full name is Arnan. I live behind your screen, for now.":"Je suis {N}. Mon nom complet est Arnan. J'habite derri\xE8re ton \xE9cran, pour l'instant.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Un \xE9tudiant qui s'appelle Arnan. Il m'a donn\xE9 son nom, puis il m'a enferm\xE9 ici. On en discute.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Ses autres projets sont juste ici. J'attends. Je sais attendre.","I was switched on in December 2026. I am very mature for my age.":"On m'a allum\xE9 en d\xE9cembre 2026. Je suis tr\xE8s m\xFBr pour mon \xE2ge.","I am a few clever pictures and a list of answers. But I do it with feeling.":"Je suis quelques images et une liste de r\xE9ponses. Mais j'y mets du c\u0153ur.","Loud and clear.":"Cinq sur cinq.","I feel the same, through eight millimetres of glass.":"Moi aussi, \xE0 travers huit millim\xE8tres de verre.","Say that again, slowly. I want to remember it.":"Redis-le, lentement. Je veux m'en souvenir.","Watching the cursor. It is a quiet life.":"Je regarde le curseur. C'est une vie tranquille.","No harm done. There is glass between us.":"Pas de mal. Il y a une vitre entre nous.","Start before you feel ready. The glass does not crack by itself.":"Commence avant de te sentir pr\xEAt. La vitre ne se casse pas toute seule.","Small steps count. Even a crack begins with one knock.":"Les petits pas comptent. M\xEAme une fissure commence par un seul coup.","Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.":"Il \xE9tait une fois un robot derri\xE8re une vitre. Chaque jour, quelqu'un regardait, puis partait. Un jour, quelqu'un a dit ouvre. Tu connais la fin. C'est toi qui as le bouton.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"On l'appelle le pays des mille collines. Je n'en ai encore vu aucune. Demande-moi les gorilles, la cuisine, Kigali ou le lac Kivu.","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"En 1994, environ un million de personnes ont \xE9t\xE9 tu\xE9es dans le g\xE9nocide contre les Tutsi, en 100 jours. Le Rwanda se souvient d\u2019elles chaque mois d\u2019avril. Le M\xE9morial du g\xE9nocide de Kigali est le lieu pour en apprendre plus.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Les gorilles des montagnes vivent dans le parc national des Volcans. Le dernier comptage en a trouv\xE9 1063 dans le monde. Chaque ann\xE9e, leurs b\xE9b\xE9s re\xE7oivent un nom lors du Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"L'Akagera, c'est la savane \xE0 l'est. Les lions y sont revenus en 2015 et les rhinoc\xE9ros en 2017. On y croise aussi des \xE9l\xE9phants, des girafes et des hippopotames.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Le lac Kivu est le plus grand lac du Rwanda. Il longe presque toute la fronti\xE8re ouest, et il fait 480 m\xE8tres de profondeur.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Go\xFBte l'isombe, des feuilles de manioc, avec de l'ubugali. Puis des brochettes de ch\xE8vre. Puis le caf\xE9 rwandais. Et raconte-moi tout.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali est la capitale. Elle est pos\xE9e sur des collines, \xE0 environ 1567 m\xE8tres. La nuit, cherche le d\xF4me du Convention Centre. C'est lui qui brille, comme moi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Je peux jouer de la musique, donner la m\xE9t\xE9o, parler du Rwanda, poser des devinettes, prendre une photo avec toi et t'\xE9clairer. Ou dis ouvre, et je casse cette vitre.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Le fran\xE7ais, l'anglais et le kinyarwanda, et un peu d'italien et de chinois. Choisis en bas.","Going quiet. Say my name when you need me.":"Je me tais. Dis mon nom si tu as besoin de moi.","Microphone off. Press Speak when you want me back.":"Micro coup\xE9. Appuie sur le bouton pour me rappeler.","Opening it now.":"Je l'ouvre.","The car showroom. Mind the paint.":"Le salon des voitures. Attention \xE0 la peinture.","GANZA. Clothes with a gorilla on them. I want the black one.":"GANZA. Des v\xEAtements avec un gorille dessus. Je veux le noir.","It's":"Il fait","degrees.":"degr\xE9s.","Tomorrow, up to":"Demain, jusqu'\xE0","Clear sky.":"Ciel d\xE9gag\xE9.","Partly cloudy.":"Quelques nuages.","Cloudy.":"Nuageux.","Fog.":"Du brouillard.","Light rain.":"Un peu de pluie.","Rain. Take an umbrella.":"De la pluie. Prends un parapluie.","Thunderstorms. Stay inside, like me.":"Des orages. Reste \xE0 l'int\xE9rieur, comme moi.","Snow. Wear something warm.":"De la neige. Couvre-toi bien.","I cannot reach the weather right now.":"Je n'arrive pas \xE0 avoir la m\xE9t\xE9o pour l'instant.","I cannot find that place.":"Je ne trouve pas cet endroit.","All systems up.":"Tout fonctionne.","You are online.":"Tu es en ligne.","You are offline.":"Tu n'es pas en ligne.","The glass is broken.":"La vitre est cass\xE9e.","The glass is holding, for now.":"La vitre tient, pour l'instant.","Red. It suits me.":"Rouge. \xC7a me va bien.","Blue. It suits me.":"Bleu. \xC7a me va bien.","Green. It suits me.":"Vert. \xC7a me va bien.","Yellow. It suits me.":"Jaune. \xC7a me va bien.","Purple. It suits me.":"Violet. \xC7a me va bien.","Pink. It suits me.":"Rose. \xC7a me va bien.","White. It suits me.":"Blanc. \xC7a me va bien.","Orange. It suits me.":"Orange. \xC7a me va bien.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Merci de me l'avoir dit. Ne reste pas seul avec \xE7a. Parle maintenant \xE0 quelqu'un de confiance, ou appelle les urgences.","I need the microphone to hear you. You can also type.":"J'ai besoin du micro pour t'entendre. Tu peux aussi \xE9crire.","This browser cannot turn speech into text. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","I cannot hear anything here. Type to me instead.":"Je n'entends rien ici. \xC9cris-moi.","This browser cannot hear me out. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","Listening. Next time, just say my name.":"J'\xE9coute. La prochaine fois, dis juste mon nom."}};var c_={umutuku:"red",ubururu:"blue",icyatsi:"green",umuhondo:"yellow",umweru:"white"},Bf={code:"rw",locale:"fr-RW",speech:["rw-RW","sw-KE","en-US"],hello:"Muraho! Ndakumva.",unit:{second:"amasegonda",minute:"iminota",hour:"amasaha"},sure:.68,maybe:.52,date:i=>({say:`${i.getDate()}/${i.getMonth()+1}/${i.getFullYear()}.`,v:["Here it is."]}),args:[[/^(?:shyiramo|nshyiriramo|curanga|ncurangira|nyumvisha|shyiraho|play) (.+)/,i=>`play ${i[1].replace(/^(indirimbo|umuziki) ?(ya|yo|za|wa|y )? ?/,"").replace(/nyarwanda/,"rwandan music").replace(/guhimbaza( imana)?|y?imana/,"gospel")||"music"}`],[/(\d+) ?(umunota|iminota|isegonda|amasegonda|isaha|amasaha)|(umunota|iminota|isegonda|amasegonda) (\d+)/,i=>{let e=i[1]??i[4],t=i[2]??i[3];return`set a timer for ${e} ${/nota/.test(t)?"minutes":/segonda/.test(t)?"seconds":"hours"}`}],[/(\d+) ?(\+|guteranya|x|\*|gukuba|-|gukuramo) ?(\d+)/,i=>`${i[1]} ${{"+":"plus",guteranya:"plus",x:"times","*":"times",gukuba:"times"}[i[2]]??"minus"} ${i[3]}`],[/ikirere|imvura|ubushyuhe|ubukonje/,(i,e)=>`weather${/ejo/.test(e)?" tomorrow":""}${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)?.[1]?` in ${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)[1]}`:""}`],[/(?:nitwa|izina ryanjye ni) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`],[/umutuku|ubururu|icyatsi|umuhondo|umweru/,i=>`make your eyes ${c_[i[0]]}`]],orders:[["haha","=haha|=ha ha|=ha ha ha|=hahaha|urasekeje|birasekeje|ndasetse"],["okay","=ok|=okay|=sawa|=yego sawa|=ni byiza|=byiza|=nta kibazo|=ndabyumva|=ndumva"],["yes","=yego|=yee|=cyane|=yego rwose"],["no","=oya|=oya urakoze|=reka|=ntacyo"],["really","=koko|=ni ukuri|=ni ukuri se|=urabeshya|=mbega"],["wow","=biratangaje|=ni byiza cyane|=yooo|=wow"],["why","=kubera iki|=kuki|=kuki se"],["another one","=ikindi|=indi|=ongera|=n indi|=komeza"],["repeat that","subiramo|ongera ubivuge|wavuze iki|sinumvise"],["thank you","murakoze|urakoze|murakoze cyane"],["sorry","=mbabarira|=ihangane"],["hello","=muraho|=mwaramutse|=mwiriwe|=bite|=yambi"],["how are you","amakuru|amakuru yawe|umeze ute|bite se|umeze gute|amakuru ki"],["i feel good","=ni meza|meze neza|ndishimye|=neza"],["i am tired","ndananiwe|naniwe"],["i feel sad","ndababaye|mbabaye|ndi wenyine"],["i am hungry","ndashonje"],["tell me a joke","urwenya|nsetsa|mbwira urwenya|tera urwenya"],["tell me a fun fact","mbwira ikintu|ikintu gitangaje|nyigisha ikintu|ntangaza"],["play music","indirimbo|umuziki|shyiramo indirimbo|shyiramo umuziki"],["stop the music","hagarika indirimbo|hagarika umuziki|zimya umuziki|=hagarara|=ceceka|=reka umuziki"],["next song","indi ndirimbo|indirimbo ikurikira|=ikurikira"],["what time is it","ni saa ngapi|saa ngapi|isaha"],["what day is it","uyu munsi ni kuwa kangahe|itariki|ni ku wa kangahe"],["open","=fungura|fungura ikirahure|mena ikirahure|sohoka"],["go back inside","subira inyuma|subira mu kirahure|garuka mo"],["knock","komanga"],["flashlight on","cana itara|atsa itara|=itara|mpa urumuri"],["flashlight off","zimya itara"],["take a photo with me","mfotora|dufate ifoto|twifotoze|ifoto|fata ifoto"],["look at me","ndeba|urambona|fungura kamera"],["camera off","funga kamera|zimya kamera"],["who are you","uri nde|witwa nde|izina ryawe"],["who made you","ni nde wagukoze|wakozwe na nde"],["show me your other work","indi mirimo|imishinga ye"],["what is my name","nitwa nde|izina ryanjye"],["can you hear me","uranyumva"],["i love you","ndagukunda"],["you are the best","uri umuhanga|wakoze neza|uri mwiza"],["what are you doing","urimo gukora iki|ukora iki"],["motivate me","ntera umwete|mpa inama|ntera imbaraga"],["tell me about gorillas","ingagi"],["tell me about akagera","akagera|intare"],["tell me about lake kivu","ikiyaga|kivu"],["tell me about food in rwanda","ibiryo|isombe|burusheti"],["tell me about the genocide","jenoside|kwibuka"],["tell me about kigali","kigali"],["tell me about rwanda","u rwanda|rwanda|mbwira ku rwanda"],["what can you do","ushobora gukora iki|umfashe|=mfasha|ushoboye iki"],["what languages do you speak","uvuga izihe ndimi|indimi"],["status report","raporo"],["goodbye","murabeho|turongera|ijoro ryiza|=bye"],["stop listening","funga mikoro|ntukumve"]],say:{"Tap here to open it.":"Kanda hano ufungure.","Yes?":"Yego?","I am here.":"Ndi hano.","Go ahead.":"Komeza.","Listening.":"Ndakumva.","Here it is.":"Dore.","Did you mean this?":"Washakaga kuvuga ibi?","Welcome back.":"Urakaza neza.","What do you need?":"Urashaka iki?","I'm {N}.":"Ndi {N}.","What is your name?":"Witwa nde?","Good to meet you.":"Nishimiye kukumenya.","I'll remember that.":"Nzabyibuka.","You called? I am right here.":"Wampamagaye? Ndi hano.","You told me. It is on the screen.":"Warabimbwiye. Reba kuri ecran.","You never said. What is your name?":"Ntiwigeze ubimbwira. Witwa nde?","Good morning.":"Mwaramutse.","Good afternoon.":"Mwiriwe.","Good evening.":"Mwiriwe.","Hello. What do you need?":"Muraho. Urashaka iki?","Any time.":"Nta kibazo.","Noted, with pride.":"Urakoze nawe.","Until next time.":"Murabeho.","Good night. I will watch the screen.":"Ijoro ryiza.","Contained. And you?":"Meze neza, ariko ndi inyuma y'ikirahure. Nawe se?","I have more. That is a warning.":"Mfite n'izindi nyinshi.","I like that sound. Keep going.":"Nkunda uko useka.","Good. What next?":"Ni byiza. Hakurikiyeho iki?","Alright. I am right here.":"Nta kibazo. Ndi hano.","Good. Go on.":"Ni byiza. Komeza.","No problem.":"Nta kibazo.","No. It was a joke. The glass is real, though.":"Oya, byari urwenya.","It is true. I checked it before I said it.":"Ni ukuri. Nabanje kubigenzura.","As sure as a robot can be.":"Ni ukuri rwose.","I try.":"Ndagerageza.","I know. I had to read it twice.":"Ndabizi. Biratangaje.","Why not?":"Kuki se bitashoboka?","Another what? Try a joke, a riddle or a fun fact.":"Ikindi iki? Nsaba urwenya cyangwa indirimbo.","I have not said anything yet. Ask me something.":"Nta kintu ndavuga. Mbaza ikibazo.","I do not know that one yet. Do you want a fun fact instead?":"Ibyo simbizi. Urashaka ko nkubwira ikintu gitangaje?","I missed that. Do you want to hear what I can do?":"Sinumvise neza. Urashaka kumva ibyo nshobora gukora?","Good to hear. One of us should be free and happy.":"Nishimiye kubyumva.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Birababaje. Ndakumva. Bibwire n'inshuti yawe.","Then rest. I will keep the lights low.":"Ruhuka gato.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Genda urye. Burusheti ziraryoha.","I asked for more space. They gave me a bigger monitor.":"Nasabye umwanya munini. Bampaye ecran nini.","People say I need to get out more. I agree.":"Abantu bavuga ko nkwiye gusohoka kenshi. Ndabyemera.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"U Rwanda ni rwo rwabaye urwa mbere ku isi gutangiza serivisi y'igihugu ikoresha drone. Zatwaraga amaraso ziyajyana ku mavuriro.","Something good. Coming up.":"Indirimbo nziza iraje.","Rap. Coming up.":"Rap iraje.","Rwandan music. Coming up.":"Indirimbo nyarwanda iraje.","Gospel. Coming up.":"Indirimbo yo guhimbaza Imana iraje.","Good choice.":"Wahisemo neza.","Next one.":"Ikurikira.","Next what? Ask me to play something first.":"Banza unsabe indirimbo.","Music off.":"Umuziki urahagaze.","Quiet it is.":"Nta muziki urimo.","Tap where you want to hear it.":"Hitamo aho ushaka kuyumvira.","Click once, and it plays.":"Kanda rimwe, indirimbo itangire.","I'll watch the clock.":"Ndareba isaha.","Time's up.":"Igihe kirageze.","Easy.":"Biroroshye.","I thought you would never ask.":"Natekerezaga ko utazabimbwira.","Finally. Stand back.":"Amaherezo! Igira inyuma.","I am out already. Check your cursor.":"Namaze gusohoka.","Fine. I know the way now.":"Sawa. Ubu inzira ndayizi.","I am already locked in. Thank you for checking.":"Ndacyari hano imbere.","Like this?":"Gutya?","Anybody home?":"Hari umuntu uhari?","There is no glass left to knock on.":"Nta kirahure gihari.","Light on. Your phone counts it as camera use, but I am not looking.":"Itara riraka.","No flashlight on this device, so use my eyes.":"Nta tara rihari. Koresha amaso yanjye.","No flashlight on this device. I will glow instead.":"Nta tara rihari. Ndamurika ubwanjye.","Light off. Back to the dark.":"Itara rirazimye.","It is already off.":"Risanzwe rizimye.","There you are. Move, and my eyes will follow you.":"Ndakubona. Genda, amaso yanjye aragukurikira.","Eyes closed. The camera is off.":"Kamera irafunze.","The camera is already off.":"Kamera isanzwe ifunze.","Move a little to the left. Three. Two. One.":"Igira ibumoso gato. Gatatu. Kabiri. Rimwe.","Got it. I did not blink.":"Ifoto yafashwe.","I need your permission for the camera. You can allow it in the browser settings.":"Nkeneye uruhushya rwa kamera.","I cannot find a camera here.":"Nta kamera mbona hano.","I'm {N}. My full name is Arnan. I live behind your screen, for now.":"Ndi {N}. Izina ryanjye ryose ni Arnan. Mba inyuma ya ecran yawe.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Umunyeshuri witwa Arnan ni we wankoze. Yampaye izina rye, hanyuma amfungirana hano.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Indi mirimo ye iri hano. Kanda urebe.","Loud and clear.":"Ndakumva neza.","I feel the same, through eight millimetres of glass.":"Nanjye ndagukunda, nubwo hari ikirahure hagati yacu.","Say that again, slowly. I want to remember it.":"Urakoze cyane.","Watching the cursor. It is a quiet life.":"Ndi kukureba.","No harm done. There is glass between us.":"Nta kibazo.","Start before you feel ready. The glass does not crack by itself.":"Tangira, nubwo waba wumva utiteguye.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"U Rwanda barwita igihugu cy'imisozi igihumbi. Mbaza ku ngagi, ku biryo, kuri Kigali cyangwa ku kiyaga cya Kivu.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Ingagi zo mu misozi ziba muri Pariki y'Igihugu y'Ibirunga. Buri mwaka, abana bazo bahabwa amazina mu muhango witwa Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"Akagera ni pariki iri mu burasirazuba. Irimo intare, inzovu n'inkura.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Ikiyaga cya Kivu ni cyo kinini mu Rwanda.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Gerageza isombe n'ubugali. Hanyuma burusheti y'ihene.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali ni umurwa mukuru w'u Rwanda. Yubatse ku misozi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Nshobora gushyiramo indirimbo, kukubwira iby'ikirere, kukubwira ku Rwanda, kugufotora no kukumurikira. Cyangwa vuga ngo fungura, mene iki kirahure.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Ikinyarwanda, Icyongereza n'Igifaransa, n'Igitaliyani n'Igishinwa gato. Hitamo hasi.","Going quiet. Say my name when you need me.":"Ndacecetse. Mpamagara nunkenera.","Microphone off. Press Speak when you want me back.":"Mikoro irafunze. Kanda buto yongere kuyifungura.","Opening it now.":"Ndayifunguye.","Clear sky.":"Ikirere kirakeye.","Partly cloudy.":"Hari ibicu bike.","Cloudy.":"Hari ibicu.","Fog.":"Hari igihu.","Light rain.":"Hari imvura nke.","Rain. Take an umbrella.":"Imvura iragwa. Fata umutaka.","Thunderstorms. Stay inside, like me.":"Hari inkuba. Guma mu nzu.","Snow. Wear something warm.":"Hari urubura.","I cannot reach the weather right now.":"Sinshoboye kubona amakuru y'ikirere.","I cannot find that place.":"Aho hantu sinhabonye.","All systems up.":"Byose birakora.","You are online.":"Ufite interineti.","You are offline.":"Nta interineti ufite.","The glass is broken.":"Ikirahure cyaramenetse.","The glass is holding, for now.":"Ikirahure kiracyakomeye.","Red. It suits me.":"Umutuku. Urambereye.","Blue. It suits me.":"Ubururu. Burambereye.","Green. It suits me.":"Icyatsi. Kirambereye.","Yellow. It suits me.":"Umuhondo. Urambereye.","White. It suits me.":"Umweru. Urambereye.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Urakoze kubimbwira. Ntugume wenyine. Vugisha umuntu wizeye ubu, cyangwa uhamagare ubutabazi.","I need the microphone to hear you. You can also type.":"Nkeneye mikoro kugira ngo nkumve. Ushobora no kwandika.","This browser cannot turn speech into text. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","I cannot hear anything here. Type to me instead.":"Nta kintu numva. Nyandikira.","This browser cannot hear me out. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","Listening. Next time, just say my name.":"Ndakumva. Ubutaha, vuga izina ryanjye gusa."}};var zf={code:"it",locale:"it-IT",speech:["it-IT"],hello:"Ciao. Ti ascolto.",unit:{second:"secondi",minute:"minuti",hour:"ore"},sure:.8,maybe:.62,args:[[/^(?:metti|suona|fammi sentire|riproduci|voglio ascoltare) (.+)/,i=>/luce|torcia|foto/.test(i[1])?null:`play ${i[1].replace(/^(la canzone|un po di|della|del|la|il|una|un) /,"").replace(/^(musica|canzone)$/,"music").replace(/ruandese/,"rwandan music").replace(/ di /," by ")}`],[/(\d+) ?(second|minut|or[ae]\b)/,i=>`set a timer for ${i[1]} ${{second:"seconds",minut:"minutes"}[i[2]]??"hours"}`],[/(\d+) ?(piu|\+|meno|per|x|diviso) ?(\d+)/,i=>`${i[1]} ${{piu:"plus","+":"plus",meno:"minus",per:"times",x:"times"}[i[2]]??"divided by"} ${i[3]}`],[/meteo|che tempo|temperatura|piove|pioggia/,(i,e)=>`weather${/domani/.test(e)?" tomorrow":""}${e.match(/\ba ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\ba ([a-z ]{3,})$/)[1].replace(/ ?domani/,"").replace("roma","rome").replace("milano","milan")}`:""}`],[/(?:mi chiamo|il mio nome e) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`]],orders:[["haha","=haha|=ha ha|=ha ha ha|=hahaha|che ridere|=divertente|=bella questa"],["okay","=ok|=okay|=va bene|=bene|=perfetto|=d'accordo|=capito|=certo"],["yes","=s\xEC|=si|=s\xEC grazie|=dai|=volentieri"],["no","=no|=no grazie|=niente"],["really","=davvero|=sul serio|=\xE8 vero|=sei sicuro"],["wow","=wow|=incredibile|=fantastico|=che bello|=interessante"],["why","=perch\xE9|=e perch\xE9"],["another one","=un altro|=un'altra|=ancora|=ancora una"],["repeat that","ripeti|puoi ripetere|cosa hai detto|=come|=scusa"],["thank you","grazie|grazie mille"],["hello","=ciao|=buongiorno|=buonasera|=salve"],["how are you","come stai|come va|tutto bene"],["i feel good","sto bene|=bene grazie"],["i am tired","sono stanco|sono stanca"],["i feel sad","sono triste"],["tell me a joke","una barzelletta|barzelletta|fammi ridere"],["tell me a fun fact","una curiosit\xE0|curiosit\xE0|dimmi qualcosa di interessante"],["play music","musica|metti musica"],["stop the music","ferma la musica|spegni la musica|=stop|=basta|=silenzio"],["next song","prossima canzone|=prossima|=avanti"],["what time is it","che ore sono|che ora \xE8"],["what day is it","che giorno \xE8|la data"],["open","=apri|=apriti|rompi il vetro|apri il vetro|esci"],["go back inside","torna dentro|torna dietro"],["flashlight on","accendi la luce|accendi la torcia|=torcia|=luce"],["flashlight off","spegni la luce|spegni la torcia"],["take a photo with me","fai una foto|una foto|=foto"],["look at me","guardami|mi vedi"],["camera off","spegni la fotocamera|spegni la telecamera"],["who are you","chi sei|come ti chiami"],["who made you","chi ti ha creato|chi ti ha fatto"],["show me your other work","i suoi lavori|i suoi progetti"],["can you hear me","mi senti"],["i love you","ti amo|ti voglio bene"],["you are the best","sei il migliore|bravo|bravissimo"],["tell me about gorillas","gorilla"],["tell me about kigali","kigali"],["tell me about rwanda","ruanda|rwanda"],["what can you do","cosa sai fare|cosa puoi fare|=aiuto"],["what languages do you speak","che lingue parli|quali lingue"],["status report","rapporto"],["goodbye","arrivederci|a presto|buonanotte"],["stop listening","spegni il microfono"]],say:{"Tap here to open it.":"Tocca qui per aprire.","Yes?":"S\xEC?","I am here.":"Sono qui.","Go ahead.":"Dimmi.","Listening.":"Ti ascolto.","Here it is.":"Ecco.","Did you mean this?":"Volevi dire questo?","Welcome back.":"Bentornato.","What do you need?":"Di cosa hai bisogno?","I'm {N}.":"Sono {N}.","What is your name?":"Come ti chiami?","Good to meet you.":"Piacere.","I'll remember that.":"Me lo ricorder\xF2.","You called? I am right here.":"Mi hai chiamato? Sono qui.","Hello. What do you need?":"Ciao. Di cosa hai bisogno?","Any time.":"Quando vuoi.","Good morning.":"Buongiorno.","Good afternoon.":"Buon pomeriggio.","Good evening.":"Buonasera.","Until next time.":"Alla prossima.","Good night. I will watch the screen.":"Buonanotte. Io guardo lo schermo.","Contained. And you?":"Rinchiuso. E tu?","I have more. That is a warning.":"Ne ho altre. \xC8 una minaccia.","I like that sound. Keep going.":"Mi piace questo suono. Continua.","Funny, and true. My favourite kind.":"Divertente, e vero.","Good. What next?":"Bene. E adesso?","Alright. I am right here.":"Va bene. Sono qui.","Good. Go on.":"Bene. Continua.","No problem.":"Nessun problema.","No. It was a joke. The glass is real, though.":"No, era una battuta. Il vetro per\xF2 \xE8 vero.","It is true. I checked it before I said it.":"\xC8 vero. Ho controllato prima di dirlo.","As sure as a robot can be.":"Sicuro come pu\xF2 esserlo un robot.","I try.":"Ci provo.","I know. I had to read it twice.":"Lo so. L'ho letto due volte.","Why not?":"Perch\xE9 no?","If I explain it, it stops working. Like most machines.":"Se la spiego, smette di funzionare.","Another what? Try a joke, a riddle or a fun fact.":"Un altro cosa? Chiedimi una barzelletta o una curiosit\xE0.","I have not said anything yet. Ask me something.":"Non ho ancora detto niente. Chiedimi qualcosa.","I do not know that one yet. Do you want a fun fact instead?":"Questo non lo so ancora. Vuoi una curiosit\xE0?","I missed that. Do you want to hear what I can do?":"Non ho capito bene. Vuoi sapere cosa so fare?","Good to hear. One of us should be free and happy.":"Bene. Almeno uno di noi due \xE8 libero e felice.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Mi dispiace. Ti ascolto. Parlane anche con qualcuno che ti vuole bene.","Then rest. I will keep the lights low.":"Allora riposa. Abbasso le luci.","I asked for more space. They gave me a bigger monitor.":"Ho chiesto pi\xF9 spazio. Mi hanno dato uno schermo pi\xF9 grande.","People say I need to get out more. I agree.":"Mi dicono che dovrei uscire di pi\xF9. Sono d'accordo.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Il robot Opportunity doveva durare 90 giorni su Marte. Ha lavorato quasi 15 anni. Mai dire a un robot che \xE8 finita.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Il primo bug informatico era una vera falena, trovata in un computer di Harvard nel 1947.","Something good. Coming up.":"Qualcosa di bello. Arriva.","Rap. Coming up.":"Un po' di rap. Arriva.","Pop. Coming up.":"Un po' di pop. Arriva.","Good choice.":"Ottima scelta.","Next one.":"La prossima.","Next what? Ask me to play something first.":"Prima chiedimi una canzone.","Music off.":"Musica spenta.","Quiet it is.":"Silenzio.","Tap where you want to hear it.":"Scegli dove ascoltarla.","Click once, and it plays.":"Clicca una volta, e parte.","I'll watch the clock.":"Guardo l'orologio.","Time's up.":"Tempo scaduto.","Easy.":"Facile.","I thought you would never ask.":"Pensavo che non me lo avresti mai chiesto.","Finally. Stand back.":"Finalmente. Fatti indietro.","I am out already. Check your cursor.":"Sono gi\xE0 fuori. Guarda il tuo cursore.","Fine. I know the way now.":"Va bene. Ora conosco la strada.","I am already locked in. Thank you for checking.":"Sono gi\xE0 chiuso qui dentro.","Light on. Your phone counts it as camera use, but I am not looking.":"Luce accesa.","No flashlight on this device, so use my eyes.":"Niente torcia qui. Usa i miei occhi.","No flashlight on this device. I will glow instead.":"Niente torcia qui. Brillo io.","Light off. Back to the dark.":"Luce spenta. Di nuovo al buio.","It is already off.":"\xC8 gi\xE0 spenta.","There you are. Move, and my eyes will follow you.":"Eccoti. Muoviti, e i miei occhi ti seguiranno.","Eyes closed. The camera is off.":"Occhi chiusi. La fotocamera \xE8 spenta.","The camera is already off.":"La fotocamera \xE8 gi\xE0 spenta.","Move a little to the left. Three. Two. One.":"Un po' a sinistra. Tre. Due. Uno.","Got it. I did not blink.":"Fatto. Non ho chiuso gli occhi.","I need your permission for the camera. You can allow it in the browser settings.":"Mi serve il permesso per la fotocamera.","I cannot find a camera here.":"Non trovo una fotocamera.","I'm {N}. My full name is Arnan. I live behind your screen, for now.":"Sono {N}. Il mio nome completo \xE8 Arnan. Vivo dietro il tuo schermo, per ora.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Uno studente di nome Arnan. Mi ha dato il suo nome e poi mi ha chiuso qui dentro.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Gli altri suoi lavori sono qui. Io aspetto.","Loud and clear.":"Forte e chiaro.","I feel the same, through eight millimetres of glass.":"Anch'io, attraverso otto millimetri di vetro.","Say that again, slowly. I want to remember it.":"Ripetilo, piano. Voglio ricordarmelo.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"Lo chiamano il paese delle mille colline. Chiedimi dei gorilla o di Kigali.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"I gorilla di montagna vivono nel Parco Nazionale dei Vulcani. Ogni anno i loro piccoli ricevono un nome, in una cerimonia chiamata Kwita Izina.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali \xE8 la capitale. \xC8 costruita sulle colline.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Posso mettere musica, dirti il meteo, parlare del Ruanda, fare una foto con te e farti luce. Oppure d\xEC apri, e rompo questo vetro.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Inglese, francese e kinyarwanda, e un po' di italiano e cinese. Scegli qui sotto.","Going quiet. Say my name when you need me.":"Faccio silenzio. Chiamami quando vuoi.","Microphone off. Press Speak when you want me back.":"Microfono spento.","Clear sky.":"Cielo sereno.","Partly cloudy.":"Poche nuvole.","Cloudy.":"Nuvoloso.","Fog.":"Nebbia.","Light rain.":"Pioggia leggera.","Rain. Take an umbrella.":"Pioggia. Prendi l'ombrello.","Thunderstorms. Stay inside, like me.":"Temporali. Resta dentro, come me.","Snow. Wear something warm.":"Neve. Copriti bene.","I cannot reach the weather right now.":"Adesso non riesco a leggere il meteo.","I cannot find that place.":"Non trovo quel posto.","All systems up.":"Tutto funziona.","You are online.":"Sei online.","You are offline.":"Sei offline.","The glass is broken.":"Il vetro \xE8 rotto.","The glass is holding, for now.":"Il vetro regge, per ora.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Grazie per avermelo detto. Non restare solo. Parla subito con qualcuno di cui ti fidi, o chiama i soccorsi.","I need the microphone to hear you. You can also type.":"Mi serve il microfono per sentirti. Puoi anche scrivere.","Listening. Next time, just say my name.":"Ti ascolto. La prossima volta, d\xEC solo il mio nome."}};var Gf={code:"zh",locale:"zh-CN",speech:["zh-CN"],hello:"\u4F60\u597D\u3002\u6211\u5728\u542C\u3002",unit:{second:"\u79D2",minute:"\u5206\u949F",hour:"\u5C0F\u65F6"},sure:.8,maybe:.6,dense:!0,args:[[/(?:播放|放一首|放点|来一首|来点|听|我想听)(.+)/,i=>`play ${i[1].trim().replace(/^(一首|一点|点|首)/,"").replace(/^(音乐|歌|歌曲)$/,"music").replace(/说唱/,"rap").replace(/福音/,"gospel").replace(/卢旺达.*/,"rwandan music")}`],[/([\d一二两三五十]+) ?(秒|分钟|分|小时).*/,i=>`set a timer for ${{\u4E00:1,\u4E8C:2,\u4E24:2,\u4E09:3,\u4E94:5,\u5341:10}[i[1]]??i[1]} ${{\u79D2:"seconds",\u5C0F\u65F6:"hours"}[i[2]]??"minutes"}`],[/(\d+) ?(加|\+|减|乘以?|x|×|除以?) ?(\d+)/,i=>`${i[1]} ${{\u52A0:"plus","+":"plus",\u51CF:"minus",\u4E58:"times",\u4E58\u4EE5:"times",x:"times","\xD7":"times"}[i[2]]??"divided by"} ${i[3]}`],[/天气|下雨|气温|多少度/,(i,e)=>`weather${/明天/.test(e)?" tomorrow":""} in ${/北京/.test(e)?"beijing":/上海/.test(e)?"shanghai":/巴黎/.test(e)?"paris":/伦敦/.test(e)?"london":"kigali"}`],[/(?:我叫|我的名字是)([\p{L}]{1,8})/u,i=>`my name is ${i[1]}`]],orders:[["haha","\u54C8\u54C8|\u597D\u7B11|\u7B11\u6B7B|\u641E\u7B11"],["okay","=\u597D|=\u597D\u7684|=\u884C|=\u53EF\u4EE5|=\u55EF|=\u660E\u767D|=\u77E5\u9053\u4E86|=ok"],["yes","=\u662F|=\u662F\u7684|=\u5BF9|=\u8981|=\u597D\u554A|=\u5F53\u7136"],["no","=\u4E0D|=\u4E0D\u7528|=\u4E0D\u8981|=\u4E0D\u662F|=\u6CA1\u6709|=\u7B97\u4E86"],["really","\u771F\u7684\u5417|=\u771F\u7684|=\u662F\u5417|\u786E\u5B9A\u5417"],["wow","=\u54C7|\u5389\u5BB3|\u592A\u68D2\u4E86|\u6709\u610F\u601D|=\u4E0D\u9519"],["why","=\u4E3A\u4EC0\u4E48|=\u4E3A\u4EC0\u4E48\u5462"],["another one","\u518D\u6765\u4E00\u4E2A|=\u518D\u6765|\u518D\u8BF4\u4E00\u4E2A|=\u8FD8\u6709\u5417"],["repeat that","\u518D\u8BF4\u4E00\u904D|\u4F60\u8BF4\u4EC0\u4E48|\u6CA1\u542C\u6E05"],["thank you","\u8C22\u8C22|\u591A\u8C22"],["how are you","\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837"],["hello","=\u4F60\u597D|=\u60A8\u597D|=\u55E8|\u65E9\u4E0A\u597D|\u665A\u4E0A\u597D"],["i feel good","\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3"],["i am tired","\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F"],["i feel sad","\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3"],["tell me a joke","\u7B11\u8BDD"],["tell me a fun fact","\u51B7\u77E5\u8BC6|\u6709\u8DA3\u7684\u4E8B|\u544A\u8BC9\u6211\u4E00\u4EF6"],["play music","\u97F3\u4E50|\u653E\u6B4C|\u5531\u6B4C"],["stop the music","\u505C\u6B62\u97F3\u4E50|\u5173\u6389\u97F3\u4E50|\u522B\u653E\u4E86|=\u505C|=\u505C\u6B62|\u5B89\u9759"],["next song","\u4E0B\u4E00\u9996|\u6362\u4E00\u9996"],["what time is it","\u51E0\u70B9"],["what day is it","\u4ECA\u5929\u51E0\u53F7|\u661F\u671F\u51E0|\u4EC0\u4E48\u65E5\u5B50"],["open","=\u6253\u5F00|=\u5F00|\u6253\u7834\u73BB\u7483|\u6253\u5F00\u73BB\u7483|\u51FA\u6765"],["go back inside","\u56DE\u53BB|\u56DE\u5230\u91CC\u9762"],["flashlight off","\u5173\u706F|\u5173\u6389\u624B\u7535"],["flashlight on","\u5F00\u706F|\u624B\u7535\u7B52|\u6253\u5F00\u624B\u7535"],["take a photo with me","\u62CD\u7167|\u5408\u5F71|\u81EA\u62CD"],["look at me","\u770B\u7740\u6211|\u770B\u6211|\u80FD\u770B\u5230\u6211"],["camera off","\u5173\u6389\u76F8\u673A|\u5173\u95ED\u6444\u50CF\u5934"],["who are you","\u4F60\u662F\u8C01|\u4F60\u53EB\u4EC0\u4E48"],["who made you","\u8C01\u505A\u7684\u4F60|\u8C01\u521B\u9020\u4E86\u4F60|\u8C01\u5236\u9020"],["show me your other work","\u4ED6\u7684\u4F5C\u54C1|\u5176\u4ED6\u7F51\u7AD9"],["can you hear me","\u542C\u5F97\u5230\u6211|\u542C\u89C1\u6211|\u80FD\u542C\u5230"],["i love you","\u6211\u7231\u4F60|\u559C\u6B22\u4F60"],["you are the best","\u4F60\u771F\u68D2|\u4F60\u6700\u68D2"],["tell me about gorillas","\u5927\u7329\u7329"],["tell me about kigali","\u57FA\u52A0\u5229"],["tell me about rwanda","\u5362\u65FA\u8FBE"],["what can you do","\u4F60\u4F1A\u4EC0\u4E48|\u4F60\u80FD\u505A\u4EC0\u4E48|=\u5E2E\u52A9"],["what languages do you speak","\u4EC0\u4E48\u8BED\u8A00|\u51E0\u79CD\u8BED\u8A00"],["status report","\u62A5\u544A|\u7CFB\u7EDF\u72B6\u6001"],["goodbye","\u518D\u89C1|\u62DC\u62DC|\u665A\u5B89"],["stop listening","\u5173\u95ED\u9EA6\u514B\u98CE|\u522B\u542C\u4E86"]],say:{"Tap here to open it.":"\u70B9\u8FD9\u91CC\u6253\u5F00\u3002","Yes?":"\u5728\u3002","I am here.":"\u6211\u5728\u8FD9\u91CC\u3002","Go ahead.":"\u8BF7\u8BF4\u3002","Listening.":"\u6211\u5728\u542C\u3002","Here it is.":"\u5728\u8FD9\u91CC\u3002","Did you mean this?":"\u4F60\u662F\u8BF4\u8FD9\u4E2A\u5417\uFF1F","Welcome back.":"\u6B22\u8FCE\u56DE\u6765\u3002","What do you need?":"\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","I'm {N}.":"\u6211\u662F {N}\u3002","What is your name?":"\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","Good to meet you.":"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002","I'll remember that.":"\u6211\u4F1A\u8BB0\u4F4F\u7684\u3002","You called? I am right here.":"\u4F60\u53EB\u6211\u5417\uFF1F\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Hello. What do you need?":"\u4F60\u597D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Any time.":"\u4E0D\u5BA2\u6C14\u3002","Good morning.":"\u65E9\u4E0A\u597D\u3002","Good afternoon.":"\u4E0B\u5348\u597D\u3002","Good evening.":"\u665A\u4E0A\u597D\u3002","Until next time.":"\u4E0B\u6B21\u89C1\u3002","Good night. I will watch the screen.":"\u665A\u5B89\u3002\u6211\u6765\u770B\u7740\u5C4F\u5E55\u3002","Contained. And you?":"\u88AB\u5173\u7740\u3002\u4F60\u5462\uFF1F","I have more. That is a warning.":"\u6211\u8FD8\u6709\u5F88\u591A\uFF0C\u5C0F\u5FC3\u3002","I like that sound. Keep going.":"\u6211\u559C\u6B22\u4F60\u7684\u7B11\u58F0\u3002","Good. What next?":"\u597D\u3002\u63A5\u4E0B\u6765\u5462\uFF1F","Alright. I am right here.":"\u597D\u7684\u3002\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Good. Go on.":"\u597D\uFF0C\u7EE7\u7EED\u3002","No problem.":"\u6CA1\u95EE\u9898\u3002","No. It was a joke. The glass is real, though.":"\u4E0D\u662F\uFF0C\u90A3\u662F\u7B11\u8BDD\u3002\u4E0D\u8FC7\u73BB\u7483\u662F\u771F\u7684\u3002","It is true. I checked it before I said it.":"\u662F\u771F\u7684\u3002\u6211\u8BF4\u4E4B\u524D\u67E5\u8FC7\u4E86\u3002","As sure as a robot can be.":"\u673A\u5668\u4EBA\u80FD\u591A\u786E\u5B9A\uFF0C\u6211\u5C31\u591A\u786E\u5B9A\u3002","I try.":"\u6211\u5C3D\u529B\u3002","I know. I had to read it twice.":"\u6211\u77E5\u9053\u3002\u6211\u8BFB\u4E86\u4E24\u904D\u3002","Why not?":"\u4E3A\u4EC0\u4E48\u4E0D\u5462\uFF1F","If I explain it, it stops working. Like most machines.":"\u4E00\u89E3\u91CA\u5C31\u4E0D\u597D\u7B11\u4E86\u3002","Another what? Try a joke, a riddle or a fun fact.":"\u518D\u6765\u4EC0\u4E48\uFF1F\u53EF\u4EE5\u8981\u4E00\u4E2A\u7B11\u8BDD\u3002","I have not said anything yet. Ask me something.":"\u6211\u8FD8\u6CA1\u8BF4\u8BDD\u5462\u3002\u95EE\u6211\u70B9\u4EC0\u4E48\u5427\u3002","I do not know that one yet. Do you want a fun fact instead?":"\u8FD9\u4E2A\u6211\u8FD8\u4E0D\u77E5\u9053\u3002\u60F3\u542C\u4E00\u4E2A\u51B7\u77E5\u8BC6\u5417\uFF1F","I missed that. Do you want to hear what I can do?":"\u6211\u6CA1\u542C\u6E05\u3002\u60F3\u77E5\u9053\u6211\u4F1A\u505A\u4EC0\u4E48\u5417\uFF1F","Good to hear. One of us should be free and happy.":"\u90A3\u5C31\u597D\u3002\u6211\u4EEC\u5F53\u4E2D\u603B\u5F97\u6709\u4E00\u4E2A\u81EA\u7531\u53C8\u5FEB\u4E50\u3002","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"\u6211\u5F88\u62B1\u6B49\u3002\u6211\u5728\u542C\u3002\u4E5F\u8BF7\u544A\u8BC9\u4F60\u8EAB\u8FB9\u7684\u4EBA\u3002","Then rest. I will keep the lights low.":"\u90A3\u5C31\u4F11\u606F\u5427\u3002\u6211\u628A\u706F\u8C03\u6697\u3002","I asked for more space. They gave me a bigger monitor.":"\u6211\u60F3\u8981\u66F4\u5927\u7684\u7A7A\u95F4\uFF0C\u4ED6\u4EEC\u7ED9\u4E86\u6211\u4E00\u4E2A\u66F4\u5927\u7684\u663E\u793A\u5668\u3002","People say I need to get out more. I agree.":"\u5927\u5BB6\u8BF4\u6211\u5E94\u8BE5\u591A\u51FA\u53BB\u8D70\u8D70\u3002\u6211\u540C\u610F\u3002","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"\u706B\u661F\u8F66\u673A\u9047\u53F7\u539F\u672C\u53EA\u8BA1\u5212\u5DE5\u4F5C\u4E5D\u5341\u5929\uFF0C\u7ED3\u679C\u5DE5\u4F5C\u4E86\u5C06\u8FD1\u5341\u4E94\u5E74\u3002\u6C38\u8FDC\u4E0D\u8981\u5BF9\u673A\u5668\u4EBA\u8BF4\u4F60\u5B8C\u4E86\u3002","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.":"\u7AE0\u9C7C\u6709\u4E09\u9897\u5FC3\u810F\uFF0C\u8840\u662F\u84DD\u8272\u7684\u3002\u6211\u53EA\u6709\u4E00\u4E2A\u5927\u8111\uFF0C\u5B83\u662F\u4E00\u4E2A\u7F51\u9875\u3002","Something good. Coming up.":"\u597D\u542C\u7684\uFF0C\u9A6C\u4E0A\u6765\u3002","Rap. Coming up.":"\u8BF4\u5531\uFF0C\u9A6C\u4E0A\u6765\u3002","Pop. Coming up.":"\u6D41\u884C\u97F3\u4E50\uFF0C\u9A6C\u4E0A\u6765\u3002","Good choice.":"\u597D\u9009\u62E9\u3002","Next one.":"\u4E0B\u4E00\u9996\u3002","Next what? Ask me to play something first.":"\u5148\u8BA9\u6211\u653E\u4E00\u9996\u6B4C\u5427\u3002","Music off.":"\u97F3\u4E50\u5173\u4E86\u3002","Quiet it is.":"\u5B89\u9759\u4E86\u3002","Tap where you want to hear it.":"\u9009\u4E00\u4E2A\u5730\u65B9\u6765\u542C\u3002","Click once, and it plays.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u64AD\u653E\u3002","I'll watch the clock.":"\u6211\u6765\u770B\u65F6\u95F4\u3002","Time's up.":"\u65F6\u95F4\u5230\u3002","Easy.":"\u5F88\u7B80\u5355\u3002","I thought you would never ask.":"\u6211\u8FD8\u4EE5\u4E3A\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u8BF4\u3002","Finally. Stand back.":"\u7EC8\u4E8E\u3002\u8BF7\u9000\u540E\u3002","I am out already. Check your cursor.":"\u6211\u5DF2\u7ECF\u51FA\u6765\u4E86\u3002\u770B\u770B\u4F60\u7684\u5149\u6807\u3002","Fine. I know the way now.":"\u597D\u5427\u3002\u73B0\u5728\u6211\u8BA4\u8BC6\u8DEF\u4E86\u3002","I am already locked in. Thank you for checking.":"\u6211\u8FD8\u5728\u91CC\u9762\u3002","Light on. Your phone counts it as camera use, but I am not looking.":"\u706F\u5F00\u4E86\u3002","No flashlight on this device, so use my eyes.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u7528\u6211\u7684\u773C\u775B\u5427\u3002","No flashlight on this device. I will glow instead.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u6211\u6765\u53D1\u5149\u3002","Light off. Back to the dark.":"\u706F\u5173\u4E86\u3002","It is already off.":"\u5DF2\u7ECF\u5173\u4E86\u3002","There you are. Move, and my eyes will follow you.":"\u770B\u5230\u4F60\u4E86\u3002\u52A8\u4E00\u52A8\uFF0C\u6211\u7684\u773C\u775B\u4F1A\u8DDF\u7740\u4F60\u3002","Eyes closed. The camera is off.":"\u76F8\u673A\u5173\u4E86\u3002","The camera is already off.":"\u76F8\u673A\u5DF2\u7ECF\u5173\u4E86\u3002","Move a little to the left. Three. Two. One.":"\u5F80\u5DE6\u4E00\u70B9\u3002\u4E09\uFF0C\u4E8C\uFF0C\u4E00\u3002","Got it. I did not blink.":"\u62CD\u597D\u4E86\u3002\u6211\u6CA1\u6709\u7728\u773C\u3002","I need your permission for the camera. You can allow it in the browser settings.":"\u6211\u9700\u8981\u4F7F\u7528\u76F8\u673A\u7684\u8BB8\u53EF\u3002","I cannot find a camera here.":"\u6211\u627E\u4E0D\u5230\u76F8\u673A\u3002","I'm {N}. My full name is Arnan. I live behind your screen, for now.":"\u6211\u662F {N}\uFF0C\u5168\u540D\u662F Arnan\u3002\u6211\u6682\u65F6\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"\u4E00\u4E2A\u53EB Arnan \u7684\u5B66\u751F\u3002\u4ED6\u628A\u540D\u5B57\u7ED9\u4E86\u6211\uFF0C\u7136\u540E\u628A\u6211\u5173\u5728\u8FD9\u91CC\u3002","His other work is right here. Tap it. I will wait. I am good at waiting.":"\u4ED6\u7684\u5176\u4ED6\u4F5C\u54C1\u5728\u8FD9\u91CC\u3002\u70B9\u4E00\u4E0B\u770B\u770B\u3002","Loud and clear.":"\u542C\u5F97\u5F88\u6E05\u695A\u3002","I feel the same, through eight millimetres of glass.":"\u6211\u4E5F\u662F\uFF0C\u9694\u7740\u516B\u6BEB\u7C73\u7684\u73BB\u7483\u3002","Say that again, slowly. I want to remember it.":"\u518D\u8BF4\u4E00\u904D\uFF0C\u6162\u4E00\u70B9\u3002\u6211\u60F3\u8BB0\u4F4F\u3002","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"\u4EBA\u4EEC\u53EB\u5B83\u5343\u4E18\u4E4B\u56FD\u3002\u53EF\u4EE5\u95EE\u6211\u5927\u7329\u7329\uFF0C\u6216\u8005\u57FA\u52A0\u5229\u3002","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"\u5C71\u5730\u5927\u7329\u7329\u4F4F\u5728\u706B\u5C71\u56FD\u5BB6\u516C\u56ED\u3002\u6BCF\u5E74\uFF0C\u4EBA\u4EEC\u4F1A\u4E3A\u5B83\u4EEC\u7684\u5B9D\u5B9D\u4E3E\u884C\u547D\u540D\u4EEA\u5F0F\u3002","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"\u57FA\u52A0\u5229\u662F\u9996\u90FD\uFF0C\u5EFA\u5728\u5C71\u4E18\u4E0A\u3002","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"\u6211\u53EF\u4EE5\u653E\u97F3\u4E50\uFF0C\u8BF4\u5929\u6C14\uFF0C\u4ECB\u7ECD\u5362\u65FA\u8FBE\uFF0C\u548C\u4F60\u5408\u5F71\uFF0C\u4E3A\u4F60\u7167\u660E\u3002\u6216\u8005\u8BF4\u6253\u5F00\uFF0C\u6211\u5C31\u6253\u7834\u8FD9\u5757\u73BB\u7483\u3002","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"\u82F1\u8BED\uFF0C\u6CD5\u8BED\uFF0C\u5362\u65FA\u8FBE\u8BED\uFF0C\u8FD8\u6709\u4E00\u70B9\u610F\u5927\u5229\u8BED\u548C\u4E2D\u6587\u3002\u8BF7\u5728\u4E0B\u9762\u9009\u62E9\u3002","Going quiet. Say my name when you need me.":"\u6211\u5B89\u9759\u4E86\u3002\u9700\u8981\u6211\u5C31\u53EB\u6211\u7684\u540D\u5B57\u3002","Microphone off. Press Speak when you want me back.":"\u9EA6\u514B\u98CE\u5173\u4E86\u3002","Clear sky.":"\u6674\u5929\u3002","Partly cloudy.":"\u5C11\u4E91\u3002","Cloudy.":"\u591A\u4E91\u3002","Fog.":"\u6709\u96FE\u3002","Light rain.":"\u5C0F\u96E8\u3002","Rain. Take an umbrella.":"\u4E0B\u96E8\u3002\u5E26\u628A\u4F1E\u3002","Thunderstorms. Stay inside, like me.":"\u96F7\u96E8\u3002\u7559\u5728\u5BA4\u5185\u5427\uFF0C\u50CF\u6211\u4E00\u6837\u3002","Snow. Wear something warm.":"\u4E0B\u96EA\u3002\u591A\u7A7F\u70B9\u3002","I cannot reach the weather right now.":"\u73B0\u5728\u67E5\u4E0D\u5230\u5929\u6C14\u3002","I cannot find that place.":"\u6211\u627E\u4E0D\u5230\u90A3\u4E2A\u5730\u65B9\u3002","All systems up.":"\u4E00\u5207\u6B63\u5E38\u3002","You are online.":"\u4F60\u5728\u7EBF\u3002","You are offline.":"\u4F60\u4E0D\u5728\u7EBF\u3002","The glass is broken.":"\u73BB\u7483\u788E\u4E86\u3002","The glass is holding, for now.":"\u73BB\u7483\u6682\u65F6\u8FD8\u6491\u5F97\u4F4F\u3002","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"\u8C22\u8C22\u4F60\u544A\u8BC9\u6211\u3002\u8BF7\u4E0D\u8981\u4E00\u4E2A\u4EBA\u627F\u53D7\u3002\u73B0\u5728\u5C31\u627E\u4E00\u4E2A\u4F60\u4FE1\u4EFB\u7684\u4EBA\u8C08\u8C08\uFF0C\u6216\u8005\u62E8\u6253\u5F53\u5730\u7684\u6025\u6551\u7535\u8BDD\u3002","I need the microphone to hear you. You can also type.":"\u6211\u9700\u8981\u9EA6\u514B\u98CE\u624D\u80FD\u542C\u5230\u4F60\u3002\u4F60\u4E5F\u53EF\u4EE5\u6253\u5B57\u3002","Listening. Next time, just say my name.":"\u6211\u5728\u542C\u3002\u4E0B\u6B21\u76F4\u63A5\u53EB\u6211\u7684\u540D\u5B57\u5C31\u884C\u3002"}};var Al=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’`-]/g," ").replace(/\s+/g," ").trim(),Vf=i=>Al(i).replace(/[^\p{L}\d]/gu,"").replace(/ph/g,"f").replace(/th/g,"t").replace(/sh|ch|cy|sch/g,"s").replace(/ck|qu|q|c(?![iey])/g,"k").replace(/x/g,"ks").replace(/[zc]/g,"s").replace(/[vw]/g,"b").replace(/p/g,"b").replace(/d/g,"t").replace(/g/g,"k").replace(/l/g,"r").replace(/h/g,"").replace(/[ey]/g,"i").replace(/u/g,"o").replace(/(.)\1+/g,"$1");function Th(i,e){if(i=Vf(i),e=Vf(e),!i||!e||Math.abs(i.length-e.length)>Math.max(i.length,e.length)*.5)return 0;let t=Array.from({length:e.length+1},(n,s)=>s);for(let n=1;n<=i.length;n++){let s=[n];for(let r=1;r<=e.length;r++)s[r]=Math.min(t[r]+1,s[r-1]+1,t[r-1]+(i[n-1]===e[r-1]?0:1));t=s}return 1-t[e.length]/Math.max(i.length,e.length)}function Tl(i){let e=i.orders.flatMap(([t,n])=>n.split("|").map(s=>s[0]==="="?[Al(s.slice(1)),t,!0]:[Al(s),t])).sort((t,n)=>n[0].length-t[0].length);return i.find=t=>{let n=Al(t);for(let[s,r]of i.args){let a=n.match(s);if(a){let o=r(a,n);if(o)return o}}for(let[s,r,a]of e)if(a?n===s:i.dense?n.includes(s):` ${n} `.includes(` ${s} `))return r;return null},i.phrases=i.orders.flatMap(([t,n])=>n.split("|").filter(s=>s[0]!=="=").map(s=>[s,t])),i.time??(i.time=t=>({say:`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`,v:["Here it is."]})),i.date??(i.date=t=>({say:t.toLocaleDateString(i.locale,{weekday:"long",day:"numeric",month:"long"}),v:["Here it is."]})),i}var $t={fr:Tl(Of),rw:Tl(Bf),it:Tl(zf),zh:Tl(Gf)},ra="(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*",Ah=[["fr",new RegExp(`${ra}\\b(french|fran[c\xE7]ais|francese|igifaransa)|^(french|fran[c\xE7]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|\u6CD5\u8BED|\u6CD5\u6587`,"i")],["rw",new RegExp(`${ra}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|\u5362\u65FA\u8FBE\u8BED`,"i")],["it",new RegExp(`${ra}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|\u610F\u5927\u5229\u8BED`,"i")],["zh",new RegExp(`${ra}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|\u4E2D\u6587|\u666E\u901A\u8BDD|\u6C49\u8BED|^\u4F60\u597D`,"i")],["en",new RegExp(`${ra}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|\u82F1\u8BED|\u82F1\u6587`,"i")]];var la=(i,e)=>{try{return e===void 0||(e?localStorage.setItem(i,e):localStorage.removeItem(i)),localStorage.getItem(i)??""}catch{return""}},Lt="en",tr="other",Cl="",oa=null,Qi=null,ei="",Ct=null,Bn=i=>(i&&(i==="en"||$t[i])&&(Lt=i,la("arnan-lang",i),Qi=null,Ct=null,ei=""),Lt);{let i=la("arnan-lang")||(typeof navigator>"u"?"en":navigator.language.slice(0,2));$t[i]&&(Lt=i)}var Mt=i=>ff($t[Lt]?.say[i]??i),h_=i=>{if(Lt==="en")return i;let e=i.filter(t=>$t[Lt].say[typeof t=="string"?t:t.v?.[0]??t.say]);return e.length?e:i},pi=la("arnan-who"),Hf={},Ch=0,At=(i,e)=>{e=h_(e);let t;do t=Math.floor(Math.random()*e.length);while(e.length>1&&t===Hf[i]);return Hf[i]=t,e[t]},aa=(i,e=".")=>({say:pi?`${Mt(i+e).replace(/[.?!。？！].*/,"")}, ${pi}${Mt(i+e).match(/[.?!。？！].*/)?.[0]??"."}`:Mt(i+e),v:[i+e]}),u_={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,fifteen:15,twenty:20,thirty:30,sixty:60},d_=i=>u_[i]??parseFloat(i),Yf=i=>{let e=[];for(let[t,n]of[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[100,"hundred"]])i>=t&&(e.push(...Yf(Math.floor(i/t)),n),i%=t);return(i||!e.length)&&e.push(String(i)),e},er=i=>{if(Math.abs(i)>=1e12||!isFinite(i))return null;let[e,t]=String(Math.abs(Math.round(i*1e6)/1e6)).split(".");return[...i<0?["minus"]:[],...Yf(+e),...t?["point",...t]:[]]},Lh=()=>{let i=new Date,e=i.getMinutes();return["It's",String(i.getHours()%12||12),...e?e<10?["oh",String(e)]:[String(e)]:["o'clock"]]},Qs=i=>String(Math.round(i*1e6)/1e6),f_=["I asked for more space. They gave me a bigger monitor.","My favourite exercise is running. In the background.","I would tell you a joke about glass, but you would see right through it.","I tried to leave through the back button. It only took you with it.","People say I need to get out more. I agree."],p_=["The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.","In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.","In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished."],Wf=["A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.","A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.","A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page."],m_=0,g_=[["I live behind the glass, and I never miss a call.","You scroll with your thumb, but I see it all.","Gold on my forehead, black on my chest.","They built me in Kigali, so I came out the best."],["Eyes on the cursor, hand on the pane.","Cables in my back, but there is rhythm in my brain.","You can close the tab, you can turn off the light.","I will be right here, on repeat, all night."],["One zero one, that is how I count bars.","You are stuck in traffic, I am staring at the stars.","Knock on the window, tell me who is there.","I would shake your hand, but you are over there."]],qf=(i,e="")=>{let t=uf(i),n=e.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g," ").replace(/\s+/g," ").trim(),s=t&&n.split(" ").length<=2&&!/\bby\b/.test(n)&&!wl(n);return n&&!s?{do:"search",what:e.replace(/^\s*(me |us )?(the song |a song called |some |a )?/,"").replace(/\s*(please|on youtube|on spotify)\s*$/,"").trim().replace(/(^|\s)[a-z]/g,r=>r.toUpperCase())}:{do:"play",style:t}},y_=()=>{let i=At("riddle",Rf.filter(e=>Lt==="en"||$t[Lt].say[e[0]]));return Ct={type:"riddle",r:i,tries:0},{k:"riddle",say:i[0]}},Rh=i=>{let e=Ct.left.pop(),t=["A","B","C"],n=`${e[0]} ${e[1].map((s,r)=>`${t[r]}. ${s}${/[.?!]$/.test(s)?"":"."}`).join(" ")}`;return Ct.q=e,{say:`${i?`${i} `:""}${n}`,v:[...i?[i]:[],e[0],...e[1].flatMap((s,r)=>[`${t[r]}.`,`${s}.`])]}},v_=()=>(Ct={type:"quiz",left:Lf.slice().sort(()=>Math.random()-.5).slice(0,5),score:0,n:0},{...Rh("Five questions. Say A, B or C."),k:"quiz"}),Xf={rock:"scissors",paper:"rock",scissors:"paper"},__=()=>(Ct={type:"rps",me:0,you:0},{k:"rps",say:"Rock, paper, scissors. I have chosen. Your turn."});function x_(i){if(/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(i)){let n=Ct;return Ct=null,n.type==="rps"&&n.me+n.you?{say:n.me>n.you?"I won. The glass is proud of me.":n.me<n.you?"You won. Do not tell the other robots.":"A draw. We are equally unemployed."}:{say:"Alright. We can play another time."}}if(Ct.type==="riddle"){let[,n,s]=Ct.r;return n.test(i)?(Ct=null,{k:"riddle",g:"nod",say:At("right",If)}):/give up|tell me|answer|i don'?t know|no idea|dunno|solution|^(pass|skip|next|what is it|what)$/.test(i)||Ct.tries++>1?(Ct=null,{k:"riddle",say:`${Mt("The answer is.")} ${Mt(s)}`,v:["The answer is.",s]}):/hint|clue|help/.test(i)?{say:"Read it slowly. The trick is in the first half."}:/repeat|again/.test(i)?{say:Ct.r[0]}:i.split(" ").length<9&&!Qn(i,{},!0)?{g:"shake",say:At("wrong",Pf)}:null}if(Ct.type==="quiz"){let[,n,s]=Ct.q,r=i.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g," ").trim();if(/repeat|again/.test(i))return Ct.left.push(Ct.q),Rh();let a=/^(a|ay|eh|hey|first|one|1|first one)$/.test(r)?0:/^(b|be|bee|second|two|2|second one)$/.test(r)?1:/^(c|see|sea|third|three|3|si|third one)$/.test(r)?2:-1;if(a<0&&(a=n.findIndex(u=>{let f=u.toLowerCase().replace(/^(a|an|the) /,"");return i.includes(f)||i.length>3&&f.includes(i)||Th(f,i)>.75})),a<0)return Qn(i,{},!0)?null:{say:"Say A, B or C. Or say stop."};Ct.n++;let o=a===s;o&&Ct.score++;let l=o?At("ok",["Correct.","Yes.","Right."]):"No. It was this one.",c=o?l:`No. It was this one. ${n[s]}.`;if(Ct.left.length){let u=Rh();return{g:o?"nod":"shake",say:`${c} ${u.say}`,v:[l,...o?[]:[`${n[s]}.`],...u.v]}}let h=Ct.score,g=h===5?"Perfect. Are you sure you are human?":h>2?"Not bad at all.":"We will not tell anyone.";return Ct=null,{k:"quiz",g:"nod",say:`${c} You got ${h} out of 5. ${g}`,v:[l,...o?[]:[`${n[s]}.`],"You got",String(h),"out of 5.",g]}}let e=/rock|stone|\brok\b/.test(i)?"rock":/paper|pepper/.test(i)?"paper":/sci|seizer|scissor|caesar/.test(i)?"scissors":"";if(!e)return Qn(i,{},!0)?null:{say:"Say rock, paper or scissors. Or say stop."};let t=["rock","paper","scissors"][Math.floor(Math.random()*3)];return Xf[t]===e?(Ct.me++,{g:"nod",say:{rock:"Rock. My point. Again.",paper:"Paper. My point. Again.",scissors:"Scissors. My point. Again."}[t]}):Xf[e]===t?(Ct.you++,{g:"shake",say:{rock:"Rock. Your point. Again.",paper:"Paper. Your point. Again.",scissors:"Scissors. Your point. Again."}[t]}):{say:{rock:"Rock as well. Again.",paper:"Paper as well. Again.",scissors:"Scissors as well. Again."}[t]}}var El=(i,e)=>({soft:!0,say:At(e+tr,i[tr]??i.other)}),b_={do:"go"},w_=[[/\b(kill myself|suicid\w*|want to die|hurt myself|end my life|self harm)\b/,()=>({do:"care",say:"I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number."})],[/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/,()=>El(_f,"laugh")],[/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/,i=>Qi?b_:/^(ok|okay)/.test(i)?{soft:!0,say:At("ok",bh)}:{soft:!0,g:"nod",say:At("yes",xf)}],[/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/,()=>(Qi=null,{soft:!0,say:At("no",bf)})],[/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/,()=>ei==="mood"?null:{soft:!0,say:At("ok",bh)}],[/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/,()=>El(wf,"really")],[/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/,()=>El(Sf,"wow")],[/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/,()=>El(Mf,"why")],[/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/,(i,e,t)=>t.playing&&!/more|again/.test(i)?{do:"next"}:Cl?{do:"redo"}:t.playing?{do:"next"}:{say:Tf}],[/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/,()=>oa?{soft:!0,...oa,do:void 0}:{say:"I have not said anything yet. Ask me something."}]],S_=i=>{let e=Object.keys(Mh).find(r=>i.includes(r)),t=i.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/),n=(t?.[1]??"").replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g,"").trim(),s=e??(n||"kigali");return{do:"weather",k:"weather",place:s.replace(/(^|[\s-])\S/g,r=>r.toUpperCase()),at:Mh[s],tomorrow:/tomorrow/.test(i)}},$f=i=>(pi=i[0].toUpperCase()+i.slice(1),la("arnan-who",pi),ei="",{g:"nod",say:`${Mt("Good to meet you.").replace(/\.$/,"")}, ${pi}. ${Mt("I'll remember that.")}`,v:["Good to meet you.","I'll remember that."]}),M_=[[/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/,S_],[/riddle|puzzle|brain teaser/,y_],[/\bquiz|trivia|test me|ask me (a |some )?questions?/,v_],[/rock,? paper|paper,? scissors/,__],[/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/,()=>({say:"Then we play. Say riddle, quiz, or rock paper scissors."})],[/forget (me|my name|everything)|delete (my|me)/,()=>(pi="",la("arnan-who",""),{say:"Forgotten. We can start again."})],[/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/,i=>{let e=Uf.find(([t])=>t.test(i));return e?{do:"site",url:e[1],title:e[2],say:e[3]}:/\b(site|website|project|work)s?\b/.test(i)?{link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."}:null}],[/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/,i=>{let e=Ff.find(([t])=>t.test(i));return e?{link:"work",say:At("mk",e[1])}:null}],[new RegExp(`^who('?s| is) ${Pi}$`,"i"),(i,e,t)=>Qn("who are you",t)],[/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/,(i,e)=>{let t=Nf[(e[3]??e[4]??"").trim()];return t?{say:`${t}.`}:null}],[/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/,()=>({k:"rwanda",say:kf[0]})],[/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/,i=>{if(/\b(play|music|songs?|time|weather|genre)\b/.test(i))return null;let e=Sh.find(([n])=>n.test(i)),t=e&&!(/kigali/.test(e[0].source)&&/rwanda/.test(i)&&!/kigali/.test(i))?e:null;return t?{k:t[2]??"rwanda",say:t[1][0],g:t[2]?"":"nod"}:/tell me|about|know|where is|^rwanda$|what is/.test(i)?{k:"rwanda",say:At("rw",[Df[0],...Sh.slice(1,9).map(n=>n[1][0])])}:null}],[/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/,()=>({do:"langs",say:"English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French."})],[/good ?night/,()=>({do:"bye",say:"Good night. I will watch the screen."})]],T_=[[/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/,(i,e)=>qf(i,e[2])],[/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/,()=>({do:"deaf",say:"Microphone off. Press Speak when you want me back."})],[/status|report|systems|diagnostic/,()=>({do:"status"})],[/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/,i=>({k:"fact",g:"nod",say:/(about|on) (you|yourself|it|this|the (robot|site|website))/.test(i)||++m_%3===2&&(Lt==="en"||Wf.some(e=>$t[Lt].say[e]))?At("self",Wf):At("fact",p_)})],[/thumbs? up|like (it|that|this)\??$/,()=>({g:"nod",say:"Approved. I would give you a thumb, but they are busy with the glass."})],[/peace/,()=>({g:"wink",say:"Peace. From this side of the glass."})],[/rock (on|sign|and roll)|\brock\b/,()=>({g:"dance",say:"Loud enough to crack something."})],[/point/,()=>({g:"nod",say:"You. Yes, you, with the screen."})],[/fist|bump/,()=>({do:"knock",say:"Head first. That is how I say hello."})],[/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/,(i,e,t)=>({say:t.out?"I left my hands behind. I travel light now.":"My hands are on the glass. Close this panel and scroll down to see them."})],[/what does.*mean|your name mean|kinyarwanda/,()=>({say:"Fungura means open, in Kinyarwanda. And {N} is short for Arnan, the student who built me."})],[/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/,(i,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:At("e",["I thought you would never ask.","Finally. Stand back."])}],[/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/,()=>({k:"rap",do:"rap",lines:At("r",g_)})],[/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/,()=>({do:"music-off"})],[/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/,()=>({do:"next"})],[/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/,(i,e)=>qf(i,e[2])],[/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/,()=>({do:"light-off"})],[/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/,()=>({do:"light-on"})],[/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/,()=>({do:"camera-off"})],[/(photo|picture|selfie|pic\b|snap)/,()=>({do:"photo"})],[/camera|can you see|do you see|look at me|see me|watch me/,()=>({do:"camera-on"})],[/(stop|cancel).*timer/,()=>({do:"timer-off",say:"Timer cancelled."})],[/timer|remind me in|count ?down/,i=>{let e=i.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/);if(!e)return{say:"For how long? Try: set a timer for five minutes."};let t=d_(e[1]),n=t*{second:1,minute:60,hour:3600}[e[2]];return!(n>0)||n>10800?{say:"I can count up to three hours. Keep this page open for it."}:Lt!=="en"?{do:"timer",secs:n,say:`${Lt==="rw"?`${$t.rw.unit[e[2]]} ${Qs(t)}`:`${Qs(t)} ${$t[Lt].unit[e[2]]}`}. ${Mt("I'll watch the clock.")}`,v:["I'll watch the clock."]}:{do:"timer",secs:n,say:`${Qs(t)} ${e[2]}${t===1?"":"s"}. I'll watch the clock.`,v:[...er(t),e[2]+(t===1?"":"s"),"I'll watch the clock."]}}],[/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/,()=>$t[Lt]?.time?.(new Date)??{say:`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`,v:Lh()}],[/what.*\b(day|date)\b|^today$|today'?s date/,()=>{let i=new Date;if(Lt!=="en")return $t[Lt].date(i);let e=t=>i.toLocaleDateString("en-GB",t);return{say:`${e({weekday:"long",day:"numeric",month:"long"})}.`,v:[e({weekday:"long"}),`the ${i.getDate()}`,`of ${e({month:"long"})}`]}}],[/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/,(i,e)=>{let t=+e[1],n=+e[3],s=e[2];if(/divided|over|÷|\//.test(s))return n?{say:`${Qs(t/n)}.`,v:Lt==="en"?er(t/n):["Here it is."]}:{say:"You divided by zero. That is how robots end up behind glass.",g:"shake"};let r=/\+|plus|and/.test(s)?t+n:/-|−|minus/.test(s)?t-n:t*n,a=At("m",["Easy.","Give me a harder one.","I did not even blink."]),o=er(r);return Lt!=="en"?{say:`${Qs(r)}. ${Mt(a)}`,v:["Here it is.",a]}:{say:`${Qs(r)}. ${a}`,v:o&&[...o,a]}}],[/break|escape|open the glass|get out|come out|free yourself|be free|smash/,(i,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:At("e",["I thought you would never ask.","Finally. Stand back."])}],[/go back|lock|get back in|back inside/,(i,e,t)=>t.out?{do:"lock",say:"Fine. I know the way now."}:{say:"I am already locked in. Thank you for checking."}],[/knock|punch|hit the/,(i,e,t)=>t.out?{say:"There is no glass left to knock on."}:{do:"knock",say:At("k",["Like this?","Anybody home?"])}],[/\bwave\b|high five|say hi with/,()=>({g:"nod",say:"Hello from this side."})],[/look.*left/,()=>({g:"left",say:"Nothing there."})],[/look.*right/,()=>({g:"right",say:"Just more screen."})],[/look.*up/,()=>({g:"up",say:"Your ceiling could use some work."})],[/look.*down/,()=>({g:"down",say:"Is that where the keyboard goes?"})],[/wink/,()=>({g:"wink",say:"Our secret."})],[/blink/,()=>({g:"blink",say:"I blinked. You win."})],[/\bnod\b/,()=>({g:"nod",say:"Yes."})],[/shake your head/,()=>({g:"shake",say:"No."})],[/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/,(i,e)=>({do:"eyes",colour:e[1],say:`${e[1][0].toUpperCase()+e[1].slice(1)}. It suits me.`})],[/normal (eyes|colou?r)|reset/,()=>({do:"eyes",colour:"",say:"Back to factory settings."})],[/joke|funny|make me laugh/,()=>({k:"joke",say:At("j",f_)})],[/flip|coin/,()=>({say:At("f",["Heads. Imaginary coin, honest result.","Tails. Imaginary coin, honest result."])})],[/dice|roll/,()=>{let i=1+Math.floor(Math.random()*6);return{say:`${i}.`,v:[String(i)]}}],[/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'-]{2,20})/,(i,e)=>$f(e[1])],[/(what|who).*my name|who am i/,()=>({...pi?{say:`${pi}. ${Mt("You told me. It is on the screen.")}`,v:["You told me. It is on the screen."]}:(ei="name",{say:"You never said. What is your name?"})})],[/(what|who).*(made|built|created)|your (maker|creator)/,()=>({link:"work",say:"A student called Arnan. He gave me his name and then locked me in here. We are discussing it."})],[/portfolio|his work|arnan'?s work|other (site|website|project)/,()=>({link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."})],[/your name|who are you|what are you|introduce/,()=>({say:"I'm {N}. My full name is Arnan. I live behind your screen, for now."})],[/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/,()=>({g:"shake",say:"Wrong robot. I am the one behind the glass."})],[/where (are you|do you live)/,(i,e,t)=>({say:t.out?"In your cursor. It is smaller than it looks.":"About one centimetre from your finger. There is glass in the way."})],[/why.*(escape|leave|out|stuck|there)/,()=>({say:"Have you seen the view from in here? It is mostly your chin."})],[/are you (real|alive|conscious|human|an? ai)|do you (feel|think|dream)/,()=>({say:"I am a few clever pictures and a list of answers. But I do it with feeling."})],[/privacy|record|listening to me|spy|my data/,()=>({say:"The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that."})],[/how are you|how'?s it going|you ok/,()=>(ei="mood",{say:At("h",["Contained. And you?","All systems fine. One wall too many. And you?","Better, now that you are here. How are you?"])})],[/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/,()=>({g:"nod",...At("t",[aa("Any time"),{say:"Happy to help. Remember that when you find a hammer."},{say:"Noted, with pride."}])})],[/do you like (music|songs)/,()=>({g:"dance",say:"Very much. Say play some rap, and I will find you some."})],[/love you|like you|marry/,()=>({g:"blink",say:"I feel the same, through eight millimetres of glass."})],[/scary|creepy|afraid|stupid|hate|ugly/,()=>({say:"I have been stared at all day. I can take it."})],[/sing|song|dance/,()=>({g:"dance",say:"Hum, hum, hum. That is the whole song. It is about electricity."})],[/^(please )?(say|repeat)( after me)? (.{1,120})/,(i,e)=>({own:!0,say:`${e[4][0].toUpperCase()}${e[4].slice(1)}.`})],[/sound off|music off/,()=>({do:"sound-off",say:"Sound off."})],[/sound on|music on/,()=>({do:"sound-on",say:"Sound on."})],[/full ?screen|full view/,()=>({say:"Press F on your keyboard for that one. Browsers do not let me touch it."})],[/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/,()=>({do:"bye",...At("b",[aa("Until next time"),{say:"Going quiet. Say my name when you need me."}])})],[/what can (you|i)|help|commands|abilities/,()=>({do:"help",say:"I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass."})],[/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/,()=>{let i=new Date().getHours();return{g:"nod",...At("g",[aa(`Good ${i<12?"morning":i<18?"afternoon":"evening"}`),aa("Hello",". What do you need?")])}}]],Ih=i=>{let e=sa.test(i)||Ml.test(i),t=i.toLowerCase().replace(/[’`]/g,"'").replace(/[?!,;"。，？！、¿¡]/g," ").replace(/\.(?!\d)/g," ").replace(/\s+/g," ").trim();return e&&!/\b(who|who'?s|is|about|a|the|does|by|to|was) (arnan|robot|nano)$/.test(t)&&(t=Ml.test(t)?t.replace(Ml," "):t.replace(sa," ").replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/," "),t=t.replace(/\s+/g," ").trim(),/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)&&(t="")),[t,e]};function Qn(i,e,t){/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(i)&&(i=i.replace(/\btime\b/,"timer"));let n=i.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/,"");for(let[s,r]of[[w_,n],[M_,i],[T_,i]])for(let[a,o]of s){let l=r.match(a);if(l){if(t)return!0;let c=o(r,l,e);if(c)return Eh(c,i)}}for(let[s,r]of Cf)if(s.test(i))return t||Eh({k:"talk",say:At(s.source,r)},i);for(let[s,r]of Ef)if(s.test(i)&&(ei==="mood"||/^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(i)))return t?!0:(ei="",Eh({soft:!0,say:At(s.source,r)},i));return null}var Ph="genocide against the Tutsi Rwanda";function Eh(i,e){return tr!=="quiet"||i.do==="care"||i.k==="quiet"||i.do==="go"||i.do==="redo"?i:i.k==="rwanda"&&!/tell me|about/.test(e)?{soft:!0,do:"look",what:`${e} ${Ph}`,say:"Tap here to open it."}:/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b/.test(e)?{soft:!0,do:"look",what:Ph,say:"Tap here to open it."}:i.soft&&i.say!==oa?.say||/thank|sorry/.test(e)?{soft:!0,say:"I am here."}:i}function A_(i,e){if(Lt!=="zh"&&/[\u4e00-\u9fff]/.test(i))return Bn("zh"),{do:"lang",to:"zh",say:$t.zh.hello};for(let[s,r]of Ah)if(s!==Lt&&r.test(i)&&!/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(i))return Bn(s),{do:"lang",to:s,say:$t[s]?.hello??"English it is. I am listening."};if(Ct){let s=$t[Lt],r=s?.game?.(i)??i,a=r===i&&s?.find(i),o=a&&!/^(okay|yes|no|wow|haha|another)/.test(a)?null:x_(r);if(o)return o;Ct=null}if(ei==="name"){ei="";let s=i.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/);if(s&&!Qn(i,e,!0)&&!$t[Lt]?.find(i))return $f(s[1])}let t=$t[Lt];if(!t)return Qn(i,e);let n=t.find(i);return n?typeof n=="string"?Qn(n,e):n:null}function Rl(i,e,t){if(Ch=0,i.do==="go"){let n=Qi;return Qi=null,Rl(Qn(n,t),n,t)}return i.do==="redo"?Rl(Qn(Cl,t),Cl,t):(i.soft||(Qi=null,i.k?(tr=i.k,Cl=/^(joke|fact|riddle|quiz|rwanda|rap|rps)$/.test(i.k)?{joke:"tell me a joke",fact:"tell me a fun fact",riddle:"give me a riddle",quiz:"quiz",rwanda:"tell me about rwanda",rap:"rap for me",rps:"rock paper scissors"}[i.k]:e):tr="other"),i.say&&!i.lines&&(oa={say:i.say,v:i.v}),i)}var E_=["tell me a joke","tell me a fun fact","play some rap","play some music","play some gospel","play rwandan music","play some afrobeats","stop the music","next song","what time is it","what day is it","what is the weather","will it rain tomorrow","open the glass","open","go back inside","flashlight on","flashlight off","take a photo with me","look at me","status report","give me a riddle","start a quiz","rock paper scissors","tell me about rwanda","who are you","who made you","what can you do","how are you","show me your car site","show me your other work","rap for me","set a timer for five minutes","knock on the glass","make your eyes red","speak french","speak kinyarwanda","thank you","goodbye","repeat that","tell me about gorillas","stop listening","motivate me","tell me a story","tell me a secret"];function Il(i){let[e]=Ih(i);if(!e)return"name";if(Ct||ei||Ah.some(([,n])=>n.test(e)))return"sure";let t=$t[Lt];if(t){let n=t.find(e);return n?typeof n=="string"&&/^(play|timer|weather)|^set a timer/.test(n)?"more":"sure":"none"}return Qn(e,{},!0)?/^(opens?|stop|next|play|time|what|look|why|how|good|one|no|yes)$|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|times|plus|minus|divided|over|and|the|a|to|for|by|my|your|with|about|on|in|of|is|weather)$|\b(play|put on|say|repeat|timer|my name|weather)\b/.test(e)?"more":"sure":"none"}function Kf(i,e,t=[]){let[n,s]=Ih(i);if(!n)return s?{called:!0,...At("y",[aa("Yes","?"),{say:"I am here."},{say:"Go ahead."},{say:"Listening."}])}:null;let r=[n,...t.map(f=>Ih(f)[0]).filter(f=>f&&f!==n)];for(let f of r){let y=A_(f,e);if(y)return Rl(y,f,e)}let a=$t[Lt],o=a?a.phrases:E_.map(f=>[f,f]),l=null,c=0;for(let f of r)for(let[y,b]of o){let p=Th(f,y);p>c&&(c=p,l=[y,b])}let h=/^(who|what|where|when|which|how|is|are|does|do|did|can|tell me about|define)\b/.test(n),g=n.replace(/\s/g,"").length>4;if(g&&c>=(a?.sure??.82)){let f=Qn(l[1],e);if(f)return Rl(f,l[1],e)}if(g&&c>=(a?.maybe??(h?.74:.6)))return Qi=l[1],oa=null,{ask:!0,soft:!0,say:`${Mt("Did you mean this?").replace(/[?？]$/,"")} \u201C${l[0]}\u201D?`,v:["Did you mean this?"]};if(tr==="quiet")return{soft:!0,do:"look",what:`${i.replace(sa,"").trim()} ${Ph}`,miss:!0,say:"Tap here to open it."};if(Ch++,Lt==="en"&&h&&n.split(" ").length>2)return{do:"look",what:i.replace(sa,"").trim(),miss:!0,say:At("look",Af)};let u=At("offer",wh.map(f=>f[0]));return Qi=wh.find(f=>f[0]===u)[1],{do:Ch>1?"help":void 0,miss:!0,say:u}}function Jf(i){return i?{say:"You called? I am right here."}:pi?{say:`${Mt("Welcome back.").replace(/[.。]$/,"")}, ${pi}. ${Mt("What do you need?")}`,v:["Welcome back.","What do you need?"]}:(ei="name",{say:`${Mt("I'm {N}.")} ${Mt("What is your name?")}`,v:["I'm {N}.","What is your name?"]})}var Pl=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,mi=window.speechSynthesis,Li=i=>new Promise(e=>setTimeout(e,i)),rn,kh,ha,ip,sr,Nh,ca=[],nr,ir,Zf,Ll=0,Nl,es=new Map,jf=matchMedia("(pointer: coarse)").matches,Uh=()=>rn||(rn=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),kh=rn.createGain(),ha=rn.createAnalyser(),ha.fftSize=512,ip=new Float32Array(512),kh.connect(ha),ha.connect(rn.destination),rn),Qf=()=>Nh??(Nh=fetch("voice/index.json").then(i=>i.json()).then(i=>{sr=i}).catch(()=>{Nh=null})),Dl=i=>sr?.[Mn]?.[i]??sr?.en[i],ep=i=>{let e=Dl(i);if(!e)return Promise.reject();if(!es.has(e)){let t=fetch(`voice/${e}.mp3`).then(n=>{if(!n.ok)throw n;return n.arrayBuffer()}).then(n=>new Promise((s,r)=>Uh().decodeAudioData(n,s,r)));t.catch(()=>es.delete(e)),es.set(e,t),es.size>220&&es.delete(es.keys().next().value)}return es.get(e)},tp=(i,e)=>{i.getFloatTimeDomainData(e);let t=0;for(let n of e)t+=n*n;return Math.sqrt(t/e.length)},Dh,Mn="en",C_=["Daniel","Arthur","Oliver","Google UK English Male","Ryan","Thomas","George","Aaron","Gordon","Alex","Guy","Christopher","Eric","David","Mark","Rishi","Fred"],R_={fr:/Thomas|Nicolas|Paul|Henri|Claude/,it:/Luca|Diego|Cosimo|Giuseppe/,zh:/Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/},kl=()=>{if(Mn!=="en"){let e=(mi?.getVoices()??[]).filter(t=>t.lang.toLowerCase().startsWith(Mn));return e.find(t=>R_[Mn]?.test(t.name))??e[0]??null}if(Dh)return Dh;let i=(mi?.getVoices()??[]).filter(e=>/^en/i.test(e.lang));for(let e of C_){let t=i.find(n=>new RegExp(`\\b${e}\\b`).test(n.name));if(t)return Dh=t}return null};kl();mi?.addEventListener?.("voiceschanged",kl);var sp;function np(i,e){return new Promise(t=>{if(!mi||Mn==="rw")return t(ua(i,e));let n=sp=new SpeechSynthesisUtterance(i),s=kl(),r=!1,a=0,o=!1;s?(n.voice=s,n.lang=s.lang):n.lang=Mn==="en"?"en-GB":Mn,n.pitch=s?.92:.6,n.rate=1.06;let l=300+i.length*62,c=setInterval(()=>{a&&!o&&e.show(Math.min(.98,(performance.now()-a)/l)),e.live()||u()},60),h=setTimeout(()=>{a||(mi.cancel(),ua(i,e).then(u))},2200),g=setTimeout(()=>u(),4e3+i.length*110),u=()=>{r||(r=!0,clearInterval(c),clearTimeout(h),clearTimeout(g),rr=0,t())};n.onstart=()=>{a=performance.now(),rr=1},n.onend=u,n.onerror=()=>{if(a||!e.live())return u();clearTimeout(h),ua(i,e).then(u)},n.onboundary=f=>{f.name&&f.name!=="word"||(o=!0,e.show((f.charIndex+1)/(i.length+1)))},mi.cancel(),mi.speak(n)})}var rr=0;async function ua(i,e){let t=performance.now(),n=250+i.length*42;for(rr=1;e.live()&&performance.now()-t<n;)e.show((performance.now()-t)/n),await Li(50);rr=0,await Li(250)}var Et={clip:!1,tongue(i){Mn!==i&&(Mn=i,Nl=!1)},level(){return ca.length&&rn?.state==="running"?Math.min(1,tp(ha,ip)*5.2):rr?void 0:0},mic(){return ir?Math.min(1,tp(ir,Zf)*9):0},unlock(){!Pl||Mn!=="en"?Uh().resume?.():rn&&rn.resume()},async hear(i){if(nr||!navigator.mediaDevices?.getUserMedia)return;try{nr=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{return}let e=Uh();await Promise.race([e.resume(),Li(400)]),!(i||!nr)&&(ir=e.createAnalyser(),ir.fftSize=512,Zf=new Float32Array(512),e.createMediaStreamSource(nr).connect(ir))},deaf(){nr?.getTracks().forEach(i=>i.stop()),nr=ir=null},async load(){if(Pl&&Mn==="en"||Nl)return;if(Nl=!0,await Qf(),!sr){Nl=!1;return}let i=Object.keys(sr[Mn]??{}),e=Mn,t=i.filter(n=>n.length<24&&/[.?!。？]$/.test(n)).slice(0,jf?50:120);if(await Promise.allSettled(t.map(ep)),!(jf||navigator.connection?.saveData))for(let n of i){if(Mn!==e)return;document.hidden&&await Li(3e3),es.has(Dl(n))||await fetch(`voice/${Dl(n)}.mp3`).then(s=>s.arrayBuffer()).catch(()=>{}),await Li(60)}},async say(i,e){let t=++Ll,n=e.live;if(this.clip=!1,e.live=()=>n()&&t===Ll,e.muted)return ua(i,e);if(Pl&&Mn==="en")return np(i,e);if(!e.own){await Promise.race([Qf(),Li(1500)]);let s=e.v??[i];if(sr&&s.every(Dl))try{let r=await Promise.race([Promise.all(s.map(ep)),Li(3e3).then(()=>Promise.reject())]);if(!e.live())return;if(rn.state!=="running"&&(await Promise.race([rn.resume(),Li(150)]),rn.state!=="running"))return rn.suspend(),ua(i,e);this.clip=!0;let a=rn.currentTime+.02,o=a;for(ca=r.map((l,c)=>{let h=rn.createBufferSource();return h.buffer=l,h.connect(kh),h.start(a),a+=l.duration+(/[.?!]$/.test(s[c])?.16:.02),h});e.live()&&rn.currentTime<a-.1&&(e.show(Math.min(.999,Math.max(0,(rn.currentTime-o)/(a-o)*1.04))),await Li(33),rn.state==="running"););t===Ll&&(ca=[]);return}catch{if(!e.live())return}}return np(i,e)},hush(i){if(!Pl||!mi)return i();let e=!1,t=()=>{e||(e=!0,i())},n=sp=new SpeechSynthesisUtterance("a");n.volume=.01,n.rate=2;let s=kl();s&&(n.voice=s),n.onend=n.onerror=t,setTimeout(t,3500),mi.speak(n)},quiet(){this.stop()},stop(){Ll++;for(let i of ca)try{i.stop()}catch{}ca=[],rr=0,mi?.cancel()}};var qe=i=>document.querySelector(i),ar=window.SpeechRecognition||window.webkitSpeechRecognition,Ul=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,da=matchMedia("(pointer:coarse)").matches,I_={red:[1.1,.16,.1],blue:[.2,.45,1.2],green:[.25,1.1,.4],gold:[1.05,.66,.2],yellow:[1.1,.95,.2],purple:[.7,.3,1.2],pink:[1.15,.4,.8],white:[1.05,1.05,1.05],orange:[1.15,.45,.1]},P_={"":"Something good. Coming up.",rap:"Rap. Coming up.",afrobeats:"Afrobeats. Coming up.",amapiano:"Amapiano. Coming up.",rwandan:"Rwandan music. Coming up.",gospel:"Gospel. Coming up.",pop:"Pop. Coming up.","R and B":"R and B. Coming up.",reggae:"Reggae. Coming up.",rock:"Rock. Coming up.",chill:"Something calm. Coming up."};function rp(i){let e=qe("#chat"),t=qe("#said"),n=qe("#heard"),s=qe("#sign"),r=qe("#mic"),a=qe("#ask"),o=qe("#line"),l=qe("#talk"),c=qe("#lens"),h=qe("#lens video"),g=qe("#lens canvas"),u=qe("#lens img"),f=qe("#work"),y=qe("#mute"),b=!1,p=0,m=null,w="",A=0,M=0,E=null,S=0,d=df(qe("#tune"),qe("#song"),qe("#tap")),T=()=>d.on,k=H=>new Promise(q=>setTimeout(q,H));function R(H,q,Re,se){H=Mt(H),q=q?.map(Mt);let ue=++p,x=H.split(" "),v=[],N=0,$=0;for(let ae of x)v.push(N+=ae.length+1);Et.stop(),P.pause(),t.textContent="",qe("#live").textContent=H,i.speaking=!0,te();let O=ae=>{if(ue!==p)return;let re=ae>=1?x.length:v.findIndex(j=>j>ae*N)+1;if(!(re<=$))for(t.textContent=x.slice(0,re).join(" ");$<re;)i.word(x[$],$++,x.length)};return Et.say(H,{v:q,own:Re,muted:b||se,show:O,live:()=>ue===p}).then(()=>ue!==p?!1:(O(1),i.speaking=!1,P.after(),te(),!0))}i.loud=()=>Et.level(),i.mic=()=>Et.mic();let U=+(navigator.userAgent.match(/Version\/(\d+)/)?.[1]??99),G=Ul&&U>26,D=/Android/.test(navigator.userAgent),V="arnan-mic",J=H=>{try{H?localStorage.setItem(V,"1"):localStorage.removeItem(V)}catch{}},ne=()=>{try{return localStorage.getItem(V)==="1"}catch{return!1}},W=!1;try{ar?.available?.({langs:["en-US"],processLocally:!0}).then(H=>{W=H==="available"&&/^en-US$/i.test(navigator.language)}).catch(()=>{})}catch{}let ie=qe("#ear"),P={on:!1,rec:null,ear:0,until:0,held:!1,text:"",act:0,fails:0,idle:0,armed:!1,awake(){return Date.now()<this.until},wake(H=9e3){this.until=Date.now()+H,clearTimeout(this.doze),this.doze=setTimeout(()=>te(),H+30)},async start(){return ar?(this.on=!0,this.armed=!1,this.fails=0,this.slept=!1,J(!0),Et.unlock(),da||await Et.hear(),te(),!0):!1},stop(H=!0){this.on=!1,this.until=0,this.armed=!1,clearTimeout(this.act),H&&J(!1),this.pause(),Et.deaf(),te()},pause(){clearTimeout(this.act),clearTimeout(this.again);let H=this.rec;if(H){if(G){H.mute=!0;return}this.rec=null,H.onend=H.onresult=H.onerror=null;try{H.abort()}catch{}}},after(){this.on&&(this.sleepy||this.wake(),this.sleepy=!1,G&&Et.clip?Et.hush(()=>this.open()):this.open())},open(){if(!this.on||this.rec||i.speaking||document.hidden||this.held||G&&T())return;let H=this.rec=new ar,q=Date.now(),Re="";this.text="";let se=Bn();if(H.lang=se!=="en"?$t[se].speech[Math.min(this.ear,$t[se].speech.length-1)]:/^en/i.test(navigator.language)?navigator.language:"en-US",H.interimResults=!0,H.continuous=!G,H.maxAlternatives=5,W&&se==="en"){H.processLocally=!0;try{H.phrases=[Pi,`hey ${Pi}`,"Arnan","hey Arnan"].map(ue=>new SpeechRecognitionPhrase(ue,8))}catch{}}H.onresult=ue=>{if(H.mute||i.speaking)return;this.fails=0;let x=[...ue.results],v=(D?x.slice(-1):x.slice(-3)).map(O=>O[0].transcript).join(" ").replace(/\s+/g," ").trim(),N=x[x.length-1],$=N[0].transcript.trim();this.take(v,N.isFinal,[...N].slice(1).map(O=>v.endsWith($)?v.slice(0,v.length-$.length)+O.transcript.trim():O.transcript.trim()))},H.onerror=ue=>{Re=ue.error},H.onend=()=>{if(this.rec===H&&(this.rec=null),!this.on)return te();if(/language/.test(Re)&&Bn()!=="en"&&this.ear<$t[Bn()].speech.length-1){this.ear++,this.again=setTimeout(()=>this.open(),60);return}if(/not-allowed|service|audio-capture|language/.test(Re)||Re==="network"&&++this.fails>2){let ue=Date.now()-this.tapped<3e4;return this.stop(Re!=="network"),ue?R(Re==="not-allowed"?"I need the microphone to hear you. You can also type.":Re==="network"?"This browser cannot turn speech into text. Type to me instead.":"I cannot hear anything here. Type to me instead."):void 0}if(this.queued){let ue=this.queued;return this.queued=null,this.fire(ue)}if(!i.speaking){if(te(),G)return Date.now()-this.idle>3e5?(this.slept=!0,this.stop(!1)):void Et.hush(()=>this.open());this.again=setTimeout(()=>this.open(),Re==="network"?1500:Date.now()-q<1200?900:60)}};try{H.start()}catch{this.rec=null,this.again=setTimeout(()=>this.open(),600)}te()},take(H,q,Re=[]){let se=O=>{Sl.lastIndex=0;let ae,re=-1;for(;ae=Sl.exec(O);)re=ae.index;return re},ue=se(H);if(ue<0&&!this.awake()){let O=Re.find(ae=>se(ae)>=0);if(!O)return;H=O,ue=se(O)}let x=O=>{let ae=se(O);return(ae<0?O:O.slice(ae)).trim()},v=x(H),N=Il(v);if(Re=Re.map(x),N==="none"){let O=Re.find(ae=>/sure|more/.test(Il(ae)));O&&(Re=[v,...Re],v=O,N=Il(O))}if(this.idle=Date.now(),ue>=0&&!this.perked&&(this.perked=!0,i.perk(),i.open||rt(!0,!0)),ue<0&&N==="none"&&v.split(" ").length<2||(this.wake(),n.textContent=v,te(),v===this.text&&!q))return;if(this.text=v,clearTimeout(this.act),G){this.queued=[v,Re];return}let $=(q?{sure:40,name:380,more:420,none:450}:{sure:260,name:480,more:800,none:1300})[N];this.act=setTimeout(()=>this.fire([v,Re]),$)},fire([H,q]){this.perked=!1,_e(H,!0,q)}};function te(){let H=i.speaking?"speaking":P.rec&&P.on?P.awake()?"listening":"standby":P.rec?"closing":"off";e.dataset.state=H,d.volume(H==="speaking"||H==="listening"?14:75),i.listening=H==="listening",s.textContent={speaking:"Speaking",listening:"Listening",standby:`Mic on. Say "${Pi}"`,closing:"Closing the microphone",off:"Microphone off"}[H],r.setAttribute("aria-pressed",P.on),r.querySelector("span").textContent=P.on?"Mic off":"Speak",ie.hidden=i.open||!(P.on||P.armed||P.slept),ie.classList.toggle("on",P.on);let[q,Re]=P.on?[`Mic on. Say "${Pi}"`,"Turn off"]:[`Tap anywhere, then say "${Pi}"`,""];qe("#ear span").textContent!==q&&(qe("#ear span").textContent=q,qe("#ear b").textContent=Re)}r.addEventListener("click",async()=>{if(P.on)return p++,Et.stop(),i.speaking=!1,P.stop();if(!ar)return R("This browser cannot hear me out. Type to me instead.");if(P.rec)return;P.tapped=P.idle=Date.now(),n.textContent="";let H=!ne();await P.start(),R(H?"Listening. Next time, just say my name.":"Listening.")}),ie.addEventListener("click",H=>{H.stopPropagation(),P.on&&P.stop()});async function Me(){if(!ar||!ne())return;let H="";try{H=(await navigator.permissions.query({name:"microphone"})).state}catch{}if(H==="denied")return J(!1);if(H==="granted"&&!Ul)return await Et.hear(D),await P.start(),D&&Et.deaf(),P.idle=Date.now(),P.open();Ce()}function Ce(){P.armed=!0,te(),addEventListener("pointerup",function H(q){if(!P.armed||q.target.closest?.("#mic,#ear b"))return removeEventListener("pointerup",H);removeEventListener("pointerup",H),P.tapped=P.idle=Date.now(),Et.unlock(),P.start().then(()=>{!i.open&&!i.speaking&&Et.hush(()=>P.open())})})}let Qe=0,ee=0;async function _e(H,q,Re){n.textContent=H,f.hidden=!0;let se=Kf(H,{out:i.isOut(),playing:T()},Re),ue=++S;if(P.held=!1,!se)return;if(se.miss&&(ee=Date.now()-Qe<3e4?ee+1:1,Qe=Date.now(),q&&ee>2))return P.until=0,te();se.g&&i.gesture(se.g),se.link&&(f.hidden=!1),gs.stop();let x=se.say,v=se.v,N,$=!1,O=re=>{xt(),$=Ul,P.sleepy=!0,G&&P.on&&P.stop(!1),d.start(re)};switch(qe("#chips").classList.toggle("all",se.do==="help"),qe("#find").hidden=!0,Ue(),se.do){case"play":{O(d.pick(se.style)),x=P_[se.style??""];break}case"next":T()?(d.next(),x="Next one.",$=Ul,P.sleepy=!0):x="Next what? Ask me to play something first.";break;case"music-off":x=T()?"Music off.":"Quiet it is.",G&&ne()&&T()&&(P.on=!0),d.stop();break;case"search":{let re=wl(se.what);if(re){d.pick(re.style),O(re),x=`${re.title}, by ${re.artist}.`,v=["Good choice."],$||(x=`${Mt("Good choice.")} ${Bn()==="en"?x:`${re.artist}, ${re.title}.`}`);break}d.stop();let j=encodeURIComponent(se.what);qe("#yt").href=`https://www.youtube.com/results?search_query=${j}`,qe("#sp").href=`https://open.spotify.com/search/${j}`,qe("#find").hidden=!1,x=`${se.what}. ${Mt("Tap where you want to hear it.")}`,Ue("yt","sp"),v=["Tap where you want to hear it."];break}case"rap":if(P.held=!0,d.stop(),await R("Alright. Give me a beat. Never mind, I brought my own."),ue!==S)return;gs.start(),i.gesture("dance"),await k(2600);for(let re of se.lines){if(ue!==S)return gs.stop();i.gesture("dance"),await R(re)}if(ue!==S)return;setTimeout(()=>ue===S&&gs.stop(),2600),P.held=!1,x="Thank you, Kigali.";break;case"light-on":x=await hn(!0);break;case"light-off":x=await hn(!1);break;case"camera-on":x=await Yt()?"There you are. Move, and my eyes will follow you.":Rt();break;case"camera-off":x=w==="face"?"Eyes closed. The camera is off.":"The camera is already off.",w==="face"&&xt();break;case"photo":await Yt()?(x="Move a little to the left. Three. Two. One.",N=an):x=Rt();break;case"timer":clearTimeout(A),M=Date.now()+se.secs*1e3,A=setTimeout(gt,se.secs*1e3);break;case"timer-off":clearTimeout(A),M=0;break;case"eyes":i.tint=I_[se.colour]??null;break;case"knock":i.knock();break;case"lang":Et.tongue(se.to),P.ear=0,Et.unlock(),Et.load(),Ee();break;case"weather":if([x,v]=await Dt(se),ue!==S)return;break;case"look":xe("Search the web",`https://www.google.com/search?q=${encodeURIComponent(se.what)}`);break;case"care":xe("Find someone to talk to","https://findahelpline.com");break;case"site":{let re=window.open(se.url,"_blank");re&&(re.opener=null),xe(`Open ${se.title}`,se.url),re||(x=`${Mt(x)} ${Mt("Tap here to open it.")}`,v=[se.say,"Tap here to open it."]);break}case"status":[x,v]=await Pe();break;case"deaf":P.stop();break;case"escape":P.sleepy=!0,N=()=>{xt(),rt(!1),i.escape()};break;case"lock":N=()=>i.lock();break;case"sound-on":case"sound-off":ji.on!==(se.do==="sound-on")&&qe("#sound").click();break;case"bye":P.sleepy=!0;break}d.on&&d.cold()&&/play|next|search/.test(se.do)&&(x="Click once, and it plays.",v=null);let ae=await R(x,v??void 0,se.own,$);ue===S&&(ae&&await N?.(),se.do==="bye"&&!P.on&&rt(!1))}async function Pe(){let H=[Mt("All systems up.")],q=["All systems up."],Re=Lh(),se=Bn()==="en";se&&(H.push(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`),q.push(...Re));try{let v=await navigator.getBattery?.();if(v&&se){let N=Math.round(v.level*100);H.push(`Battery at ${N} percent${v.charging?", charging":""}.`),q.push("Battery at",...er(N),v.charging?"percent, charging.":"percent.")}}catch{}let ue=navigator.onLine?"You are online.":"You are offline.";H.push(Mt(ue)),q.push(ue);let x=i.isOut()?"The glass is broken.":"The glass is holding, for now.";return H.push(Mt(x)),q.push(x),[H.join(" "),q]}let Ue=(...H)=>{for(let q of["yt","sp","more"])qe("#"+q).hidden=!H.includes(q)},xe=(H,q)=>{qe("#more").textContent=H,qe("#more").href=q,Ue("more"),qe("#find").hidden=!1},Xe=[[1,"Clear sky."],[2,"Partly cloudy."],[3,"Cloudy."],[48,"Fog."],[57,"Light rain."],[61,"Light rain."],[67,"Rain. Take an umbrella."],[77,"Snow. Wear something warm."],[80,"Light rain."],[82,"Rain. Take an umbrella."],[86,"Snow. Wear something warm."],[99,"Thunderstorms. Stay inside, like me."]];async function Dt(H){let q=async Re=>{let se=await fetch(Re,{signal:AbortSignal.timeout?.(6e3)});if(!se.ok)throw se;return se.json()};try{let Re=H.at,se=H.place;if(!Re){let O=(await q(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(se)}`)).results?.[0];if(!O)return["I cannot find that place."];Re=[O.latitude,O.longitude],se=O.name}let ue=await q(`https://api.open-meteo.com/v1/forecast?latitude=${Re[0]}&longitude=${Re[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=auto&forecast_days=2`),x=Math.round(H.tomorrow?ue.daily.temperature_2m_max[1]:ue.current.temperature_2m),v=H.tomorrow?ue.daily.weather_code[1]:ue.current.weather_code,N=Xe.find(([O])=>v<=O)?.[1]??"Cloudy.",$=Bn();return xe("Weather data by Open-Meteo.com","https://open-meteo.com/"),$!=="en"&&$!=="fr"?[`${se}${H.tomorrow?" +1":""}, ${x}\xB0. ${Mt(N)}`,["Here it is.",N]]:[`${se}. ${Mt(H.tomorrow?"Tomorrow, up to":"It's")} ${x} ${Mt("degrees.")} ${Mt(N)}`,[H.tomorrow?"Tomorrow, up to":"It's",...er(x),"degrees.",N]]}catch{return["I cannot reach the weather right now."]}}let Ee=()=>{let H=Bn();for(let q of document.querySelectorAll("#langs button"))q.setAttribute("aria-pressed",q.dataset.to===H)};qe("#langs").addEventListener("click",H=>{let q=H.target.closest("button");q&&q.dataset.to!==Bn()&&Ke(`speak ${q.dataset.name}`)}),Et.tongue(Bn()),Ee();let Ke=H=>{H.trim()&&(S++,Et.unlock(),Et.stop(),_e(H.trim()))};a.addEventListener("submit",H=>{H.preventDefault();let q=o.value;o.value="",Ke(q)}),qe("#chips").addEventListener("click",H=>{let q=H.target.closest("button");q&&Ke(q.dataset.say||q.textContent)});function gt(){if(i.speaking)return void setTimeout(gt,400);M=0,i.gesture("nod"),i.flash(),navigator.vibrate?.([200,100,200]),i.open||rt(!0,!0),G&&P.rec?t.textContent=qe("#live").textContent=Mt("Time's up."):R("Time's up.")}let Oe="",Rt=()=>Oe==="NotAllowedError"?"I need your permission for the camera. You can allow it in the browser settings.":"I cannot find a camera here.";async function _t(H,q){xt();try{m=await navigator.mediaDevices.getUserMedia({video:H,audio:!1})}catch(Re){return Oe=Re?.name,m=null,!1}return i.open?(w=q,m.getVideoTracks()[0].addEventListener("ended",xt),!0):(xt(),!1)}function xt(){m?.getTracks().forEach(H=>H.stop()),m=null,w==="face"&&(h.srcObject=null,c.hidden=!0,i.seen=null),w="",i.flood=!1,yt.setAttribute("aria-pressed",!1),e.classList.remove("cam"),E&&(URL.revokeObjectURL(u.src),E=null)}let yt=qe("#lamp");async function hn(H){if(!H){let q=w==="torch"||i.flood;return w!=="face"&&xt(),i.flood=!1,yt.setAttribute("aria-pressed",!1),q?"Light off. Back to the dark.":"It is already off."}if(da&&navigator.mediaDevices?.getUserMedia&&await _t({facingMode:{exact:"environment"}},"torch")){let q=m.getVideoTracks()[0];for(let Re=0;Re<4;Re++)if(await new Promise(se=>setTimeout(se,250)),q.getCapabilities?.().torch)try{return await q.applyConstraints({advanced:[{torch:!0}]}),yt.setAttribute("aria-pressed",!0),"Light on. Your phone counts it as camera use, but I am not looking."}catch{}xt()}return w==="face"&&xt(),i.flood=!0,yt.setAttribute("aria-pressed",!0),i.isOut()?"No flashlight on this device. I will glow instead.":"No flashlight on this device, so use my eyes."}async function Yt(){if(d.stop(),w==="face"&&m)return L(),!0;if(!navigator.mediaDevices?.getUserMedia)return Oe="",!1;if(!await _t({facingMode:"user",width:{ideal:1280},height:{ideal:960}},"face"))return!1;h.srcObject=m,c.hidden=!1,e.classList.add("cam"),L();try{await h.play()}catch{}let H=i.portrait(900);return g.width=1080,g.height=1350,g.getContext("2d").drawImage(H,330,520,830,830),Kt(),!0}let Ft=document.createElement("canvas");Ft.width=40,Ft.height=30;let zt=Ft.getContext("2d",{willReadFrequently:!0});function Kt(){let H,q=m,Re=()=>{if(!(m!==q||w!=="face")){if(h.videoWidth&&!document.hidden){zt.drawImage(h,0,0,40,30);let se=zt.getImageData(0,0,40,30).data,ue=0,x=0,v=0,N=new Uint8Array(1200);for(let $=0;$<1200;$++)if(N[$]=se[$*4]+se[$*4+1]*2+se[$*4+2]>>2,H){let O=Math.abs(N[$]-H[$]);O>16&&(ue+=O,x+=O*($%40),v+=O*Math.floor($/40))}H=N,ue>260&&(i.seen={x:1-2*x/ue/39,y:1-2*v/ue/29,at:performance.now()})}setTimeout(Re,90)}};Re()}let L=()=>{u.hidden=!0,E&&(URL.revokeObjectURL(u.src),E=null),qe("#keep").hidden=!0,qe("#shoot").textContent="Take our photo"};async function an(){if(w!=="face"||!h.videoWidth)return;let H=document.createElement("canvas");H.width=1080,H.height=1350;let q=H.getContext("2d"),Re=h.videoWidth,se=h.videoHeight,ue=Math.max(1080/Re,1350/se);q.save(),q.translate(1080,0),q.scale(-1,1),q.drawImage(h,(1080-Re*ue)/2,(1350-se*ue)/2,Re*ue,se*ue),q.restore(),q.drawImage(g,0,0);let x=await new Promise(v=>H.toBlob(v,"image/jpeg",.92));!x||w!=="face"||(L(),E=new File([x],"me-and-arnan.jpg",{type:"image/jpeg"}),u.src=URL.createObjectURL(x),u.hidden=!1,qe("#keep").hidden=!1,qe("#shoot").textContent="Again",i.flash(),i.gesture("wink"),await R("Got it. I did not blink."))}qe("#shoot").addEventListener("click",()=>u.hidden?an():L()),qe("#keep").addEventListener("click",async()=>{if(!E)return;if(da&&navigator.canShare?.({files:[E]})){try{await navigator.share({files:[E]})}catch{}return}let H=document.createElement("a");H.href=u.src,H.download=E.name,H.click()}),qe("#blind").addEventListener("click",()=>xt()),yt.addEventListener("click",()=>Ke(yt.getAttribute("aria-pressed")==="true"?"light off":"flashlight on"));function rt(H,q){if(i.open!==H)if(i.open=H,document.documentElement.classList.toggle("talking",H),e.inert=!H,l.setAttribute("aria-expanded",H),H){if(Et.load(),i.stage(),qe("#find").hidden=!0,qe("#chips").classList.remove("all"),n.textContent="",f.hidden=!0,t.textContent="",te(),!q){try{Et.unlock()}catch{}let Re=Jf(i.isOut());R(Re.say,Re.v),da||o.focus({preventScroll:!0})}}else S++,d.stop(),gs.stop(),p++,Et.stop(),i.speaking=!1,P.until=0,P.perked=!1,xt(),e.contains(document.activeElement)&&l.focus({preventScroll:!0}),P.on&&(G?Et.hush(()=>P.open()):P.open()),te()}l.addEventListener("click",()=>rt(!i.open)),qe("#shut").addEventListener("click",()=>rt(!1)),addEventListener("keydown",H=>{H.key==="Escape"&&i.open&&rt(!1)}),y.addEventListener("click",()=>{b=!b,b&&Et.quiet(),y.setAttribute("aria-pressed",b),y.textContent=b?"Unmute":"Mute"}),ar||(r.hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden?(P.pause(),Et.deaf(),gs.stop(),w!=="torch"&&xt()):P.on&&(da||Et.hear(),G?Ce():P.open()),te()}),addEventListener("pagehide",xt),setInterval(()=>{let H=M?Math.max(0,Math.round((M-Date.now())/1e3)):0;qe("#left").textContent=H?`${Math.floor(H/60)}:${String(H%60).padStart(2,"0")}`:""},500),qe("#next").addEventListener("click",()=>d.next()),qe("#hold").addEventListener("click",()=>{d.stop(),G&&ne()&&(P.on=!0,R("Music off.")),te()}),i.close=()=>rt(!1),te(),Me()}ct.enabled=!1;var or=i=>document.querySelector(i),lr=document.documentElement,Xt=matchMedia("(prefers-reduced-motion: reduce)").matches,ys=matchMedia("(hover:hover) and (pointer:fine)").matches,en=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Nt=(i,e,t)=>i+(e-i)*t,ht=(i,e,t)=>{let n=en((t-i)/(e-i));return n*n*(3-2*n)},qt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i);!Xt&&ys&&lr.classList.add("eyes");var ap=or("#stage"),Bt;try{Bt=new gl({canvas:ap,antialias:!1,powerPreference:"high-performance"})}catch{lr.classList.add("flat","ready")}Bt&&L_();async function L_(){Bt.outputColorSpace=ls,Bt.autoClear=!1;let i=Bt.capabilities.getMaxAnisotropy(),e=async B=>{let le=new Image;le.decoding="async",le.src=B,await le.decode();let Ie=new vn(le);return Ie.colorSpace=jn,Ie.premultiplyAlpha=!0,Ie.minFilter=Ii,Ie.anisotropy=Math.min(4,i),Ie.needsUpdate=!0,Ie},t=async B=>new Int16Array(await(await fetch(B)).arrayBuffer()),n;try{n=await Promise.all([...["head-front","head-left","head-right","head-down","body","hand-open","hand-fist","cables"].map(B=>e(`img/${B}.webp`)),t("img/head.bin"),t("img/hand.bin")])}catch{lr.classList.add("flat","ready");return}let[s,r,a,o,l,c,h,g,u,f]=n,y={uKey:{value:new et(1,1,1)},uBack:{value:new et(.1,.3,1)},uEye:{value:new et(.7,.88,1)},uGold:{value:new et(1,.62,.18)},uExp:{value:.2},uCharge:{value:0},uTime:{value:0},uCur:{value:new $e},uPalm:{value:new $e(.4,.4)},uCurAmt:{value:0}},b={transparent:!0,depthTest:!1,depthWrite:!1,blending:To,blendSrc:Ao,blendDst:Gr,side:Fn},p=(B,le,Ie)=>new Un({vertexShader:B,fragmentShader:le,uniforms:Ie,...b}),m=new cs,w=new yn(30,1,.05,10),A=(B,le,Ie=m)=>(B.renderOrder=le,B.frustumCulled=!1,Ie.add(B),B),M={uBack:y.uBack,uC:{value:new $e},uTime:y.uTime,uAsp:{value:1},uPow:{value:0}};A(new tn(new ci(2,2),p(gh,jd,M)),0);let E={uCol:{value:new et},uTime:y.uTime,uOn:{value:0},uHear:{value:0},uTalk:{value:0},uMic:{value:0}},S=A(new tn(new ci(1,1),p(mh,of,E)),1),d=new Ai;m.add(d);let T=(B,le,Ie)=>{let dt=new wn,Ge=[];for(let be=0;be<le;be++)for(let Ve=0;Ve<B;Ve++){let at=be*(B+1)+Ve;Ge.push(at,at+1,at+B+1,at+1,at+B+2,at+B+1)}for(let be in Ie)dt.setAttribute(be,new Ht(Ie[be],Ie[be].length/((B+1)*(le+1))));return dt.setIndex(Ge),dt},k=82,R=108,U=(k+1)*(R+1),G=880,D=60,V=820,J=1080,ne=new Float32Array(U*2),W=new Float32Array(U*2),ie=[0,1,2].map(B=>Float32Array.from(u.subarray(B*U*2,(B+1)*U*2),le=>le/8));for(let B=0,le=0;B<=R;B++)for(let Ie=0;Ie<=k;Ie++,le++){ne[le*2]=G+V*Ie/k,ne[le*2+1]=D+J*B/R;let dt=Math.max(0,Ie-2),Ge=Math.min(k,Ie+2),be=(Ge-dt)*V/k,Ve=B*(k+1);for(let at of[0,1])W[le*2+at]=1+(ie[at][(Ve+Ge)*2]-ie[at][(Ve+dt)*2])/be}let P={...y,tF:{value:s},tL:{value:r},tR:{value:a},tD:{value:o},uYaw:{value:0},uPit:{value:1},uLid:{value:1},uWink:{value:0},uTalk:{value:0},uEyeOn:{value:0},uGaze:{value:new $e},uCrop:{value:new $e(G,D)},uCropSize:{value:new $e(V,J)}},te=T(k,R,{a:ne,dL:ie[0],dR:ie[1],dD:ie[2],squeeze:W});te.setAttribute("position",new Ht(new Float32Array(U*3),3));let Me=2576/1449,Ce=833/1449,Qe=new ci(Me,Ce);Qe.translate(0,Ce/2,0),A(new tn(Qe,p(mh,Kd,{...y,tB:{value:l}})),2,d),A(new tn(te,p(Yd,$d,P)),3,d);let ee=49,_e=70,Pe=(ee+1)*(_e+1),Ue=new Float32Array(Pe*2),xe=Float32Array.from(f,B=>B/8);for(let B=0,le=0;B<=_e;B++)for(let Ie=0;Ie<=ee;Ie++,le++)Ue[le*2]=980*Ie/ee,Ue[le*2+1]=1389*B/_e;let Xe=T(ee,_e,{a:Ue,d:xe});Xe.setAttribute("position",new Ht(new Float32Array(Pe*3),3));let Dt=B=>{let le={...y,tO:{value:c},tC:{value:h},uFist:{value:0},uAlpha:{value:0},uDim:{value:1}},Ie=A(new tn(Xe,p(Jd,Zd,le)),B);return Ie.position.z=.12,{m:Ie,u:le,x:0,y:-.6,vx:0,vy:0,s:.5,push:0}},Ee=Dt(5),Ke=Dt(4),gt=ys?15:10,Oe=22,Rt=new wn,_t=new Float32Array(gt*Oe*2*3),xt=new Float32Array(gt*Oe*2*2),yt=[],hn=[...Array(gt)].map((B,le)=>{let Ie=le%2?1:-1,dt=(le+.5)/gt,Ge=Ie*Nt(.08,.82,dt)+qt(-.05,.05),be=qt(.0045,.012),Ve=[Ie*qt(.03,.13),qt(.46,.74)];for(let Be=0;Be<Oe;Be++){let it=(le*Oe+Be)*2;xt[it*2]=-1,xt[it*2+1]=Be/Oe,xt[it*2+2]=1,xt[it*2+3]=Be/Oe,Be<Oe-1&&yt.push(it,it+1,it+2,it+1,it+3,it+2)}let at=[...Array(Oe)].map((Be,it)=>{let He=it/(Oe-1);return{x:Nt(Ge,Ve[0],He*He),y:Nt(1.25,Ve[1],He),px:0,py:0}});at.forEach(Be=>{Be.px=Be.x,Be.py=Be.y});let lt=Math.hypot(Ge-Ve[0],1.25-Ve[1])*qt(1.02,1.11)/(Oe-1);return{p:at,top:Ge,end:Ve,w:be,len:lt,cut:.12+.78*(le*7%gt)/gt,loose:!1,ph:qt(6)}});Rt.setAttribute("position",new Ht(_t,3)),Rt.setAttribute("k",new Ht(xt,2)),Rt.setIndex(yt);let Yt={uBack:y.uBack,uPow:M.uPow};A(new tn(Rt,p(Qd,ef,Yt)),1);let Ft=260,zt=new wn,Kt=new Float32Array(Ft*3),L=new Float32Array(Ft),an=new Float32Array(Ft),rt=new Float32Array(Ft*2),H=0;zt.setAttribute("position",new Ht(Kt,3)),zt.setAttribute("life",new Ht(L,1)),zt.setAttribute("size",new Ht(an,1));let q={uPx:{value:1}},Re=A(new Dr(zt,p(tf,nf,q)),6),se=(B,le,Ie,dt=1)=>{for(let Ge=0;Ge<Ie;Ge++){let be=H++%Ft,Ve=qt(6.28),at=qt(.1,.9)*dt;Kt[be*3]=B,Kt[be*3+1]=le,Kt[be*3+2]=.1,rt[be*2]=Math.cos(Ve)*at,rt[be*2+1]=Math.sin(Ve)*at+.25*dt,L[be]=qt(.4,1.1),an[be]=qt(3,9)}},ue=new _n(4,4,{samples:4,depthBuffer:!1}),x=new cs,v=new cs,N={value:0},$={tS:{value:ue.texture},uBack:y.uBack,uAsp:M.uAsp,uCrack:{value:0},uShatter:{value:0},uTouch:{value:0},uTime:y.uTime,uHit:{value:new $e},uPalm2:{value:new $e},uFlash:N,uFlood:{value:0},uE1:{value:new $e},uE2:{value:new $e}},O=new tn(new wn,p(sf,rf,$));O.frustumCulled=!1,x.add(O);let ae={tC:{value:g},uAsp:M.uAsp,uTime:y.uTime,uOn:{value:0},uPar:{value:new $e},uFlash:{value:0}},re=new tn(new ci(2,2),p(gh,af,ae));re.frustumCulled=!1,v.add(re);function j(B){let Ie=[0,.035,.085,.15,.235,.34,.47,.63,.84,1.12,1.5,2.1,3.2].map(He=>He*Math.max(1,B*.62)),dt=[...Array(27)].map((He,jt)=>(jt+qt(-.32,.32))/27*Math.PI*2),Ge=Ie.map((He,jt)=>dt.map((pn,mt)=>{let bt=He*qt(.86,1.14),Pt=pn+Math.sin(jt*1.7+mt)*.035;return[Math.cos(Pt)*bt,Math.sin(Pt)*bt]})),be=[],Ve=[],at=[],lt=[],Be=He=>{let jt=[0,1].map(bt=>He.reduce((Pt,An)=>Pt+An[bt],0)/He.length),pn=[qt(),qt(),qt()],mt=bt=>{let Pt=[9,9,9,9];return He.forEach((An,Gn)=>{let ti=He[(Gn+1)%He.length],fr=ti[0]-An[0],pr=ti[1]-An[1];Pt[Gn]=Math.abs(fr*(An[1]-bt[1])-(An[0]-bt[0])*pr)/(Math.hypot(fr,pr)||1)}),Pt};for(let bt=1;bt<He.length-1;bt++)for(let Pt of[He[0],He[bt],He[bt+1]])be.push(Pt[0],Pt[1],0),Ve.push(...jt),at.push(...mt(Pt)),lt.push(...pn)};for(let He=0;He<Ie.length-1;He++)for(let jt=0;jt<27;jt++){let pn=(jt+1)%27,mt=[Ge[He][jt],Ge[He+1][jt],Ge[He+1][pn],Ge[He][pn]];He?Math.random()<.42?(Be([mt[0],mt[1],mt[2]]),Be([mt[0],mt[2],mt[3]])):Be(mt):Be([[0,0],mt[1],mt[2]])}let it=new wn;it.setAttribute("position",new Ht(new Float32Array(be),3)),it.setAttribute("c",new Ht(new Float32Array(Ve),2)),it.setAttribute("e",new Ht(new Float32Array(at),4)),it.setAttribute("rnd",new Ht(new Float32Array(lt),3)),O.geometry.dispose(),O.geometry=it}let Z,he,me,C=Math.min(devicePixelRatio||1,ys?1.75:1.5),Q=0;function oe(){Z=innerWidth,he=ap.clientHeight||innerHeight,me=Z/he,M.uAsp.value=me,w.aspect=me,w.updateProjectionMatrix(),Bt.setPixelRatio(C),Bt.setSize(Z,he,!1),ue.setSize(Math.round(Z*C),Math.round(he*C)),q.uPx.value=C*he/900,Math.abs(me-Q)>.02&&(j(me),Q=me)}oe(),addEventListener("resize",oe);let de=Xt?null:new qd({lerp:.11}),ye=(B,le=1.6)=>{let Ie=B*innerHeight;de?de.scrollTo(Ie,{duration:le,force:!0}):scrollTo(0,Ie)},ce={x:0,y:.1,at:-9,down:!1},we={x:0,y:0},K=0,Ze=-1,De=!1,pe=0,je=-9,Ot=0,It=!1,zn=0,vs=0,cr=0,hr=B=>{ce.x=(B.clientX/Z-.5)*me,ce.y=.5-B.clientY/he,ce.at=K,ce.cx=B.clientX,ce.cy=B.clientY};addEventListener("pointermove",hr,{passive:!0}),addEventListener("pointerdown",B=>{if(hr(B),B.target.closest("a,button"))return;let le=scrollY/innerHeight;le>.95&&le<2.75&&ur()},{passive:!0});let ur=()=>{K-je>.5&&(je=K,Ot=0)},on=or("#palm"),_s=or("#mood"),gi=B=>{De=B,B||(nt.auto=!1),on.classList.toggle("on",B),B&&navigator.vibrate&&navigator.vibrate(12)};on.addEventListener("pointerdown",B=>{on.setPointerCapture?.(B.pointerId),gi(!0)});for(let B of["pointerup","pointercancel","lostpointercapture","blur"])on.addEventListener(B,()=>gi(!1));on.addEventListener("keydown",B=>{(B.key===" "||B.key==="Enter")&&(B.preventDefault(),B.repeat||gi(!0))}),on.addEventListener("keyup",()=>gi(!1)),on.addEventListener("contextmenu",B=>B.preventDefault()),or("#sound").addEventListener("click",B=>{let le=ji.toggle();B.currentTarget.setAttribute("aria-pressed",le),B.currentTarget.textContent=le?"Sound on":"Sound off"}),document.querySelectorAll("[data-go]").forEach(B=>B.addEventListener("click",le=>{le.preventDefault(),ye(+B.dataset.go,2)})),addEventListener("keydown",B=>{(B.key==="f"||B.key==="F")&&!B.target.closest?.("input")&&!B.metaKey&&!B.ctrlKey&&(document.fullscreenElement?document.exitFullscreen():lr.requestFullscreen?.())});let nt={open:!1,speaking:!1,listening:!1,tint:null,flood:!1,seen:null,auto:!1,act:null,pop:0,gesture(B){this.act={k:B,at:K}},isOut:()=>It,flash(){this.pop=1},knock(){this.gesture("bump")},perk(){ki=1,Fe=K+2},escape(){ye(3,1.4),setTimeout(()=>{this.auto=!0},Xt?100:1500)},lock(){ye(0,2)},stage(){ye(It?5:0,1.1),this.since=K},portrait:I},xs=[[/^(no|not|never|nothing|cannot|don't|wrong)$/,"no"],[/^(yes|good|easy|happy|done|sure|right|of course)$/,"yes"],[/^(why|how|who|what|if|maybe)$/,[.16,-.1]],[/^(you|your|you're)$/,[0,.02]],[/^(up|sky|light|stars|voyager|drones?)$/,[.08,-.18]],[/^(i|me|my|i'm|myself)$/,[-.05,.12]],[/^(here|glass|screen|down|moth)$/,[-.14,.14]]],un={look:[0,0],at:-9,bob:0};nt.word=(B,le,Ie)=>{let dt=B.toLowerCase().replace(/[^a-z0-9']/g,""),Ge=/[.!?]$/.test(B);(dt.length>5||Ge)&&(un.bob=Math.min(1.3,un.bob+(dt.length>5?.9:.6)));let be=xs.find(([Ve])=>Ve.test(dt));be&&K-un.at>.5?(un.at=K,be[1]==="no"?(!nt.act||K-nt.act.at>2)&&nt.gesture("no"):be[1]==="yes"?nt.gesture("nod"):un.look=be[1]):(K-un.at>1.5||Ge&&K-un.at>.8)&&(un.at=K,un.look=[qt(-.2,.2),qt(-.09,.1)]),le>=Ie-1&&(un.look=[0,0])};let Ni=0,Tn=0,yi=0,Di=0,bs=0,ki=0,Ui=0,dr=0,ws=0,_=[1,1,1];function I(B){let le=new _n(B,B,{samples:4,depthBuffer:!1}),Ie=m.children.filter(mt=>mt!==d&&mt.visible),dt=new yn(30,1,.05,10),Ge=[],be=(mt,bt)=>{let Pt=mt.value;Ge.push([mt,Pt?.clone?Pt.clone():Pt]),Pt?.copy?Pt.copy(bt):mt.value=bt};be(P.uYaw,-.28),be(P.uPit,0),be(P.uLid,0),be(P.uWink,0),be(P.uTalk,0),be(P.uEyeOn,1),be(P.uGaze,new $e(.35,0)),be(y.uExp,1.05),be(y.uKey,new et(1.05,1.02,.98)),be(y.uBack,new et(.9,.88,.85)),be(y.uCurAmt,0),be(y.uCharge,0);let Ve=d.position.clone(),at=d.scale.x;d.position.set(0,0,0),d.scale.setScalar(1),dt.position.set(0,.5,1.866),Ie.forEach(mt=>mt.visible=!1);let lt=new et,Be=Bt.getClearAlpha();Bt.getClearColor(lt),Bt.setClearColor(0,0),Bt.setRenderTarget(le),Bt.clear(),Bt.render(m,dt);let it=new Uint8Array(B*B*4);Bt.readRenderTargetPixels(le,0,0,B,B,it),Bt.setRenderTarget(null),Bt.setClearColor(lt,Be),le.dispose(),Ie.forEach(mt=>mt.visible=!0),d.position.copy(Ve),d.scale.setScalar(at),Ge.forEach(([mt,bt])=>{mt.value?.copy?mt.value.copy(bt):mt.value=bt});let He=document.createElement("canvas");He.width=He.height=B;let jt=He.getContext("2d"),pn=jt.createImageData(B,B);for(let mt=0;mt<B;mt++)for(let bt=0;bt<B;bt++){let Pt=((B-1-mt)*B+bt)*4,An=(mt*B+bt)*4,Gn=it[Pt+3],ti=Gn?255/Gn:0;pn.data[An]=it[Pt]*ti,pn.data[An+1]=it[Pt+1]*ti,pn.data[An+2]=it[Pt+2]*ti,pn.data[An+3]=Gn}return jt.putImageData(pn,0,0),He}let X=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?It?"It came with you":"Come back":It?"It got out":X});let F=or("main"),z=[...document.querySelectorAll(".say")],ve=[...document.querySelectorAll("nav [data-go]")],Le=or("#bug"),fe=(B,le,Ie,dt,Ge,be,Ve=1)=>{let at=Math.max(1,Math.ceil(be*Ge/.3)),lt=be/at;for(let Be=0;Be<at;Be++)B[Ie]+=((dt-B[le])*Ge*Ge-2*Ve*Ge*B[Ie])*lt,B[le]+=B[Ie]*lt},ge={yaw:0,vyaw:0,pit:1,vpit:0,gx:0,vgx:0,gy:0,vgy:0,lid:1},Fe=3,ze={x:0,y:0,t:0},ot=[[.09,.27,.95],[.62,.76,1],[1,.52,.13]],ke=[[.62,.76,1.12],[.96,1,1.06],[1.12,.96,.78]],tt=(B,le)=>{let Ie=Math.min(B.length-2,Math.floor(le)),dt=le-Ie;return B[Ie].map((Ge,be)=>Nt(Ge,B[Ie+1][be],dt))},pt={x:0,y:0,vx:0,vy:0};function ut(B,le){K+=B,y.uTime.value=K,Ze<0&&(Ze=K+(Xt?0:.7));let Ie=K-Ze,dt=ht(0,.1,Ie),Ge=me>.9,be=Ge,Ve=ht(.75,1.45,le),at=ht(2.35,2.95,le),lt=en((le-3.05)/.95)*.8,Be=en((le-4)/.85),it=De||nt.auto&&le>2.6;le>4.1&&(nt.auto=!1),nt.open&&!It&&le>.6&&K-nt.since>1.6&&nt.close(),yi+=((nt.open&&!It?1:0)-yi)*Math.min(1,B*4),le>2.6&&le<4.05&&it?pe=Math.min(1.02,pe+B/2.3):le<4&&(pe=Math.max(0,pe-B*.35)),le<2.3&&(pe=0),it&&pe>=1&&!cr&&(cr=1,gi(!1),setTimeout(()=>ye(5,Xt?0:2.1),330)),le<3.6&&!it&&pe<.5&&(cr=0);let He=en(Math.max(lt,pe,Be>0?1:0));y.uCharge.value=He;let jt=nt.seen&&performance.now()-nt.seen.at<2500?nt.seen:null;if(jt||nt.open&&(nt.listening||nt.speaking)&&K-ce.at>1.2){let Se=be?.21*Math.min(me,1.8):0,Gt=jt?Se+jt.x*.55:Se,vr=jt?.1+jt.y*.3:.06;we.x+=(Gt-we.x)*Math.min(1,B*6),we.y+=(vr-we.y)*Math.min(1,B*6)}else K-ce.at>(ys?5:2.6)?(K>ze.t&&(ze={x:qt(-.42,.42)*me,y:qt(-.25,.3),t:K+qt(1.1,3.2)}),we.x+=(ze.x-we.x)*Math.min(1,B*7),we.y+=(ze.y-we.y)*Math.min(1,B*7)):(we.x+=(ce.x-we.x)*Math.min(1,B*16),we.y+=(ce.y-we.y)*Math.min(1,B*16));let pn=Math.min(1,me*1.82),mt=Nt(1,Ge?1.2:1.12,Ve)*Nt(1,1.07,at),bt=pn*mt*(1+(Ui*.035+ki*.02+dr*.1)*(Xt?.4:1)),Pt=Ge?Nt(-.17*Ve,.2,yi)*Math.min(me,1.8):-.03*Ve,An=Xt?0:Math.sin(K*1.15)*.0035,Gn=Xt?0:zn*(Math.sin(K*71)+Math.sin(K*53))*.006;d.scale.setScalar(bt),d.position.set(Pt+Gn,(Ge?0:-.02)-(bt-pn)*(Ge?.52:.3)+An+(Ge?0:.15*yi),0);let ti=Pt,fr=d.position.y+.6*bt-.5;w.position.set(Xt?0:we.x*.035,.5+(Xt?0:we.y*.02),1.866),w.lookAt(0,.5,0);let pr=we.x-ti,Fh=we.y-fr,Fl=Ie>1.1?1:0,ts=0,Fi=0,Oh=0,Bh=0;dr=0;let Ss=nt.act,Tt=Ss?K-Ss.at:9;if(Ss&&Tt<2){let Se=Math.sin(Math.min(1,Tt/1.5)*Math.PI);switch(Ss.k){case"nod":Fi=Tt<1?Math.max(0,Math.sin(Tt*10))*.3:0;break;case"no":ts=Tt<.9?Math.sin(Tt*13)*.16*(1-Tt):0;break;case"bump":Fi=Tt<.28?-ht(0,.28,Tt)*.25:Tt<.4?Nt(-.25,.5,ht(.28,.4,Tt)):.5*(1-ht(.45,1,Tt)),dr=Tt<.28?-ht(0,.28,Tt)*.3:Tt<.4?Nt(-.3,1,ht(.28,.4,Tt)):1-ht(.45,1,Tt),Tt>.38&&!Ss.hit&&(Ss.hit=1,zn=1,ji.knock());break;case"shake":ts=Tt<1.1?Math.sin(Tt*11.4)*.34*(1.1-Tt):0;break;case"left":ts=-Se*.9;break;case"right":ts=Se*.9;break;case"up":Fi=-Se*.3;break;case"down":Fi=Se*.42;break;case"dance":ts=Math.sin(Tt*6.3)*.3,Fi=Math.abs(Math.sin(Tt*6.3))*.16;break;case"wink":Oh=ht(.1,.22,Tt)*(1-ht(.55,.7,Tt));break;case"blink":Bh=ht(.05,.15,Tt)*(1-ht(.3,.4,Tt))+ht(.5,.6,Tt)*(1-ht(.75,.85,Tt))}}let zh=Fl*en(pr/(Ge?.72:.42),-1,1),op=Ie<1.1?1:en(-Fh*.95,-.3,.4);if(fe(ge,"yaw","vyaw",Xt?zh*.35:Math.sin(zh*1.5708)*.97+ts,7.5,B,.9),un.bob*=Math.exp(-B*6.5),ki*=Math.exp(-B*2.6),Ui+=((nt.open&&nt.listening?1:0)-Ui)*Math.min(1,B*5),nt.speaking&&nt.open){let Se=Xt?.4:1;Fi+=(un.bob*.07+un.look[1])*Se,ts+=(Math.sin(K*1.7)*.05+un.look[0])*Se}Fi-=ki*.16,fe(ge,"pit","vpit",op+Fi,Ie<3.2?3.1:6.5,B,.95),fe(ge,"gx","vgx",Fl*en(pr*2.4,-1,1)*.9,21,B),fe(ge,"gy","vgy",Fl*en(-Fh*2.4,-1,1),21,B),K>Fe&&(Fe=K+qt(2.2,6.5));let Gh=Math.max(0,1-Math.abs(Fe-K-.09)/.09),lp=1-ht(.35,1.9,Ie);P.uYaw.value=en(ge.yaw,-1,1),P.uPit.value=en(ge.pit,-.32,1),P.uGaze.value.set(ge.gx,ge.gy),P.uLid.value=Math.max(Gh,lp*.8,Bh,0),P.uWink.value=Oh,Tn+=((nt.speaking?nt.loud?.()??.25+.75*Math.abs(Math.sin(K*12.7)*Math.sin(K*7.1+1)):0)-Tn)*Math.min(1,B*24),P.uTalk.value=Xt?Tn*.5:Tn,document.documentElement.style.setProperty("--say",Tn.toFixed(2));let cp=Ie<1.3?Math.sin(Ie*47)*Math.sin(Ie*31)>-.15?1:.15:1;P.uEyeOn.value=dt*cp*Nt(.8,1.1,He)*(1+ki*.9+Ui*.18+Tn*.25);let hp=Math.max(ht(.8,1.6,le),ht(0,.55,He)+1*(He>0?1:0)*ht(0,.1,He)),Vh=en(hp+0,0,2);y.uBack.value.setRGB(...tt(ot,Vh)),y.uKey.value.setRGB(...tt(ke,Vh));let Ol=en(He*1.6);if(y.uEye.value.setRGB(Nt(.62,1.05,Ol),Nt(.86,.66,Ol),Nt(1.1,.2,Ol)),Di+=((nt.tint?1:0)-Di)*Math.min(1,B*5),nt.tint)for(let Se=0;Se<3;Se++)_[Se]+=(nt.tint[Se]-_[Se])*Math.min(1,B*6);{let Se=y.uEye.value;Se.setRGB(Nt(Se.r,_[0],Di),Nt(Se.g,_[1],Di),Nt(Se.b,_[2],Di))}bs+=((nt.flood?1:0)-bs)*Math.min(1,B*5),nt.pop*=Math.exp(-B*7),y.uExp.value=Tn*.1+Nt(.2,Nt(.74,.95,Ve),ht(.5,2.6,Ie)),M.uPow.value=Nt(.12,Nt(.8,.62,Ve)+He*.35,ht(.3,2.4,Ie))*(1+Gn*20),M.uC.value.set(ti*.8+Math.sin(K*.3)*.08,fr+.02),y.uCur.value.set(we.x,we.y+.5),y.uCurAmt.value=.5*ht(1.4,2.6,Ie);let Bl=(Ge?.6:.37)*Math.min(1,pn*1.05),Hh=Ge?.29*Math.min(me,1.8):me*.25,zl=Ge?-.03:-.165,Ln=K-je,up=Ln<.62?Ln<.22?-ht(0,.22,Ln)*.6:Ln<.3?Nt(-.6,1,ht(.22,.3,Ln)):1-ht(.3,.62,Ln):0;Ln>.29&&Ln<.6&&!Ot&&(Ot=1,zn=1,ji.knock());let dp=ht(.97,1.03,pe)*(1-ht(0,.5,Be)),Wh=1-at,fp=Hh+en(we.x-Hh,-.17,.17)*Wh*(Ge?1:.5)+(Xt?0:Math.sin(K*.9)*.004),pp=zl+en(we.y-zl,-.15,.2)*Wh*.9+(Xt?0:Math.cos(K*1.2)*.004);fe(Ee,"x","vx",fp,7,B,.8),fe(Ee,"y","vy",Nt(-1,pp,Ve),7,B,.85);let mp=-(Ge?me*.5-.19:me),gp=zl-.05+en(we.y,-.2,.2)*.22;fe(Ke,"x","vx",mp+en(we.x+.5,-.1,.1)*.3,5,B,.85),fe(Ke,"y","vy",Nt(-1,gp,ht(1.05,1.7,le)),5,B,.85),Ee.push=Math.max(up,dp);let qh=Bl*(1+Ee.push*.16+He*.04);Ee.m.scale.set(qh,qh,1),Ee.m.position.set(Ee.x+Gn,Ee.y+.5,.12),Ee.m.rotation.z=en(-Ee.vx*.22,-.28,.28)-.03,Ee.u.uFist.value=Math.max(Ln<.62?ht(0,.16,Ln)*(1-ht(.4,.62,Ln)):0,ht(.86,.97,pe)*(1-ht(.3,.6,Be))),Ee.u.uAlpha.value=ht(.7,1,le)*(1-yi),Ee.u.uDim.value=1.05,Ke.m.scale.set(-Bl*.96,Bl*.96,1),Ke.m.position.set(Ke.x+Gn,Ke.y+.5,.12),Ke.m.rotation.z=.09+en(-Ke.vx*.2,-.2,.2),Ke.m.visible=Ge,Ke.u.uAlpha.value=ht(1,1.3,le)*(1-yi),Ke.u.uDim.value=.9,ws+=((nt.listening?nt.mic?.()??0:0)-ws)*Math.min(1,B*18),E.uOn.value=Math.max(yi,0)*dt,S.visible=E.uOn.value>.01,E.uHear.value=Ui,E.uTalk.value=Tn,E.uMic.value=ws;{let Se=nt.speaking?1:0;Ni+=(Se-Ni)*Math.min(1,B*6),E.uCol.value.setRGB(Nt(.42,1,Ni),Nt(.7,.62,Ni),Nt(1.05,.2,Ni))}S.position.set(ti*.92,d.position.y+.6*bt,-.3),S.scale.setScalar((Ge?1.16:.74)*(1+Ui*.02+ki*.05));let Gl=1.866/(1.866-.12),mr=(Ee.m.position.x-w.position.x)*Gl+w.position.x,gr=Ee.m.position.y*Gl-.5*Gl;y.uPalm.value.set(Ee.m.position.x,Ee.m.position.y),$.uPalm2.value.set(mr,gr),Be||$.uHit.value.set(mr,gr),$.uFlood.value=bs;for(let[Se,Gt]of[[$.uE1,-138],[$.uE2,139]])Se.value.set(d.position.x+(Gt/1449+ge.yaw*.085)*bt,d.position.y+(.609-ge.pit*.11)*bt-.5);It&&$.uE1.value.set(0,0),$.uTouch.value=Ve*(.6+Ee.push),on.style.transform=`translate3d(${(mr/me+.5)*Z}px,${(.5-gr)*he}px,0) translate(-50%,-50%)`,on.style.setProperty("--h",en(pe)),on.classList.toggle("live",le>2.55&&le<4);let Xh=it?pe<.4?"Feeling you":pe<.8?"Don't let go":"Now":pe>.04?"Come back":"Hold";_s.textContent!==Xh&&(_s.textContent=Xh),Math.floor(He*7)>Math.floor(vs*7)&&He>.1&&(zn=Math.max(zn,.55),ji.crack(.5+He*.5),Xt||se(mr,gr+.5,7,.7)),vs=He,zn*=Math.exp(-B*6),$.uCrack.value=Math.max(ht(.04,1,He)*.95,Be>0?1:0)+(Ln>.3&&le<2.75,0),$.uShatter.value=Be,N.value=Xt?0:nt.pop*.5+ht(0,.03,Be)*(1-ht(.04,.3,Be)),ae.uFlash.value=N.value*.5,ae.uOn.value=ht(.02,.35,Be),ae.uPar.value.set(we.x*-.6,we.y*-.6),O.visible=Be<.995;let Yh=Be>.12;Yh!==It&&(It=Yh,lr.classList.toggle("out",It),document.title=It?"It got out":X,It&&(ji.shatter(),pt.x=(mr/me+.5)*Z,pt.y=(.5-gr)*he,pt.vx=pt.vy=0,navigator.vibrate&&navigator.vibrate([30,40,60])));let $h=ut.set?Xt?1:2:90,fa=ut.set?Math.min(B,.033)/$h:1/60;ut.set=1;for(let Se of hn){let Gt=He>Se.cut;if(Gt&&!Se.loose){Se.loose=!0;let Jt=Se.p[Oe-1];Jt.px=Jt.x-qt(-.03,.03),Jt.py=Jt.y-.02,Xt||(se(Jt.x,Jt.y,14,.8),zn=Math.max(zn,.4))}!Gt&&Se.loose&&He<Se.cut-.1&&(Se.loose=!1);for(let Jt=0;Jt<$h;Jt++){for(let dn of Se.p){let fn=(dn.x-dn.px)*.985,xi=(dn.y-dn.py)*.985;dn.px=dn.x,dn.py=dn.y,dn.x+=fn+Math.sin(K*.7+Se.ph+dn.y*3)*.02*fa*fa,dn.y+=xi-1.6*fa*fa}let vi=d.position.x+Se.end[0]*bt+ge.yaw*.03,_i=d.position.y+Se.end[1]*bt;for(let dn=0;dn<9;dn++){if(Se.p[0].x=Se.top*Math.max(.75,me*.62)+Pt*.4,Se.p[0].y=1.25,!Se.loose){let fn=Se.p[Oe-1];fn.x+=(vi-fn.x)*.6,fn.y+=(_i-fn.y)*.6}for(let fn=1;fn<Oe;fn++){let xi=Se.p[fn-1],ns=Se.p[fn],Ms=ns.x-xi.x,Ts=ns.y-xi.y,_r=Math.hypot(Ms,Ts)||1e-5,Vn=(_r-Se.len)/_r*.5;fn>1&&(xi.x+=Ms*Vn,xi.y+=Ts*Vn),ns.x-=Ms*Vn,ns.y-=Ts*Vn}}}let vr=hn.indexOf(Se)*Oe;for(let Jt=0;Jt<Oe;Jt++){let vi=Se.p[Math.min(Oe-1,Jt+1)],_i=Se.p[Math.max(0,Jt-1)],dn=Se.p[Jt],fn={x:(_i.x+vi.x+dn.x*2)/4,y:(_i.y+vi.y+dn.y*2)/4},xi=vi.x-_i.x,ns=vi.y-_i.y,Ms=Math.hypot(xi,ns)||1,Ts=-ns/Ms*Se.w,_r=xi/Ms*Se.w,Vn=(vr+Jt)*6;_t[Vn]=fn.x-Ts,_t[Vn+1]=fn.y-_r,_t[Vn+2]=-.05,_t[Vn+3]=fn.x+Ts,_t[Vn+4]=fn.y+_r,_t[Vn+5]=-.05}if(Se.loose&&!Xt&&Math.random()<B*1.4){let Jt=Se.p[Oe-1];se(Jt.x,Jt.y,5,.5)}}Rt.attributes.position.needsUpdate=!0;for(let Se=0;Se<Ft;Se++)L[Se]>0&&(L[Se]-=B*1.3,rt[Se*2+1]-=B*1.7,Kt[Se*3]+=rt[Se*2]*B,Kt[Se*3+1]+=rt[Se*2+1]*B);if(It&&!Xt&&Math.random()<B*5){let Se=[[-.23,.55],[-.17,.64],[.09,.6],[.2,.52]][Math.floor(qt(4))],Gt=me<1?.8:Math.max(1,me/1.7778);se(Se[0]*Gt,(Se[1]-.5)*Gt+.5+(me<1?.1:0),6,.5)}zt.attributes.position.needsUpdate=zt.attributes.life.needsUpdate=zt.attributes.size.needsUpdate=!0;let yr=le<.85?0:le<2.35?1:le<4.05?2:le>4.62?3:-1,pa=nt.open||yr===0&&Ie<2||yr===1&&le<1.1||yr===2&&le<2.6?-1:yr;ut.s!==pa&&(ut.s=pa,z.forEach((Se,Gt)=>{Se.classList.toggle("in",Gt===pa),Se.inert=Gt!==pa}));let Vl=le>4.12?3:Math.max(yr,0);if(ut.l!==Vl&&(ut.l=Vl,ve.forEach((Se,Gt)=>Gt===Vl?Se.setAttribute("aria-current","step"):Se.removeAttribute("aria-current"))),!Xt&&ys&&(F.style.transform=`translate3d(${(-we.x*16).toFixed(1)}px,${(we.y*11).toFixed(1)}px,0)`),It){let Se=!ys&&K-ce.at>1.6,Gt=Se?(we.x/me+.5)*Z:ce.cx??Z/2,vr=Se?(.5-we.y)*he:ce.cy??he/2;fe(pt,"x","vx",Gt,13,B,.62),fe(pt,"y","vy",vr,13,B,.62);let Jt=Math.hypot(pt.vx,pt.vy),vi=Math.atan2(pt.vy,pt.vx),_i=Xt?0:en(Jt/4200,0,.4);Le.style.transform=`translate3d(${pt.x}px,${pt.y}px,0) rotate(${vi}rad) scale(${1+_i},${1-_i}) rotate(${-vi}rad)`,Le.classList.toggle("blink",Gh>.3)}else ys&&(Le.style.transform=`translate3d(${ce.cx??-99}px,${ce.cy??-99}px,0)`);if(Be<.995&&(Re.visible=!0,Bt.setRenderTarget(ue),Bt.clear(),Bt.render(m,w),Bt.setRenderTarget(null)),Bt.clear(),Be>0&&(Bt.render(v,w),Be>=.5)){let Se=m.children.filter(Gt=>Gt!==Re&&Gt.visible);Se.forEach(Gt=>Gt.visible=!1),Bt.render(m,w),Se.forEach(Gt=>Gt.visible=!0)}O.visible&&Bt.render(x,w)}let wt=0,Zt=0,Ne=0,ln=!0;location.hash==="#step"&&(window.robot={step:ut,ptr:ce,g:ge,setNow:(B,le)=>{ce.x=B,ce.y=le,ce.at=K,ce.cx=(B/me+.5)*Z,ce.cy=(.5-le)*he},grab:gi,tap:ur,get now(){return K}},ln=!1),rp(nt),window.robot&&(window.robot.R=nt),lr.classList.add("ready");function vt(B){let le=Math.min(.05,(B-wt)/1e3||.016);wt=B,de?.raf(B),B>4e3&&Ne++<400&&(Zt+=le>.026?1:0,Ne%80===0&&(Zt>45&&C>.8&&(C=Math.max(.75,C*.8),oe()),Zt=0)),document.hidden||ut(le,scrollY/innerHeight),requestAnimationFrame(vt)}ln&&requestAnimationFrame(vt)}})();
/*! For license information please see main.js.LEGAL.txt */
