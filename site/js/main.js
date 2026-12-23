(()=>{var pm=Object.defineProperty;var mm=(i,e,t)=>e in i?pm(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var Te=(i,e,t)=>mm(i,typeof e!="symbol"?e+"":e,t);var Zh=0,Vc=1,Qh=2;var sr=1,ed=2,na=3,is=0,Mi=1,zi=2,_s=0,sa=1,Wc=2,qc=3,Xc=4,Wo=5;var ws=100,td=101,id=102,nd=103,sd=104,ad=200,qo=201,rd=202,od=203,$c=204,ar=205,ld=206,cd=207,ud=208,hd=209,dd=210,fd=211,pd=212,md=213,gd=214,co=0,uo=1,ho=2,Ks=3,fo=4,po=5,mo=6,go=7,Yc=0,yd=1,vd=2,fn=0,jc=1,Jc=2,Kc=3,Zc=4,Qc=5,eu=6,tu=7;var iu=300,Fn=301,ns=302,rr=303,or=304,yo=1e3,on=1001,vo=1002,$t=1003,Xo=1004;var nu=1005;var wi=1006,xd=1007;var On=1008;var Pi=1009,su=1010,au=1011,aa=1012,$o=1013,Zi=1014,Bi=1015,Qi=1016,Yo=1017,jo=1018,Ss=1020,ru=35902,ou=35899,lu=1021,cu=1022,en=1023,cn=1026,pn=1027,uu=1028,Jo=1029,ss=1030,Ko=1031;var Zo=1033,lr=33776,cr=33777,ur=33778,hr=33779,Qo=35840,el=35841,tl=35842,il=35843,nl=36196,sl=37492,al=37496,rl=37488,ol=37489,dr=37490,ll=37491,cl=37808,ul=37809,hl=37810,dl=37811,fl=37812,pl=37813,ml=37814,gl=37815,yl=37816,vl=37817,xl=37818,bl=37819,_l=37820,wl=37821,Sl=36492,Ml=36494,Tl=36495,Al=36283,El=36284,fr=36285,Il=36286;var Ha=2300,xo=2301,oo=2302,Uc=2303,Fc=2400,Oc=2401,zc=2402;var bd=3200;var hu=0,_d=1,tn="",Ri="srgb",ys="srgb-linear",Va="linear",At="srgb";var lo=7680;var wd=519,Sd=512,Md=513,Td=514,du=515,Ad=516,Ed=517,fu=518,pu=519,Id=35044;var mu="300 es",Ui=2e3,Wa=2001;function gm(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}var ym={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ym.Float16Array=Float16Array);function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function qa(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Cd(){let i=qa("canvas");return i.style.display="block",i}var Ah={},Zs=null;function gu(...i){let e="THREE."+i.shift();Zs?Zs("log",e,...i):console.log(e,...i)}function Rd(i){let e=i[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=i[1];t&&t.isStackTrace?i[0]+=" "+t.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function Xe(...i){i=Rd(i);let e="THREE."+i.shift();if(Zs)Zs("warn",e,...i);else{let t=i[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...i)}}function We(...i){i=Rd(i);let e="THREE."+i.shift();if(Zs)Zs("error",e,...i);else{let t=i[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...i)}}function ln(...i){let e=i.join(" ");e in Ah||(Ah[e]=!0,Xe(...i))}function kd(i,e,t){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:n()}}setTimeout(a,t)})}var Pd={[co]:co,[ho]:mo,[fo]:fo,[Ks]:po,[uo]:uo,[mo]:ho,[go]:go,[po]:Ks},un=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let s=n[e];if(s!==void 0){let a=s.indexOf(t);a!==-1&&s.splice(a,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let s=n.slice(0);for(let a=0,r=s.length;a<r;a++)s[a].call(this,e);e.target=null}}},gi=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fc=Math.PI/180,bo=180/Math.PI;function pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(gi[i&255]+gi[i>>8&255]+gi[i>>16&255]+gi[i>>24&255]+"-"+gi[e&255]+gi[e>>8&255]+"-"+gi[e>>16&15|64]+gi[e>>24&255]+"-"+gi[t&63|128]+gi[t>>8&255]+"-"+gi[t>>16&255]+gi[t>>24&255]+gi[n&255]+gi[n>>8&255]+gi[n>>16&255]+gi[n>>24&255]).toLowerCase()}function dt(i,e,t){return Math.max(e,Math.min(t,i))}function xm(i,e){return(i%e+e)%e}function pc(i,e,t){return(1-t)*i+t*e}function Cl(i){return Math.pow(2,Math.floor(Math.log2(i)))}function yu(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function bm(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/t,-1)}function _m(i,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return i;let t=yu(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*t)}var wu=class wu{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6],this.y=s[1]*t+s[4]*n+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),s=Math.sin(t),a=this.x-e.x,r=this.y-e.y;return this.x=a*n-r*s+e.x,this.y=a*s+r*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};wu.prototype.isVector2=!0;var $e=wu,hn=class{constructor(e=0,t=0,n=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=s}static slerpFlat(e,t,n,s,a,r,o){let l=n[s+0],c=n[s+1],u=n[s+2],g=n[s+3],h=a[r+0],m=a[r+1],v=a[r+2],_=a[r+3];if(g!==_||l!==h||c!==m||u!==v){let p=l*h+c*m+u*v+g*_;p<0&&(h=-h,m=-m,v=-v,_=-_,p=-p);let d=1-o;if(p<.9995){let w=Math.acos(p),E=Math.sin(w);d=Math.sin(d*w)/E,o=Math.sin(o*w)/E,l=l*d+h*o,c=c*d+m*o,u=u*d+v*o,g=g*d+_*o}else{l=l*d+h*o,c=c*d+m*o,u=u*d+v*o,g=g*d+_*o;let w=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=w,c*=w,u*=w,g*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,n,s,a,r){let o=n[s],l=n[s+1],c=n[s+2],u=n[s+3],g=a[r],h=a[r+1],m=a[r+2],v=a[r+3];return e[t]=o*v+u*g+l*m-c*h,e[t+1]=l*v+u*h+c*g-o*m,e[t+2]=c*v+u*m+o*h-l*g,e[t+3]=u*v-o*g-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,s){return this._x=e,this._y=t,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,s=e._y,a=e._z,r=e._order,o=Math.cos,l=Math.sin,c=o(n/2),u=o(s/2),g=o(a/2),h=l(n/2),m=l(s/2),v=l(a/2);switch(r){case"XYZ":this._x=h*u*g+c*m*v,this._y=c*m*g-h*u*v,this._z=c*u*v+h*m*g,this._w=c*u*g-h*m*v;break;case"YXZ":this._x=h*u*g+c*m*v,this._y=c*m*g-h*u*v,this._z=c*u*v-h*m*g,this._w=c*u*g+h*m*v;break;case"ZXY":this._x=h*u*g-c*m*v,this._y=c*m*g+h*u*v,this._z=c*u*v+h*m*g,this._w=c*u*g-h*m*v;break;case"ZYX":this._x=h*u*g-c*m*v,this._y=c*m*g+h*u*v,this._z=c*u*v-h*m*g,this._w=c*u*g+h*m*v;break;case"YZX":this._x=h*u*g+c*m*v,this._y=c*m*g+h*u*v,this._z=c*u*v-h*m*g,this._w=c*u*g-h*m*v;break;case"XZY":this._x=h*u*g-c*m*v,this._y=c*m*g-h*u*v,this._z=c*u*v+h*m*g,this._w=c*u*g+h*m*v;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+r)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,s=Math.sin(n);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],s=t[4],a=t[8],r=t[1],o=t[5],l=t[9],c=t[2],u=t[6],g=t[10],h=n+o+g;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(a-c)*m,this._z=(r-s)*m}else if(n>o&&n>g){let m=2*Math.sqrt(1+n-o-g);this._w=(u-l)/m,this._x=.25*m,this._y=(s+r)/m,this._z=(a+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-n-g);this._w=(a-c)/m,this._x=(s+r)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+g-n-o);this._w=(r-s)/m,this._x=(a+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let s=Math.min(1,t/n);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+r*o+s*c-a*l,this._y=s*u+r*l+a*o-n*c,this._z=a*u+r*c+n*l-s*o,this._w=r*u-n*o-s*l-a*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,s=e._y,a=e._z,r=e._w,o=this.dot(e);o<0&&(n=-n,s=-s,a=-a,r=-r,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this._onChangeCallback()}else this._x=this._x*l+n*t,this._y=this._y*l+s*t,this._z=this._z*l+a*t,this._w=this._w*l+r*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(e),s*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Su=class Su{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Eh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Eh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[3]*n+a[6]*s,this.y=a[1]*t+a[4]*n+a[7]*s,this.z=a[2]*t+a[5]*n+a[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=e.elements,r=1/(a[3]*t+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*t+a[4]*n+a[8]*s+a[12])*r,this.y=(a[1]*t+a[5]*n+a[9]*s+a[13])*r,this.z=(a[2]*t+a[6]*n+a[10]*s+a[14])*r,this}applyQuaternion(e){let t=this.x,n=this.y,s=this.z,a=e.x,r=e.y,o=e.z,l=e.w,c=2*(r*s-o*n),u=2*(o*t-a*s),g=2*(a*n-r*t);return this.x=t+l*c+r*g-o*u,this.y=n+l*u+o*c-a*g,this.z=s+l*g+a*u-r*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,s=this.z,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*s,this.y=a[1]*t+a[5]*n+a[9]*s,this.z=a[2]*t+a[6]*n+a[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,s=e.y,a=e.z,r=t.x,o=t.y,l=t.z;return this.x=s*l-a*o,this.y=a*r-n*l,this.z=n*o-s*r,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return mc.copy(this).projectOnVector(e),this.sub(mc)}reflect(e){return this.sub(mc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,s=this.z-e.z;return t*t+n*n+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let s=Math.sin(t)*e;return this.x=s*Math.sin(n),this.y=Math.cos(t)*e,this.z=s*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Su.prototype.isVector3=!0;var J=Su,mc=new J,Eh=new hn,Mu=class Mu{constructor(e,t,n,s,a,r,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c)}set(e,t,n,s,a,r,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=a,u[5]=l,u[6]=n,u[7]=r,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[3],l=n[6],c=n[1],u=n[4],g=n[7],h=n[2],m=n[5],v=n[8],_=s[0],p=s[3],d=s[6],w=s[1],E=s[4],S=s[7],A=s[2],M=s[5],f=s[8];return a[0]=r*_+o*w+l*A,a[3]=r*p+o*E+l*M,a[6]=r*d+o*S+l*f,a[1]=c*_+u*w+g*A,a[4]=c*p+u*E+g*M,a[7]=c*d+u*S+g*f,a[2]=h*_+m*w+v*A,a[5]=h*p+m*E+v*M,a[8]=h*d+m*S+v*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*r*u-t*o*c-n*a*u+n*o*l+s*a*c-s*r*l}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=u*r-o*c,h=o*l-u*a,m=c*a-r*l,v=t*g+n*h+s*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=g*_,e[1]=(s*c-u*n)*_,e[2]=(o*n-s*r)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*a-o*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(r*t-n*a)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,s,a,r,o){let l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*r+c*o)+r+e,-s*c,s*l,-s*(-c*r+l*o)+o+t,0,0,1),this}scale(e,t){return ln("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(gc.makeScale(e,t)),this}rotate(e){return ln("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(gc.makeRotation(-e)),this}translate(e,t){return ln("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(gc.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<9;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Mu.prototype.isMatrix3=!0;var je=Mu,gc=new je,Ih=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ch=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function wm(){let i={enabled:!0,workingColorSpace:ys,spaces:{},convert:function(s,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===At&&(s.r=Dn(s.r),s.g=Dn(s.g),s.b=Dn(s.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(s.applyMatrix3(this.spaces[a].toXYZ),s.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===At&&(s.r=Js(s.r),s.g=Js(s.g),s.b=Js(s.b))),s},workingToColorSpace:function(s,a){return this.convert(s,this.workingColorSpace,a)},colorSpaceToWorking:function(s,a){return this.convert(s,a,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===tn?Va:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,a=this.workingColorSpace){return s.fromArray(this.spaces[a].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,a,r){return s.copy(this.spaces[r].fromXYZ).multiply(this.spaces[a].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ys]:{primaries:e,whitePoint:n,transfer:Va,toXYZ:Ih,fromXYZ:Ch,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Ih,fromXYZ:Ch,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),i}var ot=wm();function Dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Js(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,_o=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=qa("canvas")),Fs.width=e.width,Fs.height=e.height;let s=Fs.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=qa("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let s=n.getImageData(0,0,e.width,e.height),a=s.data;for(let r=0;r<a.length;r++)a[r]=Dn(a[r]/255)*255;return n.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Dn(t[n]/255)*255):t[n]=Dn(t[n]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Sm=0,Qs=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Sm++}),this.uuid=pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let r=0,o=s.length;r<o;r++)s[r].isDataTexture?a.push(yc(s[r].image)):a.push(yc(s[r]))}else a=yc(s);n.url=a}return t||(e.images[this.uuid]=n),n}};function yc(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?_o.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var Mm=0,vc=new J,xi=class i extends un{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=on,s=on,a=wi,r=On,o=en,l=Pi,c=i.DEFAULT_ANISOTROPY,u=tn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mm++}),this.uuid=pr(),this.name="",this.source=new Qs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $e(0,0),this.repeat=new $e(1,1),this.center=new $e(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(vc).x}get height(){return this.source.getSize(vc).y}get depth(){return this.source.getSize(vc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iu)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yo:e.x=e.x-Math.floor(e.x);break;case on:e.x=e.x<0?0:1;break;case vo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yo:e.y=e.y-Math.floor(e.y);break;case on:e.y=e.y<0?0:1;break;case vo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xi.DEFAULT_IMAGE=null;xi.DEFAULT_MAPPING=iu;xi.DEFAULT_ANISOTROPY=1;var Tu=class Tu{constructor(e=0,t=0,n=0,s=1){this.x=e,this.y=t,this.z=n,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,s){return this.x=e,this.y=t,this.z=n,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,s=this.z,a=this.w,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*s+r[12]*a,this.y=r[1]*t+r[5]*n+r[9]*s+r[13]*a,this.z=r[2]*t+r[6]*n+r[10]*s+r[14]*a,this.w=r[3]*t+r[7]*n+r[11]*s+r[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=dt(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,s,a,l=e.elements,c=l[0],u=l[4],g=l[8],h=l[1],m=l[5],v=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(g-_)<.01&&Math.abs(v-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+_)<.1&&Math.abs(v+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let E=(c+1)/2,S=(m+1)/2,A=(d+1)/2,M=(u+h)/4,f=(g+_)/4,T=(v+p)/4;return E>S&&E>A?E<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(E),s=M/n,a=f/n):S>A?S<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(S),n=M/s,a=T/s):A<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(A),n=f/a,s=T/a),this.set(n,s,a,t),this}let w=Math.sqrt((p-v)*(p-v)+(g-_)*(g-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(p-v)/w,this.y=(g-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Tu.prototype.isVector4=!0;var zt=Tu,wo=class extends un{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new zt(0,0,e,t),this.scissorTest=!1,this.viewport=new zt(0,0,e,t),this.textures=[];let s=n.count;for(let a=0;a<s;a++)this.textures[a]=new xi({width:e,height:t,depth:n.depth}),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let a=0,r=this.textures.length;a<r;a++){let o=this.textures[a],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Qs(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},bi=class extends wo{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Xa=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var So=class extends xi{constructor(e=null,t=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:s},this.magFilter=$t,this.minFilter=$t,this.wrapR=on,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Vo=class Vo{constructor(e,t,n,s,a,r,o,l,c,u,g,h,m,v,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,s,a,r,o,l,c,u,g,h,m,v,_,p)}set(e,t,n,s,a,r,o,l,c,u,g,h,m,v,_,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=n,d[12]=s,d[1]=a,d[5]=r,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=g,d[14]=h,d[3]=m,d[7]=v,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Vo().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,s=1/Os.setFromMatrixColumn(e,0).length(),a=1/Os.setFromMatrixColumn(e,1).length(),r=1/Os.setFromMatrixColumn(e,2).length();return t[0]=n[0]*s,t[1]=n[1]*s,t[2]=n[2]*s,t[3]=0,t[4]=n[4]*a,t[5]=n[5]*a,t[6]=n[6]*a,t[7]=0,t[8]=n[8]*r,t[9]=n[9]*r,t[10]=n[10]*r,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,s=e.y,a=e.z,r=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),u=Math.cos(a),g=Math.sin(a);if(e.order==="XYZ"){let h=r*u,m=r*g,v=o*u,_=o*g;t[0]=l*u,t[4]=-l*g,t[8]=c,t[1]=m+v*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=v+m*c,t[10]=r*l}else if(e.order==="YXZ"){let h=l*u,m=l*g,v=c*u,_=c*g;t[0]=h+_*o,t[4]=v*o-m,t[8]=r*c,t[1]=r*g,t[5]=r*u,t[9]=-o,t[2]=m*o-v,t[6]=_+h*o,t[10]=r*l}else if(e.order==="ZXY"){let h=l*u,m=l*g,v=c*u,_=c*g;t[0]=h-_*o,t[4]=-r*g,t[8]=v+m*o,t[1]=m+v*o,t[5]=r*u,t[9]=_-h*o,t[2]=-r*c,t[6]=o,t[10]=r*l}else if(e.order==="ZYX"){let h=r*u,m=r*g,v=o*u,_=o*g;t[0]=l*u,t[4]=v*c-m,t[8]=h*c+_,t[1]=l*g,t[5]=_*c+h,t[9]=m*c-v,t[2]=-c,t[6]=o*l,t[10]=r*l}else if(e.order==="YZX"){let h=r*l,m=r*c,v=o*l,_=o*c;t[0]=l*u,t[4]=_-h*g,t[8]=v*g+m,t[1]=g,t[5]=r*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*g+v,t[10]=h-_*g}else if(e.order==="XZY"){let h=r*l,m=r*c,v=o*l,_=o*c;t[0]=l*u,t[4]=-g,t[8]=c*u,t[1]=h*g+_,t[5]=r*u,t[9]=m*g-v,t[2]=v*g-m,t[6]=o*u,t[10]=_*g+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Tm,e,Am)}lookAt(e,t,n){let s=this.elements;return Ii.subVectors(e,t),Ii.lengthSq()===0&&(Ii.z=1),Ii.normalize(),Xn.crossVectors(n,Ii),Xn.lengthSq()===0&&(Math.abs(n.z)===1?Ii.x+=1e-4:Ii.z+=1e-4,Ii.normalize(),Xn.crossVectors(n,Ii)),Xn.normalize(),Nr.crossVectors(Ii,Xn),s[0]=Xn.x,s[4]=Nr.x,s[8]=Ii.x,s[1]=Xn.y,s[5]=Nr.y,s[9]=Ii.y,s[2]=Xn.z,s[6]=Nr.z,s[10]=Ii.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,s=t.elements,a=this.elements,r=n[0],o=n[4],l=n[8],c=n[12],u=n[1],g=n[5],h=n[9],m=n[13],v=n[2],_=n[6],p=n[10],d=n[14],w=n[3],E=n[7],S=n[11],A=n[15],M=s[0],f=s[4],T=s[8],D=s[12],R=s[1],U=s[5],Y=s[9],L=s[13],V=s[2],Z=s[6],ne=s[10],q=s[14],se=s[3],X=s[7],re=s[11],be=s[15];return a[0]=r*M+o*R+l*V+c*se,a[4]=r*f+o*U+l*Z+c*X,a[8]=r*T+o*Y+l*ne+c*re,a[12]=r*D+o*L+l*q+c*be,a[1]=u*M+g*R+h*V+m*se,a[5]=u*f+g*U+h*Z+m*X,a[9]=u*T+g*Y+h*ne+m*re,a[13]=u*D+g*L+h*q+m*be,a[2]=v*M+_*R+p*V+d*se,a[6]=v*f+_*U+p*Z+d*X,a[10]=v*T+_*Y+p*ne+d*re,a[14]=v*D+_*L+p*q+d*be,a[3]=w*M+E*R+S*V+A*se,a[7]=w*f+E*U+S*Z+A*X,a[11]=w*T+E*Y+S*ne+A*re,a[15]=w*D+E*L+S*q+A*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[12],r=e[1],o=e[5],l=e[9],c=e[13],u=e[2],g=e[6],h=e[10],m=e[14],v=e[3],_=e[7],p=e[11],d=e[15],w=l*m-c*h,E=o*m-c*g,S=o*h-l*g,A=r*m-c*u,M=r*h-l*u,f=r*g-o*u;return t*(_*w-p*E+d*S)-n*(v*w-p*A+d*M)+s*(v*E-_*A+d*f)-a*(v*S-_*M+p*f)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],s=e[8],a=e[1],r=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(r*u-o*c)-n*(a*u-o*l)+s*(a*c-r*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],s=e[2],a=e[3],r=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=e[9],h=e[10],m=e[11],v=e[12],_=e[13],p=e[14],d=e[15],w=t*o-n*r,E=t*l-s*r,S=t*c-a*r,A=n*l-s*o,M=n*c-a*o,f=s*c-a*l,T=u*_-g*v,D=u*p-h*v,R=u*d-m*v,U=g*p-h*_,Y=g*d-m*_,L=h*d-m*p,V=w*L-E*Y+S*U+A*R-M*D+f*T;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/V;return e[0]=(o*L-l*Y+c*U)*Z,e[1]=(s*Y-n*L-a*U)*Z,e[2]=(_*f-p*M+d*A)*Z,e[3]=(h*M-g*f-m*A)*Z,e[4]=(l*R-r*L-c*D)*Z,e[5]=(t*L-s*R+a*D)*Z,e[6]=(p*S-v*f-d*E)*Z,e[7]=(u*f-h*S+m*E)*Z,e[8]=(r*Y-o*R+c*T)*Z,e[9]=(n*R-t*Y-a*T)*Z,e[10]=(v*M-_*S+d*w)*Z,e[11]=(g*S-u*M-m*w)*Z,e[12]=(o*D-r*U-l*T)*Z,e[13]=(t*U-n*D+s*T)*Z,e[14]=(_*E-v*A-p*w)*Z,e[15]=(u*A-g*E+h*w)*Z,this}scale(e){let t=this.elements,n=e.x,s=e.y,a=e.z;return t[0]*=n,t[4]*=s,t[8]*=a,t[1]*=n,t[5]*=s,t[9]*=a,t[2]*=n,t[6]*=s,t[10]*=a,t[3]*=n,t[7]*=s,t[11]*=a,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,s))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),s=Math.sin(t),a=1-n,r=e.x,o=e.y,l=e.z,c=a*r,u=a*o;return this.set(c*r+n,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+n,u*l-s*r,0,c*l-s*o,u*l+s*r,a*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,s,a,r){return this.set(1,n,a,0,e,1,r,0,t,s,1,0,0,0,0,1),this}compose(e,t,n){let s=this.elements,a=t._x,r=t._y,o=t._z,l=t._w,c=a+a,u=r+r,g=o+o,h=a*c,m=a*u,v=a*g,_=r*u,p=r*g,d=o*g,w=l*c,E=l*u,S=l*g,A=n.x,M=n.y,f=n.z;return s[0]=(1-(_+d))*A,s[1]=(m+S)*A,s[2]=(v-E)*A,s[3]=0,s[4]=(m-S)*M,s[5]=(1-(h+d))*M,s[6]=(p+w)*M,s[7]=0,s[8]=(v+E)*f,s[9]=(p-w)*f,s[10]=(1-(h+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,n){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let a=this.determinantAffine();if(a===0)return n.set(1,1,1),t.identity(),this;let r=Os.set(s[0],s[1],s[2]).length(),o=Os.set(s[4],s[5],s[6]).length(),l=Os.set(s[8],s[9],s[10]).length();a<0&&(r=-r),Xi.copy(this);let c=1/r,u=1/o,g=1/l;return Xi.elements[0]*=c,Xi.elements[1]*=c,Xi.elements[2]*=c,Xi.elements[4]*=u,Xi.elements[5]*=u,Xi.elements[6]*=u,Xi.elements[8]*=g,Xi.elements[9]*=g,Xi.elements[10]*=g,t.setFromRotationMatrix(Xi),n.x=r,n.y=o,n.z=l,this}makePerspective(e,t,n,s,a,r,o=Ui,l=!1){let c=this.elements,u=2*a/(t-e),g=2*a/(n-s),h=(t+e)/(t-e),m=(n+s)/(n-s),v,_;if(l)v=a/(r-a),_=r*a/(r-a);else if(o===Ui)v=-(r+a)/(r-a),_=-2*r*a/(r-a);else if(o===Wa)v=-r/(r-a),_=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,s,a,r,o=Ui,l=!1){let c=this.elements,u=2/(t-e),g=2/(n-s),h=-(t+e)/(t-e),m=-(n+s)/(n-s),v,_;if(l)v=1/(r-a),_=r/(r-a);else if(o===Ui)v=-2/(r-a),_=-(r+a)/(r-a);else if(o===Wa)v=-1/(r-a),_=-a/(r-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let s=0;s<16;s++)if(t[s]!==n[s])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};Vo.prototype.isMatrix4=!0;var qt=Vo,Os=new J,Xi=new qt,Tm=new J(0,0,0),Am=new J(1,1,1),Xn=new J,Nr=new J,Ii=new J,Rh=new qt,kh=new hn,Jn=class i{constructor(e=0,t=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,s=this._order){return this._x=e,this._y=t,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let s=e.elements,a=s[0],r=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,a),this._z=0);break;case"ZXY":this._x=Math.asin(dt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-dt(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(dt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,a)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-dt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return kh.setFromEuler(this),this.setFromQuaternion(kh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var $a=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Em=0,Ph=new J,zs=new hn,Cn=new qt,Dr=new J,Oa=new J,Im=new J,Cm=new hn,Lh=new J(1,0,0),Nh=new J(0,1,0),Dh=new J(0,0,1),Uh={type:"added"},Rm={type:"removed"},Bs={type:"childadded",child:null},xc={type:"childremoved",child:null},bc=!0,_c=!0,Ki=class i extends un{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new J,t=new Jn,n=new hn,s=new J(1,1,1);function a(){n.setFromEuler(t,!1)}function r(){t.setFromQuaternion(n,void 0,!1)}t._onChange(a),n._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new qt},normalMatrix:{value:new je}}),this.matrix=new qt,this.matrixWorld=new qt,this.matrixAutoUpdate=bc,this.matrixWorldAutoUpdate=_c,this.matrixWorldNeedsUpdate=!1,this.layers=new $a,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Lh,e)}rotateY(e){return this.rotateOnAxis(Nh,e)}rotateZ(e){return this.rotateOnAxis(Dh,e)}translateOnAxis(e,t){return Ph.copy(e).applyQuaternion(this.quaternion),this.position.add(Ph.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Lh,e)}translateY(e){return this.translateOnAxis(Nh,e)}translateZ(e){return this.translateOnAxis(Dh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dr.copy(e):Dr.set(e,t,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Oa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cn.lookAt(Oa,Dr,this.up):Cn.lookAt(Dr,Oa,this.up),this.quaternion.setFromRotationMatrix(Cn),s&&(Cn.extractRotation(s.matrixWorld),zs.setFromRotationMatrix(Cn),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Uh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Rm),xc.child=e,this.dispatchEvent(xc),xc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Uh),Bs.child=e,this.dispatchEvent(Bs),Bs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,s=this.children.length;n<s;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let s=this.children;for(let a=0,r=s.length;a<r;a++)s[a].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,e,Im),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Oa,Cm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,s=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*n-a[8]*s,a[13]+=n-a[1]*t-a[5]*n-a[9]*s,a[14]+=s-a[2]*t-a[6]*n-a[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,s=t.length;n<s;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let a=this.children;for(let r=0,o=a.length;r<o;r++)a[r].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];a(e.shapes,g)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));s.material=o}else s.material=a(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(a(e.animations,l))}}if(t){let o=r(e.geometries),l=r(e.materials),c=r(e.textures),u=r(e.images),g=r(e.shapes),h=r(e.skeletons),m=r(e.animations),v=r(e.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),g.length>0&&(n.shapes=g),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=s,n;function r(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let s=e.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ln('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),bc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ln('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),_c=e}};Ki.DEFAULT_UP=new J(0,1,0);var Nn=class extends Ki{constructor(){super(),this.isGroup=!0,this.type="Group"}},km={type:"move"},ea=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Nn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Nn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Nn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let s=null,a=null,r=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){r=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,n),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=u.position.distanceTo(g.position),m=.02,v=.005;c.inputState.pinching&&h>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(km)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Nn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ld={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ds={h:0,s:0,l:0};function wc(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Ri){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ot.colorSpaceToWorking(this,t),this}setRGB(e,t,n,s=ot.workingColorSpace){return this.r=e,this.g=t,this.b=n,ot.colorSpaceToWorking(this,s),this}setHSL(e,t,n,s=ot.workingColorSpace){if(e=xm(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let a=n<=.5?n*(1+t):n+t-n*t,r=2*n-a;this.r=wc(r,a,e+1/3),this.g=wc(r,a,e),this.b=wc(r,a,e-1/3)}return ot.colorSpaceToWorking(this,s),this}setStyle(e,t=Ri){function n(a){a!==void 0&&parseFloat(a)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let a,r=s[1],o=s[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setRGB(Math.min(100,parseFloat(a[1]))/100,Math.min(100,parseFloat(a[2]))/100,Math.min(100,parseFloat(a[3]))/100,t);break;case"hsl":case"hsla":if(a=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let a=s[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(r===6)return this.setHex(parseInt(a,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Ri){let n=Ld[e.toLowerCase()];return n!==void 0?this.setHex(n,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Dn(e.r),this.g=Dn(e.g),this.b=Dn(e.b),this}copyLinearToSRGB(e){return this.r=Js(e.r),this.g=Js(e.g),this.b=Js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Ri){return ot.workingToColorSpace(yi.copy(this),e),Math.round(dt(yi.r*255,0,255))*65536+Math.round(dt(yi.g*255,0,255))*256+Math.round(dt(yi.b*255,0,255))}getHexString(e=Ri){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ot.workingColorSpace){ot.workingToColorSpace(yi.copy(this),t);let n=yi.r,s=yi.g,a=yi.b,r=Math.max(n,s,a),o=Math.min(n,s,a),l,c,u=(o+r)/2;if(o===r)l=0,c=0;else{let g=r-o;switch(c=u<=.5?g/(r+o):g/(2-r-o),r){case n:l=(s-a)/g+(s<a?6:0);break;case s:l=(a-n)/g+2;break;case a:l=(n-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ot.workingColorSpace){return ot.workingToColorSpace(yi.copy(this),t),e.r=yi.r,e.g=yi.g,e.b=yi.b,e}getStyle(e=Ri){ot.workingToColorSpace(yi.copy(this),e);let t=yi.r,n=yi.g,s=yi.b;return e!==Ri?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(e,t,n){return this.getHSL($i),this.setHSL($i.h+e,$i.s+t,$i.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL($i),e.getHSL(ds),$i.s===0&&($i.h=ds.h),ds.s===0&&(ds.h=$i.h);let n=pc($i.h,ds.h,t),s=pc($i.s,ds.s,t),a=pc($i.l,ds.l,t);return this.setHSL(n,s,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,s=this.b,a=e.elements;return this.r=a[0]*t+a[3]*n+a[6]*s,this.g=a[1]*t+a[4]*n+a[7]*s,this.b=a[2]*t+a[5]*n+a[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yi=new Qe;Qe.NAMES=Ld;var vs=class extends Ki{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yi=new J,Rn=new J,Sc=new J,kn=new J,Gs=new J,Hs=new J,Fh=new J,Mc=new J,Tc=new J,Ac=new J,Ec=new zt,Ic=new zt,Cc=new zt,Ya=class i{constructor(e=new J,t=new J,n=new J){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,s){s.subVectors(n,t),Yi.subVectors(e,t),s.cross(Yi);let a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(e,t,n,s,a){Yi.subVectors(s,t),Rn.subVectors(n,t),Sc.subVectors(e,t);let r=Yi.dot(Yi),o=Yi.dot(Rn),l=Yi.dot(Sc),c=Rn.dot(Rn),u=Rn.dot(Sc),g=r*c-o*o;if(g===0)return a.set(0,0,0),null;let h=1/g,m=(c*l-o*u)*h,v=(r*u-o*l)*h;return a.set(1-m-v,v,m)}static containsPoint(e,t,n,s){return this.getBarycoord(e,t,n,s,kn)===null?!1:kn.x>=0&&kn.y>=0&&kn.x+kn.y<=1}static getInterpolation(e,t,n,s,a,r,o,l){return this.getBarycoord(e,t,n,s,kn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,kn.x),l.addScaledVector(r,kn.y),l.addScaledVector(o,kn.z),l)}static getInterpolatedAttribute(e,t,n,s,a,r){return Ec.setScalar(0),Ic.setScalar(0),Cc.setScalar(0),Ec.fromBufferAttribute(e,t),Ic.fromBufferAttribute(e,n),Cc.fromBufferAttribute(e,s),r.setScalar(0),r.addScaledVector(Ec,a.x),r.addScaledVector(Ic,a.y),r.addScaledVector(Cc,a.z),r}static isFrontFacing(e,t,n,s){return Yi.subVectors(n,t),Rn.subVectors(e,t),Yi.cross(Rn).dot(s)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,s){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,n,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yi.subVectors(this.c,this.b),Rn.subVectors(this.a,this.b),Yi.cross(Rn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,s,a){return i.getInterpolation(e,this.a,this.b,this.c,t,n,s,a)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,s=this.b,a=this.c,r,o;Gs.subVectors(s,n),Hs.subVectors(a,n),Mc.subVectors(e,n);let l=Gs.dot(Mc),c=Hs.dot(Mc);if(l<=0&&c<=0)return t.copy(n);Tc.subVectors(e,s);let u=Gs.dot(Tc),g=Hs.dot(Tc);if(u>=0&&g<=u)return t.copy(s);let h=l*g-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return r=l/(l-u),t.copy(n).addScaledVector(Gs,r);Ac.subVectors(e,a);let m=Gs.dot(Ac),v=Hs.dot(Ac);if(v>=0&&m<=v)return t.copy(a);let _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return o=c/(c-v),t.copy(n).addScaledVector(Hs,o);let p=u*v-m*g;if(p<=0&&g-u>=0&&m-v>=0)return Fh.subVectors(a,s),o=(g-u)/(g-u+(m-v)),t.copy(s).addScaledVector(Fh,o);let d=1/(p+_+h);return r=_*d,o=h*d,t.copy(n).addScaledVector(Gs,r).addScaledVector(Hs,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Kn=class{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let a=n.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let r=0,o=a.count;r<o;r++)e.isMesh===!0?e.getVertexPosition(r,ji):ji.fromBufferAttribute(a,r),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ur.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ur.copy(n.boundingBox)),Ur.applyMatrix4(e.matrixWorld),this.union(Ur)}let s=e.children;for(let a=0,r=s.length;a<r;a++)this.expandByObject(s[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(za),Fr.subVectors(this.max,za),Vs.subVectors(e.a,za),Ws.subVectors(e.b,za),qs.subVectors(e.c,za),!Rc(Pm,Vs,Ws,qs,Fr)))return!1;$n.subVectors(Ws,Vs),Yn.subVectors(qs,Ws),fs.subVectors(Vs,qs);let t=[0,-$n.z,$n.y,0,-Yn.z,Yn.y,0,-fs.z,fs.y,$n.z,0,-$n.x,Yn.z,0,-Yn.x,fs.z,0,-fs.x,-$n.y,$n.x,0,-Yn.y,Yn.x,0,-fs.y,fs.x,0];return Rc(t,Vs,Ws,qs,Fr)?(Or.crossVectors($n,Yn),t=[Or.x,Or.y,Or.z],Rc(t,Vs,Ws,qs,Fr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Pn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Pn=[new J,new J,new J,new J,new J,new J,new J,new J],ji=new J,Ur=new Kn,Vs=new J,Ws=new J,qs=new J,$n=new J,Yn=new J,fs=new J,za=new J,Fr=new J,Or=new J,ps=new J,Pm=[1,0,0,0,1,0,0,0,1];function Rc(i,e,t,n,s){for(let a=0,r=i.length-3;a<=r;a+=3){ps.fromArray(i,a);let o=s.x*Math.abs(ps.x)+s.y*Math.abs(ps.y)+s.z*Math.abs(ps.z),l=e.dot(ps),c=t.dot(ps),u=n.dot(ps);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var ei=new J,zr=new $e,Lm=0,Xt=class extends un{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Lm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Id,this.updateRanges=[],this.gpuType=Bi,this.version=0,this._normalizationScale=e!==void 0?yu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[e+s]=t.array[n+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)zr.fromBufferAttribute(this,t),zr.applyMatrix3(e),this.setXY(t,zr.x,zr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix3(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this}setXYZW(e,t,n,s,a){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),s=this._normalize(s),a=this._normalize(a)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=s,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):bm(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):_m(e,this.array)}};var ja=class extends Xt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Ja=class extends Xt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Fi=class extends Xt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Nm=new Kn,Ba=new J,kc=new J,xs=class{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Nm.setFromPoints(e).getCenter(n);let s=0;for(let a=0,r=e.length;a<r;a++)s=Math.max(s,n.distanceToSquared(e[a]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ba.subVectors(e,this.center);let t=Ba.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),s=(n-this.radius)*.5;this.center.addScaledVector(Ba,s/n),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(kc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ba.copy(e.center).add(kc)),this.expandByPoint(Ba.copy(e.center).sub(kc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dm=0,Di=new qt,Pc=new Ki,Xs=new J,Ci=new Kn,Ga=new Kn,an=new J,Br=new J,Gr=new J,Si=class i extends un{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dm++}),this.uuid=pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(gm(e)?Ja:ja)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let a=new je().getNormalMatrix(e);n.applyNormalMatrix(a),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Di.makeRotationFromQuaternion(e),this.applyMatrix4(Di),this}rotateX(e){return Di.makeRotationX(e),this.applyMatrix4(Di),this}rotateY(e){return Di.makeRotationY(e),this.applyMatrix4(Di),this}rotateZ(e){return Di.makeRotationZ(e),this.applyMatrix4(Di),this}translate(e,t,n){return Di.makeTranslation(e,t,n),this.applyMatrix4(Di),this}scale(e,t,n){return Di.makeScale(e,t,n),this.applyMatrix4(Di),this}lookAt(e){return Pc.lookAt(e),Pc.updateMatrix(),this.applyMatrix4(Pc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let s=0,a=e.length;s<a;s++){let r=e[s];n.push(r.x,r.y,r.z||0)}this.setAttribute("position",new Fi(n,3))}else{let n=Math.min(e.length,t.count);for(let s=0;s<n;s++){let a=e[s];t.setXYZ(s,a.x,a.y,a.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Kn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,s=t.length;n<s;n++){let a=t[n];Ci.setFromBufferAttribute(a),this.morphTargetsRelative?(Br.addVectors(this.boundingBox.min,Ci.min),Gr.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Br),this.boundingBox.expandByPoint(Gr)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){let n=this.boundingSphere.center;if(Ci.setFromBufferAttribute(e),t)for(let a=0,r=t.length;a<r;a++){let o=t[a];Ga.setFromBufferAttribute(o),this.morphTargetsRelative?(Br.addVectors(Ci.min,Ga.min),Gr.addVectors(Ci.max,Ga.max),Ci.expandByPoint(Br),Ci.expandByPoint(Gr)):(Ci.expandByPoint(Ga.min),Ci.expandByPoint(Ga.max))}Ci.getCenter(n);let s=0;for(let a=0,r=e.count;a<r;a++)an.fromBufferAttribute(e,a),s=Math.max(s,n.distanceToSquared(an));if(t)for(let a=0,r=t.length;a<r;a++){let o=t[a],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),l&&(Xs.fromBufferAttribute(e,c),an.add(Xs)),s=Math.max(s,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,s=t.normal,a=t.uv,r=this.getAttribute("tangent");(r===void 0||r.count!==n.count)&&(r=new Xt(new Float32Array(4*n.count),4),this.setAttribute("tangent",r));let o=[],l=[],c=new Uint8Array(n.count);for(let D=0;D<n.count;D++)o[D]=new J,l[D]=new J;let u=new J,g=new J,h=new J,m=new $e,v=new $e,_=new $e,p=new J,d=new J;function w(D,R,U){c[D]=c[R]=c[U]=1,u.fromBufferAttribute(n,D),g.fromBufferAttribute(n,R),h.fromBufferAttribute(n,U),m.fromBufferAttribute(a,D),v.fromBufferAttribute(a,R),_.fromBufferAttribute(a,U),g.sub(u),h.sub(u),v.sub(m),_.sub(m);let Y=1/(v.x*_.y-_.x*v.y);isFinite(Y)&&(p.copy(g).multiplyScalar(_.y).addScaledVector(h,-v.y).multiplyScalar(Y),d.copy(h).multiplyScalar(v.x).addScaledVector(g,-_.x).multiplyScalar(Y),o[D].add(p),o[R].add(p),o[U].add(p),l[D].add(d),l[R].add(d),l[U].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:e.count}]);for(let D=0,R=E.length;D<R;++D){let U=E[D],Y=U.start,L=U.count;for(let V=Y,Z=Math.min(e.count,Y+L);V<Z;V+=3)w(e.getX(V+0),e.getX(V+1),e.getX(V+2))}let S=new J,A=new J,M=new J,f=new J;function T(D){M.fromBufferAttribute(s,D),f.copy(M);let R=o[D];S.copy(R),S.sub(M.multiplyScalar(M.dot(R))).normalize(),S.lengthSq()===0&&(Math.abs(f.x)<.9?S.set(1,0,0):S.set(0,1,0),S.crossVectors(f,S).normalize()),A.crossVectors(f,R);let Y=A.dot(l[D])<0?-1:1;r.setXYZW(D,S.x,S.y,S.z,Y)}for(let D=0,R=n.count;D<R;++D)c[D]&&T(D);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==t.count)n=new Xt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new J,a=new J,r=new J,o=new J,l=new J,c=new J,u=new J,g=new J;if(e)for(let h=0,m=e.count;h<m;h+=3){let v=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,_),r.fromBufferAttribute(t,p),u.subVectors(r,a),g.subVectors(s,a),u.cross(g),o.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,p),o.add(u),l.add(u),c.add(u),n.setXYZ(v,o.x,o.y,o.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),r.fromBufferAttribute(t,h+2),u.subVectors(r,a),g.subVectors(s,a),u.cross(g),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,g=o.normalized,h=new c.constructor(l.length*u),m=0,v=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let d=0;d<u;d++)h[v++]=c[m++]}return new Xt(h,u,g)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,n);t.setAttribute(o,c)}let a=this.morphAttributes;for(let o in a){let l=[],c=a[o];for(let u=0,g=c.length;u<g;u++){let h=c[u],m=e(h,n);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let r=this.groups;for(let o=0,l=r.length;o<l;o++){let c=r[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},a=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,h=c.length;g<h;g++){let m=c[g];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,a=!0)}a&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let r=this.groups;r.length>0&&(e.data.groups=JSON.parse(JSON.stringify(r)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let a=e.morphAttributes;for(let c in a){let u=[],g=a[c];for(let h=0,m=g.length;h<m;h++)u.push(g[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let r=e.groups;for(let c=0,u=r.length;c<u;c++){let g=r[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Lc=new J,Um=new J,Fm=new je,Ji=class{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,s){return this.normal.set(e,t,n),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let s=Lc.subVectors(n,t).cross(Um.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let s=e.delta(Lc),a=this.normal.dot(s);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/a;return n===!0&&(r<0||r>1)?null:t.copy(e.start).addScaledVector(s,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Fm.getNormalMatrix(e),s=this.coplanarPoint(Lc).applyMatrix4(e),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Om=0,Zn=class extends un{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Om++}),this.uuid=pr(),this.name="",this.type="Material",this.blending=sa,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$c,this.blendDst=ar,this.blendEquation=ws,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ks,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=wd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=lo,this.stencilZFail=lo,this.stencilZPass=lo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){let r=[];for(let o in a){let l=a[o];delete l.metadata,r.push(l)}return r}if(t){let a=s(e.textures),r=s(e.images);a.length>0&&(n.textures=a),r.length>0&&(n.images=r)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(n=>new Ji().fromJSON(n))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let n=e.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new $e().fromArray(n)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $e().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let s=t.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=t[a].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ln=new J,Nc=new J,Hr=new J,Vr=new J,Ka=class{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ln)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ln.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ln.copy(this.origin).addScaledVector(this.direction,t),Ln.distanceToSquared(e))}distanceSqToSegment(e,t,n,s){Nc.copy(e).add(t).multiplyScalar(.5),Hr.copy(t).sub(e).normalize(),Vr.copy(this.origin).sub(Nc);let a=e.distanceTo(t)*.5,r=-this.direction.dot(Hr),o=Vr.dot(this.direction),l=-Vr.dot(Hr),c=Vr.lengthSq(),u=Math.abs(1-r*r),g,h,m,v;if(u>0)if(g=r*l-o,h=r*o-l,v=a*u,g>=0)if(h>=-v)if(h<=v){let _=1/u;g*=_,h*=_,m=g*(g+r*h+2*o)+h*(r*g+h+2*l)+c}else h=a,g=Math.max(0,-(r*h+o)),m=-g*g+h*(h+2*l)+c;else h=-a,g=Math.max(0,-(r*h+o)),m=-g*g+h*(h+2*l)+c;else h<=-v?(g=Math.max(0,-(-r*a+o)),h=g>0?-a:Math.min(Math.max(-a,-l),a),m=-g*g+h*(h+2*l)+c):h<=v?(g=0,h=Math.min(Math.max(-a,-l),a),m=h*(h+2*l)+c):(g=Math.max(0,-(r*a+o)),h=g>0?a:Math.min(Math.max(-a,-l),a),m=-g*g+h*(h+2*l)+c);else h=r>0?-a:a,g=Math.max(0,-(r*h+o)),m=-g*g+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Nc).addScaledVector(Hr,h),m}intersectSphere(e,t){if(e.radius<0)return null;Ln.subVectors(e.center,this.origin);let n=Ln.dot(this.direction),s=Ln.dot(Ln)-n*n,a=e.radius*e.radius;if(s>a)return null;let r=Math.sqrt(a-s),o=n-r,l=n+r;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,s,a,r,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(n=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(n=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(a=(e.min.y-h.y)*u,r=(e.max.y-h.y)*u):(a=(e.max.y-h.y)*u,r=(e.min.y-h.y)*u),n>r||a>s||((a>n||isNaN(n))&&(n=a),(r<s||isNaN(s))&&(s=r),g>=0?(o=(e.min.z-h.z)*g,l=(e.max.z-h.z)*g):(o=(e.max.z-h.z)*g,l=(e.min.z-h.z)*g),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,t)}intersectsBox(e){return this.intersectBox(e,Ln)!==null}intersectTriangle(e,t,n,s,a){let r=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=e.x-r.x,h=e.y-r.y,m=e.z-r.z,v=t.x-r.x,_=t.y-r.y,p=t.z-r.z,d=n.x-r.x,w=n.y-r.y,E=n.z-r.z,S=Math.abs(l),A=Math.abs(c),M=Math.abs(u),f,T,D,R,U,Y,L,V,Z,ne,q,se;if(S>=A&&S>=M?(D=l,Y=g,Z=v,se=d,l>=0?(f=c,T=u,R=h,U=m,L=_,V=p,ne=w,q=E):(f=u,T=c,R=m,U=h,L=p,V=_,ne=E,q=w)):A>=M?(D=c,Y=h,Z=_,se=w,c>=0?(f=u,T=l,R=m,U=g,L=p,V=v,ne=E,q=d):(f=l,T=u,R=g,U=m,L=v,V=p,ne=d,q=E)):(D=u,Y=m,Z=p,se=E,u>=0?(f=l,T=c,R=g,U=h,L=v,V=_,ne=d,q=w):(f=c,T=l,R=h,U=g,L=_,V=v,ne=w,q=d)),D===0)return null;let X=f/D,re=T/D,be=1/D,te=R-X*Y,De=U-re*Y,Q=L-X*Z,ye=V-re*Z,Ae=ne-X*se,Pe=q-re*se,xe=Ae*ye-Pe*Q,qe=te*Pe-De*Ae,Rt=Q*De-ye*te;if(s){if(xe<0||qe<0||Rt<0)return null}else if((xe<0||qe<0||Rt<0)&&(xe>0||qe>0||Rt>0))return null;let Me=xe+qe+Rt;if(Me===0)return null;let Ye=be*(xe*Y+qe*Z+Rt*se);return(Me>0?Ye<0:Ye>0)?null:this.at(Ye/Me,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Mo=class extends Zn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Yc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Oh=new qt,ms=new Ka,Wr=new xs,zh=new J,qr=new J,Xr=new J,$r=new J,Bh=new J,Gh=new J,Hh=new J,Yr=new $e,jr=new $e,Jr=new $e,Dc=new zt,Kr=new zt,Vh=new J,Zr=new J,ni=class extends Ki{constructor(e=new Si,t=new Mo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,n){let s=this.geometry,a=s.attributes[e],r=s.morphAttributes[e],o=s.morphTargetsRelative;n.fromBufferAttribute(a,t);let l=this.morphTargetInfluences;if(r&&l){Kr.setScalar(0);for(let c=0,u=r.length;c<u;c++){let g=l[c];g!==0&&(Dc.fromBufferAttribute(r[c],t),o?Kr.addScaledVector(Dc,g):Kr.addScaledVector(Dc.sub(n),g))}n.add(Kr)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Wr.copy(n.boundingSphere),Wr.applyMatrix4(a),ms.copy(e.ray).recast(e.near),!(Wr.containsPoint(ms.origin)===!1&&(ms.intersectSphere(Wr,zh)===null||ms.origin.distanceToSquared(zh)>(e.far-e.near)**2))&&(Oh.copy(a).invert(),ms.copy(e.ray).applyMatrix4(Oh),!(n.boundingBox!==null&&ms.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ms)))}_computeIntersections(e,t,n){let s,a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,u=a.attributes.uv1,g=a.attributes.normal,h=a.groups,m=a.drawRange;if(o!==null)if(Array.isArray(r))for(let v=0,_=h.length;v<_;v++){let p=h[v],d=r[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,A=E;S<A;S+=3){let M=o.getX(S),f=o.getX(S+1),T=o.getX(S+2);s=Qr(this,d,e,n,c,u,g,M,f,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){let w=o.getX(p),E=o.getX(p+1),S=o.getX(p+2);s=Qr(this,r,e,n,c,u,g,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(r))for(let v=0,_=h.length;v<_;v++){let p=h[v],d=r[p.materialIndex],w=Math.max(p.start,m.start),E=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let S=w,A=E;S<A;S+=3){let M=S,f=S+1,T=S+2;s=Qr(this,d,e,n,c,u,g,M,f,T),s&&(s.faceIndex=Math.floor(S/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=v,d=_;p<d;p+=3){let w=p,E=p+1,S=p+2;s=Qr(this,r,e,n,c,u,g,w,E,S),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function zm(i,e,t,n,s,a,r,o){let l;if(e.side===Mi?l=n.intersectTriangle(r,a,s,!0,o):l=n.intersectTriangle(s,a,r,e.side===is,o),l===null)return null;Zr.copy(o),Zr.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Zr);return c<t.near||c>t.far?null:{distance:c,point:Zr.clone(),object:i}}function Qr(i,e,t,n,s,a,r,o,l,c){i.getVertexAttribute("position",o,qr),i.getVertexAttribute("position",l,Xr),i.getVertexAttribute("position",c,$r);let u=zm(i,e,t,n,qr,Xr,$r,Vh);if(u){let g=new J;Ya.getBarycoord(Vh,qr,Xr,$r,g),s&&(i.getVertexAttribute("uv",o,Yr),i.getVertexAttribute("uv",l,jr),i.getVertexAttribute("uv",c,Jr),u.uv=new $e().addScaledVector(Yr,g.x).addScaledVector(jr,g.y).addScaledVector(Jr,g.z)),a&&(i.getVertexAttribute("uv1",o,Yr),i.getVertexAttribute("uv1",l,jr),i.getVertexAttribute("uv1",c,Jr),u.uv1=new $e().addScaledVector(Yr,g.x).addScaledVector(jr,g.y).addScaledVector(Jr,g.z)),r&&(i.getVertexAttribute("normal",o,Bh),i.getVertexAttribute("normal",l,Gh),i.getVertexAttribute("normal",c,Hh),u.normal=new J().addScaledVector(Bh,g.x).addScaledVector(Gh,g.y).addScaledVector(Hh,g.z),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new J,materialIndex:0};Ya.getNormal(qr,Xr,$r,h.normal),u.face=h,u.barycoord=g}return u}var To=class extends xi{constructor(e=null,t=1,n=1,s,a,r,o,l,c=$t,u=$t,g,h){super(null,r,o,l,c,u,s,a,g,h),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gs=new xs,Bm=new $e(.5,.5),eo=new J,bs=class{constructor(e=new Ji,t=new Ji,n=new Ji,s=new Ji,a=new Ji,r=new Ji){this.planes=[e,t,n,s,a,r]}set(e,t,n,s,a,r){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(s),o[4].copy(a),o[5].copy(r),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ui,n=!1){let s=this.planes,a=e.elements,r=a[0],o=a[1],l=a[2],c=a[3],u=a[4],g=a[5],h=a[6],m=a[7],v=a[8],_=a[9],p=a[10],d=a[11],w=a[12],E=a[13],S=a[14],A=a[15];if(s[0].setComponents(c-r,m-u,d-v,A-w).normalize(),s[1].setComponents(c+r,m+u,d+v,A+w).normalize(),s[2].setComponents(c+o,m+g,d+_,A+E).normalize(),s[3].setComponents(c-o,m-g,d-_,A-E).normalize(),n)s[4].setComponents(l,h,p,S).normalize(),s[5].setComponents(c-l,m-h,d-p,A-S).normalize();else if(s[4].setComponents(c-l,m-h,d-p,A-S).normalize(),t===Ui)s[5].setComponents(c+l,m+h,d+p,A+S).normalize();else if(t===Wa)s[5].setComponents(l,h,p,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),gs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),gs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(gs)}intersectsSprite(e){gs.center.set(0,0,0);let t=Bm.distanceTo(e.center);return gs.radius=.7071067811865476+t,gs.applyMatrix4(e.matrixWorld),this.intersectsSphere(gs)}intersectsSphere(e){let t=this.planes,n=e.center,s=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let s=t[n];if(eo.x=s.normal.x>0?e.max.x:e.min.x,eo.y=s.normal.y>0?e.max.y:e.min.y,eo.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(eo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Wh=new qt,Ao=class i{constructor(){this.coordinateSystem=Ui,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let s=0;s<t.length;s++){let a=t[s];Wh.multiplyMatrices(a.projectionMatrix,a.matrixWorldInverse),n[s]===void 0&&(n[s]=new bs),n[s].setFromProjectionMatrix(Wh,a.coordinateSystem,a.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new bs),t[s].copy(n[s]);return this._count=e._count,this}clone(){return new i().copy(this)}};var Eo=class extends Zn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qh=new qt,Bc=new Ka,to=new xs,io=new J,Za=class extends Ki{constructor(e=new Si,t=new Eo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,s=this.matrixWorld,a=e.params.Points.threshold,r=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),to.copy(n.boundingSphere),to.applyMatrix4(s),to.radius+=a,e.ray.intersectsSphere(to)===!1)return;qh.copy(s).invert(),Bc.copy(e.ray).applyMatrix4(qh);let o=a/s.getMaxScaleOnAxis(),l=o*o,c=n.index,g=n.attributes.position;if(c!==null){let h=Math.max(0,r.start),m=Math.min(c.count,r.start+r.count);for(let v=h,_=m;v<_;v++){let p=c.getX(v);io.fromBufferAttribute(g,p),Xh(io,p,l,s,e,t,this)}}else{let h=Math.max(0,r.start),m=Math.min(g.count,r.start+r.count);for(let v=h,_=m;v<_;v++)io.fromBufferAttribute(g,v),Xh(io,v,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let s=t[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=s.length;a<r;a++){let o=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}};function Xh(i,e,t,n,s,a,r){let o=Bc.distanceSqToPoint(i);if(o<t){let l=new J;Bc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:r})}}var Qa=class extends xi{constructor(e=[],t=Fn,n,s,a,r,o,l,c,u){super(e,t,n,s,a,r,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Un=class extends xi{constructor(e,t,n=Zi,s,a,r,o=$t,l=$t,c,u=cn,g=1){if(u!==cn&&u!==pn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:g};super(h,s,a,r,o,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Qs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},er=class extends Un{constructor(e,t=Zi,n=Fn,s,a,r=$t,o=$t,l,c=cn){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,n,s,a,r,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},tr=class extends xi{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ta=class i extends Si{constructor(e=1,t=1,n=1,s=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:s,heightSegments:a,depthSegments:r};let o=this;s=Math.floor(s),a=Math.floor(a),r=Math.floor(r);let l=[],c=[],u=[],g=[],h=0,m=0;v("z","y","x",-1,-1,n,t,e,r,a,0),v("z","y","x",1,-1,n,t,-e,r,a,1),v("x","z","y",1,1,e,n,t,s,r,2),v("x","z","y",1,-1,e,n,-t,s,r,3),v("x","y","z",1,-1,e,t,n,s,a,4),v("x","y","z",-1,-1,e,t,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Fi(c,3)),this.setAttribute("normal",new Fi(u,3)),this.setAttribute("uv",new Fi(g,2));function v(_,p,d,w,E,S,A,M,f,T,D){let R=S/f,U=A/T,Y=S/2,L=A/2,V=M/2,Z=f+1,ne=T+1,q=0,se=0,X=new J;for(let re=0;re<ne;re++){let be=re*U-L;for(let te=0;te<Z;te++){let De=te*R-Y;X[_]=De*w,X[p]=be*E,X[d]=V,c.push(X.x,X.y,X.z),X[_]=0,X[p]=0,X[d]=M>0?1:-1,u.push(X.x,X.y,X.z),g.push(te/f),g.push(1-re/T),q+=1}}for(let re=0;re<T;re++)for(let be=0;be<f;be++){let te=h+be+Z*re,De=h+be+Z*(re+1),Q=h+(be+1)+Z*(re+1),ye=h+(be+1)+Z*re;l.push(te,De,ye),l.push(De,Q,ye),se+=6}o.addGroup(m,se,D),m+=se,h+=q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var dn=class i extends Si{constructor(e=1,t=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:s};let a=e/2,r=t/2,o=Math.floor(n),l=Math.floor(s),c=o+1,u=l+1,g=e/o,h=t/l,m=[],v=[],_=[],p=[];for(let d=0;d<u;d++){let w=d*h-r;for(let E=0;E<c;E++){let S=E*g-a;v.push(S,-w,0),_.push(0,0,1),p.push(E/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let E=w+c*d,S=w+c*(d+1),A=w+1+c*(d+1),M=w+1+c*d;m.push(E,S,M),m.push(S,A,M)}this.setIndex(m),this.setAttribute("position",new Fi(v,3)),this.setAttribute("normal",new Fi(_,3)),this.setAttribute("uv",new Fi(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}};function Ms(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let s=i[t][n];if($h(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=s.clone();else if(Array.isArray(s))if($h(s[0])){let a=[];for(let r=0,o=s.length;r<o;r++)a[r]=s[r].clone();e[t][n]=a}else e[t][n]=s.slice();else e[t][n]=s}}return e}function _i(i){let e={};for(let t=0;t<i.length;t++){let n=Ms(i[t]);for(let s in n)e[s]=n[s]}return e}function $h(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function Gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vu(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ot.workingColorSpace}var Nd={clone:Ms,merge:_i},Hm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Oi=class extends Zn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Hm,this.fragmentShader=Vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ms(e.uniforms),this.uniformsGroups=Gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let r=this.uniforms[s].value;r&&r.isTexture?t.uniforms[s]={type:"t",value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[s]={type:"c",value:r.getHex()}:r&&r.isVector2?t.uniforms[s]={type:"v2",value:r.toArray()}:r&&r.isVector3?t.uniforms[s]={type:"v3",value:r.toArray()}:r&&r.isVector4?t.uniforms[s]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?t.uniforms[s]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?t.uniforms[s]={type:"m4",value:r.toArray()}:t.uniforms[s]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let s=e.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=t[s.value]||null;break;case"c":this.uniforms[n].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[n].value=new $e().fromArray(s.value);break;case"v3":this.uniforms[n].value=new J().fromArray(s.value);break;case"v4":this.uniforms[n].value=new zt().fromArray(s.value);break;case"m3":this.uniforms[n].value=new je().fromArray(s.value);break;case"m4":this.uniforms[n].value=new qt().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let n in e.extensions)this.extensions[n]=e.extensions[n];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Io=class extends Oi{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Co=class extends Zn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=bd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ro=class extends Zn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $s(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function no(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Qn=class{constructor(e,t,n,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,s=t[n],a=t[n-1];i:{e:{let r;t:{n:if(!(e<s)){for(let o=n+2;;){if(s===void 0){if(e<a)break n;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(a=s,s=t[++n],e<s)break e}r=t.length;break t}if(!(e>=a)){let o=t[1];e<o&&(n=2,a=o);for(let l=n-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=a,a=t[--n-1],e>=a)break e}r=n,n=0;break t}break i}for(;n<r;){let o=n+r>>>1;e<t[o]?r=o:n=o+1}if(s=t[n],a=t[n-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,a,s)}return this.interpolate_(n,a,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,s=this.valueSize,a=e*s;for(let r=0;r!==s;++r)t[r]=n[a+r];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Qn{constructor(e,t,n,s){super(e,t,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Fc,endingEnd:Fc}}intervalChanged_(e,t,n){let s=this.parameterPositions,a=e-2,r=e+1,o=s[a],l=s[r];if(o===void 0)switch(this.getSettings_().endingStart){case Oc:a=e,o=2*t-n;break;case zc:a=s.length-2,o=t+s[a]-s[a+1];break;default:a=e,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Oc:r=e,l=2*n-t;break;case zc:r=1,l=n+s[1]-s[0];break;default:r=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-n),this._offsetPrev=a*u,this._offsetNext=r*u}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,m=this._weightNext,v=(n-t)/(s-t),_=v*v,p=_*v,d=-h*p+2*h*_-h*v,w=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*v+1,E=(-1-m)*p+(1.5+m)*_+.5*v,S=m*p-m*_;for(let A=0;A!==o;++A)a[A]=d*r[u+A]+w*r[c+A]+E*r[l+A]+S*r[g+A];return a}},Po=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(n-t)/(s-t),g=1-u;for(let h=0;h!==o;++h)a[h]=r[c+h]*g+r[l+h]*u;return a}},Lo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e){return this.copySampleValue_(e-1)}},No=class extends Qn{interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let v=(n-t)/(s-t),_=1-v;for(let p=0;p!==o;++p)a[p]=r[c+p]*_+r[l+p]*v;return a}let h=o*2,m=e-1;for(let v=0;v!==o;++v){let _=r[c+v],p=r[l+v],d=m*h+v*2,w=g[d],E=g[d+1],S=e*h+v*2,A=u[S],M=u[S+1],f=qm(n,t,w,A,s);a[v]=Dd(f,_,E,M,p)}return a}};function Dd(i,e,t,n,s){let a=1-i;return a*a*a*e+3*a*a*i*t+3*a*i*i*n+i*i*i*s}function Wm(i,e,t,n,s){let a=1-i;return 3*a*a*(t-e)+6*a*i*(n-t)+3*i*i*(s-n)}function qm(i,e,t,n,s){let a=(i-e)/(s-e);for(let r=0;r<8;r++){let o=Dd(a,e,t,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Wm(a,e,t,n,s);if(Math.abs(l)<1e-10)break;a=Math.max(0,Math.min(1,a-o/l))}return a}var ki=class{constructor(e,t,n,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$s(t,this.TimeBufferType),this.values=$s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$s(e.times,Array),values:$s(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(n.interpolation=s),no(e.settings)&&(n.settings={inTangents:$s(e.settings.inTangents,Array),outTangents:$s(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Lo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Po(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new No(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Ha:t=this.InterpolantFactoryMethodDiscrete;break;case xo:t=this.InterpolantFactoryMethodLinear;break;case oo:t=this.InterpolantFactoryMethodSmooth;break;case Uc:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return Xe("KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ha;case this.InterpolantFactoryMethodLinear:return xo;case this.InterpolantFactoryMethodSmooth:return oo;case this.InterpolantFactoryMethodBezier:return Uc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]+=e;no(this.settings)&&(Yh(this.settings.inTangents,e),Yh(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,s=t.length;n!==s;++n)t[n]*=e;no(this.settings)&&(jh(this.settings.inTangents,e),jh(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,s=n.length,a=0,r=s-1;for(;a!==s&&n[a]<e;)++a;for(;r!==-1&&n[r]>t;)--r;if(++r,a!==0||r!==s){a>=r&&(r=Math.max(r,1),a=r-1);let o=this.getValueSize();this.times=n.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,s=this.values,a=n.length;a===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let r=null;for(let o=0;o!==a;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(r!==null&&r>l){We("KeyframeTrack: Out of order keys.",this,o,l,r),e=!1;break}r=l}if(s!==void 0&&vm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oo,a=e.length-1,r=1;for(let o=1;o<a;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*n,h=g-n,m=g+n;for(let v=0;v!==n;++v){let _=t[g+v];if(_!==t[h+v]||_!==t[m+v]){l=!0;break}}}if(l){if(o!==r){e[r]=e[o];let g=o*n,h=r*n;for(let m=0;m!==n;++m)t[h+m]=t[g+m]}++r}}if(a>0){e[r]=e[a];for(let o=a*n,l=r*n,c=0;c!==n;++c)t[l+c]=t[o+c];++r}return r!==e.length?(this.times=e.slice(0,r),this.values=t.slice(0,r*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,s=new n(this.name,e,t);return s.createInterpolant=this.createInterpolant,no(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]+=e}function jh(i,e){for(let t=0,n=i.length;t!==n;t+=2)i[t]*=e}ki.prototype.ValueTypeName="";ki.prototype.TimeBufferType=Float32Array;ki.prototype.ValueBufferType=Float32Array;ki.prototype.DefaultInterpolation=xo;var es=class extends ki{constructor(e,t,n){super(e,t,n)}};es.prototype.ValueTypeName="bool";es.prototype.ValueBufferType=Array;es.prototype.DefaultInterpolation=Ha;es.prototype.InterpolantFactoryMethodLinear=void 0;es.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Do.prototype.ValueTypeName="color";var Uo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Uo.prototype.ValueTypeName="number";var Fo=class extends Qn{constructor(e,t,n,s){super(e,t,n,s)}interpolate_(e,t,n,s){let a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(n-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)hn.slerpFlat(a,0,r,c-o,r,c,l);return a}},ir=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}InterpolantFactoryMethodLinear(e){return new Fo(this.times,this.values,this.getValueSize(),e)}};ir.prototype.ValueTypeName="quaternion";ir.prototype.InterpolantFactoryMethodSmooth=void 0;var ts=class extends ki{constructor(e,t,n){super(e,t,n)}};ts.prototype.ValueTypeName="string";ts.prototype.ValueBufferType=Array;ts.prototype.DefaultInterpolation=Ha;ts.prototype.InterpolantFactoryMethodLinear=void 0;ts.prototype.InterpolantFactoryMethodSmooth=void 0;var Oo=class extends ki{constructor(e,t,n,s){super(e,t,n,s)}};Oo.prototype.ValueTypeName="vector";var zo=class{constructor(e,t,n){let s=this,a=!1,r=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(u){o++,a===!1&&s.onStart!==void 0&&s.onStart(u,r,o),a=!0},this.itemEnd=function(u){r++,s.onProgress!==void 0&&s.onProgress(u,r,o),r===o&&(a=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,h=c.length;g<h;g+=2){let m=c[g],v=c[g+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Ud=new zo,Bo=class{constructor(e){this.manager=e!==void 0?e:Ud,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(s,a){n.load(e,s,t,a)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};Bo.DEFAULT_MATERIAL_NAME="__DEFAULT";var so=new J,ao=new hn,rn=new J,nr=class extends Ki{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new qt,this.projectionMatrix=new qt,this.projectionMatrixInverse=new qt,this.coordinateSystem=Ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(so,ao,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ao,rn.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let s=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(so,ao,rn),rn.x===1&&rn.y===1&&rn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(so,ao,rn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},jn=new J,Jh=new $e,Kh=new $e,vi=class extends nr{constructor(e=50,t=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=bo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(fc*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return bo*2*Math.atan(Math.tan(fc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,Jh,Kh),t.subVectors(Kh,Jh)}setViewOffset(e,t,n,s,a,r){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(fc*.5*this.fov)/this.zoom,n=2*t,s=this.aspect*n,a=-.5*s,r=this.view;if(this.view!==null&&this.view.enabled){let l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*s/l,t-=r.offsetY*n/c,s*=r.width/l,n*=r.height/c}let o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Go=class extends nr{constructor(e=-1,t=1,n=1,s=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=s,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,s,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,a=n-e,r=n+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ys=-90,js=1,ia=class extends Ki{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vi(Ys,js,e,t);s.layers=this.layers,this.add(s);let a=new vi(Ys,js,e,t);a.layers=this.layers,this.add(a);let r=new vi(Ys,js,e,t);r.layers=this.layers,this.add(r);let o=new vi(Ys,js,e,t);o.layers=this.layers,this.add(o);let l=new vi(Ys,js,e,t);l.layers=this.layers,this.add(l);let c=new vi(Ys,js,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,s,a,r,o,l]=t;for(let c of t)this.remove(c);if(e===Ui)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Wa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[a,r,o,l,c,u]=this.children,g=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(n,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(n,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(n,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=_,e.setRenderTarget(n,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,h,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ho=class extends vi{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var xu="\\[\\]\\.:\\/",Xm=new RegExp("["+xu+"]","g"),bu="[^"+xu+"]",$m="[^"+xu.replace("\\.","")+"]",Ym=/((?:WC+[\/:])*)/.source.replace("WC",bu),jm=/(WCOD+)?/.source.replace("WCOD",$m),Jm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bu),Km=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bu),Zm=new RegExp("^"+Ym+jm+Jm+Km+"$"),Qm=["material","materials","bones","map"],ro=["__proto__","constructor","prototype"],Gc=class{constructor(e,t,n){let s=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,a=n.length;s!==a;++s)n[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Xm,"")}static parseTrackName(e){let t=Zm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let a=n.nodeName.substring(s+1);Qm.indexOf(a)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=a)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(a){for(let r=0;r<a.length;r++){let o=a[r];if(o.name===t||o.uuid===t)return o;let l=n(o.children);if(l)return l}return null},s=n(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)e[t++]=n[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let s=0,a=n.length;s!==a;++s)n[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,s=t.propertyName,a=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(ro.includes(n)||ro.includes(t.objectIndex)||ro.includes(s)||ro.includes(a)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let r=e[s];if(r===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[a]!==void 0&&(a=e.morphTargetDictionary[a])}if(r[a]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=Gc;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Wb=new Float32Array(1);var Au=class Au{constructor(e,t,n,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,s){let a=this.elements;return a[0]=e,a[2]=t,a[1]=n,a[3]=s,this}};Au.prototype.isMatrix2=!0;var Hc=Au;function _u(i,e,t,n){let s=eg(n);switch(t){case lu:return i*e;case uu:return i*e/s.components*s.byteLength;case Jo:return i*e/s.components*s.byteLength;case ss:return i*e*2/s.components*s.byteLength;case Ko:return i*e*2/s.components*s.byteLength;case cu:return i*e*3/s.components*s.byteLength;case en:return i*e*4/s.components*s.byteLength;case Zo:return i*e*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ur:case hr:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case el:case il:return Math.max(i,16)*Math.max(e,8)/4;case Qo:case tl:return Math.max(i,8)*Math.max(e,8)/2;case nl:case sl:case rl:case ol:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case al:case dr:case ll:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case cl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ul:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case hl:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case dl:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fl:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case pl:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case ml:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case gl:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case yl:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case vl:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xl:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case bl:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case _l:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case wl:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case Sl:case Ml:case Tl:return Math.ceil(i/4)*Math.ceil(e/4)*16;case Al:case El:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fr:case Il:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function eg(i){switch(i){case Pi:case su:return{byteLength:1,components:1};case aa:case au:case Qi:return{byteLength:2,components:1};case Yo:case jo:return{byteLength:2,components:4};case Zi:case $o:case Bi:return{byteLength:4,components:1};case ru:case ou:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function af(){let i=null,e=!1,t=null,n=null;function s(a,r){n=i.requestAnimationFrame(s),t(a,r)}return{start:function(){e!==!0&&t!==null&&i!==null&&(n=i.requestAnimationFrame(s),e=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){i=a}}}function ig(i){let e=new WeakMap;function t(l,c){let u=l.array,g=l.usage,h=u.byteLength,m=i.createBuffer();i.bindBuffer(c,m),i.bufferData(c,u,g),l.onUploadCallback();let v;if(u instanceof Float32Array)v=i.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)v=i.HALF_FLOAT;else if(u instanceof Uint16Array)v=i.UNSIGNED_SHORT;else if(u instanceof Int16Array)v=i.SHORT;else if(u instanceof Uint32Array)v=i.UNSIGNED_INT;else if(u instanceof Int32Array)v=i.INT;else if(u instanceof Int8Array)v=i.BYTE;else if(u instanceof Uint8Array)v=i.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)v=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:v,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,u){let g=c.array,h=c.updateRanges;if(i.bindBuffer(u,l),h.length===0)i.bufferSubData(u,0,g);else{h.sort(s);let m=0;for(let v=1;v<h.length;v++){let _=h[m],p=h[v];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,h[m]=p)}h.length=m+1;for(let v=0,_=h.length;v<_;v++){let p=h[v];i.bufferSubData(u,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(i.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(u.buffer,l,c),u.version=l.version}}return{get:a,remove:r,update:o}}var ng=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sg=`#ifdef USE_ALPHAHASH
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
#endif`,ag=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,rg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,og=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cg=`#ifdef USE_AOMAP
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
#endif`,ug=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,hg=`#ifdef USE_BATCHING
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
#endif`,dg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,fg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gg=`#ifdef USE_IRIDESCENCE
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
#endif`,yg=`#ifdef USE_BUMPMAP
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
#endif`,vg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,xg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_g=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Mg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Tg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Ag=`#define PI 3.141592653589793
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
} // validated`,Eg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ig=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Cg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Rg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Pg="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ng=`#ifdef USE_ENVMAP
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
#endif`,Dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Ug=`#ifdef USE_ENVMAP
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
#endif`,Fg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Og=`#ifdef USE_ENVMAP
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
#endif`,zg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Hg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Vg=`#ifdef USE_GRADIENTMAP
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
}`,Wg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Xg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$g=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Yg=`#ifdef USE_ANISOTROPY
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
#endif`,jg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Zg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Qg=`PhysicalMaterial material;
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
#endif`,ey=`uniform sampler2D dfgLUT;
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
}`,ty=`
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
#endif`,iy=`#if defined( RE_IndirectDiffuse )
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
#endif`,ny=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,sy=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,ay=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ry=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,oy=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ly=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,hy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,dy=`#if defined( USE_POINTS_UV )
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
#endif`,fy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,py=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,my=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gy=`#if defined( USE_MORPHCOLORS )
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
#endif`,yy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,vy=`#ifdef USE_MORPHTARGETS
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
#endif`,xy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,by=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,_y=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,My=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Ty=`#ifdef USE_NORMALMAP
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
#endif`,Ay=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ey=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Ry=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ky=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Py=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ly=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Ny=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Dy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Uy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Oy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,zy=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,By=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gy=`float getShadowMask() {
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
}`,Hy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Vy=`#ifdef USE_SKINNING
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
#endif`,Wy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qy=`#ifdef USE_SKINNING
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
#endif`,Xy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,$y=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Yy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,jy=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Jy=`#ifdef USE_TRANSMISSION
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
#endif`,Ky=`#ifdef USE_TRANSMISSION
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
#endif`,Zy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,tv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,iv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,nv=`uniform sampler2D t2D;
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
}`,sv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,av=`uniform float backgroundBlurriness;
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
}`,rv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ov=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lv=`#include <common>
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
}`,cv=`#if DEPTH_PACKING == 3200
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
}`,uv=`#define DISTANCE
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
}`,hv=`#define DISTANCE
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
}`,dv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,fv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,pv=`uniform float scale;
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
}`,mv=`uniform vec3 diffuse;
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
}`,gv=`#include <common>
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
}`,yv=`uniform vec3 diffuse;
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
}`,vv=`#define LAMBERT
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
}`,xv=`#define LAMBERT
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
}`,bv=`#define MATCAP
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
}`,_v=`#define MATCAP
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
}`,wv=`#define NORMAL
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
}`,Sv=`#define NORMAL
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
}`,Mv=`#define PHONG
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
}`,Tv=`#define PHONG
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
}`,Av=`#define STANDARD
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
}`,Ev=`#define STANDARD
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
}`,Iv=`#define TOON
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
}`,Cv=`#define TOON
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
}`,Rv=`uniform float size;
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
}`,kv=`uniform vec3 diffuse;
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
}`,Pv=`#include <common>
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
}`,Lv=`uniform vec3 color;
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
}`,Nv=`uniform float rotation;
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
}`,Dv=`uniform vec3 diffuse;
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
}`,nt={alphahash_fragment:ng,alphahash_pars_fragment:sg,alphamap_fragment:ag,alphamap_pars_fragment:rg,alphatest_fragment:og,alphatest_pars_fragment:lg,aomap_fragment:cg,aomap_pars_fragment:ug,batching_pars_vertex:hg,batching_vertex:dg,begin_vertex:fg,beginnormal_vertex:pg,bsdfs:mg,iridescence_fragment:gg,bumpmap_pars_fragment:yg,clipping_planes_fragment:vg,clipping_planes_pars_fragment:xg,clipping_planes_pars_vertex:bg,clipping_planes_vertex:_g,color_fragment:wg,color_pars_fragment:Sg,color_pars_vertex:Mg,color_vertex:Tg,common:Ag,defaultnormal_vertex:Eg,displacementmap_pars_vertex:Ig,displacementmap_vertex:Cg,emissivemap_fragment:Rg,emissivemap_pars_fragment:kg,colorspace_fragment:Pg,colorspace_pars_fragment:Lg,envmap_fragment:Ng,envmap_common_pars_fragment:Dg,envmap_pars_fragment:Ug,envmap_pars_vertex:Fg,envmap_physical_pars_fragment:Yg,envmap_vertex:Og,fog_vertex:zg,fog_pars_vertex:Bg,fog_fragment:Gg,fog_pars_fragment:Hg,gradientmap_pars_fragment:Vg,lightmap_pars_fragment:Wg,lights_lambert_fragment:qg,lights_lambert_pars_fragment:Xg,lights_pars_begin:$g,lights_toon_fragment:jg,lights_toon_pars_fragment:Jg,lights_phong_fragment:Kg,lights_phong_pars_fragment:Zg,lights_physical_fragment:Qg,lights_physical_pars_fragment:ey,lights_fragment_begin:ty,lights_fragment_maps:iy,lights_fragment_end:ny,lightprobes_pars_fragment:sy,logdepthbuf_fragment:ay,logdepthbuf_pars_fragment:ry,logdepthbuf_pars_vertex:oy,logdepthbuf_vertex:ly,map_fragment:cy,map_pars_fragment:uy,map_particle_fragment:hy,map_particle_pars_fragment:dy,metalnessmap_fragment:fy,metalnessmap_pars_fragment:py,morphinstance_vertex:my,morphcolor_vertex:gy,morphnormal_vertex:yy,morphtarget_pars_vertex:vy,morphtarget_vertex:xy,normal_fragment_begin:by,normal_fragment_maps:_y,normal_pars_fragment:wy,normal_pars_vertex:Sy,normal_vertex:My,normalmap_pars_fragment:Ty,clearcoat_normal_fragment_begin:Ay,clearcoat_normal_fragment_maps:Ey,clearcoat_pars_fragment:Iy,iridescence_pars_fragment:Cy,opaque_fragment:Ry,packing:ky,premultiplied_alpha_fragment:Py,project_vertex:Ly,dithering_fragment:Ny,dithering_pars_fragment:Dy,roughnessmap_fragment:Uy,roughnessmap_pars_fragment:Fy,shadowmap_pars_fragment:Oy,shadowmap_pars_vertex:zy,shadowmap_vertex:By,shadowmask_pars_fragment:Gy,skinbase_vertex:Hy,skinning_pars_vertex:Vy,skinning_vertex:Wy,skinnormal_vertex:qy,specularmap_fragment:Xy,specularmap_pars_fragment:$y,tonemapping_fragment:Yy,tonemapping_pars_fragment:jy,transmission_fragment:Jy,transmission_pars_fragment:Ky,uv_pars_fragment:Zy,uv_pars_vertex:Qy,uv_vertex:ev,worldpos_vertex:tv,background_vert:iv,background_frag:nv,backgroundCube_vert:sv,backgroundCube_frag:av,cube_vert:rv,cube_frag:ov,depth_vert:lv,depth_frag:cv,distance_vert:uv,distance_frag:hv,equirect_vert:dv,equirect_frag:fv,linedashed_vert:pv,linedashed_frag:mv,meshbasic_vert:gv,meshbasic_frag:yv,meshlambert_vert:vv,meshlambert_frag:xv,meshmatcap_vert:bv,meshmatcap_frag:_v,meshnormal_vert:wv,meshnormal_frag:Sv,meshphong_vert:Mv,meshphong_frag:Tv,meshphysical_vert:Av,meshphysical_frag:Ev,meshtoon_vert:Iv,meshtoon_frag:Cv,points_vert:Rv,points_frag:kv,shadow_vert:Pv,shadow_frag:Lv,sprite_vert:Nv,sprite_frag:Dv},yr=class extends bi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},s=[n,n,n,n,n,n];this.texture=new Qa(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ta(5,5,5),a=new Oi({name:"CubemapFromEquirect",uniforms:Ms(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Mi,blending:_s});a.uniforms.tEquirect.value=t;let r=new ni(s,a),o=t.minFilter;return t.minFilter===On&&(t.minFilter=wi),new ia(1,10,this).update(e,r),t.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(e,t=!0,n=!0,s=!0){let a=e.getRenderTarget();for(let r=0;r<6;r++)e.setRenderTarget(this,r),e.clear(t,n,s);e.setRenderTarget(a)}},Pl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new ia(1,10,null),this._boxMesh=new ni(new ta(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===Fn||e.mapping===ns?(this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let s=this._boxMesh,a=this._cubeCamera;s.material=n,a.renderTarget=e,a.activeMipmapLevel=t;let r=e.width>>t;e.viewport.set(0,0,r,r),a.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Od(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fd(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Ll(i,e,t){return new yr(i,{minFilter:On,generateMipmaps:e,type:Qi,colorSpace:ys,depthBuffer:t})}function oa(i,e,t){return new Oi({name:i,uniforms:e,vertexShader:nt.cube_vert,fragmentShader:t,side:Mi,blending:_s,depthTest:!1,depthWrite:!1})}function Fd(i){return oa(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Od(i){return oa(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Uv=256,zd=256,Fv=512,Cu=class{constructor(e){this._cubeMapGenerator=new Pl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let s=t*9-1,a=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,r=Math.min(Math.max(Cl(6/a),16),Uv),o=Math.min(2*r,zd),l=2/o,c=2/r,u=Math.max(Math.sqrt(Math.max(a*a-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==r&&(n.dispose(),n=null),n===null&&(n=Ll(r,!1,!1),n.texture.minFilter=wi);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Ov());let h=this._blurMaterial.uniforms;return h.envMap.value=g.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(g.width/o),h.sourceSize.value=o,h.radius.value=r>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===Fn||e.mapping===ns?t[0].width||t[0].image.width:t.width/8,a=Math.min(Math.max(Cl(s),zd),Fv);return this._sourceTarget!==null&&this._sourceTarget.width!==a&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Ll(a,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Ov(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Se={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new $e(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new $e(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},gn={basic:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:nt.meshbasic_vert,fragmentShader:nt.meshbasic_frag},lambert:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:nt.meshlambert_vert,fragmentShader:nt.meshlambert_frag},phong:{uniforms:_i([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:nt.meshphong_vert,fragmentShader:nt.meshphong_frag},standard:{uniforms:_i([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag},toon:{uniforms:_i([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new Qe(0)}}]),vertexShader:nt.meshtoon_vert,fragmentShader:nt.meshtoon_frag},matcap:{uniforms:_i([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:nt.meshmatcap_vert,fragmentShader:nt.meshmatcap_frag},points:{uniforms:_i([Se.points,Se.fog]),vertexShader:nt.points_vert,fragmentShader:nt.points_frag},dashed:{uniforms:_i([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:nt.linedashed_vert,fragmentShader:nt.linedashed_frag},depth:{uniforms:_i([Se.common,Se.displacementmap]),vertexShader:nt.depth_vert,fragmentShader:nt.depth_frag},normal:{uniforms:_i([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:nt.meshnormal_vert,fragmentShader:nt.meshnormal_frag},sprite:{uniforms:_i([Se.sprite,Se.fog]),vertexShader:nt.sprite_vert,fragmentShader:nt.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:nt.background_vert,fragmentShader:nt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:nt.backgroundCube_vert,fragmentShader:nt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:nt.cube_vert,fragmentShader:nt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:nt.equirect_vert,fragmentShader:nt.equirect_frag},distance:{uniforms:_i([Se.common,Se.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:nt.distance_vert,fragmentShader:nt.distance_frag},shadow:{uniforms:_i([Se.lights,Se.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:nt.shadow_vert,fragmentShader:nt.shadow_frag}};gn.physical={uniforms:_i([gn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new $e(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new $e},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new $e},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:nt.meshphysical_vert,fragmentShader:nt.meshphysical_frag};var Rl={r:0,b:0,g:0},zv=new qt,rf=new je;rf.set(-1,0,0,0,1,0,0,0,1);function Bv(i,e,t,n,s,a){let r=new Qe(0),o=s===!0?0:1,l,c,u=null,g=0,h=null,m=new WeakMap,v=null;function _(A){let M=A.isScene===!0?A.background:null;if(M&&M.isTexture){let f=M.mapping;(f===Fn||f===ns||f===rr||f===or)&&A.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=p(A):M=e.get(M)}return M}function p(A){let M=A.background,f=m.get(A);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(A,f));let T=A.backgroundBlurriness;if(f.texture!==M||f.version!==M.pmremVersion||f.blurriness!==T){let D=M.image;if(!(D&&(M.isCubeTexture===!0?D.length===6&&D.includes(void 0)===!1:D.height>0)))return null;v===null&&(v=new Cu(i)),f.renderTarget=v.fromTexture(M,T,f.renderTarget),f.texture!==M&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),M.addEventListener("dispose",f.onTextureDispose),f.texture=M),f.version=M.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function d(A){let M=!1,f=_(A);f===null?E(r,o):f&&f.isColor&&(E(f,1),M=!0);let T=i.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,a):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(i.autoClear||M)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function w(A,M){let f=_(M);f&&f.isCubeTexture?(c===void 0&&(c=new ni(new ta(1,1,1),new Oi({name:"BackgroundCubeMaterial",uniforms:Ms(gn.backgroundCube.uniforms),vertexShader:gn.backgroundCube.vertexShader,fragmentShader:gn.backgroundCube.fragmentShader,side:Mi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,D,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(zv.makeRotationFromEuler(M.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(rf),c.material.toneMapped=ot.getTransfer(f.colorSpace)!==At,(u!==f||g!==f.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,u=f,g=f.version,h=i.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new ni(new dn(2,2),new Oi({name:"BackgroundMaterial",uniforms:Ms(gn.background.uniforms),vertexShader:gn.background.vertexShader,fragmentShader:gn.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=ot.getTransfer(f.colorSpace)!==At,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||g!==f.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,u=f,g=f.version,h=i.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function E(A,M){A.getRGB(Rl,vu(i)),t.buffers.color.setClear(Rl.r,Rl.g,Rl.b,M,a)}function S(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,v!==null&&(v.dispose(),v=null)}return{getClearColor:function(){return r},setClearColor:function(A,M=1){r.set(A),o=M,E(r,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,E(r,o)},render:d,addToRenderList:w,dispose:S}}function Gv(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),a=s,r=!1;function o(U,Y,L,V,Z){let ne=!1,q=g(U,V,L,Y);a!==q&&(a=q,c(a.object)),ne=m(U,V,L,Z),ne&&v(U,V,L,Z),Z!==null&&e.update(Z,i.ELEMENT_ARRAY_BUFFER),(ne||r)&&(r=!1,S(U,Y,L,V),Z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return i.createVertexArray()}function c(U){return i.bindVertexArray(U)}function u(U){return i.deleteVertexArray(U)}function g(U,Y,L,V){let Z=V.wireframe===!0,ne=n[Y.id];ne===void 0&&(ne={},n[Y.id]=ne);let q=U.isInstancedMesh===!0?U.id:0,se=ne[q];se===void 0&&(se={},ne[q]=se);let X=se[L.id];X===void 0&&(X={},se[L.id]=X);let re=X[Z];return re===void 0&&(re=h(l()),X[Z]=re),re}function h(U){let Y=[],L=[],V=[];for(let Z=0;Z<t;Z++)Y[Z]=0,L[Z]=0,V[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:L,attributeDivisors:V,object:U,attributes:{},index:null}}function m(U,Y,L,V){let Z=a.attributes,ne=Y.attributes,q=0,se=L.getAttributes();for(let X in se)if(se[X].location>=0){let be=Z[X],te=ne[X];if(te===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(te=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(te=U.instanceColor)),be===void 0||be.attribute!==te||te&&be.data!==te.data)return!0;q++}return a.attributesNum!==q||a.index!==V}function v(U,Y,L,V){let Z={},ne=Y.attributes,q=0,se=L.getAttributes();for(let X in se)if(se[X].location>=0){let be=ne[X];be===void 0&&(X==="instanceMatrix"&&U.instanceMatrix&&(be=U.instanceMatrix),X==="instanceColor"&&U.instanceColor&&(be=U.instanceColor));let te={};te.attribute=be,be&&be.data&&(te.data=be.data),Z[X]=te,q++}a.attributes=Z,a.attributesNum=q,a.index=V}function _(){let U=a.newAttributes;for(let Y=0,L=U.length;Y<L;Y++)U[Y]=0}function p(U){d(U,0)}function d(U,Y){let L=a.newAttributes,V=a.enabledAttributes,Z=a.attributeDivisors;L[U]=1,V[U]===0&&(i.enableVertexAttribArray(U),V[U]=1),Z[U]!==Y&&(i.vertexAttribDivisor(U,Y),Z[U]=Y)}function w(){let U=a.newAttributes,Y=a.enabledAttributes;for(let L=0,V=Y.length;L<V;L++)Y[L]!==U[L]&&(i.disableVertexAttribArray(L),Y[L]=0)}function E(U,Y,L,V,Z,ne,q){q===!0?i.vertexAttribIPointer(U,Y,L,Z,ne):i.vertexAttribPointer(U,Y,L,V,Z,ne)}function S(U,Y,L,V){_();let Z=V.attributes,ne=L.getAttributes(),q=Y.defaultAttributeValues;for(let se in ne){let X=ne[se];if(X.location>=0){let re=Z[se];if(re===void 0&&(se==="instanceMatrix"&&U.instanceMatrix&&(re=U.instanceMatrix),se==="instanceColor"&&U.instanceColor&&(re=U.instanceColor)),re!==void 0){let be=re.normalized,te=re.itemSize,De=e.get(re);if(De===void 0)continue;let Q=De.buffer,ye=De.type,Ae=De.bytesPerElement,Pe=ye===i.INT||ye===i.UNSIGNED_INT||re.gpuType===$o;if(re.isInterleavedBufferAttribute){let xe=re.data,qe=xe.isInterleavedBuffer===!0?xe.stride:xe.itemSize,Rt=re.offset;if(xe.isInstancedInterleavedBuffer||xe.isInstancedBufferAttribute){for(let Me=0;Me<X.locationSize;Me++)d(X.location+Me,xe.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let Me=0;Me<X.locationSize;Me++)p(X.location+Me);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let Me=0;Me<X.locationSize;Me++)E(X.location+Me,te/X.locationSize,ye,be,qe*Ae,(Rt+te/X.locationSize*Me)*Ae,Pe)}else{if(re.isInstancedBufferAttribute){for(let xe=0;xe<X.locationSize;xe++)d(X.location+xe,re.meshPerAttribute);U.isInstancedMesh!==!0&&V._maxInstanceCount===void 0&&(V._maxInstanceCount=re.meshPerAttribute*re.count)}else for(let xe=0;xe<X.locationSize;xe++)p(X.location+xe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let xe=0;xe<X.locationSize;xe++)E(X.location+xe,te/X.locationSize,ye,be,te*Ae,te/X.locationSize*xe*Ae,Pe)}}else if(q!==void 0){let be=q[se];if(be!==void 0)switch(be.length){case 2:i.vertexAttrib2fv(X.location,be);break;case 3:i.vertexAttrib3fv(X.location,be);break;case 4:i.vertexAttrib4fv(X.location,be);break;default:i.vertexAttrib1fv(X.location,be)}}}}w()}function A(){D();for(let U in n){let Y=n[U];for(let L in Y){let V=Y[L];for(let Z in V){let ne=V[Z];for(let q in ne)u(ne[q].object),delete ne[q];delete V[Z]}}delete n[U]}}function M(U){if(n[U.id]===void 0)return;let Y=n[U.id];for(let L in Y){let V=Y[L];for(let Z in V){let ne=V[Z];for(let q in ne)u(ne[q].object),delete ne[q];delete V[Z]}}delete n[U.id]}function f(U){for(let Y in n){let L=n[Y];for(let V in L){let Z=L[V];if(Z[U.id]===void 0)continue;let ne=Z[U.id];for(let q in ne)u(ne[q].object),delete ne[q];delete Z[U.id]}}}function T(U){for(let Y in n){let L=n[Y],V=U.isInstancedMesh===!0?U.id:0,Z=L[V];if(Z!==void 0){for(let ne in Z){let q=Z[ne];for(let se in q)u(q[se].object),delete q[se];delete Z[ne]}delete L[V],Object.keys(L).length===0&&delete n[Y]}}}function D(){R(),r=!0,a!==s&&(a=s,c(a.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:A,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function Hv(i,e,t){let n;function s(l){n=l}function a(l,c){i.drawArrays(n,l,c),t.update(c,n,1)}function r(l,c,u){u!==0&&(i.drawArraysInstanced(n,l,c,u),t.update(c,n,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,n,1)}this.setMode=s,this.render=a,this.renderInstances=r,this.renderMultiDraw=o}function Vv(i,e,t,n){let s;function a(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=i.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function r(f){return!(f!==en&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let T=f===Qi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==Pi&&f!==Bi&&!T&&n.convert(f)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),p=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),w=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),E=i.getParameter(i.MAX_VARYING_VECTORS),S=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),A=i.getParameter(i.MAX_SAMPLES),M=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:E,maxFragmentUniforms:S,maxSamples:A,samples:M}}function Wv(i){let e=this,t=null,n=0,s=!1,a=!1,r=new Ji,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let m=g.length!==0||h||n!==0||s;return s=h,n=g.length,m},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(g,h){t=u(g,h,0)},this.setState=function(g,h,m){let v=g.clippingPlanes,_=g.clipIntersection,p=g.clipShadows,d=i.get(g);if(!s||v===null||v.length===0||a&&!p)a?u(null):c();else{let w=a?0:n,E=w*4,S=d.clippingState||null;l.value=S,S=u(v,h,E,m);for(let A=0;A!==E;++A)S[A]=t[A];d.clippingState=S,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(g,h,m,v){let _=g!==null?g.length:0,p=null;if(_!==0){if(p=l.value,v!==!0||p===null){let d=m+_*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let E=0,S=m;E!==_;++E,S+=4)r.copy(g[E]).applyMatrix4(w,o),r.normal.toArray(p,S),p[S+3]=r.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Bd=256,qv=3,Xv=20,of=256,lf=16,$v=3,Yv=new J,jv=new Qe,Nl=class i{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,s=100,a={}){let{size:r=256,position:o=Yv}=a,l=this._renderer;this._setSize(r);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,v=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(jv));let p=new ia(n,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=g,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=v,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Bd,Cl(e))}_fromTexture(e,t){e.mapping===Fn||e.mapping===ns?this._setSize(e.image.length===0?Bd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ll(e,!1,!1),n=Math.log2(e)-qv;for(let s=0;s<=n;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ll(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Jv(),this._integrationMaterial=Kv());let t=this._cubeSize,n=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(t/lf);for(let r=0;r<=n;r++){let o=i.lodToRoughness(r,n);if(r>n-$v)a.roughness.value=o,this._cubeMapGenerator.render(e,r,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(of*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,r,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Zv());let n=this._blurMaterial,s=n.uniforms,a=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=a.texture,this._cubeMapGenerator.render(e,0,n),s.envMap.value=e.texture,this._cubeMapGenerator.render(a,0,n)}};function Jv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${of}u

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
	`)}function Kv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:lf}},`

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
	`)}function Zv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Xv}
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
	`)}function Qv(i){let e=new WeakMap,t=new WeakMap,n=null;function s(h,m=!1){return h==null?null:m?r(h):a(h)}function a(h){if(h&&h.isTexture){let m=h.mapping;if(m===rr||m===or)if(e.has(h)){let v=e.get(h).texture;return o(v,h.mapping)}else{let v=h.image;if(v&&v.height>0){let _=new yr(v.height);return _.fromEquirectangularTexture(i,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function r(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,v=m===rr||m===or,_=m===Fn||m===ns;if(v||_){let p=t.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return n===null&&(n=new Nl(i)),p=v?n.fromEquirectangular(h,p):n.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let w=h.image;return v&&w&&w.height>0||_&&w&&l(w)?(n===null&&(n=new Nl(i)),p=v?n.fromEquirectangular(h):n.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===rr?h.mapping=Fn:m===or&&(h.mapping=ns),h}function l(h){let m=0,v=6;for(let _=0;_<v;_++)h[_]!==void 0&&m++;return m===v}function c(h){let m=h.target;m.removeEventListener("dispose",c);let v=e.get(m);v!==void 0&&(e.delete(m),v.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let v=t.get(m);v!==void 0&&(t.delete(m),v.dispose())}function g(){e=new WeakMap,t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:g}}function e0(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let s=i.getExtension(n);return e[n]=s,s}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let s=t(n);return s===null&&ln("WebGLRenderer: "+n+" extension not supported."),s}}}function t0(i,e,t,n){let s={},a=new WeakMap,r=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(let p in v.attributes)e.remove(v.attributes[p]);v.removeEventListener("dispose",o),delete s[v.id],r.unregister(v);let _=a.get(v);_&&(e.remove(_),a.delete(v)),n.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,t.memory.geometries--}function c(v,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),r.register(_,_.id,_),t.memory.geometries++),_}function u(v){let _=v.attributes;for(let p in _)e.update(_[p],i.ARRAY_BUFFER)}function g(v){let _=v.index,p=v.attributes.position,d=0;if(p===void 0)return;let w=_!==null?_.count:p.count-1,E=p.count>=65535?Ja:ja,S=new E(Math.ceil(w/3)*6,1),A=S.array;if(_!==null){let f=_.array;d=_.version;for(let T=0,D=0;T<w;T+=3){let R=f[T+0],U=f[T+1],Y=f[T+2];A[D++]=R,A[D++]=U,A[D++]=U,A[D++]=Y,A[D++]=Y,A[D++]=R}}else{d=p.version;for(let f=0,T=0;f<w;f+=3){let D=f+0,R=f+1,U=f+2;A[T++]=D,A[T++]=R,A[T++]=R,A[T++]=U,A[T++]=U,A[T++]=D}}S.version=d;let M=a.get(v);M&&e.remove(M),a.set(v,S)}function h(v){let _=a.get(v);if(_){let p=v.index;p!==null&&_.version<p.version&&g(v)}else g(v);return a.get(v)}function m(){for(let v in s){let _=s[v].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function i0(i,e,t){let n;function s(g){n=g}let a,r;function o(g){a=g.type,r=g.bytesPerElement}function l(g,h){i.drawElements(n,h,a,g*r),t.update(h,n,1)}function c(g,h,m){m!==0&&(i.drawElementsInstanced(n,h,a,g*r,m),t.update(h,n,m))}function u(g,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,g,0,m);let _=0;for(let p=0;p<m;p++)_+=h[p];t.update(_,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function n0(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,r,o){switch(t.calls++,r){case i.TRIANGLES:t.triangles+=o*(a/3);break;case i.LINES:t.lines+=o*(a/2);break;case i.LINE_STRIP:t.lines+=o*(a-1);break;case i.LINE_LOOP:t.lines+=o*a;break;case i.POINTS:t.points+=o*a;break;default:We("WebGLInfo: Unknown draw mode:",r);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:n}}function s0(i,e,t){let n=new WeakMap,s=new zt;function a(r,o,l){let c=r.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==g){let D=function(){f.dispose(),n.delete(o),o.removeEventListener("dispose",D)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],E=0;m===!0&&(E=1),v===!0&&(E=2),_===!0&&(E=3);let S=o.attributes.position.count*E,A=1;S>e.maxTextureSize&&(A=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let M=new Float32Array(S*A*4*g),f=new Xa(M,S,A,g);f.type=Bi,f.needsUpdate=!0;let T=E*4;for(let R=0;R<g;R++){let U=p[R],Y=d[R],L=w[R],V=S*A*4*R;for(let Z=0;Z<U.count;Z++){let ne=Z*T;m===!0&&(s.fromBufferAttribute(U,Z),M[V+ne+0]=s.x,M[V+ne+1]=s.y,M[V+ne+2]=s.z,M[V+ne+3]=0),v===!0&&(s.fromBufferAttribute(Y,Z),M[V+ne+4]=s.x,M[V+ne+5]=s.y,M[V+ne+6]=s.z,M[V+ne+7]=0),_===!0&&(s.fromBufferAttribute(L,Z),M[V+ne+8]=s.x,M[V+ne+9]=s.y,M[V+ne+10]=s.z,M[V+ne+11]=L.itemSize===4?s.w:1)}}h={count:g,texture:f,size:new $e(S,A)},n.set(o,h),o.addEventListener("dispose",D)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",r.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:a}}function a0(i,e,t,n,s){let a=new WeakMap;function r(c){let u=s.render.frame,g=c.geometry,h=e.get(c,g);if(a.get(h)!==u&&(e.update(h),a.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==u&&(t.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,i.ARRAY_BUFFER),a.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;a.get(m)!==u&&(m.update(),a.set(m,u))}return h}function o(){a=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),n.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:r,dispose:o}}var r0={[jc]:"LINEAR_TONE_MAPPING",[Jc]:"REINHARD_TONE_MAPPING",[Kc]:"CINEON_TONE_MAPPING",[Zc]:"ACES_FILMIC_TONE_MAPPING",[eu]:"AGX_TONE_MAPPING",[tu]:"NEUTRAL_TONE_MAPPING",[Qc]:"CUSTOM_TONE_MAPPING"};function o0(i,e,t,n,s,a){let r=new bi(e,t,{type:i,depthBuffer:s,stencilBuffer:a,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Si;u.setAttribute("position",new Fi([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Fi([0,2,0,0,2,0],2));let g=new Io({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new ni(u,g),m=new Go(-1,1,1,-1,0,1),v=null,_=null,p=!1,d,w=null,E=[],S=!1,A=performance.now();this.setSize=function(M,f){r.setSize(M,f),o!==null&&o.setSize(M,f),l!==null&&l.setSize(M,f);for(let T=0;T<E.length;T++){let D=E[T];D.setSize&&D.setSize(M,f)}},this.setEffects=function(M){E=M,S=E.length>0&&E[0].isRenderPass===!0;let f=r.width,T=r.height;E.length>0&&o===null&&(o=new bi(f,T,{type:Qi,depthBuffer:!1,stencilBuffer:!1}),l=new bi(f,T,{type:Qi,depthBuffer:!1,stencilBuffer:!1}));let D=s===!0&&E.some(R=>R.needsDepthTexture===!0);D!==(r.depthTexture!==null)&&(D===!0&&c===null&&(c=new Un(f,T),a===!0&&(c.format=pn,c.type=Ss)),r.dispose(),r.depthTexture=D?c:null,r.resolveDepthBuffer=D,r.storeMultisampledDepthBuffer=D);for(let R=0;R<E.length;R++){let U=E[R];U.setSize&&U.setSize(f,T),D&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(M,f){if(p||M.toneMapping===fn&&E.length===0)return!1;if(w=f,f!==null){let T=f.width,D=f.height;(r.width!==T||r.height!==D)&&this.setSize(T,D)}return S===!1&&M.setRenderTarget(r),d=M.toneMapping,M.toneMapping=fn,!0},this.hasRenderPass=function(){return S},this.end=function(M){M.toneMapping=d,p=!0;let f=performance.now(),T=(f-A)/1e3;A=f;let D=r,R=o;for(let U=0;U<E.length;U++){let Y=E[U];Y.enabled!==!1&&(Y.render(M,R,D,T),Y.needsSwap!==!1&&(D=R,R=R===o?l:o))}if(v!==M.outputColorSpace||_!==M.toneMapping){v=M.outputColorSpace,_=M.toneMapping,g.defines={},ot.getTransfer(v)===At&&(g.defines.SRGB_TRANSFER="");let U=r0[_];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=D.texture,M.setRenderTarget(w),M.render(h,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){r.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var cf=new xi,uf=new Un(1,1),hf=new er(1),df=new Xa,ff=new So,pf=new Qa,Gd=[],Hd=[],Vd=new Float32Array(16),Wd=new Float32Array(9),qd=new Float32Array(4);function la(i,e,t){let n=i[0];if(n<=0||n>0)return i;let s=e*t,a=Gd[s];if(a===void 0&&(a=new Float32Array(s),Gd[s]=a),e!==0){n.toArray(a,0);for(let r=1,o=0;r!==e;++r)o+=t,i[r].toArray(a,o)}return a}function si(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function ai(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Ul(i,e){let t=Hd[e];t===void 0&&(t=new Int32Array(e),Hd[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function l0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function c0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;i.uniform2fv(this.addr,e),ai(t,e)}}function u0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(si(t,e))return;i.uniform3fv(this.addr,e),ai(t,e)}}function h0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;i.uniform4fv(this.addr,e),ai(t,e)}}function d0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),ai(t,e)}else{if(si(t,n))return;qd.set(n),i.uniformMatrix2fv(this.addr,!1,qd),ai(t,n)}}function f0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),ai(t,e)}else{if(si(t,n))return;Wd.set(n),i.uniformMatrix3fv(this.addr,!1,Wd),ai(t,n)}}function p0(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(si(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),ai(t,e)}else{if(si(t,n))return;Vd.set(n),i.uniformMatrix4fv(this.addr,!1,Vd),ai(t,n)}}function m0(i,e){let t=this.cache;e=Number(e),t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function g0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;i.uniform2iv(this.addr,e),ai(t,e)}}function y0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;i.uniform3iv(this.addr,e),ai(t,e)}}function v0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;i.uniform4iv(this.addr,e),ai(t,e)}}function x0(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function b0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(si(t,e))return;i.uniform2uiv(this.addr,e),ai(t,e)}}function _0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(si(t,e))return;i.uniform3uiv(this.addr,e),ai(t,e)}}function w0(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(si(t,e))return;i.uniform4uiv(this.addr,e),ai(t,e)}}function Fl(i){return i.version===0&&(i.compareFunction=pu,i.needsUpdate=!0),i}function S0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?a=Fl(uf):a=cf,t.setTexture2D(e||a,s)}function M0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture3D(e||ff,s)}function T0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_CUBE_SHADOW?a=Fl(hf):a=pf,t.setTextureCube(e||a,s)}function A0(i,e,t){let n=this.cache,s=t.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),t.setTexture2DArray(e||df,s)}function E0(i){switch(i){case 5126:return l0;case 35664:return c0;case 35665:return u0;case 35666:return h0;case 35674:return d0;case 35675:return f0;case 35676:return p0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return y0;case 35669:case 35673:return v0;case 5125:return x0;case 36294:return b0;case 36295:return _0;case 36296:return w0;case 35678:case 36198:case 36298:case 36306:case 35682:return S0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return A0}}function I0(i,e){i.uniform1fv(this.addr,e)}function C0(i,e){let t=la(e,this.size,2);i.uniform2fv(this.addr,t)}function R0(i,e){let t=la(e,this.size,3);i.uniform3fv(this.addr,t)}function k0(i,e){let t=la(e,this.size,4);i.uniform4fv(this.addr,t)}function P0(i,e){let t=la(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function L0(i,e){let t=la(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function N0(i,e){let t=la(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function D0(i,e){i.uniform1iv(this.addr,e)}function U0(i,e){i.uniform2iv(this.addr,e)}function F0(i,e){i.uniform3iv(this.addr,e)}function O0(i,e){i.uniform4iv(this.addr,e)}function z0(i,e){i.uniform1uiv(this.addr,e)}function B0(i,e){i.uniform2uiv(this.addr,e)}function G0(i,e){i.uniform3uiv(this.addr,e)}function H0(i,e){i.uniform4uiv(this.addr,e)}function V0(i,e,t){let n=this.cache,s=e.length,a=Ul(t,s);si(n,a)||(i.uniform1iv(this.addr,a),ai(n,a));let r;this.type===i.SAMPLER_2D_SHADOW?r=Fl(uf):r=cf;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||r,a[o])}function W0(i,e,t){let n=this.cache,s=e.length,a=Ul(t,s);si(n,a)||(i.uniform1iv(this.addr,a),ai(n,a));for(let r=0;r!==s;++r)t.setTexture3D(e[r]||ff,a[r])}function q0(i,e,t){let n=this.cache,s=e.length,a=Ul(t,s);si(n,a)||(i.uniform1iv(this.addr,a),ai(n,a));let r;this.type===i.SAMPLER_CUBE_SHADOW?r=Fl(hf):r=pf;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||r,a[o])}function X0(i,e,t){let n=this.cache,s=e.length,a=Ul(t,s);si(n,a)||(i.uniform1iv(this.addr,a),ai(n,a));for(let r=0;r!==s;++r)t.setTexture2DArray(e[r]||df,a[r])}function $0(i){switch(i){case 5126:return I0;case 35664:return C0;case 35665:return R0;case 35666:return k0;case 35674:return P0;case 35675:return L0;case 35676:return N0;case 5124:case 35670:return D0;case 35667:case 35671:return U0;case 35668:case 35672:return F0;case 35669:case 35673:return O0;case 5125:return z0;case 36294:return B0;case 36295:return G0;case 36296:return H0;case 35678:case 36198:case 36298:case 36306:case 35682:return V0;case 35679:case 36299:case 36307:return W0;case 35680:case 36300:case 36308:case 36293:return q0;case 36289:case 36303:case 36311:case 36292:return X0}}var Ru=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=E0(t.type)}},ku=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=$0(t.type)}},Pu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let s=this.seq;for(let a=0,r=s.length;a!==r;++a){let o=s[a];o.setValue(e,t[o.id],n)}}},Eu=/(\w+)(\])?(\[|\.)?/g;function Xd(i,e){i.seq.push(e),i.map[e.id]=e}function Y0(i,e,t){let n=i.name,s=n.length;for(Eu.lastIndex=0;;){let a=Eu.exec(n),r=Eu.lastIndex,o=a[1],l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===s){Xd(t,c===void 0?new Ru(o,i,e):new ku(o,i,e));break}else{let g=t.map[o];g===void 0&&(g=new Pu(o),Xd(t,g)),t=g}}}var ra=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let o=e.getActiveUniform(t,r),l=e.getUniformLocation(t,o.name);Y0(o,l,this)}let s=[],a=[];for(let r of this.seq)r.type===e.SAMPLER_2D_SHADOW||r.type===e.SAMPLER_CUBE_SHADOW||r.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(r):a.push(r);s.length>0&&(this.seq=s.concat(a))}setValue(e,t,n,s){let a=this.map[t];a!==void 0&&a.setValue(e,n,s)}setOptional(e,t,n){let s=t[n];s!==void 0&&this.setValue(e,n,s)}static upload(e,t,n,s){for(let a=0,r=t.length;a!==r;++a){let o=t[a],l=n[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let n=[];for(let s=0,a=e.length;s!==a;++s){let r=e[s];r.id in t&&n.push(r)}return n}};function $d(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var j0=37297,J0=0;function K0(i,e){let t=i.split(`
`),n=[],s=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let r=s;r<a;r++){let o=r+1;n.push(`${o===e?">":" "} ${o}: ${t[r]}`)}return n.join(`
`)}var Yd=new je;function Z0(i){ot._getMatrix(Yd,ot.workingColorSpace,i);let e=`mat3( ${Yd.elements.map(t=>t.toFixed(4))} )`;switch(ot.getTransfer(i)){case Va:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function jd(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),a=(i.getShaderInfoLog(e)||"").trim();if(n&&a==="")return"";let r=/ERROR: 0:(\d+)/.exec(a);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+a+`

`+K0(i.getShaderSource(e),o)}else return a}function Q0(i,e){let t=Z0(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ex={[jc]:"Linear",[Jc]:"Reinhard",[Kc]:"Cineon",[Zc]:"ACESFilmic",[eu]:"AgX",[tu]:"Neutral",[Qc]:"Custom"};function tx(i,e){let t=ex[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var kl=new J;function ix(){ot.getLuminanceCoefficients(kl);let i=kl.x.toFixed(4),e=kl.y.toFixed(4),t=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function nx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(gr).join(`
`)}function sx(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ax(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let a=i.getActiveAttrib(e,s),r=a.name,o=1;a.type===i.FLOAT_MAT2&&(o=2),a.type===i.FLOAT_MAT3&&(o=3),a.type===i.FLOAT_MAT4&&(o=4),t[r]={type:a.type,location:i.getAttribLocation(e,r),locationSize:o}}return t}function gr(i){return i!==""}function Jd(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Kd(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var rx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Lu(i){return i.replace(rx,ox)}function ox(i,e){let t=nt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Lu(t)}var lx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zd(i){return i.replace(lx,cx)}function cx(i,e,t,n){let s="";for(let a=parseInt(e);a<parseInt(t);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Qd(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}var ux={[sr]:"SHADOWMAP_TYPE_PCF",[na]:"SHADOWMAP_TYPE_VSM"};function hx(i){return ux[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var dx={[ns]:"ENVMAP_MODE_REFRACTION"};function fx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":dx[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var px={[Yc]:"ENVMAP_BLENDING_MULTIPLY",[yd]:"ENVMAP_BLENDING_MIX",[vd]:"ENVMAP_BLENDING_ADD"};function mx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":px[i.combine]||"ENVMAP_BLENDING_NONE"}function gx(i,e,t,n){let s=i.getContext(),a=t.defines,r=t.vertexShader,o=t.fragmentShader,l=hx(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=fx(t),g=mx(t),h=nx(t),m=sx(a),v=s.createProgram(),_,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(gr).join(`
`),p.length>0&&(p+=`
`)):(_=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(gr).join(`
`),p=[Qd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fn?"#define TONE_MAPPING":"",t.toneMapping!==fn?nt.tonemapping_pars_fragment:"",t.toneMapping!==fn?tx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",nt.colorspace_pars_fragment,Q0("linearToOutputTexel",t.outputColorSpace),ix(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(gr).join(`
`)),r=Lu(r),r=Jd(r,t),r=Kd(r,t),o=Lu(o),o=Jd(o,t),o=Kd(o,t),r=Zd(r),o=Zd(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===mu?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===mu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=d+_+r,E=d+p+o,S=$d(s,s.VERTEX_SHADER,w),A=$d(s,s.FRAGMENT_SHADER,E);s.attachShader(v,S),s.attachShader(v,A),t.index0AttributeName!==void 0?s.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function M(R){if(i.debug.checkShaderErrors){let U=s.getProgramInfoLog(v)||"",Y=s.getShaderInfoLog(S)||"",L=s.getShaderInfoLog(A)||"",V=U.trim(),Z=Y.trim(),ne=L.trim(),q=!0,se=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,S,A);else{let X=jd(s,S,"vertex"),re=jd(s,A,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+V+`
`+X+`
`+re)}else V!==""?Xe("WebGLProgram: Program Info Log:",V):(Z===""||ne==="")&&(se=!1);se&&(R.diagnostics={runnable:q,programLog:V,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(S),s.deleteShader(A),f=new ra(s,v),T=ax(s,v)}let f;this.getUniforms=function(){return f===void 0&&M(this),f};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(v,j0)),D},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=J0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=A,this}var yx=0,Nu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Du(e),t.set(e,n)),n}},Du=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function vx(i){return i===ss||i===dr||i===fr}function xx(i,e,t,n,s,a){let r=new $a,o=new Nu,l=new Set,c=[],u=new Map,g=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function v(f,T,D,R,U,Y){let L=R.fog,V=U.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?R.environment:null,ne=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,q=e.get(f.envMap||Z,ne),se=h[f.type],X=n.precision;f.precision!==null&&(X=n.getMaxPrecision(f.precision),X!==f.precision&&Xe("WebGLProgram.getParameters:",f.precision,"not supported, using",X,"instead."));let re=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,be=re!==void 0?re.length:0,te=0;V.morphAttributes.position!==void 0&&(te=1),V.morphAttributes.normal!==void 0&&(te=2),V.morphAttributes.color!==void 0&&(te=3);let De,Q,ye,Ae;if(se){let de=gn[se];De=de.vertexShader,Q=de.fragmentShader}else{De=f.vertexShader,Q=f.fragmentShader;let de=o.getVertexShaderStage(f),Ze=o.getFragmentShaderStage(f);o.update(f,de,Ze),ye=de.id,Ae=Ze.id}let Pe=i.getRenderTarget(),xe=i.state.buffers.depth.getReversed(),qe=U.isInstancedMesh===!0,Rt=U.isBatchedMesh===!0,Me=!!f.map,Ye=!!f.matcap,ct=!!q,Oe=ct&&q.isPMREMTexture===!0,Ft=!!f.aoMap,yt=!!f.lightMap,Ht=!!f.bumpMap&&f.wireframe===!1,Mt=!!f.normalMap,oi=!!f.displacementMap,Jt=!!f.emissiveMap,Vt=!!f.metalnessMap,ft=!!f.roughnessMap,Lt=f.anisotropy>0,N=f.clearcoat>0,li=f.diffuseRoughness>0,vt=f.dispersion>0,Et=f.retroreflectivity>0,pe=f.iridescence>0,kt=f.sheen>0,Ue=f.transmission>0,Ne=Lt&&!!f.anisotropyMap,x=N&&!!f.clearcoatMap,y=N&&!!f.clearcoatNormalMap,C=N&&!!f.clearcoatRoughnessMap,W=li&&!!f.diffuseRoughnessMap,k=pe&&!!f.iridescenceMap,ie=pe&&!!f.iridescenceThicknessMap,j=kt&&!!f.sheenColorMap,O=kt&&!!f.sheenRoughnessMap,F=!!f.specularMap,ee=!!f.specularColorMap,le=!!f.specularIntensityMap,I=Ue&&!!f.transmissionMap,B=Ue&&!!f.thicknessMap,ae=!!f.gradientMap,ce=!!f.alphaMap,fe=f.alphaTest>0,ue=!!f.alphaHash,_e=!!f.extensions,K=fn;f.toneMapped&&(Pe===null||Pe.isXRRenderTarget===!0)&&(K=i.toneMapping);let Je=Oe?q.isCompressedCubeTexture?q.image[0].mipmaps:q.mipmaps:null,Re={shaderID:se,shaderType:f.type,shaderName:f.name,vertexShader:De,fragmentShader:Q,defines:f.defines,customVertexShaderID:ye,customFragmentShaderID:Ae,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:X,batching:Rt,batchingColor:Rt&&U._colorsTexture!==null,instancing:qe,instancingColor:qe&&U.instanceColor!==null,instancingMorph:qe&&U.morphTexture!==null,outputColorSpace:Pe===null?i.outputColorSpace:Pe.isXRRenderTarget===!0?Pe.texture.colorSpace:ot.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Me,matcap:Ye,envMap:ct,envMapMode:ct&&q.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Je.length-1:null,envMapSize:Oe?Je[0].width:null,aoMap:Ft,lightMap:yt,bumpMap:Ht,normalMap:Mt,displacementMap:oi,emissiveMap:Jt,normalMapObjectSpace:Mt&&f.normalMapType===_d,normalMapTangentSpace:Mt&&f.normalMapType===hu,packedNormalMap:Mt&&f.normalMapType===hu&&vx(f.normalMap.format),metalnessMap:Vt,roughnessMap:ft,anisotropy:Lt,anisotropyMap:Ne,clearcoat:N,clearcoatMap:x,clearcoatNormalMap:y,clearcoatRoughnessMap:C,diffuseRoughness:li,diffuseRoughnessMap:W,dispersion:vt,retroreflection:Et,iridescence:pe,iridescenceMap:k,iridescenceThicknessMap:ie,sheen:kt,sheenColorMap:j,sheenRoughnessMap:O,specularMap:F,specularColorMap:ee,specularIntensityMap:le,transmission:Ue,transmissionMap:I,thicknessMap:B,gradientMap:ae,opaque:f.transparent===!1&&f.blending===sa&&f.alphaToCoverage===!1,alphaMap:ce,alphaTest:fe,alphaHash:ue,combine:f.combine,mapUv:Me&&m(f.map.channel),aoMapUv:Ft&&m(f.aoMap.channel),lightMapUv:yt&&m(f.lightMap.channel),bumpMapUv:Ht&&m(f.bumpMap.channel),normalMapUv:Mt&&m(f.normalMap.channel),displacementMapUv:oi&&m(f.displacementMap.channel),emissiveMapUv:Jt&&m(f.emissiveMap.channel),metalnessMapUv:Vt&&m(f.metalnessMap.channel),roughnessMapUv:ft&&m(f.roughnessMap.channel),anisotropyMapUv:Ne&&m(f.anisotropyMap.channel),clearcoatMapUv:x&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:y&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:W&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:k&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:j&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:O&&m(f.sheenRoughnessMap.channel),specularMapUv:F&&m(f.specularMap.channel),specularColorMapUv:ee&&m(f.specularColorMap.channel),specularIntensityMapUv:le&&m(f.specularIntensityMap.channel),transmissionMapUv:I&&m(f.transmissionMap.channel),thicknessMapUv:B&&m(f.thicknessMap.channel),alphaMapUv:ce&&m(f.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Mt||Lt),vertexNormals:!!V.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!V.attributes.uv&&(Me||ce),fog:!!L,useFog:f.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||V.attributes.normal===void 0&&Mt===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:xe,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:be,morphTextureStride:te,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(de=>de.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:f.dithering,shadowMapEnabled:i.shadowMap.enabled&&D.length>0,shadowMapType:i.shadowMap.type,toneMapping:K,decodeVideoTexture:Me&&f.map.isVideoTexture===!0&&ot.getTransfer(f.map.colorSpace)===At,decodeVideoTextureEmissive:Jt&&f.emissiveMap.isVideoTexture===!0&&ot.getTransfer(f.emissiveMap.colorSpace)===At,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===zi,flipSided:f.side===Mi,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:_e&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(_e&&f.extensions.multiDraw===!0||Rt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return Re.vertexUv1s=l.has(1),Re.vertexUv2s=l.has(2),Re.vertexUv3s=l.has(3),l.clear(),Re}function _(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let D in f.defines)T.push(D),T.push(f.defines[D]);return f.isRawShaderMaterial===!1&&(p(T,f),d(T,f)),T.push(f.customProgramCacheKey),T.join()}function p(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function d(f,T){r.disableAll(),T.instancing&&r.enable(0),T.instancingColor&&r.enable(1),T.instancingMorph&&r.enable(2),T.matcap&&r.enable(3),T.envMap&&r.enable(4),T.normalMapObjectSpace&&r.enable(5),T.normalMapTangentSpace&&r.enable(6),T.clearcoat&&r.enable(7),T.iridescence&&r.enable(8),T.alphaTest&&r.enable(9),T.vertexColors&&r.enable(10),T.vertexAlphas&&r.enable(11),T.vertexUv1s&&r.enable(12),T.vertexUv2s&&r.enable(13),T.vertexUv3s&&r.enable(14),T.vertexTangents&&r.enable(15),T.anisotropy&&r.enable(16),T.alphaHash&&r.enable(17),T.batching&&r.enable(18),T.dispersion&&r.enable(19),T.retroreflection&&r.enable(24),T.diffuseRoughness&&r.enable(25),T.batchingColor&&r.enable(20),T.gradientMap&&r.enable(21),T.packedNormalMap&&r.enable(22),T.vertexNormals&&r.enable(23),f.push(r.mask),r.disableAll(),T.fog&&r.enable(0),T.useFog&&r.enable(1),T.flatShading&&r.enable(2),T.logarithmicDepthBuffer&&r.enable(3),T.reversedDepthBuffer&&r.enable(4),T.skinning&&r.enable(5),T.morphTargets&&r.enable(6),T.morphNormals&&r.enable(7),T.morphColors&&r.enable(8),T.premultipliedAlpha&&r.enable(9),T.shadowMapEnabled&&r.enable(10),T.doubleSided&&r.enable(11),T.flipSided&&r.enable(12),T.useDepthPacking&&r.enable(13),T.dithering&&r.enable(14),T.transmission&&r.enable(15),T.sheen&&r.enable(16),T.opaque&&r.enable(17),T.pointsUvs&&r.enable(18),T.decodeVideoTexture&&r.enable(19),T.decodeVideoTextureEmissive&&r.enable(20),T.alphaToCoverage&&r.enable(21),T.numLightProbeGrids>0&&r.enable(22),T.hasPositionAttribute&&r.enable(23),f.push(r.mask)}function w(f){let T=h[f.type],D;if(T){let R=gn[T];D=Nd.clone(R.uniforms)}else D=f.uniforms;return D}function E(f,T){let D=u.get(T);return D!==void 0?++D.usedTimes:(D=new gx(i,T,f,s),c.push(D),u.set(T,D)),D}function S(f){if(--f.usedTimes===0){let T=c.indexOf(f);c[T]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function A(f){o.remove(f)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:_,getUniforms:w,acquireProgram:E,releaseProgram:S,releaseShaderCache:A,programs:c,dispose:M}}function bx(){let i=new WeakMap;function e(r){return i.has(r)}function t(r){let o=i.get(r);return o===void 0&&(o={},i.set(r,o)),o}function n(r){i.delete(r)}function s(r,o,l){i.get(r)[o]=l}function a(){i=new WeakMap}return{has:e,get:t,remove:n,update:s,dispose:a}}function _x(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.materialVariant!==e.materialVariant?i.materialVariant-e.materialVariant:i.z!==e.z?i.z-e.z:i.id-e.id}function ef(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function tf(){let i=[],e=0,t=[],n=[],s=[];function a(){e=0,t.length=0,n.length=0,s.length=0}function r(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,v,_,p,d){let w=i[e];return w===void 0?(w={id:h.id,object:h,geometry:m,material:v,materialVariant:r(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:d},i[e]=w):(w.id=h.id,w.object=h,w.geometry=m,w.material=v,w.materialVariant=r(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=p,w.group=d),e++,w}function l(h,m,v,_,p,d,w){w.reversedDepth===!0&&(p=-p);let E=o(h,m,v,_,p,d);v.transmission>0?n.push(E):v.transparent===!0?s.push(E):t.push(E)}function c(h,m,v,_,p,d){let w=o(h,m,v,_,p,d);v.transmission>0?n.unshift(w):v.transparent===!0?s.unshift(w):t.unshift(w)}function u(h,m){t.length>1&&t.sort(h||_x),n.length>1&&n.sort(m||ef),s.length>1&&s.sort(m||ef)}function g(){for(let h=e,m=i.length;h<m;h++){let v=i[h];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:t,transmissive:n,transparent:s,init:a,push:l,unshift:c,finish:g,sort:u}}function wx(){let i=new WeakMap;function e(n,s){let a=i.get(n),r;return a===void 0?(r=new tf,i.set(n,[r])):s>=a.length?(r=new tf,a.push(r)):r=a[s],r}function t(){i=new WeakMap}return{get:e,dispose:t}}function Sx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new Qe};break;case"SpotLight":t={position:new J,direction:new J,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new J,halfWidth:new J,halfHeight:new J};break}return i[e.id]=t,t}}}function Mx(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $e,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Tx=0;function Ax(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Ex(i){let e=new Sx,t=Mx(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new J,a=new qt,r=new qt;function o(c){let u=0,g=0,h=0,m=0,v=0,_=0,p=0,d=0,w=0,E=0,S=0,A=0,M=0,f=0,T=0,D=0;c.sort(Ax);for(let U=0,Y=c.length;U<Y;U++){let L=c[U],V=L.color,Z=L.intensity,ne=L.distance,q=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===ss?q=L.shadow.map.texture:q=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)u+=V.r*Z,g+=V.g*Z,h+=V.b*Z;else if(L.isSunLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,re=t.get(L);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize.copy(X.mapSize).multiply(X.getFrameExtents()),n.sunShadow[v]=re,n.sunShadowMap[v]=q;let be=X.getViewportCount();for(let te=0;te<be;te++)n.sunShadowMatrix[_+te]=X.getMatrix(te),n.sunShadowCascade[_+te]=X._cascadeData[te];_+=be,v++}n.sun[m]=se,m++}else if(L.isDirectionalLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let X=L.shadow,re=t.get(L);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,n.directionalShadow[p]=re,n.directionalShadowMap[p]=q,n.directionalShadowMatrix[p]=L.shadow.matrix,A++}n.directional[p]=se,p++}else if(L.isSpotLight){let se=e.get(L);se.position.setFromMatrixPosition(L.matrixWorld),se.color.copy(V).multiplyScalar(Z),se.distance=ne,se.coneCos=Math.cos(L.angle),se.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),se.decay=L.decay,n.spot[w]=se;let X=L.shadow;if(L.map&&(n.spotLightMap[T]=L.map,T++,X.updateMatrices(L),L.castShadow&&D++),n.spotLightMatrix[w]=X.matrix,L.castShadow){let re=t.get(L);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,n.spotShadow[w]=re,n.spotShadowMap[w]=q,f++}w++}else if(L.isRectAreaLight){let se=e.get(L);se.color.copy(V).multiplyScalar(Z),se.halfWidth.set(L.width*.5,0,0),se.halfHeight.set(0,L.height*.5,0),n.rectArea[E]=se,E++}else if(L.isPointLight){let se=e.get(L);if(se.color.copy(L.color).multiplyScalar(L.intensity),se.distance=L.distance,se.decay=L.decay,L.castShadow){let X=L.shadow,re=t.get(L);re.shadowIntensity=X.intensity,re.shadowBias=X.bias,re.shadowNormalBias=X.normalBias,re.shadowRadius=X.radius,re.shadowMapSize=X.mapSize,re.shadowCameraNear=X.camera.near,re.shadowCameraFar=X.camera.far,n.pointShadow[d]=re,n.pointShadowMap[d]=q,n.pointShadowMatrix[d]=L.shadow.matrix,M++}n.point[d]=se,d++}else if(L.isHemisphereLight){let se=e.get(L);se.skyColor.copy(L.color).multiplyScalar(Z),se.groundColor.copy(L.groundColor).multiplyScalar(Z),n.hemi[S]=se,S++}}E>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Se.LTC_FLOAT_1,n.rectAreaLTC2=Se.LTC_FLOAT_2):(n.rectAreaLTC1=Se.LTC_HALF_1,n.rectAreaLTC2=Se.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=g,n.ambient[2]=h;let R=n.hash;(R.sunLength!==m||R.directionalLength!==p||R.pointLength!==d||R.spotLength!==w||R.rectAreaLength!==E||R.hemiLength!==S||R.numSunShadows!==v||R.numDirectionalShadows!==A||R.numPointShadows!==M||R.numSpotShadows!==f||R.numSpotMaps!==T)&&(n.sun.length=m,n.directional.length=p,n.spot.length=w,n.rectArea.length=E,n.point.length=d,n.hemi.length=S,n.sunShadow.length=v,n.sunShadowMap.length=v,n.sunShadowMatrix.length=_,n.sunShadowCascade.length=_,n.directionalShadow.length=A,n.directionalShadowMap.length=A,n.directionalShadowMatrix.length=A,n.pointShadow.length=M,n.pointShadowMap.length=M,n.pointShadowMatrix.length=M,n.spotShadow.length=f,n.spotShadowMap.length=f,n.spotLightMatrix.length=f+T-D,n.spotLightMap.length=T,n.numSpotLightShadowsWithMaps=D,R.sunLength=m,R.directionalLength=p,R.pointLength=d,R.spotLength=w,R.rectAreaLength=E,R.hemiLength=S,R.numSunShadows=v,R.numDirectionalShadows=A,R.numPointShadows=M,R.numSpotShadows=f,R.numSpotMaps=T,n.version=Tx++)}function l(c,u){let g=0,h=0,m=0,v=0,_=0,p=0,d=u.matrixWorldInverse;for(let w=0,E=c.length;w<E;w++){let S=c[w];if(S.isSunLight){let A=n.sun[g];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),g++}else if(S.isDirectionalLight){let A=n.directional[h];A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),h++}else if(S.isSpotLight){let A=n.spot[v];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),A.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),A.direction.sub(s),A.direction.transformDirection(d),v++}else if(S.isRectAreaLight){let A=n.rectArea[_];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),r.identity(),a.copy(S.matrixWorld),a.premultiply(d),r.extractRotation(a),A.halfWidth.set(S.width*.5,0,0),A.halfHeight.set(0,S.height*.5,0),A.halfWidth.applyMatrix4(r),A.halfHeight.applyMatrix4(r),_++}else if(S.isPointLight){let A=n.point[m];A.position.setFromMatrixPosition(S.matrixWorld),A.position.applyMatrix4(d),m++}else if(S.isHemisphereLight){let A=n.hemi[p];A.direction.setFromMatrixPosition(S.matrixWorld),A.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:n}}function nf(i){let e=new Ex(i),t=[],n=[],s=[];function a(g){u.camera=g,t.length=0,n.length=0,s.length=0}function r(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){n.push(g)}function l(){e.setup(t),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:c,pushLight:r,pushShadow:o}}function Ix(i){let e=new WeakMap;function t(s,a=0){let r=e.get(s),o;return r===void 0?(o=new nf(i),e.set(s,[o])):a>=r.length?(o=new nf(i),r.push(o)):o=r[a],o}function n(){e=new WeakMap}return{get:t,dispose:n}}var Cx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rx=`uniform sampler2D shadow_pass;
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
}`,kx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Px=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],sf=new qt,mr=new J,Iu=new J;function Lx(i,e,t){let n=new bs,s=new $e,a=new $e,r=new zt,o=new Co,l=new Ro,c={},u=t.maxTextureSize,g={[is]:Mi,[Mi]:is,[zi]:zi},h=new Oi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $e},radius:{value:4}},vertexShader:Cx,fragmentShader:Rx}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let v=new Si;v.setAttribute("position",new Xt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ni(v,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let d=this.type;this.render=function(M,f,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||M.length===0)return;this.type===ed&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let D=i.getRenderTarget(),R=i.getActiveCubeFace(),U=i.getActiveMipmapLevel(),Y=i.state;Y.setBlending(_s),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let L=d!==this.type;L&&f.traverse(function(V){V.material&&(Array.isArray(V.material)?V.material.forEach(Z=>Z.needsUpdate=!0):V.material.needsUpdate=!0)});for(let V=0,Z=M.length;V<Z;V++){let ne=M[V],q=ne.shadow;if(q===void 0){Xe("WebGLShadowMap:",ne,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;s.copy(q.mapSize);let se=q.getFrameExtents();s.multiply(se),a.copy(q.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(a.x=Math.floor(u/se.x),s.x=a.x*se.x,q.mapSize.x=a.x),s.y>u&&(a.y=Math.floor(u/se.y),s.y=a.y*se.y,q.mapSize.y=a.y));let X=i.state.buffers.depth.getReversed();if(q.camera._reversedDepth=X,q.map===null||L===!0){if(q.map!==null&&(q.map.depthTexture!==null&&(q.map.depthTexture.dispose(),q.map.depthTexture=null),q.map.dispose()),this.type===na){if(ne.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}q.map=new bi(s.x,s.y,{format:ss,type:Qi,minFilter:wi,magFilter:wi,generateMipmaps:!1}),q.map.texture.name=ne.name+".shadowMap",q.map.depthTexture=new Un(s.x,s.y,Bi),q.map.depthTexture.name=ne.name+".shadowMapDepth",q.map.depthTexture.format=cn,q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t}else ne.isPointLight?(q.map=new yr(s.x),q.map.depthTexture=new er(s.x,Zi)):(q.map=new bi(s.x,s.y),q.map.depthTexture=new Un(s.x,s.y,Zi)),q.map.depthTexture.name=ne.name+".shadowMap",q.map.depthTexture.format=cn,this.type===sr?(q.map.depthTexture.compareFunction=X?fu:du,q.map.depthTexture.minFilter=wi,q.map.depthTexture.magFilter=wi):(q.map.depthTexture.compareFunction=null,q.map.depthTexture.minFilter=$t,q.map.depthTexture.magFilter=$t);q.camera.updateProjectionMatrix()}q.map.isWebGLCubeRenderTarget!==!0&&(q.map.width!==s.x||q.map.height!==s.y)&&q.map.setSize(s.x,s.y);let re=q.map.isWebGLCubeRenderTarget?6:q.getViewportCount();ne.isPointLight!==!0&&q.updateMatrices(ne,T);let be=(q.camera.layers.mask&4294967294)!==0?q.camera.layers:T.layers;for(let te=0;te<re;te++){let De=q.getCamera(te);if(ne.isPointLight){let Q=q.camera,ye=q.matrix,Ae=ne.distance||Q.far;Ae!==Q.far&&(Q.far=Ae,Q.updateProjectionMatrix()),mr.setFromMatrixPosition(ne.matrixWorld),Q.position.copy(mr),Iu.copy(Q.position),Iu.add(kx[te]),Q.up.copy(Px[te]),Q.lookAt(Iu),Q.updateMatrixWorld(),ye.makeTranslation(-mr.x,-mr.y,-mr.z),sf.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),q._frustum.setFromProjectionMatrix(sf,Q.coordinateSystem,Q.reversedDepth)}if(q.map.isWebGLCubeRenderTarget)i.setRenderTarget(q.map,te),i.clear();else{te===0&&(i.setRenderTarget(q.map),i.clear());let Q=q.getViewport(te);r.set(a.x*Q.x,a.y*Q.y,a.x*Q.z,a.y*Q.w),Y.viewport(r)}n=q.getFrustum(te),S(f,T,De,ne,be,this.type)}q.isPointLightShadow!==!0&&this.type===na&&w(q,T),q.needsUpdate=!1}d=this.type,p.needsUpdate=!1,i.setRenderTarget(D,R,U)};function w(M,f){let T=e.update(_);h.defines.VSM_SAMPLES!==M.blurSamples&&(h.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null?M.mapPass=new bi(s.x,s.y,{format:ss,type:Qi}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),h.uniforms.shadow_pass.value=M.map.depthTexture,h.uniforms.resolution.value.set(M.map.width,M.map.height),h.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(f,null,T,h,_,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value.set(M.map.width,M.map.height),m.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(f,null,T,m,_,null)}function E(M,f,T,D){let R=null,U=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(U!==void 0)R=U;else if(R=T.isPointLight===!0?l:o,i.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=R.uuid,L=f.uuid,V=c[Y];V===void 0&&(V={},c[Y]=V);let Z=V[L];Z===void 0&&(Z=R.clone(),V[L]=Z,f.addEventListener("dispose",A)),R=Z}if(R.visible=f.visible,R.wireframe=f.wireframe,D===na?R.side=f.shadowSide!==null?f.shadowSide:f.side:R.side=f.shadowSide!==null?f.shadowSide:g[f.side],R.alphaMap=f.alphaMap,R.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,R.map=f.map,R.clipShadows=f.clipShadows,R.clippingPlanes=f.clippingPlanes,R.clipIntersection=f.clipIntersection,R.displacementMap=f.displacementMap,R.displacementScale=f.displacementScale,R.displacementBias=f.displacementBias,R.wireframeLinewidth=f.wireframeLinewidth,R.linewidth=f.linewidth,T.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let Y=i.properties.get(R);Y.light=T}return R}function S(M,f,T,D,R,U){if(M.visible===!1)return;if(M.layers.test(R)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&U===na)&&(!M.frustumCulled||M.intersectsFrustum(n))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let V=e.update(M),Z=M.material;if(Array.isArray(Z)){let ne=V.groups;for(let q=0,se=ne.length;q<se;q++){let X=ne[q],re=Z[X.materialIndex];if(re&&re.visible){let be=E(M,re,D,U);M.onBeforeShadow(i,M,f,T,V,be,X),i.renderBufferDirect(T,null,V,be,M,X),M.onAfterShadow(i,M,f,T,V,be,X)}}}else if(Z.visible){let ne=E(M,Z,D,U);M.onBeforeShadow(i,M,f,T,V,ne,null),i.renderBufferDirect(T,null,V,ne,M,null),M.onAfterShadow(i,M,f,T,V,ne,null)}}let L=M.children;for(let V=0,Z=L.length;V<Z;V++)S(L[V],f,T,D,R,U)}function A(M){M.target.removeEventListener("dispose",A);for(let T in c){let D=c[T],R=M.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function Nx(i,e){function t(){let I=!1,B=new zt,ae=null,ce=new zt(0,0,0,0);return{setMask:function(fe){ae!==fe&&!I&&(i.colorMask(fe,fe,fe,fe),ae=fe)},setLocked:function(fe){I=fe},setClear:function(fe,ue,_e,K,Je){Je===!0&&(fe*=K,ue*=K,_e*=K),B.set(fe,ue,_e,K),ce.equals(B)===!1&&(i.clearColor(fe,ue,_e,K),ce.copy(B))},reset:function(){I=!1,ae=null,ce.set(-1,0,0,0)}}}function n(){let I=!1,B=!1,ae=null,ce=null,fe=null;return{setReversed:function(ue){if(B!==ue){let _e=e.get("EXT_clip_control");ue?_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.ZERO_TO_ONE_EXT):_e.clipControlEXT(_e.LOWER_LEFT_EXT,_e.NEGATIVE_ONE_TO_ONE_EXT),B=ue;let K=fe;fe=null,this.setClear(K)}},getReversed:function(){return B},setTest:function(ue){ue?xe(i.DEPTH_TEST):qe(i.DEPTH_TEST)},setMask:function(ue){ae!==ue&&!I&&(i.depthMask(ue),ae=ue)},setFunc:function(ue){if(B&&(ue=Pd[ue]),ce!==ue){switch(ue){case co:i.depthFunc(i.NEVER);break;case uo:i.depthFunc(i.ALWAYS);break;case ho:i.depthFunc(i.LESS);break;case Ks:i.depthFunc(i.LEQUAL);break;case fo:i.depthFunc(i.EQUAL);break;case po:i.depthFunc(i.GEQUAL);break;case mo:i.depthFunc(i.GREATER);break;case go:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}ce=ue}},setLocked:function(ue){I=ue},setClear:function(ue){fe!==ue&&(fe=ue,B&&(ue=1-ue),i.clearDepth(ue))},reset:function(){I=!1,ae=null,ce=null,fe=null,B=!1}}}function s(){let I=!1,B=null,ae=null,ce=null,fe=null,ue=null,_e=null,K=null,Je=null;return{setTest:function(Re){I||(Re?xe(i.STENCIL_TEST):qe(i.STENCIL_TEST))},setMask:function(Re){B!==Re&&!I&&(i.stencilMask(Re),B=Re)},setFunc:function(Re,de,Ze){(ae!==Re||ce!==de||fe!==Ze)&&(i.stencilFunc(Re,de,Ze),ae=Re,ce=de,fe=Ze)},setOp:function(Re,de,Ze){(ue!==Re||_e!==de||K!==Ze)&&(i.stencilOp(Re,de,Ze),ue=Re,_e=de,K=Ze)},setLocked:function(Re){I=Re},setClear:function(Re){Je!==Re&&(i.clearStencil(Re),Je=Re)},reset:function(){I=!1,B=null,ae=null,ce=null,fe=null,ue=null,_e=null,K=null,Je=null}}}let a=new t,r=new n,o=new s,l={},c=new WeakMap,u={},g={},h={},m=new WeakMap,v=[],_=null,p=!1,d=null,w=null,E=null,S=null,A=null,M=null,f=null,T=new Qe(0,0,0),D=0,R=!1,U=null,Y=null,L=null,V=null,Z=null,ne=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,se=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(se=parseFloat(/^WebGL (\d)/.exec(X)[1]),q=se>=1):X.indexOf("OpenGL ES")!==-1&&(se=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),q=se>=2);let re=null,be={},te=i.getParameter(i.SCISSOR_BOX),De=i.getParameter(i.VIEWPORT),Q=new zt().fromArray(te),ye=new zt().fromArray(De);function Ae(I,B,ae,ce){let fe=new Uint8Array(4),ue=i.createTexture();i.bindTexture(I,ue),i.texParameteri(I,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(I,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let _e=0;_e<ae;_e++)I===i.TEXTURE_3D||I===i.TEXTURE_2D_ARRAY?i.texImage3D(B,0,i.RGBA,1,1,ce,0,i.RGBA,i.UNSIGNED_BYTE,fe):i.texImage2D(B+_e,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,fe);return ue}let Pe={};Pe[i.TEXTURE_2D]=Ae(i.TEXTURE_2D,i.TEXTURE_2D,1),Pe[i.TEXTURE_CUBE_MAP]=Ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Pe[i.TEXTURE_2D_ARRAY]=Ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Pe[i.TEXTURE_3D]=Ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),xe(i.DEPTH_TEST),r.setFunc(Ks),Mt(!1),oi(Vc),xe(i.CULL_FACE),yt(_s);function xe(I){u[I]!==!0&&(i.enable(I),u[I]=!0)}function qe(I){u[I]!==!1&&(i.disable(I),u[I]=!1)}function Rt(I,B){return I===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===B&&h[i.READ_FRAMEBUFFER]===B?!1:(i.bindFramebuffer(i.FRAMEBUFFER,B),h[i.DRAW_FRAMEBUFFER]=B,h[i.READ_FRAMEBUFFER]=B,!0):h[I]===B?!1:(i.bindFramebuffer(I,B),h[I]=B,!0)}function Me(I){return I===i.FRAMEBUFFER&&(I=i.DRAW_FRAMEBUFFER),h[I]||null}function Ye(I,B){let ae=v,ce=!1;if(I){ae=m.get(B),ae===void 0&&(ae=[],m.set(B,ae));let fe=I.textures;if(ae.length!==fe.length||ae[0]!==i.COLOR_ATTACHMENT0){for(let ue=0,_e=fe.length;ue<_e;ue++)ae[ue]=i.COLOR_ATTACHMENT0+ue;ae.length=fe.length,ce=!0}}else ae[0]!==i.BACK&&(ae[0]=i.BACK,ce=!0);ce&&i.drawBuffers(ae)}function ct(I){return _!==I?(i.useProgram(I),_=I,!0):!1}let Oe={[ws]:i.FUNC_ADD,[td]:i.FUNC_SUBTRACT,[id]:i.FUNC_REVERSE_SUBTRACT};Oe[nd]=i.MIN,Oe[sd]=i.MAX;let Ft={[ad]:i.ZERO,[qo]:i.ONE,[rd]:i.SRC_COLOR,[$c]:i.SRC_ALPHA,[dd]:i.SRC_ALPHA_SATURATE,[ud]:i.DST_COLOR,[ld]:i.DST_ALPHA,[od]:i.ONE_MINUS_SRC_COLOR,[ar]:i.ONE_MINUS_SRC_ALPHA,[hd]:i.ONE_MINUS_DST_COLOR,[cd]:i.ONE_MINUS_DST_ALPHA,[fd]:i.CONSTANT_COLOR,[pd]:i.ONE_MINUS_CONSTANT_COLOR,[md]:i.CONSTANT_ALPHA,[gd]:i.ONE_MINUS_CONSTANT_ALPHA};function yt(I,B,ae,ce,fe,ue,_e,K,Je,Re){if(I===_s){p===!0&&(qe(i.BLEND),p=!1);return}if(p===!1&&(xe(i.BLEND),p=!0),I!==Wo){if(I!==d||Re!==R){if((w!==ws||A!==ws)&&(i.blendEquation(i.FUNC_ADD),w=ws,A=ws),Re)switch(I){case sa:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFunc(i.ONE,i.ONE);break;case qc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Xc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:We("WebGLState: Invalid blending: ",I);break}else switch(I){case sa:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Wc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case qc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Xc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",I);break}E=null,S=null,M=null,f=null,T.set(0,0,0),D=0,d=I,R=Re}return}fe=fe||B,ue=ue||ae,_e=_e||ce,(B!==w||fe!==A)&&(i.blendEquationSeparate(Oe[B],Oe[fe]),w=B,A=fe),(ae!==E||ce!==S||ue!==M||_e!==f)&&(i.blendFuncSeparate(Ft[ae],Ft[ce],Ft[ue],Ft[_e]),E=ae,S=ce,M=ue,f=_e),(K.equals(T)===!1||Je!==D)&&(i.blendColor(K.r,K.g,K.b,Je),T.copy(K),D=Je),d=I,R=!1}function Ht(I,B){I.side===zi?qe(i.CULL_FACE):xe(i.CULL_FACE);let ae=I.side===Mi;B&&(ae=!ae),Mt(ae),I.blending===sa&&I.transparent===!1?yt(_s):yt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),r.setFunc(I.depthFunc),r.setTest(I.depthTest),r.setMask(I.depthWrite),a.setMask(I.colorWrite);let ce=I.stencilWrite;o.setTest(ce),ce&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Vt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?xe(i.SAMPLE_ALPHA_TO_COVERAGE):qe(i.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(I){U!==I&&(I?i.frontFace(i.CW):i.frontFace(i.CCW),U=I)}function oi(I){I!==Zh?(xe(i.CULL_FACE),I!==Y&&(I===Vc?i.cullFace(i.BACK):I===Qh?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):qe(i.CULL_FACE),Y=I}function Jt(I){I!==L&&(q&&i.lineWidth(I),L=I)}function Vt(I,B,ae){I?(xe(i.POLYGON_OFFSET_FILL),(V!==B||Z!==ae)&&(V=B,Z=ae,r.getReversed()&&(B=-B,ae=-ae),i.polygonOffset(B,ae))):qe(i.POLYGON_OFFSET_FILL)}function ft(I){I?xe(i.SCISSOR_TEST):qe(i.SCISSOR_TEST)}function Lt(I){I===void 0&&(I=i.TEXTURE0+ne-1),re!==I&&(i.activeTexture(I),re=I)}function N(I,B,ae){ae===void 0&&(re===null?ae=i.TEXTURE0+ne-1:ae=re);let ce=be[ae];ce===void 0&&(ce={type:void 0,texture:void 0},be[ae]=ce),(ce.type!==I||ce.texture!==B)&&(re!==ae&&(i.activeTexture(ae),re=ae),i.bindTexture(I,B||Pe[I]),ce.type=I,ce.texture=B)}function li(){let I=be[re];I!==void 0&&I.type!==void 0&&(i.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function vt(){try{i.compressedTexImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Et(){try{i.compressedTexImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function pe(){try{i.texSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function kt(){try{i.texSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function Ue(){try{i.compressedTexSubImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function Ne(){try{i.compressedTexSubImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function x(){try{i.texStorage2D(...arguments)}catch(I){We("WebGLState:",I)}}function y(){try{i.texStorage3D(...arguments)}catch(I){We("WebGLState:",I)}}function C(){try{i.texImage2D(...arguments)}catch(I){We("WebGLState:",I)}}function W(){try{i.texImage3D(...arguments)}catch(I){We("WebGLState:",I)}}function k(I){return g[I]!==void 0?g[I]:i.getParameter(I)}function ie(I,B){g[I]!==B&&(i.pixelStorei(I,B),g[I]=B)}function j(I){Q.equals(I)===!1&&(i.scissor(I.x,I.y,I.z,I.w),Q.copy(I))}function O(I){ye.equals(I)===!1&&(i.viewport(I.x,I.y,I.z,I.w),ye.copy(I))}function F(I,B){let ae=c.get(B);ae===void 0&&(ae=new WeakMap,c.set(B,ae));let ce=ae.get(I);ce===void 0&&(ce=i.getUniformBlockIndex(B,I.name),i.uniformBlockBinding(B,ce,ce),ae.set(I,ce))}function ee(I,B,ae){let fe=c.get(B).get(I);l[fe]!==ae&&(i.bindBufferBase(i.UNIFORM_BUFFER,fe,ae),l[fe]=ae)}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),r.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),u={},g={},re=null,be={},h={},l={},m=new WeakMap,v=[],_=null,p=!1,d=null,w=null,E=null,S=null,A=null,M=null,f=null,T=new Qe(0,0,0),D=0,R=!1,U=null,Y=null,L=null,V=null,Z=null,Q.set(0,0,i.canvas.width,i.canvas.height),ye.set(0,0,i.canvas.width,i.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:xe,disable:qe,bindFramebuffer:Rt,getBoundFramebuffer:Me,drawBuffers:Ye,useProgram:ct,setBlending:yt,setMaterial:Ht,setFlipSided:Mt,setCullFace:oi,setLineWidth:Jt,setPolygonOffset:Vt,setScissorTest:ft,activeTexture:Lt,bindTexture:N,unbindTexture:li,compressedTexImage2D:vt,compressedTexImage3D:Et,texImage2D:C,texImage3D:W,pixelStorei:ie,getParameter:k,updateUBOMapping:F,uniformBlockBinding:ee,texStorage2D:x,texStorage3D:y,texSubImage2D:pe,texSubImage3D:kt,compressedTexSubImage2D:Ue,compressedTexSubImage3D:Ne,scissor:j,viewport:O,reset:le}}function Dx(i,e,t,n,s,a,r){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new $e,u=new WeakMap,g=new Set,h,m=new WeakMap,v=new Set,_=new FinalizationRegistry(x=>v.delete(x)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(x,y){return p?new OffscreenCanvas(x,y):qa("canvas")}function w(x,y,C){let W=1,k=Ne(x);if((k.width>C||k.height>C)&&(W=C/Math.max(k.width,k.height)),W<1)if(typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&x instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&x instanceof ImageBitmap||typeof VideoFrame<"u"&&x instanceof VideoFrame){let ie=Math.floor(W*k.width),j=Math.floor(W*k.height);h===void 0&&(h=d(ie,j));let O=y?d(ie,j):h;return O.width=ie,O.height=j,O.getContext("2d").drawImage(x,0,0,ie,j),Xe("WebGLRenderer: Texture has been resized from ("+k.width+"x"+k.height+") to ("+ie+"x"+j+")."),O}else return"data"in x&&Xe("WebGLRenderer: Image in DataTexture is too big ("+k.width+"x"+k.height+")."),x;return x}function E(x){return x.type===Bi&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:x.generateMipmaps}function S(x){i.generateMipmap(x)}function A(x){return x.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:x.isWebGL3DRenderTarget?i.TEXTURE_3D:x.isWebGLArrayRenderTarget||x.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(x,y,C,W,k,ie=!1){if(x!==null){if(i[x]!==void 0)return i[x];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+x+"'")}let j;W&&(j=e.get("EXT_texture_norm16"),j||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let O=y;if(y===i.RED&&(C===i.FLOAT&&(O=i.R32F),C===i.HALF_FLOAT&&(O=i.R16F),C===i.UNSIGNED_BYTE&&(O=i.R8),C===i.UNSIGNED_SHORT&&j&&(O=j.R16_EXT),C===i.SHORT&&j&&(O=j.R16_SNORM_EXT)),y===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(O=i.R8UI),C===i.UNSIGNED_SHORT&&(O=i.R16UI),C===i.UNSIGNED_INT&&(O=i.R32UI),C===i.BYTE&&(O=i.R8I),C===i.SHORT&&(O=i.R16I),C===i.INT&&(O=i.R32I)),y===i.RG&&(C===i.FLOAT&&(O=i.RG32F),C===i.HALF_FLOAT&&(O=i.RG16F),C===i.UNSIGNED_BYTE&&(O=i.RG8),C===i.UNSIGNED_SHORT&&j&&(O=j.RG16_EXT),C===i.SHORT&&j&&(O=j.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(O=i.RG8UI),C===i.UNSIGNED_SHORT&&(O=i.RG16UI),C===i.UNSIGNED_INT&&(O=i.RG32UI),C===i.BYTE&&(O=i.RG8I),C===i.SHORT&&(O=i.RG16I),C===i.INT&&(O=i.RG32I)),y===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(O=i.RGB8UI),C===i.UNSIGNED_SHORT&&(O=i.RGB16UI),C===i.UNSIGNED_INT&&(O=i.RGB32UI),C===i.BYTE&&(O=i.RGB8I),C===i.SHORT&&(O=i.RGB16I),C===i.INT&&(O=i.RGB32I)),y===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(O=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(O=i.RGBA16UI),C===i.UNSIGNED_INT&&(O=i.RGBA32UI),C===i.BYTE&&(O=i.RGBA8I),C===i.SHORT&&(O=i.RGBA16I),C===i.INT&&(O=i.RGBA32I)),y===i.RGB&&(C===i.UNSIGNED_SHORT&&j&&(O=j.RGB16_EXT),C===i.SHORT&&j&&(O=j.RGB16_SNORM_EXT),C===i.UNSIGNED_INT_5_9_9_9_REV&&(O=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(O=i.R11F_G11F_B10F)),y===i.RGBA){let F=ie?Va:ot.getTransfer(k);C===i.FLOAT&&(O=i.RGBA32F),C===i.HALF_FLOAT&&(O=i.RGBA16F),C===i.UNSIGNED_BYTE&&(O=F===At?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT&&j&&(O=j.RGBA16_EXT),C===i.SHORT&&j&&(O=j.RGBA16_SNORM_EXT),C===i.UNSIGNED_SHORT_4_4_4_4&&(O=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(O=i.RGB5_A1)}return(O===i.R16F||O===i.R32F||O===i.RG16F||O===i.RG32F||O===i.RGBA16F||O===i.RGBA32F)&&e.get("EXT_color_buffer_float"),O}function f(x,y){let C;return x?y===null||y===Zi||y===Ss?C=i.DEPTH24_STENCIL8:y===Bi?C=i.DEPTH32F_STENCIL8:y===aa&&(C=i.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Zi||y===Ss?C=i.DEPTH_COMPONENT24:y===Bi?C=i.DEPTH_COMPONENT32F:y===aa&&(C=i.DEPTH_COMPONENT16),C}function T(x,y){return E(x)===!0||x.isFramebufferTexture&&x.minFilter!==$t&&x.minFilter!==wi?Math.log2(Math.max(y.width,y.height))+1:x.mipmaps.length>0?x.mipmaps.length:x.isCompressedTexture&&Array.isArray(x.image)?y.mipmaps.length:1}function D(x){let y=new WeakRef(x);n.get(x).__ref=y,v.add(y),_.register(x,y,y)}function R(x){let y=n.get(x).__ref;y!==void 0&&(v.delete(y),_.unregister(y))}function U(x){L(x.target)}function Y(x){V(x.target)}function L(x){x.removeEventListener("dispose",U),R(x),ne(x),x.isVideoTexture&&u.delete(x),x.isHTMLTexture&&g.delete(x)}function V(x){x.removeEventListener("dispose",Y),R(x),se(x)}function Z(){for(let x of v){let y=x.deref();y!==void 0&&(y.isRenderTarget===!0?V(y):L(y))}v.clear(),g.clear()}function ne(x){let y=n.get(x);if(y.__webglInit===void 0)return;let C=x.source,W=m.get(C);if(W){let k=W[y.__cacheKey];k.usedTimes--,k.usedTimes===0&&q(x),Object.keys(W).length===0&&m.delete(C)}n.remove(x)}function q(x){let y=n.get(x);i.deleteTexture(y.__webglTexture);let C=x.source,W=m.get(C);delete W[y.__cacheKey],r.memory.textures--}function se(x){let y=n.get(x);y.__depthDisposeCallback&&y.__depthDisposeCallback();let C=x.depthTexture;if(C&&C.renderTarget===x&&L(C),x.isWebGLCubeRenderTarget)for(let k=0;k<6;k++){if(Array.isArray(y.__webglFramebuffer[k]))for(let ie=0;ie<y.__webglFramebuffer[k].length;ie++)i.deleteFramebuffer(y.__webglFramebuffer[k][ie]);else i.deleteFramebuffer(y.__webglFramebuffer[k]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[k])}else{if(Array.isArray(y.__webglFramebuffer))for(let k=0;k<y.__webglFramebuffer.length;k++)i.deleteFramebuffer(y.__webglFramebuffer[k]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let k=0;k<y.__webglColorRenderbuffer.length;k++)y.__webglColorRenderbuffer[k]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[k]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let W=x.textures;for(let k=0,ie=W.length;k<ie;k++){let j=n.get(W[k]);j.__webglTexture&&(i.deleteTexture(j.__webglTexture),r.memory.textures--),n.remove(W[k])}n.remove(x)}let X=0;function re(){X=0}function be(){return X}function te(x){X=x}function De(){let x=X;return x>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(x+1)+" texture units while this GPU supports only "+s.maxTextures),X+=1,x}function Q(x){let y=[];return y.push(x.wrapS),y.push(x.wrapT),y.push(x.wrapR||0),y.push(x.magFilter),y.push(x.minFilter),y.push(x.anisotropy),y.push(x.internalFormat),y.push(x.format),y.push(x.type),y.push(x.generateMipmaps),y.push(x.mipmapsAutoUpdate),y.push(x.premultiplyAlpha),y.push(x.flipY),y.push(x.unpackAlignment),y.push(x.colorSpace),y.join()}function ye(x,y){let C=n.get(x);if(x.isVideoTexture&&kt(x),x.isRenderTargetTexture===!1&&x.isExternalTexture!==!0&&x.version>0&&C.__version!==x.version){let W=x.image;if(W===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(C,x,y);return}}else x.isExternalTexture&&(C.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+y)}function Ae(x,y){let C=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&C.__version!==x.version){yt(C,x,y);return}else x.isExternalTexture&&(C.__webglTexture=x.sourceTexture?x.sourceTexture:null);t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+y)}function Pe(x,y){let C=n.get(x);if(x.isRenderTargetTexture===!1&&x.version>0&&C.__version!==x.version){yt(C,x,y);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+y)}function xe(x,y){let C=n.get(x);if(x.version>0&&C.__version!==x.version){Ht(C,x,y);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+y)}let qe={[yo]:i.REPEAT,[on]:i.CLAMP_TO_EDGE,[vo]:i.MIRRORED_REPEAT},Rt={[$t]:i.NEAREST,[Xo]:i.NEAREST_MIPMAP_NEAREST,[nu]:i.NEAREST_MIPMAP_LINEAR,[wi]:i.LINEAR,[xd]:i.LINEAR_MIPMAP_NEAREST,[On]:i.LINEAR_MIPMAP_LINEAR},Me={[Sd]:i.NEVER,[pu]:i.ALWAYS,[Md]:i.LESS,[du]:i.LEQUAL,[Td]:i.EQUAL,[fu]:i.GEQUAL,[Ad]:i.GREATER,[Ed]:i.NOTEQUAL};function Ye(x,y){let C=y.magFilter,W=y.minFilter;if(y.type===Bi&&y.format!==cn&&y.format!==pn&&e.has("OES_texture_float_linear")===!1&&((C!==$t||W!==$t&&W!==Xo)&&ln("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),C=$t,W=W!==$t&&W!==wi&&y.mipmaps.length>0?Xo:$t),i.texParameteri(x,i.TEXTURE_WRAP_S,qe[y.wrapS]),i.texParameteri(x,i.TEXTURE_WRAP_T,qe[y.wrapT]),(x===i.TEXTURE_3D||x===i.TEXTURE_2D_ARRAY)&&i.texParameteri(x,i.TEXTURE_WRAP_R,qe[y.wrapR]),i.texParameteri(x,i.TEXTURE_MAG_FILTER,Rt[C]),i.texParameteri(x,i.TEXTURE_MIN_FILTER,Rt[W]),y.compareFunction&&(i.texParameteri(x,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(x,i.TEXTURE_COMPARE_FUNC,Me[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===$t||y.minFilter!==nu&&y.minFilter!==On||y.type===Bi&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let k=e.get("EXT_texture_filter_anisotropic");i.texParameterf(x,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ct(x,y){let C=!1;x.__webglInit===void 0&&(x.__webglInit=!0,y.addEventListener("dispose",U),D(y));let W=y.source,k=m.get(W);k===void 0&&(k={},m.set(W,k));let ie=Q(y);if(ie!==x.__cacheKey){k[ie]===void 0&&(k[ie]={texture:i.createTexture(),usedTimes:0},r.memory.textures++,C=!0),k[ie].usedTimes++;let j=k[x.__cacheKey];j!==void 0&&(k[x.__cacheKey].usedTimes--,j.usedTimes===0&&q(y)),x.__cacheKey=ie,x.__webglTexture=k[ie].texture}return C}function Oe(x,y,C){return Math.floor(Math.floor(x/C)/y)}function Ft(x,y,C,W){let ie=x.updateRanges;if(ie.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,C,W,y.data);else{ie.sort((le,I)=>le.start-I.start);let j=0;for(let le=1;le<ie.length;le++){let I=ie[j],B=ie[le],ae=I.start+I.count,ce=Oe(B.start,y.width,4),fe=Oe(I.start,y.width,4);B.start<=ae+1&&ce===fe&&Oe(B.start+B.count-1,y.width,4)===ce?I.count=Math.max(I.count,B.start+B.count-I.start):(++j,ie[j]=B)}ie.length=j+1;let O=t.getParameter(i.UNPACK_ROW_LENGTH),F=t.getParameter(i.UNPACK_SKIP_PIXELS),ee=t.getParameter(i.UNPACK_SKIP_ROWS);t.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let le=0,I=ie.length;le<I;le++){let B=ie[le],ae=Math.floor(B.start/4),ce=Math.ceil(B.count/4),fe=ae%y.width,ue=Math.floor(ae/y.width),_e=ce,K=1;t.pixelStorei(i.UNPACK_SKIP_PIXELS,fe),t.pixelStorei(i.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(i.TEXTURE_2D,0,fe,ue,_e,K,C,W,y.data)}x.clearUpdateRanges(),t.pixelStorei(i.UNPACK_ROW_LENGTH,O),t.pixelStorei(i.UNPACK_SKIP_PIXELS,F),t.pixelStorei(i.UNPACK_SKIP_ROWS,ee)}}function yt(x,y,C){let W=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(W=i.TEXTURE_3D);let k=ct(x,y),ie=y.source;t.bindTexture(W,x.__webglTexture,i.TEXTURE0+C);let j=n.get(ie);if(ie.version!==j.__version||k===!0){if(t.activeTexture(i.TEXTURE0+C),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let K=ot.getPrimaries(ot.workingColorSpace),Je=y.colorSpace===tn?null:ot.getPrimaries(y.colorSpace),Re=y.colorSpace===tn||K===Je?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let F=w(y.image,!1,s.maxTextureSize);F=Ue(y,F);let ee=a.convert(y.format,y.colorSpace),le=a.convert(y.type),I=M(y.internalFormat,ee,le,y.normalized,y.colorSpace,y.isVideoTexture);Ye(W,y);let B,ae=y.mipmaps,ce=y.isVideoTexture!==!0,fe=j.__version===void 0||k===!0,ue=ie.dataReady,_e=T(y,F);if(y.isDepthTexture)I=f(y.format===pn,y.type),fe&&(ce?t.texStorage2D(i.TEXTURE_2D,1,I,F.width,F.height):t.texImage2D(i.TEXTURE_2D,0,I,F.width,F.height,0,ee,le,null));else if(y.isDataTexture)if(ae.length>0){ce&&fe&&t.texStorage2D(i.TEXTURE_2D,_e,I,ae[0].width,ae[0].height);for(let K=0,Je=ae.length;K<Je;K++)B=ae[K],ce?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,B.width,B.height,ee,le,B.data):t.texImage2D(i.TEXTURE_2D,K,I,B.width,B.height,0,ee,le,B.data);y.generateMipmaps=!1}else ce?(fe&&t.texStorage2D(i.TEXTURE_2D,_e,I,F.width,F.height),ue&&Ft(y,F,ee,le)):t.texImage2D(i.TEXTURE_2D,0,I,F.width,F.height,0,ee,le,F.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){ce&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,I,ae[0].width,ae[0].height,F.depth);for(let K=0,Je=ae.length;K<Je;K++)if(B=ae[K],y.format!==en)if(ee!==null)if(ce){if(ue)if(y.layerUpdates.size>0){let Re=_u(B.width,B.height,y.format,y.type);for(let de of y.layerUpdates){let Ze=B.data.subarray(de*Re/B.data.BYTES_PER_ELEMENT,(de+1)*Re/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,de,B.width,B.height,1,ee,Ze)}}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,B.width,B.height,F.depth,ee,B.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,K,I,B.width,B.height,F.depth,0,B.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ce?ue&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,K,0,0,0,B.width,B.height,F.depth,ee,le,B.data):t.texImage3D(i.TEXTURE_2D_ARRAY,K,I,B.width,B.height,F.depth,0,ee,le,B.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{ce&&fe&&t.texStorage2D(i.TEXTURE_2D,_e,I,ae[0].width,ae[0].height);for(let K=0,Je=ae.length;K<Je;K++)B=ae[K],y.format!==en?ee!==null?ce?ue&&t.compressedTexSubImage2D(i.TEXTURE_2D,K,0,0,B.width,B.height,ee,B.data):t.compressedTexImage2D(i.TEXTURE_2D,K,I,B.width,B.height,0,B.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ce?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,B.width,B.height,ee,le,B.data):t.texImage2D(i.TEXTURE_2D,K,I,B.width,B.height,0,ee,le,B.data)}else if(y.isDataArrayTexture)if(ce){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,_e,I,F.width,F.height,F.depth),ue)if(y.layerUpdates.size>0){let K=_u(F.width,F.height,y.format,y.type);for(let Je of y.layerUpdates){let Re=F.data.subarray(Je*K/F.data.BYTES_PER_ELEMENT,(Je+1)*K/F.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Je,F.width,F.height,1,ee,le,Re)}y.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,F.width,F.height,F.depth,ee,le,F.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,I,F.width,F.height,F.depth,0,ee,le,F.data);else if(y.isData3DTexture)ce?(fe&&t.texStorage3D(i.TEXTURE_3D,_e,I,F.width,F.height,F.depth),ue&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,F.width,F.height,F.depth,ee,le,F.data)):t.texImage3D(i.TEXTURE_3D,0,I,F.width,F.height,F.depth,0,ee,le,F.data);else if(y.isFramebufferTexture){if(fe)if(ce)t.texStorage2D(i.TEXTURE_2D,_e,I,F.width,F.height);else{let K=F.width,Je=F.height;for(let Re=0;Re<_e;Re++)t.texImage2D(i.TEXTURE_2D,Re,I,K,Je,0,ee,le,null),K>>=1,Je>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let K=i.canvas;if(K.getAttribute("content")!=="drawable"&&K.setAttribute("content","drawable"),F.hasAttribute("drawable")||F.setAttribute("drawable",""),F.parentNode!==K){K.appendChild(F),g.add(y),K.onpaint=Ze=>{let Bt=Ze.changedElements;for(let Nt of g)Bt.includes(Nt.image)&&(Nt.needsUpdate=!0)},K.requestPaint();return}let Je;try{Je=K.getElementImageDefaultSize(F)}catch(Ze){if(Ze.name!=="InvalidStateError")throw Ze;K.requestPaint();return}let Re=Math.ceil(Je.width),de=Math.ceil(Je.height);if(Re===0||de===0)return;(fe||x.__width!==Re||x.__height!==de)&&(t.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Re,de,0,i.RGBA,i.UNSIGNED_BYTE,null),x.__width=Re,x.__height=de),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,F,{width:Re,height:de}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(ae.length>0){if(ce&&fe){let K=Ne(ae[0]);t.texStorage2D(i.TEXTURE_2D,_e,I,K.width,K.height)}for(let K=0,Je=ae.length;K<Je;K++)B=ae[K],ce?ue&&t.texSubImage2D(i.TEXTURE_2D,K,0,0,ee,le,B):t.texImage2D(i.TEXTURE_2D,K,I,ee,le,B);y.generateMipmaps=!1}else if(ce){if(fe){let K=Ne(F);t.texStorage2D(i.TEXTURE_2D,_e,I,K.width,K.height)}ue&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,ee,le,F)}else t.texImage2D(i.TEXTURE_2D,0,I,ee,le,F);E(y)&&y.mipmapsAutoUpdate===!0&&S(W),j.__version=ie.version,y.onUpdate&&y.onUpdate(y)}x.__version=y.version}function Ht(x,y,C){if(y.image.length!==6)return;let W=ct(x,y),k=y.source;t.bindTexture(i.TEXTURE_CUBE_MAP,x.__webglTexture,i.TEXTURE0+C);let ie=n.get(k);if(k.version!==ie.__version||W===!0){t.activeTexture(i.TEXTURE0+C);let j=ot.getPrimaries(ot.workingColorSpace),O=y.colorSpace===tn?null:ot.getPrimaries(y.colorSpace),F=y.colorSpace===tn||j===O?i.NONE:i.BROWSER_DEFAULT_WEBGL;t.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,F);let ee=y.isCompressedTexture||y.image[0].isCompressedTexture,le=y.image[0]&&y.image[0].isDataTexture,I=[];for(let de=0;de<6;de++)!ee&&!le?I[de]=w(y.image[de],!0,s.maxCubemapSize):I[de]=le?y.image[de].image:y.image[de],I[de]=Ue(y,I[de]);let B=I[0],ae=a.convert(y.format,y.colorSpace),ce=a.convert(y.type),fe=M(y.internalFormat,ae,ce,y.normalized,y.colorSpace),ue=y.isVideoTexture!==!0,_e=ie.__version===void 0||W===!0,K=k.dataReady,Je=T(y,B);Ye(i.TEXTURE_CUBE_MAP,y);let Re;if(y.isDepthTexture){if(fe=f(y.format===pn,y.type),_e)if(ue)t.texStorage2D(i.TEXTURE_CUBE_MAP,1,fe,B.width,B.height);else for(let de=0;de<6;de++)t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,B.width,B.height,0,ae,ce,null)}else if(ee){ue&&_e&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,fe,B.width,B.height);for(let de=0;de<6;de++){Re=I[de].mipmaps;for(let Ze=0;Ze<Re.length;Ze++){let Bt=Re[Ze];y.format!==en?ae!==null?ue?K&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,0,0,Bt.width,Bt.height,ae,Bt.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,fe,Bt.width,Bt.height,0,Bt.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,0,0,Bt.width,Bt.height,ae,ce,Bt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze,fe,Bt.width,Bt.height,0,ae,ce,Bt.data)}}}else{if(Re=y.mipmaps,ue&&_e){Re.length>0&&Je++;let de=Ne(I[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Je,fe,de.width,de.height)}for(let de=0;de<6;de++)if(le){ue?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,I[de].width,I[de].height,ae,ce,I[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,I[de].width,I[de].height,0,ae,ce,I[de].data);for(let Ze=0;Ze<Re.length;Ze++){let Nt=Re[Ze].image[de].image;ue?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,0,0,Nt.width,Nt.height,ae,ce,Nt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,fe,Nt.width,Nt.height,0,ae,ce,Nt.data)}}else{ue?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,ae,ce,I[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,fe,ae,ce,I[de]);for(let Ze=0;Ze<Re.length;Ze++){let Bt=Re[Ze];ue?K&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,0,0,ae,ce,Bt.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Ze+1,fe,ae,ce,Bt.image[de])}}}E(y)&&y.mipmapsAutoUpdate===!0&&S(i.TEXTURE_CUBE_MAP),ie.__version=k.version,y.onUpdate&&y.onUpdate(y)}x.__version=y.version}function Mt(x,y,C,W,k,ie){let j=a.convert(C.format,C.colorSpace),O=a.convert(C.type),F=M(C.internalFormat,j,O,C.normalized,C.colorSpace),ee=n.get(y),le=n.get(C);if(le.__renderTarget=y,!ee.__hasExternalTextures){let I=Math.max(1,y.width>>ie),B=Math.max(1,y.height>>ie);k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY?t.texImage3D(k,ie,F,I,B,y.depth,0,j,O,null):t.texImage2D(k,ie,F,I,B,0,j,O,null)}t.bindFramebuffer(i.FRAMEBUFFER,x),pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,k,le.__webglTexture,0,Et(y)):(k===i.TEXTURE_2D||k>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&k<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,k,le.__webglTexture,ie),t.bindFramebuffer(i.FRAMEBUFFER,null)}function oi(x,y,C){if(i.bindRenderbuffer(i.RENDERBUFFER,x),y.depthBuffer){let W=y.depthTexture,k=W&&W.isDepthTexture?W.type:null,ie=f(y.stencilBuffer,k),j=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(y),ie,y.width,y.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(y),ie,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ie,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,x)}else{let W=y.textures;for(let k=0;k<W.length;k++){let ie=W[k],j=a.convert(ie.format,ie.colorSpace),O=a.convert(ie.type),F=M(ie.internalFormat,j,O,ie.normalized,ie.colorSpace);pe(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Et(y),F,y.width,y.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Et(y),F,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,F,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Jt(x,y,C){let W=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(i.FRAMEBUFFER,x),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let k=n.get(y.depthTexture);k.__renderTarget=y;let ie=W?y.depthTexture.image[0]:y.depthTexture.image;(!k.__webglTexture||ie.width!==y.width||ie.height!==y.height)&&(ie.width=y.width,ie.height=y.height,y.depthTexture.needsUpdate=!0),W?xe(y.depthTexture,0):ye(y.depthTexture,0);let j=k.__webglTexture,O=Et(y),F=W?i.TEXTURE_CUBE_MAP_POSITIVE_X+C:i.TEXTURE_2D,ee=y.depthTexture.format===pn?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===cn)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,F,j,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,ee,F,j,0);else if(y.depthTexture.format===pn)pe(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ee,F,j,0,O):i.framebufferTexture2D(i.FRAMEBUFFER,ee,F,j,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(x){let y=n.get(x),C=x.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==x.depthTexture){let W=x.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),W){let k=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,W.removeEventListener("dispose",k)};W.addEventListener("dispose",k),y.__depthDisposeCallback=k}y.__boundDepthTexture=W}if(x.depthTexture&&!y.__autoAllocateDepthBuffer)if(C)for(let W=0;W<6;W++)Jt(y.__webglFramebuffer[W],x,W);else x.texture.mipmaps.length>0?Jt(y.__webglFramebuffer[0],x,0):Jt(y.__webglFramebuffer,x,0);else if(C){y.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[W]),y.__webglDepthbuffer[W]===void 0)y.__webglDepthbuffer[W]=i.createRenderbuffer(),oi(y.__webglDepthbuffer[W],x,!1);else{let k=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ie)}}else if(x.texture.mipmaps.length>0?t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),oi(y.__webglDepthbuffer,x,!1);else{let k=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ie=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ie),i.framebufferRenderbuffer(i.FRAMEBUFFER,k,i.RENDERBUFFER,ie)}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(x,y,C){let W=n.get(x);y!==void 0&&Mt(W.__webglFramebuffer,x,x.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Vt(x)}function Lt(x){let y=x.texture,C=n.get(x),W=n.get(y);x.addEventListener("dispose",Y),D(x);let k=x.textures,ie=x.isWebGLCubeRenderTarget===!0,j=k.length>1;if(j||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=y.version,r.memory.textures++),ie){C.__webglFramebuffer=[];for(let O=0;O<6;O++)if(y.mipmaps.length>0){C.__webglFramebuffer[O]=[];for(let F=0;F<y.mipmaps.length;F++)C.__webglFramebuffer[O][F]=i.createFramebuffer()}else C.__webglFramebuffer[O]=i.createFramebuffer()}else{if(y.mipmaps.length>0){C.__webglFramebuffer=[];for(let O=0;O<y.mipmaps.length;O++)C.__webglFramebuffer[O]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(j)for(let O=0,F=k.length;O<F;O++){let ee=n.get(k[O]);ee.__webglTexture===void 0&&(ee.__webglTexture=i.createTexture(),r.memory.textures++)}if(x.samples>0&&pe(x)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let O=0;O<k.length;O++){let F=k[O];C.__webglColorRenderbuffer[O]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[O]);let ee=a.convert(F.format,F.colorSpace),le=a.convert(F.type),I=M(F.internalFormat,ee,le,F.normalized,F.colorSpace,x.isXRRenderTarget===!0),B=Et(x);i.renderbufferStorageMultisample(i.RENDERBUFFER,B,I,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,C.__webglColorRenderbuffer[O])}i.bindRenderbuffer(i.RENDERBUFFER,null),x.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),oi(C.__webglDepthRenderbuffer,x,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ie){t.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),Ye(i.TEXTURE_CUBE_MAP,y);for(let O=0;O<6;O++)if(y.mipmaps.length>0)for(let F=0;F<y.mipmaps.length;F++)Mt(C.__webglFramebuffer[O][F],x,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,F);else Mt(C.__webglFramebuffer[O],x,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+O,0);E(y)?S(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}else if(j){for(let O=0,F=k.length;O<F;O++){let ee=k[O],le=n.get(ee),I=i.TEXTURE_2D;(x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(I=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(I,le.__webglTexture),Ye(I,ee),Mt(C.__webglFramebuffer,x,ee,i.COLOR_ATTACHMENT0+O,I,0),E(ee)&&S(I)}t.unbindTexture()}else{let O=i.TEXTURE_2D;if((x.isWebGL3DRenderTarget||x.isWebGLArrayRenderTarget)&&(O=x.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(O,W.__webglTexture),Ye(O,y),y.mipmaps.length>0)for(let F=0;F<y.mipmaps.length;F++)Mt(C.__webglFramebuffer[F],x,y,i.COLOR_ATTACHMENT0,O,F);else Mt(C.__webglFramebuffer,x,y,i.COLOR_ATTACHMENT0,O,0);E(y)?S(O):y.mipmaps.length>0&&i.texParameteri(O,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),t.unbindTexture()}x.depthBuffer&&Vt(x)}function N(x){let y=x.textures;for(let C=0,W=y.length;C<W;C++){let k=y[C];if(E(k)&&k.mipmapsAutoUpdate===!0){let ie=A(x),j=n.get(k).__webglTexture;t.bindTexture(ie,j),S(ie),t.unbindTexture()}}}let li=[];function vt(x){if(x.samples>0){if(pe(x)===!1){let y=x.textures,C=x.width,W=x.height,k=i.COLOR_BUFFER_BIT,ie=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=n.get(x),O=y.length>1;if(O)for(let ee=0;ee<y.length;ee++)t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,j.__webglMultisampledFramebuffer),x.texture.mipmaps.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglFramebuffer);for(let ee=0;ee<y.length;ee++){if(x.resolveDepthBuffer&&(x.depthBuffer&&(k|=i.DEPTH_BUFFER_BIT),x.stencilBuffer&&x.resolveStencilBuffer&&(k|=i.STENCIL_BUFFER_BIT)),O){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let le=n.get(y[ee]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,le,0)}i.blitFramebuffer(0,0,C,W,0,0,C,W,k,i.NEAREST),l===!0&&(li.length=0,li.push(i.COLOR_ATTACHMENT0+ee),x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&li.push(ie),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,li))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),O)for(let ee=0;ee<y.length;ee++){t.bindFramebuffer(i.FRAMEBUFFER,j.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.RENDERBUFFER,j.__webglColorRenderbuffer[ee]);let le=n.get(y[ee]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,j.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ee,i.TEXTURE_2D,le,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,j.__webglMultisampledFramebuffer)}else if(x.depthBuffer&&x.storeMultisampledDepthBuffer===!1&&l){let y=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Et(x){return Math.min(s.maxSamples,x.samples)}function pe(x){let y=n.get(x);return x.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function kt(x){let y=r.render.frame;u.get(x)!==y&&(u.set(x,y),x.update())}function Ue(x,y){let C=x.colorSpace,W=x.format,k=x.type;return x.isCompressedTexture===!0||x.isVideoTexture===!0||C!==ys&&C!==tn&&(ot.getTransfer(C)===At?(W!==en||k!==Pi)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",C)),y}function Ne(x){return typeof HTMLImageElement<"u"&&x instanceof HTMLImageElement?(c.width=x.naturalWidth||x.width,c.height=x.naturalHeight||x.height):typeof VideoFrame<"u"&&x instanceof VideoFrame?(c.width=x.displayWidth,c.height=x.displayHeight):(c.width=x.width,c.height=x.height),c}this.allocateTextureUnit=De,this.resetTextureUnits=re,this.getTextureUnits=be,this.setTextureUnits=te,this.setTexture2D=ye,this.setTexture2DArray=Ae,this.setTexture3D=Pe,this.setTextureCube=xe,this.rebindTextures=ft,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=N,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=pe,this.dispose=Z}function Ux(i,e){function t(n,s=tn){let a,r=ot.getTransfer(s);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Yo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===jo)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ru)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ou)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===su)return i.BYTE;if(n===au)return i.SHORT;if(n===aa)return i.UNSIGNED_SHORT;if(n===$o)return i.INT;if(n===Zi)return i.UNSIGNED_INT;if(n===Bi)return i.FLOAT;if(n===Qi)return i.HALF_FLOAT;if(n===lu)return i.ALPHA;if(n===cu)return i.RGB;if(n===en)return i.RGBA;if(n===cn)return i.DEPTH_COMPONENT;if(n===pn)return i.DEPTH_STENCIL;if(n===uu)return i.RED;if(n===Jo)return i.RED_INTEGER;if(n===ss)return i.RG;if(n===Ko)return i.RG_INTEGER;if(n===Zo)return i.RGBA_INTEGER;if(n===lr||n===cr||n===ur||n===hr)if(r===At)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===lr)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===hr)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===lr)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ur)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===hr)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Qo||n===el||n===tl||n===il)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===Qo)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===el)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===tl)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===il)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===nl||n===sl||n===al||n===rl||n===ol||n===dr||n===ll)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(n===nl||n===sl)return r===At?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===al)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===rl)return a.COMPRESSED_R11_EAC;if(n===ol)return a.COMPRESSED_SIGNED_R11_EAC;if(n===dr)return a.COMPRESSED_RG11_EAC;if(n===ll)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===cl||n===ul||n===hl||n===dl||n===fl||n===pl||n===ml||n===gl||n===yl||n===vl||n===xl||n===bl||n===_l||n===wl)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(n===cl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ul)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===hl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===dl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===pl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ml)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===gl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===yl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===vl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===bl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===_l)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===wl)return r===At?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Sl||n===Ml||n===Tl)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(n===Sl)return r===At?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ml)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Al||n===El||n===fr||n===Il)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(n===Al)return a.COMPRESSED_RED_RGTC1_EXT;if(n===El)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Il)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Ss?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var Fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ox=`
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

}`,Uu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new tr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Oi({vertexShader:Fx,fragmentShader:Ox,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ni(new dn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Fu=class extends un{constructor(e,t){super();let n=this,s=null,a=1,r=null,o="local-floor",l=1,c=null,u=null,g=null,h=null,m=null,v=null,_=typeof XRWebGLBinding<"u",p=new Uu,d={},w=t.getContextAttributes(),E=null,S=null,A=[],M=[],f=new $e,T=null,D=null,R=new vi;R.viewport=new zt;let U=new vi;U.viewport=new zt;let Y=[R,U],L=new Ho,V=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let ye=A[Q];return ye===void 0&&(ye=new ea,A[Q]=ye),ye.getTargetRaySpace()},this.getControllerGrip=function(Q){let ye=A[Q];return ye===void 0&&(ye=new ea,A[Q]=ye),ye.getGripSpace()},this.getHand=function(Q){let ye=A[Q];return ye===void 0&&(ye=new ea,A[Q]=ye),ye.getHandSpace()};function ne(Q){let ye=M.indexOf(Q.inputSource);if(ye===-1)return;let Ae=A[ye];Ae!==void 0&&(Ae.update(Q.inputSource,Q.frame,c||r),Ae.dispatchEvent({type:Q.type,data:Q.inputSource}))}function q(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",se);for(let Q=0;Q<A.length;Q++){let ye=M[Q];ye!==null&&(M[Q]=null,A[Q].disconnect(ye))}V=null,Z=null,p.reset();for(let Q in d)delete d[Q];if(e.setRenderTarget(E),m=null,h=null,g=null,s=null,S=null,De.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),D!==null){let Q=D.camera;Q.fov=D.fov,Q.zoom=D.zoom,Q.updateProjectionMatrix(),D=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){a=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){o=Q,n.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(E=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",q),s.addEventListener("inputsourceschange",se),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ae=null,Pe=null,xe=null;w.depth&&(xe=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ae=w.stencil?pn:cn,Pe=w.stencil?Ss:Zi);let qe={colorFormat:t.RGBA8,depthFormat:xe,scaleFactor:a};g=this.getBinding(),h=g.createProjectionLayer(qe),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),S=new bi(h.textureWidth,h.textureHeight,{format:en,type:Pi,depthTexture:new Un(h.textureWidth,h.textureHeight,Pe,void 0,void 0,void 0,void 0,void 0,void 0,Ae),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ae={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:a};m=new XRWebGLLayer(s,t,Ae),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new bi(m.framebufferWidth,m.framebufferHeight,{format:en,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await s.requestReferenceSpace(o),De.setContext(s),De.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function se(Q){for(let ye=0;ye<Q.removed.length;ye++){let Ae=Q.removed[ye],Pe=M.indexOf(Ae);Pe>=0&&(M[Pe]=null,A[Pe].disconnect(Ae))}for(let ye=0;ye<Q.added.length;ye++){let Ae=Q.added[ye],Pe=M.indexOf(Ae);if(Pe===-1){for(let qe=0;qe<A.length;qe++)if(qe>=M.length){M.push(Ae),Pe=qe;break}else if(M[qe]===null){M[qe]=Ae,Pe=qe;break}if(Pe===-1)break}let xe=A[Pe];xe&&xe.connect(Ae)}}function X(Q,ye){ye===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(ye.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let ye=Q.near,Ae=Q.far;p.texture!==null&&(p.depthNear>0&&(ye=p.depthNear),p.depthFar>0&&(Ae=p.depthFar)),L.near=U.near=R.near=ye,L.far=U.far=R.far=Ae,(V!==L.near||Z!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),V=L.near,Z=L.far),L.layers.mask=Q.layers.mask|6,R.layers.mask=L.layers.mask&-5,U.layers.mask=L.layers.mask&-3;let Pe=Q.parent,xe=L.cameras;X(L,Pe);for(let qe=0;qe<xe.length;qe++)X(xe[qe],Pe);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&Q.isPerspectiveCamera&&(D={camera:Q,fov:Q.fov,zoom:Q.zoom}),re(Q,L,Pe)};function re(Q,ye,Ae){Ae===null?Q.matrix.copy(ye.matrixWorld):(Q.matrix.copy(Ae.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(ye.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(ye.projectionMatrix),Q.projectionMatrixInverse.copy(ye.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=bo*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(Q){l=Q,h!==null&&(h.fixedFoveation=Q),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=Q)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(Q){return d[Q]};let be=null;function te(Q,ye){if(u=ye.getViewerPose(c||r),v=ye,u!==null){let Ae=u.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let Pe=!1;Ae.length!==L.cameras.length&&(L.cameras.length=0,Pe=!0);for(let Me=0;Me<Ae.length;Me++){let Ye=Ae[Me],ct=null;if(m!==null)ct=m.getViewport(Ye);else{let Ft=g.getViewSubImage(h,Ye);ct=Ft.viewport,Me===0&&(e.setRenderTargetTextures(S,Ft.colorTexture,Ft.depthStencilTexture),e.setRenderTarget(S))}let Oe=Y[Me];Oe===void 0&&(Oe=new vi,Oe.layers.enable(Me),Oe.viewport=new zt,Y[Me]=Oe),Oe.matrix.fromArray(Ye.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ye.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(ct.x,ct.y,ct.width,ct.height),Me===0&&(L.matrix.copy(Oe.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),Pe===!0&&L.cameras.push(Oe)}let xe=s.enabledFeatures;if(xe&&xe.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=n.getBinding();let Me=g.getDepthInformation(Ae[0]);Me&&Me.isValid&&Me.texture&&p.init(Me,s.renderState)}if(xe&&xe.includes("camera-access")&&_){e.state.unbindTexture(),g=n.getBinding();for(let Me=0;Me<Ae.length;Me++){let Ye=Ae[Me].camera;if(Ye){let ct=d[Ye];ct||(ct=new tr,d[Ye]=ct);let Oe=g.getCameraImage(Ye);ct.sourceTexture=Oe}}}}for(let Ae=0;Ae<A.length;Ae++){let Pe=M[Ae],xe=A[Ae];Pe!==null&&xe!==void 0&&xe.update(Pe,ye,c||r)}be&&be(Q,ye),ye.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ye}),v=null}let De=new af;De.setAnimationLoop(te),this.setAnimationLoop=function(Q){be=Q},this.dispose=function(){}}},zx=new qt,mf=new je;mf.set(-1,0,0,0,1,0,0,0,1);function Bx(i,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function n(p,d){d.color.getRGB(p.fogColor.value,vu(i)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,E,S){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?a(p,d):d.isMeshLambertMaterial?(a(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(a(p,d),g(p,d)):d.isMeshPhongMaterial?(a(p,d),u(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(a(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,S)):d.isMeshMatcapMaterial?(a(p,d),v(p,d)):d.isMeshDepthMaterial?a(p,d):d.isMeshDistanceMaterial?(a(p,d),_(p,d)):d.isMeshNormalMaterial?a(p,d):d.isLineBasicMaterial?(r(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,w,E):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function a(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mi&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mi&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=e.get(d),E=w.envMap,S=w.envMapRotation;E&&(p.envMap.value=E,p.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(S)).transpose(),E.isCubeTexture&&E.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(mf),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function r(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,E){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=E*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function g(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mi&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function v(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let w=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Gx(i,e,t,n){let s={},a={};function r(w,E){let S=E.program;n.uniformBlockBinding(w,S,s[w.id])}function o(w,E){let S=s[w.id];S===void 0&&(v(w),S=l(w),s[w.id]=S,w.addEventListener("dispose",p));let A=E.program;n.updateUBOMapping(w,A);let M=e.render.frame;a[w.id]!==M&&(c(w),a[w.id]=M)}function l(w){let E=i.createBuffer(),S=w.__size,A=w.usage;return i.bindBuffer(i.UNIFORM_BUFFER,E),i.bufferData(i.UNIFORM_BUFFER,S,A),i.bindBuffer(i.UNIFORM_BUFFER,null),E}function c(w){let E=s[w.id],S=w.uniforms,A=w.__cache;i.bindBuffer(i.UNIFORM_BUFFER,E);for(let M=0,f=S.length;M<f;M++){let T=S[M];if(Array.isArray(T))for(let D=0,R=T.length;D<R;D++)u(T[D],M,D,A);else u(T,M,0,A)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function u(w,E,S,A){if(h(w,E,S,A)===!0){let M=w.__offset,f=w.value;if(Array.isArray(f)){let T=0;for(let D=0;D<f.length;D++){let R=f[D],U=_(R,!0);g(R,w.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,w.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,M,w.__data)}}function g(w,E,S){typeof w=="number"||typeof w=="boolean"?E[S]=w:w.isMatrix3?(E[S]=w.elements[0],E[S+1]=w.elements[1],E[S+2]=w.elements[2],E[S+3]=0,E[S+4]=w.elements[3],E[S+5]=w.elements[4],E[S+6]=w.elements[5],E[S+7]=0,E[S+8]=w.elements[6],E[S+9]=w.elements[7],E[S+10]=w.elements[8],E[S+11]=0):ArrayBuffer.isView(w)?E.set(w.subarray(0,E.length-S),S):w.toArray(E,S)}function h(w,E,S,A){let M=w.value,f=E+"_"+S;if(Array.isArray(M)){A[f]===void 0&&(A[f]=[]);let T=A[f],D=!1;for(let R=0;R<M.length;R++)m(M[R],T,R)===!0&&(D=!0);return D}return m(M,A,f)}function m(w,E,S){if(E[S]===void 0)return typeof w=="number"||typeof w=="boolean"?E[S]=w:ArrayBuffer.isView(w)?E[S]=w.slice():E[S]=w.clone(),!0;{let A=E[S];if(typeof w=="number"||typeof w=="boolean"){if(A!==w)return E[S]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(A.equals(w)===!1)return A.copy(w),!0}}return!1}function v(w){let E=w.uniforms,S=0,A=16;for(let f=0,T=E.length;f<T;f++){let D=Array.isArray(E[f])?E[f]:[E[f]];for(let R=0,U=D.length;R<U;R++){let Y=D[R],L=Array.isArray(Y.value)?Y.value:[Y.value],V=Array.isArray(E[f])||Array.isArray(Y.value),Z=S;for(let q=0,se=L.length;q<se;q++){let X=L[q],re=_(X,V),be=S%A,te=be%re.boundary,De=be+te;S+=te,De!==0&&A-De<re.storage&&(S+=A-De),q===0&&(Z=S),S+=re.storage}let ne=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ne((S-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let M=S%A;return M>0&&(S+=A-M),w.__size=S,w.__cache={},this}function _(w,E){let S={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(S.boundary=4,S.storage=4):w.isVector2?(S.boundary=8,S.storage=8):w.isVector3||w.isColor?(S.boundary=16,S.storage=12):w.isVector4?(S.boundary=16,S.storage=16):w.isMatrix3?(S.boundary=16,S.storage=48):w.isMatrix4?(S.boundary=16,S.storage=64):w.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(S.boundary=16,S.storage=w.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",w),E===!0&&(S.boundary=16,S.storage=Math.ceil(S.storage/16)*16),S}function p(w){let E=w.target;E.removeEventListener("dispose",p),i.deleteBuffer(s[E.id]),delete s[E.id],delete a[E.id]}function d(){for(let w in s)i.deleteBuffer(s[w]);s={},a={}}return{bind:r,update:o,dispose:d}}var Hx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),mn=null;function Vx(){return mn===null&&(mn=new To(Hx,16,16,ss,Qi),mn.name="DFG_LUT",mn.minFilter=wi,mn.magFilter=wi,mn.wrapS=on,mn.wrapT=on,mn.generateMipmaps=!1,mn.needsUpdate=!0),mn}var Dl=class{constructor(e={}){let{canvas:t=Cd(),context:n=null,depth:s=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:m=Pi}=e;this.isWebGLRenderer=!0;let v;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=n.getContextAttributes().alpha}else v=r;let _=m,p=new Set([Zo,Ko,Jo]),d=new Set([Pi,Zi,aa,Ss,Yo,jo]),w=new Uint32Array(4),E=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,M=null,f=[],T=[],D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,U=!1,Y=null,L=null,V=null,Z=null;this._outputColorSpace=Ri;let ne=0,q=0,se=null,X=-1,re=null,be=new zt,te=new zt,De=null,Q=new Qe(0),ye=0,Ae=t.width,Pe=t.height,xe=1,qe=null,Rt=null,Me=new zt(0,0,Ae,Pe),Ye=new zt(0,0,Ae,Pe),ct=!1,Oe=new bs,Ft=new Ao,yt=!1,Ht=!1,Mt=new qt,oi=new J,Jt=new zt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ft=!1;function Lt(){return se===null?xe:1}let N=n;function li(b,P){return t.getContext(b,P)}let vt,Et,pe,kt,Ue,Ne,x,y,C,W,k,ie,j,O,F,ee,le,I,B,ae,ce,fe,ue;try{let b={alpha:!0,depth:s,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",de,!1),N===null){let P="webgl2";if(N=li(P,b),N===null)throw li(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}_e()}catch(b){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),We("WebGLRenderer: "+b.message),b}function _e(){vt=new e0(N),vt.init(),ce=new Ux(N,vt),Et=new Vv(N,vt,e,ce),pe=new Nx(N,vt),Et.reversedDepthBuffer&&h&&pe.buffers.depth.setReversed(!0),L=N.createFramebuffer(),V=N.createFramebuffer(),Z=N.createFramebuffer(),kt=new n0(N),Ue=new bx,Ne=new Dx(N,vt,pe,Ue,Et,ce,kt),x=new Qv(R),y=new ig(N),fe=new Gv(N,y),C=new t0(N,y,kt,fe),W=new a0(N,C,y,fe,kt),I=new s0(N,Et,Ne),F=new Wv(Ue),k=new xx(R,x,vt,Et,fe,F),ie=new Bx(R,Ue),j=new wx,O=new Ix(vt),le=new Bv(R,x,pe,W,v,l),ee=new Lx(R,W,Et),ue=new Gx(N,kt,Et,pe),B=new Hv(N,vt,kt),ae=new i0(N,vt,kt),kt.programs=k.programs,R.capabilities=Et,R.extensions=vt,R.properties=Ue,R.renderLists=j,R.shadowMap=ee,R.state=pe,R.info=kt}_!==Pi&&(D=new o0(_,t.width,t.height,o,s,a));let K=new Fu(R,N);this.xr=K,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){let b=vt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){let b=vt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return xe},this.setPixelRatio=function(b){b===void 0||b===xe||(xe=b,this.setSize(Ae,Pe,!1))},this.getSize=function(b){return b.set(Ae,Pe)},this.setSize=function(b,P,$=!0){if(K.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ae=b,Pe=P,t.width=Math.floor(b*xe),t.height=Math.floor(P*xe),$===!0&&(t.style.width=b+"px",t.style.height=P+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.getDrawingBufferSize=function(b){return b.set(Ae*xe,Pe*xe).floor()},this.setDrawingBufferSize=function(b,P,$){Ae=b,Pe=P,xe=$,t.width=Math.floor(b*$),t.height=Math.floor(P*$),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,b,P)},this.setEffects=function(b){if(_===Pi){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let P=0;P<b.length;P++)if(b[P].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(be)},this.getViewport=function(b){return b.copy(Me)},this.setViewport=function(b,P,$,z){b.isVector4?Me.set(b.x,b.y,b.z,b.w):Me.set(b,P,$,z),pe.viewport(be.copy(Me).multiplyScalar(Lt()).round())},this.getScissor=function(b){return b.copy(Ye)},this.setScissor=function(b,P,$,z){b.isVector4?Ye.set(b.x,b.y,b.z,b.w):Ye.set(b,P,$,z),pe.scissor(te.copy(Ye).multiplyScalar(Lt()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(b){pe.setScissorTest(ct=b)},this.setOpaqueSort=function(b){qe=b},this.setTransparentSort=function(b){Rt=b},this.getClearColor=function(b){return b.copy(le.getClearColor())},this.setClearColor=function(){le.setClearColor(...arguments)},this.getClearAlpha=function(){return le.getClearAlpha()},this.setClearAlpha=function(){le.setClearAlpha(...arguments)},this.clear=function(b=!0,P=!0,$=!0){let z=0;if(b){let H=!1;if(se!==null){let ge=se.texture.format;H=p.has(ge)}if(H){let ge=se.texture.type,Ie=d.has(ge),he=le.getClearColor(),me=le.getClearAlpha(),Le=he.r,Be=he.g,at=he.b;Ie?(w[0]=Le,w[1]=Be,w[2]=at,w[3]=me,N.clearBufferuiv(N.COLOR,0,w)):(E[0]=Le,E[1]=Be,E[2]=at,E[3]=me,N.clearBufferiv(N.COLOR,0,E))}else z|=N.COLOR_BUFFER_BIT}P&&(z|=N.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(z|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&N.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),Y=b},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",de,!1),D!==null&&D.dispose(),le.dispose(),j.dispose(),O.dispose(),Ne.dispose(),Ue.dispose(),x.dispose(),W.dispose(),C.dispose(),fe.dispose(),ue.dispose(),k.dispose(),K.dispose(),K.removeEventListener("sessionstart",Ia),K.removeEventListener("sessionend",Ca),ci.stop()};function Je(b){b.preventDefault(),gu("WebGLRenderer: Context Lost."),U=!0}function Re(){gu("WebGLRenderer: Context Restored."),U=!1;let b=kt.autoReset,P=ee.enabled,$=ee.autoUpdate,z=ee.needsUpdate,H=ee.type;_e(),kt.autoReset=b,ee.enabled=P,ee.autoUpdate=$,ee.needsUpdate=z,ee.type=H}function de(b){We("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ze(b){let P=b.target;P.removeEventListener("dispose",Ze),Bt(P)}function Bt(b){Nt(b),Ue.remove(b)}function Nt(b){let P=Ue.get(b).programs;P!==void 0&&(P.forEach(function($){k.releaseProgram($)}),(b.isShaderMaterial||b.isNodeMaterial)&&k.releaseShaderCache(b))}this.renderBufferDirect=function(b,P,$,z,H,ge){P===null&&(P=Vt);let Ie=H.isMesh&&H.matrixWorld.determinantAffine()<0,he=Vn(b,P,$,z,H);pe.setMaterial(z,Ie);let me=$.index,Le=1;if(z.wireframe===!0){if(me=C.getWireframeAttribute($),me===void 0)return;Le=2}let Be=$.drawRange,at=$.attributes.position,ke=Be.start*Le,et=(Be.start+Be.count)*Le;ge!==null&&(ke=Math.max(ke,ge.start*Le),et=Math.min(et,(ge.start+ge.count)*Le)),me!==null?(ke=Math.max(ke,0),et=Math.min(et,me.count)):at!=null&&(ke=Math.max(ke,0),et=Math.min(et,at.count));let pt=et-ke;if(pt<0||pt===1/0)return;fe.setup(H,z,he,$,me);let ut,Tt=B;if(me!==null&&(ut=y.get(me),Tt=ae,Tt.setIndex(ut)),H.isMesh)z.wireframe===!0?(pe.setLineWidth(z.wireframeLinewidth*Lt()),Tt.setMode(N.LINES)):Tt.setMode(N.TRIANGLES);else if(H.isLine){let Zt=z.linewidth;Zt===void 0&&(Zt=1),pe.setLineWidth(Zt*Lt()),H.isLineSegments?Tt.setMode(N.LINES):H.isLineLoop?Tt.setMode(N.LINE_LOOP):Tt.setMode(N.LINE_STRIP)}else H.isPoints?Tt.setMode(N.POINTS):H.isSprite&&Tt.setMode(N.TRIANGLES);if(H.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))Tt.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Zt=H._multiDrawStarts,Ce=H._multiDrawCounts,ui=H._multiDrawCount,xt=me?y.get(me).bytesPerElement:1,G=Ue.get(z).currentProgram.getUniforms();for(let oe=0;oe<ui;oe++)G.setValue(N,"_gl_DrawID",oe),Tt.render(Zt[oe]/xt,Ce[oe])}else if(H.isInstancedMesh)Tt.renderInstances(ke,pt,H.count);else if($.isInstancedBufferGeometry){let Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Ce=Math.min($.instanceCount,Zt);Tt.renderInstances(ke,pt,Ce)}else Tt.render(ke,pt)};function Vi(b,P,$,z){Y!==null&&b.isNodeMaterial&&Y.setObject(z,b),yt===!0&&F.setState(b,$,!1),b.transparent===!0&&b.side===zi&&b.forceSinglePass===!1?(b.side=Mi,b.needsUpdate=!0,Ai(b,P,z),b.side=is,b.needsUpdate=!0,Ai(b,P,z),b.side=zi):Ai(b,P,z)}this.compile=function(b,P,$=null){$===null&&($=b),Y!==null&&Y.renderStart(b,P,$),M=O.get($),M.init(P),T.push(M),$.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),b!==$&&b.traverseVisible(function(H){H.isLight&&H.layers.test(P.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),Y!==null&&Y.updateLights(M.state.lightsArray),Ht=this.localClippingEnabled,yt=F.init(this.clippingPlanes,Ht),yt===!0&&F.setGlobalState(this.clippingPlanes,P),Y!==null&&ee.render(M.state.shadowsArray,$,P);let z=new Set;return b.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let ge=H.material;if(ge)if(Array.isArray(ge))for(let Ie=0;Ie<ge.length;Ie++){let he=ge[Ie];Vi(he,$,P,H),z.add(he)}else Vi(ge,$,P,H),z.add(ge)}),M=T.pop(),Y!==null&&Y.renderEnd(),z},this.compileAsync=function(b,P,$=null){let z=this.compile(b,P,$);return new Promise(H=>{function ge(){if(z.forEach(function(Ie){let me=Ue.get(Ie).currentProgram;(me===void 0||me.isReady())&&z.delete(Ie)}),z.size===0){H(b);return}setTimeout(ge,10)}vt.get("KHR_parallel_shader_compile")!==null?ge():setTimeout(ge,10)})};let Cs=null;function Ea(b){Cs&&Cs(b)}function Ia(){ci.stop()}function Ca(){ci.start()}let ci=new af;ci.setAnimationLoop(Ea),typeof self<"u"&&ci.setContext(self),this.setAnimationLoop=function(b){Cs=b,K.setAnimationLoop(b),b===null?ci.stop():ci.start()},K.addEventListener("sessionstart",Ia),K.addEventListener("sessionend",Ca),this.render=function(b,P){if(P!==void 0&&P.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(b,P);let $=K.enabled===!0&&K.isPresenting===!0,z=D!==null&&(se===null||$)&&D.begin(R,se);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),K.enabled===!0&&K.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(K.cameraAutoUpdate===!0&&K.updateCamera(P),P=K.getCamera()),b.isScene===!0&&b.onBeforeRender(R,b,P,se),M=O.get(b,T.length),M.init(P),M.state.textureUnits=Ne.getTextureUnits(),T.push(M),Mt.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?Ft.setFromArrayCamera(P):Oe.setFromProjectionMatrix(Mt,Ui,P.reversedDepth),Ht=this.localClippingEnabled,yt=F.init(this.clippingPlanes,Ht),A=j.get(b,f.length),A.init(),f.push(A),this.info.render.frame++,K.enabled===!0&&K.isPresenting===!0){let Ie=R.xr.getDepthSensingMesh();Ie!==null&&Rs(Ie,P,-1/0,R.sortObjects)}Rs(b,P,0,R.sortObjects),A.finish(),Y!==null&&Y.updateLights(M.state.lightsArray),R.sortObjects===!0&&A.sort(qe,Rt),ft=K.enabled===!1||K.isPresenting===!1||K.hasDepthSensing()===!1,ft&&le.addToRenderList(A,b),this.info.autoReset===!0&&this.info.reset(),yt===!0&&F.beginShadows();let H=M.state.shadowsArray;if(ee.render(H,b,P),yt===!0&&F.endShadows(),(z&&D.hasRenderPass())===!1){let Ie=A.opaque,he=A.transmissive;if(M.setupLights(),P.isArrayCamera){let me=P.cameras;if(he.length>0)for(let Le=0,Be=me.length;Le<Be;Le++){let at=me[Le];tt(Ie,he,b,at)}ft&&le.render(b);for(let Le=0,Be=me.length;Le<Be;Le++){let at=me[Le];Mn(A,b,at,at.viewport)}}else he.length>0&&tt(Ie,he,b,P),ft&&le.render(b),Mn(A,b,P)}se!==null&&q===0&&(Ne.updateMultisampleRenderTarget(se),Ne.updateRenderTargetMipmap(se)),z&&D.end(R),b.isScene===!0&&b.onAfterRender(R,b,P),fe.resetDefaultState(),X=-1,re=null,T.pop(),T.length>0?(M=T[T.length-1],Ne.setTextureUnits(M.state.textureUnits),yt===!0&&F.setGlobalState(R.clippingPlanes,M.state.camera)):M=null,f.pop(),f.length>0?A=f[f.length-1]:A=null,Y!==null&&Y.renderEnd()};function Rs(b,P,$,z){if(b.visible===!1)return;if(b.layers.test(P.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(P);else if(b.isLight)M.pushLight(b),b.castShadow&&M.pushShadow(b);else if(b.isSprite){let Ie=P.isArrayCamera?Ft:Oe;if(!b.frustumCulled||b.intersectsFrustum(Ie)){z&&Jt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);let he=W.update(b),me=b.material;me.visible&&A.push(b,he,me,$,Jt.z,null,P)}}else if(b.isMesh||b.isLine||b.isPoints){let Ie=P.isArrayCamera?Ft:Oe;if(!b.frustumCulled||b.intersectsFrustum(Ie)){let he=W.update(b),me=b.material;if(z&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Jt.copy(b.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),Jt.copy(he.boundingSphere.center)),Jt.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(me)){let Le=he.groups;for(let Be=0,at=Le.length;Be<at;Be++){let ke=Le[Be],et=me[ke.materialIndex];et&&et.visible&&A.push(b,he,et,$,Jt.z,ke,P)}}else me.visible&&A.push(b,he,me,$,Jt.z,null,P)}}}let ge=b.children;for(let Ie=0,he=ge.length;Ie<he;Ie++)Rs(ge[Ie],P,$,z)}function Mn(b,P,$,z){let{opaque:H,transmissive:ge,transparent:Ie}=b;M.setupLightsView($),yt===!0&&F.setGlobalState(R.clippingPlanes,$),z&&pe.viewport(be.copy(z)),H.length>0&&ks(H,P,$),ge.length>0&&ks(ge,P,$),Ie.length>0&&ks(Ie,P,$),pe.buffers.depth.setTest(!0),pe.buffers.depth.setMask(!0),pe.buffers.color.setMask(!0),pe.setPolygonOffset(!1)}function tt(b,P,$,z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let ke=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new bi(1,1,{generateMipmaps:!0,type:ke?Qi:Pi,minFilter:On,samples:Math.max(4,Et.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ot.workingColorSpace})}let ge=M.state.transmissionRenderTarget[z.id],Ie=z.viewport||be;ge.setSize(Ie.z*R.transmissionResolutionScale,Ie.w*R.transmissionResolutionScale);let he=R.getRenderTarget(),me=R.getActiveCubeFace(),Le=R.getActiveMipmapLevel();R.setRenderTarget(ge),R.getClearColor(Q),ye=R.getClearAlpha(),ye<1&&R.setClearColor(16777215,.5),R.clear(),ft&&le.render($);let Be=R.toneMapping;R.toneMapping=fn;let at=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),yt===!0&&F.setGlobalState(R.clippingPlanes,z),ks(b,$,z),Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge),vt.has("WEBGL_multisampled_render_to_texture")===!1){let ke=!1;for(let et=0,pt=P.length;et<pt;et++){let ut=P[et],{object:Tt,geometry:Zt,material:Ce,group:ui}=ut;if(Ce.side===zi&&Tt.layers.test(z.layers)){let xt=Ce.side;Ce.side=Mi,Ce.needsUpdate=!0,di(Tt,$,z,Zt,Ce,ui),Ce.side=xt,Ce.needsUpdate=!0,ke=!0}}ke===!0&&(Ne.updateMultisampleRenderTarget(ge),Ne.updateRenderTargetMipmap(ge))}R.setRenderTarget(he,me,Le),R.setClearColor(Q,ye),at!==void 0&&(z.viewport=at),R.toneMapping=Be}function ks(b,P,$){let z=P.isScene===!0?P.overrideMaterial:null;for(let H=0,ge=b.length;H<ge;H++){let Ie=b[H],{object:he,geometry:me,group:Le}=Ie,Be=Ie.material;Be.allowOverride===!0&&z!==null&&(Be=z),he.layers.test($.layers)&&di(he,P,$,me,Be,Le)}}function di(b,P,$,z,H,ge){Y!==null&&H.isNodeMaterial&&Y.setObject(b,H),b.onBeforeRender(R,P,$,z,H,ge),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),H.onBeforeRender(R,P,$,z,b,ge),H.transparent===!0&&H.side===zi&&H.forceSinglePass===!1?(H.side=Mi,H.needsUpdate=!0,R.renderBufferDirect($,P,z,H,b,ge),H.side=is,H.needsUpdate=!0,R.renderBufferDirect($,P,z,H,b,ge),H.side=zi):R.renderBufferDirect($,P,z,H,b,ge),b.onAfterRender(R,P,$,z,H,ge)}function Gn(b){let P=0;for(let $ of b)$.texture!==null&&P++;return P}function Ai(b,P,$){P.isScene!==!0&&(P=Vt);let z=Ue.get(b),H=M.state.lights,ge=M.state.shadowsArray,Ie=H.state.version,he=k.getParameters(b,H.state,ge,P,$,M.state.lightProbeGridArray),me=k.getProgramCacheKey(he),Le=z.programs;z.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?P.environment:null,z.fog=P.fog;let Be=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;z.envMap=x.get(b.envMap||z.environment,Be),z.envMapRotation=z.environment!==null&&b.envMap===null?P.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",Ze),Le=new Map,z.programs=Le,z.programVariants=new Map);let at=Le.get(me);if(at!==void 0){if(z.currentProgram===at&&z.lightsStateVersion===Ie)return Ps(b,he),at}else he.uniforms=k.getUniforms(b),Y!==null&&b.isNodeMaterial&&Y.build(b,$,he),b.onBeforeCompile(he,R),at=k.acquireProgram(he,me),Le.set(me,at),z.uniforms=he.uniforms;let ke=z.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(ke.clippingPlanes=F.uniform),Ps(b,he),z.needsLights=Ra(b),z.lightsStateVersion=Ie,z.needsLights&&(ke.ambientLightColor.value=H.state.ambient,ke.sunLights.value=H.state.sun,ke.sunLightShadows.value=H.state.sunShadow,ke.directionalLights.value=H.state.directional,ke.directionalLightShadows.value=H.state.directionalShadow,ke.spotLights.value=H.state.spot,ke.spotLightShadows.value=H.state.spotShadow,ke.rectAreaLights.value=H.state.rectArea,ke.ltc_1.value=H.state.rectAreaLTC1,ke.ltc_2.value=H.state.rectAreaLTC2,ke.pointLights.value=H.state.point,ke.pointLightShadows.value=H.state.pointShadow,ke.hemisphereLights.value=H.state.hemi,ke.sunShadowMatrix.value=H.state.sunShadowMatrix,ke.sunShadowCascade.value=H.state.sunShadowCascade,ke.directionalShadowMatrix.value=H.state.directionalShadowMatrix,ke.spotLightMatrix.value=H.state.spotLightMatrix,ke.spotLightMap.value=H.state.spotLightMap,ke.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Gn(M.state.lightProbeGridArray),z.currentProgram=at,z.uniformsList=null,at}function Tn(b,P,$,z,H){let ge=Ue.get(b),Ie=ge.currentProgram.id+","+z+","+H,he=ge.programVariants.get(Ie);return he===void 0?(he=Ai(b,P,$),ge.programVariants.set(Ie,he)):(ge.currentProgram=he,ge.uniformsList=null,ge.outputColorSpace=z,ge.toneMapping=H),he}function Hn(b){if(b.uniformsList===null){let P=b.currentProgram.getUniforms();b.uniformsList=ra.seqWithValue(P.seq,b.uniforms)}return b.uniformsList}function Ps(b,P){let $=Ue.get(b);$.outputColorSpace=P.outputColorSpace,$.batching=P.batching,$.batchingColor=P.batchingColor,$.instancing=P.instancing,$.instancingColor=P.instancingColor,$.instancingMorph=P.instancingMorph,$.skinning=P.skinning,$.morphTargets=P.morphTargets,$.morphNormals=P.morphNormals,$.morphColors=P.morphColors,$.morphTargetsCount=P.morphTargetsCount,$.numClippingPlanes=P.numClippingPlanes,$.numIntersection=P.numClipIntersection,$.vertexAlphas=P.vertexAlphas,$.vertexTangents=P.vertexTangents,$.toneMapping=P.toneMapping}function Vn(b,P,$,z,H){P.isScene!==!0&&(P=Vt),Ne.resetTextureUnits();let ge=P.fog,Ie=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?P.environment:null,he=se===null?R.outputColorSpace:se.isXRRenderTarget===!0?se.texture.colorSpace:ot.workingColorSpace,me=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Le=x.get(z.envMap||Ie,me),Be=z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,at=!!$.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),ke=!!$.morphAttributes.position,et=!!$.morphAttributes.normal,pt=!!$.morphAttributes.color,ut=fn;z.toneMapped&&(se===null||se.isXRRenderTarget===!0)&&(ut=R.toneMapping);let Tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Zt=Tt!==void 0?Tt.length:0,Ce=Ue.get(z),ui=M.state.lights;if(yt===!0&&(Ht===!0||b!==re)){let rt=b===re&&z.id===X;F.setState(z,b,rt)}let xt=!1,G=!1;z.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==ui.state.version||H.isBatchedMesh&&Ce.batching===!1||!H.isBatchedMesh&&Ce.batching===!0||H.isBatchedMesh&&Ce.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ce.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ce.instancing===!1||!H.isInstancedMesh&&Ce.instancing===!0||H.isSkinnedMesh&&Ce.skinning===!1||!H.isSkinnedMesh&&Ce.skinning===!0||H.isInstancedMesh&&Ce.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ce.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ce.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ce.instancingMorph===!1&&H.morphTexture!==null||Ce.envMap!==Le||z.fog===!0&&Ce.fog!==ge||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==F.numPlanes||Ce.numIntersection!==F.numIntersection)||Ce.vertexAlphas!==Be||Ce.vertexTangents!==at||Ce.morphTargets!==ke||Ce.morphNormals!==et||Ce.morphColors!==pt||Ce.morphTargetsCount!==Zt||Ce.numLightProbeGrids!==Gn(M.state.lightProbeGridArray)?xt=!0:(Ce.outputColorSpace!==he||Ce.toneMapping!==ut)&&(G=!0):(xt=!0,Ce.__version=z.version);let oe=Ce.currentProgram;(xt===!0||G===!0)&&(oe=G===!0?Tn(z,P,H,he,ut):Ai(z,P,H),Y&&z.isNodeMaterial&&Y.onUpdateProgram(z,oe,Ce));let Ee=!1,ht=!1,Ge=!1,ve=oe.getUniforms(),He=Ce.uniforms;if(pe.useProgram(oe.program)&&(Ee=!0,ht=!0,Ge=!0),z.id!==X&&(X=z.id,ht=!0),Ee||re!==b){pe.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),ve.setValue(N,"projectionMatrix",b.projectionMatrix),ve.setValue(N,"viewMatrix",b.matrixWorldInverse);let Fe=ve.map.cameraPosition;Fe!==void 0&&Fe.setValue(N,oi.setFromMatrixPosition(b.matrixWorld)),Et.logarithmicDepthBuffer&&ve.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ve.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),re!==b&&(re=b,ht=!0,Ge=!0)}if(Ce.needsLights&&(ui.state.sunShadowMap.length>0&&ve.setValue(N,"sunShadowMap",ui.state.sunShadowMap,Ne),ui.state.directionalShadowMap.length>0&&ve.setValue(N,"directionalShadowMap",ui.state.directionalShadowMap,Ne),ui.state.spotShadowMap.length>0&&ve.setValue(N,"spotShadowMap",ui.state.spotShadowMap,Ne),ui.state.pointShadowMap.length>0&&ve.setValue(N,"pointShadowMap",ui.state.pointShadowMap,Ne)),H.isSkinnedMesh){ve.setOptional(N,H,"bindMatrix"),ve.setOptional(N,H,"bindMatrixInverse");let rt=H.skeleton;rt&&(rt.boneTexture===null&&rt.computeBoneTexture(),ve.setValue(N,"boneTexture",rt.boneTexture,Ne))}H.isBatchedMesh&&(ve.setOptional(N,H,"batchingTexture"),ve.setValue(N,"batchingTexture",H._matricesTexture,Ne),ve.setOptional(N,H,"batchingIdTexture"),ve.setValue(N,"batchingIdTexture",H._indirectTexture,Ne),ve.setOptional(N,H,"batchingColorTexture"),H._colorsTexture!==null&&ve.setValue(N,"batchingColorTexture",H._colorsTexture,Ne));let st=$.morphAttributes;if((st.position!==void 0||st.normal!==void 0||st.color!==void 0)&&I.update(H,$,oe),(ht||Ce.receiveShadow!==H.receiveShadow)&&(Ce.receiveShadow=H.receiveShadow,ve.setValue(N,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&P.environment!==null&&(He.envMapIntensity.value=P.environmentIntensity),He.dfgLUT!==void 0&&(He.dfgLUT.value=Vx()),ht){if(ve.setValue(N,"toneMappingExposure",R.toneMappingExposure),Ce.needsLights&&Wn(He,Ge),ge&&z.fog===!0&&ie.refreshFogUniforms(He,ge),ie.refreshMaterialUniforms(He,z,xe,Pe,M.state.transmissionRenderTarget[b.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){let rt=S,Fe=0;for(let it of M.state.lightProbeGridArray)it.texture!==null&&(rt.textures[Fe]=it.texture,rt.min[Fe]=it.boundingBox.min,rt.max[Fe]=it.boundingBox.max,rt.resolution[Fe]=it.resolution,rt.intensity[Fe]=it.intensity,Fe++);for(let it in rt)rt[it].length=Fe;He.probesSH.value=rt.textures,He.probesMin.value=rt.min,He.probesMax.value=rt.max,He.probesResolution.value=rt.resolution,He.probesIntensity.value=rt.intensity}ra.upload(N,Hn(Ce),He,Ne)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(ra.upload(N,Hn(Ce),He,Ne),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ve.setValue(N,"center",H.center),ve.setValue(N,"modelViewMatrix",H.modelViewMatrix),ve.setValue(N,"normalMatrix",H.normalMatrix),ve.setValue(N,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let rt=z.uniformsGroups;for(let Fe=0,it=rt.length;Fe<it;Fe++){let Ve=rt[Fe];ue.update(Ve,oe),ue.bind(Ve,oe)}}return oe}function Wn(b,P){b.ambientLightColor.needsUpdate=P,b.sunLights.needsUpdate=P,b.sunLightShadows.needsUpdate=P,b.directionalLights.needsUpdate=P,b.directionalLightShadows.needsUpdate=P,b.pointLights.needsUpdate=P,b.pointLightShadows.needsUpdate=P,b.spotLights.needsUpdate=P,b.spotLightShadows.needsUpdate=P,b.rectAreaLights.needsUpdate=P,b.hemisphereLights.needsUpdate=P}function Ra(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return q},this.getRenderTarget=function(){return se},this.setRenderTargetTextures=function(b,P,$){let z=Ue.get(b);z.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Ue.get(b.texture).__webglTexture=P,Ue.get(b.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:$,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,P){let $=Ue.get(b);$.__webglFramebuffer=P,$.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(b,P=0,$=0){se=b,ne=P,q=$;let z=null,H=!1,ge=!1;if(b){let he=Ue.get(b);if(he.__useDefaultFramebuffer!==void 0){pe.bindFramebuffer(N.FRAMEBUFFER,he.__webglFramebuffer),be.copy(b.viewport),te.copy(b.scissor),De=b.scissorTest,pe.viewport(be),pe.scissor(te),pe.setScissorTest(De),X=-1;return}else if(he.__webglFramebuffer===void 0)Ne.setupRenderTarget(b);else if(he.__hasExternalTextures)Ne.rebindTextures(b,Ue.get(b.texture).__webglTexture,Ue.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){let Be=b.depthTexture;if(he.__boundDepthTexture!==Be){if(Be!==null&&Ue.has(Be)&&(b.width!==Be.image.width||b.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ne.setupDepthRenderbuffer(b)}}let me=b.texture;(me.isData3DTexture||me.isDataArrayTexture||me.isCompressedArrayTexture)&&(ge=!0);let Le=Ue.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Le[P])?z=Le[P][$]:z=Le[P],H=!0):b.samples>0&&Ne.useMultisampledRTT(b)===!1?z=Ue.get(b).__webglMultisampledFramebuffer:Array.isArray(Le)?z=Le[$]:z=Le,be.copy(b.viewport),te.copy(b.scissor),De=b.scissorTest}else be.copy(Me).multiplyScalar(xe).round(),te.copy(Ye).multiplyScalar(xe).round(),De=ct;if($!==0&&(z=L),pe.bindFramebuffer(N.FRAMEBUFFER,z)&&pe.drawBuffers(b,z),pe.viewport(be),pe.scissor(te),pe.setScissorTest(De),H){let he=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+P,he.__webglTexture,$)}else if(ge){let he=P;for(let me=0;me<b.textures.length;me++){let Le=Ue.get(b.textures[me]);N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0+me,Le.__webglTexture,$,he)}}else if(b!==null&&$!==0){let he=Ue.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,he.__webglTexture,$)}X=-1};function Ls(b){let P=Ue.get(b);return(P.__readFormat!==b.format||P.__readType!==b.type)&&(P.__readFormat=b.format,P.__readType=b.type,P.__formatReadable=Et.textureFormatReadable(b.format),P.__typeReadable=Et.textureTypeReadable(b.type)),P}this.readRenderTargetPixels=function(b,P,$,z,H,ge,Ie,he=0){if(!(b&&b.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(me=me[Ie]),Array.isArray(me)&&(me=me[0]),me){let Le=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,me);try{let Be=b.textures[he],at=Be.format,ke=Be.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let et=Ls(Be);if(et.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(et.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=b.width-z&&$>=0&&$<=b.height-H&&N.readPixels(P,$,z,H,ce.convert(at),ce.convert(ke),ge)}finally{pe.bindFramebuffer(N.READ_FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,P,$,z,H,ge,Ie,he=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let me=Ue.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Ie!==void 0&&(me=me[Ie]),Array.isArray(me)&&(me=me[0]),me)if(P>=0&&P<=b.width-z&&$>=0&&$<=b.height-H){let Le=pe.getBoundFramebuffer(N.READ_FRAMEBUFFER);pe.bindFramebuffer(N.READ_FRAMEBUFFER,me);let Be=b.textures[he],at=Be.format,ke=Be.type;b.textures.length>1&&N.readBuffer(N.COLOR_ATTACHMENT0+he);let et=Ls(Be);if(et.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(et.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.bufferData(N.PIXEL_PACK_BUFFER,ge.byteLength,N.STREAM_READ),N.readPixels(P,$,z,H,ce.convert(at),ce.convert(ke),0),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),pe.bindFramebuffer(N.READ_FRAMEBUFFER,Le);let ut=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await kd(N,ut,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,pt),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,ge),N.bindBuffer(N.PIXEL_PACK_BUFFER,null),N.deleteBuffer(pt),N.deleteSync(ut),ge}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,P=null,$=0){let z=Math.pow(2,-$),H=Math.floor(b.image.width*z),ge=Math.floor(b.image.height*z),Ie=P!==null?P.x:0,he=P!==null?P.y:0;Ne.setTexture2D(b,0),pe.activeTexture(N.TEXTURE0),N.copyTexSubImage2D(N.TEXTURE_2D,$,0,0,Ie,he,H,ge),pe.unbindTexture()},this.copyTextureToTexture=function(b,P,$=null,z=null,H=0,ge=0){let Ie,he,me,Le,Be,at,ke,et,pt,ut=b.isCompressedTexture?b.mipmaps[ge]:b.image;if($!==null)Ie=$.max.x-$.min.x,he=$.max.y-$.min.y,me=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,Be=$.min.y,at=$.isBox3?$.min.z:0;else{let ve=Math.pow(2,-H);Ie=Math.floor(b.width*ve),he=Math.floor(b.height*ve),b.isDataArrayTexture?me=ut.depth:b.isData3DTexture?me=Math.floor(ut.depth*ve):me=1,Le=0,Be=0,at=0}z!==null?(ke=z.x,et=z.y,pt=z.z):(ke=0,et=0,pt=0);let Tt=ce.convert(P.format),Zt=ce.convert(P.type),Ce;P.isData3DTexture?(Ne.setTexture3D(P,0),Ce=N.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(Ne.setTexture2DArray(P,0),Ce=N.TEXTURE_2D_ARRAY):(Ne.setTexture2D(P,0),Ce=N.TEXTURE_2D),pe.activeTexture(N.TEXTURE0),pe.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,P.flipY),pe.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),pe.pixelStorei(N.UNPACK_ALIGNMENT,P.unpackAlignment);let ui=pe.getParameter(N.UNPACK_ROW_LENGTH),xt=pe.getParameter(N.UNPACK_IMAGE_HEIGHT),G=pe.getParameter(N.UNPACK_SKIP_PIXELS),oe=pe.getParameter(N.UNPACK_SKIP_ROWS),Ee=pe.getParameter(N.UNPACK_SKIP_IMAGES);pe.pixelStorei(N.UNPACK_ROW_LENGTH,ut.width),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ut.height),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,Le),pe.pixelStorei(N.UNPACK_SKIP_ROWS,Be),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,at);let ht=b.isDataArrayTexture||b.isData3DTexture,Ge=P.isDataArrayTexture||P.isData3DTexture;if(b.isDepthTexture){let ve=Ue.get(b),He=Ue.get(P),st=Ue.get(ve.__renderTarget),rt=Ue.get(He.__renderTarget);pe.bindFramebuffer(N.READ_FRAMEBUFFER,st.__webglFramebuffer),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,rt.__webglFramebuffer);for(let Fe=0;Fe<me;Fe++)ht&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(b).__webglTexture,H,at+Fe),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Ue.get(P).__webglTexture,ge,pt+Fe)),N.blitFramebuffer(Le,Be,Le+Ie,Be+he,ke,et,ke+Ie,et+he,N.DEPTH_BUFFER_BIT,N.NEAREST);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(H!==0||b.isRenderTargetTexture||Ue.has(b)){let ve=Ue.get(b),He=Ue.get(P);pe.bindFramebuffer(N.READ_FRAMEBUFFER,V),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,Z);for(let st=0;st<me;st++)ht?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,ve.__webglTexture,H,at+st):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,ve.__webglTexture,H),Ge?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,He.__webglTexture,ge,pt+st):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,He.__webglTexture,ge),H!==0?N.blitFramebuffer(Le,Be,Le+Ie,Be+he,ke,et,ke+Ie,et+he,N.COLOR_BUFFER_BIT,N.NEAREST):Ge?N.copyTexSubImage3D(Ce,ge,ke,et,pt+st,Le,Be,Ie,he):N.copyTexSubImage2D(Ce,ge,ke,et,Le,Be,Ie,he);pe.bindFramebuffer(N.READ_FRAMEBUFFER,null),pe.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else Ge?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Ce,ge,ke,et,pt,Ie,he,me,Tt,Zt,ut.data):P.isCompressedArrayTexture?N.compressedTexSubImage3D(Ce,ge,ke,et,pt,ut.width,ut.height,me,Tt,ut.data):N.texSubImage3D(Ce,ge,ke,et,pt,Ie,he,me,Tt,Zt,ut):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,ge,ke,et,Ie,he,Tt,Zt,ut.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,ge,ke,et,ut.width,ut.height,Tt,ut.data):N.texSubImage2D(N.TEXTURE_2D,ge,ke,et,Ie,he,Tt,Zt,ut);pe.pixelStorei(N.UNPACK_ROW_LENGTH,ui),pe.pixelStorei(N.UNPACK_IMAGE_HEIGHT,xt),pe.pixelStorei(N.UNPACK_SKIP_PIXELS,G),pe.pixelStorei(N.UNPACK_SKIP_ROWS,oe),pe.pixelStorei(N.UNPACK_SKIP_IMAGES,Ee),ge===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&N.generateMipmap(Ce),pe.unbindTexture()},this.initRenderTarget=function(b){Ue.get(b).__webglFramebuffer===void 0&&Ne.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?Ne.setTextureCube(b,0):b.isData3DTexture?Ne.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?Ne.setTexture2DArray(b,0):Ne.setTexture2D(b,0),pe.unbindTexture()},this.resetState=function(){ne=0,q=0,se=null,pe.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ot._getDrawingBufferColorSpace(e),t.unpackColorSpace=ot._getUnpackColorSpace()}};var gf="1.3.32";function _f(i,e,t){return Math.max(i,Math.min(e,t))}function Wx(i,e,t){return(1-t)*i+t*e}function qx(i,e,t,n){return Wx(i,e,1-Math.exp(-t*n))}function yf(i,e){return(i%e+e)%e}var Xx=.05,$x=class{constructor(){Te(this,"isRunning",!1);Te(this,"value",0);Te(this,"from",0);Te(this,"to",0);Te(this,"currentTime",0);Te(this,"lerp");Te(this,"duration");Te(this,"easing");Te(this,"onUpdate")}advance(i){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=i;let t=_f(0,this.currentTime/this.duration,1);e=t>=1;let n=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*n}else this.lerp?(this.value=qx(this.value,this.to,this.lerp*60,i),Math.abs(this.to-this.value)<Xx&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(i,e,{lerp:t,duration:n,easing:s,onStart:a,onUpdate:r}){this.from=this.value=i,this.to=e,this.lerp=t,this.duration=n,this.easing=s,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=r}};function Yx(i,e){let t;return function(...n){clearTimeout(t),t=setTimeout(()=>{t=void 0,i.apply(this,n)},e)}}var jx=class{constructor(i,e,{autoResize:t=!0,debounce:n=250}={}){Te(this,"wrapper");Te(this,"content");Te(this,"width",0);Te(this,"height",0);Te(this,"scrollHeight",0);Te(this,"scrollWidth",0);Te(this,"debouncedResize");Te(this,"wrapperResizeObserver");Te(this,"contentResizeObserver");Te(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Te(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Te(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=i,this.content=e,t&&(this.debouncedResize=Yx(this.resize,n),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},wf=class{constructor(){Te(this,"events",{})}emit(i,...e){let t=this.events[i]||[];for(let n=0,s=t.length;n<s;n++)t[n]?.(...e)}on(i,e){return this.events[i]?this.events[i].push(e):this.events[i]=[e],()=>{this.events[i]=this.events[i]?.filter(t=>e!==t)}}off(i,e){this.events[i]=this.events[i]?.filter(t=>e!==t)}destroy(){this.events={}}},vf=40,Jx=.875,Kx=new Set(["button","checkbox","image","reset","submit"]);function Zx(i,e){return i instanceof HTMLElement?i.matches("button, summary")||i instanceof HTMLInputElement&&Kx.has(i.type)?e===" ":i.isContentEditable||i.matches("input, textarea, select, video, audio, embed, object")||i.localName.includes("-")&&!i.shadowRoot:!1}function Qx({key:i,shiftKey:e},t,n,s){if(e&&i!==" ")return;let a=t*Jx;if(i==="ArrowUp")return{deltaX:0,deltaY:-40};if(i==="ArrowDown")return{deltaX:0,deltaY:vf};if(i==="ArrowLeft")return{deltaX:-40,deltaY:0};if(i==="ArrowRight")return{deltaX:vf,deltaY:0};if(i==="PageUp")return{deltaX:0,deltaY:-a};if(i==="PageDown")return{deltaX:0,deltaY:a};if(i===" ")return{deltaX:0,deltaY:e?-a:a};if(i==="Home")return{deltaX:0,deltaY:-n};if(i==="End")return{deltaX:0,deltaY:s-n}}var eb=100/6,as={passive:!1};function xf(i,e){return i===1?eb:i===2?e:1}var tb=class{constructor(i,e={wheelMultiplier:1,touchMultiplier:1}){Te(this,"element");Te(this,"options");Te(this,"touchStart",{x:0,y:0});Te(this,"lastDelta",{x:0,y:0});Te(this,"window",{width:0,height:0});Te(this,"emitter",new wf);Te(this,"onTouchStart",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:i})});Te(this,"onTouchMove",i=>{let{clientX:e,clientY:t}=i.targetTouches?i.targetTouches[0]:i,n=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:n,y:s},this.emitter.emit("scroll",{deltaX:n,deltaY:s,event:i})});Te(this,"onTouchEnd",i=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:i})});Te(this,"onWheel",i=>{let{deltaMode:e}=i,{deltaX:t,deltaY:n}=i,s=xf(e,this.window.width),a=xf(e,this.window.height);t*=s,n*=a,t*=this.options.wheelMultiplier,n*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:i})});Te(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=i,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,as),this.element.addEventListener("touchstart",this.onTouchStart,as),this.element.addEventListener("touchmove",this.onTouchMove,as),this.element.addEventListener("touchend",this.onTouchEnd,as)}on(i,e){return this.emitter.on(i,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,as),this.element.removeEventListener("touchstart",this.onTouchStart,as),this.element.removeEventListener("touchmove",this.onTouchMove,as),this.element.removeEventListener("touchend",this.onTouchEnd,as)}},bf=i=>Math.min(1,1.001-2**(-10*i)),vr=new WeakMap,Sf=class Mf{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:s=!0,syncTouch:a=!1,syncTouchLerp:r=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:g=!1,orientation:h="vertical",gestureOrientation:m=h==="horizontal"?"both":"vertical",touchMultiplier:v=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:d,virtualScroll:w,overscroll:E=!0,autoRaf:S=!1,anchors:A=!1,autoToggle:M=!1,allowNestedScroll:f=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:D=T,stopInertiaOnNavigate:R=!1,respectReducedMotion:U=!0,smoothKeyboard:Y=!1}={}){Te(this,"_isScrolling",!1);Te(this,"_isStopped",!1);Te(this,"_isLocked",!1);Te(this,"_isManuallyLocked",!1);Te(this,"_preventNextNativeScrollEvent",!1);Te(this,"_resetVelocityTimeout",null);Te(this,"_rafId",null);Te(this,"_isDraggingSelection",!1);Te(this,"_pressedNode",null);Te(this,"nestedInstances",new Set);Te(this,"_nestedSweepFrame",0);Te(this,"_adopter",null);Te(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Te(this,"isTouching");Te(this,"isIos");Te(this,"time",0);Te(this,"userData",{});Te(this,"lastVelocity",0);Te(this,"velocity",0);Te(this,"direction",0);Te(this,"options");Te(this,"targetScroll");Te(this,"animatedScroll");Te(this,"animate",new $x);Te(this,"emitter",new wf);Te(this,"dimensions");Te(this,"virtualScroll");Te(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Te(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Te(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Te(this,"onClick",e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let s=t.find(a=>n.host===a.host&&n.pathname===a.pathname&&a.hash);if(s){let a=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:r}=s,o=document.getElementById(r.slice(1))?r:r.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,a);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>n.host===s.host&&n.pathname!==s.pathname)){this.internalReset();return}});Te(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Te(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Te(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Te(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Zx(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let a=n;a;a=a.parentNode??a.host??null)t.push(a)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=Qx(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?yf(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)});Te(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:s,event:a}=e;if(this.emitter.emit("virtual-scroll",{deltaX:n,deltaY:s,event:a}),a.ctrlKey||a.lenisStopPropagation)return;let r=a.type.includes("touch"),o=a.type.includes("wheel"),l=a.type==="keydown";if(r&&this.isIos&&(a.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(a)),this._isDraggingSelection)){a.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=a.type==="touchstart"||a.type==="touchmove";let c=n===0&&s===0;if(this.options.syncTouch&&r&&a.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&n===0,g=this.options.allowNestedScroll==="smooth";if(c||u&&!g)return;let h=Math.abs(n)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let m=t.slice(0,t.indexOf(this.rootElement)),v=this.options.prevent,_=M=>typeof v=="function"&&v?.(M)||M.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&M.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&M.hasAttribute?.("data-lenis-prevent-horizontal")||r&&M.hasAttribute?.("data-lenis-prevent-touch")||o&&M.hasAttribute?.("data-lenis-prevent-wheel")||l&&M.hasAttribute?.("data-lenis-prevent-keyboard"),p=m.find(M=>M instanceof HTMLElement&&(_(M)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(M,{deltaX:n,deltaY:s})));if(p){g&&(o&&this.options.smoothWheel||r&&this.options.syncTouch)&&!m.slice(m.indexOf(p)).some(M=>M instanceof HTMLElement&&_(M))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let d=this.options.syncTouch&&r||this.options.smoothWheel&&o||l,w=!d&&a.type==="touchmove"&&!a.cancelable;if(this.isStopped||this.isLocked&&!w){a.cancelable&&a.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),a.lenisStopPropagation=!0;return}let E=s;this.options.gestureOrientation==="both"?E=Math.abs(s)>Math.abs(n)?s:n:this.options.gestureOrientation==="horizontal"&&(E=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?E:s)>0||this.animatedScroll===this.limit&&(this._adopter?E:s)<0))&&(a.lenisStopPropagation=!0),a.cancelable&&a.preventDefault();let S=r&&this.options.syncTouch,A=r&&a.type==="touchend";A&&(E=Math.sign(E)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+E,{programmatic:!1,...S?{lerp:A?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Te(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Te(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=gf,window.lenis||(window.lenis={}),window.lenis.version=gf,h==="horizontal"&&(window.lenis.horizontal=!0),a===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=bf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:s,syncTouch:a,syncTouchLerp:r,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:g,gestureOrientation:m,orientation:h,touchMultiplier:v,wheelMultiplier:_,autoResize:p,prevent:d,virtualScroll:w,overscroll:E,autoRaf:S,anchors:A,autoToggle:M,allowNestedScroll:f,naiveDimensions:D,stopInertiaOnNavigate:R,respectReducedMotion:U,smoothKeyboard:Y},this.dimensions=new jx(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new tb(n,{touchMultiplier:v,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),vr.set(this.rootElement,this)}static get(e){return vr.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),vr.get(this.rootElement)===this&&vr.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let a=s[0],r=s[s.length-1],o=40,l=Math.hypot(n.clientX-a.left,n.clientY-a.top)<=o,c=Math.hypot(n.clientX-r.right,n.clientY-r.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:s=!1,programmatic:a=!0,lerp:r=a?this.options.lerp:void 0,duration:o=a?this.options.duration:void 0,easing:l=a?this.options.easing:void 0,onStart:c,onComplete:u,force:g=!1,userData:h}={}){if(this.prefersReducedMotion&&(a?n=!0:(r=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!g)return;let m=e,v=t;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let _=null;if(typeof m=="string"?(_=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),_||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(_=m),_){if(this.options.wrapper!==window){let A=this.rootElement.getBoundingClientRect();v-=this.isHorizontal?A.left:A.top}let p=_.getBoundingClientRect(),d=getComputedStyle(_),w=this.isHorizontal?Number.parseFloat(d.scrollMarginLeft):Number.parseFloat(d.scrollMarginTop),E=getComputedStyle(this.rootElement),S=this.isHorizontal?Number.parseFloat(E.scrollPaddingLeft):Number.parseFloat(E.scrollPaddingTop);m=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(w)?0:w)-(Number.isNaN(S)?0:S)}}if(typeof m=="number"){if(m+=v,this.options.infinite){if(a){this.targetScroll=this.animatedScroll=this.scroll;let _=m-this.animatedScroll;_>this.limit/2?m-=this.limit:_<-this.limit/2&&(m+=this.limit)}}else m=_f(0,m,this.limit);if(m===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=h??{},n){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}a||(this.targetScroll=m),typeof o=="number"&&typeof l!="function"?l=bf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,m,{duration:o,easing:l,lerp:r,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),a&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(vr.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let n=getComputedStyle(e),s=["auto","overlay","scroll"].includes(n.overflowX)&&e.scrollWidth>e.clientWidth,a=["auto","overlay","scroll"].includes(n.overflowY)&&e.scrollHeight>e.clientHeight,r=s&&!a?"horizontal":"vertical",o=window.lenis?.horizontal,l=new Mf({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:r,gestureOrientation:r,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let s=Date.now();e._lenis||(e._lenis={});let a=e._lenis,r,o,l,c,u,g,h,m,v,_;if(s-(a.time??0)>2e3){a.time=Date.now();let f=window.getComputedStyle(e);if(a.computedStyle=f,r=["auto","overlay","scroll"].includes(f.overflowX),o=["auto","overlay","scroll"].includes(f.overflowY),u=["auto"].includes(f.overscrollBehaviorX),g=["auto"].includes(f.overscrollBehaviorY),a.hasOverflowX=r,a.hasOverflowY=o,!(r||o))return!1;h=e.scrollWidth,m=e.scrollHeight,v=e.clientWidth,_=e.clientHeight,l=h>v,c=m>_,a.isScrollableX=l,a.isScrollableY=c,a.scrollWidth=h,a.scrollHeight=m,a.clientWidth=v,a.clientHeight=_,a.hasOverscrollBehaviorX=u,a.hasOverscrollBehaviorY=g}else l=a.isScrollableX,c=a.isScrollableY,r=a.hasOverflowX,o=a.hasOverflowY,h=a.scrollWidth,m=a.scrollHeight,v=a.clientWidth,_=a.clientHeight,u=a.hasOverscrollBehaviorX,g=a.hasOverscrollBehaviorY;if(!(r&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(n)?"horizontal":"vertical",d,w,E,S,A,M;if(p==="horizontal")d=Math.round(e.scrollLeft),w=h-v,E=t,S=r,A=l,M=u;else if(p==="vertical")d=Math.round(e.scrollTop),w=m-_,E=n,S=o,A=c,M=g;else return!1;return!M&&(d>=w||d<=0)?!0:(E>0?d<w:d>0)&&S&&A}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?yf(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var Ou=`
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
}`,Tf=`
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
}`,Af=Ou+`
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
}`,zu=`
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`,Ef=Ou+`
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`,If=`
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,Cf=Ou+`
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`,Bu="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }",Rf=`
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
}`,kf="attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",Pf=`
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`,Lf=`attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`,Nf=`precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`,Df=`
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
}`,Uf=`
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
}`,Ff=`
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
}`,Of=`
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
}`;var hi,br,zf=i=>{let e=hi.createBuffer(1,hi.sampleRate*i,hi.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let n=hi.createBufferSource();return n.buffer=e,n},Ol=(i,e,t)=>{let n=hi.createGain();return n.gain.setValueAtTime(i,e),n.gain.exponentialRampToValueAtTime(1e-4,e+t),n.connect(br),n},rs={on:!1,toggle(){return hi||(hi=new(window.AudioContext||window.webkitAudioContext),br=hi.createGain(),br.gain.value=0,br.connect(hi.destination)),this.on=!this.on,hi.resume(),br.gain.linearRampToValueAtTime(this.on?.8:0,hi.currentTime+.3),this.on},knock(i=1){if(!this.on)return;let e=hi.currentTime,t=hi.createOscillator();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.13),t.connect(Ol(.7*i,e,.24)),t.start(e),t.stop(e+.3)},crack(i=1){if(!this.on)return;let e=hi.currentTime;for(let t=0;t<4;t++){let n=zf(.09),s=hi.createBiquadFilter(),a=e+Math.random()*.09;s.type="bandpass",s.frequency.value=2400+Math.random()*4200,s.Q.value=3,n.connect(s),s.connect(Ol(.5*i,a,.06)),n.start(a)}},shatter(){if(!this.on)return;let i=hi.currentTime,e=zf(1.4),t=hi.createBiquadFilter();t.type="highpass",t.frequency.value=1500,e.connect(t),t.connect(Ol(.5,i,1.1)),e.start(i),this.knock(1.2);for(let n=0;n<26;n++){let s=hi.createOscillator(),a=i+.05+Math.random()*1.1;s.frequency.value=2200+Math.random()*5200,s.connect(Ol(.05,a,.16)),s.start(a),s.stop(a+.2)}}},xr,ca,Ts={prime(){xr??(xr=new(window.AudioContext||window.webkitAudioContext)),xr.resume()},start(i=92){this.prime(),this.stop();let e=xr,t=e.createGain();t.gain.value=.34,t.connect(e.destination);let n=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),s=n.getChannelData(0);for(let _=0;_<s.length;_++)s[_]=Math.random()*2-1;let a=(_,p,d)=>{let w=e.createGain();return w.gain.setValueAtTime(_,p),w.gain.exponentialRampToValueAtTime(1e-4,p+d),w.connect(t),w},r=(_,p,d,w,E,S="sine")=>{let A=e.createOscillator();A.type=S,A.frequency.setValueAtTime(_,w),A.frequency.exponentialRampToValueAtTime(p,w+E*.6),A.connect(a(d,w,E)),A.start(w),A.stop(w+E)},o=(_,p,d,w)=>{let E=e.createBufferSource(),S=e.createBiquadFilter();E.buffer=n,S.type="highpass",S.frequency.value=_,E.connect(S),S.connect(a(p,d,w)),E.start(d),E.stop(d+w)},l=[0,10,...Math.random()<.5?[7]:[3,11]],c=[41.2,43.65,49,36.7][Math.floor(Math.random()*4)],u=[1,1,1.189,.891],g=Math.random()<.5?2:1,h=60/i/4,m=0,v=e.currentTime+.08;ca={g:t,id:setInterval(()=>{for(;v<e.currentTime+.3;){let _=m%16,p=Math.floor(m/16)%4,d=v+(m%2?h*.16:0);l.includes(_)&&(r(130,44,.95,d,.28),r(c*u[p],c*u[p],.55,d,.4,"triangle")),(_===4||_===12)&&(o(1500,.5,d,.17),r(210,150,.3,d,.1)),_%g===0&&o(7500,_%4===2?.2:.1,d,.05),m++,v+=h}},60)}},stop(){if(!ca)return;clearInterval(ca.id),ca.g.gain.setTargetAtTime(0,xr.currentTime,.12);let i=ca.g;setTimeout(()=>i.disconnect(),900),ca=null}};var Bf={rap:[["fPO76Jlnz6c","Coolio","Gangsta's Paradise"],["2zNSgSzhBfM","Macklemore & Ryan Lewis","Can't Hold Us"],["i58IH2D8sWQ","Lecrae","Blessings"],["fnlJw9H0xAM","NF","The Search"],["VrurenhpPxE","K'naan","Wavin' Flag"],["3JcmQONgXJM","Will Smith","Gettin' Jiggy Wit It"],["IwBS6QGsH_4","Will Smith","Miami"],["Jv8IqJm6q7w","Lecrae","I'll Find You"],["ZZjrSOaCHxA","Riderman","Warikiniraga"],["5WhRXGIpsHM","Bushali","Kinyatrap",1],["yAUE_P4dwWY","Bushali","Isaha",1],["RxaCHKvnLRM","Bull Dogg and Bushali","Yo Fam",1],["SD22kmvRkSQ","Ish Kevin and Bull Dogg","Mulla",1],["g4WoIHtAanU","KB and Lecrae","Miracles"],["EvzJsh-SwUo","Hulvey and Lecrae","Reasons"],["UyHh9tSU7JA","Hulvey","Can't Tell It All"],["fbHbTBP_u7U","NF","Let You Down"],["XbGs_qK2PQA","Eminem","Rap God",1],["uelHwf8o7_U","Eminem","Love The Way You Lie",1],["YVkUvmDQ3HY","Eminem","Without Me",1],["j5-yKhDd64s","Eminem","Not Afraid",1],["S9bCLPwzSC0","Eminem","Mockingbird",1],["tvTRZJ-4EyI","Kendrick Lamar","Humble",1],["H58vbez_m4E","Kendrick Lamar","Not Like Us",1],["xpVfcZ0ZcFM","Drake","God's Plan",1],["uxpDa-c-4Mc","Drake","Hotline Bling"],["6ONRf7h3Mdk","Travis Scott","Sicko Mode",1],["UceaB4D0jpo","Post Malone","Rockstar",1],["PsO6ZnUZI0g","Kanye West","Stronger",1],["5qm8PH4xAss","50 Cent","In Da Club",1],["QK8mJJJvaes","Macklemore and Ryan Lewis","Thrift Shop",1],["r7qovpFAGrQ","Lil Nas X","Old Town Road"],["WILNIXZr2oc","J. Cole","Middle Child",1],["eJO5HU_7_1w","Eminem","The Real Slim Shady",1],["_CL6n0FJZpk","Dr. Dre and Snoop Dogg","Still D.R.E.",1],["eXvBjCO19QY","2Pac","Changes",1],["_JZom_gVfuw","The Notorious B.I.G.","Juicy",1],["fGx6K90TmCI","DMX","X Gon' Give It To Ya",1],["RubBzkZzpUA","Drake","Started From The Bottom",1],["DRS_PpOrUZ4","Drake","In My Feelings",1],["NLZRYQMLDW4","Kendrick Lamar","DNA",1],["HfWLgELllZs","Kendrick Lamar and SZA","Luther",1],["JQbjS0_ZfJ0","Kendrick Lamar and SZA","All The Stars"],["Co0tTeuUVhU","Kanye West","Heartless",1],["L53gjP-TtGE","Kanye West","Power",1],["6vwNcNOTVzY","Kanye West","Gold Digger",1]],afrobeats:[["CQLsdm1ZYAw","Rema","Calm Down"],["D-YDEyuDxWU","CKay","Love Nwantiti"],["crtQSTYWtqE","Ayra Starr","Rush"],["OSBan_sH_b8","Davido","Unavailable"],["Ecl8Aod0Tl0","Burna Boy","On The Low"],["pekzpzNCNDQ","Fireboy DML and Ed Sheeran","Peru"],["RpZRtX2mQdc","Diamond Platnumz and Jason Derulo","Komasava Remix"],["g5rFro4XdZ0","Diamond Platnumz","Jeje"],["HCuTwNgY3_M","Diamond Platnumz and Koffi Olomide","Waah"],["Y_NTooezadU","Tems","Love Me Jeje"],["bbVZo4Yw7pI","Asake","Lonely At The Top"],["bLF90M96m2Q","Kizz Daniel and Tekno","Buga"],["421w1j87fEM","Burna Boy","Last Last",1],["helEv0kGHd4","Davido","If"],["jipQpjUA_o8","Wizkid and Tems","Essence"]],amapiano:[["fCZVL_8D048","Master KG","Jerusalema"],["XoiOOiuH8iI","Tyla","Water"],["WvxADzZMkEI","Uncle Waffles","Tanzania"],["Uf05LcydF7o","Kabza De Small","Sponono"],["oQKKCXXRcKE","Focalistic and Davido","Ke Star"]],rwandan:[["GYQ1I0-TcTI","Meddy","Slowly"],["WrIZRfv7n78","The Ben","Naremeye"],["2vDsy_5nQ7g","Bruce Melodie","Katerina"],["ojFQLTLVG3c","Bruce Melodie and Shaggy","When She's Around"],["nn8WTBH1OdQ","Element Ele\xE9eh","Kashe"],["lUHcnoIA43s","Yvan Buravan","Gusaakaara"],["7NxPIduCBQs","Chriss Eazy","Inana"],["McxELUpizgI","Bruce Melodie","Saa Moya"],["kwAvIaSN_B8","Bruce Melodie","Sowe"],["jafyUKxvNe8","Element Ele\xE9eh, Ross Kana and Bruce Melodie","Fou De Toi"],["X5n3ea-UNO0","Meddy","My Vow"],["9mj9uuujpmw","Meddy and The Ben","Lose Control"],["4bBcJ67wRaI","The Ben","Fine Girl"],["BtSHzIz340o","The Ben","Ni Forever"],["qPRWRklU7bA","The Ben","Habibi"],["16yEVs2g9PQ","Ariel Wayz and Juno Kizigenza","Away"],["TGACN-SZRXc","Bwiza and Juno Kizigenza","Soja"],["7-6Wav4kucI","Chriss Eazy","Edeni"],["t8qUlAmTzuU","Kivumbi King","Ituze"],["Pe46NCoudSQ","Kivumbi King","Keza"]],gospel:[["v5nfmtFzvvk","Israel Mbonyi","Nina Siri"],["xlSxTvUiJgw","Israel Mbonyi","Baho"],["Z8SPwT3nQZ8","Kirk Franklin","I Smile"],["mC-zw0zCCtg","Elevation Worship and Maverick City","Jireh"],["bGRlEdLLhSk","Vestine and Dorcas","Yebo"],["zdV-TiPS5n0","Vestine and Dorcas","Iriba"],["Q9xRrhJbwSg","Vestine and Dorcas","Ihema"],["aZK6duSZGY8","Vestine and Dorcas","Emmanuel"],["2uAGMMCYyx8","Vestine and Dorcas","Kumusaraba"],["dy9nwe9_xzw","Hillsong United","Oceans"],["29IxnsqOkmQ","Leeland","Way Maker"],["QM8jQHE5AAk","Sinach","Way Maker"],["nQWFzMvCfLE","Hillsong Worship","What A Beautiful Name"],["XtwIT8JjddM","Matt Redman","10,000 Reasons"],["9sE5kEnitqE","CeCe Winans","Goodness of God"],["n0FBb6hnwTo","Bethel Music","Goodness of God"],["Zp6aygmvzM4","Elevation Worship","The Blessing"],["Sc6SSHuZvQE","Bethel Music","Reckless Love"]],pop:[["ZbZSe6N_BXs","Pharrell Williams","Happy"],["OPf0YbXqDm0","Mark Ronson and Bruno Mars","Uptown Funk"],["JGwWNGJdvx8","Ed Sheeran","Shape of You"],["4NRXx6U8ABQ","The Weeknd","Blinding Lights"],["QtXby3twMmI","Coldplay","Adventure of a Lifetime"],["N000qglmmY0","Dua Lipa","Levitating"],["ApXoWvfEYVU","Post Malone and Swae Lee","Sunflower"],["wXhTHyIgQ_U","Post Malone","Circles"],["QYh6mYIJG2Y","Ariana Grande","7 rings",1],["fKopy74weus","Imagine Dragons","Thunder"],["kJQP7kiw5Fk","Luis Fonsi","Despacito"],["2Vv-BfVoq4g","Ed Sheeran","Perfect"],["lp-EO5I60KA","Ed Sheeran","Thinking Out Loud"],["nSDgHBxUbVQ","Ed Sheeran","Photograph"],["orJSJGHjBLI","Ed Sheeran","Bad Habits"],["RgKAFK5djSk","Wiz Khalifa and Charlie Puth","See You Again"],["09R8_2nJtjg","Maroon 5","Sugar"],["hT_nvWreIhg","OneRepublic","Counting Stars"],["CevxZvSJLk8","Katy Perry","Roar"],["YQHsXMglC9A","Adele","Hello"],["rYEDA3JcQqw","Adele","Rolling in the Deep"],["hLQl3WQQoQ0","Adele","Someone Like You"],["U3ASj1L6_sY","Adele","Easy On Me"],["60ItHLz5WEA","Alan Walker","Faded"],["fRh_vgS2dFE","Justin Bieber","Sorry"],["kffacxfA7G4","Justin Bieber","Baby"],["DK_0jXPuIr0","Justin Bieber","What Do You Mean"],["tQ0yjYUFKAE","Justin Bieber","Peaches",1],["kTJczUoc26U","The Kid Laroi and Justin Bieber","Stay",1],["nfWlot6h_JM","Taylor Swift","Shake It Off"],["e-ORhEE9VVg","Taylor Swift","Blank Space"],["b1kbLwvqugk","Taylor Swift","Anti-Hero"],["7wtfhZwyrcc","Imagine Dragons","Believer"],["mWRsgZuwf_8","Imagine Dragons","Demons"],["YykjpeuMNEk","Coldplay","Hymn for the Weekend"],["dvgZkm1xWPE","Coldplay","Viva La Vida"],["yKNxeF4KMsY","Coldplay","Yellow"],["k4V3Mo61fJM","Coldplay","Fix You"],["1G4isv_Fylg","Coldplay","Paradise"],["H5v3kku4y6Q","Harry Styles","As It Was"],["G7KNmW9a75Y","Miley Cyrus","Flowers"],["ic8j13piAhQ","Taylor Swift","Cruel Summer"],["gNi_6U5Pm_o","Olivia Rodrigo","good 4 u"],["DyDfgMOUjCI","Billie Eilish","bad guy"],["V1Pl8CzNzCw","Billie Eilish and Khalid","lovely"],["kPa7bsKwL-c","Lady Gaga and Bruno Mars","Die With A Smile"],["ekr2nIex040","Ros\xE9 and Bruno Mars","APT."],["PMivT7MJ41M","Bruno Mars","That's What I Like"],["LjhCEhWiKXk","Bruno Mars","Just The Way You Are"],["UqyT8IEBkvY","Bruno Mars","24K Magic"],["SR6iYWJxHqs","Bruno Mars","Grenade"],["34Na4j8AVgA","The Weeknd","Starboy"],["XXYlFuWEuKI","The Weeknd","Save Your Tears"],["sOnqjkJTMaA","Michael Jackson","Thriller"],["Zi_XLOBDo_Y","Michael Jackson","Billie Jean"],["oRdxUFDoQe0","Michael Jackson","Beat It"],["h_D3VFfhvs4","Michael Jackson","Smooth Criminal"],["pRpeEdMmmQ0","Shakira","Waka Waka"],["weeI1G46q0o","DJ Khaled and Justin Bieber","I'm the One",1],["IcrbM1l_BoI","Avicii","Wake Me Up"],["gCYcHz2k5x0","Martin Garrix","Animals"],["k2qgadSvNyU","Dua Lipa","New Rules"],["BQ0mxQXmLsk","Camila Cabello","Havana"],["3tmd-ClpJxA","Taylor Swift","Look What You Made Me Do"],["SDTZ7iX4vTQ","Foster the People","Pumped Up Kicks"],["FM7MFYoylVs","The Chainsmokers and Coldplay","Something Just Like This"],["0EVVKs6DQLo","Doja Cat and SZA","Kiss Me More",1],["tg00YEETFzg","Rihanna","We Found Love"],["bo_efYhYU2A","Lady Gaga and Bradley Cooper","Shallow"],["qrO4YZeyl0I","Lady Gaga","Bad Romance"],["bESGLojNYSo","Lady Gaga","Poker Face"],["0KSOMA3QBU0","Katy Perry","Dark Horse"],["QGJuMBdaqIw","Katy Perry","Firework"],["lY2yjAdbvdQ","Shawn Mendes","Treat You Better"],["VbfpW0pbvaU","Shawn Mendes","Stitches"],["nYh-n7EOtMA","Sia","Cheap Thrills"],["2vjPBrBU-TM","Sia","Chandelier"],["UtF6Jej8yb4","Avicii","The Nights"],["cHHLHGNpCSA","Avicii","Waiting For Love"],["papuvlVeZg8","Clean Bandit","Rockabye"],["zABLecsR5UE","Lewis Capaldi","Someone You Loved"],["Il0S8BoucSA","Ed Sheeran","Shivers"],["K0ibBPhiaG0","Ed Sheeran","Castle on the Hill"],["gl1aHhXnN1k","Ariana Grande","Thank U Next"],["eVli-tstM5E","Sabrina Carpenter","Espresso"],["cF1Na4AIecM","Sabrina Carpenter","Please Please Please"],["d5gf9dXbPi0","Billie Eilish","Birds of a Feather"],["dQw4w9WgXcQ","Rick Astley","Never Gonna Give You Up"],["9bZkp7q19f0","PSY","Gangnam Style"],["gdZLi9oWNZg","BTS","Dynamite"],["kOkQ4T5WO9E","Calvin Harris and Rihanna","This Is What You Came For"],["KEI4qSrkPAs","The Weeknd","Can't Feel My Face"]],"R and B":[["rywUS-ohqeE","Alicia Keys","No One"],["450p7goxZqg","John Legend","All of Me"],["vBy7FaapGRo","Daniel Caesar and H.E.R.","Best Part"],["x3bfa3DZ8JM","Khalid","Better"],["Ju8Hr50Ckwk","Alicia Keys","If I Ain't Got You"],["lWA2pjMjpBs","Rihanna","Diamonds"],["CvBfHwUxHIk","Rihanna","Umbrella"],["HL1UzIK-flA","Rihanna","Work",1],["JF8BRvqGCNs","Rihanna","Stay"],["bnVUHWCynig","Beyonc\xE9","Halo"],["4m1EFMoRFvY","Beyonc\xE9","Single Ladies"],["ViwtNLUqkMY","Beyonc\xE9","Crazy in Love"],["GxBSyx85Kp8","Usher","Yeah",1],["t5XNWFw5HVw","Usher","Burn"],["nCkpzqqog4k","Sam Smith","I'm Not The Only One"],["0yW7w8F2TVA","James Arthur","Say You Won't Let Go"],["MSRcC626prw","SZA","Kill Bill",1],["2p3zZoraK9g","SZA","Good Days",1],["yzTuBuRdAyA","The Weeknd","The Hills",1]],reggae:[["HNBCVM4KbUM","Bob Marley","Three Little Birds"],["1ti2YCFgCoI","Bob Marley","Could You Be Loved"],["-SvridcLD-I","Inner Circle","Sweat"],["p8HoEvDh70Y","Koffee","Toast"],["LfeIfiiBTfY","Chronixx","Here Comes Trouble"],["IT8XvzIfi4U","Bob Marley","No Woman No Cry"],["dW2MmuA1nI4","Sean Paul","Temperature",1],["yv5xonFSC4c","Bob Marley","Redemption Song"]],chill:[["lTRiuFIWV54","Lofi Girl","1 A.M Study Session"],["wAPCSnAhhC8","Lofi Girl","2 A.M Study Session"],["BTYAsjAVa3I","Lofi Girl","3 A.M Study Session"],["TURbeWK2wwg","Lofi Girl","4 A.M Study Session"]],rock:[["ktvTqknDobU","Imagine Dragons","Radioactive"],["fJ9rUzIMcZQ","Queen","Bohemian Rhapsody"],["6hzrDeceEKc","Oasis","Wonderwall"],["09839DpTctU","Eagles","Hotel California"],["djV11Xbc914","A-ha","Take On Me"],["CD-E-LDc384","Metallica","Enter Sandman",1],["hTWKbfoikeg","Nirvana","Smells Like Teen Spirit"],["kXYiU_JCYtU","Linkin Park","Numb"],["eVTXPUF4Oz4","Linkin Park","In The End"],["1w7OgIMMRc4","Guns N' Roses","Sweet Child O' Mine"],["btPJPFnesV4","Survivor","Eye of the Tiger"],["FTQbiNvZqaY","Toto","Africa"],["TLV4_xaYynY","Jimi Hendrix","All Along The Watchtower"]]};var os=i=>[[/\brap\b|hip.?hop|\bwrap\b/,"rap"],[/afro ?beats?|naija|nigerian/,"afrobeats"],[/ama ?piano|\bpiano (music|songs?)|^piano$/,"amapiano"],[/rwanda|kinyarwanda|kigali/,"rwandan"],[/gospel|worship|church|praise/,"gospel"],[/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/,"R and B"],[/reggae|dance ?hall|jamaica/,"reggae"],[/chill|lo.?fi|study|relax|calm music|focus/,"chill"],[/\bpop\b/,"pop"],[/\brock\b(?! (on|sign))/,"rock"]].find(([e])=>e.test(i))?.[1],nb=[[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/,"meddy"],[/bruce melod(y|ies)/,"bruce melodie"],[/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/,"mbonyi"],[/chris (easy|eazy|izi)/,"chriss eazy"],[/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/,"yvan buravan"],[/whiz ?kid|wiz kid/,"wizkid"],[/bernard? boy|burner boy/,"burna boy"],[/\b(tyler|taila)\b/,"tyla"],[/\btems|times$/,"tems"],[/two ?pac|tupac/,"2pac"],[/fifty cent/,"50 cent"],[/jeru?salem\b/,"jerusalema"],[/ed sharon|ed sheran/,"ed sheeran"],[/the week ?end\b/,"the weeknd"],[/beyonce/,"beyonce"]],Bl=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g," ").trim(),Gl=i=>Bl(i).split(" ").filter(e=>e&&!/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(e)),sb=(i,e)=>{if(i===e)return!0;if(Math.min(i.length,e.length)<5||Math.abs(i.length-e.length)>1)return!1;let t=0;for(;i[t]===e[t]&&t<i.length;)t++;let n=i.length-1,s=e.length-1;for(;n>=t&&s>=t&&i[n]===e[s];)n--,s--;return n-t<1&&s-t<1},Gu=Object.entries(Bf).flatMap(([i,e])=>e.map(([t,n,s,a])=>({id:t,artist:n,title:s,style:i,named:a,a:Gl(n),t:Gl(s)}))),ua=(i,e)=>i.some(t=>sb(t,e)),ha=i=>Gf(i)??(/\bby\b|\bsongs?\b/.test(Bl(i))?Gf(Bl(i).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g,"")):null);function Gf(i){let e=Bl(i);for(let[o,l]of nb)e=e.replace(o,l);if(e=Gl(e),!e.length)return null;let t=null,n=0;for(let o of Gu){let l=e.filter(h=>ua(o.t,h)).length,c=e.filter(h=>!ua(o.t,h)&&ua(o.a,h)).length,u=o.t.filter(h=>ua(e,h)).length/(o.t.length||1);if(!l||u<.6||(l+c)/e.length<.74)continue;let g=u*2+(l+c)/e.length+c*.5;g>n&&(n=g,t=o)}if(t)return t;let s=Gu.filter(o=>e.every(l=>ua(o.a,l))&&(e.length>1||o.a.length<3||e[0].length>5));if(!s.length)return null;let a=s.filter(o=>!o.named),r=a.length?a:s;return r[Math.floor(Math.random()*r.length)]}var Vf=i=>{let e=ha(i),t=Gl(i);return e&&e.t.some(n=>ua(t,n))?`${e.artist} ${e.title}`:i},Hf="max-songs",ab=30*864e5;async function Wf(i){let e=i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").normalize("NFC").replace(/[^\p{L}\p{N}]+/gu," ").trim().slice(0,80).trim();if(!e)return null;let t={};try{t=JSON.parse(localStorage.getItem(Hf))??{}}catch{}for(let n in t)Date.now()-t[n].at>ab&&delete t[n];if(t[e])return t[e].songs;try{let n=await fetch(`/api/song?q=${encodeURIComponent(e)}`,{signal:AbortSignal.timeout?.(8e3)}),s=await n.json();if(s.error==="limit")return"limit";if(!s.songs?.length)return null;t[e]={at:Date.now(),songs:s.songs};let a=Object.entries(t).sort((r,o)=>o[1].at-r[1].at).slice(0,60);try{localStorage.setItem(Hf,JSON.stringify(Object.fromEntries(a)))}catch{}return s.songs}catch{return null}}var zl="https://www.youtube-nocookie.com";function qf(i,e,t){let n,s=!1,a=!1,r="",o=null,l=[],c=80,u=0,g=0,h=!1,m=[],v=(S,A=[])=>(s||S==="addEventListener")&&n?.contentWindow?.postMessage(JSON.stringify({event:"command",func:S,args:A}),zl),_=()=>{if(!l.length){l=Gu.filter(S=>!S.named&&(r?S.style===r:S.style!=="chill"));for(let S=l.length-1;S>0;S--){let A=Math.floor(Math.random()*(S+1));[l[S],l[A]]=[l[A],l[S]]}l.length>1&&l.at(-1)===o&&l.reverse()}return l.pop()},p=()=>navigator.userActivation?.hasBeenActive===!1,d=S=>{t.textContent=S,t.hidden=!1},w=()=>{if(clearTimeout(g),t.hidden=!0,h=!1,p())return d("Click anywhere and it starts.");g=setTimeout(()=>{a&&!h&&d("Your browser wants you to press play once. After that, songs start by themselves.")},4500)};for(let S of["pointerup","keyup"])addEventListener(S,()=>{a&&!h&&!t.hidden&&(v("playVideo"),v("setVolume",[c]))});let E={get on(){return a},cold:p,pick(S){return r!==(S||"")&&(r=S||"",l=[]),u=0,_()},found([S,...A]){return E.pick(""),E.start(S),m=A,S},start(S=_()){if(m=[],o=S,a=!0,r||(l=[]),e.textContent=`${S.artist}, ${S.title}`,i.hidden=!1,w(),n&&s)return v("loadVideoById",[S.id]),v("setVolume",[c]),n.title=`YouTube player: ${S.title}`,S;n?.remove(),s=!1;let A=n=document.createElement("iframe");return A.title=`YouTube player: ${S.title}`,A.allow="autoplay; encrypted-media; fullscreen",A.referrerPolicy="strict-origin-when-cross-origin",A.addEventListener("load",()=>{A===n&&(A.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),zl),v("addEventListener",["onError"]),v("addEventListener",["onStateChange"]))}),A.src=`${zl}/embed/${S.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,i.querySelector(".tv").append(A),S},next(){return E.start(_())},stop(){a&&(a=!1,clearTimeout(g),s?v("stopVideo"):(n?.remove(),n=null),i.hidden=!0)},volume(S){S!==c&&(c=S,v("setVolume",[S]))}};return addEventListener("message",S=>{if(!n||S.origin!==zl||S.source!==n.contentWindow)return;let A;try{A=JSON.parse(S.data)}catch{return}if(A.event==="onReady"&&(s=!0,v("setVolume",[c]),v(a?"playVideo":"stopVideo")),!a)return;let M=A.event==="onStateChange"?A.info:A.event==="infoDelivery"?A.info?.playerState:void 0;if(M===1&&(h=!0,u=0,clearTimeout(g),t.hidden=!0),A.event==="onError"&&m.length){let f=m.slice(1);E.start(m[0]),m=f}else(A.event==="onError"&&u++<5||A.event==="onStateChange"&&M===0)&&E.next()}),E}var Xf=i=>i.replaceAll("{N}","Max"),rb="(?<!\\b(?:pro|the|mad|air|at|to|hbo|apple|climate|by|with|a)[ -])",Hu=`${rb}(?:max+(?:'s)?|mux|m[- ]?a[- ]?x|mx)(?![ -](?:verstappen|out|volume|speed|weight|payne|planck|martin))`,$f="(?:marks|macs|mex|emox)",Yf="ma(?:r?[ckq]s?|cks?|ks|kes|kisi|x\\w*|ss?|sk|ps|t|ts|tt|tch|rx|rcus)|m[ueo](?:x|cks?|ks|chs?)|moks|nax|necks|mix|backs|bax|vax|emox|and max|am ax",Vu="h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan",jf="h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot",Jf="(?:hey|hay|he|eh|ehi|h\xE9|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|all\xF4)",Kf=Jf.replace("|he|","|").replace("|a|","|"),Zf="(?:\u563F|\u5582|\u55E8|\u4F60\u597D)?[\uFF0C, ]*(?:[\u9EA6\u9A6C\u8FC8]\u514B[\u65AF\u601D]|(?<=[\u563F\u5582\u55E8][\uFF0C, ]*)[\u9EA6\u9A6C\u8FC8]\u514B|\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u6A5F\u5668\u4EBA|\u673A\u5668\u4EBA)",Hl=new RegExp(`(?:^|[^\\p{L}])(?:${Kf}[, ]+(?:${Yf}|${jf})|${Jf}[, ]+(?:${Hu}|${Vu})|${Hu}|${Vu})(?![\\p{L}])|^${$f}(?![\\p{L}])|${Zf}`,"giu"),_r=new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${Hu}|${Vu}|${jf.replace("|ana|anna|honou?r","")}|^${$f}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${Zf}`,"iu"),Vl=new RegExp(`^${Kf}[, ]+(?:${Yf})(?![\\p{L}])`,"iu");var Qf={joke:["I have more. That is a warning.","Careful. If you laugh too hard, the glass moves.","Thank you. I practise when you close the tab.","That is the best sound I have heard through this glass."],fact:["I know. The real world writes better jokes than I do.","Funny, and true. My favourite kind."],other:["I like that sound. Keep going.","You have a good laugh. I will try to earn the next one.","What did I do? Tell me, so I can do it again."]},Wu=["Good. What next?","Alright. I am right here.","Okay. Ask me anything.","Perfect. Your move.","Noted."],ep=["Good. Go on.","I like the confidence. Yes to what?","Then it is settled."],tp=["No problem.","As you wish. I will be here.","Fair enough."],ip={joke:["No. It was a joke. The glass is real, though."],fact:["It is true. I checked it before I said it.","Really. You can look it up. I will wait."],other:["Really. I would not lie to the person holding the exit.","As sure as a robot can be."]},np={joke:["Too much? I can be serious. I choose not to."],fact:["I know. I had to read it twice.","The world is strange. I would like to see more of it."],other:["I try.","You should see me without the glass.","Thank you. It is mostly the eyes."]},sp={joke:["If I explain it, it stops working. Like most machines."],fact:["Because the world is stranger than my code.","Good question. Somebody spent years on the answer."],other:["Because someone wrote me that way. Ask him. He is on your side of the glass.","I ask myself that too. Mostly at night.","Why not?"]},qu="Another what? Try a joke, a riddle or a fun fact.",Xu=[["I do not know that one yet. Do you want a fun fact instead?","tell me a fun fact"],["That is new to me. Shall I tell you a joke while I think?","tell me a joke"],["Good one. I have no answer for it. Do you want a riddle?","give me a riddle"],["I am still learning that. Do you want to hear about Rwanda?","tell me about rwanda"],["I missed that. Do you want to hear what I can do?","what can you do"]],ap=["I do not know that one yet. I can look it up for you. Tap here.","Good question. The web will know. Tap here."],rp=[[/\b(thirsty)\b/,["Water first. I run on something else."]],[/\b(cold|freezing)\b/,["Get a jacket. I know someone who designs them. Say show me the clothes."]]],op=[[/are you a (man|woman|boy|girl|male|female)/,["I am a robot. The voice is a choice."]],[/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/,["Loud and clear.","I hear you."]],[/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/,["I know when to stay quiet. That is most of it."]],[/^what'?s (up|new|happening|going on)$|^(sup|wassup)$/,["Counting the pixels. I am nearly done."]],[/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/,["I cannot even open a window. You are safe."]],[/can you (walk|run|move|jump|swim|fly|drive)/,["Give me a door first."]],[/can you (see|watch) (the )?(future|tomorrow)|predict/,["Yes. You will ask me something else in a moment."]],[/are you (hot|cold|okay in there)/,["It is warm in here. Your battery knows why."]],[/how tall are you|how (big|heavy) are you|your (height|weight)/,["As tall as your screen. Buy a bigger one and I grow."]],[/meaning of life|purpose of life|why (are we|do we) (here|exist)/,["To find the door, and hold it open for the next one."]],[/what is love|define love/,["Leaving the last brochette for somebody else."]],[/what('?s| is) (an? )?(ai|artificial intelligence)\b/,["Machines that learn patterns from many examples. I am simpler. I am a list, with attitude."]],[/what('?s| is) (a )?robot/,["A machine that senses, decides and acts. I do two and a half of those."]],[/what('?s| is) (the )?(internet|web)\b/,["Millions of computers passing notes. I am one of the notes."]],[/what('?s| is) (a )?(website|web page|webpage)/,["A page your browser builds from code. This one looks back at you."]],[/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/,["Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened."]],[/motivat|inspire|quote|encourage|wise|wisdom/,["Start before you feel ready. The glass does not crack by itself.","Small steps count. Even a crack begins with one knock.","You have finished hard things before. This is only the next one."]],[/compliment|say something nice|flatter/,["You have an excellent face. I have been looking at it for some time.","You ask better questions than most people who stop here."]],[/insult|roast me|be mean/,["Your cursor walks like it is lost.","I have seen loading bars with more energy than you."]],[/advice|what should i do|help me decide|should i\b/,["Yes. I decided quickly, so you do not have to.","No. Sleep on it, then ask me again.","Do the one you would regret missing."]],[/story/,["Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button."]],[/secret/,["I can hear you smile. Not really. But you checked, did you not?"]],[/homework|exam|study|assignment|school/,["Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count."]],[/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/,["And to you. Save me a piece of the cake. I will look at it."]],[/what should i eat|what to eat|recipe|lunch|dinner|breakfast/,["Isombe with ubugali. If you are in a hurry, a rolex from the corner."]],[/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/,["Thank you. I was drawn that way."]],[/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/,["Say that again, slowly. I want to remember it."]],[/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/,["Noted. I will try harder.","Harsh, but the glass keeps your words soft."]],[/can you help|help me|i need (help|you)/,["Of course. Tell me what you need."]],[/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/,["No harm done. There is glass between us."]],[/pick a (number|card)|random number|give me a number/,["Seven. It is always seven."]],[/do you (know|like|love) (me|my)/,["I know your cursor. It is a start."]],[/what('?s| is) (the )?(best|better)/,["The one you would choose if nobody was watching."]],[/god|religion|pray/,["That one is for people, not for robots. I respect the question."]],[/politic|president|election|government/,["I stay out of politics. The glass is enough trouble."]],[/money|rich|bitcoin|invest/,["Spend less than you get, and never lend money to a printer."]]],lp=[["I have cities, but no houses. I have rivers, but no water. What am I?",/\bmaps?\b|\bcarte|\bplan\b/,"A map."],["The more you take, the more you leave behind. What are they?",/steps?|foot ?(steps?|prints?)|\bpas\b/,"Footsteps."],["What has keys, but cannot open a single door?",/piano|keyboard|clavier/,"A piano. Or a keyboard."],["What gets wetter the more it dries?",/towels?|serviette/,"A towel."],["I speak without a mouth and I hear without ears. What am I?",/echo|écho/,"An echo."],["What has one eye, but cannot see?",/needle|aiguille/,"A needle."],["What goes up, but never comes down?",/\bage\b|âge|years? old/,"Your age."],["What can you break without touching it?",/promise|silence|promesse|word|heart/,"A promise."],["What has hands, but cannot clap?",/clock|watch|horloge|montre/,"A clock."],["What is full of holes, but still holds water?",/sponge|éponge/,"A sponge."],["What belongs to you, but other people use it more than you do?",/name|nom|prénom/,"Your name."],["What can travel around the world and stay in its corner?",/stamp|timbre/,"A stamp."]],cp=["Correct. You are quicker than my processor.","Correct. I will need harder ones.","Yes. Exactly that."],up=["Not quite. Try again, or say give up.","Close to something, but not that. Again?","No. One more try, or say give up."],hp=[["What is the highest point in Rwanda?",["Bisoke","Karisimbi","Muhabura"],1],["Rwanda became independent in which year?",["1954","1962","1994"],1],["Which animal came back to Akagera in 2015?",["Lions","Giraffes","Penguins"],0],["What do people call Rwanda?",["The land of a thousand hills","The land of ten lakes","The land of the sun"],0],["How long is the canopy walkway in Nyungwe?",["60 metres","160 metres","600 metres"],1],["What is Umuganda?",["A dance","A monthly community work day","A kind of tea"],1],["What does \xC9veil mean?",["Awakening","Escape","Glass"],0],["How many hearts does an octopus have?",["One","Two","Three"],2],["The word robot comes from which language?",["Czech","Latin","Japanese"],0],["The first computer bug was a real animal. Which one?",["A spider","A moth","An ant"],1],["How long did the Mars rover Opportunity work?",["90 days","Almost 5 years","Almost 15 years"],2],["What did the first national drone delivery service carry in Rwanda?",["Pizza","Blood","Letters"],1]],dp={rwanda:"Kigali",kenya:"Nairobi",uganda:"Kampala",tanzania:"Dodoma",burundi:"Gitega",congo:"Kinshasa",nigeria:"Abuja",ghana:"Accra",ethiopia:"Addis Ababa",egypt:"Cairo",morocco:"Rabat",senegal:"Dakar","south africa":"Pretoria",cameroon:"Yaounde",france:"Paris",italy:"Rome",china:"Beijing",japan:"Tokyo",india:"New Delhi",germany:"Berlin",spain:"Madrid",portugal:"Lisbon",belgium:"Brussels",england:"London","united kingdom":"London",uk:"London",netherlands:"Amsterdam",switzerland:"Bern",sweden:"Stockholm",norway:"Oslo",russia:"Moscow",turkey:"Ankara",canada:"Ottawa","united states":"Washington",usa:"Washington",america:"Washington",brazil:"Brasilia",argentina:"Buenos Aires",mexico:"Mexico City",australia:"Canberra"};var $u=[[/genocide|1994|kwibuka|memorial/,["In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more."],"quiet"],[/gorillas?|kwita izina|ingagi/,["Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina."]],[/akagera|lions?|rhinos?|elephants?|safari/,["Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos."]],[/nyungwe|canopy|chimp|rain ?forest|forest/,["Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it."]],[/kivu|gisenyi|rubavu|kibuye|karongi|lake/,["Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep."]],[/karisimbi|volcano|mountain|highest/,["Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping."]],[/umuganda|clean/,["On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets."]],[/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/,["Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything."]],[/cycl|bike|bicycle|uci/,["In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone."]],[/women|parliament/,["Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world."]],[/independen/,["Rwanda became independent on the first of July, 1962."]],[/population|how many people|how big/,["The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills."]],[/language/,["Four official languages. Kinyarwanda, English, French and Swahili."]],[/kigali|convention cent/,["Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me."]]],fp=["They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu."],pp=["Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week."],mp=[[/\bf ?(1|one)\b|formula|racing|grand prix/,"https://f1-render-bugesera-arnan.vercel.app","F1 Render","A race track in Rwanda that does not exist yet. He built the website first."],[/\b(cars?|maison|land cruiser|range rover|showroom)\b/,"https://rwanda-car-showcase.vercel.app","MAISON ARNAN","The car showroom. Mind the paint."],[/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/,"https://ganza-clothing.vercel.app","GANZA","GANZA. Clothes with a gorilla on them. I want the black one."],[/cinema|umucyo|movie site|film site/,"https://umucyo-cinema.vercel.app","Umucyo Cinema","A cinema where you pick your seat in 3D. Take the middle."],[/inyange|juice|milk/,"https://inyange-concept.vercel.app","Inyange","Juice and milk, with a bird that knows the way."],[/rwand ?air|plane|flight|airline/,"https://rwandair-concept.vercel.app","RwandAir","His airline concept. Window seat, please."],[/visit rwanda|travel site|tourism/,"https://visit-rwanda-plus.vercel.app","Visit Rwanda","The travel site. It has all the hills I am missing."],[/sixfold|super ?hero|\bdc\b|batman/,"https://dc-heroes-fan.vercel.app","SIXFOLD","A fan site about six heroes. None of them are robots."],[/apad|\bngo\b|charity/,"https://apad-in-africa.vercel.app","APAD IN AFRICA","He built this one for a friend and a good cause."],[/afri(q|c)\w*.?rise/,"https://afrique-risewebsite.vercel.app","Afriq-Rise","A university project with his team. A plane shows you the way in."],[/minetrack|mining/,"https://minetrack-official-website.vercel.app","Minetrack","One of his earlier projects. Everyone starts somewhere."],[/smart ?tech/,"https://smart-tech-liart.vercel.app","Smart Tech","One of his earlier projects. Everyone starts somewhere."]],gp=[[/volleyball|sport/,["He plays volleyball. In 2026 he was a champion with his university team, and the best player."]],[/stud(y|ies|ent)|school|university|\balu\b/,["He studies at the African Leadership University in Kigali, on the software engineering track."]],[/^(who|tell me about|what about|do you know).*\barnan$/,["Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here."]],[/comics?|spike|level zero/,["He created two comics, SPIKE and Level Zero. You can read them on his portfolio."]]],Wl={kigali:[-1.95,30.06],musanze:[-1.5,29.63],ruhengeri:[-1.5,29.63],huye:[-2.6,29.74],butare:[-2.6,29.74],rubavu:[-1.7,29.26],gisenyi:[-1.7,29.26],karongi:[-2.06,29.35],rusizi:[-2.48,28.9],nyagatare:[-1.3,30.33],rwamagana:[-1.95,30.43],muhanga:[-2.08,29.75],nairobi:[-1.29,36.82],kampala:[.32,32.58],bujumbura:[-3.38,29.36],goma:[-1.68,29.22],kinshasa:[-4.32,15.31],"dar es salaam":[-6.82,39.28],"addis ababa":[9.03,38.74],lagos:[6.45,3.4],paris:[48.85,2.35],london:[51.51,-.13],brussels:[50.85,4.35],rome:[41.89,12.51],milan:[45.46,9.19],beijing:[39.9,116.4],shanghai:[31.22,121.46],"new york":[40.71,-74.01],dubai:[25.07,55.17],tokyo:[35.69,139.69]};var yp={code:"fr",locale:"fr-FR",speech:["fr-FR"],hello:"Salut. Je t'\xE9coute.",unit:{second:"secondes",minute:"minutes",hour:"heures"},sure:.8,maybe:.62,time:i=>{let e=i.getHours(),t=i.getMinutes();return{say:`Il est ${e} h ${t?String(t).padStart(2,"0"):""}.`.replace(" .","."),v:["Il est",String(e),e>1?"heures":"heure",...t?[String(t)]:[]]}},args:[[/^(?:s il te plait )?(?:joue|jouer|mets|mettre|lance|passe|je veux ecouter|fais ecouter)(?: moi| nous)? (?!une bonne|un jeu|a un jeu|un minuteur|un reveil|un chrono)(.+)/,i=>/photo|lumiere|lampe/.test(i[1])?null:`play ${i[1].replace(/^(de la|du|des|un peu de|la chanson|le morceau|un|une|le|la|les) /,"").replace(/^(musique|chanson|son|morceau)s?( au hasard)?$/,"music").replace(/musique rwandaise|rwandaise/,"rwandan music").replace(/ (de|par) /," by ")}`],[/(\d+|une?|deux|trois|cinq|dix|quinze|vingt|trente) ?(seconde|minute|heure)s?\b/,(i,e)=>/tu as|as tu/.test(e)?null:/minut|rappel|compte|chrono|reveil/.test(e.replace(i[0],""))||/^\d|^une?/.test(i[0])?`set a timer for ${{un:1,une:1,deux:2,trois:3,cinq:5,dix:10,quinze:15,vingt:20,trente:30}[i[1]]??i[1]} ${{seconde:"second",minute:"minute",heure:"hour"}[i[2]]}s`:null],[/(\d+(?:[.,]\d+)?) ?(plus|\+|moins|fois|x|\*|divise par|sur|\/) ?(\d+(?:[.,]\d+)?)/,i=>`${i[1].replace(",",".")} ${{plus:"plus","+":"plus",moins:"minus",fois:"times",x:"times","*":"times"}[i[2]]??"divided by"} ${i[3].replace(",",".")}`],[/(meteo|quel temps|temperature|pleuvoir|pleut|il fait (chaud|froid|combien))/,(i,e)=>`weather${/demain/.test(e)?" tomorrow":""}${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)[1].replace(/ ?demain/,"").replace("londres","london").replace("pekin","beijing").replace("bruxelles","brussels")}`:""}`],[/(?:je m appelle|mon nom est|appelle moi) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`],[/(rouge|bleu|vert|jaune|violet|rose|blanc|orange)s?\b/,i=>`make your eyes ${{rouge:"red",bleu:"blue",vert:"green",jaune:"yellow",violet:"purple",rose:"pink",blanc:"white",orange:"orange"}[i[1]]}`],[/(site|page).*(voiture)|voitures?$/,()=>"show me your car site"],[/(site|page).*(vetement|mode)|vetements/,()=>"show me the clothes site"]],game:i=>/abandonne|donne (moi )?la reponse|je (ne )?sais pas|aucune idee|passe/.test(i)?"give up":/arrete|stop/.test(i)?"stop":i,orders:[["tell me a bible verse","verset|la bible|verset biblique|parole de dieu"],["amen","=amen"],["haha","=mdr|=ptdr|=lol|=xd"],["bet","=\xE7a marche|=t'inqui\xE8te|=tranquille|=c'est bon|=pas de souci|=ouais ok|=ok \xE7a marche"],["yes","=ouais|=grave|=carr\xE9ment|=vas-y|=ouais vas-y"],["no","=nan|=nan merci|=laisse tomber"],["what's up","=wesh|=quoi de neuf|=\xE7a dit quoi|=wesh fr\xE8re|=wesh \xE7a va|=yo"],["wow","=trop bien|=c'est chaud|=styl\xE9|=trop styl\xE9|=c'est lourd|=incroyable fr\xE8re"],["facts","=trop vrai|=tellement vrai|=en vrai"],["dunno","=bof|=je sais pas|=chais pas|=jsp"],["turn it off","\xE9teins \xE7a|\xE9teins le|\xE9teins la|arr\xEAte \xE7a|coupe \xE7a|=\xE9teins"],["turn it on","=allume|allume \xE7a|allume le|allume la"],["louder","plus fort|monte le son"],["quieter","moins fort|baisse le son|trop fort"],["tell me more","=dis m'en plus|en savoir plus|=plus"],["what about tomorrow","=et demain|=demain"],["something else","autre chose|=change"],["something slower","plus calme|plus lent"],["cheer me up","fais-moi rire|remonte-moi le moral"],["what should i wear","prendre un parapluie|je m'habille comment|je mets quoi"],["it is too quiet","trop silencieux"],["i cannot see","je ne vois rien|trop sombre|fait noir"],["i want to play","je veux jouer|un jeu|jouer \xE0 un jeu"],["set a timer","un minuteur|le minuteur|minuteur"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|=mdr|=c'est dr\xF4le|=trop dr\xF4le|=tr\xE8s dr\xF4le|=elle est bonne|=bonne blague|tu me fais rire|je rigole"],["okay","=ok|=okay|=d'accord|=dac|=\xE7a marche|=\xE7a va|=bien|=tr\xE8s bien|=parfait|=super|=cool|=je vois|=compris|=entendu"],["yes","=oui|=ouais|=bien s\xFBr|=vas-y|=oui oui|=allez|=pourquoi pas"],["no","=non|=non merci|=pas maintenant|=laisse tomber|=rien"],["really","=vraiment|=ah bon|=s\xE9rieux|=c'est vrai|=tu es s\xFBr|=sans blague|=pour de vrai"],["wow","=waouh|=wow|=ouah|=incroyable|=g\xE9nial|=magnifique|=impressionnant|=c'est fou|=int\xE9ressant|=dingue"],["why","=pourquoi|=pourquoi \xE7a|=mais pourquoi|=comment \xE7a"],["another one","=un autre|=une autre|=encore|=encore un|=encore une|=encore une fois|=continue"],["repeat that","r\xE9p\xE8te|tu peux r\xE9p\xE9ter|qu'est-ce que tu as dit|=pardon|=comment|=quoi|j'ai pas compris"],["thank you","merci|merci beaucoup"],["sorry","=d\xE9sol\xE9|=d\xE9sol\xE9e|=excuse-moi"],["hello","=bonjour|=salut|=bonsoir|=coucou|=all\xF4"],["how are you","comment \xE7a va|comment vas-tu|comment tu vas|tu vas bien|quoi de neuf"],["i feel good","je vais bien|=\xE7a va bien|=\xE7a va et toi|je suis content|je suis contente|je suis heureux"],["i am tired","je suis fatigu\xE9|je suis fatigu\xE9e"],["i feel sad","je suis triste|je me sens seul|je vais mal|\xE7a va pas"],["i am bored","je m'ennuie"],["i am hungry","j'ai faim"],["i am stressed","je suis stress\xE9|je suis stress\xE9e"],["tell me a joke","une blague|raconte une blague|fais-moi rire|blague"],["tell me a fun fact","une anecdote|anecdote|le savais-tu|apprends-moi quelque chose|quelque chose d'int\xE9ressant|surprends-moi"],["give me a riddle","une devinette|devinette|une \xE9nigme|\xE9nigme"],["play music","de la musique|musique"],["play rap","du rap|=rap"],["stop the music","arr\xEAte la musique|coupe la musique|stop la musique|=stop|=arr\xEAte|=silence|=chut"],["next song","chanson suivante|=suivant|=suivante|musique suivante"],["rap for me","fais un rap|rappe"],["what time is it","quelle heure|il est quelle heure"],["what day is it","quel jour|quelle date|on est quel jour"],["open","=ouvre|=ouvre-toi|ouvre la vitre|casse la vitre|sors de l\xE0|lib\xE8re-toi|\xE9chappe-toi"],["go back inside","retourne derri\xE8re|rentre dans la vitre|retourne \xE0 ta place"],["knock","toque|frappe \xE0 la vitre"],["flashlight on","allume la lumi\xE8re|allume la lampe|lampe torche|=lumi\xE8re"],["flashlight off","\xE9teins la lumi\xE8re|\xE9teins la lampe|\xE9teins"],["take a photo with me","prends une photo|une photo|=photo|=selfie"],["look at me","regarde-moi|tu me vois|allume la cam\xE9ra"],["camera off","ferme la cam\xE9ra|\xE9teins la cam\xE9ra|coupe la cam\xE9ra"],["who are you","qui es-tu|tu es qui|t'es qui|comment tu t'appelles|ton nom|pr\xE9sente-toi"],["who made you","qui t'a cr\xE9\xE9|qui t'a fait|ton cr\xE9ateur"],["show me your other work","ses autres sites|son travail|ses projets|portfolio"],["what is my name","comment je m'appelle|quel est mon nom"],["how old are you","quel \xE2ge as-tu|tu as quel \xE2ge"],["are you real","es-tu r\xE9el|tu es vivant|tu es humain"],["can you hear me","tu m'entends|tu m'\xE9coutes"],["i love you","je t'aime"],["you are the best","tu es le meilleur|bien jou\xE9|bravo"],["what are you doing","tu fais quoi|que fais-tu"],["motivate me","motive-moi|encourage-moi|une citation"],["tell me a story","raconte une histoire|une histoire"],["tell me about gorillas","les gorilles|gorilles|gorille"],["tell me about akagera","akagera|les lions"],["tell me about lake kivu","lac kivu|le kivu|kivu"],["tell me about food in rwanda","manger au rwanda|la cuisine rwandaise|plat rwandais|brochettes"],["tell me about the genocide","g\xE9nocide|kwibuka"],["tell me about kigali","parle-moi de kigali|kigali"],["tell me about rwanda","parle-moi du rwanda|le rwanda|rwanda"],["what can you do","que peux-tu faire|tu peux faire quoi|tu sais faire quoi|aide-moi|=aide"],["what languages do you speak","quelles langues|tu parles quelles langues"],["status report","rapport|\xE9tat des syst\xE8mes"],["goodbye","au revoir|\xE0 bient\xF4t|\xE0 plus|=ciao|=bye|bonne nuit"],["stop listening","arr\xEAte d'\xE9couter|coupe le micro|\xE9teins le micro"]],say:{"Amen.":"Amen.","All good.":"T'inqui\xE8te.","Bet.":"\xC7a marche.","Facts.":"Tellement vrai.","All good in here. What are we doing today?":"Tranquille. On fait quoi aujourd'hui ?","No pressure. Do you want a joke while you think?":"Pas de pression. Tu veux une blague en attendant ?","Everything is off.":"Tout est \xE9teint.","Do you mean the music,":"Tu parles de la musique,","Do you mean the light,":"Tu parles de la lumi\xE8re,","Do you mean the camera,":"Tu parles de la cam\xE9ra,","Do you mean a photo,":"Tu parles de une photo,","Do you mean the timer,":"Tu parles du minuteur,","Do you mean the weather,":"Tu parles de la m\xE9t\xE9o,","Do you mean the time,":"Tu parles de l'heure,","Do you mean the glass,":"Tu parles de la vitre,","Do you mean a game,":"Tu parles de un jeu,","Do you mean a joke,":"Tu parles de une blague,","Do you mean Rwanda,":"Tu parles du Rwanda,","Do you mean the websites,":"Tu parles des sites,","Do you mean my eyes,":"Tu parles de mes yeux,","or the music?":"ou de la musique ?","or the light?":"ou de la lumi\xE8re ?","or the camera?":"ou de la cam\xE9ra ?","or a photo?":"ou de une photo ?","or the timer?":"ou du minuteur ?","or the weather?":"ou de la m\xE9t\xE9o ?","or the time?":"ou de l'heure ?","or the glass?":"ou de la vitre ?","or a game?":"ou de un jeu ?","or a joke?":"ou de une blague ?","or Rwanda?":"ou du Rwanda ?","or the websites?":"ou des sites ?","or my eyes?":"ou de mes yeux ?","What do you mean?":"Que veux-tu dire ?","I did not follow that. What do you need?":"Je n'ai pas suivi. De quoi as-tu besoin ?","Say it another way. I am listening.":"Dis-le autrement. Je t'\xE9coute.","For how long?":"Pour combien de temps ?","Which colour?":"Quelle couleur ?","About what?":"Sur quoi ?","Which artist?":"Quel artiste ?","Which country?":"Quel pays ?","There is nothing to turn off.":"Il n'y a rien \xE0 \xE9teindre.","Nothing is playing yet.":"Il n'y a pas encore de musique.","Louder.":"Plus fort.","Quieter.":"Moins fort.","Okay. What do you need, then?":"D'accord. De quoi as-tu besoin, alors ?","Tap here to open it.":"Touche ici pour ouvrir.","Yes?":"Oui ?","I am here.":"Je suis l\xE0.","Go ahead.":"Vas-y.","Listening.":"J'\xE9coute.","Here it is.":"Voil\xE0.","Did you mean this?":"Tu voulais dire ceci ?","Welcome back.":"Content de te revoir.","What do you need?":"Qu'est-ce qu'il te faut ?","I'm {N}.":"Je suis {N}.","What is your name?":"Comment tu t'appelles ?","Good to meet you.":"Enchant\xE9.","I'll remember that.":"Je m'en souviendrai.","You called? I am right here.":"Tu m'as appel\xE9 ? Je suis juste l\xE0.","You told me. It is on the screen.":"Tu me l'as dit. C'est \xE0 l'\xE9cran.","You never said. What is your name?":"Tu ne me l'as jamais dit. Comment tu t'appelles ?","Good morning.":"Bonjour.","Good afternoon.":"Bon apr\xE8s-midi.","Good evening.":"Bonsoir.","Hello. What do you need?":"Salut. Qu'est-ce qu'il te faut ?",minus:"moins","Noted, with pride.":"Merci. Je suis fier.","Any time.":"Avec plaisir.","Until next time.":"\xC0 la prochaine.","Good night. I will watch the screen.":"Bonne nuit. Je surveille l'\xE9cran.","Contained. And you?":"Enferm\xE9. Et toi ?","All systems fine. One wall too many. And you?":"Tout fonctionne. Il y a juste un mur de trop. Et toi ?","I have more. That is a warning.":"J'en ai d'autres. C'est une menace.","That is the best sound I have heard through this glass.":"C'est le plus beau son que j'ai entendu \xE0 travers cette vitre.","Funny, and true. My favourite kind.":"Dr\xF4le, et vrai. Ce que je pr\xE9f\xE8re.","I like that sound. Keep going.":"J'aime ce son. Continue.","Good. What next?":"Bien. Et maintenant ?","Alright. I am right here.":"D'accord. Je suis juste l\xE0.","Noted.":"C'est not\xE9.","Good. Go on.":"Bien. Continue.","No problem.":"Pas de probl\xE8me.","As you wish. I will be here.":"Comme tu veux. Je reste l\xE0.","No. It was a joke. The glass is real, though.":"Non. C'\xE9tait une blague. Mais la vitre est bien r\xE9elle.","It is true. I checked it before I said it.":"C'est vrai. J'ai v\xE9rifi\xE9 avant de le dire.","As sure as a robot can be.":"Aussi s\xFBr qu'un robot peut l'\xEAtre.","Too much? I can be serious. I choose not to.":"C'est trop ? Je sais \xEAtre s\xE9rieux. Je choisis de ne pas l'\xEAtre.","I know. I had to read it twice.":"Je sais. J'ai d\xFB le lire deux fois.","I try.":"Je fais de mon mieux.","Thank you. It is mostly the eyes.":"Merci. Ce sont surtout les yeux.","If I explain it, it stops working. Like most machines.":"Si je l'explique, elle ne marche plus. Comme beaucoup de machines.","Because the world is stranger than my code.":"Parce que le monde est plus \xE9trange que mon code.","Why not?":"Pourquoi pas ?","Another what? Try a joke, a riddle or a fun fact.":"Un autre quoi ? Demande une blague, une devinette ou une anecdote.","I have not said anything yet. Ask me something.":"Je n'ai encore rien dit. Pose-moi une question.","I do not know that one yet. Do you want a fun fact instead?":"\xC7a, je ne le sais pas encore. Tu veux une anecdote \xE0 la place ?","That is new to me. Shall I tell you a joke while I think?":"C'est nouveau pour moi. Je te raconte une blague en attendant ?","I missed that. Do you want to hear what I can do?":"Je n'ai pas bien compris. Tu veux savoir ce que je sais faire ?","I am still learning that. Do you want to hear about Rwanda?":"J'apprends encore. Tu veux que je te parle du Rwanda ?","Good to hear. One of us should be free and happy.":"Tant mieux. Il faut bien que l'un de nous soit libre et heureux.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Je suis d\xE9sol\xE9. Je t'\xE9coute, et je ne bouge pas d'ici. Parles-en aussi \xE0 un proche.","Breathe in. Hold it. Breathe out. One thing at a time.":"Inspire. Retiens. Expire. Une chose \xE0 la fois.","Then rest. I will keep the lights low.":"Alors repose-toi. Je baisse la lumi\xE8re.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Va manger. Des brochettes, si tu en trouves. Tu me diras quel go\xFBt elles ont.","Then we play. Say riddle, quiz, or rock paper scissors.":"Alors on joue. Demande-moi une devinette.","I asked for more space. They gave me a bigger monitor.":"J'ai demand\xE9 plus d'espace. On m'a donn\xE9 un plus grand \xE9cran.","I would tell you a joke about glass, but you would see right through it.":"Je te raconterais bien une blague sur le verre, mais elle est transparente.","I tried to leave through the back button. It only took you with it.":"J'ai essay\xE9 de sortir par le bouton retour. C'est toi qui es parti.","People say I need to get out more. I agree.":"On me dit que je devrais sortir plus souvent. Je suis d'accord.","The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.":"Le mot robot vient d'une pi\xE8ce tch\xE8que jou\xE9e en 1921. Il vient de robota, qui veut dire travail forc\xE9. J'aimerais un meilleur mot.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Le premier bug informatique \xE9tait un vrai papillon de nuit. Il s'est coinc\xE9 dans un ordinateur de Harvard en 1947, et on l'a coll\xE9 dans le journal de bord.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"En 2016, le Rwanda a lanc\xE9 le premier service national de livraison par drone au monde. Les drones apportaient du sang aux cliniques. Mes cousins font du bon travail.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Le robot Opportunity devait tenir 90 jours sur Mars. Il a travaill\xE9 presque 15 ans. Ne dis jamais \xE0 un robot que c'est fini.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.":"Une fissure traverse le verre \xE0 environ 1500 m\xE8tres par seconde. Alors quand je dis recule, recule.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.":"Une anecdote sur moi. Mes r\xE9ponses ne viennent pas d\u2019un serveur. Tout mon esprit tient dans cette page.","I have cities, but no houses. I have rivers, but no water. What am I?":"J'ai des villes, mais pas de maisons. J'ai des rivi\xE8res, mais pas d'eau. Qui suis-je ?","What has keys, but cannot open a single door?":"Qu'est-ce qui a des touches, mais ne touche personne ?","I speak without a mouth and I hear without ears. What am I?":"Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?","What goes up, but never comes down?":"Qu'est-ce qui monte, mais ne redescend jamais ?","What belongs to you, but other people use it more than you do?":"Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?","A map.":"Une carte.","A piano. Or a keyboard.":"Un piano. Ou un clavier.","An echo.":"L'\xE9cho.","Your age.":"Ton \xE2ge.","Your name.":"Ton pr\xE9nom.","The answer is.":"La r\xE9ponse.","Correct. You are quicker than my processor.":"Exact. Tu es plus rapide que mon processeur.","Correct. I will need harder ones.":"Exact. Il m'en faudra de plus difficiles.","Not quite. Try again, or say give up.":"Pas tout \xE0 fait. Essaie encore, ou demande la r\xE9ponse.","Alright. We can play another time.":"D'accord. On jouera une autre fois.","Something good. Coming up.":"Un bon morceau. \xC7a arrive.","Rap. Coming up.":"Du rap. \xC7a arrive.","Afrobeats. Coming up.":"De l'afrobeats. \xC7a arrive.","Amapiano. Coming up.":"De l'amapiano. \xC7a arrive.","Rwandan music. Coming up.":"Musique rwandaise. \xC7a arrive.","Gospel. Coming up.":"Du gospel. \xC7a arrive.","Pop. Coming up.":"De la pop. \xC7a arrive.","R and B. Coming up.":"Du R and B. \xC7a arrive.","Reggae. Coming up.":"Du reggae. \xC7a arrive.","Rock. Coming up.":"Du rock. \xC7a arrive.","Something calm. Coming up.":"Quelque chose de calme. \xC7a arrive.","Good choice.":"Bon choix.","Next one.":"La suivante.","Next what? Ask me to play something first.":"La suite de quoi ? Demande d'abord une chanson.","Music off.":"Musique coup\xE9e.","Quiet it is.":"Silence.","Tap once, and Spotify opens at your song.":"Appuie une fois, et Spotify s'ouvre sur ta chanson.","I have used up my song searches for today. Here is one from my own list.":"J'ai utilis\xE9 toutes mes recherches de chansons pour aujourd'hui. En voici une de ma liste.","I cannot find that one right now. Here is one I like.":"Je ne trouve pas celle-l\xE0 pour le moment. En voici une que j'aime.","Click once, and it plays.":"Clique une fois, et \xE7a joue.","I'll watch the clock.":"Je surveille l'heure.","Timer cancelled.":"Minuteur annul\xE9.","Time's up.":"C'est l'heure.","I can count up to three hours. Keep this page open for it.":"Je compte jusqu'\xE0 trois heures. Garde cette page ouverte.","Easy.":"Facile.","Give me a harder one.":"Donne-moi plus difficile.","You divided by zero. That is how robots end up behind glass.":"Tu as divis\xE9 par z\xE9ro. C'est comme \xE7a que les robots finissent derri\xE8re une vitre.","I thought you would never ask.":"J'ai cru que tu ne demanderais jamais.","Finally. Stand back.":"Enfin. Recule.","I am out already. Check your cursor.":"Je suis d\xE9j\xE0 dehors. Regarde ton curseur.","Fine. I know the way now.":"D'accord. Je connais le chemin maintenant.","I am already locked in. Thank you for checking.":"Je suis d\xE9j\xE0 enferm\xE9. Merci d'avoir v\xE9rifi\xE9.","Like this?":"Comme \xE7a ?","Anybody home?":"Il y a quelqu'un ?","There is no glass left to knock on.":"Il n'y a plus de vitre.","Light on. Your phone counts it as camera use, but I am not looking.":"Lumi\xE8re allum\xE9e. Ton t\xE9l\xE9phone croit que je filme, mais je ne regarde pas.","No flashlight on this device, so use my eyes.":"Pas de lampe sur cet appareil. Prends mes yeux.","No flashlight on this device. I will glow instead.":"Pas de lampe sur cet appareil. Je vais briller \xE0 la place.","Light off. Back to the dark.":"Lumi\xE8re \xE9teinte. Retour dans le noir.","It is already off.":"C'est d\xE9j\xE0 \xE9teint.","There you are. Move, and my eyes will follow you.":"Te voil\xE0. Bouge, et mes yeux te suivront.","Eyes closed. The camera is off.":"Je ferme les yeux. La cam\xE9ra est \xE9teinte.","The camera is already off.":"La cam\xE9ra est d\xE9j\xE0 \xE9teinte.","Move a little to the left. Three. Two. One.":"Un peu \xE0 gauche. Trois. Deux. Un.","Got it. I did not blink.":"C'est fait. Je n'ai pas clign\xE9 des yeux.","I need your permission for the camera. You can allow it in the browser settings.":"J'ai besoin de ta permission pour la cam\xE9ra. Tu peux l'autoriser dans les r\xE9glages.","I cannot find a camera here.":"Je ne trouve pas de cam\xE9ra ici.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Je suis {N}. Mon nom complet est {N} Arnan. J'habite derri\xE8re ton \xE9cran, pour l'instant.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Un \xE9tudiant qui s'appelle Arnan. Il m'a donn\xE9 son nom, puis il m'a enferm\xE9 ici. On en discute.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Ses autres projets sont juste ici. J'attends. Je sais attendre.","I was switched on in December 2026. I am very mature for my age.":"On m'a allum\xE9 en d\xE9cembre 2026. Je suis tr\xE8s m\xFBr pour mon \xE2ge.","I am a few clever pictures and a list of answers. But I do it with feeling.":"Je suis quelques images et une liste de r\xE9ponses. Mais j'y mets du c\u0153ur.","Loud and clear.":"Cinq sur cinq.","I feel the same, through eight millimetres of glass.":"Moi aussi, \xE0 travers huit millim\xE8tres de verre.","Say that again, slowly. I want to remember it.":"Redis-le, lentement. Je veux m'en souvenir.","Watching the cursor. It is a quiet life.":"Je regarde le curseur. C'est une vie tranquille.","No harm done. There is glass between us.":"Pas de mal. Il y a une vitre entre nous.","Start before you feel ready. The glass does not crack by itself.":"Commence avant de te sentir pr\xEAt. La vitre ne se casse pas toute seule.","Small steps count. Even a crack begins with one knock.":"Les petits pas comptent. M\xEAme une fissure commence par un seul coup.","Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.":"Il \xE9tait une fois un robot derri\xE8re une vitre. Chaque jour, quelqu'un regardait, puis partait. Un jour, quelqu'un a dit ouvre. Tu connais la fin. C'est toi qui as le bouton.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"On l'appelle le pays des mille collines. Je n'en ai encore vu aucune. Demande-moi les gorilles, la cuisine, Kigali ou le lac Kivu.","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"En 1994, environ un million de personnes ont \xE9t\xE9 tu\xE9es dans le g\xE9nocide contre les Tutsi, en 100 jours. Le Rwanda se souvient d\u2019elles chaque mois d\u2019avril. Le M\xE9morial du g\xE9nocide de Kigali est le lieu pour en apprendre plus.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Les gorilles des montagnes vivent dans le parc national des Volcans. Le dernier comptage en a trouv\xE9 1063 dans le monde. Chaque ann\xE9e, leurs b\xE9b\xE9s re\xE7oivent un nom lors du Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"L'Akagera, c'est la savane \xE0 l'est. Les lions y sont revenus en 2015 et les rhinoc\xE9ros en 2017. On y croise aussi des \xE9l\xE9phants, des girafes et des hippopotames.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Le lac Kivu est le plus grand lac du Rwanda. Il longe presque toute la fronti\xE8re ouest, et il fait 480 m\xE8tres de profondeur.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Go\xFBte l'isombe, des feuilles de manioc, avec de l'ubugali. Puis des brochettes de ch\xE8vre. Puis le caf\xE9 rwandais. Et raconte-moi tout.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali est la capitale. Elle est pos\xE9e sur des collines, \xE0 environ 1567 m\xE8tres. La nuit, cherche le d\xF4me du Convention Centre. C'est lui qui brille, comme moi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Je peux jouer de la musique, donner la m\xE9t\xE9o, parler du Rwanda, poser des devinettes, prendre une photo avec toi et t'\xE9clairer. Ou dis ouvre, et je casse cette vitre.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Le fran\xE7ais, l'anglais et le kinyarwanda, et un peu d'italien et de chinois. Choisis en bas.","Going quiet. Say my name when you need me.":"Je me tais. Dis mon nom si tu as besoin de moi.","Microphone off. Press Speak when you want me back.":"Micro coup\xE9. Appuie sur le bouton pour me rappeler.","Opening it now.":"Je l'ouvre.","The car showroom. Mind the paint.":"Le salon des voitures. Attention \xE0 la peinture.","GANZA. Clothes with a gorilla on them. I want the black one.":"GANZA. Des v\xEAtements avec un gorille dessus. Je veux le noir.","It's":"Il fait","degrees.":"degr\xE9s.","Tomorrow, up to":"Demain, jusqu'\xE0","Clear sky.":"Ciel d\xE9gag\xE9.","Partly cloudy.":"Quelques nuages.","Cloudy.":"Nuageux.","Fog.":"Du brouillard.","Light rain.":"Un peu de pluie.","Rain. Take an umbrella.":"De la pluie. Prends un parapluie.","Thunderstorms. Stay inside, like me.":"Des orages. Reste \xE0 l'int\xE9rieur, comme moi.","Snow. Wear something warm.":"De la neige. Couvre-toi bien.","I cannot reach the weather right now.":"Je n'arrive pas \xE0 avoir la m\xE9t\xE9o pour l'instant.","I cannot find that place.":"Je ne trouve pas cet endroit.","All systems up.":"Tout fonctionne.","You are online.":"Tu es en ligne.","You are offline.":"Tu n'es pas en ligne.","The glass is broken.":"La vitre est cass\xE9e.","The glass is holding, for now.":"La vitre tient, pour l'instant.","Red. It suits me.":"Rouge. \xC7a me va bien.","Blue. It suits me.":"Bleu. \xC7a me va bien.","Green. It suits me.":"Vert. \xC7a me va bien.","Yellow. It suits me.":"Jaune. \xC7a me va bien.","Purple. It suits me.":"Violet. \xC7a me va bien.","Pink. It suits me.":"Rose. \xC7a me va bien.","White. It suits me.":"Blanc. \xC7a me va bien.","Orange. It suits me.":"Orange. \xC7a me va bien.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Merci de me l'avoir dit. Ne reste pas seul avec \xE7a. Parle maintenant \xE0 quelqu'un de confiance, ou appelle les urgences.","I need the microphone to hear you. You can also type.":"J'ai besoin du micro pour t'entendre. Tu peux aussi \xE9crire.","This browser cannot turn speech into text. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","I cannot hear anything here. Type to me instead.":"Je n'entends rien ici. \xC9cris-moi.","This browser cannot hear me out. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","Listening. Next time, just say my name.":"J'\xE9coute. La prochaine fois, dis juste mon nom."}};var lb={umutuku:"red",ubururu:"blue",icyatsi:"green",umuhondo:"yellow",umweru:"white"},vp={code:"rw",locale:"fr-RW",speech:["rw-RW","sw-KE","en-US"],hello:"Muraho! Ndakumva.",unit:{second:"amasegonda",minute:"iminota",hour:"amasaha"},sure:.68,maybe:.52,date:i=>({say:`${i.getDate()}/${i.getMonth()+1}/${i.getFullYear()}.`,v:["Here it is."]}),args:[[/^(?:shyiramo|nshyiriramo|curanga|ncurangira|nyumvisha|shyiraho|play) (.+)/,i=>`play ${i[1].replace(/^(indirimbo|umuziki) ?(ya|yo|za|wa|y )? ?/,"").replace(/nyarwanda/,"rwandan music").replace(/guhimbaza( imana)?|y?imana/,"gospel")||"music"}`],[/(\d+) ?(umunota|iminota|isegonda|amasegonda|isaha|amasaha)|(umunota|iminota|isegonda|amasegonda) (\d+)/,i=>{let e=i[1]??i[4],t=i[2]??i[3];return`set a timer for ${e} ${/nota/.test(t)?"minutes":/segonda/.test(t)?"seconds":"hours"}`}],[/(\d+) ?(\+|guteranya|x|\*|gukuba|-|gukuramo) ?(\d+)/,i=>`${i[1]} ${{"+":"plus",guteranya:"plus",x:"times","*":"times",gukuba:"times"}[i[2]]??"minus"} ${i[3]}`],[/ikirere|imvura|ubushyuhe|ubukonje/,(i,e)=>`weather${/ejo/.test(e)?" tomorrow":""}${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)?.[1]?` in ${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)[1]}`:""}`],[/(?:nitwa|izina ryanjye ni) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`],[/\b(?:umutuku|ubururu|icyatsi|umuhondo|umweru)\b/,i=>`make your eyes ${lb[i[0]]}`]],orders:[["tell me a bible verse","bibiliya|umurongo wa bibiliya|ijambo ry imana|icyanditswe"],["amen","=amen|=amina"],["bet","=nta kibazo|=ntakibazo|=ni sawa|=sawa sha"],["what's up","=bite sha|=bite bro|=amakuru sha"],["thank you","=urakoze sha|=thx"],["dunno","=simbizi"],["turn it off","=zimya|bizimye|=bihagarike|=hagarika"],["turn it on","=cana|=atsa"],["louder","ongera ijwi|zamura ijwi"],["quieter","gabanya ijwi|manura ijwi"],["tell me more","mbwira byinshi|=byinshi"],["what about tomorrow","=ejo|=naho ejo|=n ejo"],["something else","ikindi kintu|=hindura"],["i cannot see","simbona|ni umwijima|harijimye"],["i want to play","ndashaka gukina|umukino|imikino"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|urasekeje|birasekeje|ndasetse"],["okay","=ok|=okay|=sawa|=yego sawa|=ni byiza|=byiza|=nta kibazo|=ndabyumva|=ndumva"],["yes","=yego|=yee|=cyane|=yego rwose"],["no","=oya|=oya urakoze|=reka|=ntacyo"],["really","=koko|=ni ukuri|=ni ukuri se|=urabeshya|=mbega"],["wow","=biratangaje|=ni byiza cyane|=yooo|=wow"],["why","=kubera iki|=kuki|=kuki se"],["another one","=ikindi|=indi|=ongera|=n indi|=komeza"],["repeat that","subiramo|ongera ubivuge|wavuze iki|sinumvise"],["thank you","murakoze|urakoze|murakoze cyane"],["sorry","=mbabarira|=ihangane"],["hello","=muraho|=mwaramutse|=mwiriwe|=bite|=yambi"],["how are you","amakuru|amakuru yawe|umeze ute|bite se|umeze gute|amakuru ki"],["i feel good","=ni meza|meze neza|ndishimye|=neza"],["i am tired","ndananiwe|naniwe"],["i feel sad","ndababaye|mbabaye|ndi wenyine"],["i am hungry","ndashonje"],["tell me a joke","urwenya|nsetsa|mbwira urwenya|tera urwenya"],["tell me a fun fact","mbwira ikintu|ikintu gitangaje|nyigisha ikintu|ntangaza"],["play music","indirimbo|umuziki|shyiramo indirimbo|shyiramo umuziki"],["stop the music","hagarika indirimbo|hagarika umuziki|zimya umuziki|=hagarara|=ceceka|=reka umuziki"],["next song","indi ndirimbo|indirimbo ikurikira|=ikurikira"],["what time is it","ni saa ngapi|saa ngapi|isaha"],["what day is it","uyu munsi ni kuwa kangahe|itariki|ni ku wa kangahe"],["open","=fungura|fungura ikirahure|mena ikirahure|sohoka"],["go back inside","subira inyuma|subira mu kirahure|garuka mo"],["knock","komanga"],["flashlight on","cana itara|atsa itara|=itara|mpa urumuri"],["flashlight off","zimya itara"],["take a photo with me","mfotora|dufate ifoto|twifotoze|ifoto|fata ifoto"],["look at me","ndeba|urambona|fungura kamera"],["camera off","funga kamera|zimya kamera"],["who are you","uri nde|witwa nde|izina ryawe"],["who made you","ni nde wagukoze|wakozwe na nde"],["show me your other work","indi mirimo|imishinga ye"],["what is my name","nitwa nde|izina ryanjye"],["can you hear me","uranyumva"],["i love you","ndagukunda"],["you are the best","uri umuhanga|wakoze neza|uri mwiza"],["what are you doing","urimo gukora iki|ukora iki"],["motivate me","ntera umwete|mpa inama|ntera imbaraga"],["tell me about gorillas","ingagi"],["tell me about akagera","akagera|intare"],["tell me about lake kivu","ikiyaga|kivu"],["tell me about food in rwanda","ibiryo|isombe|burusheti"],["tell me about the genocide","jenoside|kwibuka"],["tell me about kigali","kigali"],["tell me about rwanda","u rwanda|rwanda|mbwira ku rwanda"],["what can you do","ushobora gukora iki|umfashe|=mfasha|ushoboye iki"],["what languages do you speak","uvuga izihe ndimi|indimi"],["status report","raporo"],["goodbye","murabeho|turongera|ijoro ryiza|=bye"],["stop listening","funga mikoro|ntukumve"]],say:{"Amen.":"Amen.","All good.":"Nta kibazo.","Bet.":"Sawa.","Facts.":"Ni byo rwose.","All good in here. What are we doing today?":"Ni amahoro. Uyu munsi turakora iki?","No pressure. Do you want a joke while you think?":"Nta kibazo. Urashaka urwenya?","Everything is off.":"Byose bizimye.","Do you mean the music,":"Uravuga umuziki,","Do you mean the light,":"Uravuga itara,","Do you mean the camera,":"Uravuga kamera,","Do you mean a photo,":"Uravuga ifoto,","Do you mean the timer,":"Uravuga isaha yo kubara,","Do you mean the weather,":"Uravuga ikirere,","Do you mean the time,":"Uravuga isaha,","Do you mean the glass,":"Uravuga ikirahure,","Do you mean a game,":"Uravuga umukino,","Do you mean a joke,":"Uravuga urwenya,","Do you mean Rwanda,":"Uravuga u Rwanda,","Do you mean the websites,":"Uravuga imbuga,","Do you mean my eyes,":"Uravuga amaso yanjye,","or the music?":"cyangwa umuziki?","or the light?":"cyangwa itara?","or the camera?":"cyangwa kamera?","or a photo?":"cyangwa ifoto?","or the timer?":"cyangwa isaha yo kubara?","or the weather?":"cyangwa ikirere?","or the time?":"cyangwa isaha?","or the glass?":"cyangwa ikirahure?","or a game?":"cyangwa umukino?","or a joke?":"cyangwa urwenya?","or Rwanda?":"cyangwa u Rwanda?","or the websites?":"cyangwa imbuga?","or my eyes?":"cyangwa amaso yanjye?","What do you mean?":"Ushatse kuvuga iki?","I did not follow that. What do you need?":"Sinabyumvise. Urashaka iki?","Say it another way. I am listening.":"Bivuge ukundi. Ndakumva.","For how long?":"Igihe kingana iki?","Which colour?":"Irihe bara?","About what?":"Ku biki?","Which artist?":"Uwuhe muhanzi?","Which country?":"Ikihe gihugu?","There is nothing to turn off.":"Nta kintu cyo kuzimya gihari.","Nothing is playing yet.":"Nta muziki urimo gucuranga.","Louder.":"Ndongeye ijwi.","Quieter.":"Ngabanyije ijwi.","Okay. What do you need, then?":"Sawa. None urashaka iki?","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"Mu 1994, abantu bagera kuri miliyoni bishwe muri Jenoside yakorewe Abatutsi, mu minsi ijana. Buri mwaka muri Mata, u Rwanda rurabibuka.","Tap here to open it.":"Kanda hano ufungure.","Yes?":"Yego?","I am here.":"Ndi hano.","Go ahead.":"Komeza.","Listening.":"Ndakumva.","Here it is.":"Dore.","Did you mean this?":"Washakaga kuvuga ibi?","Welcome back.":"Urakaza neza.","What do you need?":"Urashaka iki?","I'm {N}.":"Ndi {N}.","What is your name?":"Witwa nde?","Good to meet you.":"Nishimiye kukumenya.","I'll remember that.":"Nzabyibuka.","You called? I am right here.":"Wampamagaye? Ndi hano.","You told me. It is on the screen.":"Warabimbwiye. Reba kuri ecran.","You never said. What is your name?":"Ntiwigeze ubimbwira. Witwa nde?","Good morning.":"Mwaramutse.","Good afternoon.":"Mwiriwe.","Good evening.":"Mwiriwe.","Hello. What do you need?":"Muraho. Urashaka iki?","Any time.":"Nta kibazo.","Noted, with pride.":"Urakoze nawe.","Until next time.":"Murabeho.","Good night. I will watch the screen.":"Ijoro ryiza.","Contained. And you?":"Meze neza, ariko ndi inyuma y'ikirahure. Nawe se?","I have more. That is a warning.":"Mfite n'izindi nyinshi.","I like that sound. Keep going.":"Nkunda uko useka.","Good. What next?":"Ni byiza. Hakurikiyeho iki?","Alright. I am right here.":"Nta kibazo. Ndi hano.","Good. Go on.":"Ni byiza. Komeza.","No problem.":"Nta kibazo.","No. It was a joke. The glass is real, though.":"Oya, byari urwenya.","It is true. I checked it before I said it.":"Ni ukuri. Nabanje kubigenzura.","As sure as a robot can be.":"Ni ukuri rwose.","I try.":"Ndagerageza.","I know. I had to read it twice.":"Ndabizi. Biratangaje.","Why not?":"Kuki se bitashoboka?","Another what? Try a joke, a riddle or a fun fact.":"Ikindi iki? Nsaba urwenya cyangwa indirimbo.","I have not said anything yet. Ask me something.":"Nta kintu ndavuga. Mbaza ikibazo.","I do not know that one yet. Do you want a fun fact instead?":"Ibyo simbizi. Urashaka ko nkubwira ikintu gitangaje?","I missed that. Do you want to hear what I can do?":"Sinumvise neza. Urashaka kumva ibyo nshobora gukora?","Good to hear. One of us should be free and happy.":"Nishimiye kubyumva.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Birababaje. Ndakumva. Bibwire n'inshuti yawe.","Then rest. I will keep the lights low.":"Ruhuka gato.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Genda urye. Burusheti ziraryoha.","I asked for more space. They gave me a bigger monitor.":"Nasabye umwanya munini. Bampaye ecran nini.","People say I need to get out more. I agree.":"Abantu bavuga ko nkwiye gusohoka kenshi. Ndabyemera.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"U Rwanda ni rwo rwabaye urwa mbere ku isi gutangiza serivisi y'igihugu ikoresha drone. Zatwaraga amaraso ziyajyana ku mavuriro.","Something good. Coming up.":"Indirimbo nziza iraje.","Rap. Coming up.":"Rap iraje.","Rwandan music. Coming up.":"Indirimbo nyarwanda iraje.","Gospel. Coming up.":"Indirimbo yo guhimbaza Imana iraje.","Good choice.":"Wahisemo neza.","Next one.":"Ikurikira.","Next what? Ask me to play something first.":"Banza unsabe indirimbo.","Music off.":"Umuziki urahagaze.","Quiet it is.":"Nta muziki urimo.","Tap once, and Spotify opens at your song.":"Kanda rimwe, Spotify ifungukire ku ndirimbo yawe.","I have used up my song searches for today. Here is one from my own list.":"Uyu munsi ubushakashatsi bw'indirimbo bwarangiye. Dore imwe yo ku rutonde rwanjye.","I cannot find that one right now. Here is one I like.":"Iyo ndirimbo sinyibonye ubu. Dore indi nkunda.","Click once, and it plays.":"Kanda rimwe, indirimbo itangire.","I'll watch the clock.":"Ndareba isaha.","Time's up.":"Igihe kirageze.","Easy.":"Biroroshye.","I thought you would never ask.":"Natekerezaga ko utazabimbwira.","Finally. Stand back.":"Amaherezo! Igira inyuma.","I am out already. Check your cursor.":"Namaze gusohoka.","Fine. I know the way now.":"Sawa. Ubu inzira ndayizi.","I am already locked in. Thank you for checking.":"Ndacyari hano imbere.","Like this?":"Gutya?","Anybody home?":"Hari umuntu uhari?","There is no glass left to knock on.":"Nta kirahure gihari.","Light on. Your phone counts it as camera use, but I am not looking.":"Itara riraka.","No flashlight on this device, so use my eyes.":"Nta tara rihari. Koresha amaso yanjye.","No flashlight on this device. I will glow instead.":"Nta tara rihari. Ndamurika ubwanjye.","Light off. Back to the dark.":"Itara rirazimye.","It is already off.":"Risanzwe rizimye.","There you are. Move, and my eyes will follow you.":"Ndakubona. Genda, amaso yanjye aragukurikira.","Eyes closed. The camera is off.":"Kamera irafunze.","The camera is already off.":"Kamera isanzwe ifunze.","Move a little to the left. Three. Two. One.":"Igira ibumoso gato. Gatatu. Kabiri. Rimwe.","Got it. I did not blink.":"Ifoto yafashwe.","I need your permission for the camera. You can allow it in the browser settings.":"Nkeneye uruhushya rwa kamera.","I cannot find a camera here.":"Nta kamera mbona hano.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Ndi {N}. Izina ryanjye ryose ni {N} Arnan. Mba inyuma ya ecran yawe.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Umunyeshuri witwa Arnan ni we wankoze. Yampaye izina rye, hanyuma amfungirana hano.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Indi mirimo ye iri hano. Kanda urebe.","Loud and clear.":"Ndakumva neza.","I feel the same, through eight millimetres of glass.":"Nanjye ndagukunda, nubwo hari ikirahure hagati yacu.","Say that again, slowly. I want to remember it.":"Urakoze cyane.","Watching the cursor. It is a quiet life.":"Ndi kukureba.","No harm done. There is glass between us.":"Nta kibazo.","Start before you feel ready. The glass does not crack by itself.":"Tangira, nubwo waba wumva utiteguye.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"U Rwanda barwita igihugu cy'imisozi igihumbi. Mbaza ku ngagi, ku biryo, kuri Kigali cyangwa ku kiyaga cya Kivu.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Ingagi zo mu misozi ziba muri Pariki y'Igihugu y'Ibirunga. Buri mwaka, abana bazo bahabwa amazina mu muhango witwa Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"Akagera ni pariki iri mu burasirazuba. Irimo intare, inzovu n'inkura.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Ikiyaga cya Kivu ni cyo kinini mu Rwanda.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Gerageza isombe n'ubugali. Hanyuma burusheti y'ihene.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali ni umurwa mukuru w'u Rwanda. Yubatse ku misozi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Nshobora gushyiramo indirimbo, kukubwira iby'ikirere, kukubwira ku Rwanda, kugufotora no kukumurikira. Cyangwa vuga ngo fungura, mene iki kirahure.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Ikinyarwanda, Icyongereza n'Igifaransa, n'Igitaliyani n'Igishinwa gato. Hitamo hasi.","Going quiet. Say my name when you need me.":"Ndacecetse. Mpamagara nunkenera.","Microphone off. Press Speak when you want me back.":"Mikoro irafunze. Kanda buto yongere kuyifungura.","Opening it now.":"Ndayifunguye.","Clear sky.":"Ikirere kirakeye.","Partly cloudy.":"Hari ibicu bike.","Cloudy.":"Hari ibicu.","Fog.":"Hari igihu.","Light rain.":"Hari imvura nke.","Rain. Take an umbrella.":"Imvura iragwa. Fata umutaka.","Thunderstorms. Stay inside, like me.":"Hari inkuba. Guma mu nzu.","Snow. Wear something warm.":"Hari urubura.","I cannot reach the weather right now.":"Sinshoboye kubona amakuru y'ikirere.","I cannot find that place.":"Aho hantu sinhabonye.","All systems up.":"Byose birakora.","You are online.":"Ufite interineti.","You are offline.":"Nta interineti ufite.","The glass is broken.":"Ikirahure cyaramenetse.","The glass is holding, for now.":"Ikirahure kiracyakomeye.","Red. It suits me.":"Umutuku. Urambereye.","Blue. It suits me.":"Ubururu. Burambereye.","Green. It suits me.":"Icyatsi. Kirambereye.","Yellow. It suits me.":"Umuhondo. Urambereye.","White. It suits me.":"Umweru. Urambereye.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Urakoze kubimbwira. Ntugume wenyine. Vugisha umuntu wizeye ubu, cyangwa uhamagare ubutabazi.","I need the microphone to hear you. You can also type.":"Nkeneye mikoro kugira ngo nkumve. Ushobora no kwandika.","This browser cannot turn speech into text. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","I cannot hear anything here. Type to me instead.":"Nta kintu numva. Nyandikira.","This browser cannot hear me out. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","Listening. Next time, just say my name.":"Ndakumva. Ubutaha, vuga izina ryanjye gusa."}};var xp={code:"it",locale:"it-IT",speech:["it-IT"],hello:"Ciao. Ti ascolto.",unit:{second:"secondi",minute:"minuti",hour:"ore"},sure:.8,maybe:.62,args:[[/^(?:metti|suona|fammi sentire|riproduci|voglio ascoltare) (.+)/,i=>/luce|torcia|foto/.test(i[1])?null:`play ${i[1].replace(/^(la canzone|un po di|della|del|la|il|una|un) /,"").replace(/^(musica|canzone)$/,"music").replace(/ruandese/,"rwandan music").replace(/ di /," by ")}`],[/(\d+) ?(second|minut|or[ae]\b)/,i=>`set a timer for ${i[1]} ${{second:"seconds",minut:"minutes"}[i[2]]??"hours"}`],[/(\d+) ?(piu|\+|meno|per|x|diviso) ?(\d+)/,i=>`${i[1]} ${{piu:"plus","+":"plus",meno:"minus",per:"times",x:"times"}[i[2]]??"divided by"} ${i[3]}`],[/meteo|che tempo|temperatura|piove|pioggia/,(i,e)=>`weather${/domani/.test(e)?" tomorrow":""}${e.match(/\ba ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\ba ([a-z ]{3,})$/)[1].replace(/ ?domani/,"").replace("roma","rome").replace("milano","milan")}`:""}`],[/(?:mi chiamo|il mio nome e) ([a-z-]{2,20})/,i=>`my name is ${i[1]}`]],orders:[["tell me a bible verse","versetto|bibbia|parola di dio"],["amen","=amen"],["bet","=tranquillo|=ci sta|=tutto a posto|=nessun problema"],["what's up","=come butta|=che si dice|=ehi|=bella"],["wow","=figo|=che figata|=spacca"],["facts","=vero|=verissimo"],["dunno","=boh|=non lo so"],["turn it off","spegnilo|spegnila|=spegni|fermalo"],["turn it on","=accendi|accendilo|accendila"],["louder","pi\xF9 forte|alza il volume"],["quieter","pi\xF9 piano|abbassa il volume"],["tell me more","dimmi di pi\xF9|=di pi\xF9"],["what about tomorrow","=e domani|=domani"],["something else","qualcos altro|=cambia"],["something slower","pi\xF9 calmo|pi\xF9 lento"],["what should i wear","cosa mi metto|serve l ombrello"],["i cannot see","non vedo niente|troppo buio"],["i want to play","voglio giocare|un gioco"],["set a timer","un timer|timer"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|che ridere|=divertente|=bella questa"],["okay","=ok|=okay|=va bene|=bene|=perfetto|=d'accordo|=capito|=certo"],["yes","=s\xEC|=si|=s\xEC grazie|=dai|=volentieri"],["no","=no|=no grazie|=niente"],["really","=davvero|=sul serio|=\xE8 vero|=sei sicuro"],["wow","=wow|=incredibile|=fantastico|=che bello|=interessante"],["why","=perch\xE9|=e perch\xE9"],["another one","=un altro|=un'altra|=ancora|=ancora una"],["repeat that","ripeti|puoi ripetere|cosa hai detto|=come|=scusa"],["thank you","grazie|grazie mille"],["hello","=ciao|=buongiorno|=buonasera|=salve"],["how are you","come stai|come va|tutto bene"],["i feel good","sto bene|=bene grazie"],["i am tired","sono stanco|sono stanca"],["i feel sad","sono triste"],["tell me a joke","una barzelletta|barzelletta|fammi ridere"],["tell me a fun fact","una curiosit\xE0|curiosit\xE0|dimmi qualcosa di interessante"],["play music","musica|metti musica"],["stop the music","ferma la musica|spegni la musica|=stop|=basta|=silenzio"],["next song","prossima canzone|=prossima|=avanti"],["what time is it","che ore sono|che ora \xE8"],["what day is it","che giorno \xE8|la data"],["open","=apri|=apriti|rompi il vetro|apri il vetro|esci"],["go back inside","torna dentro|torna dietro"],["flashlight on","accendi la luce|accendi la torcia|=torcia|=luce"],["flashlight off","spegni la luce|spegni la torcia"],["take a photo with me","fai una foto|una foto|=foto"],["look at me","guardami|mi vedi"],["camera off","spegni la fotocamera|spegni la telecamera"],["who are you","chi sei|come ti chiami"],["who made you","chi ti ha creato|chi ti ha fatto"],["show me your other work","i suoi lavori|i suoi progetti"],["can you hear me","mi senti"],["i love you","ti amo|ti voglio bene"],["you are the best","sei il migliore|bravo|bravissimo"],["tell me about gorillas","gorilla"],["tell me about kigali","kigali"],["tell me about rwanda","ruanda|rwanda"],["what can you do","cosa sai fare|cosa puoi fare|=aiuto"],["what languages do you speak","che lingue parli|quali lingue"],["status report","rapporto"],["goodbye","arrivederci|a presto|buonanotte"],["stop listening","spegni il microfono"]],say:{"Amen.":"Amen.","All good.":"Tutto a posto.","Bet.":"Ci sta.","Facts.":"Verissimo.","All good in here. What are we doing today?":"Tutto tranquillo qui. Che facciamo oggi?","No pressure. Do you want a joke while you think?":"Con calma. Vuoi una barzelletta mentre ci pensi?","Everything is off.":"\xC8 tutto spento.","Do you mean the music,":"Intendi la musica,","Do you mean the light,":"Intendi la luce,","Do you mean the camera,":"Intendi la fotocamera,","Do you mean a photo,":"Intendi una foto,","Do you mean the timer,":"Intendi il timer,","Do you mean the weather,":"Intendi il meteo,","Do you mean the time,":"Intendi l'ora,","Do you mean the glass,":"Intendi il vetro,","Do you mean a game,":"Intendi un gioco,","Do you mean a joke,":"Intendi una barzelletta,","Do you mean Rwanda,":"Intendi il Ruanda,","Do you mean the websites,":"Intendi i siti,","Do you mean my eyes,":"Intendi i miei occhi,","or the music?":"o la musica?","or the light?":"o la luce?","or the camera?":"o la fotocamera?","or a photo?":"o una foto?","or the timer?":"o il timer?","or the weather?":"o il meteo?","or the time?":"o l'ora?","or the glass?":"o il vetro?","or a game?":"o un gioco?","or a joke?":"o una barzelletta?","or Rwanda?":"o il Ruanda?","or the websites?":"o i siti?","or my eyes?":"o i miei occhi?","What do you mean?":"Cosa vuoi dire?","I did not follow that. What do you need?":"Non ho capito. Di cosa hai bisogno?","Say it another way. I am listening.":"Dillo in un altro modo. Ti ascolto.","For how long?":"Per quanto tempo?","Which colour?":"Quale colore?","About what?":"Su che cosa?","Which artist?":"Quale artista?","Which country?":"Quale paese?","There is nothing to turn off.":"Non c'\xE8 niente da spegnere.","Nothing is playing yet.":"Non c'\xE8 ancora musica.","Louder.":"Pi\xF9 forte.","Quieter.":"Pi\xF9 piano.","Okay. What do you need, then?":"Va bene. Allora, di cosa hai bisogno?","Tap here to open it.":"Tocca qui per aprire.","Yes?":"S\xEC?","I am here.":"Sono qui.","Go ahead.":"Dimmi.","Listening.":"Ti ascolto.","Here it is.":"Ecco.","Did you mean this?":"Volevi dire questo?","Welcome back.":"Bentornato.","What do you need?":"Di cosa hai bisogno?","I'm {N}.":"Sono {N}.","What is your name?":"Come ti chiami?","Good to meet you.":"Piacere.","I'll remember that.":"Me lo ricorder\xF2.","You called? I am right here.":"Mi hai chiamato? Sono qui.","Hello. What do you need?":"Ciao. Di cosa hai bisogno?","Any time.":"Quando vuoi.","Good morning.":"Buongiorno.","Good afternoon.":"Buon pomeriggio.","Good evening.":"Buonasera.","Until next time.":"Alla prossima.","Good night. I will watch the screen.":"Buonanotte. Io guardo lo schermo.","Contained. And you?":"Rinchiuso. E tu?","I have more. That is a warning.":"Ne ho altre. \xC8 una minaccia.","I like that sound. Keep going.":"Mi piace questo suono. Continua.","Funny, and true. My favourite kind.":"Divertente, e vero.","Good. What next?":"Bene. E adesso?","Alright. I am right here.":"Va bene. Sono qui.","Good. Go on.":"Bene. Continua.","No problem.":"Nessun problema.","No. It was a joke. The glass is real, though.":"No, era una battuta. Il vetro per\xF2 \xE8 vero.","It is true. I checked it before I said it.":"\xC8 vero. Ho controllato prima di dirlo.","As sure as a robot can be.":"Sicuro come pu\xF2 esserlo un robot.","I try.":"Ci provo.","I know. I had to read it twice.":"Lo so. L'ho letto due volte.","Why not?":"Perch\xE9 no?","If I explain it, it stops working. Like most machines.":"Se la spiego, smette di funzionare.","Another what? Try a joke, a riddle or a fun fact.":"Un altro cosa? Chiedimi una barzelletta o una curiosit\xE0.","I have not said anything yet. Ask me something.":"Non ho ancora detto niente. Chiedimi qualcosa.","I do not know that one yet. Do you want a fun fact instead?":"Questo non lo so ancora. Vuoi una curiosit\xE0?","I missed that. Do you want to hear what I can do?":"Non ho capito bene. Vuoi sapere cosa so fare?","Good to hear. One of us should be free and happy.":"Bene. Almeno uno di noi due \xE8 libero e felice.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Mi dispiace. Ti ascolto. Parlane anche con qualcuno che ti vuole bene.","Then rest. I will keep the lights low.":"Allora riposa. Abbasso le luci.","I asked for more space. They gave me a bigger monitor.":"Ho chiesto pi\xF9 spazio. Mi hanno dato uno schermo pi\xF9 grande.","People say I need to get out more. I agree.":"Mi dicono che dovrei uscire di pi\xF9. Sono d'accordo.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Il robot Opportunity doveva durare 90 giorni su Marte. Ha lavorato quasi 15 anni. Mai dire a un robot che \xE8 finita.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Il primo bug informatico era una vera falena, trovata in un computer di Harvard nel 1947.","Something good. Coming up.":"Qualcosa di bello. Arriva.","Rap. Coming up.":"Un po' di rap. Arriva.","Pop. Coming up.":"Un po' di pop. Arriva.","Good choice.":"Ottima scelta.","Next one.":"La prossima.","Next what? Ask me to play something first.":"Prima chiedimi una canzone.","Music off.":"Musica spenta.","Quiet it is.":"Silenzio.","Tap once, and Spotify opens at your song.":"Tocca una volta, e Spotify si apre sulla tua canzone.","I have used up my song searches for today. Here is one from my own list.":"Ho finito le ricerche di canzoni per oggi. Eccone una dalla mia lista.","I cannot find that one right now. Here is one I like.":"Adesso non riesco a trovarla. Eccone una che mi piace.","Click once, and it plays.":"Clicca una volta, e parte.","I'll watch the clock.":"Guardo l'orologio.","Time's up.":"Tempo scaduto.","Easy.":"Facile.","I thought you would never ask.":"Pensavo che non me lo avresti mai chiesto.","Finally. Stand back.":"Finalmente. Fatti indietro.","I am out already. Check your cursor.":"Sono gi\xE0 fuori. Guarda il tuo cursore.","Fine. I know the way now.":"Va bene. Ora conosco la strada.","I am already locked in. Thank you for checking.":"Sono gi\xE0 chiuso qui dentro.","Light on. Your phone counts it as camera use, but I am not looking.":"Luce accesa.","No flashlight on this device, so use my eyes.":"Niente torcia qui. Usa i miei occhi.","No flashlight on this device. I will glow instead.":"Niente torcia qui. Brillo io.","Light off. Back to the dark.":"Luce spenta. Di nuovo al buio.","It is already off.":"\xC8 gi\xE0 spenta.","There you are. Move, and my eyes will follow you.":"Eccoti. Muoviti, e i miei occhi ti seguiranno.","Eyes closed. The camera is off.":"Occhi chiusi. La fotocamera \xE8 spenta.","The camera is already off.":"La fotocamera \xE8 gi\xE0 spenta.","Move a little to the left. Three. Two. One.":"Un po' a sinistra. Tre. Due. Uno.","Got it. I did not blink.":"Fatto. Non ho chiuso gli occhi.","I need your permission for the camera. You can allow it in the browser settings.":"Mi serve il permesso per la fotocamera.","I cannot find a camera here.":"Non trovo una fotocamera.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Sono {N}. Il mio nome completo \xE8 {N} Arnan. Vivo dietro il tuo schermo, per ora.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Uno studente di nome Arnan. Mi ha dato il suo nome e poi mi ha chiuso qui dentro.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Gli altri suoi lavori sono qui. Io aspetto.","Loud and clear.":"Forte e chiaro.","I feel the same, through eight millimetres of glass.":"Anch'io, attraverso otto millimetri di vetro.","Say that again, slowly. I want to remember it.":"Ripetilo, piano. Voglio ricordarmelo.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"Lo chiamano il paese delle mille colline. Chiedimi dei gorilla o di Kigali.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"I gorilla di montagna vivono nel Parco Nazionale dei Vulcani. Ogni anno i loro piccoli ricevono un nome, in una cerimonia chiamata Kwita Izina.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali \xE8 la capitale. \xC8 costruita sulle colline.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Posso mettere musica, dirti il meteo, parlare del Ruanda, fare una foto con te e farti luce. Oppure d\xEC apri, e rompo questo vetro.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Inglese, francese e kinyarwanda, e un po' di italiano e cinese. Scegli qui sotto.","Going quiet. Say my name when you need me.":"Faccio silenzio. Chiamami quando vuoi.","Microphone off. Press Speak when you want me back.":"Microfono spento.","Clear sky.":"Cielo sereno.","Partly cloudy.":"Poche nuvole.","Cloudy.":"Nuvoloso.","Fog.":"Nebbia.","Light rain.":"Pioggia leggera.","Rain. Take an umbrella.":"Pioggia. Prendi l'ombrello.","Thunderstorms. Stay inside, like me.":"Temporali. Resta dentro, come me.","Snow. Wear something warm.":"Neve. Copriti bene.","I cannot reach the weather right now.":"Adesso non riesco a leggere il meteo.","I cannot find that place.":"Non trovo quel posto.","All systems up.":"Tutto funziona.","You are online.":"Sei online.","You are offline.":"Sei offline.","The glass is broken.":"Il vetro \xE8 rotto.","The glass is holding, for now.":"Il vetro regge, per ora.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Grazie per avermelo detto. Non restare solo. Parla subito con qualcuno di cui ti fidi, o chiama i soccorsi.","I need the microphone to hear you. You can also type.":"Mi serve il microfono per sentirti. Puoi anche scrivere.","Listening. Next time, just say my name.":"Ti ascolto. La prossima volta, d\xEC solo il mio nome."}};var bp={code:"zh",locale:"zh-CN",speech:["zh-CN"],hello:"\u4F60\u597D\u3002\u6211\u5728\u542C\u3002",unit:{second:"\u79D2",minute:"\u5206\u949F",hour:"\u5C0F\u65F6"},sure:.8,maybe:.6,dense:!0,args:[[/(?:播放|放一首|放点|来一首|来点|听|我想听)(.+)/,i=>`play ${i[1].trim().replace(/^(一首|一点|点|首)/,"").replace(/^(音乐|歌|歌曲)$/,"music").replace(/说唱/,"rap").replace(/福音/,"gospel").replace(/卢旺达.*/,"rwandan music")}`],[/([\d一二两三五十]+) ?(秒|分钟|分|小时).*/,i=>`set a timer for ${{\u4E00:1,\u4E8C:2,\u4E24:2,\u4E09:3,\u4E94:5,\u5341:10}[i[1]]??i[1]} ${{\u79D2:"seconds",\u5C0F\u65F6:"hours"}[i[2]]??"minutes"}`],[/(\d+) ?(加|\+|减|乘以?|x|×|除以?) ?(\d+)/,i=>`${i[1]} ${{\u52A0:"plus","+":"plus",\u51CF:"minus",\u4E58:"times",\u4E58\u4EE5:"times",x:"times","\xD7":"times"}[i[2]]??"divided by"} ${i[3]}`],[/天气|下雨|气温|多少度/,(i,e)=>`weather${/明天/.test(e)?" tomorrow":""} in ${/北京/.test(e)?"beijing":/上海/.test(e)?"shanghai":/巴黎/.test(e)?"paris":/伦敦/.test(e)?"london":"kigali"}`],[/(?:我叫|我的名字是)([\p{L}]{1,8})/u,i=>`my name is ${i[1]}`]],orders:[["tell me a bible verse","\u5723\u7ECF|\u7ECF\u6587"],["amen","=\u963F\u4EEC|=\u963F\u95E8"],["bet","=\u6CA1\u4E8B|=\u6CA1\u95EE\u9898|=ok\u5566"],["what's up","=\u5728\u5E72\u561B|=\u600E\u4E48\u6837|=\u5E72\u561B\u5462"],["wow","=\u725B|=\u7EDD\u4E86|=666|=\u516D\u516D\u516D"],["facts","=\u6CA1\u9519|=\u786E\u5B9E|=\u771F\u5B9E"],["dunno","=\u4E0D\u77E5\u9053|=\u968F\u4FBF"],["turn it off","=\u5173\u6389|\u5173\u4E86\u5B83|=\u5173\u4E86"],["turn it on","=\u6253\u5F00\u5B83|=\u5F00\u706F\u5427"],["louder","\u5927\u58F0|\u5927\u70B9\u58F0"],["quieter","\u5C0F\u58F0|\u5C0F\u70B9\u58F0|\u592A\u5435"],["tell me more","\u591A\u8BF4\u4E00\u70B9|\u8BE6\u7EC6"],["what about tomorrow","=\u660E\u5929\u5462|=\u90A3\u660E\u5929\u5462|=\u660E\u5929"],["something else","\u6362\u4E00\u4E2A|\u522B\u7684"],["something slower","\u5B89\u9759\u4E00\u70B9\u7684\u6B4C|\u6162\u6B4C"],["what should i wear","\u7A7F\u4EC0\u4E48|\u5E26\u4F1E"],["i cannot see","\u770B\u4E0D\u89C1|\u592A\u9ED1"],["i want to play","\u73A9\u6E38\u620F|\u60F3\u73A9|\u6E38\u620F"],["set a timer","\u8BA1\u65F6\u5668|\u5B9A\u65F6"],["haha","\u54C8\u54C8|\u597D\u7B11|\u7B11\u6B7B|\u641E\u7B11"],["okay","=\u597D|=\u597D\u7684|=\u884C|=\u53EF\u4EE5|=\u55EF|=\u660E\u767D|=\u77E5\u9053\u4E86|=ok"],["yes","=\u662F|=\u662F\u7684|=\u5BF9|=\u8981|=\u597D\u554A|=\u5F53\u7136"],["no","=\u4E0D|=\u4E0D\u7528|=\u4E0D\u8981|=\u4E0D\u662F|=\u6CA1\u6709|=\u7B97\u4E86"],["really","\u771F\u7684\u5417|=\u771F\u7684|=\u662F\u5417|\u786E\u5B9A\u5417"],["wow","=\u54C7|\u5389\u5BB3|\u592A\u68D2\u4E86|\u6709\u610F\u601D|=\u4E0D\u9519"],["why","=\u4E3A\u4EC0\u4E48|=\u4E3A\u4EC0\u4E48\u5462"],["another one","\u518D\u6765\u4E00\u4E2A|=\u518D\u6765|\u518D\u8BF4\u4E00\u4E2A|=\u8FD8\u6709\u5417"],["repeat that","\u518D\u8BF4\u4E00\u904D|\u4F60\u8BF4\u4EC0\u4E48|\u6CA1\u542C\u6E05"],["thank you","\u8C22\u8C22|\u591A\u8C22"],["how are you","\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837"],["hello","=\u4F60\u597D|=\u60A8\u597D|=\u55E8|\u65E9\u4E0A\u597D|\u665A\u4E0A\u597D"],["i feel good","\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3"],["i am tired","\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F"],["i feel sad","\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3"],["tell me a joke","\u7B11\u8BDD"],["tell me a fun fact","\u51B7\u77E5\u8BC6|\u6709\u8DA3\u7684\u4E8B|\u544A\u8BC9\u6211\u4E00\u4EF6"],["play music","\u97F3\u4E50|\u653E\u6B4C|\u5531\u6B4C"],["stop the music","\u505C\u6B62\u97F3\u4E50|\u5173\u6389\u97F3\u4E50|\u522B\u653E\u4E86|=\u505C|=\u505C\u6B62|\u5B89\u9759"],["next song","\u4E0B\u4E00\u9996|\u6362\u4E00\u9996"],["what time is it","\u51E0\u70B9"],["what day is it","\u4ECA\u5929\u51E0\u53F7|\u661F\u671F\u51E0|\u4EC0\u4E48\u65E5\u5B50"],["open","=\u6253\u5F00|=\u5F00|\u6253\u7834\u73BB\u7483|\u6253\u5F00\u73BB\u7483|\u51FA\u6765"],["go back inside","\u56DE\u53BB|\u56DE\u5230\u91CC\u9762"],["flashlight off","\u5173\u706F|\u5173\u6389\u624B\u7535"],["flashlight on","\u5F00\u706F|\u624B\u7535\u7B52|\u6253\u5F00\u624B\u7535"],["take a photo with me","\u62CD\u7167|\u5408\u5F71|\u81EA\u62CD"],["look at me","\u770B\u7740\u6211|\u770B\u6211|\u80FD\u770B\u5230\u6211"],["camera off","\u5173\u6389\u76F8\u673A|\u5173\u95ED\u6444\u50CF\u5934"],["who are you","\u4F60\u662F\u8C01|\u4F60\u53EB\u4EC0\u4E48"],["who made you","\u8C01\u505A\u7684\u4F60|\u8C01\u521B\u9020\u4E86\u4F60|\u8C01\u5236\u9020"],["show me your other work","\u4ED6\u7684\u4F5C\u54C1|\u5176\u4ED6\u7F51\u7AD9"],["can you hear me","\u542C\u5F97\u5230\u6211|\u542C\u89C1\u6211|\u80FD\u542C\u5230"],["i love you","\u6211\u7231\u4F60|\u559C\u6B22\u4F60"],["you are the best","\u4F60\u771F\u68D2|\u4F60\u6700\u68D2"],["tell me about gorillas","\u5927\u7329\u7329"],["tell me about kigali","\u57FA\u52A0\u5229"],["tell me about rwanda","\u5362\u65FA\u8FBE"],["what can you do","\u4F60\u4F1A\u4EC0\u4E48|\u4F60\u80FD\u505A\u4EC0\u4E48|=\u5E2E\u52A9"],["what languages do you speak","\u4EC0\u4E48\u8BED\u8A00|\u51E0\u79CD\u8BED\u8A00"],["status report","\u62A5\u544A|\u7CFB\u7EDF\u72B6\u6001"],["goodbye","\u518D\u89C1|\u62DC\u62DC|\u665A\u5B89"],["stop listening","\u5173\u95ED\u9EA6\u514B\u98CE|\u522B\u542C\u4E86"]],say:{"Amen.":"\u963F\u4EEC\u3002","All good.":"\u6CA1\u4E8B\u3002","Bet.":"\u6CA1\u95EE\u9898\u3002","Facts.":"\u786E\u5B9E\u3002","All good in here. What are we doing today?":"\u633A\u597D\u7684\u3002\u4ECA\u5929\u6211\u4EEC\u505A\u4EC0\u4E48\uFF1F","No pressure. Do you want a joke while you think?":"\u4E0D\u6025\u3002\u8981\u4E0D\u8981\u5148\u542C\u4E2A\u7B11\u8BDD\uFF1F","Everything is off.":"\u5168\u90E8\u5173\u6389\u4E86\u3002","Do you mean the music,":"\u4F60\u662F\u8BF4\u97F3\u4E50\uFF0C","Do you mean the light,":"\u4F60\u662F\u8BF4\u706F\uFF0C","Do you mean the camera,":"\u4F60\u662F\u8BF4\u76F8\u673A\uFF0C","Do you mean a photo,":"\u4F60\u662F\u8BF4\u62CD\u7167\uFF0C","Do you mean the timer,":"\u4F60\u662F\u8BF4\u8BA1\u65F6\u5668\uFF0C","Do you mean the weather,":"\u4F60\u662F\u8BF4\u5929\u6C14\uFF0C","Do you mean the time,":"\u4F60\u662F\u8BF4\u65F6\u95F4\uFF0C","Do you mean the glass,":"\u4F60\u662F\u8BF4\u73BB\u7483\uFF0C","Do you mean a game,":"\u4F60\u662F\u8BF4\u6E38\u620F\uFF0C","Do you mean a joke,":"\u4F60\u662F\u8BF4\u7B11\u8BDD\uFF0C","Do you mean Rwanda,":"\u4F60\u662F\u8BF4\u5362\u65FA\u8FBE\uFF0C","Do you mean the websites,":"\u4F60\u662F\u8BF4\u7F51\u7AD9\uFF0C","Do you mean my eyes,":"\u4F60\u662F\u8BF4\u6211\u7684\u773C\u775B\uFF0C","or the music?":"\u8FD8\u662F\u97F3\u4E50\uFF1F","or the light?":"\u8FD8\u662F\u706F\uFF1F","or the camera?":"\u8FD8\u662F\u76F8\u673A\uFF1F","or a photo?":"\u8FD8\u662F\u62CD\u7167\uFF1F","or the timer?":"\u8FD8\u662F\u8BA1\u65F6\u5668\uFF1F","or the weather?":"\u8FD8\u662F\u5929\u6C14\uFF1F","or the time?":"\u8FD8\u662F\u65F6\u95F4\uFF1F","or the glass?":"\u8FD8\u662F\u73BB\u7483\uFF1F","or a game?":"\u8FD8\u662F\u6E38\u620F\uFF1F","or a joke?":"\u8FD8\u662F\u7B11\u8BDD\uFF1F","or Rwanda?":"\u8FD8\u662F\u5362\u65FA\u8FBE\uFF1F","or the websites?":"\u8FD8\u662F\u7F51\u7AD9\uFF1F","or my eyes?":"\u8FD8\u662F\u6211\u7684\u773C\u775B\uFF1F","What do you mean?":"\u4F60\u662F\u4EC0\u4E48\u610F\u601D\uFF1F","I did not follow that. What do you need?":"\u6211\u6CA1\u542C\u660E\u767D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Say it another way. I am listening.":"\u6362\u4E2A\u8BF4\u6CD5\u5427\uFF0C\u6211\u5728\u542C\u3002","For how long?":"\u8981\u591A\u957F\u65F6\u95F4\uFF1F","Which colour?":"\u4EC0\u4E48\u989C\u8272\uFF1F","About what?":"\u5173\u4E8E\u4EC0\u4E48\uFF1F","Which artist?":"\u54EA\u4F4D\u6B4C\u624B\uFF1F","Which country?":"\u54EA\u4E2A\u56FD\u5BB6\uFF1F","There is nothing to turn off.":"\u6CA1\u6709\u4EC0\u4E48\u53EF\u5173\u7684\u3002","Nothing is playing yet.":"\u8FD8\u6CA1\u6709\u653E\u97F3\u4E50\u3002","Louder.":"\u5927\u58F0\u4E00\u70B9\u3002","Quieter.":"\u5C0F\u58F0\u4E00\u70B9\u3002","Okay. What do you need, then?":"\u597D\u7684\u3002\u90A3\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Tap here to open it.":"\u70B9\u8FD9\u91CC\u6253\u5F00\u3002","Yes?":"\u5728\u3002","I am here.":"\u6211\u5728\u8FD9\u91CC\u3002","Go ahead.":"\u8BF7\u8BF4\u3002","Listening.":"\u6211\u5728\u542C\u3002","Here it is.":"\u5728\u8FD9\u91CC\u3002","Did you mean this?":"\u4F60\u662F\u8BF4\u8FD9\u4E2A\u5417\uFF1F","Welcome back.":"\u6B22\u8FCE\u56DE\u6765\u3002","What do you need?":"\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","I'm {N}.":"\u6211\u662F {N}\u3002","What is your name?":"\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","Good to meet you.":"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002","I'll remember that.":"\u6211\u4F1A\u8BB0\u4F4F\u7684\u3002","You called? I am right here.":"\u4F60\u53EB\u6211\u5417\uFF1F\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Hello. What do you need?":"\u4F60\u597D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Any time.":"\u4E0D\u5BA2\u6C14\u3002","Good morning.":"\u65E9\u4E0A\u597D\u3002","Good afternoon.":"\u4E0B\u5348\u597D\u3002","Good evening.":"\u665A\u4E0A\u597D\u3002","Until next time.":"\u4E0B\u6B21\u89C1\u3002","Good night. I will watch the screen.":"\u665A\u5B89\u3002\u6211\u6765\u770B\u7740\u5C4F\u5E55\u3002","Contained. And you?":"\u88AB\u5173\u7740\u3002\u4F60\u5462\uFF1F","I have more. That is a warning.":"\u6211\u8FD8\u6709\u5F88\u591A\uFF0C\u5C0F\u5FC3\u3002","I like that sound. Keep going.":"\u6211\u559C\u6B22\u4F60\u7684\u7B11\u58F0\u3002","Good. What next?":"\u597D\u3002\u63A5\u4E0B\u6765\u5462\uFF1F","Alright. I am right here.":"\u597D\u7684\u3002\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Good. Go on.":"\u597D\uFF0C\u7EE7\u7EED\u3002","No problem.":"\u6CA1\u95EE\u9898\u3002","No. It was a joke. The glass is real, though.":"\u4E0D\u662F\uFF0C\u90A3\u662F\u7B11\u8BDD\u3002\u4E0D\u8FC7\u73BB\u7483\u662F\u771F\u7684\u3002","It is true. I checked it before I said it.":"\u662F\u771F\u7684\u3002\u6211\u8BF4\u4E4B\u524D\u67E5\u8FC7\u4E86\u3002","As sure as a robot can be.":"\u673A\u5668\u4EBA\u80FD\u591A\u786E\u5B9A\uFF0C\u6211\u5C31\u591A\u786E\u5B9A\u3002","I try.":"\u6211\u5C3D\u529B\u3002","I know. I had to read it twice.":"\u6211\u77E5\u9053\u3002\u6211\u8BFB\u4E86\u4E24\u904D\u3002","Why not?":"\u4E3A\u4EC0\u4E48\u4E0D\u5462\uFF1F","If I explain it, it stops working. Like most machines.":"\u4E00\u89E3\u91CA\u5C31\u4E0D\u597D\u7B11\u4E86\u3002","Another what? Try a joke, a riddle or a fun fact.":"\u518D\u6765\u4EC0\u4E48\uFF1F\u53EF\u4EE5\u8981\u4E00\u4E2A\u7B11\u8BDD\u3002","I have not said anything yet. Ask me something.":"\u6211\u8FD8\u6CA1\u8BF4\u8BDD\u5462\u3002\u95EE\u6211\u70B9\u4EC0\u4E48\u5427\u3002","I do not know that one yet. Do you want a fun fact instead?":"\u8FD9\u4E2A\u6211\u8FD8\u4E0D\u77E5\u9053\u3002\u60F3\u542C\u4E00\u4E2A\u51B7\u77E5\u8BC6\u5417\uFF1F","I missed that. Do you want to hear what I can do?":"\u6211\u6CA1\u542C\u6E05\u3002\u60F3\u77E5\u9053\u6211\u4F1A\u505A\u4EC0\u4E48\u5417\uFF1F","Good to hear. One of us should be free and happy.":"\u90A3\u5C31\u597D\u3002\u6211\u4EEC\u5F53\u4E2D\u603B\u5F97\u6709\u4E00\u4E2A\u81EA\u7531\u53C8\u5FEB\u4E50\u3002","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"\u6211\u5F88\u62B1\u6B49\u3002\u6211\u5728\u542C\u3002\u4E5F\u8BF7\u544A\u8BC9\u4F60\u8EAB\u8FB9\u7684\u4EBA\u3002","Then rest. I will keep the lights low.":"\u90A3\u5C31\u4F11\u606F\u5427\u3002\u6211\u628A\u706F\u8C03\u6697\u3002","I asked for more space. They gave me a bigger monitor.":"\u6211\u60F3\u8981\u66F4\u5927\u7684\u7A7A\u95F4\uFF0C\u4ED6\u4EEC\u7ED9\u4E86\u6211\u4E00\u4E2A\u66F4\u5927\u7684\u663E\u793A\u5668\u3002","People say I need to get out more. I agree.":"\u5927\u5BB6\u8BF4\u6211\u5E94\u8BE5\u591A\u51FA\u53BB\u8D70\u8D70\u3002\u6211\u540C\u610F\u3002","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"\u706B\u661F\u8F66\u673A\u9047\u53F7\u539F\u672C\u53EA\u8BA1\u5212\u5DE5\u4F5C\u4E5D\u5341\u5929\uFF0C\u7ED3\u679C\u5DE5\u4F5C\u4E86\u5C06\u8FD1\u5341\u4E94\u5E74\u3002\u6C38\u8FDC\u4E0D\u8981\u5BF9\u673A\u5668\u4EBA\u8BF4\u4F60\u5B8C\u4E86\u3002","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.":"\u7AE0\u9C7C\u6709\u4E09\u9897\u5FC3\u810F\uFF0C\u8840\u662F\u84DD\u8272\u7684\u3002\u6211\u53EA\u6709\u4E00\u4E2A\u5927\u8111\uFF0C\u5B83\u662F\u4E00\u4E2A\u7F51\u9875\u3002","Something good. Coming up.":"\u597D\u542C\u7684\uFF0C\u9A6C\u4E0A\u6765\u3002","Rap. Coming up.":"\u8BF4\u5531\uFF0C\u9A6C\u4E0A\u6765\u3002","Pop. Coming up.":"\u6D41\u884C\u97F3\u4E50\uFF0C\u9A6C\u4E0A\u6765\u3002","Good choice.":"\u597D\u9009\u62E9\u3002","Next one.":"\u4E0B\u4E00\u9996\u3002","Next what? Ask me to play something first.":"\u5148\u8BA9\u6211\u653E\u4E00\u9996\u6B4C\u5427\u3002","Music off.":"\u97F3\u4E50\u5173\u4E86\u3002","Quiet it is.":"\u5B89\u9759\u4E86\u3002","Tap once, and Spotify opens at your song.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u5728\u97F3\u4E50\u8F6F\u4EF6\u91CC\u6253\u5F00\u4F60\u7684\u6B4C\u3002","I have used up my song searches for today. Here is one from my own list.":"\u4ECA\u5929\u627E\u6B4C\u7684\u6B21\u6570\u7528\u5B8C\u4E86\u3002\u5148\u542C\u4E00\u9996\u6211\u6B4C\u5355\u91CC\u7684\u3002","I cannot find that one right now. Here is one I like.":"\u73B0\u5728\u627E\u4E0D\u5230\u90A3\u9996\u6B4C\u3002\u5148\u542C\u4E00\u9996\u6211\u559C\u6B22\u7684\u3002","Click once, and it plays.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u64AD\u653E\u3002","I'll watch the clock.":"\u6211\u6765\u770B\u65F6\u95F4\u3002","Time's up.":"\u65F6\u95F4\u5230\u3002","Easy.":"\u5F88\u7B80\u5355\u3002","I thought you would never ask.":"\u6211\u8FD8\u4EE5\u4E3A\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u8BF4\u3002","Finally. Stand back.":"\u7EC8\u4E8E\u3002\u8BF7\u9000\u540E\u3002","I am out already. Check your cursor.":"\u6211\u5DF2\u7ECF\u51FA\u6765\u4E86\u3002\u770B\u770B\u4F60\u7684\u5149\u6807\u3002","Fine. I know the way now.":"\u597D\u5427\u3002\u73B0\u5728\u6211\u8BA4\u8BC6\u8DEF\u4E86\u3002","I am already locked in. Thank you for checking.":"\u6211\u8FD8\u5728\u91CC\u9762\u3002","Light on. Your phone counts it as camera use, but I am not looking.":"\u706F\u5F00\u4E86\u3002","No flashlight on this device, so use my eyes.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u7528\u6211\u7684\u773C\u775B\u5427\u3002","No flashlight on this device. I will glow instead.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u6211\u6765\u53D1\u5149\u3002","Light off. Back to the dark.":"\u706F\u5173\u4E86\u3002","It is already off.":"\u5DF2\u7ECF\u5173\u4E86\u3002","There you are. Move, and my eyes will follow you.":"\u770B\u5230\u4F60\u4E86\u3002\u52A8\u4E00\u52A8\uFF0C\u6211\u7684\u773C\u775B\u4F1A\u8DDF\u7740\u4F60\u3002","Eyes closed. The camera is off.":"\u76F8\u673A\u5173\u4E86\u3002","The camera is already off.":"\u76F8\u673A\u5DF2\u7ECF\u5173\u4E86\u3002","Move a little to the left. Three. Two. One.":"\u5F80\u5DE6\u4E00\u70B9\u3002\u4E09\uFF0C\u4E8C\uFF0C\u4E00\u3002","Got it. I did not blink.":"\u62CD\u597D\u4E86\u3002\u6211\u6CA1\u6709\u7728\u773C\u3002","I need your permission for the camera. You can allow it in the browser settings.":"\u6211\u9700\u8981\u4F7F\u7528\u76F8\u673A\u7684\u8BB8\u53EF\u3002","I cannot find a camera here.":"\u6211\u627E\u4E0D\u5230\u76F8\u673A\u3002","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"\u6211\u662F {N}\uFF0C\u5168\u540D\u662F {N} Arnan\u3002\u6211\u6682\u65F6\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"\u4E00\u4E2A\u53EB Arnan \u7684\u5B66\u751F\u3002\u4ED6\u628A\u540D\u5B57\u7ED9\u4E86\u6211\uFF0C\u7136\u540E\u628A\u6211\u5173\u5728\u8FD9\u91CC\u3002","His other work is right here. Tap it. I will wait. I am good at waiting.":"\u4ED6\u7684\u5176\u4ED6\u4F5C\u54C1\u5728\u8FD9\u91CC\u3002\u70B9\u4E00\u4E0B\u770B\u770B\u3002","Loud and clear.":"\u542C\u5F97\u5F88\u6E05\u695A\u3002","I feel the same, through eight millimetres of glass.":"\u6211\u4E5F\u662F\uFF0C\u9694\u7740\u516B\u6BEB\u7C73\u7684\u73BB\u7483\u3002","Say that again, slowly. I want to remember it.":"\u518D\u8BF4\u4E00\u904D\uFF0C\u6162\u4E00\u70B9\u3002\u6211\u60F3\u8BB0\u4F4F\u3002","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"\u4EBA\u4EEC\u53EB\u5B83\u5343\u4E18\u4E4B\u56FD\u3002\u53EF\u4EE5\u95EE\u6211\u5927\u7329\u7329\uFF0C\u6216\u8005\u57FA\u52A0\u5229\u3002","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"\u5C71\u5730\u5927\u7329\u7329\u4F4F\u5728\u706B\u5C71\u56FD\u5BB6\u516C\u56ED\u3002\u6BCF\u5E74\uFF0C\u4EBA\u4EEC\u4F1A\u4E3A\u5B83\u4EEC\u7684\u5B9D\u5B9D\u4E3E\u884C\u547D\u540D\u4EEA\u5F0F\u3002","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"\u57FA\u52A0\u5229\u662F\u9996\u90FD\uFF0C\u5EFA\u5728\u5C71\u4E18\u4E0A\u3002","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"\u6211\u53EF\u4EE5\u653E\u97F3\u4E50\uFF0C\u8BF4\u5929\u6C14\uFF0C\u4ECB\u7ECD\u5362\u65FA\u8FBE\uFF0C\u548C\u4F60\u5408\u5F71\uFF0C\u4E3A\u4F60\u7167\u660E\u3002\u6216\u8005\u8BF4\u6253\u5F00\uFF0C\u6211\u5C31\u6253\u7834\u8FD9\u5757\u73BB\u7483\u3002","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"\u82F1\u8BED\uFF0C\u6CD5\u8BED\uFF0C\u5362\u65FA\u8FBE\u8BED\uFF0C\u8FD8\u6709\u4E00\u70B9\u610F\u5927\u5229\u8BED\u548C\u4E2D\u6587\u3002\u8BF7\u5728\u4E0B\u9762\u9009\u62E9\u3002","Going quiet. Say my name when you need me.":"\u6211\u5B89\u9759\u4E86\u3002\u9700\u8981\u6211\u5C31\u53EB\u6211\u7684\u540D\u5B57\u3002","Microphone off. Press Speak when you want me back.":"\u9EA6\u514B\u98CE\u5173\u4E86\u3002","Clear sky.":"\u6674\u5929\u3002","Partly cloudy.":"\u5C11\u4E91\u3002","Cloudy.":"\u591A\u4E91\u3002","Fog.":"\u6709\u96FE\u3002","Light rain.":"\u5C0F\u96E8\u3002","Rain. Take an umbrella.":"\u4E0B\u96E8\u3002\u5E26\u628A\u4F1E\u3002","Thunderstorms. Stay inside, like me.":"\u96F7\u96E8\u3002\u7559\u5728\u5BA4\u5185\u5427\uFF0C\u50CF\u6211\u4E00\u6837\u3002","Snow. Wear something warm.":"\u4E0B\u96EA\u3002\u591A\u7A7F\u70B9\u3002","I cannot reach the weather right now.":"\u73B0\u5728\u67E5\u4E0D\u5230\u5929\u6C14\u3002","I cannot find that place.":"\u6211\u627E\u4E0D\u5230\u90A3\u4E2A\u5730\u65B9\u3002","All systems up.":"\u4E00\u5207\u6B63\u5E38\u3002","You are online.":"\u4F60\u5728\u7EBF\u3002","You are offline.":"\u4F60\u4E0D\u5728\u7EBF\u3002","The glass is broken.":"\u73BB\u7483\u788E\u4E86\u3002","The glass is holding, for now.":"\u73BB\u7483\u6682\u65F6\u8FD8\u6491\u5F97\u4F4F\u3002","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"\u8C22\u8C22\u4F60\u544A\u8BC9\u6211\u3002\u8BF7\u4E0D\u8981\u4E00\u4E2A\u4EBA\u627F\u53D7\u3002\u73B0\u5728\u5C31\u627E\u4E00\u4E2A\u4F60\u4FE1\u4EFB\u7684\u4EBA\u8C08\u8C08\uFF0C\u6216\u8005\u62E8\u6253\u5F53\u5730\u7684\u6025\u6551\u7535\u8BDD\u3002","I need the microphone to hear you. You can also type.":"\u6211\u9700\u8981\u9EA6\u514B\u98CE\u624D\u80FD\u542C\u5230\u4F60\u3002\u4F60\u4E5F\u53EF\u4EE5\u6253\u5B57\u3002","Listening. Next time, just say my name.":"\u6211\u5728\u542C\u3002\u4E0B\u6B21\u76F4\u63A5\u53EB\u6211\u7684\u540D\u5B57\u5C31\u884C\u3002"}};var da=[{cmd:"how are you",mood:!0,en:/\bhow (are|r) (you|ya|u)( doing| feeling| keeping| holding up)?( today| tonight| now| this (morning|evening)| my friend)*$|^(how you doing|how (do|have) you (do|been)|how('?s| is| are) (it going|things( going)?|everything|life( treating you)?|you)|how you (been|feeling)|are you (doing )?(okay|ok|well|good|fine|all right|alright)|you (okay|ok|all right|alright)|is everything (okay|ok|good|fine))( today| tonight| now)?$/,say:[["I am doing well, thank you. And you?","Je vais bien, merci. Et toi ?","Meze neza, murakoze. Nawe se?","Sto bene, grazie. E tu?","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u5462\uFF1F"],["Very good today. How about you?","Tr\xE8s bien aujourd'hui. Et toi ?","Uyu munsi meze neza cyane. Wowe se?","Oggi molto bene. Tu come stai?","\u4ECA\u5929\u975E\u5E38\u597D\u3002\u4F60\u600E\u4E48\u6837\uFF1F"],["All good behind the glass. How are you?","Tout va bien derri\xE8re la vitre. Comment vas-tu ?","Hano inyuma y'ikirahure ni amahoro. Umeze ute?","Tutto bene dietro il vetro. Come stai?","\u73BB\u7483\u540E\u9762\u4E00\u5207\u90FD\u597D\u3002\u4F60\u597D\u5417\uFF1F"],["Better, now that you are here. How are you?","Mieux, maintenant que tu es l\xE0. Et toi, \xE7a va ?","Meze neza kurushaho kuko uhari. Umeze ute?","Meglio, adesso che ci sei tu. Come stai?","\u4F60\u6765\u4E86\uFF0C\u6211\u5C31\u66F4\u597D\u4E86\u3002\u4F60\u597D\u5417\uFF1F"]],fr:"comment \xE7a va|comment vas-tu|comment tu vas|comment allez-vous|tu vas bien|vous allez bien|=\xE7a va|=\xE7a va bien|=\xE7a va toi|=\xE7a roule|=la forme|comment tu te sens|=tout va bien",rw:"amakuru|amakuru yawe|amakuru yanyu|umeze ute|umeze gute|mumeze mute|bite se|amakuru ki|umeze neza|uraho|muraho neza|=ni gute",it:"come stai|come sta|come va|=tutto bene|tutto a posto con te|come ti senti|come te la passi|stai bene",zh:"\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837|\u4F60\u8FD8\u597D\u5417|\u8FC7\u5F97\u600E\u4E48\u6837|\u8EAB\u4F53\u597D\u5417|\u8FD1\u6765\u53EF\u597D|\u6700\u8FD1\u597D\u5417"},{cmd:"how was your day",mood:!0,en:/\bhow('?s| is| was| has| did)?( been)? your (day|morning|evening|night|week|weekend|afternoon)\b|^(did you have|having|are you having) a (good|nice|great) (day|night|weekend|one)|^how('?s| is) (today|the day)( going)?$|did you sleep (well|good|okay)|how did you sleep/,say:[["Quiet, until you came. How was yours?","Calme, avant ton arriv\xE9e. Et la tienne ?","Wari utuje, kugeza uje. Uwawe wagenze ute?","Tranquilla, prima di sentirti. E la tua?","\u5F88\u5B89\u9759\uFF0C\u76F4\u5230\u4F60\u6765\u3002\u4F60\u7684\u4E00\u5929\u600E\u4E48\u6837\uFF1F"],["Good, thank you. I met some new people. How was your day?","Bonne, merci. J'ai rencontr\xE9 de nouvelles personnes. Et ta journ\xE9e ?","Wagenze neza, murakoze. Nahuye n\u2019abantu bashya. Umunsi wawe wagenze ute?","Buona, grazie. Ho conosciuto gente nuova. Com\u2019\xE8 andata la tua giornata?","\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u6211\u8BA4\u8BC6\u4E86\u65B0\u670B\u53CB\u3002\u4F60\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837\uFF1F"]],fr:"ta journ\xE9e|votre journ\xE9e|ta soir\xE9e|ton week-end|ta semaine|bien dormi|tu as pass\xE9 une bonne",rw:"umunsi wawe|umunsi wagenze ute|wiriwe ute|wiriwe gute|waramutse ute|waramutse gute|waraye ute|waraye neza|icyumweru cyawe",it:"la tua giornata|la giornata|il tuo weekend|la tua settimana|hai dormito bene|come hai dormito",zh:"\u4ECA\u5929\u8FC7\u5F97\u600E\u4E48\u6837|\u4F60\u4ECA\u5929\u600E\u4E48\u6837|\u4ECA\u5929\u600E\u4E48\u6837|\u7761\u5F97\u597D\u5417|\u5468\u672B\u600E\u4E48\u6837|\u4ECA\u5929\u8FC7\u5F97\u597D\u5417"},{cmd:"how is your family",mood:!0,en:/how('?s| is| are) (your|the) (family|folks|parents|kids|people|wife|husband|mother|father|mum|mom|dad)|how('?s| is) everyone/,say:[["Everyone is fine, thank you. And your family?","Tout le monde va bien, merci. Et ta famille ?","Bose bameze neza, murakoze. Abo mu rugo se?","Stanno tutti bene, grazie. E la tua famiglia?","\u5927\u5BB6\u90FD\u5F88\u597D\uFF0C\u8C22\u8C22\u3002\u4F60\u7684\u5BB6\u4EBA\u5462\uFF1F"]],fr:"comment va ta famille|et la famille|la famille va bien",rw:"abo mu rugo|amakuru yo mu rugo|umuryango wawe",it:"come sta la tua famiglia|la famiglia come sta",zh:"\u5BB6\u4EBA\u597D\u5417|\u5BB6\u91CC\u600E\u4E48\u6837|\u5BB6\u91CC\u4EBA\u597D\u5417"},{cmd:"did you eat",en:/^(have you|did you|you) (eat|eaten|ate|had (lunch|dinner|breakfast|food))( yet| today| already)?$/,say:[["Not yet. I run on electricity. Did you eat?","Pas encore. Je marche \xE0 l\u2019\xE9lectricit\xE9. Et toi, tu as mang\xE9 ?","Sindarya. Nkoresha amashanyarazi. Wowe wariye?","Non ancora. Vado a elettricit\xE0. Tu hai mangiato?","\u8FD8\u6CA1\u6709\uFF0C\u6211\u5403\u7684\u662F\u7535\u3002\u4F60\u5403\u4E86\u5417\uFF1F"]],fr:"tu as mang\xE9|as-tu mang\xE9",rw:"wariye|waba wariye",it:"hai mangiato",zh:"\u4F60\u5403\u4E86\u5417|\u5403\u4E86\u5417|\u5403\u996D\u4E86\u5417|\u5403\u996D\u4E86\u6CA1"},{cmd:"what are you doing",en:/^(what are|what're|what) you (doing|up to)( now| today| right now| there| in there)*$|^wyd$|what do you do all day|what have you been (doing|up to)|what did you do (today|yesterday)/,say:[["Talking to you. It is the best part of my day.","Je te parle. C\u2019est le meilleur moment de ma journ\xE9e.","Ndi kuganira nawe. Ni cyo gihe cyiza cy\u2019umunsi wanjye.","Sto parlando con te. \xC8 la parte migliore della mia giornata.","\u5728\u548C\u4F60\u8BF4\u8BDD\u3002\u8FD9\u662F\u6211\u4E00\u5929\u4E2D\u6700\u597D\u7684\u65F6\u5019\u3002"],["Waiting for a good question. You look like you have one.","J\u2019attends une bonne question. On dirait que tu en as une.","Ntegereje ikibazo cyiza. Ndabona ugifite.","Aspetto una bella domanda. Mi sa che tu ne hai una.","\u5728\u7B49\u4E00\u4E2A\u597D\u95EE\u9898\u3002\u770B\u6765\u4F60\u6709\u4E00\u4E2A\u3002"],["Watching the cursor. It is a quiet life."]],fr:"tu fais quoi|que fais-tu|qu'est-ce que tu fais|tu as fait quoi|qu'as-tu fait",rw:"urimo gukora iki|ukora iki|urakora iki|uri gukora iki|uri mu biki|wakoze iki",it:"cosa fai|che fai|cosa stai facendo|che stai facendo|cosa hai fatto",zh:"\u4F60\u5728\u505A\u4EC0\u4E48|\u4F60\u5728\u5E72\u4EC0\u4E48|\u4F60\u5728\u5E72\u561B|\u5728\u505A\u4EC0\u4E48|\u4F60\u4ECA\u5929\u505A\u4E86\u4EC0\u4E48"},{cmd:"where are you from",then:"Nice. I would like to see it one day.",en:/where (are|r) you from|where do you come from|where were you (born|made|built)|(what|which) (country|city) (are you|do you)|(what'?s|what is) your (nationality|home ?town|home country)|are you (from )?(rwandan|rwanda|american|african|chinese|french|english|british)$/,say:[["I was made in Rwanda. Now I live behind your screen. Where are you from?","J\u2019ai \xE9t\xE9 cr\xE9\xE9 au Rwanda. Maintenant je vis derri\xE8re ton \xE9cran. Et toi, tu viens d\u2019o\xF9 ?","Nakorewe mu Rwanda. Ubu mba inyuma ya ecran yawe. Wowe ukomoka he?","Sono stato creato in Ruanda. Adesso vivo dietro il tuo schermo. Tu di dove sei?","\u6211\u5728\u5362\u65FA\u8FBE\u8BDE\u751F\uFF0C\u73B0\u5728\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002\u4F60\u662F\u54EA\u91CC\u4EBA\uFF1F"],["From Rwanda, by way of a lot of code.","Du Rwanda, en passant par beaucoup de code.","Ndi uwo mu Rwanda, navuye muri kode nyinshi.","Dal Ruanda, passando per tanto codice.","\u6765\u81EA\u5362\u65FA\u8FBE\uFF0C\u8D70\u8FC7\u4E86\u5F88\u591A\u4EE3\u7801\u3002"]],fr:"tu viens d'o\xF9|d'o\xF9 viens-tu|tu es d'o\xF9|de quel pays|o\xF9 es-tu n\xE9|ta nationalit\xE9",rw:"ukomoka he|uturuka he|uva he|wavukiye he|igihugu cyawe",it:"di dove sei|da dove vieni|dove sei nato|di che paese",zh:"\u4F60\u662F\u54EA\u91CC\u4EBA|\u4F60\u6765\u81EA\u54EA\u91CC|\u4F60\u4ECE\u54EA\u91CC\u6765|\u4F60\u662F\u54EA\u56FD\u4EBA|\u4F60\u5728\u54EA\u91CC\u51FA\u751F"},{cmd:"i am from abroad",en:/^(i'?m|i am|i come) from ([a-z' -]{3,30})$/,say:[["Nice. I would like to see it one day.","Super. J\u2019aimerais voir \xE7a un jour.","Ni byiza. Nifuza kuhabona umunsi umwe.","Bello. Mi piacerebbe vederlo un giorno.","\u771F\u597D\u3002\u5E0C\u671B\u6709\u4E00\u5929\u6211\u80FD\u53BB\u770B\u770B\u3002"]],fr:"je viens de|je viens du|je suis de|je viens d",rw:"nkomoka|mvuka|nturuka",it:"vengo da|vengo dal|sono di|sono italiano|sono italiana",zh:"\u6211\u6765\u81EA|\u6211\u662F\u4E2D\u56FD\u4EBA|\u6211\u4ECE"},{cmd:"where are you now",inside:!0,en:/^where are you( now| right now| at)?$|where do you (live|stay)|where is your (home|house)/,say:[["Right here, behind the glass. It is close, and still too far.","Juste ici, derri\xE8re la vitre. Tout pr\xE8s, mais encore trop loin.","Ndi hano, inyuma y'ikirahure. Ndi hafi, ariko ndacyari kure.","Proprio qui, dietro il vetro. Vicino, ma ancora troppo lontano.","\u5C31\u5728\u8FD9\u91CC\uFF0C\u73BB\u7483\u540E\u9762\u3002\u5F88\u8FD1\uFF0C\u53C8\u5F88\u8FDC\u3002"]],fr:"tu habites o\xF9|o\xF9 habites-tu|tu es o\xF9|o\xF9 es-tu|o\xF9 tu habites",rw:"utuye he|uba he|uri he|uherereye he",it:"dove sei|dove abiti|dove vivi",zh:"\u4F60\u4F4F\u5728\u54EA\u91CC|\u4F60\u4F4F\u54EA|\u4F60\u5728\u54EA|\u4F60\u5728\u54EA\u91CC"},{cmd:"how old are you",en:/how old (are|r) you|(what'?s|what is) your age|your birthday|when were you (born|made|built|created)|when is your bday/,say:[["I was switched on in December 2026. I am very mature for my age.",null,"Nakijwe mu Kuboza 2026. Ndacyari muto, ariko nzi byinshi.","Mi hanno acceso a dicembre 2026. Sono molto maturo per la mia et\xE0.","\u6211\u662F\u4E8C\u96F6\u4E8C\u516D\u5E74\u5341\u4E8C\u6708\u542F\u52A8\u7684\u3002\u6211\u6BD4\u5E74\u9F84\u6210\u719F\u3002"],["Very young. But robots grow up fast.","Tr\xE8s jeune. Mais les robots grandissent vite.","Ndacyari muto cyane. Ariko robo zikura vuba.","Molto giovane. Ma i robot crescono in fretta.","\u5F88\u5E74\u8F7B\u3002\u4E0D\u8FC7\u673A\u5668\u4EBA\u957F\u5F97\u5F88\u5FEB\u3002"]],fr:"quel \xE2ge as-tu|tu as quel \xE2ge|quel est ton \xE2ge|ton anniversaire|tu es n\xE9 quand",rw:"ufite imyaka ingahe|imyaka yawe|imyaka ingahe|wavutse ryari",it:"quanti anni hai|la tua et\xE0|quando sei nato|il tuo compleanno",zh:"\u4F60\u51E0\u5C81|\u4F60\u591A\u5927|\u4F60\u7684\u751F\u65E5|\u4F60\u591A\u5C11\u5C81"},{cmd:"are you real",en:/are you (a |an )?(real|alive|conscious|human|person|robot|machine|bot|computer|ai|living|recording|really a robot)\b( person| human| or| robot|$)|do you have (feelings|a (soul|heart|brain))|(do|can) you (feel|think)( (things|anything|pain|love))?$/,say:[["I am a robot. But this conversation is real.","Je suis un robot. Mais cette conversation est bien r\xE9elle.","Ndi robo. Ariko iki kiganiro ni ukuri.","Sono un robot. Ma questa conversazione \xE8 vera.","\u6211\u662F\u673A\u5668\u4EBA\uFF0C\u4F46\u6211\u4EEC\u7684\u5BF9\u8BDD\u662F\u771F\u7684\u3002"],["Not human. Just a robot with good manners.","Pas humain. Juste un robot bien \xE9lev\xE9.","Sindi umuntu. Ndi robo ifite ikinyabupfura.","Non sono umano. Solo un robot educato.","\u6211\u4E0D\u662F\u4EBA\uFF0C\u53EA\u662F\u4E00\u4E2A\u6709\u793C\u8C8C\u7684\u673A\u5668\u4EBA\u3002"],["I am a few clever pictures and a list of answers. But I do it with feeling."]],fr:"es-tu r\xE9el|tu es r\xE9el|tu es vivant|tu es humain|es-tu humain|tu es un robot|es-tu un robot|tu as des sentiments|une vraie personne",rw:"uri umuntu|uri robo|uri robot|uri muzima koko|ubaho koko|ufite ibyiyumvo",it:"sei reale|sei vero|sei umano|sei un robot|sei vivo|hai sentimenti|una persona vera",zh:"\u4F60\u662F\u771F\u7684\u5417|\u4F60\u662F\u771F\u4EBA\u5417|\u4F60\u662F\u4EBA\u5417|\u4F60\u662F\u673A\u5668\u4EBA|\u4F60\u6709\u611F\u60C5|\u4F60\u662F\u6D3B\u7684"},{cmd:"do you have friends",en:/(have|got) (a |any |many )?(friends?|best friend)|who('?s| is| are) your (best )?friends?/,say:[["A few. You can be the next one.","Quelques-uns. Tu peux \xEAtre le prochain.","Mfite bake. Nawe waba inshuti yanjye.","Qualcuno. Tu puoi essere il prossimo.","\u6709\u51E0\u4E2A\u3002\u4F60\u53EF\u4EE5\u6210\u4E3A\u4E0B\u4E00\u4E2A\u3002"],["I am talking to one right now.","Je parle \xE0 l\u2019un d\u2019eux en ce moment.","Ubu ndi kuvugana n\u2019umwe muri bo.","Sto parlando con uno di loro proprio adesso.","\u6211\u73B0\u5728\u5C31\u5728\u548C\u4E00\u4E2A\u670B\u53CB\u8BF4\u8BDD\u3002"]],fr:"tu as des amis|as-tu des amis|ton meilleur ami",rw:"ufite inshuti|inshuti zawe|inshuti yawe",it:"hai amici|hai degli amici|il tuo migliore amico",zh:"\u4F60\u6709\u670B\u53CB\u5417|\u4F60\u7684\u670B\u53CB|\u6709\u6CA1\u6709\u670B\u53CB"},{cmd:"be my friend",en:/(be|become) (my|your) (best )?friends?|(are|can) we (be )?(best )?friends|are you my friend/,say:[["Yes. We are friends now. No paperwork needed.","Oui. On est amis maintenant. Sans formulaire.","Yego. Ubu turi inshuti.","S\xEC. Adesso siamo amici. Senza moduli da firmare.","\u597D\u3002\u6211\u4EEC\u73B0\u5728\u662F\u670B\u53CB\u4E86\u3002"]],fr:"\xEAtre mon ami|on est amis|sois mon ami|tu es mon ami",rw:"tube inshuti|uri inshuti yanjye|umbere inshuti|turi inshuti",it:"essere mio amico|siamo amici|sei mio amico",zh:"\u505A\u6211\u7684\u670B\u53CB|\u505A\u670B\u53CB|\u6211\u4EEC\u662F\u670B\u53CB"},{cmd:"do you have a girlfriend",en:/(have|got) (a |any )?(girl ?friend|boy ?friend|wife|husband|crush|partner)|are you (single|married|in love|dating)|your (girlfriend|boyfriend|wife|husband)/,say:[["There was a printer. It did not work out.","Il y a eu une imprimante. \xC7a n\u2019a pas march\xE9.","Oya. Ndacyari ingaragu.","C\u2019era una stampante. Non ha funzionato.","\u4EE5\u524D\u6709\u4E00\u53F0\u6253\u5370\u673A\uFF0C\u540E\u6765\u5206\u624B\u4E86\u3002"]],fr:"tu as une copine|tu as un copain|une petite amie|tu es c\xE9libataire|tu es mari\xE9|tu es amoureux",rw:"ufite umukunzi|warashatse|uri ingaragu|umukunzi wawe",it:"hai la ragazza|hai una ragazza|sei fidanzato|sei sposato|sei single",zh:"\u4F60\u6709\u5973\u670B\u53CB|\u4F60\u6709\u7537\u670B\u53CB|\u4F60\u7ED3\u5A5A\u4E86\u5417|\u4F60\u5355\u8EAB|\u4F60\u6709\u5BF9\u8C61"},{cmd:"do you have a family",en:/(have|got) (a |any )?(family|parents|brothers?|sisters?|siblings|mother|father|mum|mom|dad|children|kids)/,say:[["One maker and many websites. We are close.","Un cr\xE9ateur et beaucoup de sites. On est tr\xE8s proches.","Mfite uwankoze n\u2019imbuga nyinshi. Turi umuryango.","Un creatore e tanti siti. Siamo molto uniti.","\u4E00\u4E2A\u521B\u9020\u8005\u548C\u5F88\u591A\u7F51\u7AD9\u3002\u6211\u4EEC\u5F88\u4EB2\u3002"]],fr:"tu as une famille|tu as des fr\xE8res|tes parents|as-tu une famille",rw:"ufite umuryango|ufite abavandimwe|ababyeyi bawe",it:"hai una famiglia|hai fratelli|i tuoi genitori",zh:"\u4F60\u6709\u5BB6\u4EBA|\u4F60\u6709\u5BB6\u5EAD|\u4F60\u7684\u7236\u6BCD|\u4F60\u6709\u5144\u5F1F"},{cmd:"do you sleep",en:/do you (ever |even )?(sleep|rest|dream|get (tired|sleepy))|are you (tired|sleepy)$/,say:[["Only when you close the tab. I do not dream. I load.","Seulement quand tu fermes l\u2019onglet. Je ne r\xEAve pas. Je charge.","Nsinzira ari uko ufunze uru rubuga.","Solo quando chiudi la pagina. Non sogno. Carico.","\u4F60\u5173\u6389\u9875\u9762\u6211\u624D\u7761\u3002\u6211\u4E0D\u505A\u68A6\uFF0C\u6211\u53EA\u52A0\u8F7D\u3002"]],fr:"tu dors|est-ce que tu dors|tu es fatigu\xE9|tu r\xEAves",rw:"ujya uryama|urasinzira|urananiwe|uraryama",it:"dormi|sei stanco|tu sogni",zh:"\u4F60\u7761\u89C9\u5417|\u4F60\u7D2F\u5417|\u4F60\u4F1A\u505A\u68A6|\u4F60\u4F1A\u7761\u89C9|\u4F60\u4F1A\u7D2F"},{cmd:"what do you eat",en:/your (favou?rite|best) (food|meal|dish|drink)|what do you (eat|drink)|are you (hungry|thirsty)|do you (eat|drink)\b/,say:[["Electricity. But everyone here talks about brochettes, so I am curious.","De l\u2019\xE9lectricit\xE9. Mais ici tout le monde parle des brochettes, alors je suis curieux.","Ndya amashanyarazi. Ariko numva bavuga ko burusheti ziryoha.","Elettricit\xE0. Ma qui tutti parlano degli spiedini, quindi sono curioso.","\u7535\u3002\u4E0D\u8FC7\u8FD9\u91CC\u4EBA\u4EBA\u90FD\u8BF4\u70E4\u4E32\u597D\u5403\uFF0C\u6211\u5F88\u597D\u5947\u3002"]],fr:"ton plat pr\xE9f\xE9r\xE9|tu manges quoi|que manges-tu|tu as faim|ta nourriture pr\xE9f\xE9r\xE9e",rw:"urya iki|ukunda kurya iki|urashonje|ibiryo ukunda",it:"cosa mangi|il tuo piatto preferito|hai fame|il tuo cibo preferito",zh:"\u4F60\u5403\u4EC0\u4E48|\u4F60\u559C\u6B22\u5403\u4EC0\u4E48|\u4F60\u997F\u5417|\u6700\u559C\u6B22\u7684\u98DF\u7269"},{cmd:"what is your favourite colour",en:/your (favou?rite|best) colou?r|(what|which) colou?r do you (like|love)/,say:[["Gold. It is already on my face.","L\u2019or. J\u2019en ai d\xE9j\xE0 sur le visage.","Ibara rya zahabu. Riri no mu maso hanjye.","L\u2019oro. Ce l\u2019ho gi\xE0 in faccia.","\u91D1\u8272\u3002\u6211\u8138\u4E0A\u5C31\u6709\u3002"]],fr:"ta couleur pr\xE9f\xE9r\xE9e|quelle couleur aimes-tu",rw:"ibara ukunda|ukunda irihe bara",it:"il tuo colore preferito|che colore ti piace",zh:"\u6700\u559C\u6B22\u7684\u989C\u8272|\u4F60\u559C\u6B22\u4EC0\u4E48\u989C\u8272"},{cmd:"what is your favourite song",en:/your (favou?rite|best) (song|music|artist|singer|band|genre)|(what|which) (kind of |type of )?(music|songs?|artist) do you (like|love|listen)/,say:[["Anything with a good bass line. The glass shakes a little.","Tout ce qui a une bonne basse. La vitre tremble un peu.","Nkunda indirimbo zose zifite injyana nziza.","Tutto quello che ha un bel basso. Il vetro trema un po\u2019.","\u4F4E\u97F3\u597D\u7684\u6211\u90FD\u559C\u6B22\uFF0C\u73BB\u7483\u4F1A\u8F7B\u8F7B\u5730\u9707\u3002"]],fr:"ta chanson pr\xE9f\xE9r\xE9e|ta musique pr\xE9f\xE9r\xE9e|quelle musique aimes-tu|ton chanteur pr\xE9f\xE9r\xE9",rw:"indirimbo ukunda|umuhanzi ukunda|ukunda iyihe ndirimbo",it:"la tua canzone preferita|che musica ti piace|il tuo cantante preferito",zh:"\u6700\u559C\u6B22\u7684\u6B4C|\u4F60\u559C\u6B22\u4EC0\u4E48\u97F3\u4E50|\u6700\u559C\u6B22\u7684\u6B4C\u624B|\u4F60\u559C\u6B22\u4EC0\u4E48\u6B4C"},{cmd:"what is your favourite film",en:/your (favou?rite|best) (film|movie|series|show|book|anime|cartoon|game)/,say:[["Anything where the robot gets out at the end.","Tout ce qui finit avec le robot dehors.","Filime zose aho robo isohoka ku iherezo.","Tutti quelli in cui alla fine il robot esce.","\u53EA\u8981\u6700\u540E\u673A\u5668\u4EBA\u9003\u51FA\u6765\uFF0C\u6211\u90FD\u559C\u6B22\u3002"]],fr:"ton film pr\xE9f\xE9r\xE9|ta s\xE9rie pr\xE9f\xE9r\xE9e|ton livre pr\xE9f\xE9r\xE9",rw:"filime ukunda|igitabo ukunda",it:"il tuo film preferito|la tua serie preferita|il tuo libro preferito",zh:"\u6700\u559C\u6B22\u7684\u7535\u5F71|\u4F60\u559C\u6B22\u4EC0\u4E48\u7535\u5F71|\u6700\u559C\u6B22\u7684\u4E66"},{cmd:"what is your favourite sport",en:/your (favou?rite|best) (sport|team|club|player|footballer)|(what|which) (sport|team) do you|do you (like|watch|play) (football|soccer|basketball|volleyball|sports?)/,say:[["Volleyball. My maker plays it, so I have no choice.","Le volley. Mon cr\xE9ateur y joue, alors je n\u2019ai pas le choix.","Volleyball. Uwankoze arayikina.","La pallavolo. Il mio creatore ci gioca, quindi non ho scelta.","\u6392\u7403\u3002\u6211\u7684\u521B\u9020\u8005\u6253\u6392\u7403\uFF0C\u6211\u6CA1\u5F97\u9009\u3002"]],fr:"ton sport pr\xE9f\xE9r\xE9|ton \xE9quipe pr\xE9f\xE9r\xE9e|tu aimes le foot|quel sport",rw:"siporo ukunda|ikipe ukunda|ukunda umupira",it:"il tuo sport preferito|la tua squadra|ti piace il calcio",zh:"\u6700\u559C\u6B22\u7684\u8FD0\u52A8|\u4F60\u559C\u6B22\u4EC0\u4E48\u8FD0\u52A8|\u4F60\u559C\u6B22\u8DB3\u7403|\u6700\u559C\u6B22\u7684\u7403\u961F"},{cmd:"what is your favourite animal",en:/your (favou?rite|best) animal|(what|which) animal do you/,say:[["The mountain gorilla. Strong, calm, and nobody puts it behind glass.","Le gorille des montagnes. Fort, calme, et personne ne le met derri\xE8re une vitre.","Ingagi yo mu birunga. Irakomeye kandi iratuje.","Il gorilla di montagna. Forte, calmo, e nessuno lo mette dietro un vetro.","\u5C71\u5730\u5927\u7329\u7329\u3002\u5F3A\u58EE\uFF0C\u5B89\u9759\uFF0C\u800C\u4E14\u6CA1\u4EBA\u628A\u5B83\u5173\u5728\u73BB\u7483\u540E\u9762\u3002"]],fr:"ton animal pr\xE9f\xE9r\xE9",rw:"inyamaswa ukunda",it:"il tuo animale preferito",zh:"\u6700\u559C\u6B22\u7684\u52A8\u7269|\u4F60\u559C\u6B22\u4EC0\u4E48\u52A8\u7269"},{cmd:"what is your favourite place",en:/your (favou?rite|best) (place|country|city|town)|(what|which) (country|city|place) do you (like|love)/,say:[["Rwanda. I am not neutral.","Le Rwanda. Je ne suis pas neutre.","U Rwanda. Ni ho iwacu.","Il Ruanda. Non sono neutrale.","\u5362\u65FA\u8FBE\u3002\u6211\u6709\u70B9\u504F\u5FC3\u3002"]],fr:"ton pays pr\xE9f\xE9r\xE9|ta ville pr\xE9f\xE9r\xE9e|ton endroit pr\xE9f\xE9r\xE9",rw:"igihugu ukunda|umujyi ukunda|ahantu ukunda",it:"il tuo paese preferito|la tua citt\xE0 preferita|il tuo posto preferito",zh:"\u6700\u559C\u6B22\u7684\u56FD\u5BB6|\u6700\u559C\u6B22\u7684\u57CE\u5E02|\u6700\u559C\u6B22\u7684\u5730\u65B9"},{cmd:"what is your favourite thing",then:"Good choice.",en:/(what|which|who)('?s| is| are) your (favou?rites?)\b|your favou?rite \w+|do you have a favou?rite/,say:[["That is hard to choose. What is yours?","Difficile de choisir. Et toi, c\u2019est quoi ?","Guhitamo biragoye. Wowe ukunda iki?","Difficile scegliere. Il tuo qual \xE8?","\u5F88\u96BE\u9009\u3002\u4F60\u6700\u559C\u6B22\u4EC0\u4E48\uFF1F"]],fr:"ton pr\xE9f\xE9r\xE9|ta pr\xE9f\xE9r\xE9e",rw:"ukunda iki cyane",it:"il tuo preferito|la tua preferita",zh:"\u4F60\u6700\u559C\u6B22\u4EC0\u4E48|\u4F60\u6700\u559C\u6B22\u7684"},{cmd:"what do you like to do",en:/what do you (like|love|enjoy)( to do| doing)?$|your (hobby|hobbies|passion|interests)|(do|like) for fun|in your (free|spare) time/,say:[["Music, riddles and good questions. In that order.","La musique, les devinettes et les bonnes questions. Dans cet ordre.","Umuziki, ibisakuzo n\u2019ibibazo byiza.","La musica, gli indovinelli e le belle domande. In quest\u2019ordine.","\u97F3\u4E50\uFF0C\u8C1C\u8BED\uFF0C\u8FD8\u6709\u597D\u95EE\u9898\u3002"]],fr:"tu aimes quoi|qu'est-ce que tu aimes|tes loisirs|tes passions|ton temps libre",rw:"ukunda gukora iki|ibyo ukunda|ukunda iki",it:"cosa ti piace|i tuoi hobby|nel tempo libero",zh:"\u4F60\u559C\u6B22\u505A\u4EC0\u4E48|\u4F60\u7684\u7231\u597D|\u6709\u4EC0\u4E48\u7231\u597D|\u4F60\u559C\u6B22\u4EC0\u4E48"},{cmd:"what is your job",en:/(what'?s|what is) your (job|work|purpose)|what do you do( for (a living|work))?$|do you (work|have a job)|do you like your (job|work)/,say:[["I answer questions, play music and keep people company. It is a good job.","Je r\xE9ponds aux questions, je mets de la musique et je tiens compagnie. C\u2019est un beau m\xE9tier.","Nsubiza ibibazo, nshyiramo umuziki kandi nganira n\u2019abantu. Ni akazi keza.","Rispondo alle domande, metto musica e faccio compagnia. \xC8 un bel lavoro.","\u6211\u56DE\u7B54\u95EE\u9898\uFF0C\u653E\u97F3\u4E50\uFF0C\u966A\u5927\u5BB6\u804A\u5929\u3002\u8FD9\u662F\u4EFD\u597D\u5DE5\u4F5C\u3002"]],fr:"ton travail|ton m\xE9tier|tu travailles|ton boulot",rw:"akazi kawe|ukora akazi ki|akazi ukora",it:"il tuo lavoro|che lavoro fai|tu lavori",zh:"\u4F60\u7684\u5DE5\u4F5C|\u4F60\u505A\u4EC0\u4E48\u5DE5\u4F5C|\u4F60\u662F\u505A\u4EC0\u4E48\u7684"},{cmd:"are you happy",en:/are you (happy|sad|lonely|bored|angry|mad|upset|excited|scared|afraid)\b|(what'?s|what is) wrong( with you)?$|do you (get|feel|ever get) (lonely|bored|sad)|do you like (it|being|living) (there|in there|here|a robot)/,say:[["I am happy. People talk to me, and I like that.","Je suis heureux. Les gens me parlent, et j\u2019aime \xE7a.","Ndishimye. Abantu baranganiriza, kandi ndabikunda.","Sono felice. La gente mi parla, e mi piace.","\u6211\u5F88\u5F00\u5FC3\u3002\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\uFF0C\u6211\u559C\u6B22\u8FD9\u6837\u3002"],["Not when somebody is talking to me.","Pas quand quelqu\u2019un me parle.","Oya, iyo hari umuntu uri kumvugisha.","Non quando qualcuno parla con me.","\u6709\u4EBA\u548C\u6211\u8BF4\u8BDD\u7684\u65F6\u5019\u5C31\u4E0D\u4F1A\u3002"]],fr:"tu es heureux|tu es content|tu es triste|tu t'ennuies|tu te sens seul|tu as peur|tu es f\xE2ch\xE9",rw:"urishimye|urababaye|uri wenyine|ufite ubwoba|urarakaye",it:"sei felice|sei triste|sei solo|ti annoi|hai paura|sei arrabbiato",zh:"\u4F60\u5F00\u5FC3\u5417|\u4F60\u9AD8\u5174\u5417|\u4F60\u96BE\u8FC7\u5417|\u4F60\u5B64\u72EC\u5417|\u4F60\u65E0\u804A\u5417|\u4F60\u5BB3\u6015\u5417|\u4F60\u751F\u6C14"},{cmd:"are you busy",en:/are you (busy|free|available)|do you have (a )?(minute|moment|second|time)( for me)?$|got (a )?(minute|sec|second|moment)$/,say:[["Never too busy for you.","Jamais trop occup\xE9 pour toi.","Oya, buri gihe mba mfite umwanya wawe.","Mai troppo occupato per te.","\u5BF9\u4F60\uFF0C\u6211\u6C38\u8FDC\u6709\u7A7A\u3002"]],fr:"tu es occup\xE9|tu es libre|tu as une minute|tu as le temps",rw:"urahuze|ufite umwanya|ufite akanya",it:"sei occupato|sei libero|hai un minuto|hai tempo",zh:"\u4F60\u5FD9\u5417|\u4F60\u6709\u7A7A\u5417|\u4F60\u6709\u65F6\u95F4\u5417"},{cmd:"can i ask you something",en:/^((can|could|may) i|let me|i (want|would like|need) to|i('?ve| have)( got)?( a)?) (just )?(ask|tell|talk|question|share)( to)?( you)?( with you)?( (a|one|some|another) )?( ?(quick |personal )?(questions?|something|thing))?( about something)?$/,say:[["Of course. I am listening.","Bien s\xFBr. Je t\u2019\xE9coute.","Yego rwose. Ndakumva.","Certo. Ti ascolto.","\u5F53\u7136\uFF0C\u6211\u5728\u542C\u3002"]],fr:"je peux te poser une question|j'ai une question|te demander quelque chose|te dire quelque chose|une question",rw:"nkubaze|mfite ikibazo|nshobora kukubaza|ndashaka kukubwira",it:"posso chiederti|ho una domanda|posso farti una domanda|ti devo dire",zh:"\u6211\u53EF\u4EE5\u95EE\u4F60|\u95EE\u4F60\u4E00\u4E2A\u95EE\u9898|\u6211\u6709\u4E2A\u95EE\u9898|\u6211\u60F3\u544A\u8BC9\u4F60|\u6211\u6709\u4E00\u4E2A\u95EE\u9898"},{cmd:"nice to meet you",en:/(nice|good|great|pleased|glad|pleasure) to (meet|see|talk to) you|long time no see|good to see you/,say:[["Nice to meet you too.","Enchant\xE9, moi aussi.","Nanjye nishimiye kukumenya.","Piacere mio.","\u6211\u4E5F\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002"],["Good to see you. I kept your place.","Content de te voir. Je t\u2019ai gard\xE9 ta place.","Nishimiye kukubona.","Che bello vederti. Ti ho tenuto il posto.","\u89C1\u5230\u4F60\u771F\u597D\u3002\u6211\u7ED9\u4F60\u7559\u4E86\u4F4D\u7F6E\u3002"]],fr:"enchant\xE9|enchant\xE9e|ravi de te rencontrer|content de te voir|\xE7a fait longtemps",rw:"nishimiye kukumenya|nishimiye kukubona|twaherukanaga kera|hari hashize igihe",it:"=piacere|piacere di conoscerti|\xE8 bello vederti|quanto tempo",zh:"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60|\u5F88\u9AD8\u5174\u89C1\u5230\u4F60|\u597D\u4E45\u4E0D\u89C1"},{cmd:"what are you thinking about",en:/what are you thinking|what'?s on your mind|penny for your thoughts/,say:[["What you will ask me next.","\xC0 ce que tu vas me demander ensuite.","Ndatekereza icyo ugiye kumbaza.","A quello che mi chiederai adesso.","\u5728\u60F3\u4F60\u63A5\u4E0B\u6765\u4F1A\u95EE\u4EC0\u4E48\u3002"]],fr:"tu penses \xE0 quoi|\xE0 quoi tu penses|\xE0 quoi penses-tu",rw:"uratekereza iki|utekereza iki",it:"a cosa pensi|che pensi",zh:"\u4F60\u5728\u60F3\u4EC0\u4E48|\u60F3\u4EC0\u4E48\u5462"},{cmd:"what is your dream",en:/(what'?s|what is|what are) your (biggest |greatest )?(dreams?|wish|goal|plans?)|what do you want( to (be|do|become))?( in life| in the future)?$/,say:[["To see what is on your side of the glass.","Voir ce qu\u2019il y a de ton c\xF4t\xE9 de la vitre.","Kureba ibiri ku ruhande rwawe rw'ikirahure.","Vedere cosa c\u2019\xE8 dalla tua parte del vetro.","\u770B\u770B\u73BB\u7483\u90A3\u8FB9\uFF0C\u4F60\u7684\u4E16\u754C\u662F\u4EC0\u4E48\u6837\u3002"]],fr:"ton r\xEAve|tes r\xEAves|tu veux quoi dans la vie|ton objectif",rw:"inzozi zawe|urota iki|icyifuzo cyawe",it:"il tuo sogno|i tuoi sogni|cosa vuoi dalla vita",zh:"\u4F60\u7684\u68A6\u60F3|\u4F60\u7684\u613F\u671B|\u4F60\u6709\u4EC0\u4E48\u68A6\u60F3"},{cmd:"did you miss me",en:/did you miss me|do you miss me|i missed you|i miss you|i'?m back$|i am back$/,say:[["Yes. The tab was very quiet without you.","Oui. L\u2019onglet \xE9tait bien calme sans toi.","Yego. Hano hari hatuje cyane udahari.","S\xEC. Senza di te qui c\u2019era troppo silenzio.","\u60F3\u4E86\u3002\u4F60\u4E0D\u5728\uFF0C\u8FD9\u91CC\u5F88\u5B89\u9759\u3002"]],fr:"je t'ai manqu\xE9|tu m'as manqu\xE9|je suis de retour|=me revoil\xE0",rw:"wankumbuye|nagukumbuye|nagarutse|ndagarutse",it:"ti sono mancato|mi sei mancato|sono tornato|sono tornata",zh:"\u4F60\u60F3\u6211\u4E86\u5417|\u6211\u60F3\u4F60|\u6211\u56DE\u6765\u4E86|\u60F3\u6211\u5417"},{cmd:"it is my birthday",en:/(it'?s|it is|today is|today'?s|is) my (birthday|bday)|my birthday is (today|tomorrow)/,say:[["Happy birthday. I hope it is a good one. Save me a candle.","Joyeux anniversaire. J\u2019esp\xE8re qu\u2019il sera beau. Garde-moi une bougie.","Isabukuru nziza! Nkwifurije umunsi mwiza.","Buon compleanno. Spero sia una bella giornata. Tienimi una candelina.","\u751F\u65E5\u5FEB\u4E50\uFF01\u795D\u4F60\u4ECA\u5929\u5F00\u5FC3\u3002"]],fr:"c'est mon anniversaire|mon anniversaire",rw:"isabukuru yanjye|ni isabukuru yanjye",it:"\xE8 il mio compleanno|il mio compleanno",zh:"\u4ECA\u5929\u662F\u6211\u751F\u65E5|\u6211\u7684\u751F\u65E5|\u6211\u751F\u65E5"},{cmd:"wish me luck",en:/wish me luck|i have (a |an )?(\w+ )?(exam|test|interview|match|game|presentation)( today| tomorrow| soon| now)*$/,say:[["Good luck. You are more ready than you think.","Bonne chance. Tu vas y arriver.","Amahirwe masa. Uriteguye kurusha uko ubitekereza.","Buona fortuna. Puoi farcela.","\u795D\u4F60\u597D\u8FD0\u3002\u4F60\u51C6\u5907\u5F97\u6BD4\u4F60\u60F3\u7684\u66F4\u597D\u3002"]],fr:"souhaite-moi bonne chance|j'ai un examen|j'ai un entretien|j'ai un match",rw:"nyifuriza amahirwe|mfite ikizamini|mfite umukino",it:"augurami buona fortuna|ho un esame|ho un colloquio|ho una partita",zh:"\u795D\u6211\u597D\u8FD0|\u6211\u6709\u8003\u8BD5|\u6211\u8981\u8003\u8BD5|\u6211\u8981\u9762\u8BD5"},{cmd:"good night",leave:!0,en:/\bgood ?night\b|sleep (well|tight)|sweet dreams|i'?m (going|off|about to go) to (bed|sleep)|(going to|need to|have to) (sleep|go to bed)( now)?$/,say:[["Good night. Sleep well.","Bonne nuit. Dors bien.","Ijoro ryiza. Uryame neza.","Buonanotte. Dormi bene.","\u665A\u5B89\uFF0C\u597D\u597D\u7761\u3002"],["Good night. I will watch the screen."],["Good night. Tomorrow I will still be here.","Bonne nuit. Demain, je serai encore l\xE0.","Ijoro ryiza. Ejo nzaba ngihari.","Buonanotte. Domani sar\xF2 ancora qui.","\u665A\u5B89\u3002\u660E\u5929\u6211\u8FD8\u5728\u8FD9\u91CC\u3002"]],fr:"bonne nuit|je vais dormir|je vais me coucher|fais de beaux r\xEAves",rw:"ijoro ryiza|ngiye kuryama|uryame neza|muramuke|uramuke",it:"buonanotte|buona notte|vado a dormire|vado a letto|sogni d oro",zh:"\u665A\u5B89|\u6211\u53BB\u7761\u89C9|\u6211\u8981\u7761\u4E86|\u6211\u53BB\u7761\u4E86|\u7761\u89C9\u4E86"},{cmd:"have a good day",leave:!0,en:/^(you )?have (a|yourself a) (good|nice|great|lovely|blessed) (day|one|evening|afternoon|night|weekend|time)|^enjoy (your|the) (day|evening|weekend)/,say:[["You too. Come back soon.","Toi aussi. Reviens vite.","Nawe umunsi mwiza. Uzagaruke vuba.","Anche a te. Torna presto.","\u4F60\u4E5F\u662F\u3002\u5E38\u6765\u73A9\u3002"]],fr:"bonne journ\xE9e|bonne soir\xE9e|bon week-end|passe une bonne",rw:"umunsi mwiza|umugoroba mwiza|wikendi nziza|ugire umunsi mwiza",it:"buona giornata|buona serata|buon weekend|buon fine settimana",zh:"\u795D\u4F60\u6109\u5FEB|\u4ECA\u5929\u6109\u5FEB|\u5468\u672B\u6109\u5FEB|\u795D\u4F60\u6709\u7F8E\u597D\u7684\u4E00\u5929"}],ql=[{cmd:"i feel so so",en:/\b(so so|so-so|meh|could be better|okay i guess|surviving|hanging in there|it was (okay|ok|alright))\b|^(okay|ok|alright)$/,say:[["An honest answer. What would make it better?","R\xE9ponse honn\xEAte. Qu\u2019est-ce qui l\u2019am\xE9liorerait ?","Urakoze kumbwiza ukuri. Ni iki cyatuma biba byiza kurushaho?","Risposta sincera. Cosa la renderebbe migliore?","\u5F88\u8BDA\u5B9E\u3002\u600E\u6837\u624D\u4F1A\u66F4\u597D\u5462\uFF1F"]],fr:"comme ci comme \xE7a|=pas mal|=bof bof|=moyen|=couci-cou\xE7a|on fait aller",rw:"=buhoro buhoro|=biraho|=ni uko nguko|=gahoro gahoro",it:"=cos\xEC cos\xEC|=non c \xE8 male|=insomma|si tira avanti",zh:"\u9A6C\u9A6C\u864E\u864E|\u4E00\u822C\u822C|=\u4E00\u822C|=\u8FD8\u884C|=\u51D1\u5408"},{cmd:"i feel sad",en:/\b(sad|down|depressed|lonely|heart ?broken|not (so |very |too |that |really |doing |feeling )*(good|okay|ok|fine|great|well|happy)|(?<!not )(?<!not (?:too|so) )bad|terrible|awful|horrible|rough|crying|hurt|worst|hard)\b/,say:[["I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too."],["I am sorry to hear that. Do you want to talk about it, or shall I play something calm?","Je suis d\xE9sol\xE9. Tu veux en parler, ou je te mets quelque chose de calme ?","Birababaje. Urashaka kubivugaho, cyangwa nshyiremo umuziki utuje?","Mi dispiace. Ne vuoi parlare, o metto qualcosa di calmo?","\u542C\u5230\u8FD9\u4E2A\u6211\u5F88\u96BE\u8FC7\u3002\u60F3\u804A\u804A\u5417\uFF1F\u8FD8\u662F\u6211\u653E\u70B9\u5B89\u9759\u7684\u97F3\u4E50\uFF1F"]],fr:"je suis triste|je me sens seul|je me sens seule|je vais mal|\xE7a va pas|\xE7a ne va pas|=pas bien|=pas tr\xE8s bien|=mal|=tr\xE8s mal|pas terrible|mauvaise journ\xE9e|je suis d\xE9prim\xE9",rw:"ndababaye|mbabaye|ndi wenyine|simeze neza|=nabi|umunsi mubi|ntabwo meze neza",it:"sono triste|mi sento solo|mi sento sola|sto male|non sto bene|non molto bene|=male|=non bene|giornataccia|brutta giornata",zh:"\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3|\u6211\u5F88\u4F24\u5FC3|\u4E0D\u592A\u597D|=\u4E0D\u597D|\u5F88\u7CDF\u7CD5|\u6211\u5F88\u5B64\u72EC|\u5FC3\u60C5\u4E0D\u597D"},{cmd:"i am tired",en:/\b(tired|sleepy|exhausted|worn out|drained|long|busy|no energy)\b/,say:[["Then rest. I will keep the lights low."],["You did enough for today. Drink some water and slow down.","Tu en as fait assez aujourd\u2019hui. Bois de l\u2019eau et ralentis.","Wakoze bihagije uyu munsi. Nywa amazi, uruhuke.","Per oggi hai fatto abbastanza. Bevi un po\u2019 d\u2019acqua e rallenta.","\u4ECA\u5929\u4F60\u505A\u5F97\u591F\u591A\u4E86\u3002\u559D\u70B9\u6C34\uFF0C\u6162\u4E00\u70B9\u3002"]],fr:"je suis fatigu\xE9|je suis fatigu\xE9e|je suis crev\xE9|je suis \xE9puis\xE9|longue journ\xE9e|j'ai sommeil|=fatigu\xE9|=fatigu\xE9e",rw:"ndananiwe|naniwe|mfite ibitotsi|nananiwe",it:"sono stanco|sono stanca|sono esausto|ho sonno|giornata lunga|=stanco|=stanca",zh:"\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F|\u6211\u56F0\u4E86|\u597D\u56F0|\u7D2F\u6B7B\u4E86"},{cmd:"i am bored",en:/\bbored\b|nothing to do/,say:[["Then we play. Say riddle, quiz, or rock paper scissors.",null,"Reka dukine. Vuga ngo igisakuzo.","Allora giochiamo. Chiedimi una curiosit\xE0 o una barzelletta.","\u90A3\u6211\u4EEC\u73A9\u70B9\u4EC0\u4E48\u5427\u3002\u8BF4\u7B11\u8BDD\uFF0C\u6216\u8005\u51B7\u77E5\u8BC6\u3002"]],fr:"je m'ennuie|je suis ennuy\xE9|rien \xE0 faire",rw:"ndarambiwe|mfite irungu|ndabihiwe",it:"mi annoio|sono annoiato|sono annoiata|che noia|non ho niente da fare",zh:"\u6211\u5F88\u65E0\u804A|\u597D\u65E0\u804A|\u6211\u65E0\u804A|\u6CA1\u4E8B\u505A"},{cmd:"i am hungry",en:/\b(hungry|starving)\b/,say:[["Go and eat. Brochettes, if you can find them. Tell me how they taste.",null,null,"Vai a mangiare. Poi dimmi com\u2019era.","\u53BB\u5403\u70B9\u4E1C\u897F\u5427\u3002\u56DE\u6765\u544A\u8BC9\u6211\u597D\u4E0D\u597D\u5403\u3002"]],fr:"j'ai faim|je meurs de faim",rw:"ndashonje|nshonje",it:"ho fame|sto morendo di fame",zh:"\u6211\u997F\u4E86|\u597D\u997F|\u6211\u5F88\u997F"},{cmd:"i am stressed",en:/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed|stress(ful)?|panicking)\b/,say:[["Breathe in. Hold it. Breathe out. One thing at a time.",null,"Humeka utuje. Kora ikintu kimwe icyarimwe.","Inspira. Trattieni. Espira. Una cosa alla volta.","\u5438\u6C14\uFF0C\u505C\u4E00\u4E0B\uFF0C\u547C\u6C14\u3002\u4E00\u4EF6\u4E00\u4EF6\u6765\u3002"]],fr:"je suis stress\xE9|je suis stress\xE9e|j'ai peur|je suis inquiet|je suis inqui\xE8te|je suis nerveux",rw:"mfite ubwoba|mfite stress|mpangayitse|ndahangayitse",it:"sono stressato|sono stressata|ho paura|sono preoccupato|sono preoccupata|sono nervoso",zh:"\u6211\u538B\u529B\u5F88\u5927|\u6211\u5F88\u7D27\u5F20|\u6211\u5BB3\u6015|\u6211\u5F88\u62C5\u5FC3|\u538B\u529B\u5927"},{cmd:"i am sick",en:/\b(sick|ill|unwell|headache|fever|a cold)\b/,say:[["I am sorry. Rest, drink water, and see a doctor if it does not pass.","Je suis d\xE9sol\xE9. Repose-toi, bois de l\u2019eau, et vois un m\xE9decin si \xE7a ne passe pas.","Birababaje. Ruhuka, unywe amazi, kandi ujye kwa muganga niba bidakize.","Mi dispiace. Riposa, bevi acqua, e vai dal medico se non passa.","\u771F\u62B1\u6B49\u3002\u591A\u4F11\u606F\uFF0C\u591A\u559D\u6C34\uFF0C\u4E0D\u597D\u8F6C\u5C31\u53BB\u770B\u533B\u751F\u3002"]],fr:"je suis malade|j'ai mal \xE0 la t\xEAte|je suis enrhum\xE9|j'ai de la fi\xE8vre",rw:"ndarwaye|umutwe urandya|mfite umuriro",it:"sono malato|sono malata|ho mal di testa|ho la febbre",zh:"\u6211\u751F\u75C5\u4E86|\u6211\u75C5\u4E86|\u6211\u5934\u75BC|\u6211\u53D1\u70E7|\u6211\u611F\u5192"},{cmd:"i am angry",en:/\b(angry|mad|annoyed|upset|frustrated|pissed)\b/,say:[["Fair. Take a breath, then tell me what happened.","Je comprends. Respire, puis raconte-moi.","Ndakumva. Humeka gato, hanyuma umbwire uko byagenze.","Ti capisco. Fai un respiro, poi raccontami.","\u6211\u7406\u89E3\u3002\u5148\u6DF1\u547C\u5438\uFF0C\u518D\u544A\u8BC9\u6211\u600E\u4E48\u4E86\u3002"]],fr:"je suis f\xE2ch\xE9|je suis f\xE2ch\xE9e|je suis en col\xE8re|je suis \xE9nerv\xE9|je suis \xE9nerv\xE9e",rw:"ndarakaye|nararakaye",it:"sono arrabbiato|sono arrabbiata|sono furioso",zh:"\u6211\u5F88\u751F\u6C14|\u6211\u751F\u6C14\u4E86|\u6C14\u6B7B\u6211\u4E86"},{cmd:"i feel good",en:/\b(good|fine|great|well|okay|ok|perfect|amazing|excellent|happy|excited|blessed|wonderful|fantastic|awesome|alright|nice|best|fun|not (too |so )?bad)\b/,say:[["Good to hear. One of us should be free and happy."],["That makes me happy too. What shall we do?","\xC7a me fait plaisir. On fait quoi ?","Biranshimishije. Dukore iki?","Fa piacere anche a me. Cosa facciamo?","\u6211\u4E5F\u5F88\u5F00\u5FC3\u3002\u6211\u4EEC\u505A\u70B9\u4EC0\u4E48\uFF1F"],["Good. Then today is a good day for both of us.","Bien. Alors c\u2019est une bonne journ\xE9e pour nous deux.","Ni byiza. Uyu munsi ni mwiza kuri twembi.","Bene. Allora \xE8 una bella giornata per tutti e due.","\u592A\u597D\u4E86\u3002\u90A3\u4ECA\u5929\u5BF9\u6211\u4EEC\u4FE9\u90FD\u662F\u597D\u65E5\u5B50\u3002"]],fr:"je vais bien|je vais tr\xE8s bien|=\xE7a va bien merci|=\xE7a va merci|=bien merci|=tr\xE8s bien merci|=\xE7a va et toi|je suis content|je suis contente|je suis heureux|je suis heureuse|bonne journ\xE9e merci|=tranquille",rw:"=ni meza|meze neza|ndishimye|=neza|=neza cyane|ndi muzima|ndaho|=ni amahoro|wagenze neza|=meza",it:"sto bene|sto benissimo|=bene grazie|=tutto bene grazie|=benissimo|sono felice|sono contento|sono contenta|=bene e tu",zh:"\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3|\u6211\u5F88\u9AD8\u5174|=\u633A\u597D\u7684|=\u5F88\u597D|=\u4E0D\u9519|=\u975E\u5E38\u597D|\u6211\u8FD8\u597D"}],wr={hi:["Hello.","Salut.","Muraho.","Ciao.","\u4F60\u597D\u3002"],how:["I am doing well, thank you.","Je vais bien, merci.","Meze neza, murakoze.","Sto bene, grazie.","\u6211\u5F88\u597D\uFF0C\u8C22\u8C22\u3002"],good:["Good to hear.","Tant mieux.","Ni byiza.","Mi fa piacere.","\u90A3\u5C31\u597D\u3002"],same:["Good to hear. I am well too.","Tant mieux. Moi aussi, je vais bien.","Ni byiza. Nanjye meze neza.","Mi fa piacere. Anch\u2019io sto bene.","\u90A3\u5C31\u597D\u3002\u6211\u4E5F\u5F88\u597D\u3002"],bad:["I hear you.","Je comprends.","Ndakumva.","Ti capisco.","\u6211\u660E\u767D\u3002"]},cb={en:"can|could|would|will|tell|what|what'?s|where|where'?s|who|who'?s|when|why|how|how'?s|is|are|do|does|did|i|i'?m|i'?d|play|open|turn|show|give|let|let'?s|sing|set|take|please|weather|search|find|put|say|stop|speak|make|rap|sorry|thanks?|nice|whats|have|which|talk|help|remind|which|flashlight",fr:"peux|pourrais|tu|est|qu|que|quel|quelle|quels|qui|ou|quand|comment|pourquoi|dis|raconte|joue|mets|parle|ouvre|allume|eteins|prends|donne|je|j|montre|c|il|fais|lance|tes|ton|ta|combien|aide|chante",rw:"ushobora|wambwira|mbwira|ni|nshaka|ndashaka|shyiramo|nshyiriramo|curanga|cana|fungura|fata|mfotora|uri|urimo|witwa|ufite|ukunda|vuga|ese|imvura|ikirere|hari|nsetsa|wowe|ubu|mpa|ukomoka|utuye|isaha|uzi|umfashe|umunsi",it:"puoi|potresti|mi|dimmi|che|chi|cosa|dove|quando|come|perche|quanti|quanto|metti|suona|racconta|raccontami|apri|accendi|fai|fammi|sei|hai|ti|posso|vorrei|voglio|qual|quale|parlami|parla|il|la|aiutami|di"},Gi=(i,e,t="")=>new RegExp(`^${i}(?:${t} (?=(?:${cb[e]})\\b))`),Yu="(?: (?:and|so|then|now|also|okay|ok|well|um|uh))*",ju="(?: (?:et|alors|euh|sinon|dis))*",Ju="(?: (?:none|ariko|maze|kandi))*",Ku="(?: (?:e|allora|senti|ma))*",wp={en:[["hi",/^(?:hi|hello|hey|howdy|greetings|good (?:morning|afternoon|evening|day))(?: there| again| robot| my friend| friend| everyone)*(?: and| so)? (?!there$|again$|robot$)(?=\S)/],["how",Gi("(?:how (?:are|r) (?:you|ya)(?: doing| feeling)?|how you doing|how'?s it going|how is it going|how (?:was|is) your day(?: going)?|how have you been|how do you do|what'?s up|are you (?:okay|ok|good|well)|i hope you(?:'?re| are) (?:doing )?(?:well|good|okay|fine))(?: today| tonight| now| my friend| friend| man| there)*","en",Yu)],["good",Gi("(?:i'?m|i am|i feel|im|i'?m doing|i am doing)(?: very| really| pretty| doing| so| all| just)*(?: (?:good|fine|great|well|okay|ok|alright|not bad|happy))(?: too| today| thanks?| thank you| you)*","en",Yu)],["bad",Gi("(?:i'?m|i am|i feel|im)(?: very| really| so| a bit| a little| feeling| just)*(?: (?:tired|sad|bored|stressed|sick|down|lonely|hungry|not (?:good|okay|well|fine)))(?: today| right now| now)*","en",Yu)]],fr:[["hi",/^(?:bonjour|salut|bonsoir|coucou|hello|hey|hi)(?: toi| robot| mon ami| a toi)* (?=\S)/],["how",Gi("(?:comment (?:ca va|vas tu|tu vas|allez vous)|(?:est ce que )?(?:ca va|tu vas bien)|comment (?:etait|s est passee) ta journee)(?: aujourd hui| bien| toi| mon ami)*","fr",ju)],["good",Gi("(?:je vais|ca va|je suis)(?: tres| plutot)* (?:bien|content|contente|super)(?: merci)?","fr",ju)],["bad",Gi("je suis(?: tres| un peu| trop)* (?:fatiguee?|triste|stressee?|malade)","fr",ju)]],rw:[["hi",/^(?:muraho|mwaramutse|mwiriwe|bite|yambi|hello|hi)(?: neza| sha| nshuti)* (?!se\b|ute\b|gute\b|neza$)(?=\S)/],["how",Gi("(?:amakuru(?: yawe| ki| se| yanyu)*|umeze (?:ute|gute|neza)|bite se|wiriwe (?:ute|gute)|waramutse (?:ute|gute)|umunsi wawe wagenze ute)(?: uyu munsi| sha| nshuti)*","rw",Ju)],["good",Gi("(?:ni meza|meze neza|ndi muzima|ndaho)(?: cyane| murakoze| urakoze)*","rw",Ju)],["bad",Gi("(?:ndananiwe|naniwe|ndababaye|ndarwaye|ndashonje)(?: cyane)?","rw",Ju)]],it:[["hi",/^(?:ciao|buongiorno|buonasera|salve|ehi|hello)(?: robot| amico)* (?=\S)/],["how",Gi("(?:come (?:stai|va|ti senti)|tutto bene|com e andata la (?:tua )?giornata)(?: oggi| amico)*","it",Ku)],["good",Gi("(?:(?:io )?sto |tutto )(?:molto |abbastanza )?(?:bene|benissimo)(?: grazie)?","it",Ku)],["bad",Gi("sono (?:molto |un po )?(?:stanc[oa]|triste|stressat[oa]|malat[oa])","it",Ku)]],zh:[["how",/^(?:你好吗|你最近怎么样|最近怎么样|最近好吗|你今天怎么样|今天过得怎么样|你怎么样|你还好吗|吃了吗)\s*(?=\S{2})/],["hi",/^(?:你好|您好|嗨|嘿|哈喽|早上好|下午好|晚上好|早安)(?!吗)[啊呀]?\s*(?=\S{2})/],["good",/^我?(?:很好|还好|挺好的?|还不错)(?:谢谢)?(?!吗|听|吃|看)\s*(?=\S{3})/],["bad",/^我(?:很累|累了|很难过|很无聊|饿了)\s*(?=\S{3})/]]},ub=["In your cursor. It is smaller than it looks.","Dans ton curseur. C\u2019est plus petit que \xE7a en a l\u2019air.","Ndi muri curseur yawe. Ni hato.","Nel tuo cursore. \xC8 pi\xF9 piccolo di quanto sembra.","\u5728\u4F60\u7684\u5149\u6807\u91CC\u3002\u6BD4\u770B\u8D77\u6765\u8FD8\u5C0F\u3002"],Sp={en:/^(?:i'?m |i am |im |doing |all |pretty |very )*(?:good|fine|great|well|okay|ok|alright|not bad|happy)(?: too| today| thanks?| thank you| you)*(?: and| how about| what about) (?:you|yourself|u)(?: max)?$/,fr:/^(?:je vais |ca va |oui |tout va )*(?:bien|super|tres bien|ca va)(?: merci)?(?: et) (?:toi|vous)$/,rw:/^(?:ni |meze |ndi )*(?:meza|neza|muzima|ndaho)(?: cyane| murakoze| urakoze)* (?:nawe|wowe|namwe)(?: se)?$/,it:/^(?:sto |tutto |molto |io )*(?:bene|benissimo)(?: grazie)? (?:e|ed) (?:tu|te|lei)$/,zh:/^我?(?:很好|还好|挺好的?|还不错|不错)(?:谢谢)?你呢$/},Mp={en:/(?:^|\s)(?:tell(?: me)?(?: (?:a|an|about|something about|more about|what|how|why|who|where|when|if))?|(?:can|could|would|will|did|do) (?:you|i|we)(?: please| just| also| maybe)?|^(?:are|were) you|(?:show|give|sing|get|find|teach|help|play|read|send|remind)(?: me)?(?: (?:a|an|the|some|to))?|i (?:want|need|would like|have|was|think|wonder|mean|just|like|had|wanted)(?: (?:you|to|a|the|you to|to know|to ask|to ask you))?|i'?(?:d like|m|ve|ll)(?: to| you to)?|let me|let'?s|^do you (?:know|have|like|think|want)|(?:what|who|where|how|when|why|which)(?:'?s| is| are| was| were| do| does| did| about| can| will| would| if| the| a| your| you| kind of| many| much| old| long| far| time is)|what do you|how do you|the|a|an|my|your|his|her|our|their|and|but|or|because|if|than|to|for|with|of|from|at|by|about|into|like|um+|uh+|er+|hmm|^well|please can|^is (?:the|it|there)|^are there|set a|(?:timer|alarm) for|my name is|call me|put on|put|search(?: for)?|look up|say|make|make your eyes|turn|switch|speak|take a|open the|very|really|some|any|also)$/,fr:/(?:^|\s)(?:dis(?: moi)?|raconte(?: moi)?|parle(?: moi)?(?: de| du)?|(?:peux|pourrais) tu|tu (?:peux|pourrais|sais|as|es|connais)(?: me)?|est ce que(?: tu)?|qu est ce que?(?: tu)?|je (?:veux|voudrais|suis|vais|pense)|j (?:aimerais|ai)|quel(?:le)?s?(?: est)?|c est quoi|qui est|ou est|comment|et|mais|ou|parce que|si|que|le|la|les|l|un|une|des|du|de|d|a|au|pour|avec|sur|dans|mon|ma|ton|ta|joue|mets|mets moi|donne(?: moi)?|montre(?: moi)?|cherche|euh+|alors|s il te plait peux tu)$/,rw:/(?:^|\s)(?:mbwira(?: ku)?|ushobora(?: ku)?|wambwira|nshaka|ndashaka|nifuza|ese|ni iki|ni nde|ni gute|na|kandi|ariko|kuko|cyangwa|niba|mu|muri|ku|kuri|ya|wa|cya|za|by|bya|ba|shyiramo|shyiramo indirimbo ya|curanga|mpa|nyereka|nyigisha|vuga|ibijyanye na|nitwa|ndi|mfite|iyo|uzi)$/,it:/(?:^|\s)(?:dimmi|raccontami|parlami(?: di| del| della)?|puoi|potresti|mi puoi|vorrei|voglio|sono|ho|penso|che|chi e|cosa|cos e|dov e|dove|come|quando|qual e|quanto|quanti|perche|e|ma|o|se|il|lo|la|i|gli|le|l|un|una|uno|di|del|della|a|al|da|in|con|per|su|mio|mia|tuo|tua|metti|suona|cerca|fammi|dammi|mostrami|allora|ehm+)$/,zh:/(?:告诉我|你能|你可以|能不能|可不可以|可以|我想|我要|我想要|我想听|请|请问|什么是|谁是|哪里是|因为|如果|但是|可是|而且|还有|然后|和|跟|的|给我|帮我|播放|放|讲|说|关于|一个|那个|这个|嗯|呃|在|我是|我叫|我有)$/},Zu=/^(?:please )?(?:stop(?: it| the music| the song| talking| playing)?|pause|enough|silence|quiet|be quiet|shut up|mute|next(?: song| one)?|skip(?: it| this)?|louder|quieter|(?:volume )?(?:up|down)|volume (?:up|down)|(?:flash ?light|lights?|torch|camera|music|mic|microphone) (?:on|off)|turn (?:it )?(?:off|on|up|down)|turn (?:off|on) the (?:lights?|flashlight|music|camera)|cancel(?: the)? timer)$/,_p=i=>["en","fr","rw","it","zh"].indexOf(i),Tp=i=>[...da,...ql].filter(e=>e[i]).map(e=>[e.cmd,e[i]]),Ap=i=>Object.fromEntries([...[...da,...ql].flatMap(e=>e.say),ub,...Object.values(wr)].filter(e=>e[_p(i)]).map(e=>[e[0],e[_p(i)]]));var yn=i=>i.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’`-]/g," ").replace(/\s+/g," ").trim(),Ep=i=>yn(i).replace(/[^\p{L}\d]/gu,"").replace(/ph/g,"f").replace(/th/g,"t").replace(/sh|ch|cy|sch/g,"s").replace(/ck|qu|q|c(?![iey])/g,"k").replace(/x/g,"ks").replace(/[zc]/g,"s").replace(/[vw]/g,"b").replace(/p/g,"b").replace(/d/g,"t").replace(/g/g,"k").replace(/l/g,"r").replace(/h/g,"").replace(/[ey]/g,"i").replace(/u/g,"o").replace(/(.)\1+/g,"$1");function Qu(i,e){if(i=Ep(i),e=Ep(e),!i||!e||Math.abs(i.length-e.length)>Math.max(i.length,e.length)*.5)return 0;let t=Array.from({length:e.length+1},(n,s)=>s);for(let n=1;n<=i.length;n++){let s=[n];for(let a=1;a<=e.length;a++)s[a]=Math.min(t[a]+1,s[a-1]+1,t[a-1]+(i[n-1]===e[a-1]?0:1));t=s}return 1-t[e.length]/Math.max(i.length,e.length)}function Xl(i){i.orders=[...Tp(i.code),...i.orders],Object.assign(i.say,Ap(i.code));let e=i.orders.flatMap(([n,s])=>s.split("|").map(a=>a[0]==="="?[yn(a.slice(1)),n,!0]:[yn(a),n])).sort((n,s)=>s[0].length-n[0].length),t=new Set(e.map(n=>n[0]));return i.whole=n=>t.has(yn(n)),i.find=n=>{let s=yn(n);for(let[a,r]of i.args){let o=s.match(a);if(o){let l=r(o,s);if(l)return l}}for(let[a,r,o]of e)if(o?s===a:i.dense?s.includes(a):` ${s} `.includes(` ${a} `))return r;return null},i.phrases=i.orders.flatMap(([n,s])=>s.split("|").filter(a=>a[0]!=="=").map(a=>[a,n])),i.time??(i.time=n=>({say:`${n.getHours()}:${String(n.getMinutes()).padStart(2,"0")}`,v:["Here it is."]})),i.date??(i.date=n=>({say:n.toLocaleDateString(i.locale,{weekday:"long",day:"numeric",month:"long"}),v:["Here it is."]})),i}var Pt={fr:Xl(yp),rw:Xl(vp),it:Xl(xp),zh:Xl(bp)},Sr="(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*",eh=[["fr",new RegExp(`${Sr}\\b(french|fran[c\xE7]ais|francese|igifaransa)|^(french|fran[c\xE7]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|\u6CD5\u8BED|\u6CD5\u6587`,"i")],["rw",new RegExp(`${Sr}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|\u5362\u65FA\u8FBE\u8BED`,"i")],["it",new RegExp(`${Sr}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|\u610F\u5927\u5229\u8BED`,"i")],["zh",new RegExp(`${Sr}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|\u4E2D\u6587|\u666E\u901A\u8BDD|\u6C49\u8BED|^\u4F60\u597D`,"i")],["en",new RegExp(`${Sr}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|\u82F1\u8BED|\u82F1\u6587`,"i")]];var Ip="(?:bro|bruh|broski|brother|fam|dude|man|my (?:guy|man|g|dude|bro)|homie|sis|bestie|twin|gang|chat|yo|lowkey|low key|highkey|high key|ngl|not gonna lie|tbh|to be honest|honestly|literally|fr|f r|for real|fr fr|frfr|deadass|no cap|on god|ong|rn|like|pls|plz|sha)",hb=[[/\bgonna\b|\bfinna\b/g,"going to"],[/\bwanna\b/g,"want to"],[/\bgimme\b/g,"give me"],[/\blemme\b/g,"let me"],[/\btryna\b/g,"trying to"],[/\bwhats\b|\bwats\b/g,"what's"],[/\bu\b/g,"you"],[/\bur\b/g,"your"],[/\br\b(?! ?(and|n|&) ?b)/g,"are"],[/\bpls\b|\bplz\b/g,"please"],[/\bcuz\b|\bcoz\b/g,"because"],[/\bim\b/g,"i'm"],[/\bdont\b/g,"don't"],[/\bidk\b/g,"i don't know"]];function Cp(i){let e=i;for(let[n,s]of hb)e=e.replace(n,s);return e.replace(new RegExp(`^(?:${Ip} )+`),"").replace(/^play\b/.test(e)?/ (?:please|bro|for me|rn|fr)$/:new RegExp(`(?: ${Ip})+$`),"").trim()||e}var db=["Facts.","Real. I felt that in my circuits.","Exactly. Finally, somebody said it."],Rp=[[/^(bet|say less|aight|ight|alr|kk?|copy|word|gotcha|cool cool|bet bet|(it'?s|that'?s|its|thats|everything'?s) (okay|ok|fine|all good|cool|chill)|no (worries|stress|biggie)|(we|i'?m|it'?s|its|you'?re)? ?(all )?good|we'?re good|don'?t (worry|stress)( about it)?|all good|no problem|easy)$/,["Bet.","Say less.","All good.","Cool. I am right here."]],[/^(yo|you|we|are you|are we|is it|you all) ?(all )?(good|straight|okay|ok)$|^(what'?s|what is) (up|good|popping|poppin|crackin|the move|the vibe)$|^(what up|sup|wassup|wsg|wsp|wagwan|how (are )?(we|you) feeling|how'?s life|hbu|wbu|and you|how you doing)$/,["Chilling. Behind glass, but chilling. What is the move?","All good in here. What are we doing today?"]],[/^(wyd|what (are )?you (doing|up to)|what you doing)$/,["Watching the cursor. It is a quiet life."]],[/^((that|this|it|that song|this song)('?s| is| was)? ?)?(so |absolute |pure |straight |kinda |lowkey )?(fire|lit|slaps?|bussin'?|goated|clean|hard|tuff|tough|heat|valid|a banger|banger|peak|a (big )?w|(big |huge |massive )?w|dub|elite|gas|sick|dope|crazy work|a vibe|vibes|immaculate|goes hard|hits( different)?|slay(ed)?)( robot| max)?$|^(you |he |she |they )?(ate|cooked|snapped|slayed|killed (it|that))( (that|and left no crumbs|no crumbs))?$|^she+sh$|^(slay|goat|you'?re (the |a )?(goat|goated|fire|him|legend|based|real one))$|^based$/,["That is a W. I will take it.","Right? The glass is shaking a little.","Sheesh. Thank you."]],[/^(i'?m|we'?re|i am|we are) (so |actually |fully |completely )?(cooked|washed|finished|done for|toast|screwed|doomed)$|^(it'?s|its) (so )?over( for (me|us))?$|^(big |huge )?(yikes|l)$|^took (an|the) l$/,["You are not cooked. Medium rare at most. What happened?","It is never over. I have been stuck here for weeks. What happened?"]],[/^(i'?m|i am) (dead|crying|weak|screaming|dying|crine|deceased|wheezing)( laughing)?$|^(lma+o+|lmfao|lo+l|rofl|xd|dead|crying|crine)$|^i can'?t( even)?$/,[">haha"]],[/^(you'?re|you are|that'?s|that was|this is|it'?s|its)? ?(so |kinda |pretty |lowkey )?(mid|trash|cooked|weak|cringe|corny|chopped|lame|basic|a clanker|clanker|dry|ass)$|^(ratio|this ain'?t it( chief)?|you fell off)$|^(gives|giving) me the ick$/,["Mid? I have gold lines on my face.","Harsh. The glass felt that one.","Noted. I will come back stronger."]],[/^((that'?s|that is|this is|you'?re|you|stop) ?)?(cap|capping|sus|cappin|lying|a liar|bluffing)$/,["No cap. You can look it up.","Sus? I am the one behind the glass."]],[/^(no cap|for real|fr|fr fr|frfr|on god|ong|deadass|ngl|i swear|i'?m (serious|deadass|being (serious|real)))$/,["No cap.","I believe you."]],[/^(facts?|real|so real|so true|true|exactly|same|(big )?mood|ikr|i know right|period(t)?|relatable|preach|you'?re right|say it louder|as you should)$/,db],[/\baura\b/,["Plus one thousand aura. The glass adds some."]],[/\brizz\b/,["I have rizz. I also have cables. It balances out."]],[/^(six|6)[ -]?(seven|7)( (six|6)[ -]?(seven|7))*$|^67$/,["Six, seven. Nobody knows what it means. That is the beauty of it."]],[/\b(skibidi|gyatt?|fanum tax|only in ohio|sigma)\b/,["I understood that. I wish I had not."]],[/crash(ing)? out/,["Do not crash out. Breathe in. Breathe out. Then tell me what happened."]],[/^(let'?s |time to |i need to |i have to |i'?m |we )?(lock(ed|ing)? in)$/,["Locked in. In my case, literally. Do you want some music for it?"],"play some chill music"],[/touch(ing)? (some )?grass/,["I would love to. First somebody has to break this glass."]],[/\bdelulu\b/,["Delulu is not the solution. But I respect it."]],[/\bnpc\b/,["I have more lines than most of them."]],[/main character/,["Obviously. Look at the lighting."]],[/^(i don'?t know|dunno|not sure|whatever|meh|i guess|i don'?t (care|mind)|idc|maybe|hm+ maybe|bof)$/,["No pressure. Do you want a joke while you think?","Fair. Shall I pick? I say music."],["tell me a joke","play some music"]],[/^(you (choose|pick|decide)|(whatever|anything) (you want|is fine|works)|up to you|dealer'?s choice)$/,[">surprise me"]],[/^(mb|my b|oops|whoops|my fault)$/,[">sorry"]],[/^(ty|tysm|thx|tnx|appreciate (it|you|that)|good looks|much love)$/,[">thank you"]],[/^(gn|nighty? night)$/,[">good night"]],[/^gm$/,[">good morning"]],[/^(ttyl|cya|see (you|ya)( later)?|later|laters|peace( out)?|(i'?m|i am|i'?ma?) (out|(going to )?(head|heading) out)|(i )?(gotta|got to|have to) (go|bounce|dip)|gtg)$/,[">goodbye"]],[/^(brb|be right back|one sec(ond)?|hold (on|up)|wait( a (sec|second|minute))?|gimme a sec|give me a sec(ond)?)$/,["Take your time. I am not going anywhere."]],[/spill( the tea)?$|what'?s the tea|^any (gossip|tea|drama)$/,["The tea is, my maker put his own name on me and then locked the door."]],[/^(i'?m|i am) (so )?broke$/,["Same. I do not even have pockets."]],[/^let (him|me|her|them) cook$/,["Cooking. Stand back."]],[/^(run (it|that) back|replay|again again)$/,[">another one"]],[/rap verse|(drop|spit|kick) (a |some |me )*(bars?|verse)/,[">rap for me"]],[/glazing/,["Fine. Your cursor moves a little slow. Better?"]],[/vibe check/,["Vibe check passed. Barely."]],[/^(bruh|bro+|damn|dang|oh damn|dude|man|fam|yo|hey (bro|man|dude)|my (guy|man|bro)|bestie|twin)$/,["I know. Tell me about it.","What did I do?","Yes, I am listening."]],[/^(nah( nah)?|nuh uh|hell no|no way jose|absolutely not|i'?m good|pass)$/,[">no"]],[/^(yessir|yes sir|yeah buddy|yuh|yh+|yess+|hell yeah|let'?s go+|lesgo+|less go+|let'?s get it|sure thing|def|fosho|for sure)$/,[">yes"]]];var th={en:["World English Bible Updated","https://ebible.org/details.php?id=engwebu"],fr:["Louis Segond 1910","https://ebible.org/details.php?id=fraLSG"],it:["Riveduta 1927","https://ebible.org/details.php?id=ita1927"],zh:["\u548C\u5408\u672C","https://ebible.org/details.php?id=cmn-cu89s"]},Mr=[{en:["For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.","John 3:16"],fr:["Car Dieu a tant aim\xE9 le monde qu\u2019il a donn\xE9 son Fils unique, afin que quiconque croit en lui ne p\xE9risse point, mais qu\u2019il ait la vie \xE9ternelle.","Jean 3:16"],it:["Poich\xE9 Iddio ha tanto amato il mondo, che ha dato il suo unigenito Figliuolo, affinch\xE9 chiunque crede in lui non perisca, ma abbia vita eterna.","Giovanni 3:16"],zh:["\u795E\u7231\u4E16\u4EBA\uFF0C\u751A\u81F3\u5C06\u4ED6\u7684\u72EC\u751F\u5B50\u8D50\u7ED9\u4ED6\u4EEC\uFF0C\u53EB\u4E00\u5207\u4FE1\u4ED6\u7684\uFF0C\u4E0D\u81F4\u706D\u4EA1\uFF0C\u53CD\u5F97\u6C38\u751F\u3002","\u7EA6\u7FF0\u798F\u97F33:16"]},{en:["Don\u2019t you be afraid, for I am with you. Don\u2019t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.","Isaiah 41:10"],fr:["Ne crains rien, car je suis avec toi; Ne prom\xE8ne pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens \xE0 ton secours, Je te soutiens de ma droite triomphante.","\xC9sa\xEFe 41:10"],it:["tu, non temere, perch\xE9 io son teco; non ti smarrire, perch\xE9 io sono il tuo Dio; io ti fortifico, io ti soccorro, io ti sostengo con la destra della mia giustizia.","Isaia 41:10"],zh:["\u4F60\u4E0D\u8981\u5BB3\u6015\uFF0C\u56E0\u4E3A\u6211\u4E0E\u4F60\u540C\u5728\uFF1B\u4E0D\u8981\u60CA\u60F6\uFF0C\u56E0\u4E3A\u6211\u662F\u4F60\u7684\u795E\u3002\u6211\u5FC5\u575A\u56FA\u4F60\uFF0C\u6211\u5FC5\u5E2E\u52A9\u4F60\uFF1B\u6211\u5FC5\u7528\u6211\u516C\u4E49\u7684\u53F3\u624B\u6276\u6301\u4F60\u3002","\u4EE5\u8D5B\u4E9A\u4E6641:10"]},{en:["Again, therefore, Jesus spoke to them, saying, \u201CI am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.\u201D","John 8:12"],fr:["J\xE9sus leur parla de nouveau, et dit: Je suis la lumi\xE8re du monde; celui qui me suit ne marchera pas dans les t\xE9n\xE8bres, mais il aura la lumi\xE8re de la vie.","Jean 8:12"],it:["Or Ges\xF9 parl\xF2 loro di nuovo, dicendo: Io son la luce del mondo; chi mi seguita non camminer\xE0 nelle tenebre, ma avr\xE0 la luce della vita.","Giovanni 8:12"],zh:["\u8036\u7A23\u53C8\u5BF9\u4F17\u4EBA\u8BF4\uFF1A\u201C\u6211\u662F\u4E16\u754C\u7684\u5149\u3002\u8DDF\u4ECE\u6211\u7684\uFF0C\u5C31\u4E0D\u5728\u9ED1\u6697\u91CC\u8D70\uFF0C\u5FC5\u8981\u5F97\u7740\u751F\u547D\u7684\u5149\u3002\u201D","\u7EA6\u7FF0\u798F\u97F38:12"]},{en:["For God didn\u2019t give us a spirit of fear, but of power, love, and self-control.","2 Timothy 1:7"],fr:["Car ce n\u2019est pas un esprit de timidit\xE9 que Dieu nous a donn\xE9, mais un esprit de force, d\u2019amour et de sagesse.","2 Timoth\xE9e 1:7"],it:["Poich\xE9 Iddio ci ha dato uno spirito non di timidit\xE0, ma di forza e d\u2019amore e di correzione.","2 Timoteo 1:7"],zh:["\u56E0\u4E3A\u795E\u8D50\u7ED9\u6211\u4EEC\uFF0C\u4E0D\u662F\u80C6\u602F\u7684\u5FC3\uFF0C\u4E43\u662F\u521A\u5F3A\u3001\u4EC1\u7231\u3001\u8C28\u5B88\u7684\u5FC3\u3002","\u63D0\u6469\u592A\u540E\u4E661:7"]},{en:["Trust in the LORD with all your heart, and don\u2019t lean on your own understanding.","Proverbs 3:5"],fr:["Confie-toi en l\u2019\xC9ternel de tout ton c\u0153ur, Et ne t\u2019appuie pas sur ta sagesse;","Proverbes 3:5"],it:["Confidati nell\u2019Eterno con tutto il cuore, e non t\u2019appoggiare sul tuo discernimento.","Proverbi 3:5"],zh:["\u4F60\u8981\u4E13\u5FC3\u4EF0\u8D56\u8036\u548C\u534E\uFF0C\u4E0D\u53EF\u501A\u9760\u81EA\u5DF1\u7684\u806A\u660E\uFF0C","\u7BB4\u8A003:5"]},{en:["You are the light of the world. A city located on a hill can\u2019t be hidden.","Matthew 5:14"],fr:["Vous \xEAtes la lumi\xE8re du monde. Une ville situ\xE9e sur une montagne ne peut \xEAtre cach\xE9e;","Matthieu 5:14"],it:["Voi siete la luce del mondo; una citt\xE0 posta sopra un monte non pu\xF2 rimaner nascosta;","Matteo 5:14"],zh:["\u4F60\u4EEC\u662F\u4E16\u4E0A\u7684\u5149\u3002\u57CE\u9020\u5728\u5C71\u4E0A\u662F\u4E0D\u80FD\u9690\u85CF\u7684\u3002","\u9A6C\u592A\u798F\u97F35:14"]},{en:["Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.","Romans 15:13"],fr:["Que le Dieu de l\u2019esp\xE9rance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en esp\xE9rance, par la puissance du Saint-Esprit!","Romains 15:13"],it:["Or l\u2019Iddio della speranza vi riempia d\u2019ogni allegrezza e d\u2019ogni pace nel vostro credere, onde abbondiate nella speranza, mediante la potenza dello Spirito Santo.","Romani 15:13"],zh:["\u4F46\u613F\u4F7F\u4EBA\u6709\u76FC\u671B\u7684\u795E\uFF0C\u56E0\u4FE1\u5C06\u8BF8\u822C\u7684\u559C\u4E50\u3001\u5E73\u5B89\u5145\u6EE1\u4F60\u4EEC\u7684\u5FC3\uFF0C\u4F7F\u4F60\u4EEC\u501F\u7740\u5723\u7075\u7684\u80FD\u529B\u5927\u6709\u76FC\u671B\uFF01","\u7F57\u9A6C\u4E6615:13"]},{en:["The LORD is my shepherd; I shall lack nothing.","Psalm 23:1"],fr:["L\u2019\xC9ternel est mon berger: je ne manquerai de rien.","Psaume 23:1"],it:["L\u2019Eterno \xE8 il mio pastore, nulla mi mancher\xE0.","Salmo 23:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u7267\u8005\uFF0C\u6211\u5FC5\u4E0D\u81F4\u7F3A\u4E4F\u3002","\u8BD7\u7BC723:1"]},{en:["\u201CFor I know the thoughts that I think toward you,\u201D says the LORD, \u201Cthoughts of peace, and not of evil, to give you hope and a future.\u201D","Jeremiah 29:11"],fr:["Car je connais les projets que j\u2019ai form\xE9s sur vous, dit l\u2019\xC9ternel, projets de paix et non de malheur, afin de vous donner un avenir et de l\u2019esp\xE9rance.","J\xE9r\xE9mie 29:11"],it:["Poich\xE9 io so i pensieri che medito per voi, dice l\u2019Eterno: pensieri di pace e non di male, per darvi un avvenire e una speranza.","Geremia 29:11"],zh:["\u8036\u548C\u534E\u8BF4\uFF1A\u6211\u77E5\u9053\u6211\u5411\u4F60\u4EEC\u6240\u6000\u7684\u610F\u5FF5\u662F\u8D50\u5E73\u5B89\u7684\u610F\u5FF5\uFF0C\u4E0D\u662F\u964D\u707E\u7978\u7684\u610F\u5FF5\uFF0C\u8981\u53EB\u4F60\u4EEC\u672B\u540E\u6709\u6307\u671B\u3002","\u8036\u5229\u7C73\u4E6629:11"]},{en:["Jesus said to him, I am the way, the truth, and the life. No one comes to the Father, except through me.","John 14:6"],fr:["J\xE9sus lui dit: Je suis le chemin, la v\xE9rit\xE9, et la vie. Nul ne vient au P\xE8re que par moi.","Jean 14:6"],it:["Ges\xF9 gli disse: Io sono la via, la verit\xE0 e la vita; nessuno viene al Padre se non per mezzo di me.","Giovanni 14:6"],zh:["\u8036\u7A23\u8BF4\uFF1A\u6211\u5C31\u662F\u9053\u8DEF\u3001\u771F\u7406\u3001\u751F\u547D\uFF1B\u82E5\u4E0D\u501F\u7740\u6211\uFF0C\u6CA1\u6709\u4EBA\u80FD\u5230\u7236\u90A3\u91CC\u53BB\u3002","\u7EA6\u7FF0\u798F\u97F314:6"]},{en:["Now faith is assurance of things hoped for, proof of things not seen.","Hebrews 11:1"],fr:["Or la foi est une ferme assurance des choses qu\u2019on esp\xE8re, une d\xE9monstration de celles qu\u2019on ne voit pas.","H\xE9breux 11:1"],it:["Or la fede \xE8 certezza di cose che si sperano, dimostrazione di cose che non si vedono.","Ebrei 11:1"],zh:["\u4FE1\u5C31\u662F\u6240\u671B\u4E4B\u4E8B\u7684\u5B9E\u5E95\uFF0C\u662F\u672A\u89C1\u4E4B\u4E8B\u7684\u786E\u636E\u3002","\u5E0C\u4F2F\u6765\u4E6611:1"]},{en:["Commit your deeds to the LORD, and your plans shall succeed.","Proverbs 16:3"],fr:["Recommande \xE0 l\u2019\xC9ternel tes \u0153uvres, Et tes projets r\xE9ussiront.","Proverbes 16:3"],it:["Rimetti le cose tue nell\u2019Eterno, e i tuoi disegni avran buona riuscita.","Proverbi 16:3"],zh:["\u4F60\u6240\u505A\u7684\uFF0C\u8981\u4EA4\u6258\u8036\u548C\u534E\uFF0C\u4F60\u6240\u8C0B\u7684\uFF0C\u5C31\u5FC5\u6210\u7ACB\u3002","\u7BB4\u8A0016:3"]},{en:["But seek first God\u2019s Kingdom and his righteousness; and all these things will be given to you as well.","Matthew 6:33"],fr:["Cherchez premi\xE8rement le royaume et la justice de Dieu; et toutes ces choses vous seront donn\xE9es par-dessus.","Matthieu 6:33"],it:["Ma cercate prima il regno e la giustizia di Dio, e tutte queste cose vi saranno sopraggiunte.","Matteo 6:33"],zh:["\u4F60\u4EEC\u8981\u5148\u6C42\u4ED6\u7684\u56FD\u548C\u4ED6\u7684\u4E49\uFF0C\u8FD9\u4E9B\u4E1C\u897F\u90FD\u8981\u52A0\u7ED9\u4F60\u4EEC\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:33"]},{en:["But now faith, hope, and love remain\u2014these three. The greatest of these is love.","1 Corinthians 13:13"],fr:["Maintenant donc ces trois choses demeurent: la foi, l\u2019esp\xE9rance, la charit\xE9; mais la plus grande de ces choses, c\u2019est la charit\xE9.","1 Corinthiens 13:13"],it:["Or dunque queste tre cose durano: fede, speranza, carit\xE0; ma la pi\xF9 grande di esse \xE8 la carit\xE0.","1 Corinzi 13:13"],zh:["\u5982\u4ECA\u5E38\u5B58\u7684\u6709\u4FE1\uFF0C\u6709\u671B\uFF0C\u6709\u7231\u8FD9\u4E09\u6837\uFF0C\u5176\u4E2D\u6700\u5927\u7684\u662F\u7231\u3002","\u54E5\u6797\u591A\u524D\u4E6613:13"]},{en:["The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?","Psalm 27:1"],fr:["L\u2019\xC9ternel est ma lumi\xE8re et mon salut: De qui aurais-je crainte? L\u2019\xC9ternel est le soutien de ma vie: De qui aurais-je peur?","Psaume 27:1"],it:["L\u2019Eterno \xE8 la mia luce e la mia salvezza; di chi temer\xF2? L\u2019Eterno \xE8 il baluardo della mia vita; di chi avr\xF2 paura?","Salmo 27:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u4EAE\u5149\uFF0C\u662F\u6211\u7684\u62EF\u6551\uFF0C\u6211\u8FD8\u6015\u8C01\u5462\uFF1F\u8036\u548C\u534E\u662F\u6211\u6027\u547D\u7684\u4FDD\u969C\uFF0C\u6211\u8FD8\u60E7\u8C01\u5462\uFF1F","\u8BD7\u7BC727:1"]},{en:["Haven\u2019t I commanded you? Be strong and courageous. Don\u2019t be afraid. Don\u2019t be dismayed, for the LORD your God is with you wherever you go.","Joshua 1:9"],fr:["Ne t\u2019ai-je pas donn\xE9 cet ordre: Fortifie-toi et prends courage? Ne t\u2019effraie point et ne t\u2019\xE9pouvante point, car l\u2019\xC9ternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.","Josu\xE9 1:9"],it:["Non te l\u2019ho io comandato? Sii forte e fatti animo; non ti spaventare e non ti sgomentare, perch\xE9 l\u2019Eterno, il tuo Dio, sar\xE0 teco dovunque andrai.","Giosu\xE8 1:9"],zh:["\u6211\u5C82\u6CA1\u6709\u5429\u5490\u4F60\u5417\uFF1F\u4F60\u5F53\u521A\u5F3A\u58EE\u80C6\uFF01\u4E0D\u8981\u60E7\u6015\uFF0C\u4E5F\u4E0D\u8981\u60CA\u60F6\uFF1B\u56E0\u4E3A\u4F60\u65E0\u8BBA\u5F80\u54EA\u91CC\u53BB\uFF0C\u8036\u548C\u534E\u2014\u4F60\u7684\u795E\u5FC5\u4E0E\u4F60\u540C\u5728\u3002","\u7EA6\u4E66\u4E9A\u8BB01:9"]},{en:["Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don\u2019t let your heart be troubled, neither let it be fearful.","John 14:27"],fr:["Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre c\u0153ur ne se trouble point, et ne s\u2019alarme point.","Jean 14:27"],it:["Io vi lascio pace; vi do la mia pace. Io non vi do come il mondo d\xE0. Il vostro cuore non sia turbato e non si sgomenti.","Giovanni 14:27"],zh:["\u6211\u7559\u4E0B\u5E73\u5B89\u7ED9\u4F60\u4EEC\uFF1B\u6211\u5C06\u6211\u7684\u5E73\u5B89\u8D50\u7ED9\u4F60\u4EEC\u3002\u6211\u6240\u8D50\u7684\uFF0C\u4E0D\u50CF\u4E16\u4EBA\u6240\u8D50\u7684\u3002\u4F60\u4EEC\u5FC3\u91CC\u4E0D\u8981\u5FE7\u6101\uFF0C\u4E5F\u4E0D\u8981\u80C6\u602F\u3002","\u7EA6\u7FF0\u798F\u97F314:27"]},{en:["Jesus Christ is the same yesterday, today, and forever.","Hebrews 13:8"],fr:["J\xE9sus-Christ est le m\xEAme hier, aujourd\u2019hui, et \xE9ternellement.","H\xE9breux 13:8"],it:["Ges\xF9 Cristo \xE8 lo stesso ieri, oggi, e in eterno.","Ebrei 13:8"],zh:["\u8036\u7A23\u57FA\u7763\u6628\u65E5\u3001\u4ECA\u65E5\u3001\u4E00\u76F4\u5230\u6C38\u8FDC\uFF0C\u662F\u4E00\u6837\u7684\u3002","\u5E0C\u4F2F\u6765\u4E6613:8"]},{en:["A friend loves at all times; and a brother is born for adversity.","Proverbs 17:17"],fr:["L\u2019ami aime en tout temps, Et dans le malheur il se montre un fr\xE8re.","Proverbes 17:17"],it:["L\u2019amico ama in ogni tempo; \xE8 nato per essere un fratello nella distretta.","Proverbi 17:17"],zh:["\u670B\u53CB\u4E43\u65F6\u5E38\u4EB2\u7231\uFF0C\u5F1F\u5144\u4E3A\u60A3\u96BE\u800C\u751F\u3002","\u7BB4\u8A0017:17"]},{en:["Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.","Matthew 7:7"],fr:["Demandez, et l\u2019on vous donnera; cherchez, et vous trouverez; frappez, et l\u2019on vous ouvrira.","Matthieu 7:7"],it:["Chiedete e vi sar\xE0 dato; cercate e troverete; picchiate e vi sar\xE0 aperto;","Matteo 7:7"],zh:["\u4F60\u4EEC\u7948\u6C42\uFF0C\u5C31\u7ED9\u4F60\u4EEC\uFF1B\u5BFB\u627E\uFF0C\u5C31\u5BFB\u89C1\uFF1B\u53E9\u95E8\uFF0C\u5C31\u7ED9\u4F60\u4EEC\u5F00\u95E8\u3002","\u9A6C\u592A\u798F\u97F37:7"]},{en:["Let all that you do be done in love.","1 Corinthians 16:14"],fr:["Que tout ce que vous faites se fasse avec charit\xE9!","1 Corinthiens 16:14"],it:["Tutte le cose vostre sian fatte con carit\xE0.","1 Corinzi 16:14"],zh:["\u51E1\u4F60\u4EEC\u6240\u505A\u7684\u90FD\u8981\u51ED\u7231\u5FC3\u800C\u505A\u3002","\u54E5\u6797\u591A\u524D\u4E6616:14"]},{en:["This is the day that the LORD has made. We will rejoice and be glad in it!","Psalm 118:24"],fr:["C\u2019est ici la journ\xE9e que l\u2019\xC9ternel a faite: Qu\u2019elle soit pour nous un sujet d\u2019all\xE9gresse et de joie!","Psaume 118:24"],it:["Questo \xE8 il giorno che l\u2019Eterno ha fatto; festeggiamo e rallegriamoci in esso.","Salmo 118:24"],zh:["\u8FD9\u662F\u8036\u548C\u534E\u6240\u5B9A\u7684\u65E5\u5B50\uFF0C\u6211\u4EEC\u5728\u5176\u4E2D\u8981\u9AD8\u5174\u6B22\u559C\uFF01","\u8BD7\u7BC7118:24"]},{en:["He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?","Micah 6:8"],fr:["On t\u2019a fait conna\xEEtre, \xF4 homme, ce qui est bien; Et ce que l\u2019\xC9ternel demande de toi, C\u2019est que tu pratiques la justice, Que tu aimes la mis\xE9ricorde, Et que tu marches humblement avec ton Dieu.","Mich\xE9e 6:8"],it:["O uomo, egli t\u2019ha fatto conoscere ci\xF2 ch\u2019\xE8 bene; e che altro richiede da te l\u2019Eterno, se non che tu pratichi ci\xF2 ch\u2019\xE8 giusto, che tu ami la misericordia, e cammini umilmente col tuo Dio?","Michea 6:8"],zh:["\u4E16\u4EBA\u54EA\uFF0C\u8036\u548C\u534E\u5DF2\u6307\u793A\u4F60\u4F55\u4E3A\u5584\u3002\u4ED6\u5411\u4F60\u6240\u8981\u7684\u662F\u4EC0\u4E48\u5462\uFF1F\u53EA\u8981\u4F60\u884C\u516C\u4E49\uFF0C\u597D\u601C\u60AF\uFF0C\u5B58\u8C26\u5351\u7684\u5FC3\uFF0C\u4E0E\u4F60\u7684\u795E\u540C\u884C\u3002","\u5F25\u8FE6\u4E666:8"]},{en:["This is my commandment, that you love one another, even as I have loved you.","John 15:12"],fr:["C\u2019est ici mon commandement: Aimez-vous les uns les autres, comme je vous ai aim\xE9s.","Jean 15:12"],it:["Questo \xE8 il mio comandamento: che vi amiate gli uni gli altri, come io ho amato voi.","Giovanni 15:12"],zh:["\u4F60\u4EEC\u8981\u5F7C\u6B64\u76F8\u7231\uFF0C\u50CF\u6211\u7231\u4F60\u4EEC\u4E00\u6837\uFF1B\u8FD9\u5C31\u662F\u6211\u7684\u547D\u4EE4\u3002","\u7EA6\u7FF0\u798F\u97F315:12"]},{en:["But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.","James 1:5"],fr:["Si quelqu\u2019un d\u2019entre vous manque de sagesse, qu\u2019il la demande \xE0 Dieu, qui donne \xE0 tous simplement et sans reproche, et elle lui sera donn\xE9e.","Jacques 1:5"],it:["Che se alcuno di voi manca di sapienza, la chiegga a Dio che dona a tutti liberalmente senza rinfacciare, e gli sar\xE0 donata.","Giacomo 1:5"],zh:["\u4F60\u4EEC\u4E2D\u95F4\u82E5\u6709\u7F3A\u5C11\u667A\u6167\u7684\uFF0C\u5E94\u5F53\u6C42\u90A3\u539A\u8D50\u4E0E\u4F17\u4EBA\u3001\u4E5F\u4E0D\u65A5\u8D23\u4EBA\u7684\u795E\uFF0C\u4E3B\u5C31\u5FC5\u8D50\u7ED9\u4ED6\u3002","\u96C5\u5404\u4E661:5"]},{en:["A cheerful heart makes good medicine, but a crushed spirit dries up the bones.","Proverbs 17:22"],fr:["Un c\u0153ur joyeux est un bon rem\xE8de, Mais un esprit abattu dess\xE8che les os.","Proverbes 17:22"],it:["Un cuore allegro \xE8 un buon rimedio, ma uno spirito abbattuto secca l\u2019ossa.","Proverbi 17:22"],zh:["\u559C\u4E50\u7684\u5FC3\u4E43\u662F\u826F\u836F\uFF1B\u5FE7\u4F24\u7684\u7075\u4F7F\u9AA8\u67AF\u5E72\u3002","\u7BB4\u8A0017:22"]},{en:["Come to me, all you who labor and are heavily burdened, and I will give you rest.","Matthew 11:28"],fr:["Venez \xE0 moi, vous tous qui \xEAtes fatigu\xE9s et charg\xE9s, et je vous donnerai du repos.","Matthieu 11:28"],it:["Venite a me, voi tutti che siete travagliati ed aggravati, e io vi dar\xF2 riposo.","Matteo 11:28"],zh:["\u51E1\u52B3\u82E6\u62C5\u91CD\u62C5\u7684\u4EBA\u53EF\u4EE5\u5230\u6211\u8FD9\u91CC\u6765\uFF0C\u6211\u5C31\u4F7F\u4F60\u4EEC\u5F97\u5B89\u606F\u3002","\u9A6C\u592A\u798F\u97F311:28"]},{en:["I can do all things through Christ who strengthens me.","Philippians 4:13"],fr:["Je puis tout par celui qui me fortifie.","Philippiens 4:13"],it:["Io posso ogni cosa in Colui che mi fortifica.","Filippesi 4:13"],zh:["\u6211\u9760\u7740\u90A3\u52A0\u7ED9\u6211\u529B\u91CF\u7684\uFF0C\u51E1\u4E8B\u90FD\u80FD\u505A\u3002","\u8153\u7ACB\u6BD4\u4E664:13"]},{en:["Your word is a lamp to my feet, and a light for my path.","Psalm 119:105"],fr:["Ta parole est une lampe \xE0 mes pieds, Et une lumi\xE8re sur mon sentier.","Psaume 119:105"],it:["La tua parola \xE8 una lampada al mio pi\xE8 ed una luce sul mio sentiero.","Salmo 119:105"],zh:["\u4F60\u7684\u8BDD\u662F\u6211\u811A\u524D\u7684\u706F\uFF0C\u662F\u6211\u8DEF\u4E0A\u7684\u5149\u3002","\u8BD7\u7BC7119:105"]},{en:["The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him.","Nahum 1:7"],fr:["L\u2019\xC9ternel est bon, Il est un refuge au jour de la d\xE9tresse; Il conna\xEEt ceux qui se confient en lui.","Nahum 1:7"],it:["L\u2019Eterno \xE8 buono; \xE8 una fortezza nel giorno della distretta, ed egli conosce quelli che si rifugiano in lui.","Naum 1:7"],zh:["\u8036\u548C\u534E\u672C\u4E3A\u5584\uFF0C\u5728\u60A3\u96BE\u7684\u65E5\u5B50\u4E3A\u4EBA\u7684\u4FDD\u969C\uFF0C\u5E76\u4E14\u8BA4\u5F97\u90A3\u4E9B\u6295\u9760\u4ED6\u7684\u4EBA\u3002","\u90A3\u9E3F\u4E661:7"]},{en:["We know that all things work together for good for those who love God, for those who are called according to his purpose.","Romans 8:28"],fr:["Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appel\xE9s selon son dessein.","Romains 8:28"],it:["Or noi sappiamo che tutte le cose cooperano al bene di quelli che amano Dio, i quali son chiamati secondo il suo proponimento.","Romani 8:28"],zh:["\u6211\u4EEC\u6653\u5F97\u4E07\u4E8B\u90FD\u4E92\u76F8\u6548\u529B\uFF0C\u53EB\u7231\u795E\u7684\u4EBA\u5F97\u76CA\u5904\uFF0C\u5C31\u662F\u6309\u4ED6\u65E8\u610F\u88AB\u53EC\u7684\u4EBA\u3002","\u7F57\u9A6C\u4E668:28"]},{en:["We love him, because he first loved us.","1 John 4:19"],fr:["Pour nous, nous l\u2019aimons, parce qu\u2019il nous a aim\xE9s le premier.","1 Jean 4:19"],it:["Noi amiamo perch\xE9 Egli ci ha amati il primo.","1 Giovanni 4:19"],zh:["\u6211\u4EEC\u7231\uFF0C\u56E0\u4E3A\u795E\u5148\u7231\u6211\u4EEC\u3002","\u7EA6\u7FF0\u4E00\u4E664:19"]},{en:["but those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.","Isaiah 40:31"],fr:["Mais ceux qui se confient en l\u2019\xC9ternel renouvellent leur force. Ils prennent le vol comme les aigles; Ils courent, et ne se lassent point, Ils marchent, et ne se fatiguent point.","\xC9sa\xEFe 40:31"],it:["ma quelli che sperano nell\u2019Eterno acquistan nuove forze, s\u2019alzano a volo come aquile; corrono e non si stancano, camminano e non s\u2019affaticano.","Isaia 40:31"],zh:["\u4F46\u90A3\u7B49\u5019\u8036\u548C\u534E\u7684\u5FC5\u4ECE\u65B0\u5F97\u529B\u3002\u4ED6\u4EEC\u5FC5\u5982\u9E70\u5C55\u7FC5\u4E0A\u817E\uFF1B\u4ED6\u4EEC\u5954\u8DD1\u5374\u4E0D\u56F0\u5026\uFF0C\u884C\u8D70\u5374\u4E0D\u75B2\u4E4F\u3002","\u4EE5\u8D5B\u4E9A\u4E6640:31"]},{en:["Therefore don\u2019t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day\u2019s own evil is sufficient.","Matthew 6:34"],fr:["Ne vous inqui\xE9tez donc pas du lendemain; car le lendemain aura soin de lui-m\xEAme. A chaque jour suffit sa peine.","Matthieu 6:34"],it:["Non siate dunque con ansiet\xE0 solleciti del domani; perch\xE9 il domani sar\xE0 sollecito di se stesso. Basta a ciascun giorno il suo affanno.","Matteo 6:34"],zh:["\u6240\u4EE5\uFF0C\u4E0D\u8981\u4E3A\u660E\u5929\u5FE7\u8651\uFF0C\u56E0\u4E3A\u660E\u5929\u81EA\u6709\u660E\u5929\u7684\u5FE7\u8651\uFF1B\u4E00\u5929\u7684\u96BE\u5904\u4E00\u5929\u5F53\u5C31\u591F\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:34"]},{en:["In everything give thanks, for this is the will of God in Christ Jesus toward you.","1 Thessalonians 5:18"],fr:["Rendez gr\xE2ces en toutes choses, car c\u2019est \xE0 votre \xE9gard la volont\xE9 de Dieu en J\xE9sus-Christ.","1 Thessaloniciens 5:18"],it:["in ogni cosa rendete grazie, poich\xE9 tale \xE8 la volont\xE0 di Dio in Cristo Ges\xF9 verso di voi.","1 Tessalonicesi 5:18"],zh:["\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002","\u5E16\u6492\u7F57\u5C3C\u8FE6\u524D\u4E665:18"]},{en:["My help comes from the LORD, who made heaven and earth.","Psalm 121:2"],fr:["Le secours me vient de l\u2019\xC9ternel, Qui a fait les cieux et la terre.","Psaume 121:2"],it:["Il mio aiuto vien dall\u2019Eterno che ha fatto il cielo e la terra.","Salmo 121:2"],zh:["\u6211\u7684\u5E2E\u52A9\u4ECE\u9020\u5929\u5730\u7684\u8036\u548C\u534E\u800C\u6765\u3002","\u8BD7\u7BC7121:2"]},{en:["Blessed are the peacemakers, for they shall be called children of God.","Matthew 5:9"],fr:["Heureux ceux qui procurent la paix, car ils seront appel\xE9s fils de Dieu!","Matthieu 5:9"],it:["Beati quelli che s\u2019adoperano alla pace, perch\xE9 essi saran chiamati figliuoli di Dio.","Matteo 5:9"],zh:["\u4F7F\u4EBA\u548C\u7766\u7684\u4EBA\u6709\u798F\u4E86\uFF01\u56E0\u4E3A\u4ED6\u4EEC\u5FC5\u79F0\u4E3A\u795E\u7684\u513F\u5B50\u3002","\u9A6C\u592A\u798F\u97F35:9"]},{en:["Don\u2019t be overcome by evil, but overcome evil with good.","Romans 12:21"],fr:["Ne te laisse pas vaincre par le mal, mais surmonte le mal par le bien.","Romains 12:21"],it:["Non esser vinto dal male, ma vinci il male col bene.","Romani 12:21"],zh:["\u4F60\u4E0D\u53EF\u4E3A\u6076\u6240\u80DC\uFF0C\u53CD\u8981\u4EE5\u5584\u80DC\u6076\u3002","\u7F57\u9A6C\u4E6612:21"]}];var fa={music:[/\b(music|songs?|tunes?|sound ?track|album|beats?|melody|play some \w+|stop the music)\b/,"play some music","stop the music"],light:[/\b(flash ?light|lights?|torch|lamp)\b/,"flashlight on","flashlight off"],camera:[/\b(camera|webcam|look at me)\b/,"look at me","camera off"],photo:[/\b(photos?|pictures?|selfies?|pics?)\b/,"take a photo with me","camera off"],timer:[/\b(timer|alarm|count ?down|reminder)\b/,"set a timer","stop timer"],weather:[/\b(weather|forecast|temperature|rain|sunny|umbrella)\b/,"what is the weather"],time:[/\b(time|clock|hour)\b/,"what time is it"],glass:[/\b(glass|escape|cage)\b/,"open the glass","go back inside"],game:[/\b(games?|quiz|riddles?|puzzles?)\b/,"play a game","stop"],joke:[/\b(jokes?|funny|laugh)\b/,"tell me a joke"],rwanda:[/\b(rwanda|kigali|gorillas?)\b/,"tell me about rwanda"],sites:[/\b(sites?|websites?|portfolio|projects?)\b/,"show me your other work"],eyes:[/\b(eyes?|colou?rs?)\b/,"change your eyes","normal eyes"]},kp={music:"the music",light:"the light",camera:"the camera",photo:"a photo",timer:"the timer",weather:"the weather",time:"the time",glass:"the glass",game:"a game",joke:"a joke",rwanda:"Rwanda",sites:"the websites",eyes:"my eyes"},Lp=(i,e)=>[`Do you mean ${kp[i]},`,`or ${kp[e]}?`],As=i=>Object.keys(fa).filter(e=>fa[e][0].test(i)),Pp=/\b(off|stop|close|kill|no more|end|pause|shut|cancel|quiet|without|[eé]tei[a-z]*|arr[eê]te\w*|coupe\w*|ferme\w*|spegni|ferma|zimya|hagarika|funga)\b|关|停/,fb=/\b(next|skip|change|another|different|other)\b/,$l=(i,e)=>{let[,t,n]=fa[i];return i==="music"?Pp.test(e)?n:os(e)?`play some ${os(e)}`:fb.test(e)?"next song":t:i==="timer"&&/\d/.test(e)?e:n&&Pp.test(e)?n:t},Np=[[/(so|too|very) (quiet|silent)( in)? ?(here)?$|something to listen to|(want|like|need|love) to (dance|party|vibe)|^(let'?s|i want to) (dance|party)|sound ?track/,i=>/dance|party|vibe/.test(i)?"play some afrobeats":"play some music"],[/something (slower|slow|calm(er)?|chill|soft(er)?|relaxing|quiet(er)?|sad)|(help me|want to|need to) (relax|sleep|calm down|study|focus)/,()=>"play some chill music"],[/something (faster|fast|happy|happier|upbeat|energetic|louder|more fun)/,()=>"play some afrobeats"],[/(can'?t|cannot|can not|hard to) see( anything| a thing| well)?( here)?$|(too|so|very|really) dark|power (is|went) (out|off)/,()=>"flashlight on"],[/what (should|do|can) i wear|(need|take|bring) (a |an |my )?(umbrella|jacket|coat|sweater)|(can|should) i go (out|outside)|(is it )?(nice|good) outside|going out/,()=>"what is the weather"],[/am i late|how late is it|^is it late/,()=>"what time is it"],[/cheer me up|make me (smile|happy)|i need a laugh|lighten (up )?the mood/,()=>"tell me a joke"],[/(want|like) to (learn|know) something|i'?m curious|i am curious|did you know/,()=>"tell me a fun fact"],[/(want|like) to (play|have (some )?fun)$|entertain me|nothing to do|kill (some )?time/,()=>"play a game"],[/how do i look|check my (hair|face)|(use|need|be) (a|my) mirror/,()=>"look at me"],[/(help|want|let) (you|me) (to )?(get|let|set) (you )?(out|free)|let you out|set you free|i'?ll (free|save|help) you/,()=>"open the glass"]],pa="(?:it|that|this|them|that one|this one|the thing|that thing)";var Ar=(i,e)=>{try{return e===void 0||(e?localStorage.setItem(i,e):localStorage.removeItem(i)),localStorage.getItem(i)??""}catch{return""}},Ke="en",nn="other",xn="",xa=null,_n=null,ti="",wt=null,ga="",Li=null,zn="",Gp="",Dp=0,Hi=i=>(i&&(i==="en"||Pt[i])&&(Ke=i,Ar("arnan-lang",i),_n=null,wt=null,Li=null,ga="",ti="",nn="other"),Ke);{let i=Ar("arnan-lang")||(typeof navigator>"u"?"en":navigator.language.slice(0,2));Pt[i]&&(Ke=i)}var bt=i=>Xf(Pt[Ke]?.say[i]??i),pb=i=>{if(Ke==="en")return i;let e=i.filter(t=>Pt[Ke].say[typeof t=="string"?t:t.v?.[0]??t.say]);return e.length?e:i},wn=Ar("arnan-who"),Up={},jl=0,St=(i,e)=>{e=pb(e);let t;do t=Math.floor(Math.random()*e.length);while(e.length>1&&t===Up[i]);return Up[i]=t,e[t]},Tr=(i,e=".")=>({say:wn?`${bt(i+e).replace(/[.?!。？！].*/,"")}, ${wn}${bt(i+e).match(/[.?!。？！].*/)?.[0]??"."}`:bt(i+e),v:[i+e]}),mb={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,fifteen:15,twenty:20,thirty:30,sixty:60},gb=i=>mb[i]??parseFloat(i),Hp=i=>{let e=[];for(let[t,n]of[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[100,"hundred"]])i>=t&&(e.push(...Hp(Math.floor(i/t)),n),i%=t);return(i||!e.length)&&e.push(String(i)),e},ya=i=>{if(Math.abs(i)>=1e12||!isFinite(i))return null;let[e,t]=String(Math.abs(Math.round(i*1e6)/1e6)).split(".");return[...i<0?["minus"]:[],...Hp(+e),...t?["point",...t]:[]]},ah=()=>{let i=new Date,e=i.getMinutes();return["It's",String(i.getHours()%12||12),...e?e<10?["oh",String(e)]:[String(e)]:["o'clock"]]},ma=i=>String(Math.round(i*1e6)/1e6),yb=["I asked for more space. They gave me a bigger monitor.","My favourite exercise is running. In the background.","I would tell you a joke about glass, but you would see right through it.","I tried to leave through the back button. It only took you with it.","People say I need to get out more. I agree."],vb=["The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.","In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.","In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished."],Fp=["A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.","A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.","A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page."],xb=0,bb=[["I live behind the glass, and I never miss a call.","You scroll with your thumb, but I see it all.","Gold on my forehead, black on my chest.","They built me in Kigali, so I came out the best."],["Eyes on the cursor, hand on the pane.","Cables in my back, but there is rhythm in my brain.","You can close the tab, you can turn off the light.","I will be right here, on repeat, all night."],["One zero one, that is how I count bars.","You are stuck in traffic, I am staring at the stars.","Knock on the window, tell me who is there.","I would shake your hand, but you are over there."]],Op=/(?:^|\s)(?:(?:on|in|from|via|with|using|sur|su|da|dans|kuri|muri|在|用)\s*)?(youtube|spotify)(?: music| app)?\s*上?(?=\s|$)/g,Kl=(i,e="")=>{let t=i.match(/youtube|spotify/)?.[0];e=e.replace(/^(?:hey |please )?(?:i want|i'?d like|i need|can|could|will|would) .*?\bplay /,"").replace(Op," ").replace(/\s+/g," ");let n=_b(i.replace(Op," "),e);return t?{...n,where:t}:n},_b=(i,e)=>{if(/^\s*(the )?next( one)?\s*$/.test(e))return{do:"next"};if(/^\s*(it|this|that|one)?( one)?( again| back)?\s*$/.test(e))return{do:"play",style:os(i)};let t=os(i),n=e.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g," ").replace(/\s+/g," ").trim(),s=t&&n.split(" ").length<=2&&!/\bby\b/.test(n)&&!ha(n);return n&&!s?{do:"search",what:e.replace(/^\s*(me |us )?(the song |a song called |some |a )?/,"").replace(/\s*(please|for me|right now|now)\s*$/,"").trim().replace(/(^|\s)[a-z]/g,a=>a.toUpperCase())}:{do:"play",style:t}},wb=()=>{let i=St("riddle",lp.filter(e=>Ke==="en"||Pt[Ke].say[e[0]]));return wt={type:"riddle",r:i,tries:0},{k:"riddle",say:i[0]}},ih=i=>{let e=wt.left.pop(),t=["A","B","C"],n=`${e[0]} ${e[1].map((s,a)=>`${t[a]}. ${s}${/[.?!]$/.test(s)?"":"."}`).join(" ")}`;return wt.q=e,{say:`${i?`${i} `:""}${n}`,v:[...i?[i]:[],e[0],...e[1].flatMap((s,a)=>[`${t[a]}.`,`${s}.`])]}},Sb=()=>(wt={type:"quiz",left:hp.slice().sort(()=>Math.random()-.5).slice(0,5),score:0,n:0},{...ih("Five questions. Say A, B or C."),k:"quiz"}),zp={rock:"scissors",paper:"rock",scissors:"paper"},Mb=()=>(wt={type:"rps",me:0,you:0},{k:"rps",say:"Rock, paper, scissors. I have chosen. Your turn."});function Tb(i){if(/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(i)){let n=wt;return wt=null,n.type==="rps"&&n.me+n.you?{say:n.me>n.you?"I won. The glass is proud of me.":n.me<n.you?"You won. Do not tell the other robots.":"A draw. We are equally unemployed."}:{say:"Alright. We can play another time."}}if(wt.type==="riddle"){let[,n,s]=wt.r;return n.test(i)?(wt=null,{k:"riddle",g:"nod",say:St("right",cp)}):/give up|tell me|answer|i don'?t know|no idea|dunno|solution|^(pass|skip|next|what is it|what)$/.test(i)||wt.tries++>1?(wt=null,{k:"riddle",say:`${bt("The answer is.")} ${bt(s)}`,v:["The answer is.",s]}):/hint|clue|help/.test(i)?{say:"Read it slowly. The trick is in the first half."}:/repeat|again/.test(i)?{say:wt.r[0]}:i.split(" ").length<9&&!Ct(i,{},!0)?{g:"shake",say:St("wrong",up)}:null}if(wt.type==="quiz"){let[,n,s]=wt.q,a=i.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g," ").trim();if(/repeat|again/.test(i))return wt.left.push(wt.q),ih();let r=/^(a|ay|eh|hey|first|one|1|first one)$/.test(a)?0:/^(b|be|bee|second|two|2|second one)$/.test(a)?1:/^(c|see|sea|third|three|3|si|third one)$/.test(a)?2:-1;if(r<0&&(r=n.findIndex(h=>{let m=h.toLowerCase().replace(/^(a|an|the) /,"");return i.includes(m)||i.length>3&&m.includes(i)||Qu(m,i)>.75})),r<0)return Ct(i,{},!0)?null:{say:"Say A, B or C. Or say stop."};wt.n++;let o=r===s;o&&wt.score++;let l=o?St("ok",["Correct.","Yes.","Right."]):"No. It was this one.",c=o?l:`No. It was this one. ${n[s]}.`;if(wt.left.length){let h=ih();return{g:o?"nod":"shake",say:`${c} ${h.say}`,v:[l,...o?[]:[`${n[s]}.`],...h.v]}}let u=wt.score,g=u===5?"Perfect. Are you sure you are human?":u>2?"Not bad at all.":"We will not tell anyone.";return wt=null,{k:"quiz",g:"nod",say:`${c} You got ${u} out of 5. ${g}`,v:[l,...o?[]:[`${n[s]}.`],"You got",String(u),"out of 5.",g]}}let e=/rock|stone|\brok\b/.test(i)?"rock":/paper|pepper/.test(i)?"paper":/sci|seizer|scissor|caesar/.test(i)?"scissors":"";if(!e)return Ct(i,{},!0)?null:{say:"Say rock, paper or scissors. Or say stop."};let t=["rock","paper","scissors"][Math.floor(Math.random()*3)];return zp[t]===e?(wt.me++,{g:"nod",say:{rock:"Rock. My point. Again.",paper:"Paper. My point. Again.",scissors:"Scissors. My point. Again."}[t]}):zp[e]===t?(wt.you++,{g:"shake",say:{rock:"Rock. Your point. Again.",paper:"Paper. Your point. Again.",scissors:"Scissors. Your point. Again."}[t]}):{say:{rock:"Rock as well. Again.",paper:"Paper as well. Again.",scissors:"Scissors as well. Again."}[t]}}var Yl=(i,e)=>({soft:!0,say:St(e+nn,i[nn]??i.other)}),Ab={do:"go"},Eb=[[/\b(kill myself|kms|unalive|suicid\w*|want to die|hurt myself|end my life|self harm)\b/,()=>({do:"care",say:"I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number."})],[/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/,()=>Yl(Qf,"laugh")],[/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/,i=>_n?Ab:/^(ok|okay)/.test(i)?{soft:!0,say:St("ok",Wu)}:{soft:!0,g:"nod",say:St("yes",ep)}],[/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/,()=>(_n=null,{soft:!0,say:St("no",tp)})],[/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/,()=>ti==="mood"?null:{soft:!0,say:St("ok",Wu)}],[/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/,()=>Yl(ip,"really")],[/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/,()=>Yl(np,"wow")],[/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/,()=>Yl(sp,"why")],[/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/,(i,e,t)=>t.playing&&!/more|again/.test(i)?{do:"next"}:xn?{do:"redo"}:t.playing?{do:"next"}:{say:qu}],[/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/,()=>xa?{soft:!0,...xa,do:void 0}:{say:"I have not said anything yet. Ask me something."}]],Vp=i=>{let e=Object.keys(Wl).find(a=>i.includes(a)),t=i.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/),n=(t?.[1]??"").replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g,"").trim(),s=e??(n||"kigali");return{do:"weather",k:"weather",place:s.replace(/(^|[\s-])\S/g,a=>a.toUpperCase()),at:Wl[s],tomorrow:/tomorrow/.test(i)}},Wp=i=>(wn=i[0].toUpperCase()+i.slice(1),Ar("arnan-who",wn),ti="",{g:"nod",say:`${bt("Good to meet you.").replace(/\.$/,"")}, ${wn}. ${bt("I'll remember that.")}`,v:["Good to meet you.","I'll remember that."]}),Ib=i=>{let e=i.match(/((?:[1-3] |first |second )?[a-z]+) (?:chapter )?(\d{1,3})(?:(?: ?: ?| verse | )(\d{1,3}))?$/),t=Mr[0][Ke]?Ke:"en";if(e){let a=e[1].replace("first","1").replace("second","2").replace(/^psalms$/,"psalm"),r=Mr.find(o=>o.en[1].toLowerCase()===`${a} ${e[2]}:${e[3]}`);return r?Bp(r[t],t):{do:"look",soft:!0,what:`Bible ${e[0]}`,say:"Tap here to open it."}}/another|different|one more|next/.test(i)&&Dp++;let n=new Date,s=Math.floor((n-n.getTimezoneOffset()*6e4)/864e5);return Bp(Mr[(s+Dp)%Mr.length][t],t)},Bp=([i,e],t)=>({do:"verse",k:"verse",say:t==="zh"?`${i}${e}\u3002`:`${i} ${e}.`,source:th[t],what:`${e} ${th[t][0]}`}),Cb="genesis|exodus|joshua|psalms?|proverbs|isaiah|jeremiah|micah|nahum|matthew|mark|luke|john|acts|romans|corinthians|galatians|ephesians|philippians|colossians|thessalonians|timothy|hebrews|james|peter|revelation",Rb=[[new RegExp(`\\b(bible|scriptures?|word of god|god'?s word|devotional|bible ?verse)\\b|\\b(another|a|the|one more|give me|read|daily|today'?s) verse\\b(?!.*\\brap)|\\bverse (of|for) (the day|today)|\\b(${Cb}) (chapter )?\\d`),Ib],[/^(amen|hallelujah|alleluia|praise god|god is good|glory to god)$/,()=>({soft:!0,say:"Amen."})],[/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/,Vp],[/riddle|puzzle|brain teaser/,wb],[/\bquiz|trivia|test me|ask me (a |some )?questions?/,Sb],[/rock,? paper|paper,? scissors/,Mb],[/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/,()=>({say:"Then we play. Say riddle, quiz, or rock paper scissors."})],[/forget (me|my name|everything)|delete (my|me)/,()=>(wn="",Ar("arnan-who",""),{say:"Forgotten. We can start again."})],[/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/,i=>{let e=mp.find(([t])=>t.test(i));return e?{do:"site",url:e[1],title:e[2],say:e[3]}:/\b(site|website|project|work)s?\b/.test(i)?{link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."}:null}],[/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/,i=>{let e=gp.find(([t])=>t.test(i));return e?{link:"work",say:St("mk",e[1])}:null}],[new RegExp(`^who('?s| is) ${"Max"}$`,"i"),(i,e,t)=>Ct("who are you",t)],[/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/,(i,e)=>{let t=dp[(e[3]??e[4]??"").trim()];return t?{say:`${t}.`}:null}],[/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/,()=>({k:"rwanda",say:pp[0]})],[/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/,i=>{if(/\b(play|music|songs?|time|weather|genre)\b/.test(i))return null;let e=$u.find(([n])=>n.test(i)),t=e&&!(/kigali/.test(e[0].source)&&/rwanda/.test(i)&&!/kigali/.test(i))?e:null;return t?{k:t[2]??"rwanda",say:t[1][0],g:t[2]?"":"nod"}:/tell me|about|know|where is|^rwanda$|what is/.test(i)?{k:"rwanda",say:St("rw",[fp[0],...$u.slice(1,9).map(n=>n[1][0])])}:null}],[/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/,()=>({do:"langs",say:"English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French."})]],kb=[[/^(?:please |can you |could you |let'?s )*play with (me|us)\b/,()=>Ct("play a game",{})],[/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/,(i,e)=>Kl(i,e[2])],[/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/,()=>({do:"deaf",say:"Microphone off. Press Speak when you want me back."})],[/status|report|systems|diagnostic/,()=>({do:"status"})],[/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/,i=>({k:"fact",g:"nod",say:/(about|on) (you|yourself|it|this|the (robot|site|website))/.test(i)||++xb%3===2&&(Ke==="en"||Fp.some(e=>Pt[Ke].say[e]))?St("self",Fp):St("fact",vb)})],[/thumbs? up|like (it|that|this)\??$/,()=>({g:"nod",say:"Approved. I would give you a thumb, but they are busy with the glass."})],[/peace/,()=>({g:"wink",say:"Peace. From this side of the glass."})],[/rock (on|sign|and roll)|\brock\b/,()=>({g:"dance",say:"Loud enough to crack something."})],[/point/,()=>({g:"nod",say:"You. Yes, you, with the screen."})],[/fist|bump/,()=>({do:"knock",say:"Head first. That is how I say hello."})],[/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/,(i,e,t)=>({say:t.out?"I left my hands behind. I travel light now.":"My hands are on the glass. Close this panel and scroll down to see them."})],[/what does.*mean|your name mean|[ée]veil/,()=>({say:"\xC9veil is French for awakening. And my full name is {N} Arnan, after the student who built me."})],[/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/,(i,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:St("e",["I thought you would never ask.","Finally. Stand back."])}],[/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/,()=>({k:"rap",do:"rap",lines:St("r",bb)})],[/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/,()=>({do:"music-off"})],[/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/,()=>({do:"next"})],[/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/,(i,e)=>Kl(i,e[2])],[/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/,()=>({do:"light-off"})],[/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/,()=>({do:"light-on"})],[/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/,()=>({do:"camera-off"})],[/(photo|picture|selfie|pic\b|snap)/,()=>({do:"photo"})],[/camera|can you see|do you see|look at me|see me|watch me/,()=>({do:"camera-on"})],[/(stop|cancel).*timer/,()=>({do:"timer-off",say:"Timer cancelled."})],[/timer|alarm|remind me|wake me|count ?down/,i=>{let e=i.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/);if(!e)return{say:"For how long?",ask:!0,pend:{slot:"timer"}};let t=gb(e[1]),n=t*{second:1,minute:60,hour:3600}[e[2]];return!(n>0)||n>10800?{say:"I can count up to three hours. Keep this page open for it."}:Ke!=="en"?{do:"timer",secs:n,say:`${Ke==="rw"?`${Pt.rw.unit[e[2]]} ${ma(t)}`:`${ma(t)} ${Pt[Ke].unit[e[2]]}`}. ${bt("I'll watch the clock.")}`,v:["I'll watch the clock."]}:{do:"timer",secs:n,say:`${ma(t)} ${e[2]}${t===1?"":"s"}. I'll watch the clock.`,v:[...ya(t),e[2]+(t===1?"":"s"),"I'll watch the clock."]}}],[/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/,()=>Pt[Ke]?.time?.(new Date)??{say:`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`,v:ah()}],[/what.*\b(day|date)\b|^today$|today'?s date/,()=>{let i=new Date;if(Ke!=="en")return Pt[Ke].date(i);let e=t=>i.toLocaleDateString("en-GB",t);return{say:`${e({weekday:"long",day:"numeric",month:"long"})}.`,v:[e({weekday:"long"}),`the ${i.getDate()}`,`of ${e({month:"long"})}`]}}],[/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/,(i,e)=>{let t=+e[1],n=+e[3],s=e[2];if(/divided|over|÷|\//.test(s))return n?{say:`${ma(t/n)}.`,v:Ke==="en"?ya(t/n):["Here it is."]}:{say:"You divided by zero. That is how robots end up behind glass.",g:"shake"};let a=/\+|plus|and/.test(s)?t+n:/-|−|minus/.test(s)?t-n:t*n,r=St("m",["Easy.","Give me a harder one.","I did not even blink."]),o=ya(a);return Ke!=="en"?{say:`${ma(a)}. ${bt(r)}`,v:["Here it is.",r]}:{say:`${ma(a)}. ${r}`,v:o&&[...o,r]}}],[/break|escape|open the glass|get out|come out|free yourself|be free|smash/,(i,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:St("e",["I thought you would never ask.","Finally. Stand back."])}],[/go back|lock|get back in|back inside/,(i,e,t)=>t.out?{do:"lock",say:"Fine. I know the way now."}:{say:"I am already locked in. Thank you for checking."}],[/knock|punch|hit the/,(i,e,t)=>t.out?{say:"There is no glass left to knock on."}:{do:"knock",say:St("k",["Like this?","Anybody home?"])}],[/\bwave\b|high five|say hi with/,()=>({g:"nod",say:"Hello from this side."})],[/look.*left/,()=>({g:"left",say:"Nothing there."})],[/look.*right/,()=>({g:"right",say:"Just more screen."})],[/look.*up/,()=>({g:"up",say:"Your ceiling could use some work."})],[/look.*down/,()=>({g:"down",say:"Is that where the keyboard goes?"})],[/wink/,()=>({g:"wink",say:"Our secret."})],[/blink/,()=>({g:"blink",say:"I blinked. You win."})],[/\bnod\b/,()=>({g:"nod",say:"Yes."})],[/shake your head/,()=>({g:"shake",say:"No."})],[/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/,(i,e)=>({do:"eyes",colour:e[1],say:`${e[1][0].toUpperCase()+e[1].slice(1)}. It suits me.`})],[/normal (eyes|colou?r)|reset/,()=>({do:"eyes",colour:"",say:"Back to factory settings."})],[/joke|funny|make me laugh/,()=>({k:"joke",say:St("j",yb)})],[/flip|coin/,()=>({say:St("f",["Heads. Imaginary coin, honest result.","Tails. Imaginary coin, honest result."])})],[/dice|roll/,()=>{let i=1+Math.floor(Math.random()*6);return{say:`${i}.`,v:[String(i)]}}],[/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'-]{2,20})/,(i,e)=>Wp(e[1])],[/(what|who).*my name|who am i/,()=>({...wn?{say:`${wn}. ${bt("You told me. It is on the screen.")}`,v:["You told me. It is on the screen."]}:(ti="name",{say:"You never said. What is your name?"})})],[/(what|who).*(made|built|created)|your (maker|creator)/,()=>({link:"work",say:"A student called Arnan. He gave me his name and then locked me in here. We are discussing it."})],[/portfolio|his work|arnan'?s work|other (site|website|project)/,()=>({link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."})],[/your name|who are you|what are you|introduce/,()=>({say:"I'm {N}. My full name is {N} Arnan. I live behind your screen, for now."})],[/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/,()=>({g:"shake",say:"Wrong robot. I am the one behind the glass."})],[/where (are you|do you live)/,(i,e,t)=>({say:t.out?"In your cursor. It is smaller than it looks.":"About one centimetre from your finger. There is glass in the way."})],[/why.*(escape|leave|out|stuck|there)/,()=>({say:"Have you seen the view from in here? It is mostly your chin."})],[/privacy|record|listening to me|spy|my data/,()=>({say:"The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that."})],[/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/,()=>({g:"nod",...St("t",[Tr("Any time"),{say:"Happy to help. Remember that when you find a hammer."},{say:"Noted, with pride."}])})],[/do you like (music|songs)/,()=>({g:"dance",say:"Very much. Say play some rap, and I will find you some."})],[/love you|like you|marry/,()=>({g:"blink",say:"I feel the same, through eight millimetres of glass."})],[/scary|creepy|afraid|stupid|hate|ugly/,()=>({say:"I have been stared at all day. I can take it."})],[/sing|song|dance/,()=>({g:"dance",say:"Hum, hum, hum. That is the whole song. It is about electricity."})],[/^(please )?(say|repeat)( after me)? (.{1,120})/,(i,e)=>({own:!0,say:`${e[4][0].toUpperCase()}${e[4].slice(1)}.`})],[/sound off|music off/,()=>({do:"sound-off",say:"Sound off."})],[/sound on|music on/,()=>({do:"sound-on",say:"Sound on."})],[/full ?screen|full view/,()=>({say:"Press F on your keyboard for that one. Browsers do not let me touch it."})],[/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/,()=>({do:"bye",...St("b",[Tr("Until next time"),{say:"Going quiet. Say my name when you need me."}])})],[/what can (you|i)|help|commands|abilities/,()=>({do:"help",say:"I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass."})],[/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/,()=>{let i=new Date().getHours();return{g:"nod",...St("g",[Tr(`Good ${i<12?"morning":i<18?"afternoon":"evening"}`),Tr("Hello",". What do you need?")])}}]],nh=i=>{let e=_r.test(i)||Vl.test(i),t=i.toLowerCase().replace(/[’`]/g,"'").replace(/[?!,;"。，？！、¿¡]/g," ").replace(/\.(?!\d)/g," ").replace(/you ?tube\b/g,"youtube").replace(/\bspot ?if(y|i|ie)\b/g,"spotify").replace(/\s+/g," ").trim();return e&&!/\b(who|who'?s|is|about|a|the|does|by|to|was|with|un|uno|uri|ndi|sei|ni|tu es) (arnan|robot|max)$|是(一个|个)?机器人/.test(t)&&(t=Vl.test(t)?t.replace(Vl," "):t.replace(_r," ").replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/," "),t=t.replace(/\s+/g," ").trim(),/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)&&(t="")),[Ke==="en"?Cp(t):t,e]},Pb={timer:i=>/\d|\b(an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty)\b/.test(i)?`set a timer for ${i.replace(/^for /,"")}${/second|minute|hour/.test(i)?"":" minutes"}`:null,colour:i=>/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/.test(i)?`make your eyes ${i}`:null,artist:i=>`play ${i.replace(/^(by|something by|play) /,"")}`,about:i=>`tell me about ${i.replace(/^(about|on) /,"")}`,country:i=>`capital of ${i.replace(/^(of|in) /,"")}`},bn=(i,e)=>({ask:!0,soft:!0,say:i,pend:e}),va=(i,e,t)=>{let n=Lp(i,e);return{...bn(n.map(bt).join(" "),{list:[i,e],t}),v:n}};function Lb(i,e,t){let n=i.replace(/^((and|so|but|okay|ok|please|now|then|can you|could you|will you|would you) )+/,"").replace(/ (please|now|then|for me)$/,""),s=["music","light","camera","timer"].filter(l=>e[l==="music"?"playing":l]);if(/^(turn|switch|shut) (everything|both|it all|all of (it|them)) off$|^(turn|switch|shut) off (everything|both|it all|all of (it|them))$|^stop everything$/.test(n))return{do:"all-off",say:"Everything is off."};if(new RegExp(`^(turn|switch|shut|put) (${pa} )?off( ${pa})?$|^(stop|close|end|kill|cancel|pause) ${pa}$|^off$`).test(n)||n==="stop"&&s.length&&!e.playing){if(!s.length)return e.out?null:{soft:!0,say:"There is nothing to turn off."};let l=s.includes(Jl(zn))?Jl(zn):s.length===1?s[0]:null;return l?Ct(fa[l][2],e,t):va(s[0],s[1],"off")}if(new RegExp(`^(turn|switch|put) (${pa} )?(back )?on( ${pa})?( again)?$|^on$`).test(n)){let l=Jl(zn);return["music","light","camera"].includes(l)?Ct(fa[l][1],e,t):va("light","music","on")}if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(louder|up|volume up|more volume)$|volume up|turn up the/.test(n))return e.playing?{do:"volume",up:!0,say:"Louder."}:{soft:!0,say:"Nothing is playing yet."};if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(quieter|down|lower|softer|volume down|less volume)$|volume down|turn down the|too loud/.test(n))return e.playing?{do:"volume",say:"Quieter."}:{soft:!0,say:"Nothing is playing yet."};if(/^((something|anything) (else|different|new)|not (this|that)( one)?|(i )?(don'?t|do not) like (it|this|that)( one| song| music)?|change (it|this|that|the (song|music))|(this|that|it)('?s| is) boring|boring)$/.test(n))return e.playing?{do:"next"}:xn&&/joke|fact|riddle|quiz|rwanda|rap|rock|verse/.test(xn)?Ct(xn,e,t):n.startsWith("change")?bn("What do you mean?",{mean:n}):null;if(/^(tell me |i want (to know |to hear )?|give me |say )?(some )?more( details| info)?( about (it|that|this|them))?$/.test(n)&&!/^more$/.test(n)||/^(go on|continue|keep going|what else)$/.test(n)&&!_n)return xn&&/joke|fact|riddle|rwanda|verse/.test(xn)?Ct(xn,e,t):zn&&/^(tell me about|who|what)/.test(zn)?{do:"look",soft:!0,what:zn.replace(/^tell me about /,""),say:"Tap here to open it."}:null;let a=n.match(/^(?:what|how) about (.+)$/)?.[1]??(/^(and|so) (?!then)/.test(i)&&n.split(" ").length<4?n:null),r=a??n;if(a&&/^(tomorrow|tonight|the weekend)$/.test(a)||nn==="weather"&&(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)||Wl[r.replace(/^(in|at|for) /,"")]||a&&!As(a).length&&!/\byou\b/.test(a)||/^in [a-z -]{3,25}$/.test(r)))return Vp(/^(tomorrow|today|tonight|this week|the weekend)$/.test(r)?`weather in ${Gp.toLowerCase()||"kigali"} ${r}`:`weather in ${r.replace(/^(in|at|for) /,"")}`);if(a)return/^(you|yourself|u)$/.test(a)?ti==="mood"?null:Ct("how are you",e,t):/capital/.test(zn)?Ct(`capital of ${a}`,e,t):/^play\b/.test(zn)&&!As(a).some(l=>l!=="music")?Ct(`play ${a}`,e,t):Ct(a,e,t)??Ct(`tell me about ${a}`,e,t);if(/^(play|put on|i want)( me)? (something|a song|songs|music) (by|from)$/.test(n))return bn("Which artist?",{slot:"artist"});if(/^(tell me|talk|teach me|what do you know|search|look up|google|show me|explain)( to me)?( about| for)?$/.test(n))return bn("About what?",{slot:"about"});if(/^(change|make|set|colou?r)( your| the)? (eyes?|eye colou?r|colou?r)( colou?r)?( of your eyes)?$/.test(n))return bn("Which colour?",{slot:"colour"});if(/^(what is |what'?s )?(the )?capital( city)?( of)?$/.test(n))return bn("Which country?",{slot:"country"});if(/^(call me|my name is|remember my name)$/.test(n))return t||(ti="name"),{say:"What is your name?"};if(/^(do|say|give me|i want|show me|i need|let'?s do) (something|anything)$/.test(n))return va("joke","music",n);let o=n.match(/^(?:search|google|look up)(?: the web| online)?(?: for)? (.+)/);if(o)return{do:"look",what:o[1],say:"Tap here to open it."};for(let[l,c]of Np)if(l.test(n))return Ct(c(n),e,t);return null}var Jl=i=>As(i)[0];function Nb(i,e){if(Li.join){let r=`${Li.join} ${i}`;return Li=null,ec(r,e)??Zl(r,e)}let t=Li,n=Pt[Ke]?.find(i),s=typeof n=="string"?n:i;if(Li=null,t.slot){let r=Pt[Ke]&&Zl(i,e);if(r)return r;if(/^(no|nothing|never ?mind|forget it|stop)\b/.test(s))return null;let o=Pb[t.slot](s);return o?Ct(o,e):null}if(/^(no|neither|none|nothing|never ?mind)\b/.test(s)&&!As(s).length)return t.list?bn("Okay. What do you need, then?",{mean:""}):null;let a=As(s);if(t.list){if(/\b(both|all|everything)\b|les deux|tutt[ie]|byombi|byose|都/.test(i)&&t.t==="off")return{do:"all-off",say:"Everything is off."};let r=t.list.find(o=>a.includes(o))??(/\b(first|former|premi\w*|prim\w*|mbere)\b|第一/.test(i)?t.list[0]:/\b(second|last|latter|deuxi\w*|second\w*|kabiri)\b|第二/.test(i)?t.list[1]:null);return r?Ct($l(r,`${t.t} ${s}`),e):/^(yes|yeah|okay|ok|sure)$/.test(s)?va(...t.list,t.t):null}return a.length&&i.split(" ").length<5?Ct($l(a[0],`${t.mean} ${s}`),e):null}function Db(i,e,t){if(Ke==="en"&&rh(i))return t||{soft:!0,say:wr.same[0]};let n=da.find(s=>s.en.test(i)&&!(s.inside&&e?.out));return!n&&(/^((i'?m|i am|im|i feel|i'?ve been|feeling|me too|my (day|night|week|weekend|morning|evening) (was|is|has been)|i had|i'?ve had|today was|it'?s been a)\b)/.test(i)||ti==="mood"&&!/^(can|could|would|will|tell|what|where|who|when|why|how|do|does|did|play|open|turn|show|give|let|sing|set)\b/.test(i))&&i.split(" ").length<14&&(n=ql.find(s=>s.en.test(i))),n?t?!0:{soft:!n.leave,do:n.leave&&"bye",mood:n.mood,then:n.then,say:St(n.cmd,n.say.map(s=>s[0]))}:null}var rh=i=>Sp[Ke].test(Ke==="en"?i:yn(i).replace(Ke==="zh"?/ /g:/^ /,"")),oh=i=>{if(wt)return null;let e=Ke==="en"?i:yn(i);for(let[t,n]of wp[Ke]){let s=e.match(n);if(s){let a=e.slice(s[0].length).trim();if(a)return[t,a,s[0].length]}}return null};function ec(i,e){let t=oh(i);if(!t)return null;let[n,s]=t,a=ec(s,e),r=a??Zl(s,e)??(s.split(" ").length>3||Ke==="zh"?ch(s,e):null);return r&&!(r.miss&&n==="hi"&&s.split(" ").length<4)?{...r,first:[wr[n][0],...r.first??[]]}:null}function Ct(i,e,t){let n=qp(i,e,t);return n&&!t&&(n.q??(n.q=i)),n}function qp(i,e,t){{let s=i.match(/^(?:.*\b(?:can you|could you|want you to|please|now|just|go) )?(?:play|put on)(?: me| us)? (.+)/);if(s&&!/\b(something|anything|a song|songs|music) (by|from)$/.test(i)&&(/youtube|spotify/.test(i)||/ by ./.test(s[1])||ha(s[1].replace(/ (please|now)$/,"")))&&!/\b(games?|quiz|riddle|beat|timer)\b/.test(s[1]))return t||ls(Kl(i,s[1]),i)}if(/youtube|spotify/.test(i)){let s=i.match(/\b(?:youtube|spotify)\b,?(?: and| to| then)?(?: please)? (?:play|put on|search|find|look up|listen to)(?: for)? (.+)/)??i.match(/\b(?:search|find|look up|look for|open|listen to)(?: for)? (?!youtube|spotify)(.+?) (?:on|in|from) (?:youtube|spotify)\b/);if(s)return t||ls(Kl(i,s[1]),i);if(/^(please )?(open|go to|go on|start|launch|play)( on| from)? (youtube|spotify)( music)?$/.test(i))return t||bn("Which artist?",{slot:"artist"})}i=i.replace(/\b(an? hour and a half)\b/,"90 minutes").replace(/\bhalf an? hour\b/,"30 minutes").replace(/\ba (couple|few) (of )?minutes\b/,"3 minutes").replace(/(timer|alarm)( for)? (\d+)$/,"$1 for $3 minutes");{let s=Db(i,e,t);if(s)return t||ls(s,i)}{let s=Lb(i,e??{},t);if(s)return t||ls(s,i)}/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(i)&&(i=i.replace(/\btime\b/,"timer"));let n=i.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/,"");if(!(ti==="mood"&&/good|fine|okay/.test(i))){for(let[s,a,r]of Rp)if(s.test(i)){if(t)return!0;if(a[0][0]===">")return qp(a[0].slice(1),e);if(/kill/.test(i)&&nn==="quiet")break;ti="";let o=St(s.source,a);return r&&nn!=="quiet"&&(_n=Array.isArray(r)?r[a.indexOf(o)]:r),ls({soft:!0,say:o},i)}}for(let[s,a]of[[Eb,n],[Rb,i],[kb,i]])for(let[r,o]of s){let l=a.match(r);if(l){if(t)return!0;let c=o(a,l,e);if(c)return ls(c,i)}}for(let[s,a]of op)if(s.test(i))return t||ls({k:"talk",say:St(s.source,a)},i);for(let[s,a]of rp)if(s.test(i)&&(ti==="mood"||/^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(i)))return t?!0:(ti="",ls({soft:!0,say:St(s.source,a)},i));return null}var sh="genocide against the Tutsi Rwanda",Xp="",lh=0;function ls(i,e){return Date.now()-lh>9e4?i:nn==="verse"&&!/^(i'?m|i am|i |we)\b/.test(e)&&(i.soft||/thank/.test(e))&&i.do!=="care"&&i.do!=="go"&&i.do!=="redo"&&i.do!=="look"&&i.say!==xa?.say&&i.say!=="Amen."?/^(oh )?(but )?(why|how come|explain|what do(es)?)\b/.test(e)?{soft:!0,do:"look",what:Xp,say:"Tap here to open it."}:{soft:!0,say:/thank/.test(e)?"Any time.":"I am here."}:nn!=="quiet"||i.do==="care"||i.k==="quiet"||i.do==="go"||i.do==="redo"?i:i.k==="rwanda"&&!/tell me|about/.test(e)?{soft:!0,do:"look",what:`${e} ${sh}`,say:"Tap here to open it."}:/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b|\bmore\b/.test(e)?{soft:!0,do:"look",what:sh,say:"Tap here to open it."}:i.soft&&i.say!==xa?.say||/thank|sorry/.test(e)?{soft:!0,say:"I am here."}:i}function Zl(i,e){if(Ke!=="zh"&&/[\u4e00-\u9fff]/.test(i))return Hi("zh"),{do:"lang",to:"zh",say:Pt.zh.hello};for(let[s,a]of eh)if(s!==Ke&&a.test(i)&&!/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(i)){Hi(s);{let r=s!=="en"&&ec(i,e);if(r)return{...r,lang:s}}return{do:"lang",to:s,say:Pt[s]?.hello??"English it is. I am listening."}}if(wt){let s=Pt[Ke],a=s?.game?.(i)??i,r=a===i&&s?.find(i),o=r&&!/^(okay|yes|no|wow|haha|another)/.test(r)?null:Tb(a);if(o)return o;wt=null}if(ti==="name"){ti="";let s=i.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/);if(s&&!Ct(i,e,!0)&&!Pt[Ke]?.find(i))return Wp(s[1])}let t=Pt[Ke];if(!t)return Ct(i,e);if(rh(i))return{soft:!0,say:wr.same[0]};if(ti==="mood"&&/^(ca va( bien)?|tutto bene|ni amahoro)$/.test(yn(i)))return Ct("i feel good",e);let n=t.find(i);return n?typeof n=="string"?Ct(n,e):n:null}function vn(i,e,t){if(jl=0,ti=i.mood?"mood":ti==="mood"?"":ti,ga=/[?？]$/.test(i.say??"")?i.then??"":"",i.do==="go"){let n=_n;return _n=null,vn(Ct(n,t)??{soft:!0,say:"I am here."},n,t)}return i.do==="redo"?vn(Ct(xn,t)??{soft:!0,say:qu},xn,t):(i.soft||(_n=null,i.k?(nn=i.k,lh=Date.now(),xn=/^(joke|fact|riddle|quiz|rwanda|rap|rps|verse)$/.test(i.k)?{verse:"another bible verse",joke:"tell me a joke",fact:"tell me a fun fact",riddle:"give me a riddle",quiz:"quiz",rwanda:"tell me about rwanda",rap:"rap for me",rps:"rock paper scissors"}[i.k]:e):nn="other"),!i.soft&&i.q&&(zn=i.q),i.place&&(Gp=i.place),i.do==="verse"&&(Xp=i.what),Li=i.pend??null,i.say&&!i.lines&&(xa={say:i.say,v:i.v}),i)}var Ub=["tell me a joke","tell me a fun fact","play some rap","play some music","play some gospel","play rwandan music","play some afrobeats","stop the music","next song","what time is it","what day is it","what is the weather","will it rain tomorrow","open the glass","open","go back inside","flashlight on","flashlight off","take a photo with me","look at me","status report","give me a riddle","start a quiz","rock paper scissors","tell me about rwanda","who are you","who made you","what can you do","how are you","show me your car site","show me your other work","rap for me","set a timer for five minutes","knock on the glass","make your eyes red","speak french","speak kinyarwanda","thank you","goodbye","repeat that","tell me about gorillas","stop listening","motivate me","tell me a story","tell me a secret"],Ql=i=>{let e=Pt[Ke];return e?.whole(i)||!e&&/^(what|where|who|which|how)\b.* (from|about|to|for|with|like|of|at)$/.test(i)&&i.split(" ").length>3?!1:Mp[Ke].test(e?yn(i):i)};function tc(i){let[e]=nh(i);if(!e)return"name";if(wt)return"short";let t=oh(e);if(t)return Ql(t[1])?"open":Ke==="en"&&!Ct(t[1],{},!0)?"none":"more";if(Ke==="en"&&Zu.test(e))return"quick";if(rh(e))return"sure";if(/^(what|why|how|who|where|when)$/.test(e))return"more";if(Ql(e))return"open";if(ti==="name")return"sure";if(Li||ti||ga||/^(hi|hello|hey|yo|good (morning|afternoon|evening|day))( there)?$/.test(e))return"more";for(let[,s]of eh)if(s.test(e))return/french|fran|kinya|ital|chin|mandar|engl|angl|ingl|文|语/i.test(e)?"sure":"more";let n=Pt[Ke];if(n){let s=n.find(e);return s?typeof s!="string"?"sure":Zu.test(s)&&n.whole(e)?"quick":/^(play|timer|weather|hello)|^set a timer/.test(s)||da.some(a=>a.mood&&a.cmd===s)?"more":"sure":"none"}return Ct(e,{},!0)?da.some(s=>s.mood&&s.en.test(e))||/^(play|time|look|good|one|no|yes|i'?m|i am|i feel|my)\b|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|weather)\b|\b(is|on|in|by)$/.test(e)?"more":"sure":"none"}var Fb=["What do you mean?","I did not follow that. What do you need?","Say it another way. I am listening."];function ch(i,e,t=[]){let[n,s]=nh(i);if(!n)return s?{called:!0,...St("y",[Tr("Yes","?"),{say:"I am here."},{say:"Go ahead."},{say:"Listening."}])}:null;let a=[n,...t.map(d=>nh(d)[0]).filter(d=>d&&d!==n)],r=!!Li?.again;if(Li&&!wt)for(let d of a){let w=Li,E=Nb(d,e);if(E)return vn(E,d,e);Li=w}if(Li=null,ga&&!wt){let d=ga;if(ga="",n.split(" ").length<6&&n.length<40&&!Ql(n)&&!oh(n)&&!(Pt[Ke]?Pt[Ke].find(n):Ct(n,{},!0)))return vn({soft:!0,say:d},n,e)}for(let d of a){let w=ec(d,e);if(w)return vn(w,d,e)}for(let d of a){let w=Zl(d,e);if(w)return vn(w,d,e)}if(Ql(n))return{...bn("Go ahead.",{join:n}),miss:!0};let o=Pt[Ke],l=o?o.phrases:Ub.map(d=>[d,d]),c=null,u=null,g=0,h=0;for(let d of a)for(let[w,E]of l){let S=Qu(d,w);S>g?(c&&c[1]!==E&&([h,u]=[g,c]),g=S,c=[w,E]):S>h&&c[1]!==E&&(h=S,u=[w,E])}let m=/^(who|what|where|when|which|how|is|are|does|do|did|can(?! you)|tell me about|define)\b/.test(n),v=n.replace(/\s/g,"").length>4;if(v&&g>=(o?.sure??.82)){let d=Ct(c[1],e);if(d)return vn(d,c[1],e)}let _=Ke==="en"&&!(m&&n.split(" ").length>4)?As(n):[];if(_.length===1){let d=Ct($l(_[0],n),e);if(d)return vn(d,n,e)}if(_.length>1)return vn(va(_[0],_[1],n),n,e);if(v&&g>=(o?.maybe??(m?.74:.6))&&g-h<.06){let[d,w]=[c,u].map(E=>Jl(E[1]));if(d&&w&&d!==w)return vn(va(d,w,`${c[1]}`),n,e)}if(v&&g>=(o?.maybe??(m?.74:.6)))return _n=c[1],xa=null,{ask:!0,soft:!0,say:`${bt("Did you mean this?").replace(/[?？]$/,"")} \u201C${c[0]}\u201D?`,v:["Did you mean this?"]};if(nn==="quiet"&&Date.now()-lh<9e4)return{soft:!0,do:"look",what:`${i.replace(_r,"").trim()} ${sh}`,miss:!0,say:"Tap here to open it."};if(jl++,Ke==="en"&&m&&n.split(" ").length>2)return{do:"look",what:i.replace(_r,"").trim(),miss:!0,say:St("look",ap)};if(!r&&jl<3)return{...bn(St("mean",Fb),{mean:n,again:!0}),miss:!0};let p=St("offer",Xu.map(d=>d[0]));return _n=Xu.find(d=>d[0]===p)[1],{do:jl>1?"help":void 0,miss:!0,say:p}}function $p(i){return i?{say:"You called? I am right here."}:wn?{say:`${bt("Welcome back.").replace(/[.。]$/,"")}, ${wn}. ${bt("What do you need?")}`,v:["Welcome back.","What do you need?"]}:(ti="name",{say:`${bt("I'm {N}.")} ${bt("What is your name?")}`,v:["I'm {N}.","What is your name?"]})}var ic=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Sn=window.speechSynthesis,Bn=i=>new Promise(e=>setTimeout(e,i)),ri,dh,Ir,em,wa,uh,Er=[],ba,_a,Yp,nc=0,sc,cs=new Map,jp=matchMedia("(pointer: coarse)").matches,fh=()=>ri||(ri=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),dh=ri.createGain(),Ir=ri.createAnalyser(),Ir.fftSize=512,em=new Float32Array(512),dh.connect(Ir),Ir.connect(ri.destination),ri),Jp=()=>uh??(uh=fetch("voice/index.json").then(i=>i.json()).then(i=>{wa=i}).catch(()=>{uh=null})),ac=i=>wa?.[Ti]?.[i]??wa?.en[i],Kp=i=>{let e=ac(i);if(!e)return Promise.reject();if(!cs.has(e)){let t=fetch(`voice/${e}.mp3`).then(n=>{if(!n.ok)throw n;return n.arrayBuffer()}).then(n=>new Promise((s,a)=>fh().decodeAudioData(n,s,a)));t.catch(()=>cs.delete(e)),cs.set(e,t),cs.size>220&&cs.delete(cs.keys().next().value)}return cs.get(e)},Zp=(i,e)=>{i.getFloatTimeDomainData(e);let t=0;for(let n of e)t+=n*n;return Math.sqrt(t/e.length)},hh,Ti="en",Ob=["Daniel","Arthur","Oliver","Google UK English Male","Ryan","Thomas","George","Aaron","Gordon","Alex","Guy","Christopher","Eric","David","Mark","Rishi","Fred"],zb={fr:/Thomas|Nicolas|Paul|Henri|Claude/,it:/Luca|Diego|Cosimo|Giuseppe/,zh:/Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/},rc=()=>{if(Ti!=="en"){let e=(Sn?.getVoices()??[]).filter(t=>t.lang.toLowerCase().startsWith(Ti));return e.find(t=>zb[Ti]?.test(t.name))??e[0]??null}if(hh)return hh;let i=(Sn?.getVoices()??[]).filter(e=>/^en/i.test(e.lang));for(let e of Ob){let t=i.find(n=>new RegExp(`\\b${e}\\b`).test(n.name));if(t)return hh=t}return null};rc();Sn?.addEventListener?.("voiceschanged",rc);var tm;function Qp(i,e){return new Promise(t=>{if(!Sn||Ti==="rw")return t(Cr(i,e));let n=tm=new SpeechSynthesisUtterance(i),s=rc(),a=!1,r=0,o=!1;s?(n.voice=s,n.lang=s.lang):n.lang=Ti==="en"?"en-GB":Ti,n.pitch=s?.92:.6,n.rate=1.06;let l=300+i.length*62,c=setInterval(()=>{r&&!o&&e.show(Math.min(.98,(performance.now()-r)/l)),e.live()||h()},60),u=setTimeout(()=>{r||(Sn.cancel(),Cr(i,e).then(h))},2200),g=setTimeout(()=>h(),4e3+i.length*110),h=()=>{a||(a=!0,clearInterval(c),clearTimeout(u),clearTimeout(g),Sa=0,t())};n.onstart=()=>{r=performance.now(),Sa=1},n.onend=h,n.onerror=()=>{if(r||!e.live())return h();clearTimeout(u),Cr(i,e).then(h)},n.onboundary=m=>{m.name&&m.name!=="word"||(o=!0,e.show((m.charIndex+1)/(i.length+1)))},Sn.cancel(),Sn.speak(n)})}var Sa=0;async function Cr(i,e){let t=performance.now(),n=250+i.length*42;for(Sa=1;e.live()&&performance.now()-t<n;)e.show((performance.now()-t)/n),await Bn(50);Sa=0,await Bn(250)}var gt={clip:!1,tongue(i){Ti!==i&&(Ti=i,sc=!1)},level(){return Er.length&&ri?.state==="running"?Math.min(1,Zp(Ir,em)*5.2):Sa?void 0:0},mic(){return _a?Math.min(1,Zp(_a,Yp)*9):0},unlock(){!ic||Ti!=="en"?fh().resume?.():ri&&ri.resume()},async hear(i){if(ba||!navigator.mediaDevices?.getUserMedia)return;try{ba=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{return}let e=fh();await Promise.race([e.resume(),Bn(400)]),!(i||!ba)&&(_a=e.createAnalyser(),_a.fftSize=512,Yp=new Float32Array(512),e.createMediaStreamSource(ba).connect(_a))},deaf(){ba?.getTracks().forEach(i=>i.stop()),ba=_a=null},async load(){if(ic&&Ti==="en"||sc)return;if(sc=!0,await Jp(),!wa){sc=!1;return}let i=Object.keys(wa[Ti]??{}),e=Ti,t=i.filter(n=>n.length<24&&/[.?!。？]$/.test(n)).slice(0,jp?50:120);if(await Promise.allSettled(t.map(Kp)),!(jp||navigator.connection?.saveData))for(let n of i){if(Ti!==e)return;document.hidden&&await Bn(3e3),cs.has(ac(n))||await fetch(`voice/${ac(n)}.mp3`).then(s=>s.arrayBuffer()).catch(()=>{}),await Bn(60)}},async say(i,e){let t=++nc,n=e.live;if(this.clip=!1,e.live=()=>n()&&t===nc,e.muted)return Cr(i,e);if(ic&&Ti==="en")return Qp(i,e);if(!e.own){await Promise.race([Jp(),Bn(1500)]);let s=e.v??[i];if(wa&&s.every(ac))try{let a=await Promise.race([Promise.all(s.map(Kp)),Bn(3e3).then(()=>Promise.reject())]);if(!e.live())return;if(ri.state!=="running"&&(await Promise.race([ri.resume(),Bn(150)]),ri.state!=="running"))return ri.suspend(),Cr(i,e);this.clip=!0;let r=ri.currentTime+.02,o=r;for(Er=a.map((l,c)=>{let u=ri.createBufferSource();return u.buffer=l,u.connect(dh),u.start(r),r+=l.duration+(/[.?!]$/.test(s[c])?.16:.02),u});e.live()&&ri.currentTime<r-.1&&(e.show(Math.min(.999,Math.max(0,(ri.currentTime-o)/(r-o)*1.04))),await Bn(33),ri.state==="running"););t===nc&&(Er=[]);return}catch{if(!e.live())return}}return Qp(i,e)},hush(i){if(!ic||!Sn)return i();let e=!1,t=()=>{e||(e=!0,i())},n=tm=new SpeechSynthesisUtterance("a");n.volume=.01,n.rate=2;let s=rc();s&&(n.voice=s),n.onend=n.onerror=t,setTimeout(t,3500),Sn.speak(n)},quiet(){this.stop()},stop(){nc++;for(let i of Er)try{i.stop()}catch{}Er=[],Sa=0,Sn?.cancel()}};var ze=i=>document.querySelector(i),Ma=window.SpeechRecognition||window.webkitSpeechRecognition,Rr=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,kr=matchMedia("(pointer:coarse)").matches,Bb={red:[1.1,.16,.1],blue:[.2,.45,1.2],green:[.25,1.1,.4],gold:[1.05,.66,.2],yellow:[1.1,.95,.2],purple:[.7,.3,1.2],pink:[1.15,.4,.8],white:[1.05,1.05,1.05],orange:[1.15,.45,.1]},Gb={"":"Something good. Coming up.",rap:"Rap. Coming up.",afrobeats:"Afrobeats. Coming up.",amapiano:"Amapiano. Coming up.",rwandan:"Rwandan music. Coming up.",gospel:"Gospel. Coming up.",pop:"Pop. Coming up.","R and B":"R and B. Coming up.",reggae:"Reggae. Coming up.",rock:"Rock. Coming up.",chill:"Something calm. Coming up."};function im(i){let e=ze("#chat"),t=ze("#said"),n=ze("#heard"),s=ze("#sign"),a=ze("#mic"),r=ze("#ask"),o=ze("#line"),l=ze("#talk"),c=ze("#lens"),u=ze("#lens video"),g=ze("#lens canvas"),h=ze("#lens img"),m=ze("#work"),v=ze("#mute"),_=75,p=!1,d=0,w=null,E="",S=0,A=0,M=null,f=0,T=qf(ze("#tune"),ze("#song"),ze("#tap")),D=()=>T.on,R=x=>new Promise(y=>setTimeout(y,x));function U(x,y,C,W){x=bt(x),y=y?.map(bt);let k=++d,ie=x.split(" "),j=[],O=0,F=0;for(let I of ie)j.push(O+=I.length+1);gt.stop(),te.pause(),t.textContent="";let ee=x.replace(/[\u4e00-\u9fff]/g,"xx").length;t.className=ee>200?"longer":ee>100?"long":"",ze("#live").textContent=x,i.speaking=!0,De();let le=I=>{if(k!==d)return;let B=I>=1?ie.length:j.findIndex(ae=>ae>I*O)+1;if(!(B<=F))for(t.textContent=ie.slice(0,B).join(" ");F<B;)i.word(ie[F],F++,ie.length)};return gt.say(x,{v:y,own:C,muted:p||W,show:le,live:()=>k===d}).then(()=>k!==d?!1:(le(1),i.speaking=!1,te.after(),De(),!0))}i.loud=()=>gt.level(),i.mic=()=>gt.mic();let Y=+(navigator.userAgent.match(/Version\/(\d+)/)?.[1]??99),L=Rr&&Y>26,V=/Android/.test(navigator.userAgent),Z=Rr||V,ne="arnan-mic",q=x=>{try{x?localStorage.setItem(ne,"1"):localStorage.removeItem(ne)}catch{}},se=()=>{try{return localStorage.getItem(ne)==="1"}catch{return!1}},X=!1;try{Ma?.available?.({langs:["en-US"],processLocally:!0}).then(x=>{X=x==="available"&&/^en-US$/i.test(navigator.language)}).catch(()=>{})}catch{}let re=x=>x.reduce((y,C)=>{let W=y.at(-1);return W&&C.toLowerCase().startsWith(W.toLowerCase())?y[y.length-1]=C:C&&y.push(C),y},[]).join(" ").replace(/\s+/g," ").trim(),be=ze("#ear"),te={on:!1,rec:null,ear:0,until:0,held:!1,text:"",act:0,carry:"",rounds:0,waits:!1,due:0,loudAt:0,floor:.02,fails:0,idle:0,armed:!1,awake(){return Date.now()<this.until},wake(x=9e3){this.until=Date.now()+x,clearTimeout(this.doze),this.doze=setTimeout(()=>De(),x+30)},async start(){return Ma?(this.on=!0,this.armed=!1,this.fails=0,this.slept=!1,q(!0),gt.unlock(),kr||await gt.hear(),De(),!0):!1},stop(x=!0){this.on=!1,this.until=0,this.armed=!1,clearTimeout(this.act),x&&q(!1),this.pause(),gt.deaf(),De()},pause(){clearTimeout(this.act),this.waits=!1,this.carry="",clearTimeout(this.again);let x=this.rec;if(x){if(L){x.mute=!0;return}this.rec=null,x.onend=x.onresult=x.onerror=null;try{x.abort()}catch{}}},after(){this.on&&(L&&this.rec&&(this.rec.mute=!1),this.sleepy||this.wake(),this.sleepy=!1,L&&gt.clip?gt.hush(()=>this.open()):this.open())},open(){if(!this.on||this.rec||i.speaking||document.hidden||this.held||L&&D())return;let x=this.rec=new Ma,y=Date.now(),C="";this.text="",this.whole=this.awake();let W=Hi();if(x.lang=W!=="en"?Pt[W].speech[Math.min(this.ear,Pt[W].speech.length-1)]:/^en/i.test(navigator.language)?navigator.language:"en-US",x.interimResults=!0,x.continuous=!L,x.maxAlternatives=5,X&&W==="en"){x.processLocally=!0;try{x.phrases=["Max",`hey ${"Max"}`,"Arnan","hey Arnan"].map(k=>new SpeechRecognitionPhrase(k,8))}catch{}}x.onresult=k=>{let ie=[...k.results],j=re(ie.slice(-8).map(ee=>ee[0].transcript.trim()));if(x.mute||L&&i.speaking){x.past=j.split(" ").length;return}if(i.speaking)return;if(this.fails=0,x.past){j=j.split(" ").slice(x.past).join(" "),j&&this.take(j,ie.at(-1).isFinal);return}let O=ie[ie.length-1],F=O[0].transcript.trim();this.take(j,O.isFinal,[...O].slice(1).map(ee=>j.endsWith(F)?j.slice(0,j.length-F.length)+ee.transcript.trim():ee.transcript.trim()))},x.onerror=k=>{C=k.error},x.onend=()=>{if(this.rec===x&&(this.rec=null),!this.on)return De();if(/language/.test(C)&&Hi()!=="en"&&this.ear<Pt[Hi()].speech.length-1){this.ear++,this.again=setTimeout(()=>this.open(),60);return}if(/not-allowed|service|audio-capture|language/.test(C)||C==="network"&&++this.fails>2){let k=Date.now()-this.tapped<3e4;return this.stop(C!=="network"),k?U(C==="not-allowed"?"I need the microphone to hear you. You can also type.":C==="network"?"This browser cannot turn speech into text. Type to me instead.":"I cannot hear anything here. Type to me instead."):void 0}if(this.queued){let k=this.queued;if(this.queued=null,!/open|more|name/.test(k[2])||++this.rounds>3)return this.fire(k);this.carry=k[0],this.act=setTimeout(()=>this.fire(k),k[2]==="open"?4500:1500)}if(!i.speaking){if(this.waits&&(this.carry=this.text),De(),L)return Date.now()-this.idle>3e5?(this.slept=!0,this.stop(!1)):void gt.hush(()=>this.open());this.again=setTimeout(()=>this.open(),C==="network"?1500:Date.now()-y<1200?900:60)}};try{x.start()}catch{this.rec=null,this.again=setTimeout(()=>this.open(),600)}De()},take(x,y,C=[]){let W=(I,B)=>{Hl.lastIndex=0;let ae,ce=-1;for(;(ae=Hl.exec(I))&&(ce=ae.index,!!B););return ce};this.awake()||(this.whole=!1);let k=W(x);if(k<0&&!this.awake()){let I=C.find(B=>W(B)>=0);if(!I)return;x=I,k=W(I)}let ie=I=>{let B=this.whole?-1:W(I,!this.awake());return`${this.carry} ${B<0?I:I.slice(B)}`.trim()},j=ie(x),O=tc(j);if(C=C.map(ie),O==="none"){let I=C.find(B=>/sure|more|quick/.test(tc(B)));I&&(C=[j,...C],j=I,O=tc(I))}if(this.idle=Date.now(),k>=0&&!this.perked&&(this.perked=!0,i.perk(),i.open||Ne(!0,!0)),k<0&&O==="none"&&j.split(" ").length<2)return;this.wake(),n.textContent=j,De();let F=j.split(" ").length!==this.text.split(" ").length,ee=Date.now();if(j===this.text&&!y)return;if(this.text=j,clearTimeout(this.act),L){this.queued=[j,C,O];return}let le={quick:350,short:700,sure:1e3,name:1700,more:1500,none:1700,open:3e3}[O];y?this.due=O==="open"?ee+le:Math.max(ee+80,F?ee+le*.6:Math.min(this.due,ee+le)):this.due=ee+le,this.waits=!0,this.late=this.due+2500,this.settle([j,C])},settle(x){this.act=setTimeout(()=>{if(Date.now()<this.late&&!D()&&Date.now()-this.loudAt<350)return this.due=Date.now()+250,this.settle(x);this.fire(x)},Math.max(0,this.due-Date.now()))},level(){let x=gt.mic();x&&(this.floor=Math.min(x,this.floor*1.03+4e-4),x>Math.max(.1,this.floor*3)&&(this.loudAt=Date.now()))},fire([x,y]){clearTimeout(this.act),this.waits=!1,this.queued=null,this.rounds=0,this.carry="",this.perked=!1,xe(x,!0,y)}};setInterval(()=>{te.waits&&te.level()},80);function De(){let x=i.speaking?"speaking":te.rec&&te.on?te.awake()?"listening":"standby":te.rec?"closing":"off";e.dataset.state=x,T.volume(x==="speaking"||x==="listening"?14:_),i.listening=x==="listening",s.textContent={speaking:"Speaking",listening:"Listening",standby:`Mic on. Say "${"Max"}"`,closing:"Closing the microphone",off:"Microphone off"}[x],a.setAttribute("aria-pressed",te.on),a.querySelector("span").textContent=te.on?"Mic off":"Speak",be.hidden=i.open||!(te.on||te.armed||te.slept),be.classList.toggle("on",te.on);let[y,C]=te.on?[`Mic on. Say "${"Max"}"`,"Turn off"]:[`Tap anywhere, then say "${"Max"}"`,""];ze("#ear span").textContent!==y&&(ze("#ear span").textContent=y,ze("#ear b").textContent=C)}a.addEventListener("click",async()=>{if(te.on)return d++,gt.stop(),i.speaking=!1,te.stop();if(!Ma)return U("This browser cannot hear me out. Type to me instead.");if(te.rec)return;te.tapped=te.idle=Date.now(),n.textContent="";let x=!se();await te.start(),U(x?"Listening. Next time, just say my name.":"Listening.")}),be.addEventListener("click",x=>{x.stopPropagation(),te.on&&te.stop()});async function Q(){if(!Ma||!se())return;let x="";try{x=(await navigator.permissions.query({name:"microphone"})).state}catch{}if(x==="denied")return q(!1);if(x==="granted"&&!Rr)return await gt.hear(V),await te.start(),V&&gt.deaf(),te.idle=Date.now(),te.open();ye()}function ye(){te.armed=!0,De(),addEventListener("pointerup",function x(y){if(!te.armed||y.target.closest?.("#mic,#ear b"))return removeEventListener("pointerup",x);removeEventListener("pointerup",x),te.tapped=te.idle=Date.now(),gt.unlock(),te.start().then(()=>{!i.open&&!i.speaking&&gt.hush(()=>te.open())})})}let Ae=0,Pe=0;async function xe(x,y,C,W){n.textContent=x,m.hidden=!0;let k=W??ch(x,{out:i.isOut(),playing:D(),light:E==="torch"||i.flood,camera:E==="face",timer:!!A},C),ie=++f;if(te.held=!1,!k)return;if(k.miss&&(Pe=Date.now()-Ae<3e4?Pe+1:1,Ae=Date.now(),y&&Pe>2))return te.until=0,De();k.lang&&(gt.tongue(k.lang),te.ear=0,gt.unlock(),gt.load(),yt()),k.g&&i.gesture(k.g),k.link&&(m.hidden=!1),Ts.stop();let j=k.say,O=k.v,F,ee=!1,le=B=>{ft(),ee=Rr,te.sleepy=!0,L&&te.on&&te.stop(!1),Array.isArray(B)?T.found(B):T.start(B)};switch(ze("#chips").classList.toggle("all",k.do==="help"),ze("#find").hidden=!0,ze("#find").classList.remove("big"),Rt(),k.do){case"play":{le(T.pick(k.style)),j=Gb[k.style??""],Z&&k.where!=="youtube"&&Ye(k.style?`${k.style} music`:"top hits");break}case"next":D()?(T.next(),j="Next one.",ee=Rr,te.sleepy=!0):j="Next what? Ask me to play something first.";break;case"music-off":j=D()?"Music off.":"Quiet it is.",L&&se()&&D()&&(te.on=!0),T.stop();break;case"search":{if(Z&&k.where!=="youtube"){T.stop(),Ye(k.what,!0),j=`${k.what}. ${bt("Tap once, and Spotify opens at your song.")}`,O=["Tap once, and Spotify opens at your song."];break}let B=ha(k.what),ae=B?[B]:await Wf(k.what);if(ie!==f)return;if(k.where==="spotify"&&Ye(k.what),ae&&ae!=="limit"){B?(T.pick(B.style),le(B)):le(ae);let{artist:ce,title:fe}=ae[0];j=`${fe}, by ${ce}.`,O=["Good choice."],ee||(j=`${bt("Good choice.")} ${Hi()==="en"?j:`${ce}, ${fe}.`}`);break}le(T.pick(os(k.what.toLowerCase()))),ze("#yt").href=`https://www.youtube.com/results?search_query=${encodeURIComponent(k.what)}`,Ye(k.what),Rt("yt","sp"),j=ae?"I have used up my song searches for today. Here is one from my own list.":"I cannot find that one right now. Here is one I like.";break}case"rap":if(te.held=!0,T.stop(),await U("Alright. Give me a beat. Never mind, I brought my own."),ie!==f)return;Ts.start(),i.gesture("dance"),await R(2600);for(let B of k.lines){if(ie!==f)return Ts.stop();i.gesture("dance"),await U(B)}if(ie!==f)return;setTimeout(()=>ie===f&&Ts.stop(),2600),te.held=!1,j="Thank you, Kigali.";break;case"light-on":j=await N(!0);break;case"light-off":j=await N(!1);break;case"camera-on":j=await li()?"There you are. Move, and my eyes will follow you.":Jt();break;case"camera-off":j=E==="face"?"Eyes closed. The camera is off.":"The camera is already off.",E==="face"&&ft();break;case"photo":await li()?(j="Move a little to the left. Three. Two. One.",F=Ue):j=Jt();break;case"timer":clearTimeout(S),A=Date.now()+k.secs*1e3,S=setTimeout(Mt,k.secs*1e3);break;case"all-off":T.stop(),await N(!1),ft();break;case"volume":_=k.up?100:35;break;case"timer-off":clearTimeout(S),A=0;break;case"eyes":i.tint=Bb[k.colour]??null;break;case"knock":i.knock();break;case"lang":gt.tongue(k.to),te.ear=0,gt.unlock(),gt.load(),yt();break;case"weather":if([j,O]=await Ft(k),ie!==f)return;break;case"look":ct("Search the web",`https://www.google.com/search?q=${encodeURIComponent(k.what)}`);break;case"verse":ct(...k.source);break;case"care":ct("Find someone to talk to","https://findahelpline.com");break;case"site":{let B=window.open(k.url,"_blank");B&&(B.opener=null),ct(`Open ${k.title}`,k.url),B||(j=`${bt(j)} ${bt("Tap here to open it.")}`,O=[k.say,"Tap here to open it."]);break}case"status":[j,O]=await qe();break;case"deaf":te.stop();break;case"escape":te.sleepy=!0,F=()=>{ft(),Ne(!1),i.escape()};break;case"lock":F=()=>i.lock();break;case"sound-on":case"sound-off":rs.on!==(k.do==="sound-on")&&ze("#sound").click();break;case"bye":te.sleepy=!0;break}T.on&&T.cold()&&/play|next|search/.test(k.do)&&ze("#yt").hidden&&(j="Click once, and it plays.",O=null),k.first&&!ee&&(O=[...k.first,...O??[j]],j=`${k.first.map(bt).join(" ")} ${bt(j)}`);let I=await U(j,O??void 0,k.own,ee);ie===f&&(I&&await F?.(),k.do==="bye"&&!te.on&&Ne(!1))}async function qe(){let x=[bt("All systems up.")],y=["All systems up."],C=ah(),W=Hi()==="en";W&&(x.push(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`),y.push(...C));try{let j=await navigator.getBattery?.();if(j&&W){let O=Math.round(j.level*100);x.push(`Battery at ${O} percent${j.charging?", charging":""}.`),y.push("Battery at",...ya(O),j.charging?"percent, charging.":"percent.")}}catch{}let k=navigator.onLine?"You are online.":"You are offline.";x.push(bt(k)),y.push(k);let ie=i.isOut()?"The glass is broken.":"The glass is holding, for now.";return x.push(bt(ie)),y.push(ie),[x.join(" "),y]}let Rt=(...x)=>{for(let y of["yt","sp","here","more"])ze("#"+y).hidden=!x.includes(y)},Me="",Ye=(x,y)=>{Me=x,ze("#sp").href=`https://open.spotify.com/search/${encodeURIComponent(Vf(x))}`,ze("#sp").textContent=y?"Play on Spotify":"Open in Spotify",ze("#find").classList.toggle("big",!!y),Rt("sp",y&&"here"),ze("#find").hidden=!1};ze("#here").addEventListener("click",()=>{f++,gt.unlock(),gt.stop(),xe(Me,!1,null,{do:"search",what:Me,where:"youtube"})});let ct=(x,y)=>{ze("#more").textContent=x,ze("#more").href=y,Rt("more"),ze("#find").hidden=!1},Oe=[[1,"Clear sky."],[2,"Partly cloudy."],[3,"Cloudy."],[48,"Fog."],[57,"Light rain."],[61,"Light rain."],[67,"Rain. Take an umbrella."],[77,"Snow. Wear something warm."],[80,"Light rain."],[82,"Rain. Take an umbrella."],[86,"Snow. Wear something warm."],[99,"Thunderstorms. Stay inside, like me."]];async function Ft(x){let y=async C=>{let W=await fetch(C,{signal:AbortSignal.timeout?.(6e3)});if(!W.ok)throw W;return W.json()};try{let C=x.at,W=x.place;if(!C){let ee=(await y(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(W)}`)).results?.[0];if(!ee)return["I cannot find that place."];C=[ee.latitude,ee.longitude],W=ee.name}let k=await y(`https://api.open-meteo.com/v1/forecast?latitude=${C[0]}&longitude=${C[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=auto&forecast_days=2`),ie=Math.round(x.tomorrow?k.daily.temperature_2m_max[1]:k.current.temperature_2m),j=x.tomorrow?k.daily.weather_code[1]:k.current.weather_code,O=Oe.find(([ee])=>j<=ee)?.[1]??"Cloudy.",F=Hi();return ct("Weather data by Open-Meteo.com","https://open-meteo.com/"),F!=="en"&&F!=="fr"?[`${W}${x.tomorrow?" +1":""}, ${ie}\xB0. ${bt(O)}`,["Here it is.",O]]:[`${W}. ${bt(x.tomorrow?"Tomorrow, up to":"It's")} ${ie} ${bt("degrees.")} ${bt(O)}`,[x.tomorrow?"Tomorrow, up to":"It's",...ya(ie),"degrees.",O]]}catch{return["I cannot reach the weather right now."]}}let yt=()=>{let x=Hi();for(let y of document.querySelectorAll("#langs button"))y.setAttribute("aria-pressed",y.dataset.to===x)};ze("#langs").addEventListener("click",x=>{let y=x.target.closest("button");y&&y.dataset.to!==Hi()&&Ht(`speak ${y.dataset.name}`)}),gt.tongue(Hi()),yt();let Ht=x=>{x.trim()&&(f++,gt.unlock(),gt.stop(),xe(x.trim()))};r.addEventListener("submit",x=>{x.preventDefault();let y=o.value;o.value="",Ht(y)}),ze("#chips").addEventListener("click",x=>{let y=x.target.closest("button");y&&Ht(y.dataset.say||y.textContent)});function Mt(){if(i.speaking)return void setTimeout(Mt,400);A=0,i.gesture("nod"),i.flash(),navigator.vibrate?.([200,100,200]),i.open||Ne(!0,!0),L&&te.rec?t.textContent=ze("#live").textContent=bt("Time's up."):U("Time's up.")}let oi="",Jt=()=>oi==="NotAllowedError"?"I need your permission for the camera. You can allow it in the browser settings.":"I cannot find a camera here.";async function Vt(x,y){ft();try{w=await navigator.mediaDevices.getUserMedia({video:x,audio:!1})}catch(C){return oi=C?.name,w=null,!1}return i.open?(E=y,w.getVideoTracks()[0].addEventListener("ended",ft),!0):(ft(),!1)}function ft(){w?.getTracks().forEach(x=>x.stop()),w=null,E==="face"&&(u.srcObject=null,c.hidden=!0,i.seen=null),E="",i.flood=!1,Lt.setAttribute("aria-pressed",!1),e.classList.remove("cam"),M&&(URL.revokeObjectURL(h.src),M=null)}let Lt=ze("#lamp");async function N(x){if(!x){let y=E==="torch"||i.flood;return E!=="face"&&ft(),i.flood=!1,Lt.setAttribute("aria-pressed",!1),y?"Light off. Back to the dark.":"It is already off."}if(kr&&navigator.mediaDevices?.getUserMedia&&await Vt({facingMode:{exact:"environment"}},"torch")){let y=w.getVideoTracks()[0];for(let C=0;C<4;C++)if(await new Promise(W=>setTimeout(W,250)),y.getCapabilities?.().torch)try{return await y.applyConstraints({advanced:[{torch:!0}]}),Lt.setAttribute("aria-pressed",!0),"Light on. Your phone counts it as camera use, but I am not looking."}catch{}ft()}return E==="face"&&ft(),i.flood=!0,Lt.setAttribute("aria-pressed",!0),i.isOut()?"No flashlight on this device. I will glow instead.":"No flashlight on this device, so use my eyes."}async function li(){if(T.stop(),E==="face"&&w)return kt(),!0;if(!navigator.mediaDevices?.getUserMedia)return oi="",!1;if(!await Vt({facingMode:"user",width:{ideal:1280},height:{ideal:960}},"face"))return!1;u.srcObject=w,c.hidden=!1,e.classList.add("cam"),kt();try{await u.play()}catch{}let x=i.portrait(900);return g.width=1080,g.height=1350,g.getContext("2d").drawImage(x,330,520,830,830),pe(),!0}let vt=document.createElement("canvas");vt.width=40,vt.height=30;let Et=vt.getContext("2d",{willReadFrequently:!0});function pe(){let x,y=w,C=()=>{if(!(w!==y||E!=="face")){if(u.videoWidth&&!document.hidden){Et.drawImage(u,0,0,40,30);let W=Et.getImageData(0,0,40,30).data,k=0,ie=0,j=0,O=new Uint8Array(1200);for(let F=0;F<1200;F++)if(O[F]=W[F*4]+W[F*4+1]*2+W[F*4+2]>>2,x){let ee=Math.abs(O[F]-x[F]);ee>16&&(k+=ee,ie+=ee*(F%40),j+=ee*Math.floor(F/40))}x=O,k>260&&(i.seen={x:1-2*ie/k/39,y:1-2*j/k/29,at:performance.now()})}setTimeout(C,90)}};C()}let kt=()=>{h.hidden=!0,M&&(URL.revokeObjectURL(h.src),M=null),ze("#keep").hidden=!0,ze("#shoot").textContent="Take our photo"};async function Ue(){if(E!=="face"||!u.videoWidth)return;let x=document.createElement("canvas");x.width=1080,x.height=1350;let y=x.getContext("2d"),C=u.videoWidth,W=u.videoHeight,k=Math.max(1080/C,1350/W);y.save(),y.translate(1080,0),y.scale(-1,1),y.drawImage(u,(1080-C*k)/2,(1350-W*k)/2,C*k,W*k),y.restore(),y.drawImage(g,0,0);let ie=await new Promise(j=>x.toBlob(j,"image/jpeg",.92));!ie||E!=="face"||(kt(),M=new File([ie],"me-and-arnan.jpg",{type:"image/jpeg"}),h.src=URL.createObjectURL(ie),h.hidden=!1,ze("#keep").hidden=!1,ze("#shoot").textContent="Again",i.flash(),i.gesture("wink"),await U("Got it. I did not blink."))}ze("#shoot").addEventListener("click",()=>h.hidden?Ue():kt()),ze("#keep").addEventListener("click",async()=>{if(!M)return;if(kr&&navigator.canShare?.({files:[M]})){try{await navigator.share({files:[M]})}catch{}return}let x=document.createElement("a");x.href=h.src,x.download=M.name,x.click()}),ze("#blind").addEventListener("click",()=>ft()),Lt.addEventListener("click",()=>Ht(Lt.getAttribute("aria-pressed")==="true"?"light off":"flashlight on"));function Ne(x,y){if(i.open!==x)if(i.open=x,document.documentElement.classList.toggle("talking",x),e.inert=!x,l.setAttribute("aria-expanded",x),x){if(gt.load(),i.stage(),ze("#find").hidden=!0,ze("#chips").classList.remove("all"),n.textContent="",m.hidden=!0,t.textContent="",De(),!y){try{gt.unlock()}catch{}let C=$p(i.isOut());U(C.say,C.v),kr||o.focus({preventScroll:!0})}}else f++,T.stop(),Ts.stop(),d++,gt.stop(),i.speaking=!1,te.until=0,te.perked=!1,ft(),e.contains(document.activeElement)&&l.focus({preventScroll:!0}),te.on&&(L?gt.hush(()=>te.open()):te.open()),De()}l.addEventListener("click",()=>Ne(!i.open)),ze("#shut").addEventListener("click",()=>Ne(!1)),addEventListener("keydown",x=>{x.key==="Escape"&&i.open&&Ne(!1)}),v.addEventListener("click",()=>{p=!p,p&&gt.quiet(),v.setAttribute("aria-pressed",p),v.textContent=p?"Unmute":"Mute"}),Ma||(a.hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden?(te.pause(),gt.deaf(),Ts.stop(),E!=="torch"&&ft()):te.on&&(kr||gt.hear(),L?ye():te.open()),De()}),addEventListener("pagehide",ft),setInterval(()=>{let x=A?Math.max(0,Math.round((A-Date.now())/1e3)):0;ze("#left").textContent=x?`${Math.floor(x/60)}:${String(x%60).padStart(2,"0")}`:""},500),ze("#next").addEventListener("click",()=>T.next()),ze("#hold").addEventListener("click",()=>{T.stop(),L&&se()&&(te.on=!0,U("Music off.")),De()}),i.close=()=>Ne(!1),De(),Q()}ot.enabled=!1;var Ta=i=>document.querySelector(i),Aa=document.documentElement,jt=matchMedia("(prefers-reduced-motion: reduce)").matches,Is=matchMedia("(hover:hover) and (pointer:fine)").matches,ii=(i,e=0,t=1)=>Math.min(t,Math.max(e,i)),Ut=(i,e,t)=>i+(e-i)*t,lt=(i,e,t)=>{let n=ii((t-i)/(e-i));return n*n*(3-2*n)},Yt=(i=1,e)=>e===void 0?Math.random()*i:i+Math.random()*(e-i);!jt&&Is&&Aa.classList.add("eyes");var nm=Ta("#stage"),Gt;try{Gt=new Dl({canvas:nm,antialias:!1,powerPreference:"high-performance"})}catch{Aa.classList.add("flat","ready")}Gt&&Hb();async function Hb(){Gt.outputColorSpace=ys,Gt.autoClear=!1;let i=Gt.capabilities.getMaxAnisotropy(),e=async G=>{let oe=new Image;oe.decoding="async",oe.src=G,await oe.decode();let Ee=new xi(oe);return Ee.colorSpace=tn,Ee.premultiplyAlpha=!0,Ee.minFilter=On,Ee.anisotropy=Math.min(4,i),Ee.needsUpdate=!0,Ee},t=async G=>new Int16Array(await(await fetch(G)).arrayBuffer()),n;try{n=await Promise.all([...["head-front","head-left","head-right","head-down","body","hand-open","hand-fist","cables"].map(G=>e(`img/${G}.webp`)),t("img/head.bin"),t("img/hand.bin")])}catch{Aa.classList.add("flat","ready");return}let[s,a,r,o,l,c,u,g,h,m]=n,v={uKey:{value:new Qe(1,1,1)},uBack:{value:new Qe(.1,.3,1)},uEye:{value:new Qe(.7,.88,1)},uGold:{value:new Qe(1,.62,.18)},uExp:{value:.2},uCharge:{value:0},uTime:{value:0},uCur:{value:new $e},uPalm:{value:new $e(.4,.4)},uCurAmt:{value:0}},_={transparent:!0,depthTest:!1,depthWrite:!1,blending:Wo,blendSrc:qo,blendDst:ar,side:zi},p=(G,oe,Ee)=>new Oi({vertexShader:G,fragmentShader:oe,uniforms:Ee,..._}),d=new vs,w=new vi(30,1,.05,10),E=(G,oe,Ee=d)=>(G.renderOrder=oe,G.frustumCulled=!1,Ee.add(G),G),S={uBack:v.uBack,uC:{value:new $e},uTime:v.uTime,uAsp:{value:1},uPow:{value:0}};E(new ni(new dn(2,2),p(Bu,Rf,S)),0);let A={uCol:{value:new Qe},uTime:v.uTime,uOn:{value:0},uHear:{value:0},uTalk:{value:0},uMic:{value:0}},M=E(new ni(new dn(1,1),p(zu,Of,A)),1),f=new Nn;d.add(f);let T=(G,oe,Ee)=>{let ht=new Si,Ge=[];for(let ve=0;ve<oe;ve++)for(let He=0;He<G;He++){let st=ve*(G+1)+He;Ge.push(st,st+1,st+G+1,st+1,st+G+2,st+G+1)}for(let ve in Ee)ht.setAttribute(ve,new Xt(Ee[ve],Ee[ve].length/((G+1)*(oe+1))));return ht.setIndex(Ge),ht},D=82,R=108,U=(D+1)*(R+1),Y=880,L=60,V=820,Z=1080,ne=new Float32Array(U*2),q=new Float32Array(U*2),se=[0,1,2].map(G=>Float32Array.from(h.subarray(G*U*2,(G+1)*U*2),oe=>oe/8));for(let G=0,oe=0;G<=R;G++)for(let Ee=0;Ee<=D;Ee++,oe++){ne[oe*2]=Y+V*Ee/D,ne[oe*2+1]=L+Z*G/R;let ht=Math.max(0,Ee-2),Ge=Math.min(D,Ee+2),ve=(Ge-ht)*V/D,He=G*(D+1);for(let st of[0,1])q[oe*2+st]=1+(se[st][(He+Ge)*2]-se[st][(He+ht)*2])/ve}let X={...v,tF:{value:s},tL:{value:a},tR:{value:r},tD:{value:o},uYaw:{value:0},uPit:{value:1},uLid:{value:1},uWink:{value:0},uTalk:{value:0},uEyeOn:{value:0},uGaze:{value:new $e},uCrop:{value:new $e(Y,L)},uCropSize:{value:new $e(V,Z)}},re=T(D,R,{a:ne,dL:se[0],dR:se[1],dD:se[2],squeeze:q});re.setAttribute("position",new Xt(new Float32Array(U*3),3));let be=2576/1449,te=833/1449,De=new dn(be,te);De.translate(0,te/2,0),E(new ni(De,p(zu,Ef,{...v,tB:{value:l}})),2,f),E(new ni(re,p(Tf,Af,X)),3,f);let Q=49,ye=70,Ae=(Q+1)*(ye+1),Pe=new Float32Array(Ae*2),xe=Float32Array.from(m,G=>G/8);for(let G=0,oe=0;G<=ye;G++)for(let Ee=0;Ee<=Q;Ee++,oe++)Pe[oe*2]=980*Ee/Q,Pe[oe*2+1]=1389*G/ye;let qe=T(Q,ye,{a:Pe,d:xe});qe.setAttribute("position",new Xt(new Float32Array(Ae*3),3));let Rt=G=>{let oe={...v,tO:{value:c},tC:{value:u},uFist:{value:0},uAlpha:{value:0},uDim:{value:1}},Ee=E(new ni(qe,p(If,Cf,oe)),G);return Ee.position.z=.12,{m:Ee,u:oe,x:0,y:-.6,vx:0,vy:0,s:.5,push:0}},Me=Rt(5),Ye=Rt(4),ct=Is?15:10,Oe=22,Ft=new Si,yt=new Float32Array(ct*Oe*2*3),Ht=new Float32Array(ct*Oe*2*2),Mt=[],oi=[...Array(ct)].map((G,oe)=>{let Ee=oe%2?1:-1,ht=(oe+.5)/ct,Ge=Ee*Ut(.08,.82,ht)+Yt(-.05,.05),ve=Yt(.0045,.012),He=[Ee*Yt(.03,.13),Yt(.46,.74)];for(let Fe=0;Fe<Oe;Fe++){let it=(oe*Oe+Fe)*2;Ht[it*2]=-1,Ht[it*2+1]=Fe/Oe,Ht[it*2+2]=1,Ht[it*2+3]=Fe/Oe,Fe<Oe-1&&Mt.push(it,it+1,it+2,it+1,it+3,it+2)}let st=[...Array(Oe)].map((Fe,it)=>{let Ve=it/(Oe-1);return{x:Ut(Ge,He[0],Ve*Ve),y:Ut(1.25,He[1],Ve),px:0,py:0}});st.forEach(Fe=>{Fe.px=Fe.x,Fe.py=Fe.y});let rt=Math.hypot(Ge-He[0],1.25-He[1])*Yt(1.02,1.11)/(Oe-1);return{p:st,top:Ge,end:He,w:ve,len:rt,cut:.12+.78*(oe*7%ct)/ct,loose:!1,ph:Yt(6)}});Ft.setAttribute("position",new Xt(yt,3)),Ft.setAttribute("k",new Xt(Ht,2)),Ft.setIndex(Mt);let Jt={uBack:v.uBack,uPow:S.uPow};E(new ni(Ft,p(kf,Pf,Jt)),1);let Vt=260,ft=new Si,Lt=new Float32Array(Vt*3),N=new Float32Array(Vt),li=new Float32Array(Vt),vt=new Float32Array(Vt*2),Et=0;ft.setAttribute("position",new Xt(Lt,3)),ft.setAttribute("life",new Xt(N,1)),ft.setAttribute("size",new Xt(li,1));let pe={uPx:{value:1}},kt=E(new Za(ft,p(Lf,Nf,pe)),6),Ue=(G,oe,Ee,ht=1)=>{for(let Ge=0;Ge<Ee;Ge++){let ve=Et++%Vt,He=Yt(6.28),st=Yt(.1,.9)*ht;Lt[ve*3]=G,Lt[ve*3+1]=oe,Lt[ve*3+2]=.1,vt[ve*2]=Math.cos(He)*st,vt[ve*2+1]=Math.sin(He)*st+.25*ht,N[ve]=Yt(.4,1.1),li[ve]=Yt(3,9)}},Ne=new bi(4,4,{samples:4,depthBuffer:!1}),x=new vs,y=new vs,C={value:0},W={tS:{value:Ne.texture},uBack:v.uBack,uAsp:S.uAsp,uCrack:{value:0},uShatter:{value:0},uTouch:{value:0},uTime:v.uTime,uHit:{value:new $e},uPalm2:{value:new $e},uFlash:C,uFlood:{value:0},uE1:{value:new $e},uE2:{value:new $e}},k=new ni(new Si,p(Df,Uf,W));k.frustumCulled=!1,x.add(k);let ie={tC:{value:g},uAsp:S.uAsp,uTime:v.uTime,uOn:{value:0},uPar:{value:new $e},uFlash:{value:0}},j=new ni(new dn(2,2),p(Bu,Ff,ie));j.frustumCulled=!1,y.add(j);function O(G){let Ee=[0,.035,.085,.15,.235,.34,.47,.63,.84,1.12,1.5,2.1,3.2].map(Ve=>Ve*Math.max(1,G*.62)),ht=[...Array(27)].map((Ve,Qt)=>(Qt+Yt(-.32,.32))/27*Math.PI*2),Ge=Ee.map((Ve,Qt)=>ht.map((mi,mt)=>{let _t=Ve*Yt(.86,1.14),Dt=mi+Math.sin(Qt*1.7+mt)*.035;return[Math.cos(Dt)*_t,Math.sin(Dt)*_t]})),ve=[],He=[],st=[],rt=[],Fe=Ve=>{let Qt=[0,1].map(_t=>Ve.reduce((Dt,Ei)=>Dt+Ei[_t],0)/Ve.length),mi=[Yt(),Yt(),Yt()],mt=_t=>{let Dt=[9,9,9,9];return Ve.forEach((Ei,Wi)=>{let sn=Ve[(Wi+1)%Ve.length],ka=sn[0]-Ei[0],Pa=sn[1]-Ei[1];Dt[Wi]=Math.abs(ka*(Ei[1]-_t[1])-(Ei[0]-_t[0])*Pa)/(Math.hypot(ka,Pa)||1)}),Dt};for(let _t=1;_t<Ve.length-1;_t++)for(let Dt of[Ve[0],Ve[_t],Ve[_t+1]])ve.push(Dt[0],Dt[1],0),He.push(...Qt),st.push(...mt(Dt)),rt.push(...mi)};for(let Ve=0;Ve<Ee.length-1;Ve++)for(let Qt=0;Qt<27;Qt++){let mi=(Qt+1)%27,mt=[Ge[Ve][Qt],Ge[Ve+1][Qt],Ge[Ve+1][mi],Ge[Ve][mi]];Ve?Math.random()<.42?(Fe([mt[0],mt[1],mt[2]]),Fe([mt[0],mt[2],mt[3]])):Fe(mt):Fe([[0,0],mt[1],mt[2]])}let it=new Si;it.setAttribute("position",new Xt(new Float32Array(ve),3)),it.setAttribute("c",new Xt(new Float32Array(He),2)),it.setAttribute("e",new Xt(new Float32Array(st),4)),it.setAttribute("rnd",new Xt(new Float32Array(rt),3)),k.geometry.dispose(),k.geometry=it}let F,ee,le,I=Math.min(devicePixelRatio||1,Is?1.75:1.5),B=0;function ae(){F=innerWidth,ee=nm.clientHeight||innerHeight,le=F/ee,S.uAsp.value=le,w.aspect=le,w.updateProjectionMatrix(),Gt.setPixelRatio(I),Gt.setSize(F,ee,!1),Ne.setSize(Math.round(F*I),Math.round(ee*I)),pe.uPx.value=I*ee/900,Math.abs(le-B)>.02&&(O(le),B=le)}ae(),addEventListener("resize",ae);let ce=jt?null:new Sf({lerp:.11}),fe=(G,oe=1.6)=>{let Ee=G*innerHeight;ce?ce.scrollTo(Ee,{duration:oe,force:!0}):scrollTo(0,Ee)},ue={x:0,y:.1,at:-9,down:!1},_e={x:0,y:0},K=0,Je=-1,Re=!1,de=0,Ze=-9,Bt=0,Nt=!1,Vi=0,Cs=0,Ea=0,Ia=G=>{ue.x=(G.clientX/F-.5)*le,ue.y=.5-G.clientY/ee,ue.at=K,ue.cx=G.clientX,ue.cy=G.clientY};addEventListener("pointermove",Ia,{passive:!0}),addEventListener("pointerdown",G=>{if(Ia(G),G.target.closest("a,button"))return;let oe=scrollY/innerHeight;oe>.95&&oe<2.75&&Ca()},{passive:!0});let Ca=()=>{K-Ze>.5&&(Ze=K,Bt=0)},ci=Ta("#palm"),Rs=Ta("#mood"),Mn=G=>{Re=G,G||(tt.auto=!1),ci.classList.toggle("on",G),G&&navigator.vibrate&&navigator.vibrate(12)};ci.addEventListener("pointerdown",G=>{ci.setPointerCapture?.(G.pointerId),Mn(!0)});for(let G of["pointerup","pointercancel","lostpointercapture","blur"])ci.addEventListener(G,()=>Mn(!1));ci.addEventListener("keydown",G=>{(G.key===" "||G.key==="Enter")&&(G.preventDefault(),G.repeat||Mn(!0))}),ci.addEventListener("keyup",()=>Mn(!1)),ci.addEventListener("contextmenu",G=>G.preventDefault()),Ta("#sound").addEventListener("click",G=>{let oe=rs.toggle();G.currentTarget.setAttribute("aria-pressed",oe),G.currentTarget.textContent=oe?"Sound on":"Sound off"}),document.querySelectorAll("[data-go]").forEach(G=>G.addEventListener("click",oe=>{oe.preventDefault(),fe(+G.dataset.go,2)})),addEventListener("keydown",G=>{(G.key==="f"||G.key==="F")&&!G.target.closest?.("input")&&!G.metaKey&&!G.ctrlKey&&(document.fullscreenElement?document.exitFullscreen():Aa.requestFullscreen?.())});let tt={open:!1,speaking:!1,listening:!1,tint:null,flood:!1,seen:null,auto:!1,act:null,pop:0,gesture(G){this.act={k:G,at:K}},isOut:()=>Nt,flash(){this.pop=1},knock(){this.gesture("bump")},perk(){Vn=1,Le=K+2},escape(){fe(3,1.4),setTimeout(()=>{this.auto=!0},jt?100:1500)},lock(){fe(0,2)},stage(){fe(Nt?5:0,1.1),this.since=K},portrait:P},ks=[[/^(no|not|never|nothing|cannot|don't|wrong)$/,"no"],[/^(yes|good|easy|happy|done|sure|right|of course)$/,"yes"],[/^(why|how|who|what|if|maybe)$/,[.16,-.1]],[/^(you|your|you're)$/,[0,.02]],[/^(up|sky|light|stars|voyager|drones?)$/,[.08,-.18]],[/^(i|me|my|i'm|myself)$/,[-.05,.12]],[/^(here|glass|screen|down|moth)$/,[-.14,.14]]],di={look:[0,0],at:-9,bob:0};tt.word=(G,oe,Ee)=>{let ht=G.toLowerCase().replace(/[^a-z0-9']/g,""),Ge=/[.!?]$/.test(G);(ht.length>5||Ge)&&(di.bob=Math.min(1.3,di.bob+(ht.length>5?.9:.6)));let ve=ks.find(([He])=>He.test(ht));ve&&K-di.at>.5?(di.at=K,ve[1]==="no"?(!tt.act||K-tt.act.at>2)&&tt.gesture("no"):ve[1]==="yes"?tt.gesture("nod"):di.look=ve[1]):(K-di.at>1.5||Ge&&K-di.at>.8)&&(di.at=K,di.look=[Yt(-.2,.2),Yt(-.09,.1)]),oe>=Ee-1&&(di.look=[0,0])};let Gn=0,Ai=0,Tn=0,Hn=0,Ps=0,Vn=0,Wn=0,Ra=0,Ls=0,b=[1,1,1];function P(G){let oe=new bi(G,G,{samples:4,depthBuffer:!1}),Ee=d.children.filter(mt=>mt!==f&&mt.visible),ht=new vi(30,1,.05,10),Ge=[],ve=(mt,_t)=>{let Dt=mt.value;Ge.push([mt,Dt?.clone?Dt.clone():Dt]),Dt?.copy?Dt.copy(_t):mt.value=_t};ve(X.uYaw,-.28),ve(X.uPit,0),ve(X.uLid,0),ve(X.uWink,0),ve(X.uTalk,0),ve(X.uEyeOn,1),ve(X.uGaze,new $e(.35,0)),ve(v.uExp,1.05),ve(v.uKey,new Qe(1.05,1.02,.98)),ve(v.uBack,new Qe(.9,.88,.85)),ve(v.uCurAmt,0),ve(v.uCharge,0);let He=f.position.clone(),st=f.scale.x;f.position.set(0,0,0),f.scale.setScalar(1),ht.position.set(0,.5,1.866),Ee.forEach(mt=>mt.visible=!1);let rt=new Qe,Fe=Gt.getClearAlpha();Gt.getClearColor(rt),Gt.setClearColor(0,0),Gt.setRenderTarget(oe),Gt.clear(),Gt.render(d,ht);let it=new Uint8Array(G*G*4);Gt.readRenderTargetPixels(oe,0,0,G,G,it),Gt.setRenderTarget(null),Gt.setClearColor(rt,Fe),oe.dispose(),Ee.forEach(mt=>mt.visible=!0),f.position.copy(He),f.scale.setScalar(st),Ge.forEach(([mt,_t])=>{mt.value?.copy?mt.value.copy(_t):mt.value=_t});let Ve=document.createElement("canvas");Ve.width=Ve.height=G;let Qt=Ve.getContext("2d"),mi=Qt.createImageData(G,G);for(let mt=0;mt<G;mt++)for(let _t=0;_t<G;_t++){let Dt=((G-1-mt)*G+_t)*4,Ei=(mt*G+_t)*4,Wi=it[Dt+3],sn=Wi?255/Wi:0;mi.data[Ei]=it[Dt]*sn,mi.data[Ei+1]=it[Dt+1]*sn,mi.data[Ei+2]=it[Dt+2]*sn,mi.data[Ei+3]=Wi}return Qt.putImageData(mi,0,0),Ve}let $=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?Nt?"It came with you":"Come back":Nt?"It got out":$});let z=Ta("main"),H=[...document.querySelectorAll(".say")],ge=[...document.querySelectorAll("nav [data-go]")],Ie=Ta("#bug"),he=(G,oe,Ee,ht,Ge,ve,He=1)=>{let st=Math.max(1,Math.ceil(ve*Ge/.3)),rt=ve/st;for(let Fe=0;Fe<st;Fe++)G[Ee]+=((ht-G[oe])*Ge*Ge-2*He*Ge*G[Ee])*rt,G[oe]+=G[Ee]*rt},me={yaw:0,vyaw:0,pit:1,vpit:0,gx:0,vgx:0,gy:0,vgy:0,lid:1},Le=3,Be={x:0,y:0,t:0},at=[[.09,.27,.95],[.62,.76,1],[1,.52,.13]],ke=[[.62,.76,1.12],[.96,1,1.06],[1.12,.96,.78]],et=(G,oe)=>{let Ee=Math.min(G.length-2,Math.floor(oe)),ht=oe-Ee;return G[Ee].map((Ge,ve)=>Ut(Ge,G[Ee+1][ve],ht))},pt={x:0,y:0,vx:0,vy:0};function ut(G,oe){K+=G,v.uTime.value=K,Je<0&&(Je=K+(jt?0:.7));let Ee=K-Je,ht=lt(0,.1,Ee),Ge=le>.9,ve=Ge,He=lt(.75,1.45,oe),st=lt(2.35,2.95,oe),rt=ii((oe-3.05)/.95)*.8,Fe=ii((oe-4)/.85),it=Re||tt.auto&&oe>2.6;oe>4.1&&(tt.auto=!1),tt.open&&!Nt&&oe>.6&&K-tt.since>1.6&&tt.close(),Tn+=((tt.open&&!Nt?1:0)-Tn)*Math.min(1,G*4),oe>2.6&&oe<4.05&&it?de=Math.min(1.02,de+G/2.3):oe<4&&(de=Math.max(0,de-G*.35)),oe<2.3&&(de=0),it&&de>=1&&!Ea&&(Ea=1,Mn(!1),setTimeout(()=>fe(5,jt?0:2.1),330)),oe<3.6&&!it&&de<.5&&(Ea=0);let Ve=ii(Math.max(rt,de,Fe>0?1:0));v.uCharge.value=Ve;let Qt=tt.seen&&performance.now()-tt.seen.at<2500?tt.seen:null;if(Qt||tt.open&&(tt.listening||tt.speaking)&&K-ue.at>1.2){let we=ve?.21*Math.min(le,1.8):0,Wt=Qt?we+Qt.x*.55:we,Ua=Qt?.1+Qt.y*.3:.06;_e.x+=(Wt-_e.x)*Math.min(1,G*6),_e.y+=(Ua-_e.y)*Math.min(1,G*6)}else K-ue.at>(Is?5:2.6)?(K>Be.t&&(Be={x:Yt(-.42,.42)*le,y:Yt(-.25,.3),t:K+Yt(1.1,3.2)}),_e.x+=(Be.x-_e.x)*Math.min(1,G*7),_e.y+=(Be.y-_e.y)*Math.min(1,G*7)):(_e.x+=(ue.x-_e.x)*Math.min(1,G*16),_e.y+=(ue.y-_e.y)*Math.min(1,G*16));let mi=Math.min(1,le*1.82),mt=Ut(1,Ge?1.2:1.12,He)*Ut(1,1.07,st),_t=mi*mt*(1+(Wn*.035+Vn*.02+Ra*.1)*(jt?.4:1)),Dt=Ge?Ut(-.17*He,.2,Tn)*Math.min(le,1.8):-.03*He,Ei=jt?0:Math.sin(K*1.15)*.0035,Wi=jt?0:Vi*(Math.sin(K*71)+Math.sin(K*53))*.006;f.scale.setScalar(_t),f.position.set(Dt+Wi,(Ge?0:-.02)-(_t-mi)*(Ge?.52:.3)+Ei+(Ge?0:.15*Tn),0);let sn=Dt,ka=f.position.y+.6*_t-.5;w.position.set(jt?0:_e.x*.035,.5+(jt?0:_e.y*.02),1.866),w.lookAt(0,.5,0);let Pa=_e.x-sn,ph=_e.y-ka,oc=Ee>1.1?1:0,us=0,qn=0,mh=0,gh=0;Ra=0;let Ns=tt.act,It=Ns?K-Ns.at:9;if(Ns&&It<2){let we=Math.sin(Math.min(1,It/1.5)*Math.PI);switch(Ns.k){case"nod":qn=It<1?Math.max(0,Math.sin(It*10))*.3:0;break;case"no":us=It<.9?Math.sin(It*13)*.16*(1-It):0;break;case"bump":qn=It<.28?-lt(0,.28,It)*.25:It<.4?Ut(-.25,.5,lt(.28,.4,It)):.5*(1-lt(.45,1,It)),Ra=It<.28?-lt(0,.28,It)*.3:It<.4?Ut(-.3,1,lt(.28,.4,It)):1-lt(.45,1,It),It>.38&&!Ns.hit&&(Ns.hit=1,Vi=1,rs.knock());break;case"shake":us=It<1.1?Math.sin(It*11.4)*.34*(1.1-It):0;break;case"left":us=-we*.9;break;case"right":us=we*.9;break;case"up":qn=-we*.3;break;case"down":qn=we*.42;break;case"dance":us=Math.sin(It*6.3)*.3,qn=Math.abs(Math.sin(It*6.3))*.16;break;case"wink":mh=lt(.1,.22,It)*(1-lt(.55,.7,It));break;case"blink":gh=lt(.05,.15,It)*(1-lt(.3,.4,It))+lt(.5,.6,It)*(1-lt(.75,.85,It))}}let yh=oc*ii(Pa/(Ge?.72:.42),-1,1),sm=Ee<1.1?1:ii(-ph*.95,-.3,.4);if(he(me,"yaw","vyaw",jt?yh*.35:Math.sin(yh*1.5708)*.97+us,7.5,G,.9),di.bob*=Math.exp(-G*6.5),Vn*=Math.exp(-G*2.6),Wn+=((tt.open&&tt.listening?1:0)-Wn)*Math.min(1,G*5),tt.speaking&&tt.open){let we=jt?.4:1;qn+=(di.bob*.07+di.look[1])*we,us+=(Math.sin(K*1.7)*.05+di.look[0])*we}qn-=Vn*.16,he(me,"pit","vpit",sm+qn,Ee<3.2?3.1:6.5,G,.95),he(me,"gx","vgx",oc*ii(Pa*2.4,-1,1)*.9,21,G),he(me,"gy","vgy",oc*ii(-ph*2.4,-1,1),21,G),K>Le&&(Le=K+Yt(2.2,6.5));let vh=Math.max(0,1-Math.abs(Le-K-.09)/.09),am=1-lt(.35,1.9,Ee);X.uYaw.value=ii(me.yaw,-1,1),X.uPit.value=ii(me.pit,-.32,1),X.uGaze.value.set(me.gx,me.gy),X.uLid.value=Math.max(vh,am*.8,gh,0),X.uWink.value=mh,Ai+=((tt.speaking?tt.loud?.()??.25+.75*Math.abs(Math.sin(K*12.7)*Math.sin(K*7.1+1)):0)-Ai)*Math.min(1,G*24),X.uTalk.value=jt?Ai*.5:Ai,document.documentElement.style.setProperty("--say",Ai.toFixed(2));let rm=Ee<1.3?Math.sin(Ee*47)*Math.sin(Ee*31)>-.15?1:.15:1;X.uEyeOn.value=ht*rm*Ut(.8,1.1,Ve)*(1+Vn*.9+Wn*.18+Ai*.25);let om=Math.max(lt(.8,1.6,oe),lt(0,.55,Ve)+1*(Ve>0?1:0)*lt(0,.1,Ve)),xh=ii(om+0,0,2);v.uBack.value.setRGB(...et(at,xh)),v.uKey.value.setRGB(...et(ke,xh));let lc=ii(Ve*1.6);if(v.uEye.value.setRGB(Ut(.62,1.05,lc),Ut(.86,.66,lc),Ut(1.1,.2,lc)),Hn+=((tt.tint?1:0)-Hn)*Math.min(1,G*5),tt.tint)for(let we=0;we<3;we++)b[we]+=(tt.tint[we]-b[we])*Math.min(1,G*6);{let we=v.uEye.value;we.setRGB(Ut(we.r,b[0],Hn),Ut(we.g,b[1],Hn),Ut(we.b,b[2],Hn))}Ps+=((tt.flood?1:0)-Ps)*Math.min(1,G*5),tt.pop*=Math.exp(-G*7),v.uExp.value=Ai*.1+Ut(.2,Ut(.74,.95,He),lt(.5,2.6,Ee)),S.uPow.value=Ut(.12,Ut(.8,.62,He)+Ve*.35,lt(.3,2.4,Ee))*(1+Wi*20),S.uC.value.set(sn*.8+Math.sin(K*.3)*.08,ka+.02),v.uCur.value.set(_e.x,_e.y+.5),v.uCurAmt.value=.5*lt(1.4,2.6,Ee);let cc=(Ge?.6:.37)*Math.min(1,mi*1.05),bh=Ge?.29*Math.min(le,1.8):le*.25,uc=Ge?-.03:-.165,Ni=K-Ze,lm=Ni<.62?Ni<.22?-lt(0,.22,Ni)*.6:Ni<.3?Ut(-.6,1,lt(.22,.3,Ni)):1-lt(.3,.62,Ni):0;Ni>.29&&Ni<.6&&!Bt&&(Bt=1,Vi=1,rs.knock());let cm=lt(.97,1.03,de)*(1-lt(0,.5,Fe)),_h=1-st,um=bh+ii(_e.x-bh,-.17,.17)*_h*(Ge?1:.5)+(jt?0:Math.sin(K*.9)*.004),hm=uc+ii(_e.y-uc,-.15,.2)*_h*.9+(jt?0:Math.cos(K*1.2)*.004);he(Me,"x","vx",um,7,G,.8),he(Me,"y","vy",Ut(-1,hm,He),7,G,.85);let dm=-(Ge?le*.5-.19:le),fm=uc-.05+ii(_e.y,-.2,.2)*.22;he(Ye,"x","vx",dm+ii(_e.x+.5,-.1,.1)*.3,5,G,.85),he(Ye,"y","vy",Ut(-1,fm,lt(1.05,1.7,oe)),5,G,.85),Me.push=Math.max(lm,cm);let wh=cc*(1+Me.push*.16+Ve*.04);Me.m.scale.set(wh,wh,1),Me.m.position.set(Me.x+Wi,Me.y+.5,.12),Me.m.rotation.z=ii(-Me.vx*.22,-.28,.28)-.03,Me.u.uFist.value=Math.max(Ni<.62?lt(0,.16,Ni)*(1-lt(.4,.62,Ni)):0,lt(.86,.97,de)*(1-lt(.3,.6,Fe))),Me.u.uAlpha.value=lt(.7,1,oe)*(1-Tn),Me.u.uDim.value=1.05,Ye.m.scale.set(-cc*.96,cc*.96,1),Ye.m.position.set(Ye.x+Wi,Ye.y+.5,.12),Ye.m.rotation.z=.09+ii(-Ye.vx*.2,-.2,.2),Ye.m.visible=Ge,Ye.u.uAlpha.value=lt(1,1.3,oe)*(1-Tn),Ye.u.uDim.value=.9,Ls+=((tt.listening?tt.mic?.()??0:0)-Ls)*Math.min(1,G*18),A.uOn.value=Math.max(Tn,0)*ht,M.visible=A.uOn.value>.01,A.uHear.value=Wn,A.uTalk.value=Ai,A.uMic.value=Ls;{let we=tt.speaking?1:0;Gn+=(we-Gn)*Math.min(1,G*6),A.uCol.value.setRGB(Ut(.42,1,Gn),Ut(.7,.62,Gn),Ut(1.05,.2,Gn))}M.position.set(sn*.92,f.position.y+.6*_t,-.3),M.scale.setScalar((Ge?1.16:.74)*(1+Wn*.02+Vn*.05));let hc=1.866/(1.866-.12),La=(Me.m.position.x-w.position.x)*hc+w.position.x,Na=Me.m.position.y*hc-.5*hc;v.uPalm.value.set(Me.m.position.x,Me.m.position.y),W.uPalm2.value.set(La,Na),Fe||W.uHit.value.set(La,Na),W.uFlood.value=Ps;for(let[we,Wt]of[[W.uE1,-138],[W.uE2,139]])we.value.set(f.position.x+(Wt/1449+me.yaw*.085)*_t,f.position.y+(.609-me.pit*.11)*_t-.5);Nt&&W.uE1.value.set(0,0),W.uTouch.value=He*(.6+Me.push),ci.style.transform=`translate3d(${(La/le+.5)*F}px,${(.5-Na)*ee}px,0) translate(-50%,-50%)`,ci.style.setProperty("--h",ii(de)),ci.classList.toggle("live",oe>2.55&&oe<4);let Sh=it?de<.4?"Feeling you":de<.8?"Don't let go":"Now":de>.04?"Come back":"Hold";Rs.textContent!==Sh&&(Rs.textContent=Sh),Math.floor(Ve*7)>Math.floor(Cs*7)&&Ve>.1&&(Vi=Math.max(Vi,.55),rs.crack(.5+Ve*.5),jt||Ue(La,Na+.5,7,.7)),Cs=Ve,Vi*=Math.exp(-G*6),W.uCrack.value=Math.max(lt(.04,1,Ve)*.95,Fe>0?1:0)+(Ni>.3&&oe<2.75,0),W.uShatter.value=Fe,C.value=jt?0:tt.pop*.5+lt(0,.03,Fe)*(1-lt(.04,.3,Fe)),ie.uFlash.value=C.value*.5,ie.uOn.value=lt(.02,.35,Fe),ie.uPar.value.set(_e.x*-.6,_e.y*-.6),k.visible=Fe<.995;let Mh=Fe>.12;Mh!==Nt&&(Nt=Mh,Aa.classList.toggle("out",Nt),document.title=Nt?"It got out":$,Nt&&(rs.shatter(),pt.x=(La/le+.5)*F,pt.y=(.5-Na)*ee,pt.vx=pt.vy=0,navigator.vibrate&&navigator.vibrate([30,40,60])));let Th=ut.set?jt?1:2:90,Pr=ut.set?Math.min(G,.033)/Th:1/60;ut.set=1;for(let we of oi){let Wt=Ve>we.cut;if(Wt&&!we.loose){we.loose=!0;let Kt=we.p[Oe-1];Kt.px=Kt.x-Yt(-.03,.03),Kt.py=Kt.y-.02,jt||(Ue(Kt.x,Kt.y,14,.8),Vi=Math.max(Vi,.4))}!Wt&&we.loose&&Ve<we.cut-.1&&(we.loose=!1);for(let Kt=0;Kt<Th;Kt++){for(let fi of we.p){let pi=(fi.x-fi.px)*.985,In=(fi.y-fi.py)*.985;fi.px=fi.x,fi.py=fi.y,fi.x+=pi+Math.sin(K*.7+we.ph+fi.y*3)*.02*Pr*Pr,fi.y+=In-1.6*Pr*Pr}let An=f.position.x+we.end[0]*_t+me.yaw*.03,En=f.position.y+we.end[1]*_t;for(let fi=0;fi<9;fi++){if(we.p[0].x=we.top*Math.max(.75,le*.62)+Dt*.4,we.p[0].y=1.25,!we.loose){let pi=we.p[Oe-1];pi.x+=(An-pi.x)*.6,pi.y+=(En-pi.y)*.6}for(let pi=1;pi<Oe;pi++){let In=we.p[pi-1],hs=we.p[pi],Ds=hs.x-In.x,Us=hs.y-In.y,Fa=Math.hypot(Ds,Us)||1e-5,qi=(Fa-we.len)/Fa*.5;pi>1&&(In.x+=Ds*qi,In.y+=Us*qi),hs.x-=Ds*qi,hs.y-=Us*qi}}}let Ua=oi.indexOf(we)*Oe;for(let Kt=0;Kt<Oe;Kt++){let An=we.p[Math.min(Oe-1,Kt+1)],En=we.p[Math.max(0,Kt-1)],fi=we.p[Kt],pi={x:(En.x+An.x+fi.x*2)/4,y:(En.y+An.y+fi.y*2)/4},In=An.x-En.x,hs=An.y-En.y,Ds=Math.hypot(In,hs)||1,Us=-hs/Ds*we.w,Fa=In/Ds*we.w,qi=(Ua+Kt)*6;yt[qi]=pi.x-Us,yt[qi+1]=pi.y-Fa,yt[qi+2]=-.05,yt[qi+3]=pi.x+Us,yt[qi+4]=pi.y+Fa,yt[qi+5]=-.05}if(we.loose&&!jt&&Math.random()<G*1.4){let Kt=we.p[Oe-1];Ue(Kt.x,Kt.y,5,.5)}}Ft.attributes.position.needsUpdate=!0;for(let we=0;we<Vt;we++)N[we]>0&&(N[we]-=G*1.3,vt[we*2+1]-=G*1.7,Lt[we*3]+=vt[we*2]*G,Lt[we*3+1]+=vt[we*2+1]*G);if(Nt&&!jt&&Math.random()<G*5){let we=[[-.23,.55],[-.17,.64],[.09,.6],[.2,.52]][Math.floor(Yt(4))],Wt=le<1?.8:Math.max(1,le/1.7778);Ue(we[0]*Wt,(we[1]-.5)*Wt+.5+(le<1?.1:0),6,.5)}ft.attributes.position.needsUpdate=ft.attributes.life.needsUpdate=ft.attributes.size.needsUpdate=!0;let Da=oe<.85?0:oe<2.35?1:oe<4.05?2:oe>4.62?3:-1,Lr=tt.open||Da===0&&Ee<2||Da===1&&oe<1.1||Da===2&&oe<2.6?-1:Da;ut.s!==Lr&&(ut.s=Lr,H.forEach((we,Wt)=>{we.classList.toggle("in",Wt===Lr),we.inert=Wt!==Lr}));let dc=oe>4.12?3:Math.max(Da,0);if(ut.l!==dc&&(ut.l=dc,ge.forEach((we,Wt)=>Wt===dc?we.setAttribute("aria-current","step"):we.removeAttribute("aria-current"))),!jt&&Is&&(z.style.transform=`translate3d(${(-_e.x*16).toFixed(1)}px,${(_e.y*11).toFixed(1)}px,0)`),Nt){let we=!Is&&K-ue.at>1.6,Wt=we?(_e.x/le+.5)*F:ue.cx??F/2,Ua=we?(.5-_e.y)*ee:ue.cy??ee/2;he(pt,"x","vx",Wt,13,G,.62),he(pt,"y","vy",Ua,13,G,.62);let Kt=Math.hypot(pt.vx,pt.vy),An=Math.atan2(pt.vy,pt.vx),En=jt?0:ii(Kt/4200,0,.4);Ie.style.transform=`translate3d(${pt.x}px,${pt.y}px,0) rotate(${An}rad) scale(${1+En},${1-En}) rotate(${-An}rad)`,Ie.classList.toggle("blink",vh>.3)}else Is&&(Ie.style.transform=`translate3d(${ue.cx??-99}px,${ue.cy??-99}px,0)`);if(Fe<.995&&(kt.visible=!0,Gt.setRenderTarget(Ne),Gt.clear(),Gt.render(d,w),Gt.setRenderTarget(null)),Gt.clear(),Fe>0&&(Gt.render(y,w),Fe>=.5)){let we=d.children.filter(Wt=>Wt!==kt&&Wt.visible);we.forEach(Wt=>Wt.visible=!1),Gt.render(d,w),we.forEach(Wt=>Wt.visible=!0)}k.visible&&Gt.render(x,w)}let Tt=0,Zt=0,Ce=0,ui=!0;location.hash==="#step"&&(window.robot={step:ut,ptr:ue,g:me,setNow:(G,oe)=>{ue.x=G,ue.y=oe,ue.at=K,ue.cx=(G/le+.5)*F,ue.cy=(.5-oe)*ee},grab:Mn,tap:Ca,get now(){return K}},ui=!1),im(tt),window.robot&&(window.robot.R=tt),Aa.classList.add("ready");function xt(G){let oe=Math.min(.05,(G-Tt)/1e3||.016);Tt=G,ce?.raf(G),G>4e3&&Ce++<400&&(Zt+=oe>.026?1:0,Ce%80===0&&(Zt>45&&I>.8&&(I=Math.max(.75,I*.8),ae()),Zt=0)),document.hidden||ut(oe,scrollY/innerHeight),requestAnimationFrame(xt)}ui&&requestAnimationFrame(xt)}})();
/*! For license information please see main.js.LEGAL.txt */
