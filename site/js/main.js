(()=>{var Wp=Object.defineProperty;var qp=(n,e,t)=>e in n?Wp(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var Ae=(n,e,t)=>qp(n,typeof e!="symbol"?e+"":e,t);var Nh=0,kc=1,Uh=2;var Kr=1,Fh=2,Qs=3,Zi=0,Mn=1,Bn=2,ys=0,er=1,Dc=2,Nc=3,Uc=4,Fo=5;var vs=100,Oh=101,Bh=102,zh=103,Gh=104,Vh=200,Oo=201,Hh=202,Wh=203,Fc=204,jr=205,qh=206,Xh=207,Yh=208,$h=209,Jh=210,Kh=211,jh=212,Zh=213,Qh=214,no=0,io=1,so=2,Ys=3,ro=4,ao=5,oo=6,lo=7,Oc=0,ed=1,td=2,hi=0,Bc=1,zc=2,Gc=3,Vc=4,Hc=5,Wc=6,qc=7;var Xc=300,ki=301,Qi=302,Zr=303,Qr=304,co=1e3,ri=1001,uo=1002,Xt=1003,Bo=1004;var Yc=1005;var wn=1006,nd=1007;var Di=1008;var kn=1009,$c=1010,Jc=1011,tr=1012,zo=1013,jn=1014,zn=1015,Zn=1016,Go=1017,Vo=1018,xs=1020,Kc=35902,jc=35899,Zc=1021,Qc=1022,Qn=1023,oi=1026,di=1027,eu=1028,Ho=1029,es=1030,Wo=1031;var qo=1033,ea=33776,ta=33777,na=33778,ia=33779,Xo=35840,Yo=35841,$o=35842,Jo=35843,Ko=36196,jo=37492,Zo=37496,Qo=37488,el=37489,sa=37490,tl=37491,nl=37808,il=37809,sl=37810,rl=37811,al=37812,ol=37813,ll=37814,cl=37815,ul=37816,hl=37817,dl=37818,fl=37819,pl=37820,ml=37821,gl=36492,yl=36494,vl=36495,xl=36283,_l=36284,ra=36285,bl=36286;var Dr=2300,ho=2301,eo=2302,Ac=2303,Ec=2400,Cc=2401,Ic=2402;var id=3200;var tu=0,sd=1,ei="",Pn="srgb",fs="srgb-linear",Nr="linear",Tt="srgb";var to=7680;var rd=519,ad=512,od=513,ld=514,nu=515,cd=516,ud=517,iu=518,su=519,hd=35044;var ru="300 es",Un=2e3,Ur=2001;function Xp(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}var Yp={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Yp.Float16Array=Float16Array);function $p(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Fr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function dd(){let n=Fr("canvas");return n.style.display="block",n}var ch={},$s=null;function au(...n){let e="THREE."+n.shift();$s?$s("log",e,...n):console.log(e,...n)}function fd(n){let e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){let t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Xe(...n){n=fd(n);let e="THREE."+n.shift();if($s)$s("warn",e,...n);else{let t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function We(...n){n=fd(n);let e="THREE."+n.shift();if($s)$s("error",e,...n);else{let t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function ai(...n){let e=n.join(" ");e in ch||(ch[e]=!0,Xe(...n))}function pd(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}var md={[no]:no,[so]:oo,[ro]:ro,[Ys]:ao,[io]:io,[oo]:so,[lo]:lo,[ao]:Ys},li=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let s=i[e];if(s!==void 0){let r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}},gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ic=Math.PI/180,fo=180/Math.PI;function aa(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[n&255]+gn[n>>8&255]+gn[n>>16&255]+gn[n>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[t&63|128]+gn[t>>8&255]+"-"+gn[t>>16&255]+gn[t>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function ft(n,e,t){return Math.max(e,Math.min(t,n))}function Jp(n,e){return(n%e+e)%e}function sc(n,e,t){return(1-t)*n+t*e}function wl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ou(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Kp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function jp(n,e){if(e.constructor===Float32Array||typeof Float16Array<"u"&&e.constructor===Float16Array)return n;let t=ou(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}var du=class du{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};du.prototype.isVector2=!0;var Ye=du,ci=class{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let l=i[s+0],c=i[s+1],u=i[s+2],g=i[s+3],h=r[a+0],m=r[a+1],y=r[a+2],_=r[a+3];if(g!==_||l!==h||c!==m||u!==y){let p=l*h+c*m+u*y+g*_;p<0&&(h=-h,m=-m,y=-y,_=-_,p=-p);let d=1-o;if(p<.9995){let w=Math.acos(p),M=Math.sin(w);d=Math.sin(d*w)/M,o=Math.sin(o*w)/M,l=l*d+h*o,c=c*d+m*o,u=u*d+y*o,g=g*d+_*o}else{l=l*d+h*o,c=c*d+m*o,u=u*d+y*o,g=g*d+_*o;let w=1/Math.sqrt(l*l+c*c+u*u+g*g);l*=w,c*=w,u*=w,g*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=g}static multiplyQuaternionsFlat(e,t,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],u=i[s+3],g=r[a],h=r[a+1],m=r[a+2],y=r[a+3];return e[t]=o*y+u*g+l*m-c*h,e[t+1]=l*y+u*h+c*g-o*m,e[t+2]=c*y+u*m+o*h-l*g,e[t+3]=u*y-o*g-l*h-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(s/2),g=o(r/2),h=l(i/2),m=l(s/2),y=l(r/2);switch(a){case"XYZ":this._x=h*u*g+c*m*y,this._y=c*m*g-h*u*y,this._z=c*u*y+h*m*g,this._w=c*u*g-h*m*y;break;case"YXZ":this._x=h*u*g+c*m*y,this._y=c*m*g-h*u*y,this._z=c*u*y-h*m*g,this._w=c*u*g+h*m*y;break;case"ZXY":this._x=h*u*g-c*m*y,this._y=c*m*g+h*u*y,this._z=c*u*y+h*m*g,this._w=c*u*g-h*m*y;break;case"ZYX":this._x=h*u*g-c*m*y,this._y=c*m*g+h*u*y,this._z=c*u*y-h*m*g,this._w=c*u*g+h*m*y;break;case"YZX":this._x=h*u*g+c*m*y,this._y=c*m*g+h*u*y,this._z=c*u*y-h*m*g,this._w=c*u*g-h*m*y;break;case"XZY":this._x=h*u*g-c*m*y,this._y=c*m*g-h*u*y,this._z=c*u*y+h*m*g,this._w=c*u*g+h*m*y;break;default:Xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],g=t[10],h=i+o+g;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(u-l)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>g){let m=2*Math.sqrt(1+i-o-g);this._w=(u-l)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>g){let m=2*Math.sqrt(1+o-i-g);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+g-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+s*c-r*l,this._y=s*u+a*l+r*o-i*c,this._z=r*u+a*c+i*l-s*o,this._w=a*u-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-t;if(o<.9995){let c=Math.acos(o),u=Math.sin(c);l=Math.sin(l*c)/u,t=Math.sin(t*c)/u,this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+s*t,this._z=this._z*l+r*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},fu=class fu{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(uh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(uh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){let t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),u=2*(o*t-r*s),g=2*(r*i-a*t);return this.x=t+l*c+a*g-o*u,this.y=i+l*u+o*c-r*g,this.z=s+l*g+r*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,l=t.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return rc.copy(this).projectOnVector(e),this.sub(rc)}reflect(e){return this.sub(rc.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(ft(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};fu.prototype.isVector3=!0;var $=fu,rc=new $,uh=new ci,pu=class pu{constructor(e,t,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c)}set(e,t,i,s,r,a,o,l,c){let u=this.elements;return u[0]=e,u[1]=s,u[2]=o,u[3]=t,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],g=i[7],h=i[2],m=i[5],y=i[8],_=s[0],p=s[3],d=s[6],w=s[1],M=s[4],A=s[7],E=s[2],S=s[5],f=s[8];return r[0]=a*_+o*w+l*E,r[3]=a*p+o*M+l*S,r[6]=a*d+o*A+l*f,r[1]=c*_+u*w+g*E,r[4]=c*p+u*M+g*S,r[7]=c*d+u*A+g*f,r[2]=h*_+m*w+y*E,r[5]=h*p+m*M+y*S,r[8]=h*d+m*A+y*f,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*r*u+i*o*l+s*r*c-s*a*l}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=u*a-o*c,h=o*l-u*r,m=c*r-a*l,y=t*g+i*h+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/y;return e[0]=g*_,e[1]=(s*c-u*i)*_,e[2]=(o*i-s*a)*_,e[3]=h*_,e[4]=(u*t-s*l)*_,e[5]=(s*r-o*t)*_,e[6]=m*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*r)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return ai("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ac.makeScale(e,t)),this}rotate(e){return ai("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ac.makeRotation(-e)),this}translate(e,t){return ai("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ac.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};pu.prototype.isMatrix3=!0;var $e=pu,ac=new $e,hh=new $e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dh=new $e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Zp(){let n={enabled:!0,workingColorSpace:fs,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Tt&&(s.r=Pi(s.r),s.g=Pi(s.g),s.b=Pi(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Tt&&(s.r=Xs(s.r),s.g=Xs(s.g),s.b=Xs(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ei?Nr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[fs]:{primaries:e,whitePoint:i,transfer:Nr,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Pn},outputColorSpaceConfig:{drawingBufferColorSpace:Pn}},[Pn]:{primaries:e,whitePoint:i,transfer:Tt,toXYZ:hh,fromXYZ:dh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Pn}}}),n}var lt=Zp();function Pi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Xs(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,po=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{ks===void 0&&(ks=Fr("canvas")),ks.width=e.width,ks.height=e.height;let s=ks.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=ks}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Fr("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pi(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Pi(t[i]/255)*255):t[i]=Pi(t[i]);return{data:t,width:e.width,height:e.height}}else return Xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Qp=0,Js=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Qp++}),this.uuid=aa(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oc(s[a].image)):r.push(oc(s[a]))}else r=oc(s);i.url=r}return t||(e.images[this.uuid]=i),i}};function oc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?po.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Xe("Texture: Unable to serialize Texture."),{})}var em=0,lc=new $,xn=class n extends li{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=ri,s=ri,r=wn,a=Di,o=Qn,l=kn,c=n.DEFAULT_ANISOTROPY,u=ei){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=aa(),this.name="",this.source=new Js(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ye(0,0),this.repeat=new Ye(1,1),this.center=new Ye(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(lc).x}get height(){return this.source.getSize(lc).y}get depth(){return this.source.getSize(lc).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){Xe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case co:e.x=e.x-Math.floor(e.x);break;case ri:e.x=e.x<0?0:1;break;case uo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case co:e.y=e.y-Math.floor(e.y);break;case ri:e.y=e.y<0?0:1;break;case uo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xn.DEFAULT_IMAGE=null;xn.DEFAULT_MAPPING=Xc;xn.DEFAULT_ANISOTROPY=1;var mu=class mu{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=ft(e.w,-1,1);this.w=2*Math.acos(t);let i=Math.sqrt(1-t*t);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r,l=e.elements,c=l[0],u=l[4],g=l[8],h=l[1],m=l[5],y=l[9],_=l[2],p=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(g-_)<.01&&Math.abs(y-p)<.01){if(Math.abs(u+h)<.1&&Math.abs(g+_)<.1&&Math.abs(y+p)<.1&&Math.abs(c+m+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let M=(c+1)/2,A=(m+1)/2,E=(d+1)/2,S=(u+h)/4,f=(g+_)/4,T=(y+p)/4;return M>A&&M>E?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=S/i,r=f/i):A>E?A<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(A),i=S/s,r=T/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=f/r,s=T/r),this.set(i,s,r,t),this}let w=Math.sqrt((p-y)*(p-y)+(g-_)*(g-_)+(h-u)*(h-u));return Math.abs(w)<.001&&(w=1),this.x=(p-y)/w,this.y=(g-_)/w,this.z=(h-u)/w,this.w=Math.acos((c+m+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ft(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};mu.prototype.isVector4=!0;var Nt=mu,mo=class extends li{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Nt(0,0,e,t),this.scissorTest=!1,this.viewport=new Nt(0,0,e,t),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new xn({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:wn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=e,l.height=t,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=e,s.image.height=t,s.image.depth=i),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let s=Object.assign({},e.textures[t].image);this.textures[t].source=new Js(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends mo{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Or=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var go=class extends xn{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}};var Uo=class Uo{constructor(e,t,i,s,r,a,o,l,c,u,g,h,m,y,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,l,c,u,g,h,m,y,_,p)}set(e,t,i,s,r,a,o,l,c,u,g,h,m,y,_,p){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=u,d[10]=g,d[14]=h,d[3]=m,d[7]=y,d[11]=_,d[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Uo().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,i=e.elements,s=1/Ds.setFromMatrixColumn(e,0).length(),r=1/Ds.setFromMatrixColumn(e,1).length(),a=1/Ds.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),g=Math.sin(r);if(e.order==="XYZ"){let h=a*u,m=a*g,y=o*u,_=o*g;t[0]=l*u,t[4]=-l*g,t[8]=c,t[1]=m+y*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=y+m*c,t[10]=a*l}else if(e.order==="YXZ"){let h=l*u,m=l*g,y=c*u,_=c*g;t[0]=h+_*o,t[4]=y*o-m,t[8]=a*c,t[1]=a*g,t[5]=a*u,t[9]=-o,t[2]=m*o-y,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){let h=l*u,m=l*g,y=c*u,_=c*g;t[0]=h-_*o,t[4]=-a*g,t[8]=y+m*o,t[1]=m+y*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){let h=a*u,m=a*g,y=o*u,_=o*g;t[0]=l*u,t[4]=y*c-m,t[8]=h*c+_,t[1]=l*g,t[5]=_*c+h,t[9]=m*c-y,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){let h=a*l,m=a*c,y=o*l,_=o*c;t[0]=l*u,t[4]=_-h*g,t[8]=y*g+m,t[1]=g,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=m*g+y,t[10]=h-_*g}else if(e.order==="XZY"){let h=a*l,m=a*c,y=o*l,_=o*c;t[0]=l*u,t[4]=-g,t[8]=c*u,t[1]=h*g+_,t[5]=a*u,t[9]=m*g-y,t[2]=y*g-m,t[6]=o*u,t[10]=_*g+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(tm,e,nm)}lookAt(e,t,i){let s=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Vi.crossVectors(i,In),Vi.lengthSq()===0&&(Math.abs(i.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Vi.crossVectors(i,In)),Vi.normalize(),Ea.crossVectors(In,Vi),s[0]=Vi.x,s[4]=Ea.x,s[8]=In.x,s[1]=Vi.y,s[5]=Ea.y,s[9]=In.y,s[2]=Vi.z,s[6]=Ea.z,s[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],g=i[5],h=i[9],m=i[13],y=i[2],_=i[6],p=i[10],d=i[14],w=i[3],M=i[7],A=i[11],E=i[15],S=s[0],f=s[4],T=s[8],N=s[12],I=s[1],U=s[5],Y=s[9],k=s[13],G=s[2],Z=s[6],ne=s[10],W=s[14],ie=s[3],q=s[7],F=s[11],fe=s[15];return r[0]=a*S+o*I+l*G+c*ie,r[4]=a*f+o*U+l*Z+c*q,r[8]=a*T+o*Y+l*ne+c*F,r[12]=a*N+o*k+l*W+c*fe,r[1]=u*S+g*I+h*G+m*ie,r[5]=u*f+g*U+h*Z+m*q,r[9]=u*T+g*Y+h*ne+m*F,r[13]=u*N+g*k+h*W+m*fe,r[2]=y*S+_*I+p*G+d*ie,r[6]=y*f+_*U+p*Z+d*q,r[10]=y*T+_*Y+p*ne+d*F,r[14]=y*N+_*k+p*W+d*fe,r[3]=w*S+M*I+A*G+E*ie,r[7]=w*f+M*U+A*Z+E*q,r[11]=w*T+M*Y+A*ne+E*F,r[15]=w*N+M*k+A*W+E*fe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],g=e[6],h=e[10],m=e[14],y=e[3],_=e[7],p=e[11],d=e[15],w=l*m-c*h,M=o*m-c*g,A=o*h-l*g,E=a*m-c*u,S=a*h-l*u,f=a*g-o*u;return t*(_*w-p*M+d*A)-i*(y*w-p*E+d*S)+s*(y*M-_*E+d*f)-r*(y*A-_*S+p*f)}determinantAffine(){let e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],u=e[10];return t*(a*u-o*c)-i*(r*u-o*l)+s*(r*c-a*l)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],g=e[9],h=e[10],m=e[11],y=e[12],_=e[13],p=e[14],d=e[15],w=t*o-i*a,M=t*l-s*a,A=t*c-r*a,E=i*l-s*o,S=i*c-r*o,f=s*c-r*l,T=u*_-g*y,N=u*p-h*y,I=u*d-m*y,U=g*p-h*_,Y=g*d-m*_,k=h*d-m*p,G=w*k-M*Y+A*U+E*I-S*N+f*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let Z=1/G;return e[0]=(o*k-l*Y+c*U)*Z,e[1]=(s*Y-i*k-r*U)*Z,e[2]=(_*f-p*S+d*E)*Z,e[3]=(h*S-g*f-m*E)*Z,e[4]=(l*I-a*k-c*N)*Z,e[5]=(t*k-s*I+r*N)*Z,e[6]=(p*A-y*f-d*M)*Z,e[7]=(u*f-h*A+m*M)*Z,e[8]=(a*Y-o*I+c*T)*Z,e[9]=(i*I-t*Y-r*T)*Z,e[10]=(y*S-_*A+d*w)*Z,e[11]=(g*A-u*S-m*w)*Z,e[12]=(o*N-a*U-l*T)*Z,e[13]=(t*U-i*N+s*T)*Z,e[14]=(_*M-y*E-p*w)*Z,e[15]=(u*E-g*M+h*w)*Z,this}scale(e){let t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,u*o+i,u*l-s*a,0,c*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){let s=this.elements,r=t._x,a=t._y,o=t._z,l=t._w,c=r+r,u=a+a,g=o+o,h=r*c,m=r*u,y=r*g,_=a*u,p=a*g,d=o*g,w=l*c,M=l*u,A=l*g,E=i.x,S=i.y,f=i.z;return s[0]=(1-(_+d))*E,s[1]=(m+A)*E,s[2]=(y-M)*E,s[3]=0,s[4]=(m-A)*S,s[5]=(1-(h+d))*S,s[6]=(p+w)*S,s[7]=0,s[8]=(y+M)*f,s[9]=(p-w)*f,s[10]=(1-(h+_))*f,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){let s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Ds.set(s[0],s[1],s[2]).length(),o=Ds.set(s[4],s[5],s[6]).length(),l=Ds.set(s[8],s[9],s[10]).length();r<0&&(a=-a),qn.copy(this);let c=1/a,u=1/o,g=1/l;return qn.elements[0]*=c,qn.elements[1]*=c,qn.elements[2]*=c,qn.elements[4]*=u,qn.elements[5]*=u,qn.elements[6]*=u,qn.elements[8]*=g,qn.elements[9]*=g,qn.elements[10]*=g,t.setFromRotationMatrix(qn),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,u=2*r/(t-e),g=2*r/(i-s),h=(t+e)/(t-e),m=(i+s)/(i-s),y,_;if(l)y=r/(a-r),_=a*r/(a-r);else if(o===Un)y=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Ur)y=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=g,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Un,l=!1){let c=this.elements,u=2/(t-e),g=2/(i-s),h=-(t+e)/(t-e),m=-(i+s)/(i-s),y,_;if(l)y=1/(a-r),_=a/(a-r);else if(o===Un)y=-2/(a-r),_=-(a+r)/(a-r);else if(o===Ur)y=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=g,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=y,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Uo.prototype.isMatrix4=!0;var Wt=Uo,Ds=new $,qn=new Wt,tm=new $(0,0,0),nm=new $(1,1,1),Vi=new $,Ea=new $,In=new $,fh=new Wt,ph=new ci,Xi=class n{constructor(e=0,t=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],u=s[9],g=s[2],h=s[6],m=s[10];switch(t){case"XYZ":this._y=Math.asin(ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-g,r),this._z=0);break;case"ZXY":this._x=Math.asin(ft(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-g,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ft(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-g,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:Xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return fh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ph.setFromEuler(this),this.setFromQuaternion(ph,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xi.DEFAULT_ORDER="XYZ";var Br=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},im=0,mh=new $,Ns=new ci,Ti=new Wt,Ca=new $,Rr=new $,sm=new $,rm=new ci,gh=new $(1,0,0),yh=new $(0,1,0),vh=new $(0,0,1),xh={type:"added"},am={type:"removed"},Us={type:"childadded",child:null},cc={type:"childremoved",child:null},uc=!0,hc=!0,Kn=class n extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=aa(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new $,t=new Xi,i=new ci,s=new $(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Wt},normalMatrix:{value:new $e}}),this.matrix=new Wt,this.matrixWorld=new Wt,this.matrixAutoUpdate=uc,this.matrixWorldAutoUpdate=hc,this.matrixWorldNeedsUpdate=!1,this.layers=new Br,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,t){return Ns.setFromAxisAngle(e,t),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(gh,e)}rotateY(e){return this.rotateOnAxis(yh,e)}rotateZ(e){return this.rotateOnAxis(vh,e)}translateOnAxis(e,t){return mh.copy(e).applyQuaternion(this.quaternion),this.position.add(mh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(gh,e)}translateY(e){return this.translateOnAxis(yh,e)}translateZ(e){return this.translateOnAxis(vh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ca.copy(e):Ca.set(e,t,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Rr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Rr,Ca,this.up):Ti.lookAt(Ca,Rr,this.up),this.quaternion.setFromRotationMatrix(Ti),s&&(Ti.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Ti),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(We("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(xh),Us.child=e,this.dispatchEvent(Us),Us.child=null):We("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(am),cc.child=e,this.dispatchEvent(cc),cc.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(xh),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,e,sm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Rr,rm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){let s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let g=l[c];r(e.shapes,g)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(e.animations,l))}}if(t){let o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),g=a(e.shapes),h=a(e.skeletons),m=a(e.animations),y=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),g.length>0&&(i.shapes=g),h.length>0&&(i.skeletons=h),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let l=[];for(let c in o){let u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc}static set DEFAULT_MATRIX_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),uc=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){ai('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),hc=e}};Kn.DEFAULT_UP=new $(0,1,0);var Ri=class extends Kn{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},Ks=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ri,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ri,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new $,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new $),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ri,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new $,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new $,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(let _ of e.hand.values()){let p=t.getJointPose(_,i),d=this._getHandJoint(c,_);p!==null&&(d.matrix.fromArray(p.transform.matrix),d.matrix.decompose(d.position,d.quaternion,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=p.radius),d.visible=p!==null}let u=c.joints["index-finger-tip"],g=c.joints["thumb-tip"],h=u.position.distanceTo(g.position),m=.02,y=.005;c.inputState.pinching&&h>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(om)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new Ri;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Xn={h:0,s:0,l:0},ls={h:0,s:0,l:0};function dc(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Qe=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Pn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=lt.workingColorSpace){if(e=Jp(e,1),t=ft(t,0,1),i=ft(i,0,1),t===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=dc(a,r,e+1/3),this.g=dc(a,r,e),this.b=dc(a,r,e-1/3)}return lt.colorSpaceToWorking(this,s),this}setStyle(e,t=Pn){function i(r){r!==void 0&&parseFloat(r)<1&&Xe("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:Xe("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);Xe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Pn){let i=gd[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Xe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pi(e.r),this.g=Pi(e.g),this.b=Pi(e.b),this}copyLinearToSRGB(e){return this.r=Xs(e.r),this.g=Xs(e.g),this.b=Xs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Pn){return lt.workingToColorSpace(yn.copy(this),e),Math.round(ft(yn.r*255,0,255))*65536+Math.round(ft(yn.g*255,0,255))*256+Math.round(ft(yn.b*255,0,255))}getHexString(e=Pn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(yn.copy(this),t);let i=yn.r,s=yn.g,r=yn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,u=(o+a)/2;if(o===a)l=0,c=0;else{let g=a-o;switch(c=u<=.5?g/(a+o):g/(2-a-o),a){case i:l=(s-r)/g+(s<r?6:0);break;case s:l=(r-i)/g+2;break;case r:l=(i-s)/g+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(yn.copy(this),t),e.r=yn.r,e.g=yn.g,e.b=yn.b,e}getStyle(e=Pn){lt.workingToColorSpace(yn.copy(this),e);let t=yn.r,i=yn.g,s=yn.b;return e!==Pn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(ls),Xn.s===0&&(Xn.h=ls.h),ls.s===0&&(ls.h=Xn.h);let i=sc(Xn.h,ls.h,t),s=sc(Xn.s,ls.s,t),r=sc(Xn.l,ls.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},yn=new Qe;Qe.NAMES=gd;var ps=class extends Kn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xi,this.environmentIntensity=1,this.environmentRotation=new Xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Yn=new $,Ai=new $,fc=new $,Ei=new $,Fs=new $,Os=new $,_h=new $,pc=new $,mc=new $,gc=new $,yc=new Nt,vc=new Nt,xc=new Nt,zr=class n{constructor(e=new $,t=new $,i=new $){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Yn.subVectors(e,t),s.cross(Yn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Yn.subVectors(s,t),Ai.subVectors(i,t),fc.subVectors(e,t);let a=Yn.dot(Yn),o=Yn.dot(Ai),l=Yn.dot(fc),c=Ai.dot(Ai),u=Ai.dot(fc),g=a*c-o*o;if(g===0)return r.set(0,0,0),null;let h=1/g,m=(c*l-o*u)*h,y=(a*u-o*l)*h;return r.set(1-m-y,y,m)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(e,t,i,s,r,a,o,l){return this.getBarycoord(e,t,i,s,Ei)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Ei.x),l.addScaledVector(a,Ei.y),l.addScaledVector(o,Ei.z),l)}static getInterpolatedAttribute(e,t,i,s,r,a){return yc.setScalar(0),vc.setScalar(0),xc.setScalar(0),yc.fromBufferAttribute(e,t),vc.fromBufferAttribute(e,i),xc.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(yc,r.x),a.addScaledVector(vc,r.y),a.addScaledVector(xc,r.z),a}static isFrontFacing(e,t,i,s){return Yn.subVectors(i,t),Ai.subVectors(e,t),Yn.cross(Ai).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Yn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),Yn.cross(Ai).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return n.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Os.subVectors(r,i),pc.subVectors(e,i);let l=Fs.dot(pc),c=Os.dot(pc);if(l<=0&&c<=0)return t.copy(i);mc.subVectors(e,s);let u=Fs.dot(mc),g=Os.dot(mc);if(u>=0&&g<=u)return t.copy(s);let h=l*g-u*c;if(h<=0&&l>=0&&u<=0&&l-u>0)return a=l/(l-u),t.copy(i).addScaledVector(Fs,a);gc.subVectors(e,r);let m=Fs.dot(gc),y=Os.dot(gc);if(y>=0&&m<=y)return t.copy(r);let _=m*c-l*y;if(_<=0&&c>=0&&y<=0)return o=c/(c-y),t.copy(i).addScaledVector(Os,o);let p=u*y-m*g;if(p<=0&&g-u>=0&&m-y>=0)return _h.subVectors(r,s),o=(g-u)/(g-u+(m-y)),t.copy(s).addScaledVector(_h,o);let d=1/(p+_+h);return a=_*d,o=h*d,t.copy(i).addScaledVector(Fs,a).addScaledVector(Os,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Yi=class{constructor(e=new $(1/0,1/0,1/0),t=new $(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint($n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint($n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=$n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,$n):$n.fromBufferAttribute(r,a),$n.applyMatrix4(e.matrixWorld),this.expandByPoint($n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ia.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ia.copy(i.boundingBox)),Ia.applyMatrix4(e.matrixWorld),this.union(Ia)}let s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return e.isEmpty()?!1:(this.clampPoint(e.center,$n),$n.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Pr),Ra.subVectors(this.max,Pr),Bs.subVectors(e.a,Pr),zs.subVectors(e.b,Pr),Gs.subVectors(e.c,Pr),!_c(lm,Bs,zs,Gs,Ra)))return!1;Hi.subVectors(zs,Bs),Wi.subVectors(Gs,zs),cs.subVectors(Bs,Gs);let t=[0,-Hi.z,Hi.y,0,-Wi.z,Wi.y,0,-cs.z,cs.y,Hi.z,0,-Hi.x,Wi.z,0,-Wi.x,cs.z,0,-cs.x,-Hi.y,Hi.x,0,-Wi.y,Wi.x,0,-cs.y,cs.x,0];return _c(t,Bs,zs,Gs,Ra)?(Pa.crossVectors(Hi,Wi),t=[Pa.x,Pa.y,Pa.z],_c(t,Bs,zs,Gs,Ra)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,$n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize($n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ci[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ci[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ci[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ci[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ci[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ci[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ci[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ci[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ci),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ci=[new $,new $,new $,new $,new $,new $,new $,new $],$n=new $,Ia=new Yi,Bs=new $,zs=new $,Gs=new $,Hi=new $,Wi=new $,cs=new $,Pr=new $,Ra=new $,Pa=new $,us=new $,lm=[1,0,0,0,1,0,0,0,1];function _c(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){us.fromArray(n,r);let o=s.x*Math.abs(us.x)+s.y*Math.abs(us.y)+s.z*Math.abs(us.z),l=e.dot(us),c=t.dot(us),u=i.dot(us);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}var nn=new $,La=new Ye,cm=0,qt=class extends li{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=hd,this.updateRanges=[],this.gpuType=zn,this.version=0,this._normalizationScale=e!==void 0?ou(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)La.fromBufferAttribute(this,t),La.applyMatrix3(e),this.setXY(t,La.x,La.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix3(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyMatrix4(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.applyNormalMatrix(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)nn.fromBufferAttribute(this,t),nn.transformDirection(e),this.setXYZ(t,nn.x,nn.y,nn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){let t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):Kp(e,this.array)}_normalize(e){let t=this._normalizationScale;return t!==void 0?Math.round(e*t):jp(e,this.array)}};var Gr=class extends qt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Vr=class extends qt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var Fn=class extends qt{constructor(e,t,i){super(new Float32Array(e),t,i)}},um=new Yi,Lr=new $,bc=new $,ms=class{constructor(e=new $,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):um.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Lr,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bc.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(bc)),this.expandByPoint(Lr.copy(e.center).sub(bc))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},hm=0,Nn=new Wt,wc=new Kn,Vs=new $,Rn=new Yi,kr=new Yi,ii=new $,ka=new $,Da=new $,Sn=class n extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=aa(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Xp(e)?Vr:Gr)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new $e().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Nn.makeRotationFromQuaternion(e),this.applyMatrix4(Nn),this}rotateX(e){return Nn.makeRotationX(e),this.applyMatrix4(Nn),this}rotateY(e){return Nn.makeRotationY(e),this.applyMatrix4(Nn),this}rotateZ(e){return Nn.makeRotationZ(e),this.applyMatrix4(Nn),this}translate(e,t,i){return Nn.makeTranslation(e,t,i),this.applyMatrix4(Nn),this}scale(e,t,i){return Nn.makeScale(e,t,i),this.applyMatrix4(Nn),this}lookAt(e){return wc.lookAt(e),wc.updateMatrix(),this.applyMatrix4(wc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let s=0,r=e.length;s<r;s++){let a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Fn(i,3))}else{let i=Math.min(e.length,t.count);for(let s=0;s<i;s++){let r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&Xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new $(-1/0,-1/0,-1/0),new $(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){let r=t[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ka.addVectors(this.boundingBox.min,Rn.min),Da.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(ka),this.boundingBox.expandByPoint(Da)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&We('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ms);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){We("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new $,1/0);return}if(e){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];kr.setFromBufferAttribute(o),this.morphTargetsRelative?(ka.addVectors(Rn.min,kr.min),Da.addVectors(Rn.max,kr.max),Rn.expandByPoint(ka),Rn.expandByPoint(Da)):(Rn.expandByPoint(kr.min),Rn.expandByPoint(kr.max))}Rn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)ii.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(ii));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)ii.fromBufferAttribute(o,c),l&&(Vs.fromBufferAttribute(e,c),ii.add(Vs)),s=Math.max(s,i.distanceToSquared(ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&We('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){We("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,s=t.normal,r=t.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new qt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let N=0;N<i.count;N++)o[N]=new $,l[N]=new $;let u=new $,g=new $,h=new $,m=new Ye,y=new Ye,_=new Ye,p=new $,d=new $;function w(N,I,U){c[N]=c[I]=c[U]=1,u.fromBufferAttribute(i,N),g.fromBufferAttribute(i,I),h.fromBufferAttribute(i,U),m.fromBufferAttribute(r,N),y.fromBufferAttribute(r,I),_.fromBufferAttribute(r,U),g.sub(u),h.sub(u),y.sub(m),_.sub(m);let Y=1/(y.x*_.y-_.x*y.y);isFinite(Y)&&(p.copy(g).multiplyScalar(_.y).addScaledVector(h,-y.y).multiplyScalar(Y),d.copy(h).multiplyScalar(y.x).addScaledVector(g,-_.x).multiplyScalar(Y),o[N].add(p),o[I].add(p),o[U].add(p),l[N].add(d),l[I].add(d),l[U].add(d))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let N=0,I=M.length;N<I;++N){let U=M[N],Y=U.start,k=U.count;for(let G=Y,Z=Math.min(e.count,Y+k);G<Z;G+=3)w(e.getX(G+0),e.getX(G+1),e.getX(G+2))}let A=new $,E=new $,S=new $,f=new $;function T(N){S.fromBufferAttribute(s,N),f.copy(S);let I=o[N];A.copy(I),A.sub(S.multiplyScalar(S.dot(I))).normalize(),A.lengthSq()===0&&(Math.abs(f.x)<.9?A.set(1,0,0):A.set(0,1,0),A.crossVectors(f,A).normalize()),E.crossVectors(f,I);let Y=E.dot(l[N])<0?-1:1;a.setXYZW(N,A.x,A.y,A.z,Y)}for(let N=0,I=i.count;N<I;++N)c[N]&&T(N);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new qt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,m=i.count;h<m;h++)i.setXYZ(h,0,0,0);let s=new $,r=new $,a=new $,o=new $,l=new $,c=new $,u=new $,g=new $;if(e)for(let h=0,m=e.count;h<m;h+=3){let y=e.getX(h+0),_=e.getX(h+1),p=e.getX(h+2);s.fromBufferAttribute(t,y),r.fromBufferAttribute(t,_),a.fromBufferAttribute(t,p),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),o.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(u),l.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let h=0,m=t.count;h<m;h+=3)s.fromBufferAttribute(t,h+0),r.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,r),g.subVectors(s,r),u.cross(g),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)ii.fromBufferAttribute(e,t),ii.normalize(),e.setXYZ(t,ii.x,ii.y,ii.z)}toNonIndexed(){function e(o,l){let c=o.array,u=o.itemSize,g=o.normalized,h=new c.constructor(l.length*u),m=0,y=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?m=l[_]*o.data.stride+o.offset:m=l[_]*u;for(let d=0;d<u;d++)h[y++]=c[m++]}return new qt(h,u,g)}if(this.index===null)return Xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=e(l,i);t.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let u=0,g=c.length;u<g;u++){let h=c[u],m=e(h,i);l.push(m)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let g=0,h=c.length;g<h;g++){let m=c[g];u.push(m.toJSON(e.data))}u.length>0&&(s[l]=u,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let s=e.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],g=r[c];for(let h=0,m=g.length;h<m;h++)u.push(g[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let c=0,u=a.length;c<u;c++){let g=a[c];this.addGroup(g.start,g.count,g.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var Sc=new $,dm=new $,fm=new $e,Jn=class{constructor(e=new $(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let s=Sc.subVectors(i,t).cross(dm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){let s=e.delta(Sc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||fm.getNormalMatrix(e),s=this.coplanarPoint(Sc).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},pm=0,$i=class extends li{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=aa(),this.name="",this.type="Material",this.blending=er,this.side=Zi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fc,this.blendDst=jr,this.blendEquation=vs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qe(0,0,0),this.blendAlpha=0,this.depthFunc=Ys,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=to,this.stencilZFail=to,this.stencilZPass=to,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){Xe(`Material: parameter '${t}' has value of undefined.`);continue}let s=this[t];if(s===void 0){Xe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(t){let r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Qe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Jn().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ye().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ye().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}};var Ii=new $,Mc=new $,Na=new $,Ua=new $,Hr=class{constructor(e=new $,t=new $(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ii)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ii.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ii.copy(this.origin).addScaledVector(this.direction,t),Ii.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Mc.copy(e).add(t).multiplyScalar(.5),Na.copy(t).sub(e).normalize(),Ua.copy(this.origin).sub(Mc);let r=e.distanceTo(t)*.5,a=-this.direction.dot(Na),o=Ua.dot(this.direction),l=-Ua.dot(Na),c=Ua.lengthSq(),u=Math.abs(1-a*a),g,h,m,y;if(u>0)if(g=a*l-o,h=a*o-l,y=r*u,g>=0)if(h>=-y)if(h<=y){let _=1/u;g*=_,h*=_,m=g*(g+a*h+2*o)+h*(a*g+h+2*l)+c}else h=r,g=Math.max(0,-(a*h+o)),m=-g*g+h*(h+2*l)+c;else h=-r,g=Math.max(0,-(a*h+o)),m=-g*g+h*(h+2*l)+c;else h<=-y?(g=Math.max(0,-(-a*r+o)),h=g>0?-r:Math.min(Math.max(-r,-l),r),m=-g*g+h*(h+2*l)+c):h<=y?(g=0,h=Math.min(Math.max(-r,-l),r),m=h*(h+2*l)+c):(g=Math.max(0,-(a*r+o)),h=g>0?r:Math.min(Math.max(-r,-l),r),m=-g*g+h*(h+2*l)+c);else h=a>0?-r:r,g=Math.max(0,-(a*h+o)),m=-g*g+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,g),s&&s.copy(Mc).addScaledVector(Na,h),m}intersectSphere(e,t){if(e.radius<0)return null;Ii.subVectors(e.center,this.origin);let i=Ii.dot(this.direction),s=Ii.dot(Ii)-i*i,r=e.radius*e.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,l,c=1/this.direction.x,u=1/this.direction.y,g=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,s=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,s=(e.min.x-h.x)*c),u>=0?(r=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(r=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),g>=0?(o=(e.min.z-h.z)*g,l=(e.max.z-h.z)*g):(o=(e.max.z-h.z)*g,l=(e.min.z-h.z)*g),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,Ii)!==null}intersectTriangle(e,t,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,u=o.z,g=e.x-a.x,h=e.y-a.y,m=e.z-a.z,y=t.x-a.x,_=t.y-a.y,p=t.z-a.z,d=i.x-a.x,w=i.y-a.y,M=i.z-a.z,A=Math.abs(l),E=Math.abs(c),S=Math.abs(u),f,T,N,I,U,Y,k,G,Z,ne,W,ie;if(A>=E&&A>=S?(N=l,Y=g,Z=y,ie=d,l>=0?(f=c,T=u,I=h,U=m,k=_,G=p,ne=w,W=M):(f=u,T=c,I=m,U=h,k=p,G=_,ne=M,W=w)):E>=S?(N=c,Y=h,Z=_,ie=w,c>=0?(f=u,T=l,I=m,U=g,k=p,G=y,ne=M,W=d):(f=l,T=u,I=g,U=m,k=y,G=p,ne=d,W=M)):(N=u,Y=m,Z=p,ie=M,u>=0?(f=l,T=c,I=g,U=h,k=y,G=_,ne=d,W=w):(f=c,T=l,I=h,U=g,k=_,G=y,ne=w,W=d)),N===0)return null;let q=f/N,F=T/N,fe=1/N,Ce=I-q*Y,Ze=U-F*Y,ee=k-q*Z,xe=G-F*Z,Ie=ne-q*ie,Ue=W-F*ie,we=Ie*xe-Ue*ee,Ge=Ce*Ue-Ze*Ie,kt=ee*Ze-xe*Ce;if(s){if(we<0||Ge<0||kt<0)return null}else if((we<0||Ge<0||kt<0)&&(we>0||Ge>0||kt>0))return null;let Ee=we+Ge+kt;if(Ee===0)return null;let Ke=fe*(we*Y+Ge*Z+kt*ie);return(Ee>0?Ke<0:Ke>0)?null:this.at(Ke/Ee,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},yo=class extends $i{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xi,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},bh=new Wt,hs=new Hr,Fa=new ms,wh=new $,Oa=new $,Ba=new $,za=new $,Sh=new $,Mh=new $,Th=new $,Ga=new Ye,Va=new Ye,Ha=new Ye,Tc=new Nt,Wa=new Nt,Ah=new $,qa=new $,rn=class extends Kn{constructor(e=new Sn,t=new yo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){return this.getVertexAttribute("position",e,t)}getVertexAttribute(e,t,i){let s=this.geometry,r=s.attributes[e],a=s.morphAttributes[e],o=s.morphTargetsRelative;i.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(a&&l){Wa.setScalar(0);for(let c=0,u=a.length;c<u;c++){let g=l[c];g!==0&&(Tc.fromBufferAttribute(a[c],t),o?Wa.addScaledVector(Tc,g):Wa.addScaledVector(Tc.sub(i),g))}i.add(Wa)}return i}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fa.copy(i.boundingSphere),Fa.applyMatrix4(r),hs.copy(e.ray).recast(e.near),!(Fa.containsPoint(hs.origin)===!1&&(hs.intersectSphere(Fa,wh)===null||hs.origin.distanceToSquared(wh)>(e.far-e.near)**2))&&(bh.copy(r).invert(),hs.copy(e.ray).applyMatrix4(bh),!(i.boundingBox!==null&&hs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,hs)))}_computeIntersections(e,t,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,g=r.attributes.normal,h=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,_=h.length;y<_;y++){let p=h[y],d=a[p.materialIndex],w=Math.max(p.start,m.start),M=Math.min(o.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,E=M;A<E;A+=3){let S=o.getX(A),f=o.getX(A+1),T=o.getX(A+2);s=Xa(this,d,e,i,c,u,g,S,f,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(o.count,m.start+m.count);for(let p=y,d=_;p<d;p+=3){let w=o.getX(p),M=o.getX(p+1),A=o.getX(p+2);s=Xa(this,a,e,i,c,u,g,w,M,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let y=0,_=h.length;y<_;y++){let p=h[y],d=a[p.materialIndex],w=Math.max(p.start,m.start),M=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let A=w,E=M;A<E;A+=3){let S=A,f=A+1,T=A+2;s=Xa(this,d,e,i,c,u,g,S,f,T),s&&(s.faceIndex=Math.floor(A/3),s.face.materialIndex=p.materialIndex,t.push(s))}}else{let y=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let p=y,d=_;p<d;p+=3){let w=p,M=p+1,A=p+2;s=Xa(this,a,e,i,c,u,g,w,M,A),s&&(s.faceIndex=Math.floor(p/3),t.push(s))}}}};function mm(n,e,t,i,s,r,a,o){let l;if(e.side===Mn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===Zi,o),l===null)return null;qa.copy(o),qa.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(qa);return c<t.near||c>t.far?null:{distance:c,point:qa.clone(),object:n}}function Xa(n,e,t,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,Oa),n.getVertexAttribute("position",l,Ba),n.getVertexAttribute("position",c,za);let u=mm(n,e,t,i,Oa,Ba,za,Ah);if(u){let g=new $;zr.getBarycoord(Ah,Oa,Ba,za,g),s&&(n.getVertexAttribute("uv",o,Ga),n.getVertexAttribute("uv",l,Va),n.getVertexAttribute("uv",c,Ha),u.uv=new Ye().addScaledVector(Ga,g.x).addScaledVector(Va,g.y).addScaledVector(Ha,g.z)),r&&(n.getVertexAttribute("uv1",o,Ga),n.getVertexAttribute("uv1",l,Va),n.getVertexAttribute("uv1",c,Ha),u.uv1=new Ye().addScaledVector(Ga,g.x).addScaledVector(Va,g.y).addScaledVector(Ha,g.z)),a&&(n.getVertexAttribute("normal",o,Sh),n.getVertexAttribute("normal",l,Mh),n.getVertexAttribute("normal",c,Th),u.normal=new $().addScaledVector(Sh,g.x).addScaledVector(Mh,g.y).addScaledVector(Th,g.z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new $,materialIndex:0};zr.getNormal(Oa,Ba,za,h.normal),u.face=h,u.barycoord=g}return u}var vo=class extends xn{constructor(e=null,t=1,i=1,s,r,a,o,l,c=Xt,u=Xt,g,h){super(null,a,o,l,c,u,s,r,g,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ds=new ms,gm=new Ye(.5,.5),Ya=new $,gs=class{constructor(e=new Jn,t=new Jn,i=new Jn,s=new Jn,r=new Jn,a=new Jn){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Un,i=!1){let s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],u=r[4],g=r[5],h=r[6],m=r[7],y=r[8],_=r[9],p=r[10],d=r[11],w=r[12],M=r[13],A=r[14],E=r[15];if(s[0].setComponents(c-a,m-u,d-y,E-w).normalize(),s[1].setComponents(c+a,m+u,d+y,E+w).normalize(),s[2].setComponents(c+o,m+g,d+_,E+M).normalize(),s[3].setComponents(c-o,m-g,d-_,E-M).normalize(),i)s[4].setComponents(l,h,p,A).normalize(),s[5].setComponents(c-l,m-h,d-p,E-A).normalize();else if(s[4].setComponents(c-l,m-h,d-p,E-A).normalize(),t===Un)s[5].setComponents(c+l,m+h,d+p,E+A).normalize();else if(t===Ur)s[5].setComponents(l,h,p,A).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ds.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ds.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ds)}intersectsSprite(e){ds.center.set(0,0,0);let t=gm.distanceTo(e.center);return ds.radius=.7071067811865476+t,ds.applyMatrix4(e.matrixWorld),this.intersectsSphere(ds)}intersectsSphere(e){let t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let s=t[i];if(Ya.x=s.normal.x>0?e.max.x:e.min.x,Ya.y=s.normal.y>0?e.max.y:e.min.y,Ya.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Ya)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Eh=new Wt,xo=class n{constructor(){this.coordinateSystem=Un,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){let r=t[s];Eh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new gs),i[s].setFromProjectionMatrix(Eh,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new gs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new n().copy(this)}};var _o=class extends $i{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ch=new Wt,Rc=new Hr,$a=new ms,Ja=new $,Wr=class extends Kn{constructor(e=new Sn,t=new _o){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),$a.copy(i.boundingSphere),$a.applyMatrix4(s),$a.radius+=r,e.ray.intersectsSphere($a)===!1)return;Ch.copy(s).invert(),Rc.copy(e.ray).applyMatrix4(Ch);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=i.index,g=i.attributes.position;if(c!==null){let h=Math.max(0,a.start),m=Math.min(c.count,a.start+a.count);for(let y=h,_=m;y<_;y++){let p=c.getX(y);Ja.fromBufferAttribute(g,p),Ih(Ja,p,l,s,e,t,this)}}else{let h=Math.max(0,a.start),m=Math.min(g.count,a.start+a.count);for(let y=h,_=m;y<_;y++)Ja.fromBufferAttribute(g,y),Ih(Ja,y,l,s,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ih(n,e,t,i,s,r,a){let o=Rc.distanceSqToPoint(n);if(o<t){let l=new $;Rc.closestPointToPoint(n,l),l.applyMatrix4(i);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}var qr=class extends xn{constructor(e=[],t=ki,i,s,r,a,o,l,c,u){super(e,t,i,s,r,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}};var Li=class extends xn{constructor(e,t,i=jn,s,r,a,o=Xt,l=Xt,c,u=oi,g=1){if(u!==oi&&u!==di)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:g};super(h,s,r,a,o,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Js(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Xr=class extends Li{constructor(e,t=jn,i=ki,s,r,a=Xt,o=Xt,l,c=oi){let u={width:e,height:e,depth:1},g=[u,u,u,u,u,u];super(e,e,t,i,s,r,a,o,l,c),this.image=g,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Yr=class extends xn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},js=class n extends Sn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],u=[],g=[],h=0,m=0;y("z","y","x",-1,-1,i,t,e,a,r,0),y("z","y","x",1,-1,i,t,-e,a,r,1),y("x","z","y",1,1,e,i,t,s,a,2),y("x","z","y",1,-1,e,i,-t,s,a,3),y("x","y","z",1,-1,e,t,i,s,r,4),y("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Fn(c,3)),this.setAttribute("normal",new Fn(u,3)),this.setAttribute("uv",new Fn(g,2));function y(_,p,d,w,M,A,E,S,f,T,N){let I=A/f,U=E/T,Y=A/2,k=E/2,G=S/2,Z=f+1,ne=T+1,W=0,ie=0,q=new $;for(let F=0;F<ne;F++){let fe=F*U-k;for(let Ce=0;Ce<Z;Ce++){let Ze=Ce*I-Y;q[_]=Ze*w,q[p]=fe*M,q[d]=G,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[d]=S>0?1:-1,u.push(q.x,q.y,q.z),g.push(Ce/f),g.push(1-F/T),W+=1}}for(let F=0;F<T;F++)for(let fe=0;fe<f;fe++){let Ce=h+fe+Z*F,Ze=h+fe+Z*(F+1),ee=h+(fe+1)+Z*(F+1),xe=h+(fe+1)+Z*F;l.push(Ce,Ze,xe),l.push(Ze,ee,xe),ie+=6}o.addGroup(m,ie,N),m+=ie,h+=W}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};var ui=class n extends Sn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};let r=e/2,a=t/2,o=Math.floor(i),l=Math.floor(s),c=o+1,u=l+1,g=e/o,h=t/l,m=[],y=[],_=[],p=[];for(let d=0;d<u;d++){let w=d*h-a;for(let M=0;M<c;M++){let A=M*g-r;y.push(A,-w,0),_.push(0,0,1),p.push(M/o),p.push(1-d/l)}}for(let d=0;d<l;d++)for(let w=0;w<o;w++){let M=w+c*d,A=w+c*(d+1),E=w+1+c*(d+1),S=w+1+c*d;m.push(M,A,S),m.push(A,E,S)}this.setIndex(m),this.setAttribute("position",new Fn(y,3)),this.setAttribute("normal",new Fn(_,3)),this.setAttribute("uv",new Fn(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};function _s(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let s=n[t][i];if(Rh(s))s.isRenderTargetTexture?(Xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Rh(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function bn(n){let e={};for(let t=0;t<n.length;t++){let i=_s(n[t]);for(let s in i)e[s]=i[s]}return e}function Rh(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function ym(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function lu(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var yd={clone:_s,merge:bn},vm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,xm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,On=class extends $i{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=vm,this.fragmentShader=xm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=_s(e.uniforms),this.uniformsGroups=ym(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let i in e.uniforms){let s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new Qe().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ye().fromArray(s.value);break;case"v3":this.uniforms[i].value=new $().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Nt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new $e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Wt().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends On{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var wo=class extends $i{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=id,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},So=class extends $i{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Hs(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Ji=class{constructor(e,t,i,s){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,s=t[i],r=t[i-1];n:{e:{let a;t:{i:if(!(e<s)){for(let o=i+2;;){if(s===void 0){if(e<r)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=t[++i],e<s)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=t[--i-1],e>=r)break e}a=i,i=0;break t}break n}for(;i<a;){let o=i+a>>>1;e<t[o]?a=o:i=o+1}if(s=t[i],r=t[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,e,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=e*s;for(let a=0;a!==s;++a)t[a]=i[r+a];return t}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Mo=class extends Ji{constructor(e,t,i,s){super(e,t,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ec,endingEnd:Ec}}intervalChanged_(e,t,i){let s=this.parameterPositions,r=e-2,a=e+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Cc:r=e,o=2*t-i;break;case Ic:r=s.length-2,o=t+s[r]-s[r+1];break;default:r=e,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Cc:a=e,l=2*i-t;break;case Ic:a=1,l=i+s[1]-s[0];break;default:a=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this._offsetPrev,g=this._offsetNext,h=this._weightPrev,m=this._weightNext,y=(i-t)/(s-t),_=y*y,p=_*y,d=-h*p+2*h*_-h*y,w=(1+h)*p+(-1.5-2*h)*_+(-.5+h)*y+1,M=(-1-m)*p+(1.5+m)*_+.5*y,A=m*p-m*_;for(let E=0;E!==o;++E)r[E]=d*a[u+E]+w*a[c+E]+M*a[l+E]+A*a[g+E];return r}},To=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=(i-t)/(s-t),g=1-u;for(let h=0;h!==o;++h)r[h]=a[c+h]*g+a[l+h]*u;return r}},Ao=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e){return this.copySampleValue_(e-1)}},Eo=class extends Ji{interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=e*o,c=l-o,u=this.inTangents,g=this.outTangents;if(!u||!g){let y=(i-t)/(s-t),_=1-y;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*y;return r}let h=o*2,m=e-1;for(let y=0;y!==o;++y){let _=a[c+y],p=a[l+y],d=m*h+y*2,w=g[d],M=g[d+1],A=e*h+y*2,E=u[A],S=u[A+1],f=bm(i,t,w,E,s);r[y]=vd(f,_,M,S,p)}return r}};function vd(n,e,t,i,s){let r=1-n;return r*r*r*e+3*r*r*n*t+3*r*n*n*i+n*n*n*s}function _m(n,e,t,i,s){let r=1-n;return 3*r*r*(t-e)+6*r*n*(i-t)+3*n*n*(s-i)}function bm(n,e,t,i,s){let r=(n-e)/(s-e);for(let a=0;a<8;a++){let o=vd(r,e,t,i,s)-n;if(Math.abs(o)<1e-10)break;let l=_m(r,e,t,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var Ln=class{constructor(e,t,i,s){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Hs(t,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Hs(e.times,Array),values:Hs(e.values,Array)};let s=e.getInterpolation();s!==e.DefaultInterpolation&&(i.interpolation=s),Ka(e.settings)&&(i.settings={inTangents:Hs(e.settings.inTangents,Array),outTangents:Hs(e.settings.outTangents,Array)})}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Ao(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new To(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Mo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Eo(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Dr:t=this.InterpolantFactoryMethodDiscrete;break;case ho:t=this.InterpolantFactoryMethodLinear;break;case eo:t=this.InterpolantFactoryMethodSmooth;break;case Ac:t=this.InterpolantFactoryMethodBezier;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Xe("KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Dr;case this.InterpolantFactoryMethodLinear:return ho;case this.InterpolantFactoryMethodSmooth:return eo;case this.InterpolantFactoryMethodBezier:return Ac}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]+=e;Ka(this.settings)&&(Ph(this.settings.inTangents,e),Ph(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,s=t.length;i!==s;++i)t[i]*=e;Ka(this.settings)&&(Lh(this.settings.inTangents,e),Lh(this.settings.outTangents,e))}return this}trim(e,t){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<e;)++r;for(;a!==-1&&i[a]>t;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(We("KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,s=this.values,r=i.length;r===0&&(We("KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){We("KeyframeTrack: Time is not a valid number.",this,o,l),e=!1;break}if(a!==null&&a>l){We("KeyframeTrack: Out of order keys.",this,o,l,a),e=!1;break}a=l}if(s!==void 0&&$p(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){We("KeyframeTrack: Value is not a valid number.",this,o,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===eo,r=e.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=e[o],u=e[o+1];if(c!==u&&(o!==1||c!==e[0]))if(s)l=!0;else{let g=o*i,h=g-i,m=g+i;for(let y=0;y!==i;++y){let _=t[g+y];if(_!==t[h+y]||_!==t[m+y]){l=!0;break}}}if(l){if(o!==a){e[a]=e[o];let g=o*i,h=a*i;for(let m=0;m!==i;++m)t[h+m]=t[g+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)t[l+c]=t[o+c];++a}return a!==e.length?(this.times=e.slice(0,a),this.values=t.slice(0,a*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,s=new i(this.name,e,t);return s.createInterpolant=this.createInterpolant,Ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Ph(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]+=e}function Lh(n,e){for(let t=0,i=n.length;t!==i;t+=2)n[t]*=e}Ln.prototype.ValueTypeName="";Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=ho;var Ki=class extends Ln{constructor(e,t,i){super(e,t,i)}};Ki.prototype.ValueTypeName="bool";Ki.prototype.ValueBufferType=Array;Ki.prototype.DefaultInterpolation=Dr;Ki.prototype.InterpolantFactoryMethodLinear=void 0;Ki.prototype.InterpolantFactoryMethodSmooth=void 0;var Co=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Co.prototype.ValueTypeName="color";var Io=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Io.prototype.ValueTypeName="number";var Ro=class extends Ji{constructor(e,t,i,s){super(e,t,i,s)}interpolate_(e,t,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-t)/(s-t),c=e*o;for(let u=c+o;c!==u;c+=4)ci.slerpFlat(r,0,a,c-o,a,c,l);return r}},$r=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}InterpolantFactoryMethodLinear(e){return new Ro(this.times,this.values,this.getValueSize(),e)}};$r.prototype.ValueTypeName="quaternion";$r.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Ln{constructor(e,t,i){super(e,t,i)}};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=Dr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends Ln{constructor(e,t,i,s){super(e,t,i,s)}};Po.prototype.ValueTypeName="vector";var Lo=class{constructor(e,t,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this._abortController=null,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,g){return c.push(u,g),this},this.removeHandler=function(u){let g=c.indexOf(u);return g!==-1&&c.splice(g,2),this},this.getHandler=function(u){for(let g=0,h=c.length;g<h;g+=2){let m=c[g],y=c[g+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xd=new Lo,ko=class{constructor(e){this.manager=e!==void 0?e:xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,t){let i=this;return new Promise(function(s,r){i.load(e,s,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};ko.DEFAULT_MATERIAL_NAME="__DEFAULT";var ja=new $,Za=new ci,si=new $,Jr=class extends Kn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Wt,this.projectionMatrix=new Wt,this.projectionMatrixInverse=new Wt,this.coordinateSystem=Un,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ja,Za,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Za,si.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){let s=super.updateWorldMatrix(e,t,i);return this.matrixWorld.decompose(ja,Za,si),si.x===1&&si.y===1&&si.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ja,Za,si.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},qi=new $,kh=new Ye,Dh=new Ye,vn=class extends Jr{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=fo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ic*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return fo*2*Math.atan(Math.tan(ic*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(qi.x,qi.y).multiplyScalar(-e/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-e/qi.z)}getViewSize(e,t){return this.getViewBounds(e,kh,Dh),t.subVectors(Dh,kh)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ic*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,t-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}};var Do=class extends Jr{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-e,a=i+e,o=s+t,l=s-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var Ws=-90,qs=1,Zs=class extends Kn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new vn(Ws,qs,e,t);s.layers=this.layers,this.add(s);let r=new vn(Ws,qs,e,t);r.layers=this.layers,this.add(r);let a=new vn(Ws,qs,e,t);a.layers=this.layers,this.add(a);let o=new vn(Ws,qs,e,t);o.layers=this.layers,this.add(o);let l=new vn(Ws,qs,e,t);l.layers=this.layers,this.add(l);let c=new vn(Ws,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,l]=t;for(let c of t)this.remove(c);if(e===Un)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ur)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,u]=this.children,g=e.getRenderTarget(),h=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),y=e.xr.enabled;e.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.mipmapsAutoUpdate=_,e.setRenderTarget(i,5,s),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(g,h,m),e.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},No=class extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}};var cu="\\[\\]\\.:\\/",wm=new RegExp("["+cu+"]","g"),uu="[^"+cu+"]",Sm="[^"+cu.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",uu),Tm=/(WCOD+)?/.source.replace("WCOD",Sm),Am=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",uu),Em=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",uu),Cm=new RegExp("^"+Mm+Tm+Am+Em+"$"),Im=["material","materials","bones","map"],Qa=["__proto__","constructor","prototype"],Pc=class{constructor(e,t,i){let s=i||Dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,s)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(wm,"")}static parseTrackName(e){let t=Cm.exec(e);if(t===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Im.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let l=i(o.children);if(l)return l}return null},s=i(e.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)e[t++]=i[s]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,s=t.propertyName,r=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){Xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Qa.includes(i)||Qa.includes(t.objectIndex)||Qa.includes(s)||Qa.includes(r)){We("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){We("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){We("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){We("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){We("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){We("PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){We("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let a=e[s];if(a===void 0){let c=t.nodeName;We("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?o=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!e.geometry){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){We("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}if(a[r]===void 0){We("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",e);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Dt.Composite=Pc;Dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Dt.prototype.GetterByBindingType=[Dt.prototype._getValue_direct,Dt.prototype._getValue_array,Dt.prototype._getValue_arrayElement,Dt.prototype._getValue_toArray];Dt.prototype.SetterByBindingTypeAndVersioning=[[Dt.prototype._setValue_direct,Dt.prototype._setValue_direct_setNeedsUpdate,Dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_array,Dt.prototype._setValue_array_setNeedsUpdate,Dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_arrayElement,Dt.prototype._setValue_arrayElement_setNeedsUpdate,Dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Dt.prototype._setValue_fromArray,Dt.prototype._setValue_fromArray_setNeedsUpdate,Dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var m_=new Float32Array(1);var gu=class gu{constructor(e,t,i,s){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,s){let r=this.elements;return r[0]=e,r[2]=t,r[1]=i,r[3]=s,this}};gu.prototype.isMatrix2=!0;var Lc=gu;function hu(n,e,t,i){let s=Rm(i);switch(t){case Zc:return n*e;case eu:return n*e/s.components*s.byteLength;case Ho:return n*e/s.components*s.byteLength;case es:return n*e*2/s.components*s.byteLength;case Wo:return n*e*2/s.components*s.byteLength;case Qc:return n*e*3/s.components*s.byteLength;case Qn:return n*e*4/s.components*s.byteLength;case qo:return n*e*4/s.components*s.byteLength;case ea:case ta:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case na:case ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Yo:case Jo:return Math.max(n,16)*Math.max(e,8)/4;case Xo:case $o:return Math.max(n,8)*Math.max(e,8)/2;case Ko:case jo:case Qo:case el:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Zo:case sa:case tl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case nl:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case il:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case sl:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case rl:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case al:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case ol:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case ll:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case cl:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case ul:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case hl:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case dl:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case fl:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case pl:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case ml:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case gl:case yl:case vl:return Math.ceil(n/4)*Math.ceil(e/4)*16;case xl:case _l:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ra:case bl:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Rm(n){switch(n){case kn:case $c:return{byteLength:1,components:1};case tr:case Jc:case Zn:return{byteLength:2,components:1};case Go:case Vo:return{byteLength:2,components:4};case jn:case zo:case zn:return{byteLength:4,components:1};case Kc:case jc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Gd(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function Lm(n){let e=new WeakMap;function t(l,c){let u=l.array,g=l.usage,h=u.byteLength,m=n.createBuffer();n.bindBuffer(c,m),n.bufferData(c,u,g),l.onUploadCallback();let y;if(u instanceof Float32Array)y=n.FLOAT;else if(typeof Float16Array<"u"&&u instanceof Float16Array)y=n.HALF_FLOAT;else if(u instanceof Uint16Array)y=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)y=n.SHORT;else if(u instanceof Uint32Array)y=n.UNSIGNED_INT;else if(u instanceof Int32Array)y=n.INT;else if(u instanceof Int8Array)y=n.BYTE;else if(u instanceof Uint8Array)y=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)y=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:m,type:y,bytesPerElement:u.BYTES_PER_ELEMENT,version:l.version,size:h}}function i(l,c,u){let g=c.array,h=c.updateRanges;if(n.bindBuffer(u,l),h.length===0)n.bufferSubData(u,0,g);else{h.sort(s);let m=0;for(let y=1;y<h.length;y++){let _=h[m],p=h[y];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++m,h[m]=p)}h.length=m+1;for(let y=0,_=h.length;y<_;y++){let p=h[y];n.bufferSubData(u,p.start*g.BYTES_PER_ELEMENT,g,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),e.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=e.get(l);c&&(n.deleteBuffer(c.buffer),e.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let g=e.get(l);(!g||g.version<l.version)&&e.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let u=e.get(l);if(u===void 0)e.set(l,t(l,c));else if(u.version<l.version){if(u.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(u.buffer,l,c),u.version=l.version}}return{get:r,remove:a,update:o}}var km=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Fm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Bm=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Qm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xg=`#ifdef USE_GRADIENTMAP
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
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#include <lightprobes_pars_fragment>`,Mg=`#ifdef USE_ANISOTROPY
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Rg=`uniform sampler2D dfgLUT;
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
#endif`,kg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Bg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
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
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zg=`#ifndef FLAT_SHADED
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
#endif`,ey=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,ty=`#ifdef USE_NORMALMAP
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
#endif`,ny=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,iy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ry=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ay=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,oy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ly=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cy=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,uy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,py=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,my=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,yy=`float getShadowMask() {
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
}`,vy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xy=`#ifdef USE_SKINNING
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
#endif`,_y=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,by=`#ifdef USE_SKINNING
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
#endif`,wy=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,My=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ty=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ay=`#ifdef USE_TRANSMISSION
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
#endif`,Ey=`#ifdef USE_TRANSMISSION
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
#endif`,Cy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Iy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Ly=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,ky=`uniform sampler2D t2D;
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
}`,Dy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ny=`uniform float backgroundBlurriness;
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
}`,Uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fy=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Oy=`#include <common>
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
}`,By=`#if DEPTH_PACKING == 3200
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
}`,zy=`#define DISTANCE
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
}`,Gy=`#define DISTANCE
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
}`,Vy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wy=`uniform float scale;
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
}`,qy=`uniform vec3 diffuse;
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
}`,Xy=`#include <common>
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
}`,Yy=`uniform vec3 diffuse;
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
}`,$y=`#define LAMBERT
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
}`,Jy=`#define LAMBERT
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
}`,Ky=`#define MATCAP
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
}`,jy=`#define MATCAP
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
}`,Zy=`#define NORMAL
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
}`,Qy=`#define NORMAL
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
}`,e0=`#define PHONG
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
}`,t0=`#define PHONG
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
}`,n0=`#define STANDARD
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
}`,i0=`#define STANDARD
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
}`,s0=`#define TOON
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
}`,r0=`#define TOON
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
}`,a0=`uniform float size;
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
}`,o0=`uniform vec3 diffuse;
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
}`,l0=`#include <common>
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
}`,c0=`uniform vec3 color;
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
}`,u0=`uniform float rotation;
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
}`,h0=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:km,alphahash_pars_fragment:Dm,alphamap_fragment:Nm,alphamap_pars_fragment:Um,alphatest_fragment:Fm,alphatest_pars_fragment:Om,aomap_fragment:Bm,aomap_pars_fragment:zm,batching_pars_vertex:Gm,batching_vertex:Vm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:qm,iridescence_fragment:Xm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:$m,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:jm,color_fragment:Zm,color_pars_fragment:Qm,color_pars_vertex:eg,color_vertex:tg,common:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:sg,displacementmap_vertex:rg,emissivemap_fragment:ag,emissivemap_pars_fragment:og,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:ug,envmap_common_pars_fragment:hg,envmap_pars_fragment:dg,envmap_pars_vertex:fg,envmap_physical_pars_fragment:Mg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:yg,fog_pars_fragment:vg,gradientmap_pars_fragment:xg,lightmap_pars_fragment:_g,lights_lambert_fragment:bg,lights_lambert_pars_fragment:wg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Rg,lights_fragment_begin:Pg,lights_fragment_maps:Lg,lights_fragment_end:kg,lightprobes_pars_fragment:Dg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Ug,logdepthbuf_pars_vertex:Fg,logdepthbuf_vertex:Og,map_fragment:Bg,map_pars_fragment:zg,map_particle_fragment:Gg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:qg,morphcolor_vertex:Xg,morphnormal_vertex:Yg,morphtarget_pars_vertex:$g,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:jg,normal_pars_fragment:Zg,normal_pars_vertex:Qg,normal_vertex:ey,normalmap_pars_fragment:ty,clearcoat_normal_fragment_begin:ny,clearcoat_normal_fragment_maps:iy,clearcoat_pars_fragment:sy,iridescence_pars_fragment:ry,opaque_fragment:ay,packing:oy,premultiplied_alpha_fragment:ly,project_vertex:cy,dithering_fragment:uy,dithering_pars_fragment:hy,roughnessmap_fragment:dy,roughnessmap_pars_fragment:fy,shadowmap_pars_fragment:py,shadowmap_pars_vertex:my,shadowmap_vertex:gy,shadowmask_pars_fragment:yy,skinbase_vertex:vy,skinning_pars_vertex:xy,skinning_vertex:_y,skinnormal_vertex:by,specularmap_fragment:wy,specularmap_pars_fragment:Sy,tonemapping_fragment:My,tonemapping_pars_fragment:Ty,transmission_fragment:Ay,transmission_pars_fragment:Ey,uv_pars_fragment:Cy,uv_pars_vertex:Iy,uv_vertex:Ry,worldpos_vertex:Py,background_vert:Ly,background_frag:ky,backgroundCube_vert:Dy,backgroundCube_frag:Ny,cube_vert:Uy,cube_frag:Fy,depth_vert:Oy,depth_frag:By,distance_vert:zy,distance_frag:Gy,equirect_vert:Vy,equirect_frag:Hy,linedashed_vert:Wy,linedashed_frag:qy,meshbasic_vert:Xy,meshbasic_frag:Yy,meshlambert_vert:$y,meshlambert_frag:Jy,meshmatcap_vert:Ky,meshmatcap_frag:jy,meshnormal_vert:Zy,meshnormal_frag:Qy,meshphong_vert:e0,meshphong_frag:t0,meshphysical_vert:n0,meshphysical_frag:i0,meshtoon_vert:s0,meshtoon_frag:r0,points_vert:a0,points_frag:o0,shadow_vert:l0,shadow_frag:c0,sprite_vert:u0,sprite_frag:h0},ca=class extends _n{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new qr(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new js(5,5,5),r=new On({name:"CubemapFromEquirect",uniforms:_s(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Mn,blending:ys});r.uniforms.tEquirect.value=t;let a=new rn(s,r),o=t.minFilter;return t.minFilter===Di&&(t.minFilter=wn),new Zs(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}},Tl=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Zs(1,10,null),this._boxMesh=new rn(new js(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let i;return e.mapping===ki||e.mapping===Qi?(this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=e,this.render(t,0,i),t}render(e,t,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bd(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_d(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Al(n,e,t){return new ca(n,{minFilter:Di,generateMipmaps:e,type:Zn,colorSpace:fs,depthBuffer:t})}function ir(n,e,t){return new On({name:n,uniforms:e,vertexShader:st.cube_vert,fragmentShader:t,side:Mn,blending:ys,depthTest:!1,depthWrite:!1})}function _d(n){return ir(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function bd(n){return ir(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var d0=256,wd=256,f0=512,xu=class{constructor(e){this._cubeMapGenerator=new Tl(e,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,i=null){let s=t*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(wl(6/r),16),d0),o=Math.min(2*a,wd),l=2/o,c=2/a,u=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Al(a,!1,!1),i.texture.minFilter=wn);let g=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=p0());let h=this._blurMaterial.uniforms;return h.envMap.value=g.texture,h.falloff.value=-.5/(u*u),h.level.value=Math.log2(g.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*u/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,s=e.mapping===ki||e.mapping===Qi?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(wl(s),wd),f0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Al(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function p0(){return ir("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Te={common:{diffuse:{value:new Qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $e}},envmap:{envMap:{value:null},envMapRotation:{value:new $e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $e},normalScale:{value:new Ye(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qe(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0},uvTransform:{value:new $e}},sprite:{diffuse:{value:new Qe(16777215)},opacity:{value:1},center:{value:new Ye(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $e},alphaMap:{value:null},alphaMapTransform:{value:new $e},alphaTest:{value:0}}},pi={basic:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},envMapIntensity:{value:1}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:bn([Te.common,Te.specularmap,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},specular:{value:new Qe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:bn([Te.common,Te.envmap,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.roughnessmap,Te.metalnessmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:bn([Te.common,Te.aomap,Te.lightmap,Te.emissivemap,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.gradientmap,Te.fog,Te.lights,{emissive:{value:new Qe(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,Te.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:bn([Te.points,Te.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:bn([Te.common,Te.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:bn([Te.common,Te.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:bn([Te.common,Te.bumpmap,Te.normalmap,Te.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:bn([Te.sprite,Te.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new $e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $e}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distance:{uniforms:bn([Te.common,Te.displacementmap,{referencePosition:{value:new $},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distance_vert,fragmentShader:st.distance_frag},shadow:{uniforms:bn([Te.lights,Te.fog,{color:{value:new Qe(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};pi.physical={uniforms:bn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $e},clearcoatNormalScale:{value:new Ye(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new $e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $e},sheen:{value:0},sheenColor:{value:new Qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $e},transmissionSamplerSize:{value:new Ye},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $e},attenuationDistance:{value:0},attenuationColor:{value:new Qe(0)},specularColor:{value:new Qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $e},anisotropyVector:{value:new Ye},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $e}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var Sl={r:0,b:0,g:0},m0=new Wt,Vd=new $e;Vd.set(-1,0,0,0,1,0,0,0,1);function g0(n,e,t,i,s,r){let a=new Qe(0),o=s===!0?0:1,l,c,u=null,g=0,h=null,m=new WeakMap,y=null;function _(E){let S=E.isScene===!0?E.background:null;if(S&&S.isTexture){let f=S.mapping;(f===ki||f===Qi||f===Zr||f===Qr)&&E.backgroundBlurriness>0&&S.isPMREMTexture===!1?S=p(E):S=e.get(S)}return S}function p(E){let S=E.background,f=m.get(E);f===void 0&&(f={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){f.texture.removeEventListener("dispose",f.onTextureDispose),f.texture=null,f.renderTarget.dispose(),f.renderTarget=null}},m.set(E,f));let T=E.backgroundBlurriness;if(f.texture!==S||f.version!==S.pmremVersion||f.blurriness!==T){let N=S.image;if(!(N&&(S.isCubeTexture===!0?N.length===6&&N.includes(void 0)===!1:N.height>0)))return null;y===null&&(y=new xu(n)),f.renderTarget=y.fromTexture(S,T,f.renderTarget),f.texture!==S&&(f.texture!==null&&f.texture.removeEventListener("dispose",f.onTextureDispose),S.addEventListener("dispose",f.onTextureDispose),f.texture=S),f.version=S.pmremVersion,f.blurriness=T}return f.renderTarget.texture}function d(E){let S=!1,f=_(E);f===null?M(a,o):f&&f.isColor&&(M(f,1),S=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?t.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function w(E,S){let f=_(S);f&&f.isCubeTexture?(c===void 0&&(c=new rn(new js(1,1,1),new On({name:"BackgroundCubeMaterial",uniforms:_s(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:Mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,N,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=f,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(m0.makeRotationFromEuler(S.backgroundRotation)).transpose(),f.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Vd),c.material.toneMapped=lt.getTransfer(f.colorSpace)!==Tt,(u!==f||g!==f.version||h!==n.toneMapping)&&(c.material.needsUpdate=!0,u=f,g=f.version,h=n.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):f&&f.isTexture&&(l===void 0&&(l=new rn(new ui(2,2),new On({name:"BackgroundMaterial",uniforms:_s(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Zi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=f,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=lt.getTransfer(f.colorSpace)!==Tt,f.matrixAutoUpdate===!0&&f.updateMatrix(),l.material.uniforms.uvTransform.value.copy(f.matrix),(u!==f||g!==f.version||h!==n.toneMapping)&&(l.material.needsUpdate=!0,u=f,g=f.version,h=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function M(E,S){E.getRGB(Sl,lu(n)),t.buffers.color.setClear(Sl.r,Sl.g,Sl.b,S,r)}function A(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),m=new WeakMap,y!==null&&(y.dispose(),y=null)}return{getClearColor:function(){return a},setClearColor:function(E,S=1){a.set(E),o=S,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,M(a,o)},render:d,addToRenderList:w,dispose:A}}function y0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=h(null),r=s,a=!1;function o(U,Y,k,G,Z){let ne=!1,W=g(U,G,k,Y);r!==W&&(r=W,c(r.object)),ne=m(U,G,k,Z),ne&&y(U,G,k,Z),Z!==null&&e.update(Z,n.ELEMENT_ARRAY_BUFFER),(ne||a)&&(a=!1,A(U,Y,k,G),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(Z).buffer))}function l(){return n.createVertexArray()}function c(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function g(U,Y,k,G){let Z=G.wireframe===!0,ne=i[Y.id];ne===void 0&&(ne={},i[Y.id]=ne);let W=U.isInstancedMesh===!0?U.id:0,ie=ne[W];ie===void 0&&(ie={},ne[W]=ie);let q=ie[k.id];q===void 0&&(q={},ie[k.id]=q);let F=q[Z];return F===void 0&&(F=h(l()),q[Z]=F),F}function h(U){let Y=[],k=[],G=[];for(let Z=0;Z<t;Z++)Y[Z]=0,k[Z]=0,G[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:k,attributeDivisors:G,object:U,attributes:{},index:null}}function m(U,Y,k,G){let Z=r.attributes,ne=Y.attributes,W=0,ie=k.getAttributes();for(let q in ie)if(ie[q].location>=0){let fe=Z[q],Ce=ne[q];if(Ce===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(Ce=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(Ce=U.instanceColor)),fe===void 0||fe.attribute!==Ce||Ce&&fe.data!==Ce.data)return!0;W++}return r.attributesNum!==W||r.index!==G}function y(U,Y,k,G){let Z={},ne=Y.attributes,W=0,ie=k.getAttributes();for(let q in ie)if(ie[q].location>=0){let fe=ne[q];fe===void 0&&(q==="instanceMatrix"&&U.instanceMatrix&&(fe=U.instanceMatrix),q==="instanceColor"&&U.instanceColor&&(fe=U.instanceColor));let Ce={};Ce.attribute=fe,fe&&fe.data&&(Ce.data=fe.data),Z[q]=Ce,W++}r.attributes=Z,r.attributesNum=W,r.index=G}function _(){let U=r.newAttributes;for(let Y=0,k=U.length;Y<k;Y++)U[Y]=0}function p(U){d(U,0)}function d(U,Y){let k=r.newAttributes,G=r.enabledAttributes,Z=r.attributeDivisors;k[U]=1,G[U]===0&&(n.enableVertexAttribArray(U),G[U]=1),Z[U]!==Y&&(n.vertexAttribDivisor(U,Y),Z[U]=Y)}function w(){let U=r.newAttributes,Y=r.enabledAttributes;for(let k=0,G=Y.length;k<G;k++)Y[k]!==U[k]&&(n.disableVertexAttribArray(k),Y[k]=0)}function M(U,Y,k,G,Z,ne,W){W===!0?n.vertexAttribIPointer(U,Y,k,Z,ne):n.vertexAttribPointer(U,Y,k,G,Z,ne)}function A(U,Y,k,G){_();let Z=G.attributes,ne=k.getAttributes(),W=Y.defaultAttributeValues;for(let ie in ne){let q=ne[ie];if(q.location>=0){let F=Z[ie];if(F===void 0&&(ie==="instanceMatrix"&&U.instanceMatrix&&(F=U.instanceMatrix),ie==="instanceColor"&&U.instanceColor&&(F=U.instanceColor)),F!==void 0){let fe=F.normalized,Ce=F.itemSize,Ze=e.get(F);if(Ze===void 0)continue;let ee=Ze.buffer,xe=Ze.type,Ie=Ze.bytesPerElement,Ue=xe===n.INT||xe===n.UNSIGNED_INT||F.gpuType===zo;if(F.isInterleavedBufferAttribute){let we=F.data,Ge=we.isInterleavedBuffer===!0?we.stride:we.itemSize,kt=F.offset;if(we.isInstancedInterleavedBuffer||we.isInstancedBufferAttribute){for(let Ee=0;Ee<q.locationSize;Ee++)d(q.location+Ee,we.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=we.meshPerAttribute*we.count)}else for(let Ee=0;Ee<q.locationSize;Ee++)p(q.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let Ee=0;Ee<q.locationSize;Ee++)M(q.location+Ee,Ce/q.locationSize,xe,fe,Ge*Ie,(kt+Ce/q.locationSize*Ee)*Ie,Ue)}else{if(F.isInstancedBufferAttribute){for(let we=0;we<q.locationSize;we++)d(q.location+we,F.meshPerAttribute);U.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=F.meshPerAttribute*F.count)}else for(let we=0;we<q.locationSize;we++)p(q.location+we);n.bindBuffer(n.ARRAY_BUFFER,ee);for(let we=0;we<q.locationSize;we++)M(q.location+we,Ce/q.locationSize,xe,fe,Ce*Ie,Ce/q.locationSize*we*Ie,Ue)}}else if(W!==void 0){let fe=W[ie];if(fe!==void 0)switch(fe.length){case 2:n.vertexAttrib2fv(q.location,fe);break;case 3:n.vertexAttrib3fv(q.location,fe);break;case 4:n.vertexAttrib4fv(q.location,fe);break;default:n.vertexAttrib1fv(q.location,fe)}}}}w()}function E(){N();for(let U in i){let Y=i[U];for(let k in Y){let G=Y[k];for(let Z in G){let ne=G[Z];for(let W in ne)u(ne[W].object),delete ne[W];delete G[Z]}}delete i[U]}}function S(U){if(i[U.id]===void 0)return;let Y=i[U.id];for(let k in Y){let G=Y[k];for(let Z in G){let ne=G[Z];for(let W in ne)u(ne[W].object),delete ne[W];delete G[Z]}}delete i[U.id]}function f(U){for(let Y in i){let k=i[Y];for(let G in k){let Z=k[G];if(Z[U.id]===void 0)continue;let ne=Z[U.id];for(let W in ne)u(ne[W].object),delete ne[W];delete Z[U.id]}}}function T(U){for(let Y in i){let k=i[Y],G=U.isInstancedMesh===!0?U.id:0,Z=k[G];if(Z!==void 0){for(let ne in Z){let W=Z[ne];for(let ie in W)u(W[ie].object),delete W[ie];delete Z[ne]}delete k[G],Object.keys(k).length===0&&delete i[Y]}}}function N(){I(),a=!0,r!==s&&(r=s,c(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:N,resetDefaultState:I,dispose:E,releaseStatesOfGeometry:S,releaseStatesOfObject:T,releaseStatesOfProgram:f,initAttributes:_,enableAttribute:p,disableUnusedAttributes:w}}function v0(n,e,t){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),t.update(c,i,1)}function a(l,c,u){u!==0&&(n.drawArraysInstanced(i,l,c,u),t.update(c,i,u))}function o(l,c,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,u);let h=0;for(let m=0;m<u;m++)h+=c[m];t.update(h,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function x0(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){let f=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(f.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(f){return!(f!==Qn&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(f){let T=f===Zn&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(f!==kn&&f!==zn&&!T&&i.convert(f)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(f){if(f==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";f="mediump"}return f==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(Xe("WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let g=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),h=t.logarithmicDepthBuffer===!0&&g===!1;t.reversedDepthBuffer===!0&&g===!1&&Xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&g===!0&&Xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),A=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),S=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:g,maxTextures:m,maxVertexTextures:y,maxTextureSize:_,maxCubemapSize:p,maxAttributes:d,maxVertexUniforms:w,maxVaryings:M,maxFragmentUniforms:A,maxSamples:E,samples:S}}function _0(n){let e=this,t=null,i=0,s=!1,r=!1,a=new Jn,o=new $e,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(g,h){let m=g.length!==0||h||i!==0||s;return s=h,i=g.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(g,h){t=u(g,h,0)},this.setState=function(g,h,m){let y=g.clippingPlanes,_=g.clipIntersection,p=g.clipShadows,d=n.get(g);if(!s||y===null||y.length===0||r&&!p)r?u(null):c();else{let w=r?0:i,M=w*4,A=d.clippingState||null;l.value=A,A=u(y,h,M,m);for(let E=0;E!==M;++E)A[E]=t[E];d.clippingState=A,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(g,h,m,y){let _=g!==null?g.length:0,p=null;if(_!==0){if(p=l.value,y!==!0||p===null){let d=m+_*4,w=h.matrixWorldInverse;o.getNormalMatrix(w),(p===null||p.length<d)&&(p=new Float32Array(d));for(let M=0,A=m;M!==_;++M,A+=4)a.copy(g[M]).applyMatrix4(w,o),a.normal.toArray(p,A),p[A+3]=a.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,p}}var Sd=256,b0=3,w0=20,Hd=256,Wd=16,S0=3,M0=new $,T0=new Qe,El=class n{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Tl(e,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){let{size:a=256,position:o=M0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),u=this._getSourceTarget(!0);t>0&&(u.texture.mipmapsAutoUpdate=!1);let g=l.autoClear,h=l.autoClearColor,m=l.autoClearDepth,y=l.autoClearStencil,_=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(e.background=l.getClearColor(T0));let p=new Zs(i,s,u);return p.position.copy(o),p.update(l,e),l.autoClear=g,l.autoClearColor=h,l.autoClearDepth=m,l.autoClearStencil=y,e.background=_,t>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Sd,wl(e))}_fromTexture(e,t){e.mapping===ki||e.mapping===Qi?this._setSize(e.image.length===0?Sd:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let i=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let e=this._cubeSize,t=Al(e,!1,!1),i=Math.log2(e)-b0;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Al(t,!0,e)),this._sourceTarget}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=A0(),this._integrationMaterial=E0());let t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/Wd);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-S0)r.roughness.value=o,this._cubeMapGenerator.render(e,a,this._integrationMaterial);else{let l=o>0?Math.log2(t)+.5*Math.log2(6/(Hd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=C0());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(e,0,i),s.envMap.value=e.texture,this._cubeMapGenerator.render(r,0,i)}};function A0(){return ir("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Hd}u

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
	`)}function E0(){return ir("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Wd}},`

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
	`)}function C0(){return ir("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${w0}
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
	`)}function I0(n){let e=new WeakMap,t=new WeakMap,i=null;function s(h,m=!1){return h==null?null:m?a(h):r(h)}function r(h){if(h&&h.isTexture){let m=h.mapping;if(m===Zr||m===Qr)if(e.has(h)){let y=e.get(h).texture;return o(y,h.mapping)}else{let y=h.image;if(y&&y.height>0){let _=new ca(y.height);return _.fromEquirectangularTexture(n,h),e.set(h,_),h.addEventListener("dispose",c),o(_.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let m=h.mapping,y=m===Zr||m===Qr,_=m===ki||m===Qi;if(y||_){let p=t.get(h),d=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==d)return i===null&&(i=new El(n)),p=y?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{let w=h.image;return y&&w&&w.height>0||_&&w&&l(w)?(i===null&&(i=new El(n)),p=y?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",u),p.texture):null}}}return h}function o(h,m){return m===Zr?h.mapping=ki:m===Qr&&(h.mapping=Qi),h}function l(h){let m=0,y=6;for(let _=0;_<y;_++)h[_]!==void 0&&m++;return m===y}function c(h){let m=h.target;m.removeEventListener("dispose",c);let y=e.get(m);y!==void 0&&(e.delete(m),y.dispose())}function u(h){let m=h.target;m.removeEventListener("dispose",u);let y=t.get(m);y!==void 0&&(t.delete(m),y.dispose())}function g(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:g}}function R0(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let s=t(i);return s===null&&ai("WebGLRenderer: "+i+" extension not supported."),s}}}function P0(n,e,t,i){let s={},r=new WeakMap,a=new FinalizationRegistry(y=>delete s[y]);function o(y){l(y.target)}function l(y){y.index!==null&&e.remove(y.index);for(let p in y.attributes)e.remove(y.attributes[p]);y.removeEventListener("dispose",o),delete s[y.id],a.unregister(y);let _=r.get(y);_&&(e.remove(_),r.delete(y)),i.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,t.memory.geometries--}function c(y,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),t.memory.geometries++),_}function u(y){let _=y.attributes;for(let p in _)e.update(_[p],n.ARRAY_BUFFER)}function g(y){let _=y.index,p=y.attributes.position,d=0;if(p===void 0)return;let w=_!==null?_.count:p.count-1,M=p.count>=65535?Vr:Gr,A=new M(Math.ceil(w/3)*6,1),E=A.array;if(_!==null){let f=_.array;d=_.version;for(let T=0,N=0;T<w;T+=3){let I=f[T+0],U=f[T+1],Y=f[T+2];E[N++]=I,E[N++]=U,E[N++]=U,E[N++]=Y,E[N++]=Y,E[N++]=I}}else{d=p.version;for(let f=0,T=0;f<w;f+=3){let N=f+0,I=f+1,U=f+2;E[T++]=N,E[T++]=I,E[T++]=I,E[T++]=U,E[T++]=U,E[T++]=N}}A.version=d;let S=r.get(y);S&&e.remove(S),r.set(y,A)}function h(y){let _=r.get(y);if(_){let p=y.index;p!==null&&_.version<p.version&&g(y)}else g(y);return r.get(y)}function m(){for(let y in s){let _=s[y].deref();_!==void 0&&l(_)}}return{get:c,update:u,getWireframeAttribute:h,dispose:m}}function L0(n,e,t){let i;function s(g){i=g}let r,a;function o(g){r=g.type,a=g.bytesPerElement}function l(g,h){n.drawElements(i,h,r,g*a),t.update(h,i,1)}function c(g,h,m){m!==0&&(n.drawElementsInstanced(i,h,r,g*a,m),t.update(h,i,m))}function u(g,h,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,r,g,0,m);let _=0;for(let p=0;p<m;p++)_+=h[p];t.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u}function k0(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:We("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function D0(n,e,t){let i=new WeakMap,s=new Nt;function r(a,o,l){let c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,g=u!==void 0?u.length:0,h=i.get(o);if(h===void 0||h.count!==g){let N=function(){f.dispose(),i.delete(o),o.removeEventListener("dispose",N)};h!==void 0&&h.texture.dispose();let m=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],w=o.morphAttributes.color||[],M=0;m===!0&&(M=1),y===!0&&(M=2),_===!0&&(M=3);let A=o.attributes.position.count*M,E=1;A>e.maxTextureSize&&(E=Math.ceil(A/e.maxTextureSize),A=e.maxTextureSize);let S=new Float32Array(A*E*4*g),f=new Or(S,A,E,g);f.type=zn,f.needsUpdate=!0;let T=M*4;for(let I=0;I<g;I++){let U=p[I],Y=d[I],k=w[I],G=A*E*4*I;for(let Z=0;Z<U.count;Z++){let ne=Z*T;m===!0&&(s.fromBufferAttribute(U,Z),S[G+ne+0]=s.x,S[G+ne+1]=s.y,S[G+ne+2]=s.z,S[G+ne+3]=0),y===!0&&(s.fromBufferAttribute(Y,Z),S[G+ne+4]=s.x,S[G+ne+5]=s.y,S[G+ne+6]=s.z,S[G+ne+7]=0),_===!0&&(s.fromBufferAttribute(k,Z),S[G+ne+8]=s.x,S[G+ne+9]=s.y,S[G+ne+10]=s.z,S[G+ne+11]=k.itemSize===4?s.w:1)}}h={count:g,texture:f,size:new Ye(A,E)},i.set(o,h),o.addEventListener("dispose",N)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let y=o.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",y),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:r}}function N0(n,e,t,i,s){let r=new WeakMap;function a(c){let u=s.render.frame,g=c.geometry,h=e.get(c,g);if(r.get(h)!==u&&(e.update(h),r.set(h,u)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==u&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,u))),c.isSkinnedMesh){let m=c.skeleton;r.get(m)!==u&&(m.update(),r.set(m,u))}return h}function o(){r=new WeakMap}function l(c){let u=c.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}var U0={[Bc]:"LINEAR_TONE_MAPPING",[zc]:"REINHARD_TONE_MAPPING",[Gc]:"CINEON_TONE_MAPPING",[Vc]:"ACES_FILMIC_TONE_MAPPING",[Wc]:"AGX_TONE_MAPPING",[qc]:"NEUTRAL_TONE_MAPPING",[Hc]:"CUSTOM_TONE_MAPPING"};function F0(n,e,t,i,s,r){let a=new _n(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,u=new Sn;u.setAttribute("position",new Fn([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new Fn([0,2,0,0,2,0],2));let g=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new rn(u,g),m=new Do(-1,1,1,-1,0,1),y=null,_=null,p=!1,d,w=null,M=[],A=!1,E=performance.now();this.setSize=function(S,f){a.setSize(S,f),o!==null&&o.setSize(S,f),l!==null&&l.setSize(S,f);for(let T=0;T<M.length;T++){let N=M[T];N.setSize&&N.setSize(S,f)}},this.setEffects=function(S){M=S,A=M.length>0&&M[0].isRenderPass===!0;let f=a.width,T=a.height;M.length>0&&o===null&&(o=new _n(f,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}),l=new _n(f,T,{type:Zn,depthBuffer:!1,stencilBuffer:!1}));let N=s===!0&&M.some(I=>I.needsDepthTexture===!0);N!==(a.depthTexture!==null)&&(N===!0&&c===null&&(c=new Li(f,T),r===!0&&(c.format=di,c.type=xs)),a.dispose(),a.depthTexture=N?c:null,a.resolveDepthBuffer=N,a.storeMultisampledDepthBuffer=N);for(let I=0;I<M.length;I++){let U=M[I];U.setSize&&U.setSize(f,T),N&&U.needsDepthTexture===!0&&U.setDepthTexture&&U.setDepthTexture(c)}},this.begin=function(S,f){if(p||S.toneMapping===hi&&M.length===0)return!1;if(w=f,f!==null){let T=f.width,N=f.height;(a.width!==T||a.height!==N)&&this.setSize(T,N)}return A===!1&&S.setRenderTarget(a),d=S.toneMapping,S.toneMapping=hi,!0},this.hasRenderPass=function(){return A},this.end=function(S){S.toneMapping=d,p=!0;let f=performance.now(),T=(f-E)/1e3;E=f;let N=a,I=o;for(let U=0;U<M.length;U++){let Y=M[U];Y.enabled!==!1&&(Y.render(S,I,N,T),Y.needsSwap!==!1&&(N=I,I=I===o?l:o))}if(y!==S.outputColorSpace||_!==S.toneMapping){y=S.outputColorSpace,_=S.toneMapping,g.defines={},lt.getTransfer(y)===Tt&&(g.defines.SRGB_TRANSFER="");let U=U0[_];U&&(g.defines[U]=""),g.needsUpdate=!0}g.uniforms.tDiffuse.value=N.texture,S.setRenderTarget(w),S.render(h,m),w=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),g.dispose()}}var qd=new xn,Xd=new Li(1,1),Yd=new Xr(1),$d=new Or,Jd=new go,Kd=new qr,Md=[],Td=[],Ad=new Float32Array(16),Ed=new Float32Array(9),Cd=new Float32Array(4);function sr(n,e,t){let i=n[0];if(i<=0||i>0)return n;let s=e*t,r=Md[s];if(r===void 0&&(r=new Float32Array(s),Md[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function an(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function on(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Il(n,e){let t=Td[e];t===void 0&&(t=new Int32Array(e),Td[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function O0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function B0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2fv(this.addr,e),on(t,e)}}function z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(an(t,e))return;n.uniform3fv(this.addr,e),on(t,e)}}function G0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4fv(this.addr,e),on(t,e)}}function V0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Cd.set(i),n.uniformMatrix2fv(this.addr,!1,Cd),on(t,i)}}function H0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Ed.set(i),n.uniformMatrix3fv(this.addr,!1,Ed),on(t,i)}}function W0(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(an(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(an(t,i))return;Ad.set(i),n.uniformMatrix4fv(this.addr,!1,Ad),on(t,i)}}function q0(n,e){let t=this.cache;e=Number(e),t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function X0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2iv(this.addr,e),on(t,e)}}function Y0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3iv(this.addr,e),on(t,e)}}function $0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4iv(this.addr,e),on(t,e)}}function J0(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function K0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(an(t,e))return;n.uniform2uiv(this.addr,e),on(t,e)}}function j0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(an(t,e))return;n.uniform3uiv(this.addr,e),on(t,e)}}function Z0(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(an(t,e))return;n.uniform4uiv(this.addr,e),on(t,e)}}function Rl(n){return n.version===0&&(n.compareFunction=su,n.needsUpdate=!0),n}function Q0(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Rl(Xd):r=qd,t.setTexture2D(e||r,s)}function ev(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||Jd,s)}function tv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Rl(Yd):r=Kd,t.setTextureCube(e||r,s)}function nv(n,e,t){let i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||$d,s)}function iv(n){switch(n){case 5126:return O0;case 35664:return B0;case 35665:return z0;case 35666:return G0;case 35674:return V0;case 35675:return H0;case 35676:return W0;case 5124:case 35670:return q0;case 35667:case 35671:return X0;case 35668:case 35672:return Y0;case 35669:case 35673:return $0;case 5125:return J0;case 36294:return K0;case 36295:return j0;case 36296:return Z0;case 35678:case 36198:case 36298:case 36306:case 35682:return Q0;case 35679:case 36299:case 36307:return ev;case 35680:case 36300:case 36308:case 36293:return tv;case 36289:case 36303:case 36311:case 36292:return nv}}function sv(n,e){n.uniform1fv(this.addr,e)}function rv(n,e){let t=sr(e,this.size,2);n.uniform2fv(this.addr,t)}function av(n,e){let t=sr(e,this.size,3);n.uniform3fv(this.addr,t)}function ov(n,e){let t=sr(e,this.size,4);n.uniform4fv(this.addr,t)}function lv(n,e){let t=sr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function cv(n,e){let t=sr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function uv(n,e){let t=sr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function hv(n,e){n.uniform1iv(this.addr,e)}function dv(n,e){n.uniform2iv(this.addr,e)}function fv(n,e){n.uniform3iv(this.addr,e)}function pv(n,e){n.uniform4iv(this.addr,e)}function mv(n,e){n.uniform1uiv(this.addr,e)}function gv(n,e){n.uniform2uiv(this.addr,e)}function yv(n,e){n.uniform3uiv(this.addr,e)}function vv(n,e){n.uniform4uiv(this.addr,e)}function xv(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Rl(Xd):a=qd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function _v(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||Jd,r[a])}function bv(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Rl(Yd):a=Kd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function wv(n,e,t){let i=this.cache,s=e.length,r=Il(t,s);an(i,r)||(n.uniform1iv(this.addr,r),on(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||$d,r[a])}function Sv(n){switch(n){case 5126:return sv;case 35664:return rv;case 35665:return av;case 35666:return ov;case 35674:return lv;case 35675:return cv;case 35676:return uv;case 5124:case 35670:return hv;case 35667:case 35671:return dv;case 35668:case 35672:return fv;case 35669:case 35673:return pv;case 5125:return mv;case 36294:return gv;case 36295:return yv;case 36296:return vv;case 35678:case 36198:case 36298:case 36306:case 35682:return xv;case 35679:case 36299:case 36307:return _v;case 35680:case 36300:case 36308:case 36293:return bv;case 36289:case 36303:case 36311:case 36292:return wv}}var _u=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=iv(t.type)}},bu=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Sv(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(e,t[o.id],i)}}},yu=/(\w+)(\])?(\[|\.)?/g;function Id(n,e){n.seq.push(e),n.map[e.id]=e}function Mv(n,e,t){let i=n.name,s=i.length;for(yu.lastIndex=0;;){let r=yu.exec(i),a=yu.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Id(t,c===void 0?new _u(o,n,e):new bu(o,n,e));break}else{let g=t.map[o];g===void 0&&(g=new wu(o),Id(t,g)),t=g}}}var nr=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Mv(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){let r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){let s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){let o=t[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,t){let i=[];for(let s=0,r=e.length;s!==r;++s){let a=e[s];a.id in t&&i.push(a)}return i}};function Rd(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Tv=37297,Av=0;function Ev(n,e){let t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}var Pd=new $e;function Cv(n){lt._getMatrix(Pd,lt.workingColorSpace,n);let e=`mat3( ${Pd.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case Nr:return[e,"LinearTransferOETF"];case Tt:return[e,"sRGBTransferOETF"];default:return Xe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Ld(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+Ev(n.getShaderSource(e),o)}else return r}function Iv(n,e){let t=Cv(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Rv={[Bc]:"Linear",[zc]:"Reinhard",[Gc]:"Cineon",[Vc]:"ACESFilmic",[Wc]:"AgX",[qc]:"Neutral",[Hc]:"Custom"};function Pv(n,e){let t=Rv[e];return t===void 0?(Xe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Ml=new $;function Lv(){lt.getLuminanceCoefficients(Ml);let n=Ml.x.toFixed(4),e=Ml.y.toFixed(4),t=Ml.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function kv(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(la).join(`
`)}function Dv(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Nv(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(e,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function la(n){return n!==""}function kd(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Dd(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Uv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Su(n){return n.replace(Uv,Fv)}function Fv(n,e){let t=st[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Su(t)}var Ov=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nd(n){return n.replace(Ov,Bv)}function Bv(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ud(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}var zv={[Kr]:"SHADOWMAP_TYPE_PCF",[Qs]:"SHADOWMAP_TYPE_VSM"};function Gv(n){return zv[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Vv={[Qi]:"ENVMAP_MODE_REFRACTION"};function Hv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Vv[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Wv={[Oc]:"ENVMAP_BLENDING_MULTIPLY",[ed]:"ENVMAP_BLENDING_MIX",[td]:"ENVMAP_BLENDING_ADD"};function qv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Wv[n.combine]||"ENVMAP_BLENDING_NONE"}function Xv(n,e,t,i){let s=n.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,l=Gv(t),c=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=Hv(t),g=qv(t),h=kv(t),m=Dv(r),y=s.createProgram(),_,p,d=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(_=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(la).join(`
`),p.length>0&&(p+=`
`)):(_=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(la).join(`
`),p=[Ud(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+g:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==hi?"#define TONE_MAPPING":"",t.toneMapping!==hi?st.tonemapping_pars_fragment:"",t.toneMapping!==hi?Pv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,Iv("linearToOutputTexel",t.outputColorSpace),Lv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(la).join(`
`)),a=Su(a),a=kd(a,t),a=Dd(a,t),o=Su(o),o=kd(o,t),o=Dd(o,t),a=Nd(a),o=Nd(o),t.isRawShaderMaterial!==!0&&(d=`#version 300 es
`,_=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",t.glslVersion===ru?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===ru?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=d+_+a,M=d+p+o,A=Rd(s,s.VERTEX_SHADER,w),E=Rd(s,s.FRAGMENT_SHADER,M);s.attachShader(y,A),s.attachShader(y,E),t.index0AttributeName!==void 0?s.bindAttribLocation(y,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(y,0,"position"),s.linkProgram(y);function S(I){if(n.debug.checkShaderErrors){let U=s.getProgramInfoLog(y)||"",Y=s.getShaderInfoLog(A)||"",k=s.getShaderInfoLog(E)||"",G=U.trim(),Z=Y.trim(),ne=k.trim(),W=!0,ie=!0;if(s.getProgramParameter(y,s.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,y,A,E);else{let q=Ld(s,A,"vertex"),F=Ld(s,E,"fragment");We("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(y,s.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+q+`
`+F)}else G!==""?Xe("WebGLProgram: Program Info Log:",G):(Z===""||ne==="")&&(ie=!1);ie&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:Z,prefix:_},fragmentShader:{log:ne,prefix:p}})}s.deleteShader(A),s.deleteShader(E),f=new nr(s,y),T=Nv(s,y)}let f;this.getUniforms=function(){return f===void 0&&S(this),f};let T;this.getAttributes=function(){return T===void 0&&S(this),T};let N=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return N===!1&&(N=s.getProgramParameter(y,Tv)),N},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Av++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=A,this.fragmentShader=E,this}var Yv=0,Mu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){let s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Tu(e),t.set(e,i)),i}},Tu=class{constructor(e){this.id=Yv++,this.code=e,this.usedTimes=0}};function $v(n){return n===es||n===sa||n===ra}function Jv(n,e,t,i,s,r){let a=new Br,o=new Mu,l=new Set,c=[],u=new Map,g=i.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(f){return l.add(f),f===0?"uv":`uv${f}`}function y(f,T,N,I,U,Y){let k=I.fog,G=U.geometry,Z=f.isMeshStandardMaterial||f.isMeshLambertMaterial||f.isMeshPhongMaterial?I.environment:null,ne=f.isMeshStandardMaterial||f.isMeshLambertMaterial&&!f.envMap||f.isMeshPhongMaterial&&!f.envMap,W=e.get(f.envMap||Z,ne),ie=h[f.type],q=i.precision;f.precision!==null&&(q=i.getMaxPrecision(f.precision),q!==f.precision&&Xe("WebGLProgram.getParameters:",f.precision,"not supported, using",q,"instead."));let F=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=F!==void 0?F.length:0,Ce=0;G.morphAttributes.position!==void 0&&(Ce=1),G.morphAttributes.normal!==void 0&&(Ce=2),G.morphAttributes.color!==void 0&&(Ce=3);let Ze,ee,xe,Ie;if(ie){let pe=pi[ie];Ze=pe.vertexShader,ee=pe.fragmentShader}else{Ze=f.vertexShader,ee=f.fragmentShader;let pe=o.getVertexShaderStage(f),je=o.getFragmentShaderStage(f);o.update(f,pe,je),xe=pe.id,Ie=je.id}let Ue=n.getRenderTarget(),we=n.state.buffers.depth.getReversed(),Ge=U.isInstancedMesh===!0,kt=U.isBatchedMesh===!0,Ee=!!f.map,Ke=!!f.matcap,ut=!!W,Fe=ut&&W.isPMREMTexture===!0,It=!!f.aoMap,vt=!!f.lightMap,Kt=!!f.bumpMap&&f.wireframe===!1,et=!!f.normalMap,jt=!!f.displacementMap,Gt=!!f.emissiveMap,Vt=!!f.metalnessMap,Ft=!!f.roughnessMap,Jt=f.anisotropy>0,D=f.clearcoat>0,Qt=f.diffuseRoughness>0,xt=f.dispersion>0,pt=f.retroreflectivity>0,R=f.iridescence>0,ge=f.sheen>0,oe=f.transmission>0,se=Jt&&!!f.anisotropyMap,b=D&&!!f.clearcoatMap,v=D&&!!f.clearcoatNormalMap,L=D&&!!f.clearcoatRoughnessMap,K=Qt&&!!f.diffuseRoughnessMap,V=R&&!!f.iridescenceMap,te=R&&!!f.iridescenceThicknessMap,le=ge&&!!f.sheenColorMap,H=ge&&!!f.sheenRoughnessMap,J=!!f.specularMap,ce=!!f.specularColorMap,me=!!f.specularIntensityMap,C=oe&&!!f.transmissionMap,Q=oe&&!!f.thicknessMap,re=!!f.gradientMap,he=!!f.alphaMap,ve=f.alphaTest>0,ue=!!f.alphaHash,Se=!!f.extensions,j=hi;f.toneMapped&&(Ue===null||Ue.isXRRenderTarget===!0)&&(j=n.toneMapping);let Je=Fe?W.isCompressedCubeTexture?W.image[0].mipmaps:W.mipmaps:null,ke={shaderID:ie,shaderType:f.type,shaderName:f.name,vertexShader:Ze,fragmentShader:ee,defines:f.defines,customVertexShaderID:xe,customFragmentShaderID:Ie,isRawShaderMaterial:f.isRawShaderMaterial===!0,glslVersion:f.glslVersion,precision:q,batching:kt,batchingColor:kt&&U._colorsTexture!==null,instancing:Ge,instancingColor:Ge&&U.instanceColor!==null,instancingMorph:Ge&&U.morphTexture!==null,outputColorSpace:Ue===null?n.outputColorSpace:Ue.isXRRenderTarget===!0?Ue.texture.colorSpace:lt.workingColorSpace,alphaToCoverage:!!f.alphaToCoverage,map:Ee,matcap:Ke,envMap:ut,envMapMode:ut&&W.mapping,envMapPMREM:Fe,envMapMaxLod:Fe?Je.length-1:null,envMapSize:Fe?Je[0].width:null,aoMap:It,lightMap:vt,bumpMap:Kt,normalMap:et,displacementMap:jt,emissiveMap:Gt,normalMapObjectSpace:et&&f.normalMapType===sd,normalMapTangentSpace:et&&f.normalMapType===tu,packedNormalMap:et&&f.normalMapType===tu&&$v(f.normalMap.format),metalnessMap:Vt,roughnessMap:Ft,anisotropy:Jt,anisotropyMap:se,clearcoat:D,clearcoatMap:b,clearcoatNormalMap:v,clearcoatRoughnessMap:L,diffuseRoughness:Qt,diffuseRoughnessMap:K,dispersion:xt,retroreflection:pt,iridescence:R,iridescenceMap:V,iridescenceThicknessMap:te,sheen:ge,sheenColorMap:le,sheenRoughnessMap:H,specularMap:J,specularColorMap:ce,specularIntensityMap:me,transmission:oe,transmissionMap:C,thicknessMap:Q,gradientMap:re,opaque:f.transparent===!1&&f.blending===er&&f.alphaToCoverage===!1,alphaMap:he,alphaTest:ve,alphaHash:ue,combine:f.combine,mapUv:Ee&&m(f.map.channel),aoMapUv:It&&m(f.aoMap.channel),lightMapUv:vt&&m(f.lightMap.channel),bumpMapUv:Kt&&m(f.bumpMap.channel),normalMapUv:et&&m(f.normalMap.channel),displacementMapUv:jt&&m(f.displacementMap.channel),emissiveMapUv:Gt&&m(f.emissiveMap.channel),metalnessMapUv:Vt&&m(f.metalnessMap.channel),roughnessMapUv:Ft&&m(f.roughnessMap.channel),anisotropyMapUv:se&&m(f.anisotropyMap.channel),clearcoatMapUv:b&&m(f.clearcoatMap.channel),clearcoatNormalMapUv:v&&m(f.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:L&&m(f.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:K&&m(f.diffuseRoughnessMap.channel),iridescenceMapUv:V&&m(f.iridescenceMap.channel),iridescenceThicknessMapUv:te&&m(f.iridescenceThicknessMap.channel),sheenColorMapUv:le&&m(f.sheenColorMap.channel),sheenRoughnessMapUv:H&&m(f.sheenRoughnessMap.channel),specularMapUv:J&&m(f.specularMap.channel),specularColorMapUv:ce&&m(f.specularColorMap.channel),specularIntensityMapUv:me&&m(f.specularIntensityMap.channel),transmissionMapUv:C&&m(f.transmissionMap.channel),thicknessMapUv:Q&&m(f.thicknessMap.channel),alphaMapUv:he&&m(f.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(et||Jt),vertexNormals:!!G.attributes.normal,vertexColors:f.vertexColors,vertexAlphas:f.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!G.attributes.uv&&(Ee||he),fog:!!k,useFog:f.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:f.wireframe===!1&&(f.flatShading===!0||G.attributes.normal===void 0&&et===!1&&(f.isMeshLambertMaterial||f.isMeshPhongMaterial||f.isMeshStandardMaterial||f.isMeshPhysicalMaterial)),sizeAttenuation:f.sizeAttenuation===!0,logarithmicDepthBuffer:g,reversedDepthBuffer:we,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:fe,morphTextureStride:Ce,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:Y.filter(pe=>pe.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:f.dithering,shadowMapEnabled:n.shadowMap.enabled&&N.length>0,shadowMapType:n.shadowMap.type,toneMapping:j,decodeVideoTexture:Ee&&f.map.isVideoTexture===!0&&lt.getTransfer(f.map.colorSpace)===Tt,decodeVideoTextureEmissive:Gt&&f.emissiveMap.isVideoTexture===!0&&lt.getTransfer(f.emissiveMap.colorSpace)===Tt,premultipliedAlpha:f.premultipliedAlpha,doubleSided:f.side===Bn,flipSided:f.side===Mn,useDepthPacking:f.depthPacking>=0,depthPacking:f.depthPacking||0,index0AttributeName:f.index0AttributeName,extensionClipCullDistance:Se&&f.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&f.extensions.multiDraw===!0||kt)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:f.customProgramCacheKey()};return ke.vertexUv1s=l.has(1),ke.vertexUv2s=l.has(2),ke.vertexUv3s=l.has(3),l.clear(),ke}function _(f){let T=[];if(f.shaderID?T.push(f.shaderID):(T.push(f.customVertexShaderID),T.push(f.customFragmentShaderID)),f.defines!==void 0)for(let N in f.defines)T.push(N),T.push(f.defines[N]);return f.isRawShaderMaterial===!1&&(p(T,f),d(T,f)),T.push(f.customProgramCacheKey),T.join()}function p(f,T){f.push(T.precision),f.push(T.outputColorSpace),f.push(T.envMapMode),f.push(T.envMapPMREM),f.push(T.envMapMaxLod),f.push(T.envMapSize),f.push(T.mapUv),f.push(T.alphaMapUv),f.push(T.lightMapUv),f.push(T.aoMapUv),f.push(T.bumpMapUv),f.push(T.normalMapUv),f.push(T.displacementMapUv),f.push(T.emissiveMapUv),f.push(T.metalnessMapUv),f.push(T.roughnessMapUv),f.push(T.anisotropyMapUv),f.push(T.clearcoatMapUv),f.push(T.clearcoatNormalMapUv),f.push(T.clearcoatRoughnessMapUv),f.push(T.diffuseRoughnessMapUv),f.push(T.iridescenceMapUv),f.push(T.iridescenceThicknessMapUv),f.push(T.sheenColorMapUv),f.push(T.sheenRoughnessMapUv),f.push(T.specularMapUv),f.push(T.specularColorMapUv),f.push(T.specularIntensityMapUv),f.push(T.transmissionMapUv),f.push(T.thicknessMapUv),f.push(T.combine),f.push(T.fogExp2),f.push(T.sizeAttenuation),f.push(T.morphTargetsCount),f.push(T.numSunLights),f.push(T.numDirLights),f.push(T.numPointLights),f.push(T.numSpotLights),f.push(T.numSpotLightMaps),f.push(T.numHemiLights),f.push(T.numRectAreaLights),f.push(T.numSunLightShadows),f.push(T.numDirLightShadows),f.push(T.numPointLightShadows),f.push(T.numSpotLightShadows),f.push(T.numSpotLightShadowsWithMaps),f.push(T.numLightProbeGrids),f.push(T.shadowMapType),f.push(T.toneMapping),f.push(T.numClippingPlanes),f.push(T.numClipIntersection),f.push(T.depthPacking)}function d(f,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),f.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),f.push(a.mask)}function w(f){let T=h[f.type],N;if(T){let I=pi[T];N=yd.clone(I.uniforms)}else N=f.uniforms;return N}function M(f,T){let N=u.get(T);return N!==void 0?++N.usedTimes:(N=new Xv(n,T,f,s),c.push(N),u.set(T,N)),N}function A(f){if(--f.usedTimes===0){let T=c.indexOf(f);c[T]=c[c.length-1],c.pop(),u.delete(f.cacheKey),f.destroy()}}function E(f){o.remove(f)}function S(){o.dispose()}return{getParameters:y,getProgramCacheKey:_,getUniforms:w,acquireProgram:M,releaseProgram:A,releaseShaderCache:E,programs:c,dispose:S}}function Kv(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function jv(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Fd(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Od(){let n=[],e=0,t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(h){let m=0;return h.isInstancedMesh&&(m+=2),h.isSkinnedMesh&&(m+=1),m}function o(h,m,y,_,p,d){let w=n[e];return w===void 0?(w={id:h.id,object:h,geometry:m,material:y,materialVariant:a(h),groupOrder:_,renderOrder:h.renderOrder,z:p,group:d},n[e]=w):(w.id=h.id,w.object=h,w.geometry=m,w.material=y,w.materialVariant=a(h),w.groupOrder=_,w.renderOrder=h.renderOrder,w.z=p,w.group=d),e++,w}function l(h,m,y,_,p,d,w){w.reversedDepth===!0&&(p=-p);let M=o(h,m,y,_,p,d);y.transmission>0?i.push(M):y.transparent===!0?s.push(M):t.push(M)}function c(h,m,y,_,p,d){let w=o(h,m,y,_,p,d);y.transmission>0?i.unshift(w):y.transparent===!0?s.unshift(w):t.unshift(w)}function u(h,m){t.length>1&&t.sort(h||jv),i.length>1&&i.sort(m||Fd),s.length>1&&s.sort(m||Fd)}function g(){for(let h=e,m=n.length;h<m;h++){let y=n[h];if(y.id===null)break;y.id=null,y.object=null,y.geometry=null,y.material=null,y.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:g,sort:u}}function Zv(){let n=new WeakMap;function e(i,s){let r=n.get(i),a;return r===void 0?(a=new Od,n.set(i,[a])):s>=r.length?(a=new Od,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Qv(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new $,color:new Qe};break;case"SpotLight":t={position:new $,direction:new $,color:new Qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new $,color:new Qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new $,skyColor:new Qe,groundColor:new Qe};break;case"RectAreaLight":t={color:new Qe,position:new $,halfWidth:new $,halfHeight:new $};break}return n[e.id]=t,t}}}function ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ye,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var tx=0;function nx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function ix(n){let e=new Qv,t=ex(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new $,r=new Wt,a=new Wt;function o(c){let u=0,g=0,h=0,m=0,y=0,_=0,p=0,d=0,w=0,M=0,A=0,E=0,S=0,f=0,T=0,N=0;c.sort(nx);for(let U=0,Y=c.length;U<Y;U++){let k=c[U],G=k.color,Z=k.intensity,ne=k.distance,W=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===es?W=k.shadow.map.texture:W=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)u+=G.r*Z,g+=G.g*Z,h+=G.b*Z;else if(k.isSunLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,F=t.get(k);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[y]=F,i.sunShadowMap[y]=W;let fe=q.getViewportCount();for(let Ce=0;Ce<fe;Ce++)i.sunShadowMatrix[_+Ce]=q.getMatrix(Ce),i.sunShadowCascade[_+Ce]=q._cascadeData[Ce];_+=fe,y++}i.sun[m]=ie,m++}else if(k.isDirectionalLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,F=t.get(k);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.directionalShadow[p]=F,i.directionalShadowMap[p]=W,i.directionalShadowMatrix[p]=k.shadow.matrix,E++}i.directional[p]=ie,p++}else if(k.isSpotLight){let ie=e.get(k);ie.position.setFromMatrixPosition(k.matrixWorld),ie.color.copy(G).multiplyScalar(Z),ie.distance=ne,ie.coneCos=Math.cos(k.angle),ie.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),ie.decay=k.decay,i.spot[w]=ie;let q=k.shadow;if(k.map&&(i.spotLightMap[T]=k.map,T++,q.updateMatrices(k),k.castShadow&&N++),i.spotLightMatrix[w]=q.matrix,k.castShadow){let F=t.get(k);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,i.spotShadow[w]=F,i.spotShadowMap[w]=W,f++}w++}else if(k.isRectAreaLight){let ie=e.get(k);ie.color.copy(G).multiplyScalar(Z),ie.halfWidth.set(k.width*.5,0,0),ie.halfHeight.set(0,k.height*.5,0),i.rectArea[M]=ie,M++}else if(k.isPointLight){let ie=e.get(k);if(ie.color.copy(k.color).multiplyScalar(k.intensity),ie.distance=k.distance,ie.decay=k.decay,k.castShadow){let q=k.shadow,F=t.get(k);F.shadowIntensity=q.intensity,F.shadowBias=q.bias,F.shadowNormalBias=q.normalBias,F.shadowRadius=q.radius,F.shadowMapSize=q.mapSize,F.shadowCameraNear=q.camera.near,F.shadowCameraFar=q.camera.far,i.pointShadow[d]=F,i.pointShadowMap[d]=W,i.pointShadowMatrix[d]=k.shadow.matrix,S++}i.point[d]=ie,d++}else if(k.isHemisphereLight){let ie=e.get(k);ie.skyColor.copy(k.color).multiplyScalar(Z),ie.groundColor.copy(k.groundColor).multiplyScalar(Z),i.hemi[A]=ie,A++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Te.LTC_FLOAT_1,i.rectAreaLTC2=Te.LTC_FLOAT_2):(i.rectAreaLTC1=Te.LTC_HALF_1,i.rectAreaLTC2=Te.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=g,i.ambient[2]=h;let I=i.hash;(I.sunLength!==m||I.directionalLength!==p||I.pointLength!==d||I.spotLength!==w||I.rectAreaLength!==M||I.hemiLength!==A||I.numSunShadows!==y||I.numDirectionalShadows!==E||I.numPointShadows!==S||I.numSpotShadows!==f||I.numSpotMaps!==T)&&(i.sun.length=m,i.directional.length=p,i.spot.length=w,i.rectArea.length=M,i.point.length=d,i.hemi.length=A,i.sunShadow.length=y,i.sunShadowMap.length=y,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=S,i.pointShadowMap.length=S,i.pointShadowMatrix.length=S,i.spotShadow.length=f,i.spotShadowMap.length=f,i.spotLightMatrix.length=f+T-N,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=N,I.sunLength=m,I.directionalLength=p,I.pointLength=d,I.spotLength=w,I.rectAreaLength=M,I.hemiLength=A,I.numSunShadows=y,I.numDirectionalShadows=E,I.numPointShadows=S,I.numSpotShadows=f,I.numSpotMaps=T,i.version=tx++)}function l(c,u){let g=0,h=0,m=0,y=0,_=0,p=0,d=u.matrixWorldInverse;for(let w=0,M=c.length;w<M;w++){let A=c[w];if(A.isSunLight){let E=i.sun[g];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),g++}else if(A.isDirectionalLight){let E=i.directional[h];E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),h++}else if(A.isSpotLight){let E=i.spot[y];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),E.direction.setFromMatrixPosition(A.matrixWorld),s.setFromMatrixPosition(A.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(d),y++}else if(A.isRectAreaLight){let E=i.rectArea[_];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),a.identity(),r.copy(A.matrixWorld),r.premultiply(d),a.extractRotation(r),E.halfWidth.set(A.width*.5,0,0),E.halfHeight.set(0,A.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),_++}else if(A.isPointLight){let E=i.point[m];E.position.setFromMatrixPosition(A.matrixWorld),E.position.applyMatrix4(d),m++}else if(A.isHemisphereLight){let E=i.hemi[p];E.direction.setFromMatrixPosition(A.matrixWorld),E.direction.transformDirection(d),p++}}}return{setup:o,setupView:l,state:i}}function Bd(n){let e=new ix(n),t=[],i=[],s=[];function r(g){u.camera=g,t.length=0,i.length=0,s.length=0}function a(g){g.isLightProbeGrid?s.push(g):t.push(g)}function o(g){i.push(g)}function l(){e.setup(t),s.sort((g,h)=>g.priority-h.priority||g.id-h.id)}function c(g){e.setupView(t,g)}let u={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:u,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function sx(n){let e=new WeakMap;function t(s,r=0){let a=e.get(s),o;return a===void 0?(o=new Bd(n),e.set(s,[o])):r>=a.length?(o=new Bd(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}var rx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ax=`uniform sampler2D shadow_pass;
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
}`,ox=[new $(1,0,0),new $(-1,0,0),new $(0,1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1)],lx=[new $(0,-1,0),new $(0,-1,0),new $(0,0,1),new $(0,0,-1),new $(0,-1,0),new $(0,-1,0)],zd=new Wt,oa=new $,vu=new $;function cx(n,e,t){let i=new gs,s=new Ye,r=new Ye,a=new Nt,o=new wo,l=new So,c={},u=t.maxTextureSize,g={[Zi]:Mn,[Mn]:Zi,[Bn]:Bn},h=new On({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ye},radius:{value:4}},vertexShader:rx,fragmentShader:ax}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let y=new Sn;y.setAttribute("position",new qt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new rn(y,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Kr;let d=this.type;this.render=function(S,f,T){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||S.length===0)return;this.type===Fh&&(Xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Kr);let N=n.getRenderTarget(),I=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),Y=n.state;Y.setBlending(ys),Y.buffers.depth.getReversed()===!0?Y.buffers.color.setClear(0,0,0,0):Y.buffers.color.setClear(1,1,1,1),Y.buffers.depth.setTest(!0),Y.setScissorTest(!1);let k=d!==this.type;k&&f.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(Z=>Z.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,Z=S.length;G<Z;G++){let ne=S[G],W=ne.shadow;if(W===void 0){Xe("WebGLShadowMap:",ne,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let ie=W.getFrameExtents();s.multiply(ie),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/ie.x),s.x=r.x*ie.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/ie.y),s.y=r.y*ie.y,W.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(W.camera._reversedDepth=q,W.map===null||k===!0){if(W.map!==null&&(W.map.depthTexture!==null&&(W.map.depthTexture.dispose(),W.map.depthTexture=null),W.map.dispose()),this.type===Qs){if(ne.isPointLight){Xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}W.map=new _n(s.x,s.y,{format:es,type:Zn,minFilter:wn,magFilter:wn,generateMipmaps:!1}),W.map.texture.name=ne.name+".shadowMap",W.map.depthTexture=new Li(s.x,s.y,zn),W.map.depthTexture.name=ne.name+".shadowMapDepth",W.map.depthTexture.format=oi,W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xt,W.map.depthTexture.magFilter=Xt}else ne.isPointLight?(W.map=new ca(s.x),W.map.depthTexture=new Xr(s.x,jn)):(W.map=new _n(s.x,s.y),W.map.depthTexture=new Li(s.x,s.y,jn)),W.map.depthTexture.name=ne.name+".shadowMap",W.map.depthTexture.format=oi,this.type===Kr?(W.map.depthTexture.compareFunction=q?iu:nu,W.map.depthTexture.minFilter=wn,W.map.depthTexture.magFilter=wn):(W.map.depthTexture.compareFunction=null,W.map.depthTexture.minFilter=Xt,W.map.depthTexture.magFilter=Xt);W.camera.updateProjectionMatrix()}W.map.isWebGLCubeRenderTarget!==!0&&(W.map.width!==s.x||W.map.height!==s.y)&&W.map.setSize(s.x,s.y);let F=W.map.isWebGLCubeRenderTarget?6:W.getViewportCount();ne.isPointLight!==!0&&W.updateMatrices(ne,T);let fe=(W.camera.layers.mask&4294967294)!==0?W.camera.layers:T.layers;for(let Ce=0;Ce<F;Ce++){let Ze=W.getCamera(Ce);if(ne.isPointLight){let ee=W.camera,xe=W.matrix,Ie=ne.distance||ee.far;Ie!==ee.far&&(ee.far=Ie,ee.updateProjectionMatrix()),oa.setFromMatrixPosition(ne.matrixWorld),ee.position.copy(oa),vu.copy(ee.position),vu.add(ox[Ce]),ee.up.copy(lx[Ce]),ee.lookAt(vu),ee.updateMatrixWorld(),xe.makeTranslation(-oa.x,-oa.y,-oa.z),zd.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),W._frustum.setFromProjectionMatrix(zd,ee.coordinateSystem,ee.reversedDepth)}if(W.map.isWebGLCubeRenderTarget)n.setRenderTarget(W.map,Ce),n.clear();else{Ce===0&&(n.setRenderTarget(W.map),n.clear());let ee=W.getViewport(Ce);a.set(r.x*ee.x,r.y*ee.y,r.x*ee.z,r.y*ee.w),Y.viewport(a)}i=W.getFrustum(Ce),A(f,T,Ze,ne,fe,this.type)}W.isPointLightShadow!==!0&&this.type===Qs&&w(W,T),W.needsUpdate=!1}d=this.type,p.needsUpdate=!1,n.setRenderTarget(N,I,U)};function w(S,f){let T=e.update(_);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,m.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),S.mapPass===null?S.mapPass=new _n(s.x,s.y,{format:es,type:Zn}):(S.mapPass.width!==S.map.width||S.mapPass.height!==S.map.height)&&S.mapPass.setSize(S.map.width,S.map.height),h.uniforms.shadow_pass.value=S.map.depthTexture,h.uniforms.resolution.value.set(S.map.width,S.map.height),h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(f,null,T,h,_,null),m.uniforms.shadow_pass.value=S.mapPass.texture,m.uniforms.resolution.value.set(S.map.width,S.map.height),m.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(f,null,T,m,_,null)}function M(S,f,T,N){let I=null,U=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(U!==void 0)I=U;else if(I=T.isPointLight===!0?l:o,n.localClippingEnabled&&f.clipShadows===!0&&Array.isArray(f.clippingPlanes)&&f.clippingPlanes.length!==0||f.displacementMap&&f.displacementScale!==0||f.alphaMap&&f.alphaTest>0||f.map&&f.alphaTest>0||f.alphaToCoverage===!0){let Y=I.uuid,k=f.uuid,G=c[Y];G===void 0&&(G={},c[Y]=G);let Z=G[k];Z===void 0&&(Z=I.clone(),G[k]=Z,f.addEventListener("dispose",E)),I=Z}if(I.visible=f.visible,I.wireframe=f.wireframe,N===Qs?I.side=f.shadowSide!==null?f.shadowSide:f.side:I.side=f.shadowSide!==null?f.shadowSide:g[f.side],I.alphaMap=f.alphaMap,I.alphaTest=f.alphaToCoverage===!0?.5:f.alphaTest,I.map=f.map,I.clipShadows=f.clipShadows,I.clippingPlanes=f.clippingPlanes,I.clipIntersection=f.clipIntersection,I.displacementMap=f.displacementMap,I.displacementScale=f.displacementScale,I.displacementBias=f.displacementBias,I.wireframeLinewidth=f.wireframeLinewidth,I.linewidth=f.linewidth,T.isPointLight===!0&&I.isMeshDistanceMaterial===!0){let Y=n.properties.get(I);Y.light=T}return I}function A(S,f,T,N,I,U){if(S.visible===!1)return;if(S.layers.test(I)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&U===Qs)&&(!S.frustumCulled||S.intersectsFrustum(i))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let G=e.update(S),Z=S.material;if(Array.isArray(Z)){let ne=G.groups;for(let W=0,ie=ne.length;W<ie;W++){let q=ne[W],F=Z[q.materialIndex];if(F&&F.visible){let fe=M(S,F,N,U);S.onBeforeShadow(n,S,f,T,G,fe,q),n.renderBufferDirect(T,null,G,fe,S,q),S.onAfterShadow(n,S,f,T,G,fe,q)}}}else if(Z.visible){let ne=M(S,Z,N,U);S.onBeforeShadow(n,S,f,T,G,ne,null),n.renderBufferDirect(T,null,G,ne,S,null),S.onAfterShadow(n,S,f,T,G,ne,null)}}let k=S.children;for(let G=0,Z=k.length;G<Z;G++)A(k[G],f,T,N,I,U)}function E(S){S.target.removeEventListener("dispose",E);for(let T in c){let N=c[T],I=S.target.uuid;I in N&&(N[I].dispose(),delete N[I])}}}function ux(n,e){function t(){let C=!1,Q=new Nt,re=null,he=new Nt(0,0,0,0);return{setMask:function(ve){re!==ve&&!C&&(n.colorMask(ve,ve,ve,ve),re=ve)},setLocked:function(ve){C=ve},setClear:function(ve,ue,Se,j,Je){Je===!0&&(ve*=j,ue*=j,Se*=j),Q.set(ve,ue,Se,j),he.equals(Q)===!1&&(n.clearColor(ve,ue,Se,j),he.copy(Q))},reset:function(){C=!1,re=null,he.set(-1,0,0,0)}}}function i(){let C=!1,Q=!1,re=null,he=null,ve=null;return{setReversed:function(ue){if(Q!==ue){let Se=e.get("EXT_clip_control");ue?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),Q=ue;let j=ve;ve=null,this.setClear(j)}},getReversed:function(){return Q},setTest:function(ue){ue?we(n.DEPTH_TEST):Ge(n.DEPTH_TEST)},setMask:function(ue){re!==ue&&!C&&(n.depthMask(ue),re=ue)},setFunc:function(ue){if(Q&&(ue=md[ue]),he!==ue){switch(ue){case no:n.depthFunc(n.NEVER);break;case io:n.depthFunc(n.ALWAYS);break;case so:n.depthFunc(n.LESS);break;case Ys:n.depthFunc(n.LEQUAL);break;case ro:n.depthFunc(n.EQUAL);break;case ao:n.depthFunc(n.GEQUAL);break;case oo:n.depthFunc(n.GREATER);break;case lo:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}he=ue}},setLocked:function(ue){C=ue},setClear:function(ue){ve!==ue&&(ve=ue,Q&&(ue=1-ue),n.clearDepth(ue))},reset:function(){C=!1,re=null,he=null,ve=null,Q=!1}}}function s(){let C=!1,Q=null,re=null,he=null,ve=null,ue=null,Se=null,j=null,Je=null;return{setTest:function(ke){C||(ke?we(n.STENCIL_TEST):Ge(n.STENCIL_TEST))},setMask:function(ke){Q!==ke&&!C&&(n.stencilMask(ke),Q=ke)},setFunc:function(ke,pe,je){(re!==ke||he!==pe||ve!==je)&&(n.stencilFunc(ke,pe,je),re=ke,he=pe,ve=je)},setOp:function(ke,pe,je){(ue!==ke||Se!==pe||j!==je)&&(n.stencilOp(ke,pe,je),ue=ke,Se=pe,j=je)},setLocked:function(ke){C=ke},setClear:function(ke){Je!==ke&&(n.clearStencil(ke),Je=ke)},reset:function(){C=!1,Q=null,re=null,he=null,ve=null,ue=null,Se=null,j=null,Je=null}}}let r=new t,a=new i,o=new s,l={},c=new WeakMap,u={},g={},h={},m=new WeakMap,y=[],_=null,p=!1,d=null,w=null,M=null,A=null,E=null,S=null,f=null,T=new Qe(0,0,0),N=0,I=!1,U=null,Y=null,k=null,G=null,Z=null,ne=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,ie=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),W=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),W=ie>=2);let F=null,fe={},Ce=n.getParameter(n.SCISSOR_BOX),Ze=n.getParameter(n.VIEWPORT),ee=new Nt().fromArray(Ce),xe=new Nt().fromArray(Ze);function Ie(C,Q,re,he){let ve=new Uint8Array(4),ue=n.createTexture();n.bindTexture(C,ue),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<re;Se++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Q,0,n.RGBA,1,1,he,0,n.RGBA,n.UNSIGNED_BYTE,ve):n.texImage2D(Q+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ve);return ue}let Ue={};Ue[n.TEXTURE_2D]=Ie(n.TEXTURE_2D,n.TEXTURE_2D,1),Ue[n.TEXTURE_CUBE_MAP]=Ie(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ue[n.TEXTURE_2D_ARRAY]=Ie(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Ue[n.TEXTURE_3D]=Ie(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),we(n.DEPTH_TEST),a.setFunc(Ys),et(!1),jt(kc),we(n.CULL_FACE),vt(ys);function we(C){u[C]!==!0&&(n.enable(C),u[C]=!0)}function Ge(C){u[C]!==!1&&(n.disable(C),u[C]=!1)}function kt(C,Q){return C===n.FRAMEBUFFER?h[n.DRAW_FRAMEBUFFER]===Q&&h[n.READ_FRAMEBUFFER]===Q?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Q),h[n.DRAW_FRAMEBUFFER]=Q,h[n.READ_FRAMEBUFFER]=Q,!0):h[C]===Q?!1:(n.bindFramebuffer(C,Q),h[C]=Q,!0)}function Ee(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),h[C]||null}function Ke(C,Q){let re=y,he=!1;if(C){re=m.get(Q),re===void 0&&(re=[],m.set(Q,re));let ve=C.textures;if(re.length!==ve.length||re[0]!==n.COLOR_ATTACHMENT0){for(let ue=0,Se=ve.length;ue<Se;ue++)re[ue]=n.COLOR_ATTACHMENT0+ue;re.length=ve.length,he=!0}}else re[0]!==n.BACK&&(re[0]=n.BACK,he=!0);he&&n.drawBuffers(re)}function ut(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let Fe={[vs]:n.FUNC_ADD,[Oh]:n.FUNC_SUBTRACT,[Bh]:n.FUNC_REVERSE_SUBTRACT};Fe[zh]=n.MIN,Fe[Gh]=n.MAX;let It={[Vh]:n.ZERO,[Oo]:n.ONE,[Hh]:n.SRC_COLOR,[Fc]:n.SRC_ALPHA,[Jh]:n.SRC_ALPHA_SATURATE,[Yh]:n.DST_COLOR,[qh]:n.DST_ALPHA,[Wh]:n.ONE_MINUS_SRC_COLOR,[jr]:n.ONE_MINUS_SRC_ALPHA,[$h]:n.ONE_MINUS_DST_COLOR,[Xh]:n.ONE_MINUS_DST_ALPHA,[Kh]:n.CONSTANT_COLOR,[jh]:n.ONE_MINUS_CONSTANT_COLOR,[Zh]:n.CONSTANT_ALPHA,[Qh]:n.ONE_MINUS_CONSTANT_ALPHA};function vt(C,Q,re,he,ve,ue,Se,j,Je,ke){if(C===ys){p===!0&&(Ge(n.BLEND),p=!1);return}if(p===!1&&(we(n.BLEND),p=!0),C!==Fo){if(C!==d||ke!==I){if((w!==vs||E!==vs)&&(n.blendEquation(n.FUNC_ADD),w=vs,E=vs),ke)switch(C){case er:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFunc(n.ONE,n.ONE);break;case Nc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Uc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:We("WebGLState: Invalid blending: ",C);break}else switch(C){case er:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Dc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Nc:We("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Uc:We("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:We("WebGLState: Invalid blending: ",C);break}M=null,A=null,S=null,f=null,T.set(0,0,0),N=0,d=C,I=ke}return}ve=ve||Q,ue=ue||re,Se=Se||he,(Q!==w||ve!==E)&&(n.blendEquationSeparate(Fe[Q],Fe[ve]),w=Q,E=ve),(re!==M||he!==A||ue!==S||Se!==f)&&(n.blendFuncSeparate(It[re],It[he],It[ue],It[Se]),M=re,A=he,S=ue,f=Se),(j.equals(T)===!1||Je!==N)&&(n.blendColor(j.r,j.g,j.b,Je),T.copy(j),N=Je),d=C,I=!1}function Kt(C,Q){C.side===Bn?Ge(n.CULL_FACE):we(n.CULL_FACE);let re=C.side===Mn;Q&&(re=!re),et(re),C.blending===er&&C.transparent===!1?vt(ys):vt(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let he=C.stencilWrite;o.setTest(he),he&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Vt(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?we(n.SAMPLE_ALPHA_TO_COVERAGE):Ge(n.SAMPLE_ALPHA_TO_COVERAGE)}function et(C){U!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),U=C)}function jt(C){C!==Nh?(we(n.CULL_FACE),C!==Y&&(C===kc?n.cullFace(n.BACK):C===Uh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ge(n.CULL_FACE),Y=C}function Gt(C){C!==k&&(W&&n.lineWidth(C),k=C)}function Vt(C,Q,re){C?(we(n.POLYGON_OFFSET_FILL),(G!==Q||Z!==re)&&(G=Q,Z=re,a.getReversed()&&(Q=-Q,re=-re),n.polygonOffset(Q,re))):Ge(n.POLYGON_OFFSET_FILL)}function Ft(C){C?we(n.SCISSOR_TEST):Ge(n.SCISSOR_TEST)}function Jt(C){C===void 0&&(C=n.TEXTURE0+ne-1),F!==C&&(n.activeTexture(C),F=C)}function D(C,Q,re){re===void 0&&(F===null?re=n.TEXTURE0+ne-1:re=F);let he=fe[re];he===void 0&&(he={type:void 0,texture:void 0},fe[re]=he),(he.type!==C||he.texture!==Q)&&(F!==re&&(n.activeTexture(re),F=re),n.bindTexture(C,Q||Ue[C]),he.type=C,he.texture=Q)}function Qt(){let C=fe[F];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function xt(){try{n.compressedTexImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function pt(){try{n.compressedTexImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function R(){try{n.texSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function ge(){try{n.texSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function oe(){try{n.compressedTexSubImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function se(){try{n.compressedTexSubImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function b(){try{n.texStorage2D(...arguments)}catch(C){We("WebGLState:",C)}}function v(){try{n.texStorage3D(...arguments)}catch(C){We("WebGLState:",C)}}function L(){try{n.texImage2D(...arguments)}catch(C){We("WebGLState:",C)}}function K(){try{n.texImage3D(...arguments)}catch(C){We("WebGLState:",C)}}function V(C){return g[C]!==void 0?g[C]:n.getParameter(C)}function te(C,Q){g[C]!==Q&&(n.pixelStorei(C,Q),g[C]=Q)}function le(C){ee.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),ee.copy(C))}function H(C){xe.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),xe.copy(C))}function J(C,Q){let re=c.get(Q);re===void 0&&(re=new WeakMap,c.set(Q,re));let he=re.get(C);he===void 0&&(he=n.getUniformBlockIndex(Q,C.name),n.uniformBlockBinding(Q,he,he),re.set(C,he))}function ce(C,Q,re){let ve=c.get(Q).get(C);l[ve]!==re&&(n.bindBufferBase(n.UNIFORM_BUFFER,ve,re),l[ve]=re)}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},g={},F=null,fe={},h={},l={},m=new WeakMap,y=[],_=null,p=!1,d=null,w=null,M=null,A=null,E=null,S=null,f=null,T=new Qe(0,0,0),N=0,I=!1,U=null,Y=null,k=null,G=null,Z=null,ee.set(0,0,n.canvas.width,n.canvas.height),xe.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:we,disable:Ge,bindFramebuffer:kt,getBoundFramebuffer:Ee,drawBuffers:Ke,useProgram:ut,setBlending:vt,setMaterial:Kt,setFlipSided:et,setCullFace:jt,setLineWidth:Gt,setPolygonOffset:Vt,setScissorTest:Ft,activeTexture:Jt,bindTexture:D,unbindTexture:Qt,compressedTexImage2D:xt,compressedTexImage3D:pt,texImage2D:L,texImage3D:K,pixelStorei:te,getParameter:V,updateUBOMapping:J,uniformBlockBinding:ce,texStorage2D:b,texStorage3D:v,texSubImage2D:R,texSubImage3D:ge,compressedTexSubImage2D:oe,compressedTexSubImage3D:se,scissor:le,viewport:H,reset:me}}function hx(n,e,t,i,s,r,a){let o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ye,u=new WeakMap,g=new Set,h,m=new WeakMap,y=new Set,_=new FinalizationRegistry(b=>y.delete(b)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(b,v){return p?new OffscreenCanvas(b,v):Fr("canvas")}function w(b,v,L){let K=1,V=se(b);if((V.width>L||V.height>L)&&(K=L/Math.max(V.width,V.height)),K<1)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap||typeof VideoFrame<"u"&&b instanceof VideoFrame){let te=Math.floor(K*V.width),le=Math.floor(K*V.height);h===void 0&&(h=d(te,le));let H=v?d(te,le):h;return H.width=te,H.height=le,H.getContext("2d").drawImage(b,0,0,te,le),Xe("WebGLRenderer: Texture has been resized from ("+V.width+"x"+V.height+") to ("+te+"x"+le+")."),H}else return"data"in b&&Xe("WebGLRenderer: Image in DataTexture is too big ("+V.width+"x"+V.height+")."),b;return b}function M(b){return b.type===zn&&(e.has("OES_texture_float_linear")===!1||e.has("EXT_color_buffer_float")===!1)?!1:b.generateMipmaps}function A(b){n.generateMipmap(b)}function E(b){return b.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?n.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(b,v,L,K,V,te=!1){if(b!==null){if(n[b]!==void 0)return n[b];Xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let le;K&&(le=e.get("EXT_texture_norm16"),le||Xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let H=v;if(v===n.RED&&(L===n.FLOAT&&(H=n.R32F),L===n.HALF_FLOAT&&(H=n.R16F),L===n.UNSIGNED_BYTE&&(H=n.R8),L===n.UNSIGNED_SHORT&&le&&(H=le.R16_EXT),L===n.SHORT&&le&&(H=le.R16_SNORM_EXT)),v===n.RED_INTEGER&&(L===n.UNSIGNED_BYTE&&(H=n.R8UI),L===n.UNSIGNED_SHORT&&(H=n.R16UI),L===n.UNSIGNED_INT&&(H=n.R32UI),L===n.BYTE&&(H=n.R8I),L===n.SHORT&&(H=n.R16I),L===n.INT&&(H=n.R32I)),v===n.RG&&(L===n.FLOAT&&(H=n.RG32F),L===n.HALF_FLOAT&&(H=n.RG16F),L===n.UNSIGNED_BYTE&&(H=n.RG8),L===n.UNSIGNED_SHORT&&le&&(H=le.RG16_EXT),L===n.SHORT&&le&&(H=le.RG16_SNORM_EXT)),v===n.RG_INTEGER&&(L===n.UNSIGNED_BYTE&&(H=n.RG8UI),L===n.UNSIGNED_SHORT&&(H=n.RG16UI),L===n.UNSIGNED_INT&&(H=n.RG32UI),L===n.BYTE&&(H=n.RG8I),L===n.SHORT&&(H=n.RG16I),L===n.INT&&(H=n.RG32I)),v===n.RGB_INTEGER&&(L===n.UNSIGNED_BYTE&&(H=n.RGB8UI),L===n.UNSIGNED_SHORT&&(H=n.RGB16UI),L===n.UNSIGNED_INT&&(H=n.RGB32UI),L===n.BYTE&&(H=n.RGB8I),L===n.SHORT&&(H=n.RGB16I),L===n.INT&&(H=n.RGB32I)),v===n.RGBA_INTEGER&&(L===n.UNSIGNED_BYTE&&(H=n.RGBA8UI),L===n.UNSIGNED_SHORT&&(H=n.RGBA16UI),L===n.UNSIGNED_INT&&(H=n.RGBA32UI),L===n.BYTE&&(H=n.RGBA8I),L===n.SHORT&&(H=n.RGBA16I),L===n.INT&&(H=n.RGBA32I)),v===n.RGB&&(L===n.UNSIGNED_SHORT&&le&&(H=le.RGB16_EXT),L===n.SHORT&&le&&(H=le.RGB16_SNORM_EXT),L===n.UNSIGNED_INT_5_9_9_9_REV&&(H=n.RGB9_E5),L===n.UNSIGNED_INT_10F_11F_11F_REV&&(H=n.R11F_G11F_B10F)),v===n.RGBA){let J=te?Nr:lt.getTransfer(V);L===n.FLOAT&&(H=n.RGBA32F),L===n.HALF_FLOAT&&(H=n.RGBA16F),L===n.UNSIGNED_BYTE&&(H=J===Tt?n.SRGB8_ALPHA8:n.RGBA8),L===n.UNSIGNED_SHORT&&le&&(H=le.RGBA16_EXT),L===n.SHORT&&le&&(H=le.RGBA16_SNORM_EXT),L===n.UNSIGNED_SHORT_4_4_4_4&&(H=n.RGBA4),L===n.UNSIGNED_SHORT_5_5_5_1&&(H=n.RGB5_A1)}return(H===n.R16F||H===n.R32F||H===n.RG16F||H===n.RG32F||H===n.RGBA16F||H===n.RGBA32F)&&e.get("EXT_color_buffer_float"),H}function f(b,v){let L;return b?v===null||v===jn||v===xs?L=n.DEPTH24_STENCIL8:v===zn?L=n.DEPTH32F_STENCIL8:v===tr&&(L=n.DEPTH24_STENCIL8,Xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):v===null||v===jn||v===xs?L=n.DEPTH_COMPONENT24:v===zn?L=n.DEPTH_COMPONENT32F:v===tr&&(L=n.DEPTH_COMPONENT16),L}function T(b,v){return M(b)===!0||b.isFramebufferTexture&&b.minFilter!==Xt&&b.minFilter!==wn?Math.log2(Math.max(v.width,v.height))+1:b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?v.mipmaps.length:1}function N(b){let v=new WeakRef(b);i.get(b).__ref=v,y.add(v),_.register(b,v,v)}function I(b){let v=i.get(b).__ref;v!==void 0&&(y.delete(v),_.unregister(v))}function U(b){k(b.target)}function Y(b){G(b.target)}function k(b){b.removeEventListener("dispose",U),I(b),ne(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&g.delete(b)}function G(b){b.removeEventListener("dispose",Y),I(b),ie(b)}function Z(){for(let b of y){let v=b.deref();v!==void 0&&(v.isRenderTarget===!0?G(v):k(v))}y.clear(),g.clear()}function ne(b){let v=i.get(b);if(v.__webglInit===void 0)return;let L=b.source,K=m.get(L);if(K){let V=K[v.__cacheKey];V.usedTimes--,V.usedTimes===0&&W(b),Object.keys(K).length===0&&m.delete(L)}i.remove(b)}function W(b){let v=i.get(b);n.deleteTexture(v.__webglTexture);let L=b.source,K=m.get(L);delete K[v.__cacheKey],a.memory.textures--}function ie(b){let v=i.get(b);v.__depthDisposeCallback&&v.__depthDisposeCallback();let L=b.depthTexture;if(L&&L.renderTarget===b&&k(L),b.isWebGLCubeRenderTarget)for(let V=0;V<6;V++){if(Array.isArray(v.__webglFramebuffer[V]))for(let te=0;te<v.__webglFramebuffer[V].length;te++)n.deleteFramebuffer(v.__webglFramebuffer[V][te]);else n.deleteFramebuffer(v.__webglFramebuffer[V]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[V])}else{if(Array.isArray(v.__webglFramebuffer))for(let V=0;V<v.__webglFramebuffer.length;V++)n.deleteFramebuffer(v.__webglFramebuffer[V]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let V=0;V<v.__webglColorRenderbuffer.length;V++)v.__webglColorRenderbuffer[V]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[V]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let K=b.textures;for(let V=0,te=K.length;V<te;V++){let le=i.get(K[V]);le.__webglTexture&&(n.deleteTexture(le.__webglTexture),a.memory.textures--),i.remove(K[V])}i.remove(b)}let q=0;function F(){q=0}function fe(){return q}function Ce(b){q=b}function Ze(){let b=q;return b>=s.maxTextures&&Xe("WebGLTextures: Trying to use "+(b+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,b}function ee(b){let v=[];return v.push(b.wrapS),v.push(b.wrapT),v.push(b.wrapR||0),v.push(b.magFilter),v.push(b.minFilter),v.push(b.anisotropy),v.push(b.internalFormat),v.push(b.format),v.push(b.type),v.push(b.generateMipmaps),v.push(b.mipmapsAutoUpdate),v.push(b.premultiplyAlpha),v.push(b.flipY),v.push(b.unpackAlignment),v.push(b.colorSpace),v.join()}function xe(b,v){let L=i.get(b);if(b.isVideoTexture&&ge(b),b.isRenderTargetTexture===!1&&b.isExternalTexture!==!0&&b.version>0&&L.__version!==b.version){let K=b.image;if(K===null)Xe("WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)Xe("WebGLRenderer: Texture marked for update but image is incomplete");else{vt(L,b,v);return}}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,L.__webglTexture,n.TEXTURE0+v)}function Ie(b,v){let L=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){vt(L,b,v);return}else b.isExternalTexture&&(L.__webglTexture=b.sourceTexture?b.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,L.__webglTexture,n.TEXTURE0+v)}function Ue(b,v){let L=i.get(b);if(b.isRenderTargetTexture===!1&&b.version>0&&L.__version!==b.version){vt(L,b,v);return}t.bindTexture(n.TEXTURE_3D,L.__webglTexture,n.TEXTURE0+v)}function we(b,v){let L=i.get(b);if(b.version>0&&L.__version!==b.version){Kt(L,b,v);return}t.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+v)}let Ge={[co]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[uo]:n.MIRRORED_REPEAT},kt={[Xt]:n.NEAREST,[Bo]:n.NEAREST_MIPMAP_NEAREST,[Yc]:n.NEAREST_MIPMAP_LINEAR,[wn]:n.LINEAR,[nd]:n.LINEAR_MIPMAP_NEAREST,[Di]:n.LINEAR_MIPMAP_LINEAR},Ee={[ad]:n.NEVER,[su]:n.ALWAYS,[od]:n.LESS,[nu]:n.LEQUAL,[ld]:n.EQUAL,[iu]:n.GEQUAL,[cd]:n.GREATER,[ud]:n.NOTEQUAL};function Ke(b,v){let L=v.magFilter,K=v.minFilter;if(v.type===zn&&v.format!==oi&&v.format!==di&&e.has("OES_texture_float_linear")===!1&&((L!==Xt||K!==Xt&&K!==Bo)&&ai("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),L=Xt,K=K!==Xt&&K!==wn&&v.mipmaps.length>0?Bo:Xt),n.texParameteri(b,n.TEXTURE_WRAP_S,Ge[v.wrapS]),n.texParameteri(b,n.TEXTURE_WRAP_T,Ge[v.wrapT]),(b===n.TEXTURE_3D||b===n.TEXTURE_2D_ARRAY)&&n.texParameteri(b,n.TEXTURE_WRAP_R,Ge[v.wrapR]),n.texParameteri(b,n.TEXTURE_MAG_FILTER,kt[L]),n.texParameteri(b,n.TEXTURE_MIN_FILTER,kt[K]),v.compareFunction&&(n.texParameteri(b,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(b,n.TEXTURE_COMPARE_FUNC,Ee[v.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xt||v.minFilter!==Yc&&v.minFilter!==Di||v.type===zn&&e.has("OES_texture_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(b,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ut(b,v){let L=!1;b.__webglInit===void 0&&(b.__webglInit=!0,v.addEventListener("dispose",U),N(v));let K=v.source,V=m.get(K);V===void 0&&(V={},m.set(K,V));let te=ee(v);if(te!==b.__cacheKey){V[te]===void 0&&(V[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,L=!0),V[te].usedTimes++;let le=V[b.__cacheKey];le!==void 0&&(V[b.__cacheKey].usedTimes--,le.usedTimes===0&&W(v)),b.__cacheKey=te,b.__webglTexture=V[te].texture}return L}function Fe(b,v,L){return Math.floor(Math.floor(b/L)/v)}function It(b,v,L,K){let te=b.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,v.width,v.height,L,K,v.data);else{te.sort((me,C)=>me.start-C.start);let le=0;for(let me=1;me<te.length;me++){let C=te[le],Q=te[me],re=C.start+C.count,he=Fe(Q.start,v.width,4),ve=Fe(C.start,v.width,4);Q.start<=re+1&&he===ve&&Fe(Q.start+Q.count-1,v.width,4)===he?C.count=Math.max(C.count,Q.start+Q.count-C.start):(++le,te[le]=Q)}te.length=le+1;let H=t.getParameter(n.UNPACK_ROW_LENGTH),J=t.getParameter(n.UNPACK_SKIP_PIXELS),ce=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,v.width);for(let me=0,C=te.length;me<C;me++){let Q=te[me],re=Math.floor(Q.start/4),he=Math.ceil(Q.count/4),ve=re%v.width,ue=Math.floor(re/v.width),Se=he,j=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ve),t.pixelStorei(n.UNPACK_SKIP_ROWS,ue),t.texSubImage2D(n.TEXTURE_2D,0,ve,ue,Se,j,L,K,v.data)}b.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,H),t.pixelStorei(n.UNPACK_SKIP_PIXELS,J),t.pixelStorei(n.UNPACK_SKIP_ROWS,ce)}}function vt(b,v,L){let K=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(K=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(K=n.TEXTURE_3D);let V=ut(b,v),te=v.source;t.bindTexture(K,b.__webglTexture,n.TEXTURE0+L);let le=i.get(te);if(te.version!==le.__version||V===!0){if(t.activeTexture(n.TEXTURE0+L),(typeof ImageBitmap<"u"&&v.image instanceof ImageBitmap)===!1){let j=lt.getPrimaries(lt.workingColorSpace),Je=v.colorSpace===ei?null:lt.getPrimaries(v.colorSpace),ke=v.colorSpace===ei||j===Je?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ke)}t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment);let J=w(v.image,!1,s.maxTextureSize);J=oe(v,J);let ce=r.convert(v.format,v.colorSpace),me=r.convert(v.type),C=S(v.internalFormat,ce,me,v.normalized,v.colorSpace,v.isVideoTexture);Ke(K,v);let Q,re=v.mipmaps,he=v.isVideoTexture!==!0,ve=le.__version===void 0||V===!0,ue=te.dataReady,Se=T(v,J);if(v.isDepthTexture)C=f(v.format===di,v.type),ve&&(he?t.texStorage2D(n.TEXTURE_2D,1,C,J.width,J.height):t.texImage2D(n.TEXTURE_2D,0,C,J.width,J.height,0,ce,me,null));else if(v.isDataTexture)if(re.length>0){he&&ve&&t.texStorage2D(n.TEXTURE_2D,Se,C,re[0].width,re[0].height);for(let j=0,Je=re.length;j<Je;j++)Q=re[j],he?ue&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Q.width,Q.height,ce,me,Q.data):t.texImage2D(n.TEXTURE_2D,j,C,Q.width,Q.height,0,ce,me,Q.data);v.generateMipmaps=!1}else he?(ve&&t.texStorage2D(n.TEXTURE_2D,Se,C,J.width,J.height),ue&&It(v,J,ce,me)):t.texImage2D(n.TEXTURE_2D,0,C,J.width,J.height,0,ce,me,J.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){he&&ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,C,re[0].width,re[0].height,J.depth);for(let j=0,Je=re.length;j<Je;j++)if(Q=re[j],v.format!==Qn)if(ce!==null)if(he){if(ue)if(v.layerUpdates.size>0){let ke=hu(Q.width,Q.height,v.format,v.type);for(let pe of v.layerUpdates){let je=Q.data.subarray(pe*ke/Q.data.BYTES_PER_ELEMENT,(pe+1)*ke/Q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,pe,Q.width,Q.height,1,ce,je)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Q.width,Q.height,J.depth,ce,Q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,j,C,Q.width,Q.height,J.depth,0,Q.data,0,0);else Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else he?ue&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,j,0,0,0,Q.width,Q.height,J.depth,ce,me,Q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,j,C,Q.width,Q.height,J.depth,0,ce,me,Q.data);v.layerUpdates.size>0&&v.clearLayerUpdates()}else{he&&ve&&t.texStorage2D(n.TEXTURE_2D,Se,C,re[0].width,re[0].height);for(let j=0,Je=re.length;j<Je;j++)Q=re[j],v.format!==Qn?ce!==null?he?ue&&t.compressedTexSubImage2D(n.TEXTURE_2D,j,0,0,Q.width,Q.height,ce,Q.data):t.compressedTexImage2D(n.TEXTURE_2D,j,C,Q.width,Q.height,0,Q.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):he?ue&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,Q.width,Q.height,ce,me,Q.data):t.texImage2D(n.TEXTURE_2D,j,C,Q.width,Q.height,0,ce,me,Q.data)}else if(v.isDataArrayTexture)if(he){if(ve&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Se,C,J.width,J.height,J.depth),ue)if(v.layerUpdates.size>0){let j=hu(J.width,J.height,v.format,v.type);for(let Je of v.layerUpdates){let ke=J.data.subarray(Je*j/J.data.BYTES_PER_ELEMENT,(Je+1)*j/J.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Je,J.width,J.height,1,ce,me,ke)}v.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ce,me,J.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,C,J.width,J.height,J.depth,0,ce,me,J.data);else if(v.isData3DTexture)he?(ve&&t.texStorage3D(n.TEXTURE_3D,Se,C,J.width,J.height,J.depth),ue&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ce,me,J.data)):t.texImage3D(n.TEXTURE_3D,0,C,J.width,J.height,J.depth,0,ce,me,J.data);else if(v.isFramebufferTexture){if(ve)if(he)t.texStorage2D(n.TEXTURE_2D,Se,C,J.width,J.height);else{let j=J.width,Je=J.height;for(let ke=0;ke<Se;ke++)t.texImage2D(n.TEXTURE_2D,ke,C,j,Je,0,ce,me,null),j>>=1,Je>>=1}}else if(v.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let j=n.canvas;if(j.getAttribute("content")!=="drawable"&&j.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==j){j.appendChild(J),g.add(v),j.onpaint=je=>{let Ot=je.changedElements;for(let Rt of g)Ot.includes(Rt.image)&&(Rt.needsUpdate=!0)},j.requestPaint();return}let Je;try{Je=j.getElementImageDefaultSize(J)}catch(je){if(je.name!=="InvalidStateError")throw je;j.requestPaint();return}let ke=Math.ceil(Je.width),pe=Math.ceil(Je.height);if(ke===0||pe===0)return;(ve||b.__width!==ke||b.__height!==pe)&&(t.texImage2D(n.TEXTURE_2D,0,n.RGBA8,ke,pe,0,n.RGBA,n.UNSIGNED_BYTE,null),b.__width=ke,b.__height=pe),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,J,{width:ke,height:pe}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(re.length>0){if(he&&ve){let j=se(re[0]);t.texStorage2D(n.TEXTURE_2D,Se,C,j.width,j.height)}for(let j=0,Je=re.length;j<Je;j++)Q=re[j],he?ue&&t.texSubImage2D(n.TEXTURE_2D,j,0,0,ce,me,Q):t.texImage2D(n.TEXTURE_2D,j,C,ce,me,Q);v.generateMipmaps=!1}else if(he){if(ve){let j=se(J);t.texStorage2D(n.TEXTURE_2D,Se,C,j.width,j.height)}ue&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,me,J)}else t.texImage2D(n.TEXTURE_2D,0,C,ce,me,J);M(v)&&v.mipmapsAutoUpdate===!0&&A(K),le.__version=te.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function Kt(b,v,L){if(v.image.length!==6)return;let K=ut(b,v),V=v.source;t.bindTexture(n.TEXTURE_CUBE_MAP,b.__webglTexture,n.TEXTURE0+L);let te=i.get(V);if(V.version!==te.__version||K===!0){t.activeTexture(n.TEXTURE0+L);let le=lt.getPrimaries(lt.workingColorSpace),H=v.colorSpace===ei?null:lt.getPrimaries(v.colorSpace),J=v.colorSpace===ei||le===H?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ce=v.isCompressedTexture||v.image[0].isCompressedTexture,me=v.image[0]&&v.image[0].isDataTexture,C=[];for(let pe=0;pe<6;pe++)!ce&&!me?C[pe]=w(v.image[pe],!0,s.maxCubemapSize):C[pe]=me?v.image[pe].image:v.image[pe],C[pe]=oe(v,C[pe]);let Q=C[0],re=r.convert(v.format,v.colorSpace),he=r.convert(v.type),ve=S(v.internalFormat,re,he,v.normalized,v.colorSpace),ue=v.isVideoTexture!==!0,Se=te.__version===void 0||K===!0,j=V.dataReady,Je=T(v,Q);Ke(n.TEXTURE_CUBE_MAP,v);let ke;if(v.isDepthTexture){if(ve=f(v.format===di,v.type),Se)if(ue)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ve,Q.width,Q.height);else for(let pe=0;pe<6;pe++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ve,Q.width,Q.height,0,re,he,null)}else if(ce){ue&&Se&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ve,Q.width,Q.height);for(let pe=0;pe<6;pe++){ke=C[pe].mipmaps;for(let je=0;je<ke.length;je++){let Ot=ke[je];v.format!==Qn?re!==null?ue?j&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,Ot.width,Ot.height,re,Ot.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,ve,Ot.width,Ot.height,0,Ot.data):Xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,0,0,Ot.width,Ot.height,re,he,Ot.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je,ve,Ot.width,Ot.height,0,re,he,Ot.data)}}}else{if(ke=v.mipmaps,ue&&Se){ke.length>0&&Je++;let pe=se(C[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Je,ve,pe.width,pe.height)}for(let pe=0;pe<6;pe++)if(me){ue?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,C[pe].width,C[pe].height,re,he,C[pe].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ve,C[pe].width,C[pe].height,0,re,he,C[pe].data);for(let je=0;je<ke.length;je++){let Rt=ke[je].image[pe].image;ue?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,Rt.width,Rt.height,re,he,Rt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,ve,Rt.width,Rt.height,0,re,he,Rt.data)}}else{ue?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,0,0,re,he,C[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0,ve,re,he,C[pe]);for(let je=0;je<ke.length;je++){let Ot=ke[je];ue?j&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,0,0,re,he,Ot.image[pe]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,je+1,ve,re,he,Ot.image[pe])}}}M(v)&&v.mipmapsAutoUpdate===!0&&A(n.TEXTURE_CUBE_MAP),te.__version=V.version,v.onUpdate&&v.onUpdate(v)}b.__version=v.version}function et(b,v,L,K,V,te){let le=r.convert(L.format,L.colorSpace),H=r.convert(L.type),J=S(L.internalFormat,le,H,L.normalized,L.colorSpace),ce=i.get(v),me=i.get(L);if(me.__renderTarget=v,!ce.__hasExternalTextures){let C=Math.max(1,v.width>>te),Q=Math.max(1,v.height>>te);V===n.TEXTURE_3D||V===n.TEXTURE_2D_ARRAY?t.texImage3D(V,te,J,C,Q,v.depth,0,le,H,null):t.texImage2D(V,te,J,C,Q,0,le,H,null)}t.bindFramebuffer(n.FRAMEBUFFER,b),R(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,K,V,me.__webglTexture,0,pt(v)):(V===n.TEXTURE_2D||V>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&V<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,K,V,me.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function jt(b,v,L){if(n.bindRenderbuffer(n.RENDERBUFFER,b),v.depthBuffer){let K=v.depthTexture,V=K&&K.isDepthTexture?K.type:null,te=f(v.stencilBuffer,V),le=v.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;R(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(v),te,v.width,v.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(v),te,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,te,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,le,n.RENDERBUFFER,b)}else{let K=v.textures;for(let V=0;V<K.length;V++){let te=K[V],le=r.convert(te.format,te.colorSpace),H=r.convert(te.type),J=S(te.internalFormat,le,H,te.normalized,te.colorSpace);R(v)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt(v),J,v.width,v.height):L?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt(v),J,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,J,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Gt(b,v,L){let K=v.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,b),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let V=i.get(v.depthTexture);V.__renderTarget=v;let te=K?v.depthTexture.image[0]:v.depthTexture.image;(!V.__webglTexture||te.width!==v.width||te.height!==v.height)&&(te.width=v.width,te.height=v.height,v.depthTexture.needsUpdate=!0),K?we(v.depthTexture,0):xe(v.depthTexture,0);let le=V.__webglTexture,H=pt(v),J=K?n.TEXTURE_CUBE_MAP_POSITIVE_X+L:n.TEXTURE_2D,ce=v.depthTexture.format===di?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(v.depthTexture.format===oi)R(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,le,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,le,0);else if(v.depthTexture.format===di)R(v)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ce,J,le,0,H):n.framebufferTexture2D(n.FRAMEBUFFER,ce,J,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Vt(b){let v=i.get(b),L=b.isWebGLCubeRenderTarget===!0;if(v.__boundDepthTexture!==b.depthTexture){let K=b.depthTexture;if(v.__depthDisposeCallback&&v.__depthDisposeCallback(),K){let V=()=>{delete v.__boundDepthTexture,delete v.__depthDisposeCallback,K.removeEventListener("dispose",V)};K.addEventListener("dispose",V),v.__depthDisposeCallback=V}v.__boundDepthTexture=K}if(b.depthTexture&&!v.__autoAllocateDepthBuffer)if(L)for(let K=0;K<6;K++)Gt(v.__webglFramebuffer[K],b,K);else b.texture.mipmaps.length>0?Gt(v.__webglFramebuffer[0],b,0):Gt(v.__webglFramebuffer,b,0);else if(L){v.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[K]),v.__webglDepthbuffer[K]===void 0)v.__webglDepthbuffer[K]=n.createRenderbuffer(),jt(v.__webglDepthbuffer[K],b,!1);else{let V=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer[K];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,te)}}else if(b.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer===void 0)v.__webglDepthbuffer=n.createRenderbuffer(),jt(v.__webglDepthbuffer,b,!1);else{let V=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=v.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,V,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ft(b,v,L){let K=i.get(b);v!==void 0&&et(K.__webglFramebuffer,b,b.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),L!==void 0&&Vt(b)}function Jt(b){let v=b.texture,L=i.get(b),K=i.get(v);b.addEventListener("dispose",Y),N(b);let V=b.textures,te=b.isWebGLCubeRenderTarget===!0,le=V.length>1;if(le||(K.__webglTexture===void 0&&(K.__webglTexture=n.createTexture()),K.__version=v.version,a.memory.textures++),te){L.__webglFramebuffer=[];for(let H=0;H<6;H++)if(v.mipmaps.length>0){L.__webglFramebuffer[H]=[];for(let J=0;J<v.mipmaps.length;J++)L.__webglFramebuffer[H][J]=n.createFramebuffer()}else L.__webglFramebuffer[H]=n.createFramebuffer()}else{if(v.mipmaps.length>0){L.__webglFramebuffer=[];for(let H=0;H<v.mipmaps.length;H++)L.__webglFramebuffer[H]=n.createFramebuffer()}else L.__webglFramebuffer=n.createFramebuffer();if(le)for(let H=0,J=V.length;H<J;H++){let ce=i.get(V[H]);ce.__webglTexture===void 0&&(ce.__webglTexture=n.createTexture(),a.memory.textures++)}if(b.samples>0&&R(b)===!1){L.__webglMultisampledFramebuffer=n.createFramebuffer(),L.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,L.__webglMultisampledFramebuffer);for(let H=0;H<V.length;H++){let J=V[H];L.__webglColorRenderbuffer[H]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,L.__webglColorRenderbuffer[H]);let ce=r.convert(J.format,J.colorSpace),me=r.convert(J.type),C=S(J.internalFormat,ce,me,J.normalized,J.colorSpace,b.isXRRenderTarget===!0),Q=pt(b);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,C,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+H,n.RENDERBUFFER,L.__webglColorRenderbuffer[H])}n.bindRenderbuffer(n.RENDERBUFFER,null),b.depthBuffer&&(L.__webglDepthRenderbuffer=n.createRenderbuffer(),jt(L.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture),Ke(n.TEXTURE_CUBE_MAP,v);for(let H=0;H<6;H++)if(v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)et(L.__webglFramebuffer[H][J],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,J);else et(L.__webglFramebuffer[H],b,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+H,0);M(v)?A(n.TEXTURE_CUBE_MAP):v.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}else if(le){for(let H=0,J=V.length;H<J;H++){let ce=V[H],me=i.get(ce),C=n.TEXTURE_2D;(b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(C=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(C,me.__webglTexture),Ke(C,ce),et(L.__webglFramebuffer,b,ce,n.COLOR_ATTACHMENT0+H,C,0),M(ce)&&A(C)}t.unbindTexture()}else{let H=n.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(H=b.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(H,K.__webglTexture),Ke(H,v),v.mipmaps.length>0)for(let J=0;J<v.mipmaps.length;J++)et(L.__webglFramebuffer[J],b,v,n.COLOR_ATTACHMENT0,H,J);else et(L.__webglFramebuffer,b,v,n.COLOR_ATTACHMENT0,H,0);M(v)?A(H):v.mipmaps.length>0&&n.texParameteri(H,n.TEXTURE_MAX_LEVEL,v.mipmaps.length-1),t.unbindTexture()}b.depthBuffer&&Vt(b)}function D(b){let v=b.textures;for(let L=0,K=v.length;L<K;L++){let V=v[L];if(M(V)&&V.mipmapsAutoUpdate===!0){let te=E(b),le=i.get(V).__webglTexture;t.bindTexture(te,le),A(te),t.unbindTexture()}}}let Qt=[];function xt(b){if(b.samples>0){if(R(b)===!1){let v=b.textures,L=b.width,K=b.height,V=n.COLOR_BUFFER_BIT,te=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=i.get(b),H=v.length>1;if(H)for(let ce=0;ce<v.length;ce++)t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,le.__webglMultisampledFramebuffer),b.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglFramebuffer);for(let ce=0;ce<v.length;ce++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(V|=n.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(V|=n.STENCIL_BUFFER_BIT)),H){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let me=i.get(v[ce]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,me,0)}n.blitFramebuffer(0,0,L,K,0,0,L,K,V,n.NEAREST),l===!0&&(Qt.length=0,Qt.push(n.COLOR_ATTACHMENT0+ce),b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&Qt.push(te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Qt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),H)for(let ce=0;ce<v.length;ce++){t.bindFramebuffer(n.FRAMEBUFFER,le.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,le.__webglColorRenderbuffer[ce]);let me=i.get(v[ce]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,le.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,me,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,le.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.storeMultisampledDepthBuffer===!1&&l){let v=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[v])}}}function pt(b){return Math.min(s.maxSamples,b.samples)}function R(b){let v=i.get(b);return b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ge(b){let v=a.render.frame;u.get(b)!==v&&(u.set(b,v),b.update())}function oe(b,v){let L=b.colorSpace,K=b.format,V=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||L!==fs&&L!==ei&&(lt.getTransfer(L)===Tt?(K!==Qn||V!==kn)&&Xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):We("WebGLTextures: Unsupported texture color space:",L)),v}function se(b){return typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement?(c.width=b.naturalWidth||b.width,c.height=b.naturalHeight||b.height):typeof VideoFrame<"u"&&b instanceof VideoFrame?(c.width=b.displayWidth,c.height=b.displayHeight):(c.width=b.width,c.height=b.height),c}this.allocateTextureUnit=Ze,this.resetTextureUnits=F,this.getTextureUnits=fe,this.setTextureUnits=Ce,this.setTexture2D=xe,this.setTexture2DArray=Ie,this.setTexture3D=Ue,this.setTextureCube=we,this.rebindTextures=Ft,this.setupRenderTarget=Jt,this.updateRenderTargetMipmap=D,this.updateMultisampleRenderTarget=xt,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=et,this.useMultisampledRTT=R,this.dispose=Z}function dx(n,e){function t(i,s=ei){let r,a=lt.getTransfer(s);if(i===kn)return n.UNSIGNED_BYTE;if(i===Go)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Kc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===jc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===$c)return n.BYTE;if(i===Jc)return n.SHORT;if(i===tr)return n.UNSIGNED_SHORT;if(i===zo)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===zn)return n.FLOAT;if(i===Zn)return n.HALF_FLOAT;if(i===Zc)return n.ALPHA;if(i===Qc)return n.RGB;if(i===Qn)return n.RGBA;if(i===oi)return n.DEPTH_COMPONENT;if(i===di)return n.DEPTH_STENCIL;if(i===eu)return n.RED;if(i===Ho)return n.RED_INTEGER;if(i===es)return n.RG;if(i===Wo)return n.RG_INTEGER;if(i===qo)return n.RGBA_INTEGER;if(i===ea||i===ta||i===na||i===ia)if(a===Tt)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===ea)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===ea)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ta)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===na)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ia)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xo||i===Yo||i===$o||i===Jo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Yo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===$o)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Jo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ko||i===jo||i===Zo||i===Qo||i===el||i===sa||i===tl)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ko||i===jo)return a===Tt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Zo)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Qo)return r.COMPRESSED_R11_EAC;if(i===el)return r.COMPRESSED_SIGNED_R11_EAC;if(i===sa)return r.COMPRESSED_RG11_EAC;if(i===tl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===nl||i===il||i===sl||i===rl||i===al||i===ol||i===ll||i===cl||i===ul||i===hl||i===dl||i===fl||i===pl||i===ml)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===nl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===il)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===sl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===rl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===al)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ol)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ll)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===cl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===ul)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===hl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===dl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===fl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===pl)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ml)return a===Tt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===gl||i===yl||i===vl)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===gl)return a===Tt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===yl)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===vl)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===xl||i===_l||i===ra||i===bl)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===xl)return r.COMPRESSED_RED_RGTC1_EXT;if(i===_l)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ra)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===bl)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===xs?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var fx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,px=`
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

}`,Au=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Yr(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new On({vertexShader:fx,fragmentShader:px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new rn(new ui(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Eu=class extends li{constructor(e,t){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,u=null,g=null,h=null,m=null,y=null,_=typeof XRWebGLBinding<"u",p=new Au,d={},w=t.getContextAttributes(),M=null,A=null,E=[],S=[],f=new Ye,T=null,N=null,I=new vn;I.viewport=new Nt;let U=new vn;U.viewport=new Nt;let Y=[I,U],k=new No,G=null,Z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let xe=E[ee];return xe===void 0&&(xe=new Ks,E[ee]=xe),xe.getTargetRaySpace()},this.getControllerGrip=function(ee){let xe=E[ee];return xe===void 0&&(xe=new Ks,E[ee]=xe),xe.getGripSpace()},this.getHand=function(ee){let xe=E[ee];return xe===void 0&&(xe=new Ks,E[ee]=xe),xe.getHandSpace()};function ne(ee){let xe=S.indexOf(ee.inputSource);if(xe===-1)return;let Ie=E[xe];Ie!==void 0&&(Ie.update(ee.inputSource,ee.frame,c||a),Ie.dispatchEvent({type:ee.type,data:ee.inputSource}))}function W(){s.removeEventListener("select",ne),s.removeEventListener("selectstart",ne),s.removeEventListener("selectend",ne),s.removeEventListener("squeeze",ne),s.removeEventListener("squeezestart",ne),s.removeEventListener("squeezeend",ne),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",ie);for(let ee=0;ee<E.length;ee++){let xe=S[ee];xe!==null&&(S[ee]=null,E[ee].disconnect(xe))}G=null,Z=null,p.reset();for(let ee in d)delete d[ee];if(e.setRenderTarget(M),m=null,h=null,g=null,s=null,A=null,Ze.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(f.width,f.height,!1),N!==null){let ee=N.camera;ee.fov=N.fov,ee.zoom=N.zoom,ee.updateProjectionMatrix(),N=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){o=ee,i.isPresenting===!0&&Xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return g===null&&_&&(g=new XRWebGLBinding(s,t)),g},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(ee){if(s=ee,s!==null){if(M=e.getRenderTarget(),s.addEventListener("select",ne),s.addEventListener("selectstart",ne),s.addEventListener("selectend",ne),s.addEventListener("squeeze",ne),s.addEventListener("squeezestart",ne),s.addEventListener("squeezeend",ne),s.addEventListener("end",W),s.addEventListener("inputsourceschange",ie),w.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(f),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Ie=null,Ue=null,we=null;w.depth&&(we=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Ie=w.stencil?di:oi,Ue=w.stencil?xs:jn);let Ge={colorFormat:t.RGBA8,depthFormat:we,scaleFactor:r};g=this.getBinding(),h=g.createProjectionLayer(Ge),s.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),A=new _n(h.textureWidth,h.textureHeight,{format:Qn,type:kn,depthTexture:new Li(h.textureWidth,h.textureHeight,Ue,void 0,void 0,void 0,void 0,void 0,void 0,Ie),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let Ie={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,t,Ie),s.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),A=new _n(m.framebufferWidth,m.framebufferHeight,{format:Qn,type:kn,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}A.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ze.setContext(s),Ze.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function ie(ee){for(let xe=0;xe<ee.removed.length;xe++){let Ie=ee.removed[xe],Ue=S.indexOf(Ie);Ue>=0&&(S[Ue]=null,E[Ue].disconnect(Ie))}for(let xe=0;xe<ee.added.length;xe++){let Ie=ee.added[xe],Ue=S.indexOf(Ie);if(Ue===-1){for(let Ge=0;Ge<E.length;Ge++)if(Ge>=S.length){S.push(Ie),Ue=Ge;break}else if(S[Ge]===null){S[Ge]=Ie,Ue=Ge;break}if(Ue===-1)break}let we=E[Ue];we&&we.connect(Ie)}}function q(ee,xe){xe===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(xe.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(s===null)return;let xe=ee.near,Ie=ee.far;p.texture!==null&&(p.depthNear>0&&(xe=p.depthNear),p.depthFar>0&&(Ie=p.depthFar)),k.near=U.near=I.near=xe,k.far=U.far=I.far=Ie,(G!==k.near||Z!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,Z=k.far),k.layers.mask=ee.layers.mask|6,I.layers.mask=k.layers.mask&-5,U.layers.mask=k.layers.mask&-3;let Ue=ee.parent,we=k.cameras;q(k,Ue);for(let Ge=0;Ge<we.length;Ge++)q(we[Ge],Ue);k.projectionMatrix.copy(I.projectionMatrix),k.projectionMatrixInverse.copy(I.projectionMatrixInverse),N===null&&ee.isPerspectiveCamera&&(N={camera:ee,fov:ee.fov,zoom:ee.zoom}),F(ee,k,Ue)};function F(ee,xe,Ie){Ie===null?ee.matrix.copy(xe.matrixWorld):(ee.matrix.copy(Ie.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(xe.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(xe.projectionMatrix),ee.projectionMatrixInverse.copy(xe.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=fo*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(h===null&&m===null))return l},this.setFoveation=function(ee){l=ee,h!==null&&(h.fixedFoveation=ee),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=ee)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(k)},this.getCameraTexture=function(ee){return d[ee]};let fe=null;function Ce(ee,xe){if(u=xe.getViewerPose(c||a),y=xe,u!==null){let Ie=u.views;m!==null&&(e.setRenderTargetFramebuffer(A,m.framebuffer),e.setRenderTarget(A));let Ue=!1;Ie.length!==k.cameras.length&&(k.cameras.length=0,Ue=!0);for(let Ee=0;Ee<Ie.length;Ee++){let Ke=Ie[Ee],ut=null;if(m!==null)ut=m.getViewport(Ke);else{let It=g.getViewSubImage(h,Ke);ut=It.viewport,Ee===0&&(e.setRenderTargetTextures(A,It.colorTexture,It.depthStencilTexture),e.setRenderTarget(A))}let Fe=Y[Ee];Fe===void 0&&(Fe=new vn,Fe.layers.enable(Ee),Fe.viewport=new Nt,Y[Ee]=Fe),Fe.matrix.fromArray(Ke.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ke.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(ut.x,ut.y,ut.width,ut.height),Ee===0&&(k.matrix.copy(Fe.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Ue===!0&&k.cameras.push(Fe)}let we=s.enabledFeatures;if(we&&we.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){g=i.getBinding();let Ee=g.getDepthInformation(Ie[0]);Ee&&Ee.isValid&&Ee.texture&&p.init(Ee,s.renderState)}if(we&&we.includes("camera-access")&&_){e.state.unbindTexture(),g=i.getBinding();for(let Ee=0;Ee<Ie.length;Ee++){let Ke=Ie[Ee].camera;if(Ke){let ut=d[Ke];ut||(ut=new Yr,d[Ke]=ut);let Fe=g.getCameraImage(Ke);ut.sourceTexture=Fe}}}}for(let Ie=0;Ie<E.length;Ie++){let Ue=S[Ie],we=E[Ie];Ue!==null&&we!==void 0&&we.update(Ue,xe,c||a)}fe&&fe(ee,xe),xe.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:xe}),y=null}let Ze=new Gd;Ze.setAnimationLoop(Ce),this.setAnimationLoop=function(ee){fe=ee},this.dispose=function(){}}},mx=new Wt,jd=new $e;jd.set(-1,0,0,0,1,0,0,0,1);function gx(n,e){function t(p,d){p.matrixAutoUpdate===!0&&p.updateMatrix(),d.value.copy(p.matrix)}function i(p,d){d.color.getRGB(p.fogColor.value,lu(n)),d.isFog?(p.fogNear.value=d.near,p.fogFar.value=d.far):d.isFogExp2&&(p.fogDensity.value=d.density)}function s(p,d,w,M,A){d.isNodeMaterial?d.uniformsNeedUpdate=!1:d.isMeshBasicMaterial?r(p,d):d.isMeshLambertMaterial?(r(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshToonMaterial?(r(p,d),g(p,d)):d.isMeshPhongMaterial?(r(p,d),u(p,d),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)):d.isMeshStandardMaterial?(r(p,d),h(p,d),d.isMeshPhysicalMaterial&&m(p,d,A)):d.isMeshMatcapMaterial?(r(p,d),y(p,d)):d.isMeshDepthMaterial?r(p,d):d.isMeshDistanceMaterial?(r(p,d),_(p,d)):d.isMeshNormalMaterial?r(p,d):d.isLineBasicMaterial?(a(p,d),d.isLineDashedMaterial&&o(p,d)):d.isPointsMaterial?l(p,d,w,M):d.isSpriteMaterial?c(p,d):d.isShadowMaterial?(p.color.value.copy(d.color),p.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(p,d){p.opacity.value=d.opacity,d.color&&p.diffuse.value.copy(d.color),d.emissive&&p.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.bumpMap&&(p.bumpMap.value=d.bumpMap,t(d.bumpMap,p.bumpMapTransform),p.bumpScale.value=d.bumpScale,d.side===Mn&&(p.bumpScale.value*=-1)),d.normalMap&&(p.normalMap.value=d.normalMap,t(d.normalMap,p.normalMapTransform),p.normalScale.value.copy(d.normalScale),d.side===Mn&&p.normalScale.value.negate()),d.displacementMap&&(p.displacementMap.value=d.displacementMap,t(d.displacementMap,p.displacementMapTransform),p.displacementScale.value=d.displacementScale,p.displacementBias.value=d.displacementBias),d.emissiveMap&&(p.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,p.emissiveMapTransform)),d.specularMap&&(p.specularMap.value=d.specularMap,t(d.specularMap,p.specularMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest);let w=e.get(d),M=w.envMap,A=w.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(mx.makeRotationFromEuler(A)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(jd),p.reflectivity.value=d.reflectivity,p.ior.value=d.ior,p.refractionRatio.value=d.refractionRatio),d.lightMap&&(p.lightMap.value=d.lightMap,p.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,p.lightMapTransform)),d.aoMap&&(p.aoMap.value=d.aoMap,p.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,p.aoMapTransform))}function a(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform))}function o(p,d){p.dashSize.value=d.dashSize,p.totalSize.value=d.dashSize+d.gapSize,p.scale.value=d.scale}function l(p,d,w,M){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.size.value=d.size*w,p.scale.value=M*.5,d.map&&(p.map.value=d.map,t(d.map,p.uvTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function c(p,d){p.diffuse.value.copy(d.color),p.opacity.value=d.opacity,p.rotation.value=d.rotation,d.map&&(p.map.value=d.map,t(d.map,p.mapTransform)),d.alphaMap&&(p.alphaMap.value=d.alphaMap,t(d.alphaMap,p.alphaMapTransform)),d.alphaTest>0&&(p.alphaTest.value=d.alphaTest)}function u(p,d){p.specular.value.copy(d.specular),p.shininess.value=Math.max(d.shininess,1e-4)}function g(p,d){d.gradientMap&&(p.gradientMap.value=d.gradientMap)}function h(p,d){p.metalness.value=d.metalness,d.metalnessMap&&(p.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,p.metalnessMapTransform)),p.roughness.value=d.roughness,d.roughnessMap&&(p.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,p.roughnessMapTransform)),d.envMap&&(p.envMapIntensity.value=d.envMapIntensity)}function m(p,d,w){p.ior.value=d.ior,d.diffuseRoughness>0&&(p.diffuseRoughness.value=d.diffuseRoughness,d.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=d.diffuseRoughnessMap,t(d.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),d.sheen>0&&(p.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),p.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(p.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,p.sheenColorMapTransform)),d.sheenRoughnessMap&&(p.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,p.sheenRoughnessMapTransform))),d.clearcoat>0&&(p.clearcoat.value=d.clearcoat,p.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(p.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,p.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(p.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Mn&&p.clearcoatNormalScale.value.negate())),d.dispersion>0&&(p.dispersion.value=d.dispersion),d.retroreflectivity>0&&(p.retroreflectivity.value=d.retroreflectivity),d.iridescence>0&&(p.iridescence.value=d.iridescence,p.iridescenceIOR.value=d.iridescenceIOR,p.iridescenceThicknessMinimum.value=d.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=d.iridescenceThicknessMaximum,d.iridescenceMap&&(p.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,p.iridescenceMapTransform)),d.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),d.transmission>0&&(p.transmission.value=d.transmission,p.transmissionSamplerMap.value=w.texture,p.transmissionSamplerSize.value.set(w.width,w.height),d.transmissionMap&&(p.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,p.transmissionMapTransform)),p.thickness.value=d.thickness,d.thicknessMap&&(p.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=d.attenuationDistance,p.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(p.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(p.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=d.specularIntensity,p.specularColor.value.copy(d.specularColor),d.specularColorMap&&(p.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,p.specularColorMapTransform)),d.specularIntensityMap&&(p.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,p.specularIntensityMapTransform))}function y(p,d){d.matcap&&(p.matcap.value=d.matcap)}function _(p,d){let w=e.get(d).light;p.referencePosition.value.setFromMatrixPosition(w.matrixWorld),p.nearDistance.value=w.shadow.camera.near,p.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function yx(n,e,t,i){let s={},r={};function a(w,M){let A=M.program;i.uniformBlockBinding(w,A,s[w.id])}function o(w,M){let A=s[w.id];A===void 0&&(y(w),A=l(w),s[w.id]=A,w.addEventListener("dispose",p));let E=M.program;i.updateUBOMapping(w,E);let S=e.render.frame;r[w.id]!==S&&(c(w),r[w.id]=S)}function l(w){let M=n.createBuffer(),A=w.__size,E=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,A,E),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(w){let M=s[w.id],A=w.uniforms,E=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let S=0,f=A.length;S<f;S++){let T=A[S];if(Array.isArray(T))for(let N=0,I=T.length;N<I;N++)u(T[N],S,N,E);else u(T,S,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(w,M,A,E){if(h(w,M,A,E)===!0){let S=w.__offset,f=w.value;if(Array.isArray(f)){let T=0;for(let N=0;N<f.length;N++){let I=f[N],U=_(I,!0);g(I,w.__data,T),T+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else g(f,w.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,S,w.__data)}}function g(w,M,A){typeof w=="number"||typeof w=="boolean"?M[A]=w:w.isMatrix3?(M[A]=w.elements[0],M[A+1]=w.elements[1],M[A+2]=w.elements[2],M[A+3]=0,M[A+4]=w.elements[3],M[A+5]=w.elements[4],M[A+6]=w.elements[5],M[A+7]=0,M[A+8]=w.elements[6],M[A+9]=w.elements[7],M[A+10]=w.elements[8],M[A+11]=0):ArrayBuffer.isView(w)?M.set(w.subarray(0,M.length-A),A):w.toArray(M,A)}function h(w,M,A,E){let S=w.value,f=M+"_"+A;if(Array.isArray(S)){E[f]===void 0&&(E[f]=[]);let T=E[f],N=!1;for(let I=0;I<S.length;I++)m(S[I],T,I)===!0&&(N=!0);return N}return m(S,E,f)}function m(w,M,A){if(M[A]===void 0)return typeof w=="number"||typeof w=="boolean"?M[A]=w:ArrayBuffer.isView(w)?M[A]=w.slice():M[A]=w.clone(),!0;{let E=M[A];if(typeof w=="number"||typeof w=="boolean"){if(E!==w)return M[A]=w,!0}else{if(ArrayBuffer.isView(w))return!0;if(E.equals(w)===!1)return E.copy(w),!0}}return!1}function y(w){let M=w.uniforms,A=0,E=16;for(let f=0,T=M.length;f<T;f++){let N=Array.isArray(M[f])?M[f]:[M[f]];for(let I=0,U=N.length;I<U;I++){let Y=N[I],k=Array.isArray(Y.value)?Y.value:[Y.value],G=Array.isArray(M[f])||Array.isArray(Y.value),Z=A;for(let W=0,ie=k.length;W<ie;W++){let q=k[W],F=_(q,G),fe=A%E,Ce=fe%F.boundary,Ze=fe+Ce;A+=Ce,Ze!==0&&E-Ze<F.storage&&(A+=E-Ze),W===0&&(Z=A),A+=F.storage}let ne=Y.type==="int"?Int32Array:Y.type==="uint"?Uint32Array:Float32Array;Y.__data=new ne((A-Z)/Float32Array.BYTES_PER_ELEMENT),Y.__offset=Z}}let S=A%E;return S>0&&(A+=E-S),w.__size=A,w.__cache={},this}function _(w,M){let A={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(A.boundary=4,A.storage=4):w.isVector2?(A.boundary=8,A.storage=8):w.isVector3||w.isColor?(A.boundary=16,A.storage=12):w.isVector4?(A.boundary=16,A.storage=16):w.isMatrix3?(A.boundary=16,A.storage=48):w.isMatrix4?(A.boundary=16,A.storage=64):w.isTexture?Xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(w)?(A.boundary=16,A.storage=w.byteLength):Xe("WebGLRenderer: Unsupported uniform value type.",w),M===!0&&(A.boundary=16,A.storage=Math.ceil(A.storage/16)*16),A}function p(w){let M=w.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function d(){for(let w in s)n.deleteBuffer(s[w]);s={},r={}}return{bind:a,update:o,dispose:d}}var vx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),fi=null;function xx(){return fi===null&&(fi=new vo(vx,16,16,es,Zn),fi.name="DFG_LUT",fi.minFilter=wn,fi.magFilter=wn,fi.wrapS=ri,fi.wrapT=ri,fi.generateMipmaps=!1,fi.needsUpdate=!0),fi}var Cl=class{constructor(e={}){let{canvas:t=dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:g=!1,reversedDepthBuffer:h=!1,outputBufferType:m=kn}=e;this.isWebGLRenderer=!0;let y;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");y=i.getContextAttributes().alpha}else y=a;let _=m,p=new Set([qo,Wo,Ho]),d=new Set([kn,jn,tr,xs,Go,Vo]),w=new Uint32Array(4),M=new Int32Array(4),A={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,S=null,f=[],T=[],N=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=hi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let I=this,U=!1,Y=null,k=null,G=null,Z=null;this._outputColorSpace=Pn;let ne=0,W=0,ie=null,q=-1,F=null,fe=new Nt,Ce=new Nt,Ze=null,ee=new Qe(0),xe=0,Ie=t.width,Ue=t.height,we=1,Ge=null,kt=null,Ee=new Nt(0,0,Ie,Ue),Ke=new Nt(0,0,Ie,Ue),ut=!1,Fe=new gs,It=new xo,vt=!1,Kt=!1,et=new Wt,jt=new $,Gt=new Nt,Vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ft=!1;function Jt(){return ie===null?we:1}let D=i;function Qt(x,P){return t.getContext(x,P)}let xt,pt,R,ge,oe,se,b,v,L,K,V,te,le,H,J,ce,me,C,Q,re,he,ve,ue;try{let x={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:g};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"188"}`),t.addEventListener("webglcontextlost",Je,!1),t.addEventListener("webglcontextrestored",ke,!1),t.addEventListener("webglcontextcreationerror",pe,!1),D===null){let P="webgl2";if(D=Qt(P,x),D===null)throw Qt(P)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Se()}catch(x){throw t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),We("WebGLRenderer: "+x.message),x}function Se(){xt=new R0(D),xt.init(),he=new dx(D,xt),pt=new x0(D,xt,e,he),R=new ux(D,xt),pt.reversedDepthBuffer&&h&&R.buffers.depth.setReversed(!0),k=D.createFramebuffer(),G=D.createFramebuffer(),Z=D.createFramebuffer(),ge=new k0(D),oe=new Kv,se=new hx(D,xt,R,oe,pt,he,ge),b=new I0(I),v=new Lm(D),ve=new y0(D,v),L=new P0(D,v,ge,ve),K=new N0(D,L,v,ve,ge),C=new D0(D,pt,se),J=new _0(oe),V=new Jv(I,b,xt,pt,ve,J),te=new gx(I,oe),le=new Zv,H=new sx(xt),me=new g0(I,b,R,K,y,l),ce=new cx(I,K,pt),ue=new yx(D,ge,pt,R),Q=new v0(D,xt,ge),re=new L0(D,xt,ge),ge.programs=V.programs,I.capabilities=pt,I.extensions=xt,I.properties=oe,I.renderLists=le,I.shadowMap=ce,I.state=R,I.info=ge}_!==kn&&(N=new F0(_,t.width,t.height,o,s,r));let j=new Eu(I,D);this.xr=j,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let x=xt.get("WEBGL_lose_context");x&&x.loseContext()},this.forceContextRestore=function(){let x=xt.get("WEBGL_lose_context");x&&x.restoreContext()},this.getPixelRatio=function(){return we},this.setPixelRatio=function(x){x===void 0||x===we||(we=x,this.setSize(Ie,Ue,!1))},this.getSize=function(x){return x.set(Ie,Ue)},this.setSize=function(x,P,X=!0){if(j.isPresenting){Xe("WebGLRenderer: Can't change size while VR device is presenting.");return}Ie=x,Ue=P,t.width=Math.floor(x*we),t.height=Math.floor(P*we),X===!0&&(t.style.width=x+"px",t.style.height=P+"px"),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.getDrawingBufferSize=function(x){return x.set(Ie*we,Ue*we).floor()},this.setDrawingBufferSize=function(x,P,X){Ie=x,Ue=P,we=X,t.width=Math.floor(x*X),t.height=Math.floor(P*X),N!==null&&N.setSize(t.width,t.height),this.setViewport(0,0,x,P)},this.setEffects=function(x){if(_===kn){We("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(x){for(let P=0;P<x.length;P++)if(x[P].isOutputPass===!0){Xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}N.setEffects(x||[])},this.getCurrentViewport=function(x){return x.copy(fe)},this.getViewport=function(x){return x.copy(Ee)},this.setViewport=function(x,P,X,O){x.isVector4?Ee.set(x.x,x.y,x.z,x.w):Ee.set(x,P,X,O),R.viewport(fe.copy(Ee).multiplyScalar(Jt()).round())},this.getScissor=function(x){return x.copy(Ke)},this.setScissor=function(x,P,X,O){x.isVector4?Ke.set(x.x,x.y,x.z,x.w):Ke.set(x,P,X,O),R.scissor(Ce.copy(Ke).multiplyScalar(Jt()).round())},this.getScissorTest=function(){return ut},this.setScissorTest=function(x){R.setScissorTest(ut=x)},this.setOpaqueSort=function(x){Ge=x},this.setTransparentSort=function(x){kt=x},this.getClearColor=function(x){return x.copy(me.getClearColor())},this.setClearColor=function(){me.setClearColor(...arguments)},this.getClearAlpha=function(){return me.getClearAlpha()},this.setClearAlpha=function(){me.setClearAlpha(...arguments)},this.clear=function(x=!0,P=!0,X=!0){let O=0;if(x){let z=!1;if(ie!==null){let _e=ie.texture.format;z=p.has(_e)}if(z){let _e=ie.texture.type,Pe=d.has(_e),de=me.getClearColor(),ye=me.getClearAlpha(),Ne=de.r,Be=de.g,at=de.b;Pe?(w[0]=Ne,w[1]=Be,w[2]=at,w[3]=ye,D.clearBufferuiv(D.COLOR,0,w)):(M[0]=Ne,M[1]=Be,M[2]=at,M[3]=ye,D.clearBufferiv(D.COLOR,0,M))}else O|=D.COLOR_BUFFER_BIT}P&&(O|=D.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(O|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O!==0&&D.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(x){x.setRenderer(this),Y=x},this.dispose=function(){t.removeEventListener("webglcontextlost",Je,!1),t.removeEventListener("webglcontextrestored",ke,!1),t.removeEventListener("webglcontextcreationerror",pe,!1),N!==null&&N.dispose(),me.dispose(),le.dispose(),H.dispose(),se.dispose(),oe.dispose(),b.dispose(),K.dispose(),L.dispose(),ve.dispose(),ue.dispose(),V.dispose(),j.dispose(),j.removeEventListener("sessionstart",_r),j.removeEventListener("sessionend",br),cn.stop()};function Je(x){x.preventDefault(),au("WebGLRenderer: Context Lost."),U=!0}function ke(){au("WebGLRenderer: Context Restored."),U=!1;let x=ge.autoReset,P=ce.enabled,X=ce.autoUpdate,O=ce.needsUpdate,z=ce.type;Se(),ge.autoReset=x,ce.enabled=P,ce.autoUpdate=X,ce.needsUpdate=O,ce.type=z}function pe(x){We("WebGLRenderer: A WebGL context could not be created. Reason: ",x.statusMessage)}function je(x){let P=x.target;P.removeEventListener("dispose",je),Ot(P)}function Ot(x){Rt(x),oe.remove(x)}function Rt(x){let P=oe.get(x).programs;P!==void 0&&(P.forEach(function(X){V.releaseProgram(X)}),(x.isShaderMaterial||x.isNodeMaterial)&&V.releaseShaderCache(x))}this.renderBufferDirect=function(x,P,X,O,z,_e){P===null&&(P=Vt);let Pe=z.isMesh&&z.matrixWorld.determinantAffine()<0,de=Bi(x,P,X,O,z);R.setMaterial(O,Pe);let ye=X.index,Ne=1;if(O.wireframe===!0){if(ye=L.getWireframeAttribute(X),ye===void 0)return;Ne=2}let Be=X.drawRange,at=X.attributes.position,De=Be.start*Ne,tt=(Be.start+Be.count)*Ne;_e!==null&&(De=Math.max(De,_e.start*Ne),tt=Math.min(tt,(_e.start+_e.count)*Ne)),ye!==null?(De=Math.max(De,0),tt=Math.min(tt,ye.count)):at!=null&&(De=Math.max(De,0),tt=Math.min(tt,at.count));let mt=tt-De;if(mt<0||mt===1/0)return;ve.setup(z,O,de,X,ye);let ht,Mt=Q;if(ye!==null&&(ht=v.get(ye),Mt=re,Mt.setIndex(ht)),z.isMesh)O.wireframe===!0?(R.setLineWidth(O.wireframeLinewidth*Jt()),Mt.setMode(D.LINES)):Mt.setMode(D.TRIANGLES);else if(z.isLine){let en=O.linewidth;en===void 0&&(en=1),R.setLineWidth(en*Jt()),z.isLineSegments?Mt.setMode(D.LINES):z.isLineLoop?Mt.setMode(D.LINE_LOOP):Mt.setMode(D.LINE_STRIP)}else z.isPoints?Mt.setMode(D.POINTS):z.isSprite&&Mt.setMode(D.TRIANGLES);if(z.isBatchedMesh)if(xt.get("WEBGL_multi_draw"))Mt.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{let en=z._multiDrawStarts,Le=z._multiDrawCounts,un=z._multiDrawCount,yt=ye?v.get(ye).bytesPerElement:1,B=oe.get(O).currentProgram.getUniforms();for(let ae=0;ae<un;ae++)B.setValue(D,"_gl_DrawID",ae),Mt.render(en[ae]/yt,Le[ae])}else if(z.isInstancedMesh)Mt.renderInstances(De,mt,z.count);else if(X.isInstancedBufferGeometry){let en=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Le=Math.min(X.instanceCount,en);Mt.renderInstances(De,mt,Le)}else Mt.render(De,mt)};function Vn(x,P,X,O){Y!==null&&x.isNodeMaterial&&Y.setObject(O,x),vt===!0&&J.setState(x,X,!1),x.transparent===!0&&x.side===Bn&&x.forceSinglePass===!1?(x.side=Mn,x.needsUpdate=!0,En(x,P,O),x.side=Zi,x.needsUpdate=!0,En(x,P,O),x.side=Bn):En(x,P,O)}this.compile=function(x,P,X=null){X===null&&(X=x),Y!==null&&Y.renderStart(x,P,X),S=H.get(X),S.init(P),T.push(S),X.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),x!==X&&x.traverseVisible(function(z){z.isLight&&z.layers.test(P.layers)&&(S.pushLight(z),z.castShadow&&S.pushShadow(z))}),S.setupLights(),Y!==null&&Y.updateLights(S.state.lightsArray),Kt=this.localClippingEnabled,vt=J.init(this.clippingPlanes,Kt),vt===!0&&J.setGlobalState(this.clippingPlanes,P),Y!==null&&ce.render(S.state.shadowsArray,X,P);let O=new Set;return x.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;let _e=z.material;if(_e)if(Array.isArray(_e))for(let Pe=0;Pe<_e.length;Pe++){let de=_e[Pe];Vn(de,X,P,z),O.add(de)}else Vn(_e,X,P,z),O.add(_e)}),S=T.pop(),Y!==null&&Y.renderEnd(),O},this.compileAsync=function(x,P,X=null){let O=this.compile(x,P,X);return new Promise(z=>{function _e(){if(O.forEach(function(Pe){let ye=oe.get(Pe).currentProgram;(ye===void 0||ye.isReady())&&O.delete(Pe)}),O.size===0){z(x);return}setTimeout(_e,10)}xt.get("KHR_parallel_shader_compile")!==null?_e():setTimeout(_e,10)})};let Ts=null;function xr(x){Ts&&Ts(x)}function _r(){cn.stop()}function br(){cn.start()}let cn=new Gd;cn.setAnimationLoop(xr),typeof self<"u"&&cn.setContext(self),this.setAnimationLoop=function(x){Ts=x,j.setAnimationLoop(x),x===null?cn.stop():cn.start()},j.addEventListener("sessionstart",_r),j.addEventListener("sessionend",br),this.render=function(x,P){if(P!==void 0&&P.isCamera!==!0){We("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;Y!==null&&Y.renderStart(x,P);let X=j.enabled===!0&&j.isPresenting===!0,O=N!==null&&(ie===null||X)&&N.begin(I,ie);if(x.matrixWorldAutoUpdate===!0&&x.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),j.enabled===!0&&j.isPresenting===!0&&(N===null||N.isCompositing()===!1)&&(j.cameraAutoUpdate===!0&&j.updateCamera(P),P=j.getCamera()),x.isScene===!0&&x.onBeforeRender(I,x,P,ie),S=H.get(x,T.length),S.init(P),S.state.textureUnits=se.getTextureUnits(),T.push(S),et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),P.isArrayCamera?It.setFromArrayCamera(P):Fe.setFromProjectionMatrix(et,Un,P.reversedDepth),Kt=this.localClippingEnabled,vt=J.init(this.clippingPlanes,Kt),E=le.get(x,f.length),E.init(),f.push(E),this.info.render.frame++,j.enabled===!0&&j.isPresenting===!0){let Pe=I.xr.getDepthSensingMesh();Pe!==null&&As(Pe,P,-1/0,I.sortObjects)}As(x,P,0,I.sortObjects),E.finish(),Y!==null&&Y.updateLights(S.state.lightsArray),I.sortObjects===!0&&E.sort(Ge,kt),Ft=j.enabled===!1||j.isPresenting===!1||j.hasDepthSensing()===!1,Ft&&me.addToRenderList(E,x),this.info.autoReset===!0&&this.info.reset(),vt===!0&&J.beginShadows();let z=S.state.shadowsArray;if(ce.render(z,x,P),vt===!0&&J.endShadows(),(O&&N.hasRenderPass())===!1){let Pe=E.opaque,de=E.transmissive;if(S.setupLights(),P.isArrayCamera){let ye=P.cameras;if(de.length>0)for(let Ne=0,Be=ye.length;Ne<Be;Ne++){let at=ye[Ne];nt(Pe,de,x,at)}Ft&&me.render(x);for(let Ne=0,Be=ye.length;Ne<Be;Ne++){let at=ye[Ne];_i(E,x,at,at.viewport)}}else de.length>0&&nt(Pe,de,x,P),Ft&&me.render(x),_i(E,x,P)}ie!==null&&W===0&&(se.updateMultisampleRenderTarget(ie),se.updateRenderTargetMipmap(ie)),O&&N.end(I),x.isScene===!0&&x.onAfterRender(I,x,P),ve.resetDefaultState(),q=-1,F=null,T.pop(),T.length>0?(S=T[T.length-1],se.setTextureUnits(S.state.textureUnits),vt===!0&&J.setGlobalState(I.clippingPlanes,S.state.camera)):S=null,f.pop(),f.length>0?E=f[f.length-1]:E=null,Y!==null&&Y.renderEnd()};function As(x,P,X,O){if(x.visible===!1)return;if(x.layers.test(P.layers)){if(x.isGroup)X=x.renderOrder;else if(x.isLOD)x.autoUpdate===!0&&x.update(P);else if(x.isLight)S.pushLight(x),x.castShadow&&S.pushShadow(x);else if(x.isSprite){let Pe=P.isArrayCamera?It:Fe;if(!x.frustumCulled||x.intersectsFrustum(Pe)){O&&Gt.setFromMatrixPosition(x.matrixWorld).applyMatrix4(et);let de=K.update(x),ye=x.material;ye.visible&&E.push(x,de,ye,X,Gt.z,null,P)}}else if(x.isMesh||x.isLine||x.isPoints){let Pe=P.isArrayCamera?It:Fe;if(!x.frustumCulled||x.intersectsFrustum(Pe)){let de=K.update(x),ye=x.material;if(O&&(x.boundingSphere!==void 0?(x.boundingSphere===null&&x.computeBoundingSphere(),Gt.copy(x.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),Gt.copy(de.boundingSphere.center)),Gt.applyMatrix4(x.matrixWorld).applyMatrix4(et)),Array.isArray(ye)){let Ne=de.groups;for(let Be=0,at=Ne.length;Be<at;Be++){let De=Ne[Be],tt=ye[De.materialIndex];tt&&tt.visible&&E.push(x,de,tt,X,Gt.z,De,P)}}else ye.visible&&E.push(x,de,ye,X,Gt.z,null,P)}}}let _e=x.children;for(let Pe=0,de=_e.length;Pe<de;Pe++)As(_e[Pe],P,X,O)}function _i(x,P,X,O){let{opaque:z,transmissive:_e,transparent:Pe}=x;S.setupLightsView(X),vt===!0&&J.setGlobalState(I.clippingPlanes,X),O&&R.viewport(fe.copy(O)),z.length>0&&Es(z,P,X),_e.length>0&&Es(_e,P,X),Pe.length>0&&Es(Pe,P,X),R.buffers.depth.setTest(!0),R.buffers.depth.setMask(!0),R.buffers.color.setMask(!0),R.setPolygonOffset(!1)}function nt(x,P,X,O){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(S.state.transmissionRenderTarget[O.id]===void 0){let De=xt.has("EXT_color_buffer_half_float")||xt.has("EXT_color_buffer_float");S.state.transmissionRenderTarget[O.id]=new _n(1,1,{generateMipmaps:!0,type:De?Zn:kn,minFilter:Di,samples:Math.max(4,pt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:lt.workingColorSpace})}let _e=S.state.transmissionRenderTarget[O.id],Pe=O.viewport||fe;_e.setSize(Pe.z*I.transmissionResolutionScale,Pe.w*I.transmissionResolutionScale);let de=I.getRenderTarget(),ye=I.getActiveCubeFace(),Ne=I.getActiveMipmapLevel();I.setRenderTarget(_e),I.getClearColor(ee),xe=I.getClearAlpha(),xe<1&&I.setClearColor(16777215,.5),I.clear(),Ft&&me.render(X);let Be=I.toneMapping;I.toneMapping=hi;let at=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),S.setupLightsView(O),vt===!0&&J.setGlobalState(I.clippingPlanes,O),Es(x,X,O),se.updateMultisampleRenderTarget(_e),se.updateRenderTargetMipmap(_e),xt.has("WEBGL_multisampled_render_to_texture")===!1){let De=!1;for(let tt=0,mt=P.length;tt<mt;tt++){let ht=P[tt],{object:Mt,geometry:en,material:Le,group:un}=ht;if(Le.side===Bn&&Mt.layers.test(O.layers)){let yt=Le.side;Le.side=Mn,Le.needsUpdate=!0,dn(Mt,X,O,en,Le,un),Le.side=yt,Le.needsUpdate=!0,De=!0}}De===!0&&(se.updateMultisampleRenderTarget(_e),se.updateRenderTargetMipmap(_e))}I.setRenderTarget(de,ye,Ne),I.setClearColor(ee,xe),at!==void 0&&(O.viewport=at),I.toneMapping=Be}function Es(x,P,X){let O=P.isScene===!0?P.overrideMaterial:null;for(let z=0,_e=x.length;z<_e;z++){let Pe=x[z],{object:de,geometry:ye,group:Ne}=Pe,Be=Pe.material;Be.allowOverride===!0&&O!==null&&(Be=O),de.layers.test(X.layers)&&dn(de,P,X,ye,Be,Ne)}}function dn(x,P,X,O,z,_e){Y!==null&&z.isNodeMaterial&&Y.setObject(x,z),x.onBeforeRender(I,P,X,O,z,_e),x.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,x.matrixWorld),x.normalMatrix.getNormalMatrix(x.modelViewMatrix),z.onBeforeRender(I,P,X,O,x,_e),z.transparent===!0&&z.side===Bn&&z.forceSinglePass===!1?(z.side=Mn,z.needsUpdate=!0,I.renderBufferDirect(X,P,O,z,x,_e),z.side=Zi,z.needsUpdate=!0,I.renderBufferDirect(X,P,O,z,x,_e),z.side=Bn):I.renderBufferDirect(X,P,O,z,x,_e),x.onAfterRender(I,P,X,O,z,_e)}function Fi(x){let P=0;for(let X of x)X.texture!==null&&P++;return P}function En(x,P,X){P.isScene!==!0&&(P=Vt);let O=oe.get(x),z=S.state.lights,_e=S.state.shadowsArray,Pe=z.state.version,de=V.getParameters(x,z.state,_e,P,X,S.state.lightProbeGridArray),ye=V.getProgramCacheKey(de),Ne=O.programs;O.environment=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,O.fog=P.fog;let Be=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap;O.envMap=b.get(x.envMap||O.environment,Be),O.envMapRotation=O.environment!==null&&x.envMap===null?P.environmentRotation:x.envMapRotation,Ne===void 0&&(x.addEventListener("dispose",je),Ne=new Map,O.programs=Ne,O.programVariants=new Map);let at=Ne.get(ye);if(at!==void 0){if(O.currentProgram===at&&O.lightsStateVersion===Pe)return Cs(x,de),at}else de.uniforms=V.getUniforms(x),Y!==null&&x.isNodeMaterial&&Y.build(x,X,de),x.onBeforeCompile(de,I),at=V.acquireProgram(de,ye),Ne.set(ye,at),O.uniforms=de.uniforms;let De=O.uniforms;return(!x.isShaderMaterial&&!x.isRawShaderMaterial||x.clipping===!0)&&(De.clippingPlanes=J.uniform),Cs(x,de),O.needsLights=wr(x),O.lightsStateVersion=Pe,O.needsLights&&(De.ambientLightColor.value=z.state.ambient,De.sunLights.value=z.state.sun,De.sunLightShadows.value=z.state.sunShadow,De.directionalLights.value=z.state.directional,De.directionalLightShadows.value=z.state.directionalShadow,De.spotLights.value=z.state.spot,De.spotLightShadows.value=z.state.spotShadow,De.rectAreaLights.value=z.state.rectArea,De.ltc_1.value=z.state.rectAreaLTC1,De.ltc_2.value=z.state.rectAreaLTC2,De.pointLights.value=z.state.point,De.pointLightShadows.value=z.state.pointShadow,De.hemisphereLights.value=z.state.hemi,De.sunShadowMatrix.value=z.state.sunShadowMatrix,De.sunShadowCascade.value=z.state.sunShadowCascade,De.directionalShadowMatrix.value=z.state.directionalShadowMatrix,De.spotLightMatrix.value=z.state.spotLightMatrix,De.spotLightMap.value=z.state.spotLightMap,De.pointShadowMatrix.value=z.state.pointShadowMatrix),O.numLightProbeGrids=Fi(S.state.lightProbeGridArray),O.currentProgram=at,O.uniformsList=null,at}function bi(x,P,X,O,z){let _e=oe.get(x),Pe=_e.currentProgram.id+","+O+","+z,de=_e.programVariants.get(Pe);return de===void 0?(de=En(x,P,X),_e.programVariants.set(Pe,de)):(_e.currentProgram=de,_e.uniformsList=null,_e.outputColorSpace=O,_e.toneMapping=z),de}function Oi(x){if(x.uniformsList===null){let P=x.currentProgram.getUniforms();x.uniformsList=nr.seqWithValue(P.seq,x.uniforms)}return x.uniformsList}function Cs(x,P){let X=oe.get(x);X.outputColorSpace=P.outputColorSpace,X.batching=P.batching,X.batchingColor=P.batchingColor,X.instancing=P.instancing,X.instancingColor=P.instancingColor,X.instancingMorph=P.instancingMorph,X.skinning=P.skinning,X.morphTargets=P.morphTargets,X.morphNormals=P.morphNormals,X.morphColors=P.morphColors,X.morphTargetsCount=P.morphTargetsCount,X.numClippingPlanes=P.numClippingPlanes,X.numIntersection=P.numClipIntersection,X.vertexAlphas=P.vertexAlphas,X.vertexTangents=P.vertexTangents,X.toneMapping=P.toneMapping}function Bi(x,P,X,O,z){P.isScene!==!0&&(P=Vt),se.resetTextureUnits();let _e=P.fog,Pe=O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial?P.environment:null,de=ie===null?I.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:lt.workingColorSpace,ye=O.isMeshStandardMaterial||O.isMeshLambertMaterial&&!O.envMap||O.isMeshPhongMaterial&&!O.envMap,Ne=b.get(O.envMap||Pe,ye),Be=O.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,at=!!X.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),De=!!X.morphAttributes.position,tt=!!X.morphAttributes.normal,mt=!!X.morphAttributes.color,ht=hi;O.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(ht=I.toneMapping);let Mt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,en=Mt!==void 0?Mt.length:0,Le=oe.get(O),un=S.state.lights;if(vt===!0&&(Kt===!0||x!==F)){let ot=x===F&&O.id===q;J.setState(O,x,ot)}let yt=!1,B=!1;O.version===Le.__version?Le.needsLights&&Le.lightsStateVersion!==un.state.version||z.isBatchedMesh&&Le.batching===!1||!z.isBatchedMesh&&Le.batching===!0||z.isBatchedMesh&&Le.batchingColor===!0&&z._colorsTexture===null||z.isBatchedMesh&&Le.batchingColor===!1&&z._colorsTexture!==null||z.isInstancedMesh&&Le.instancing===!1||!z.isInstancedMesh&&Le.instancing===!0||z.isSkinnedMesh&&Le.skinning===!1||!z.isSkinnedMesh&&Le.skinning===!0||z.isInstancedMesh&&Le.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Le.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Le.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Le.instancingMorph===!1&&z.morphTexture!==null||Le.envMap!==Ne||O.fog===!0&&Le.fog!==_e||Le.numClippingPlanes!==void 0&&(Le.numClippingPlanes!==J.numPlanes||Le.numIntersection!==J.numIntersection)||Le.vertexAlphas!==Be||Le.vertexTangents!==at||Le.morphTargets!==De||Le.morphNormals!==tt||Le.morphColors!==mt||Le.morphTargetsCount!==en||Le.numLightProbeGrids!==Fi(S.state.lightProbeGridArray)?yt=!0:(Le.outputColorSpace!==de||Le.toneMapping!==ht)&&(B=!0):(yt=!0,Le.__version=O.version);let ae=Le.currentProgram;(yt===!0||B===!0)&&(ae=B===!0?bi(O,P,z,de,ht):En(O,P,z),Y&&O.isNodeMaterial&&Y.onUpdateProgram(O,ae,Le));let Re=!1,dt=!1,ze=!1,be=ae.getUniforms(),Ve=Le.uniforms;if(R.useProgram(ae.program)&&(Re=!0,dt=!0,ze=!0),O.id!==q&&(q=O.id,dt=!0),Re||F!==x){R.buffers.depth.getReversed()&&x.reversedDepth!==!0&&(x._reversedDepth=!0,x.updateProjectionMatrix()),be.setValue(D,"projectionMatrix",x.projectionMatrix),be.setValue(D,"viewMatrix",x.matrixWorldInverse);let Oe=be.map.cameraPosition;Oe!==void 0&&Oe.setValue(D,jt.setFromMatrixPosition(x.matrixWorld)),pt.logarithmicDepthBuffer&&be.setValue(D,"logDepthBufFC",2/(Math.log(x.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&be.setValue(D,"isOrthographic",x.isOrthographicCamera===!0),F!==x&&(F=x,dt=!0,ze=!0)}if(Le.needsLights&&(un.state.sunShadowMap.length>0&&be.setValue(D,"sunShadowMap",un.state.sunShadowMap,se),un.state.directionalShadowMap.length>0&&be.setValue(D,"directionalShadowMap",un.state.directionalShadowMap,se),un.state.spotShadowMap.length>0&&be.setValue(D,"spotShadowMap",un.state.spotShadowMap,se),un.state.pointShadowMap.length>0&&be.setValue(D,"pointShadowMap",un.state.pointShadowMap,se)),z.isSkinnedMesh){be.setOptional(D,z,"bindMatrix"),be.setOptional(D,z,"bindMatrixInverse");let ot=z.skeleton;ot&&(ot.boneTexture===null&&ot.computeBoneTexture(),be.setValue(D,"boneTexture",ot.boneTexture,se))}z.isBatchedMesh&&(be.setOptional(D,z,"batchingTexture"),be.setValue(D,"batchingTexture",z._matricesTexture,se),be.setOptional(D,z,"batchingIdTexture"),be.setValue(D,"batchingIdTexture",z._indirectTexture,se),be.setOptional(D,z,"batchingColorTexture"),z._colorsTexture!==null&&be.setValue(D,"batchingColorTexture",z._colorsTexture,se));let rt=X.morphAttributes;if((rt.position!==void 0||rt.normal!==void 0||rt.color!==void 0)&&C.update(z,X,ae),(dt||Le.receiveShadow!==z.receiveShadow)&&(Le.receiveShadow=z.receiveShadow,be.setValue(D,"receiveShadow",z.receiveShadow)),(O.isMeshStandardMaterial||O.isMeshLambertMaterial||O.isMeshPhongMaterial)&&O.envMap===null&&P.environment!==null&&(Ve.envMapIntensity.value=P.environmentIntensity),Ve.dfgLUT!==void 0&&(Ve.dfgLUT.value=xx()),dt){if(be.setValue(D,"toneMappingExposure",I.toneMappingExposure),Le.needsLights&&zi(Ve,ze),_e&&O.fog===!0&&te.refreshFogUniforms(Ve,_e),te.refreshMaterialUniforms(Ve,O,we,Ue,S.state.transmissionRenderTarget[x.id]),Le.needsLights&&Le.numLightProbeGrids>0){let ot=A,Oe=0;for(let it of S.state.lightProbeGridArray)it.texture!==null&&(ot.textures[Oe]=it.texture,ot.min[Oe]=it.boundingBox.min,ot.max[Oe]=it.boundingBox.max,ot.resolution[Oe]=it.resolution,ot.intensity[Oe]=it.intensity,Oe++);for(let it in ot)ot[it].length=Oe;Ve.probesSH.value=ot.textures,Ve.probesMin.value=ot.min,Ve.probesMax.value=ot.max,Ve.probesResolution.value=ot.resolution,Ve.probesIntensity.value=ot.intensity}nr.upload(D,Oi(Le),Ve,se)}if(O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(nr.upload(D,Oi(Le),Ve,se),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&be.setValue(D,"center",z.center),be.setValue(D,"modelViewMatrix",z.modelViewMatrix),be.setValue(D,"normalMatrix",z.normalMatrix),be.setValue(D,"modelMatrix",z.matrixWorld),O.uniformsGroups!==void 0){let ot=O.uniformsGroups;for(let Oe=0,it=ot.length;Oe<it;Oe++){let He=ot[Oe];ue.update(He,ae),ue.bind(He,ae)}}return ae}function zi(x,P){x.ambientLightColor.needsUpdate=P,x.sunLights.needsUpdate=P,x.sunLightShadows.needsUpdate=P,x.directionalLights.needsUpdate=P,x.directionalLightShadows.needsUpdate=P,x.pointLights.needsUpdate=P,x.pointLightShadows.needsUpdate=P,x.spotLights.needsUpdate=P,x.spotLightShadows.needsUpdate=P,x.rectAreaLights.needsUpdate=P,x.hemisphereLights.needsUpdate=P}function wr(x){return x.isMeshLambertMaterial||x.isMeshToonMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isShadowMaterial||x.isShaderMaterial&&x.lights===!0}this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return W},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(x,P,X){let O=oe.get(x);O.__autoAllocateDepthBuffer=x.resolveDepthBuffer===!1,O.__autoAllocateDepthBuffer===!1&&(O.__useRenderToTexture=!1),oe.get(x.texture).__webglTexture=P,oe.get(x.depthTexture).__webglTexture=O.__autoAllocateDepthBuffer?void 0:X,O.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(x,P){let X=oe.get(x);X.__webglFramebuffer=P,X.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(x,P=0,X=0){ie=x,ne=P,W=X;let O=null,z=!1,_e=!1;if(x){let de=oe.get(x);if(de.__useDefaultFramebuffer!==void 0){R.bindFramebuffer(D.FRAMEBUFFER,de.__webglFramebuffer),fe.copy(x.viewport),Ce.copy(x.scissor),Ze=x.scissorTest,R.viewport(fe),R.scissor(Ce),R.setScissorTest(Ze),q=-1;return}else if(de.__webglFramebuffer===void 0)se.setupRenderTarget(x);else if(de.__hasExternalTextures)se.rebindTextures(x,oe.get(x.texture).__webglTexture,oe.get(x.depthTexture).__webglTexture);else if(x.depthBuffer){let Be=x.depthTexture;if(de.__boundDepthTexture!==Be){if(Be!==null&&oe.has(Be)&&(x.width!==Be.image.width||x.height!==Be.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");se.setupDepthRenderbuffer(x)}}let ye=x.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(_e=!0);let Ne=oe.get(x).__webglFramebuffer;x.isWebGLCubeRenderTarget?(Array.isArray(Ne[P])?O=Ne[P][X]:O=Ne[P],z=!0):x.samples>0&&se.useMultisampledRTT(x)===!1?O=oe.get(x).__webglMultisampledFramebuffer:Array.isArray(Ne)?O=Ne[X]:O=Ne,fe.copy(x.viewport),Ce.copy(x.scissor),Ze=x.scissorTest}else fe.copy(Ee).multiplyScalar(we).round(),Ce.copy(Ke).multiplyScalar(we).round(),Ze=ut;if(X!==0&&(O=k),R.bindFramebuffer(D.FRAMEBUFFER,O)&&R.drawBuffers(x,O),R.viewport(fe),R.scissor(Ce),R.setScissorTest(Ze),z){let de=oe.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+P,de.__webglTexture,X)}else if(_e){let de=P;for(let ye=0;ye<x.textures.length;ye++){let Ne=oe.get(x.textures[ye]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+ye,Ne.__webglTexture,X,de)}}else if(x!==null&&X!==0){let de=oe.get(x.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,de.__webglTexture,X)}q=-1};function Is(x){let P=oe.get(x);return(P.__readFormat!==x.format||P.__readType!==x.type)&&(P.__readFormat=x.format,P.__readType=x.type,P.__formatReadable=pt.textureFormatReadable(x.format),P.__typeReadable=pt.textureTypeReadable(x.type)),P}this.readRenderTargetPixels=function(x,P,X,O,z,_e,Pe,de=0){if(!(x&&x.isWebGLRenderTarget)){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Pe!==void 0&&(ye=ye[Pe]),Array.isArray(ye)&&(ye=ye[0]),ye){let Ne=R.getBoundFramebuffer(D.READ_FRAMEBUFFER);R.bindFramebuffer(D.READ_FRAMEBUFFER,ye);try{let Be=x.textures[de],at=Be.format,De=Be.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let tt=Is(Be);if(tt.__formatReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(tt.__typeReadable===!1){We("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=x.width-O&&X>=0&&X<=x.height-z&&D.readPixels(P,X,O,z,he.convert(at),he.convert(De),_e)}finally{R.bindFramebuffer(D.READ_FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(x,P,X,O,z,_e,Pe,de=0){if(!(x&&x.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=oe.get(x).__webglFramebuffer;if(x.isWebGLCubeRenderTarget&&Pe!==void 0&&(ye=ye[Pe]),Array.isArray(ye)&&(ye=ye[0]),ye)if(P>=0&&P<=x.width-O&&X>=0&&X<=x.height-z){let Ne=R.getBoundFramebuffer(D.READ_FRAMEBUFFER);R.bindFramebuffer(D.READ_FRAMEBUFFER,ye);let Be=x.textures[de],at=Be.format,De=Be.type;x.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+de);let tt=Is(Be);if(tt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(tt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let mt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.bufferData(D.PIXEL_PACK_BUFFER,_e.byteLength,D.STREAM_READ),D.readPixels(P,X,O,z,he.convert(at),he.convert(De),0),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),R.bindFramebuffer(D.READ_FRAMEBUFFER,Ne);let ht=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await pd(D,ht,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,mt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,_e),D.bindBuffer(D.PIXEL_PACK_BUFFER,null),D.deleteBuffer(mt),D.deleteSync(ht),_e}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(x,P=null,X=0){let O=Math.pow(2,-X),z=Math.floor(x.image.width*O),_e=Math.floor(x.image.height*O),Pe=P!==null?P.x:0,de=P!==null?P.y:0;se.setTexture2D(x,0),R.activeTexture(D.TEXTURE0),D.copyTexSubImage2D(D.TEXTURE_2D,X,0,0,Pe,de,z,_e),R.unbindTexture()},this.copyTextureToTexture=function(x,P,X=null,O=null,z=0,_e=0){let Pe,de,ye,Ne,Be,at,De,tt,mt,ht=x.isCompressedTexture?x.mipmaps[_e]:x.image;if(X!==null)Pe=X.max.x-X.min.x,de=X.max.y-X.min.y,ye=X.isBox3?X.max.z-X.min.z:1,Ne=X.min.x,Be=X.min.y,at=X.isBox3?X.min.z:0;else{let be=Math.pow(2,-z);Pe=Math.floor(x.width*be),de=Math.floor(x.height*be),x.isDataArrayTexture?ye=ht.depth:x.isData3DTexture?ye=Math.floor(ht.depth*be):ye=1,Ne=0,Be=0,at=0}O!==null?(De=O.x,tt=O.y,mt=O.z):(De=0,tt=0,mt=0);let Mt=he.convert(P.format),en=he.convert(P.type),Le;P.isData3DTexture?(se.setTexture3D(P,0),Le=D.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(se.setTexture2DArray(P,0),Le=D.TEXTURE_2D_ARRAY):(se.setTexture2D(P,0),Le=D.TEXTURE_2D),R.activeTexture(D.TEXTURE0),R.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,P.flipY),R.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),R.pixelStorei(D.UNPACK_ALIGNMENT,P.unpackAlignment);let un=R.getParameter(D.UNPACK_ROW_LENGTH),yt=R.getParameter(D.UNPACK_IMAGE_HEIGHT),B=R.getParameter(D.UNPACK_SKIP_PIXELS),ae=R.getParameter(D.UNPACK_SKIP_ROWS),Re=R.getParameter(D.UNPACK_SKIP_IMAGES);R.pixelStorei(D.UNPACK_ROW_LENGTH,ht.width),R.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ht.height),R.pixelStorei(D.UNPACK_SKIP_PIXELS,Ne),R.pixelStorei(D.UNPACK_SKIP_ROWS,Be),R.pixelStorei(D.UNPACK_SKIP_IMAGES,at);let dt=x.isDataArrayTexture||x.isData3DTexture,ze=P.isDataArrayTexture||P.isData3DTexture;if(x.isDepthTexture){let be=oe.get(x),Ve=oe.get(P),rt=oe.get(be.__renderTarget),ot=oe.get(Ve.__renderTarget);R.bindFramebuffer(D.READ_FRAMEBUFFER,rt.__webglFramebuffer),R.bindFramebuffer(D.DRAW_FRAMEBUFFER,ot.__webglFramebuffer);for(let Oe=0;Oe<ye;Oe++)dt&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.get(x).__webglTexture,z,at+Oe),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,oe.get(P).__webglTexture,_e,mt+Oe)),D.blitFramebuffer(Ne,Be,Ne+Pe,Be+de,De,tt,De+Pe,tt+de,D.DEPTH_BUFFER_BIT,D.NEAREST);R.bindFramebuffer(D.READ_FRAMEBUFFER,null),R.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(z!==0||x.isRenderTargetTexture||oe.has(x)){let be=oe.get(x),Ve=oe.get(P);R.bindFramebuffer(D.READ_FRAMEBUFFER,G),R.bindFramebuffer(D.DRAW_FRAMEBUFFER,Z);for(let rt=0;rt<ye;rt++)dt?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,be.__webglTexture,z,at+rt):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,be.__webglTexture,z),ze?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ve.__webglTexture,_e,mt+rt):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ve.__webglTexture,_e),z!==0?D.blitFramebuffer(Ne,Be,Ne+Pe,Be+de,De,tt,De+Pe,tt+de,D.COLOR_BUFFER_BIT,D.NEAREST):ze?D.copyTexSubImage3D(Le,_e,De,tt,mt+rt,Ne,Be,Pe,de):D.copyTexSubImage2D(Le,_e,De,tt,Ne,Be,Pe,de);R.bindFramebuffer(D.READ_FRAMEBUFFER,null),R.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else ze?x.isDataTexture||x.isData3DTexture?D.texSubImage3D(Le,_e,De,tt,mt,Pe,de,ye,Mt,en,ht.data):P.isCompressedArrayTexture?D.compressedTexSubImage3D(Le,_e,De,tt,mt,ht.width,ht.height,ye,Mt,ht.data):D.texSubImage3D(Le,_e,De,tt,mt,Pe,de,ye,Mt,en,ht):x.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,_e,De,tt,Pe,de,Mt,en,ht.data):x.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,_e,De,tt,ht.width,ht.height,Mt,ht.data):D.texSubImage2D(D.TEXTURE_2D,_e,De,tt,Pe,de,Mt,en,ht);R.pixelStorei(D.UNPACK_ROW_LENGTH,un),R.pixelStorei(D.UNPACK_IMAGE_HEIGHT,yt),R.pixelStorei(D.UNPACK_SKIP_PIXELS,B),R.pixelStorei(D.UNPACK_SKIP_ROWS,ae),R.pixelStorei(D.UNPACK_SKIP_IMAGES,Re),_e===0&&P.generateMipmaps===!0&&P.mipmapsAutoUpdate===!0&&D.generateMipmap(Le),R.unbindTexture()},this.initRenderTarget=function(x){oe.get(x).__webglFramebuffer===void 0&&se.setupRenderTarget(x)},this.initTexture=function(x){x.isCubeTexture?se.setTextureCube(x,0):x.isData3DTexture?se.setTexture3D(x,0):x.isDataArrayTexture||x.isCompressedArrayTexture?se.setTexture2DArray(x,0):se.setTexture2D(x,0),R.unbindTexture()},this.resetState=function(){ne=0,W=0,ie=null,R.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Un}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var Zd="1.3.32";function sf(n,e,t){return Math.max(n,Math.min(e,t))}function _x(n,e,t){return(1-t)*n+t*e}function bx(n,e,t,i){return _x(n,e,1-Math.exp(-t*i))}function Qd(n,e){return(n%e+e)%e}var wx=.05,Sx=class{constructor(){Ae(this,"isRunning",!1);Ae(this,"value",0);Ae(this,"from",0);Ae(this,"to",0);Ae(this,"currentTime",0);Ae(this,"lerp");Ae(this,"duration");Ae(this,"easing");Ae(this,"onUpdate")}advance(n){if(!this.isRunning)return;let e=!1;if(this.duration&&this.easing){this.currentTime+=n;let t=sf(0,this.currentTime/this.duration,1);e=t>=1;let i=e?1:this.easing(t);this.value=this.from+(this.to-this.from)*i}else this.lerp?(this.value=bx(this.value,this.to,this.lerp*60,n),Math.abs(this.to-this.value)<wx&&(this.value=this.to,e=!0)):(this.value=this.to,e=!0);e&&this.stop(),this.onUpdate?.(this.value,e)}stop(){this.isRunning=!1}fromTo(n,e,{lerp:t,duration:i,easing:s,onStart:r,onUpdate:a}){this.from=this.value=n,this.to=e,this.lerp=t,this.duration=i,this.easing=s,this.currentTime=0,this.isRunning=!0,r?.(),this.onUpdate=a}};function Mx(n,e){let t;return function(...i){clearTimeout(t),t=setTimeout(()=>{t=void 0,n.apply(this,i)},e)}}var Tx=class{constructor(n,e,{autoResize:t=!0,debounce:i=250}={}){Ae(this,"wrapper");Ae(this,"content");Ae(this,"width",0);Ae(this,"height",0);Ae(this,"scrollHeight",0);Ae(this,"scrollWidth",0);Ae(this,"debouncedResize");Ae(this,"wrapperResizeObserver");Ae(this,"contentResizeObserver");Ae(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});Ae(this,"onWrapperResize",()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});Ae(this,"onContentResize",()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=n,this.content=e,t&&(this.debouncedResize=Mx(this.resize,i),this.wrapper instanceof Window?window.addEventListener("resize",this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener("resize",this.debouncedResize)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},rf=class{constructor(){Ae(this,"events",{})}emit(n,...e){let t=this.events[n]||[];for(let i=0,s=t.length;i<s;i++)t[i]?.(...e)}on(n,e){return this.events[n]?this.events[n].push(e):this.events[n]=[e],()=>{this.events[n]=this.events[n]?.filter(t=>e!==t)}}off(n,e){this.events[n]=this.events[n]?.filter(t=>e!==t)}destroy(){this.events={}}},ef=40,Ax=.875,Ex=new Set(["button","checkbox","image","reset","submit"]);function Cx(n,e){return n instanceof HTMLElement?n.matches("button, summary")||n instanceof HTMLInputElement&&Ex.has(n.type)?e===" ":n.isContentEditable||n.matches("input, textarea, select, video, audio, embed, object")||n.localName.includes("-")&&!n.shadowRoot:!1}function Ix({key:n,shiftKey:e},t,i,s){if(e&&n!==" ")return;let r=t*Ax;if(n==="ArrowUp")return{deltaX:0,deltaY:-40};if(n==="ArrowDown")return{deltaX:0,deltaY:ef};if(n==="ArrowLeft")return{deltaX:-40,deltaY:0};if(n==="ArrowRight")return{deltaX:ef,deltaY:0};if(n==="PageUp")return{deltaX:0,deltaY:-r};if(n==="PageDown")return{deltaX:0,deltaY:r};if(n===" ")return{deltaX:0,deltaY:e?-r:r};if(n==="Home")return{deltaX:0,deltaY:-i};if(n==="End")return{deltaX:0,deltaY:s-i}}var Rx=100/6,ts={passive:!1};function tf(n,e){return n===1?Rx:n===2?e:1}var Px=class{constructor(n,e={wheelMultiplier:1,touchMultiplier:1}){Ae(this,"element");Ae(this,"options");Ae(this,"touchStart",{x:0,y:0});Ae(this,"lastDelta",{x:0,y:0});Ae(this,"window",{width:0,height:0});Ae(this,"emitter",new rf);Ae(this,"onTouchStart",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:n})});Ae(this,"onTouchMove",n=>{let{clientX:e,clientY:t}=n.targetTouches?n.targetTouches[0]:n,i=-(e-this.touchStart.x)*this.options.touchMultiplier,s=-(t-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=e,this.touchStart.y=t,this.lastDelta={x:i,y:s},this.emitter.emit("scroll",{deltaX:i,deltaY:s,event:n})});Ae(this,"onTouchEnd",n=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:n})});Ae(this,"onWheel",n=>{let{deltaMode:e}=n,{deltaX:t,deltaY:i}=n,s=tf(e,this.window.width),r=tf(e,this.window.height);t*=s,i*=r,t*=this.options.wheelMultiplier,i*=this.options.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:i,event:n})});Ae(this,"onWindowResize",()=>{this.window={width:window.innerWidth,height:window.innerHeight}});this.element=n,this.options=e,window.addEventListener("resize",this.onWindowResize),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,ts),this.element.addEventListener("touchstart",this.onTouchStart,ts),this.element.addEventListener("touchmove",this.onTouchMove,ts),this.element.addEventListener("touchend",this.onTouchEnd,ts)}on(n,e){return this.emitter.on(n,e)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize),this.element.removeEventListener("wheel",this.onWheel,ts),this.element.removeEventListener("touchstart",this.onTouchStart,ts),this.element.removeEventListener("touchmove",this.onTouchMove,ts),this.element.removeEventListener("touchend",this.onTouchEnd,ts)}},nf=n=>Math.min(1,1.001-2**(-10*n)),ua=new WeakMap,af=class of{constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:i=e,smoothWheel:s=!0,syncTouch:r=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:l,easing:c,lerp:u=.1,infinite:g=!1,orientation:h="vertical",gestureOrientation:m=h==="horizontal"?"both":"vertical",touchMultiplier:y=1,wheelMultiplier:_=1,autoResize:p=!0,prevent:d,virtualScroll:w,overscroll:M=!0,autoRaf:A=!1,anchors:E=!1,autoToggle:S=!1,allowNestedScroll:f=!1,__experimental__naiveDimensions:T=!1,naiveDimensions:N=T,stopInertiaOnNavigate:I=!1,respectReducedMotion:U=!0,smoothKeyboard:Y=!1}={}){Ae(this,"_isScrolling",!1);Ae(this,"_isStopped",!1);Ae(this,"_isLocked",!1);Ae(this,"_isManuallyLocked",!1);Ae(this,"_preventNextNativeScrollEvent",!1);Ae(this,"_resetVelocityTimeout",null);Ae(this,"_rafId",null);Ae(this,"_isDraggingSelection",!1);Ae(this,"_pressedNode",null);Ae(this,"nestedInstances",new Set);Ae(this,"_nestedSweepFrame",0);Ae(this,"_adopter",null);Ae(this,"reducedMotionMediaQuery",window.matchMedia("(prefers-reduced-motion: reduce)"));Ae(this,"isTouching");Ae(this,"isIos");Ae(this,"time",0);Ae(this,"userData",{});Ae(this,"lastVelocity",0);Ae(this,"velocity",0);Ae(this,"direction",0);Ae(this,"options");Ae(this,"targetScroll");Ae(this,"animatedScroll");Ae(this,"animate",new Sx);Ae(this,"emitter",new rf);Ae(this,"dimensions");Ae(this,"virtualScroll");Ae(this,"onScrollEnd",e=>{e instanceof CustomEvent||(this.isScrolling==="smooth"||this.isScrolling===!1)&&e.stopPropagation()});Ae(this,"dispatchScrollendEvent",()=>{this.options.wrapper.dispatchEvent(new CustomEvent("scrollend",{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))});Ae(this,"onTransitionEnd",e=>{e.propertyName?.includes("overflow")&&e.target===this.rootElement&&this.checkOverflow()});Ae(this,"onClick",e=>{let t=e.composedPath().flatMap(s=>{if(!(s instanceof HTMLAnchorElement&&s.href))return[];try{return[new URL(s.href)]}catch{return[]}}),i=new URL(window.location.href);if(this.options.anchors){let s=t.find(r=>i.host===r.host&&i.pathname===r.pathname&&r.hash);if(s){let r=typeof this.options.anchors=="object"&&this.options.anchors?this.options.anchors:void 0,{hash:a}=s,o=document.getElementById(a.slice(1))?a:a.replace(/(?:%[\da-f]{2})+/gi,l=>{try{return decodeURIComponent(l)}catch{return l}});this.scrollTo(o,r);return}}if(this.options.stopInertiaOnNavigate&&t.some(s=>i.host===s.host&&i.pathname!==s.pathname)){this.internalReset();return}});Ae(this,"onPointerDown",e=>{e.button===1&&this.internalReset()});Ae(this,"onPress",e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))});Ae(this,"onKeyDownCapture",()=>{window.removeEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDown)});Ae(this,"onKeyDown",e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(Cx(t[0],e.key))return;let i=this._pressedNode?.deref();if(t[0]===document.body&&i?.isConnected){t=[];for(let r=i;r;r=r.parentNode??r.host??null)t.push(r)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let s=Ix(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?Qd(this.targetScroll,this.limit):this.targetScroll,this.limit);s&&this.onVirtualScroll({...s,event:e},t)});Ae(this,"onVirtualScroll",(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll=="function"&&this.options.virtualScroll(e)===!1)return;let{deltaX:i,deltaY:s,event:r}=e;if(this.emitter.emit("virtual-scroll",{deltaX:i,deltaY:s,event:r}),r.ctrlKey||r.lenisStopPropagation)return;let a=r.type.includes("touch"),o=r.type.includes("wheel"),l=r.type==="keydown";if(a&&this.isIos&&(r.type==="touchstart"&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(r)),this._isDraggingSelection)){r.type==="touchend"&&(this._isDraggingSelection=!1);return}this.isTouching=r.type==="touchstart"||r.type==="touchmove";let c=i===0&&s===0;if(this.options.syncTouch&&a&&r.type==="touchstart"&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let u=this.options.gestureOrientation==="vertical"&&s===0||this.options.gestureOrientation==="horizontal"&&i===0,g=this.options.allowNestedScroll==="smooth";if(c||u&&!g)return;let h=Math.abs(i)>=Math.abs(s)?"horizontal":"vertical";if(this._adopter&&h!==(this.isHorizontal?"horizontal":"vertical"))return;let m=t.slice(0,t.indexOf(this.rootElement)),y=this.options.prevent,_=S=>typeof y=="function"&&y?.(S)||S.hasAttribute?.("data-lenis-prevent")||h==="vertical"&&S.hasAttribute?.("data-lenis-prevent-vertical")||h==="horizontal"&&S.hasAttribute?.("data-lenis-prevent-horizontal")||a&&S.hasAttribute?.("data-lenis-prevent-touch")||o&&S.hasAttribute?.("data-lenis-prevent-wheel")||l&&S.hasAttribute?.("data-lenis-prevent-keyboard"),p=m.find(S=>S instanceof HTMLElement&&(_(S)||(this.options.allowNestedScroll||l)&&this.hasNestedScroll(S,{deltaX:i,deltaY:s})));if(p){g&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!m.slice(m.indexOf(p)).some(S=>S instanceof HTMLElement&&_(S))&&this.isNestedAdoptable(p)&&this.adoptNestedScroller(p,e);return}if(u)return;let d=this.options.syncTouch&&a||this.options.smoothWheel&&o||l,w=!d&&r.type==="touchmove"&&!r.cancelable;if(this.isStopped||this.isLocked&&!w){r.cancelable&&r.preventDefault();return}if(!d){this.isScrolling="native",this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),r.lenisStopPropagation=!0;return}let M=s;this.options.gestureOrientation==="both"?M=Math.abs(s)>Math.abs(i)?s:i:this.options.gestureOrientation==="horizontal"&&(M=i),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?M:s)>0||this.animatedScroll===this.limit&&(this._adopter?M:s)<0))&&(r.lenisStopPropagation=!0),r.cancelable&&r.preventDefault();let A=a&&this.options.syncTouch,E=a&&r.type==="touchend";E&&(M=Math.sign(M)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+M,{programmatic:!1,...A?{lerp:E?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})});Ae(this,"onNativeScroll",()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent){this._preventNextNativeScrollEvent=!1;return}if(this.isScrolling===!1||this.isScrolling==="native"){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling="native"),this.emit(),this.settleNativeScrollLater()}});Ae(this,"raf",e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let i of this.nestedInstances)i.time=t,i.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)});window.lenisVersion=Zd,window.lenis||(window.lenis={}),window.lenis.version=Zd,h==="horizontal"&&(window.lenis.horizontal=!0),r===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),(!e||e===document.documentElement)&&(e=window),typeof l=="number"&&typeof c!="function"?c=nf:typeof c=="function"&&typeof l!="number"&&(l=1),this.options={wrapper:e,content:t,eventsTarget:i,smoothWheel:s,syncTouch:r,syncTouchLerp:a,touchInertiaExponent:o,duration:l,easing:c,lerp:u,infinite:g,gestureOrientation:m,orientation:h,touchMultiplier:y,wheelMultiplier:_,autoResize:p,prevent:d,virtualScroll:w,overscroll:M,autoRaf:A,anchors:E,autoToggle:S,allowNestedScroll:f,naiveDimensions:N,stopInertiaOnNavigate:I,respectReducedMotion:U,smoothKeyboard:Y},this.dimensions=new Tx(e,t,{autoResize:p}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll),this.options.wrapper.addEventListener("scrollend",this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener("click",this.onClick),this.options.wrapper.addEventListener("pointerdown",this.onPointerDown),this.virtualScroll=new Px(i,{touchMultiplier:y,wheelMultiplier:_}),this.virtualScroll.on("scroll",this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.addEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener("transitionend",this.onTransitionEnd)),ua.set(this.rootElement,this)}static get(e){return ua.get(e)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),ua.get(this.rootElement)===this&&ua.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll),this.options.wrapper.removeEventListener("scrollend",this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener("pointerdown",this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener("click",this.onClick),this.options.smoothKeyboard&&(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keydown",this.onKeyDownCapture,{capture:!0}),window.removeEventListener("pointerdown",this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener("transitionend",this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}get overflow(){let e=this.isHorizontal?"overflow-x":"overflow-y";return getComputedStyle(this.rootElement)[e]}checkOverflow(){["hidden","clip"].includes(this.overflow)?this.internalStop():this.internalStart()}setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:"instant"}):this.options.wrapper.scrollTo({top:e,behavior:"instant"})}isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let i=e.targetTouches[0]??e.changedTouches[0];if(!i)return!1;let s=t.getRangeAt(0).getClientRects();if(s.length===0)return!1;let r=s[0],a=s[s.length-1],o=40,l=Math.hypot(i.clientX-r.left,i.clientY-r.top)<=o,c=Math.hypot(i.clientX-a.right,i.clientY-a.bottom)<=o;return l||c}resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit("scroll",this)}settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!=="smooth"&&(this.isScrolling===!1&&this.velocity===0||(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit()))},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){if(this.isStopped){if(this.options.autoToggle){this.rootElement.style.removeProperty("overflow");return}this.internalStart()}}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){if(!this.isStopped){if(this.options.autoToggle){this.rootElement.style.setProperty("overflow","clip");return}this.internalStop()}}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();!this.options.autoRaf||this._rafId!==null||(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:i=!1,lock:s=!1,programmatic:r=!0,lerp:a=r?this.options.lerp:void 0,duration:o=r?this.options.duration:void 0,easing:l=r?this.options.easing:void 0,onStart:c,onComplete:u,force:g=!1,userData:h}={}){if(this.prefersReducedMotion&&(r?i=!0:(a=1,o=void 0,l=void 0)),(this.isStopped||this._isLocked)&&!g)return;let m=e,y=t;if(typeof m=="string"&&["top","left","start","#"].includes(m))m=0;else if(typeof m=="string"&&["bottom","right","end"].includes(m))m=this.limit;else{let _=null;if(typeof m=="string"?(_=m.startsWith("#")?document.getElementById(m.slice(1)):document.querySelector(m),_||(m==="#top"?m=0:console.warn("Lenis: Target not found",m))):m instanceof Element&&(_=m),_){if(this.options.wrapper!==window){let E=this.rootElement.getBoundingClientRect();y-=this.isHorizontal?E.left:E.top}let p=_.getBoundingClientRect(),d=getComputedStyle(_),w=this.isHorizontal?Number.parseFloat(d.scrollMarginLeft):Number.parseFloat(d.scrollMarginTop),M=getComputedStyle(this.rootElement),A=this.isHorizontal?Number.parseFloat(M.scrollPaddingLeft):Number.parseFloat(M.scrollPaddingTop);m=(this.isHorizontal?p.left:p.top)+this.animatedScroll-(Number.isNaN(w)?0:w)-(Number.isNaN(A)?0:A)}}if(typeof m=="number"){if(m+=y,this.options.infinite){if(r){this.targetScroll=this.animatedScroll=this.scroll;let _=m-this.animatedScroll;_>this.limit/2?m-=this.limit:_<-this.limit/2&&(m+=this.limit)}}else m=sf(0,m,this.limit);if(m===this.targetScroll){c?.(this),u?.(this);return}if(this.userData=h??{},i){this.animatedScroll=this.targetScroll=m,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()});return}r||(this.targetScroll=m),typeof o=="number"&&typeof l!="function"?l=nf:typeof l=="function"&&typeof o!="number"&&(o=1),this.animate.fromTo(this.animatedScroll,m,{duration:o,easing:l,lerp:a,onStart:()=>{s&&(this.isLocked=!0),this.isScrolling="smooth",c?.(this)},onUpdate:(_,p)=>{this.isScrolling="smooth",this.lastVelocity=this.velocity,this.velocity=_-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=_,this.setScroll(this.scroll),r&&(this.targetScroll=_),p||this.emit(),p&&(this.internalReset(),this.emit(),u?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(ua.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(e,t){let i=getComputedStyle(e),s=["auto","overlay","scroll"].includes(i.overflowX)&&e.scrollWidth>e.clientWidth,r=["auto","overlay","scroll"].includes(i.overflowY)&&e.scrollHeight>e.clientHeight,a=s&&!r?"horizontal":"vertical",o=window.lenis?.horizontal,l=new of({wrapper:e,content:e.firstElementChild??e,eventsTarget:e,orientation:a,gestureOrientation:a,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});l._adopter=this,window.lenis&&(window.lenis.horizontal=o),this.nestedInstances.add(l),t.event.type.includes("touch")&&(l.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,l.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,l.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,l.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),l.onVirtualScroll(t)}hasNestedScroll(e,{deltaX:t,deltaY:i}){let s=Date.now();e._lenis||(e._lenis={});let r=e._lenis,a,o,l,c,u,g,h,m,y,_;if(s-(r.time??0)>2e3){r.time=Date.now();let f=window.getComputedStyle(e);if(r.computedStyle=f,a=["auto","overlay","scroll"].includes(f.overflowX),o=["auto","overlay","scroll"].includes(f.overflowY),u=["auto"].includes(f.overscrollBehaviorX),g=["auto"].includes(f.overscrollBehaviorY),r.hasOverflowX=a,r.hasOverflowY=o,!(a||o))return!1;h=e.scrollWidth,m=e.scrollHeight,y=e.clientWidth,_=e.clientHeight,l=h>y,c=m>_,r.isScrollableX=l,r.isScrollableY=c,r.scrollWidth=h,r.scrollHeight=m,r.clientWidth=y,r.clientHeight=_,r.hasOverscrollBehaviorX=u,r.hasOverscrollBehaviorY=g}else l=r.isScrollableX,c=r.isScrollableY,a=r.hasOverflowX,o=r.hasOverflowY,h=r.scrollWidth,m=r.scrollHeight,y=r.clientWidth,_=r.clientHeight,u=r.hasOverscrollBehaviorX,g=r.hasOverscrollBehaviorY;if(!(a&&l||o&&c))return!1;let p=Math.abs(t)>=Math.abs(i)?"horizontal":"vertical",d,w,M,A,E,S;if(p==="horizontal")d=Math.round(e.scrollLeft),w=h-y,M=t,A=a,E=l,S=u;else if(p==="vertical")d=Math.round(e.scrollTop),w=m-_,M=i,A=o,E=c,S=g;else return!1;return!S&&(d>=w||d<=0)?!0:(M>0?d<w:d>0)&&A&&E}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?Qd(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling==="smooth"}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e="lenis";return this.options.autoToggle&&(e+=" lenis-autoToggle"),this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isScrolling==="smooth"&&(e+=" lenis-smooth"),e}updateClassName(){this.cleanUpClassName(),this.className.split(" ").forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e==="lenis"||e.startsWith("lenis-"))&&this.rootElement.classList.remove(e)}};var Cu=`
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
}`,lf=`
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
}`,cf=Cu+`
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
}`,Iu=`
varying vec2 vU, vW;
void main(){ vU=uv; vec4 w=modelMatrix*vec4(position,1.); vW=w.xy; gl_Position=projectionMatrix*viewMatrix*w; }`,uf=Cu+`
uniform sampler2D tB; varying vec2 vU;
void main(){
  vec4 c=texture2D(tB,vU);
  float neck=mix(1.,.5,smoothstep(.45,.95,vU.y)*smoothstep(.13,.0,abs(vU.x-.5)));  // the chin shades the neck
  gl_FragColor=lightUp(c,texture2D(tB,vU,4.),texture2D(tB,vU,5.),neck);
}`,hf=`
attribute vec2 a, d; uniform float uFist; varying vec2 vO, vC, vW;
void main(){
  vec2 p=a+d*uFist; vO=a/vec2(980.,1389.); vC=(a+d)/vec2(980.,1389.);
  vec4 w=modelMatrix*vec4((p.x-548.)/1449.,(840.-p.y)/1449.,0.,1.); vW=w.xy;
  gl_Position=projectionMatrix*viewMatrix*w;
}`,df=Cu+`
uniform sampler2D tO,tC; uniform float uFist,uAlpha,uDim; varying vec2 vO, vC;
vec4 H(float b){ vec2 o=vec2(vO.x,1.-vO.y), c=vec2(vC.x,1.-vC.y); return mix(texture2D(tO,o,b),texture2D(tC,c,b),smoothstep(.4,.72,uFist)); }
void main(){
  vec4 o=lightUp(H(0.),H(4.2),H(5.),uDim);
  float f=smoothstep(1.,.80,vO.y)*uAlpha;
  gl_FragColor=o*f;
}`,Ru="varying vec2 vU; void main(){ vU=uv; gl_Position=vec4(position.xy,1.,1.); }",ff=`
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
}`,pf="attribute vec2 k; varying vec2 vK; varying vec3 vP; void main(){ vK=k; vec4 w=modelMatrix*vec4(position,1.); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }",mf=`
precision highp float; varying vec2 vK; varying vec3 vP; uniform vec3 uBack; uniform float uPow;
void main(){
  float e=abs(vK.x); float a=smoothstep(1.,.86,e);
  float rib=.8+.2*sin(vK.y*420.);
  vec3 c=vec3(.012,.013,.017)+uBack*uPow*(.05+pow(e,4.)*.42)*rib+vec3(.05)*exp(-pow((vK.x+.35)*5.,2.))*rib;
  gl_FragColor=vec4(c*a,a);
}`,gf=`attribute float life; attribute float size; varying float vL; uniform float uPx;
void main(){ vL=life; vec4 m=modelViewMatrix*vec4(position,1.); gl_Position=projectionMatrix*m; gl_PointSize=size*uPx*(life>0.?1.:0.); }`,yf=`precision highp float; varying float vL;
void main(){ float d=length(gl_PointCoord-.5)*2.; float a=exp(-d*d*5.)*clamp(vL*2.,0.,1.); vec3 c=mix(vec3(1.,.45,.08),vec3(1.,.93,.75),clamp(vL*1.3-.2,0.,1.)); gl_FragColor=vec4(c*a,0.); }`,vf=`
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
}`,xf=`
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
}`,_f=`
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
}`,bf=`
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
}`;var hn,da,wf=n=>{let e=hn.createBuffer(1,hn.sampleRate*n,hn.sampleRate),t=e.getChannelData(0);for(let s=0;s<t.length;s++)t[s]=Math.random()*2-1;let i=hn.createBufferSource();return i.buffer=e,i},Pl=(n,e,t)=>{let i=hn.createGain();return i.gain.setValueAtTime(n,e),i.gain.exponentialRampToValueAtTime(1e-4,e+t),i.connect(da),i},ns={on:!1,toggle(){return hn||(hn=new(window.AudioContext||window.webkitAudioContext),da=hn.createGain(),da.gain.value=0,da.connect(hn.destination)),this.on=!this.on,hn.resume(),da.gain.linearRampToValueAtTime(this.on?.8:0,hn.currentTime+.3),this.on},knock(n=1){if(!this.on)return;let e=hn.currentTime,t=hn.createOscillator();t.frequency.setValueAtTime(150,e),t.frequency.exponentialRampToValueAtTime(46,e+.13),t.connect(Pl(.7*n,e,.24)),t.start(e),t.stop(e+.3)},crack(n=1){if(!this.on)return;let e=hn.currentTime;for(let t=0;t<4;t++){let i=wf(.09),s=hn.createBiquadFilter(),r=e+Math.random()*.09;s.type="bandpass",s.frequency.value=2400+Math.random()*4200,s.Q.value=3,i.connect(s),s.connect(Pl(.5*n,r,.06)),i.start(r)}},shatter(){if(!this.on)return;let n=hn.currentTime,e=wf(1.4),t=hn.createBiquadFilter();t.type="highpass",t.frequency.value=1500,e.connect(t),t.connect(Pl(.5,n,1.1)),e.start(n),this.knock(1.2);for(let i=0;i<26;i++){let s=hn.createOscillator(),r=n+.05+Math.random()*1.1;s.frequency.value=2200+Math.random()*5200,s.connect(Pl(.05,r,.16)),s.start(r),s.stop(r+.2)}}},ha,rr,bs={prime(){ha??(ha=new(window.AudioContext||window.webkitAudioContext)),ha.resume()},start(n=92){this.prime(),this.stop();let e=ha,t=e.createGain();t.gain.value=.34,t.connect(e.destination);let i=e.createBuffer(1,e.sampleRate*.3,e.sampleRate),s=i.getChannelData(0);for(let _=0;_<s.length;_++)s[_]=Math.random()*2-1;let r=(_,p,d)=>{let w=e.createGain();return w.gain.setValueAtTime(_,p),w.gain.exponentialRampToValueAtTime(1e-4,p+d),w.connect(t),w},a=(_,p,d,w,M,A="sine")=>{let E=e.createOscillator();E.type=A,E.frequency.setValueAtTime(_,w),E.frequency.exponentialRampToValueAtTime(p,w+M*.6),E.connect(r(d,w,M)),E.start(w),E.stop(w+M)},o=(_,p,d,w)=>{let M=e.createBufferSource(),A=e.createBiquadFilter();M.buffer=i,A.type="highpass",A.frequency.value=_,M.connect(A),A.connect(r(p,d,w)),M.start(d),M.stop(d+w)},l=[0,10,...Math.random()<.5?[7]:[3,11]],c=[41.2,43.65,49,36.7][Math.floor(Math.random()*4)],u=[1,1,1.189,.891],g=Math.random()<.5?2:1,h=60/n/4,m=0,y=e.currentTime+.08;rr={g:t,id:setInterval(()=>{for(;y<e.currentTime+.3;){let _=m%16,p=Math.floor(m/16)%4,d=y+(m%2?h*.16:0);l.includes(_)&&(a(130,44,.95,d,.28),a(c*u[p],c*u[p],.55,d,.4,"triangle")),(_===4||_===12)&&(o(1500,.5,d,.17),a(210,150,.3,d,.1)),_%g===0&&o(7500,_%4===2?.2:.1,d,.05),m++,y+=h}},60)}},stop(){if(!rr)return;clearInterval(rr.id),rr.g.gain.setTargetAtTime(0,ha.currentTime,.12);let n=rr.g;setTimeout(()=>n.disconnect(),900),rr=null}};var Sf={rap:[["fPO76Jlnz6c","Coolio","Gangsta's Paradise"],["2zNSgSzhBfM","Macklemore & Ryan Lewis","Can't Hold Us"],["i58IH2D8sWQ","Lecrae","Blessings"],["fnlJw9H0xAM","NF","The Search"],["VrurenhpPxE","K'naan","Wavin' Flag"],["3JcmQONgXJM","Will Smith","Gettin' Jiggy Wit It"],["IwBS6QGsH_4","Will Smith","Miami"],["Jv8IqJm6q7w","Lecrae","I'll Find You"],["ZZjrSOaCHxA","Riderman","Warikiniraga"],["5WhRXGIpsHM","Bushali","Kinyatrap",1],["yAUE_P4dwWY","Bushali","Isaha",1],["RxaCHKvnLRM","Bull Dogg and Bushali","Yo Fam",1],["SD22kmvRkSQ","Ish Kevin and Bull Dogg","Mulla",1],["g4WoIHtAanU","KB and Lecrae","Miracles"],["EvzJsh-SwUo","Hulvey and Lecrae","Reasons"],["UyHh9tSU7JA","Hulvey","Can't Tell It All"],["fbHbTBP_u7U","NF","Let You Down"],["XbGs_qK2PQA","Eminem","Rap God",1],["uelHwf8o7_U","Eminem","Love The Way You Lie",1],["YVkUvmDQ3HY","Eminem","Without Me",1],["j5-yKhDd64s","Eminem","Not Afraid",1],["S9bCLPwzSC0","Eminem","Mockingbird",1],["tvTRZJ-4EyI","Kendrick Lamar","Humble",1],["H58vbez_m4E","Kendrick Lamar","Not Like Us",1],["xpVfcZ0ZcFM","Drake","God's Plan",1],["uxpDa-c-4Mc","Drake","Hotline Bling"],["6ONRf7h3Mdk","Travis Scott","Sicko Mode",1],["UceaB4D0jpo","Post Malone","Rockstar",1],["PsO6ZnUZI0g","Kanye West","Stronger",1],["5qm8PH4xAss","50 Cent","In Da Club",1],["QK8mJJJvaes","Macklemore and Ryan Lewis","Thrift Shop",1],["r7qovpFAGrQ","Lil Nas X","Old Town Road"],["WILNIXZr2oc","J. Cole","Middle Child",1],["eJO5HU_7_1w","Eminem","The Real Slim Shady",1],["_CL6n0FJZpk","Dr. Dre and Snoop Dogg","Still D.R.E.",1],["eXvBjCO19QY","2Pac","Changes",1],["_JZom_gVfuw","The Notorious B.I.G.","Juicy",1],["fGx6K90TmCI","DMX","X Gon' Give It To Ya",1],["RubBzkZzpUA","Drake","Started From The Bottom",1],["DRS_PpOrUZ4","Drake","In My Feelings",1],["NLZRYQMLDW4","Kendrick Lamar","DNA",1],["HfWLgELllZs","Kendrick Lamar and SZA","Luther",1],["JQbjS0_ZfJ0","Kendrick Lamar and SZA","All The Stars"],["Co0tTeuUVhU","Kanye West","Heartless",1],["L53gjP-TtGE","Kanye West","Power",1],["6vwNcNOTVzY","Kanye West","Gold Digger",1]],afrobeats:[["CQLsdm1ZYAw","Rema","Calm Down"],["D-YDEyuDxWU","CKay","Love Nwantiti"],["crtQSTYWtqE","Ayra Starr","Rush"],["OSBan_sH_b8","Davido","Unavailable"],["Ecl8Aod0Tl0","Burna Boy","On The Low"],["pekzpzNCNDQ","Fireboy DML and Ed Sheeran","Peru"],["RpZRtX2mQdc","Diamond Platnumz and Jason Derulo","Komasava Remix"],["g5rFro4XdZ0","Diamond Platnumz","Jeje"],["HCuTwNgY3_M","Diamond Platnumz and Koffi Olomide","Waah"],["Y_NTooezadU","Tems","Love Me Jeje"],["bbVZo4Yw7pI","Asake","Lonely At The Top"],["bLF90M96m2Q","Kizz Daniel and Tekno","Buga"],["421w1j87fEM","Burna Boy","Last Last",1],["helEv0kGHd4","Davido","If"],["jipQpjUA_o8","Wizkid and Tems","Essence"]],amapiano:[["fCZVL_8D048","Master KG","Jerusalema"],["XoiOOiuH8iI","Tyla","Water"],["WvxADzZMkEI","Uncle Waffles","Tanzania"],["Uf05LcydF7o","Kabza De Small","Sponono"],["oQKKCXXRcKE","Focalistic and Davido","Ke Star"]],rwandan:[["GYQ1I0-TcTI","Meddy","Slowly"],["WrIZRfv7n78","The Ben","Naremeye"],["2vDsy_5nQ7g","Bruce Melodie","Katerina"],["ojFQLTLVG3c","Bruce Melodie and Shaggy","When She's Around"],["nn8WTBH1OdQ","Element Ele\xE9eh","Kashe"],["lUHcnoIA43s","Yvan Buravan","Gusaakaara"],["7NxPIduCBQs","Chriss Eazy","Inana"],["McxELUpizgI","Bruce Melodie","Saa Moya"],["kwAvIaSN_B8","Bruce Melodie","Sowe"],["jafyUKxvNe8","Element Ele\xE9eh, Ross Kana and Bruce Melodie","Fou De Toi"],["X5n3ea-UNO0","Meddy","My Vow"],["9mj9uuujpmw","Meddy and The Ben","Lose Control"],["4bBcJ67wRaI","The Ben","Fine Girl"],["BtSHzIz340o","The Ben","Ni Forever"],["qPRWRklU7bA","The Ben","Habibi"],["16yEVs2g9PQ","Ariel Wayz and Juno Kizigenza","Away"],["TGACN-SZRXc","Bwiza and Juno Kizigenza","Soja"],["7-6Wav4kucI","Chriss Eazy","Edeni"],["t8qUlAmTzuU","Kivumbi King","Ituze"],["Pe46NCoudSQ","Kivumbi King","Keza"]],gospel:[["v5nfmtFzvvk","Israel Mbonyi","Nina Siri"],["xlSxTvUiJgw","Israel Mbonyi","Baho"],["Z8SPwT3nQZ8","Kirk Franklin","I Smile"],["mC-zw0zCCtg","Elevation Worship and Maverick City","Jireh"],["bGRlEdLLhSk","Vestine and Dorcas","Yebo"],["zdV-TiPS5n0","Vestine and Dorcas","Iriba"],["Q9xRrhJbwSg","Vestine and Dorcas","Ihema"],["aZK6duSZGY8","Vestine and Dorcas","Emmanuel"],["2uAGMMCYyx8","Vestine and Dorcas","Kumusaraba"],["dy9nwe9_xzw","Hillsong United","Oceans"],["29IxnsqOkmQ","Leeland","Way Maker"],["QM8jQHE5AAk","Sinach","Way Maker"],["nQWFzMvCfLE","Hillsong Worship","What A Beautiful Name"],["XtwIT8JjddM","Matt Redman","10,000 Reasons"],["9sE5kEnitqE","CeCe Winans","Goodness of God"],["n0FBb6hnwTo","Bethel Music","Goodness of God"],["Zp6aygmvzM4","Elevation Worship","The Blessing"],["Sc6SSHuZvQE","Bethel Music","Reckless Love"]],pop:[["ZbZSe6N_BXs","Pharrell Williams","Happy"],["OPf0YbXqDm0","Mark Ronson and Bruno Mars","Uptown Funk"],["JGwWNGJdvx8","Ed Sheeran","Shape of You"],["4NRXx6U8ABQ","The Weeknd","Blinding Lights"],["QtXby3twMmI","Coldplay","Adventure of a Lifetime"],["N000qglmmY0","Dua Lipa","Levitating"],["ApXoWvfEYVU","Post Malone and Swae Lee","Sunflower"],["wXhTHyIgQ_U","Post Malone","Circles"],["QYh6mYIJG2Y","Ariana Grande","7 rings",1],["fKopy74weus","Imagine Dragons","Thunder"],["kJQP7kiw5Fk","Luis Fonsi","Despacito"],["2Vv-BfVoq4g","Ed Sheeran","Perfect"],["lp-EO5I60KA","Ed Sheeran","Thinking Out Loud"],["nSDgHBxUbVQ","Ed Sheeran","Photograph"],["orJSJGHjBLI","Ed Sheeran","Bad Habits"],["RgKAFK5djSk","Wiz Khalifa and Charlie Puth","See You Again"],["09R8_2nJtjg","Maroon 5","Sugar"],["hT_nvWreIhg","OneRepublic","Counting Stars"],["CevxZvSJLk8","Katy Perry","Roar"],["YQHsXMglC9A","Adele","Hello"],["rYEDA3JcQqw","Adele","Rolling in the Deep"],["hLQl3WQQoQ0","Adele","Someone Like You"],["U3ASj1L6_sY","Adele","Easy On Me"],["60ItHLz5WEA","Alan Walker","Faded"],["fRh_vgS2dFE","Justin Bieber","Sorry"],["kffacxfA7G4","Justin Bieber","Baby"],["DK_0jXPuIr0","Justin Bieber","What Do You Mean"],["tQ0yjYUFKAE","Justin Bieber","Peaches",1],["kTJczUoc26U","The Kid Laroi and Justin Bieber","Stay",1],["nfWlot6h_JM","Taylor Swift","Shake It Off"],["e-ORhEE9VVg","Taylor Swift","Blank Space"],["b1kbLwvqugk","Taylor Swift","Anti-Hero"],["7wtfhZwyrcc","Imagine Dragons","Believer"],["mWRsgZuwf_8","Imagine Dragons","Demons"],["YykjpeuMNEk","Coldplay","Hymn for the Weekend"],["dvgZkm1xWPE","Coldplay","Viva La Vida"],["yKNxeF4KMsY","Coldplay","Yellow"],["k4V3Mo61fJM","Coldplay","Fix You"],["1G4isv_Fylg","Coldplay","Paradise"],["H5v3kku4y6Q","Harry Styles","As It Was"],["G7KNmW9a75Y","Miley Cyrus","Flowers"],["ic8j13piAhQ","Taylor Swift","Cruel Summer"],["gNi_6U5Pm_o","Olivia Rodrigo","good 4 u"],["DyDfgMOUjCI","Billie Eilish","bad guy"],["V1Pl8CzNzCw","Billie Eilish and Khalid","lovely"],["kPa7bsKwL-c","Lady Gaga and Bruno Mars","Die With A Smile"],["ekr2nIex040","Ros\xE9 and Bruno Mars","APT."],["PMivT7MJ41M","Bruno Mars","That's What I Like"],["LjhCEhWiKXk","Bruno Mars","Just The Way You Are"],["UqyT8IEBkvY","Bruno Mars","24K Magic"],["SR6iYWJxHqs","Bruno Mars","Grenade"],["34Na4j8AVgA","The Weeknd","Starboy"],["XXYlFuWEuKI","The Weeknd","Save Your Tears"],["sOnqjkJTMaA","Michael Jackson","Thriller"],["Zi_XLOBDo_Y","Michael Jackson","Billie Jean"],["oRdxUFDoQe0","Michael Jackson","Beat It"],["h_D3VFfhvs4","Michael Jackson","Smooth Criminal"],["pRpeEdMmmQ0","Shakira","Waka Waka"],["weeI1G46q0o","DJ Khaled and Justin Bieber","I'm the One",1],["IcrbM1l_BoI","Avicii","Wake Me Up"],["gCYcHz2k5x0","Martin Garrix","Animals"],["k2qgadSvNyU","Dua Lipa","New Rules"],["BQ0mxQXmLsk","Camila Cabello","Havana"],["3tmd-ClpJxA","Taylor Swift","Look What You Made Me Do"],["SDTZ7iX4vTQ","Foster the People","Pumped Up Kicks"],["FM7MFYoylVs","The Chainsmokers and Coldplay","Something Just Like This"],["0EVVKs6DQLo","Doja Cat and SZA","Kiss Me More",1],["tg00YEETFzg","Rihanna","We Found Love"],["bo_efYhYU2A","Lady Gaga and Bradley Cooper","Shallow"],["qrO4YZeyl0I","Lady Gaga","Bad Romance"],["bESGLojNYSo","Lady Gaga","Poker Face"],["0KSOMA3QBU0","Katy Perry","Dark Horse"],["QGJuMBdaqIw","Katy Perry","Firework"],["lY2yjAdbvdQ","Shawn Mendes","Treat You Better"],["VbfpW0pbvaU","Shawn Mendes","Stitches"],["nYh-n7EOtMA","Sia","Cheap Thrills"],["2vjPBrBU-TM","Sia","Chandelier"],["UtF6Jej8yb4","Avicii","The Nights"],["cHHLHGNpCSA","Avicii","Waiting For Love"],["papuvlVeZg8","Clean Bandit","Rockabye"],["zABLecsR5UE","Lewis Capaldi","Someone You Loved"],["Il0S8BoucSA","Ed Sheeran","Shivers"],["K0ibBPhiaG0","Ed Sheeran","Castle on the Hill"],["gl1aHhXnN1k","Ariana Grande","Thank U Next"],["eVli-tstM5E","Sabrina Carpenter","Espresso"],["cF1Na4AIecM","Sabrina Carpenter","Please Please Please"],["d5gf9dXbPi0","Billie Eilish","Birds of a Feather"],["dQw4w9WgXcQ","Rick Astley","Never Gonna Give You Up"],["9bZkp7q19f0","PSY","Gangnam Style"],["gdZLi9oWNZg","BTS","Dynamite"],["kOkQ4T5WO9E","Calvin Harris and Rihanna","This Is What You Came For"],["KEI4qSrkPAs","The Weeknd","Can't Feel My Face"]],"R and B":[["rywUS-ohqeE","Alicia Keys","No One"],["450p7goxZqg","John Legend","All of Me"],["vBy7FaapGRo","Daniel Caesar and H.E.R.","Best Part"],["x3bfa3DZ8JM","Khalid","Better"],["Ju8Hr50Ckwk","Alicia Keys","If I Ain't Got You"],["lWA2pjMjpBs","Rihanna","Diamonds"],["CvBfHwUxHIk","Rihanna","Umbrella"],["HL1UzIK-flA","Rihanna","Work",1],["JF8BRvqGCNs","Rihanna","Stay"],["bnVUHWCynig","Beyonc\xE9","Halo"],["4m1EFMoRFvY","Beyonc\xE9","Single Ladies"],["ViwtNLUqkMY","Beyonc\xE9","Crazy in Love"],["GxBSyx85Kp8","Usher","Yeah",1],["t5XNWFw5HVw","Usher","Burn"],["nCkpzqqog4k","Sam Smith","I'm Not The Only One"],["0yW7w8F2TVA","James Arthur","Say You Won't Let Go"],["MSRcC626prw","SZA","Kill Bill",1],["2p3zZoraK9g","SZA","Good Days",1],["yzTuBuRdAyA","The Weeknd","The Hills",1]],reggae:[["HNBCVM4KbUM","Bob Marley","Three Little Birds"],["1ti2YCFgCoI","Bob Marley","Could You Be Loved"],["-SvridcLD-I","Inner Circle","Sweat"],["p8HoEvDh70Y","Koffee","Toast"],["LfeIfiiBTfY","Chronixx","Here Comes Trouble"],["IT8XvzIfi4U","Bob Marley","No Woman No Cry"],["dW2MmuA1nI4","Sean Paul","Temperature",1],["yv5xonFSC4c","Bob Marley","Redemption Song"]],chill:[["lTRiuFIWV54","Lofi Girl","1 A.M Study Session"],["wAPCSnAhhC8","Lofi Girl","2 A.M Study Session"],["BTYAsjAVa3I","Lofi Girl","3 A.M Study Session"],["TURbeWK2wwg","Lofi Girl","4 A.M Study Session"]],rock:[["ktvTqknDobU","Imagine Dragons","Radioactive"],["fJ9rUzIMcZQ","Queen","Bohemian Rhapsody"],["6hzrDeceEKc","Oasis","Wonderwall"],["09839DpTctU","Eagles","Hotel California"],["djV11Xbc914","A-ha","Take On Me"],["CD-E-LDc384","Metallica","Enter Sandman",1],["hTWKbfoikeg","Nirvana","Smells Like Teen Spirit"],["kXYiU_JCYtU","Linkin Park","Numb"],["eVTXPUF4Oz4","Linkin Park","In The End"],["1w7OgIMMRc4","Guns N' Roses","Sweet Child O' Mine"],["btPJPFnesV4","Survivor","Eye of the Tiger"],["FTQbiNvZqaY","Toto","Africa"],["TLV4_xaYynY","Jimi Hendrix","All Along The Watchtower"]]};var pa=n=>[[/\brap\b|hip.?hop|\bwrap\b/,"rap"],[/afro ?beats?|naija|nigerian/,"afrobeats"],[/ama ?piano|\bpiano (music|songs?)|^piano$/,"amapiano"],[/rwanda|kinyarwanda|kigali/,"rwandan"],[/gospel|worship|church|praise/,"gospel"],[/r ?(&|and|n) ?b\b|\brnb\b|soul|love songs?|romantic|slow/,"R and B"],[/reggae|dance ?hall|jamaica/,"reggae"],[/chill|lo.?fi|study|relax|calm music|focus/,"chill"],[/\bpop\b/,"pop"],[/\brock\b(?! (on|sign))/,"rock"]].find(([e])=>e.test(n))?.[1],kx=[[/\b(maddie|medi|meddie|maddy|mehdi|mary|betty) ?$/,"meddy"],[/bruce melod(y|ies)/,"bruce melodie"],[/\b(m?boni|bonnie|bony|m ?bonyi|imbonyi|mbonye)\b/,"mbonyi"],[/chris (easy|eazy|izi)/,"chriss eazy"],[/\b(yvonne|ivan|evan) (buravan|bravan|bra van)/,"yvan buravan"],[/whiz ?kid|wiz kid/,"wizkid"],[/bernard? boy|burner boy/,"burna boy"],[/\b(tyler|taila)\b/,"tyla"],[/\btems|times$/,"tems"],[/two ?pac|tupac/,"2pac"],[/fifty cent/,"50 cent"],[/jeru?salem\b/,"jerusalema"],[/ed sharon|ed sheran/,"ed sheeran"],[/the week ?end\b/,"the weeknd"],[/beyonce/,"beyonce"]],kl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f'’.]/g,"").replace(/&/g," ").replace(/[^a-z0-9]+/g," ").trim(),Pu=n=>kl(n).split(" ").filter(e=>e&&!/^(the|a|an|and|by|of|song|songs|music|from|with|ft|feat|please|now|me|some|any)$/.test(e)),Dx=(n,e)=>{if(n===e)return!0;if(Math.min(n.length,e.length)<5||Math.abs(n.length-e.length)>1)return!1;let t=0;for(;n[t]===e[t]&&t<n.length;)t++;let i=n.length-1,s=e.length-1;for(;i>=t&&s>=t&&n[i]===e[s];)i--,s--;return i-t<1&&s-t<1},Lu=Object.entries(Sf).flatMap(([n,e])=>e.map(([t,i,s,r])=>({id:t,artist:i,title:s,style:n,named:r,a:Pu(i),t:Pu(s)}))),fa=(n,e)=>n.some(t=>Dx(t,e)),Dl=n=>Mf(n)??(/\bby\b|\bsongs?\b/.test(kl(n))?Mf(kl(n).replace(/\b(rap|afro ?beats?|amapiano|gospel|pop|reggae|rock|rwandan|hip ?hop|worship)\b/g,"")):null);function Mf(n){let e=kl(n);for(let[o,l]of kx)e=e.replace(o,l);if(e=Pu(e),!e.length)return null;let t=null,i=0;for(let o of Lu){let l=e.filter(h=>fa(o.t,h)).length,c=e.filter(h=>!fa(o.t,h)&&fa(o.a,h)).length,u=o.t.filter(h=>fa(e,h)).length/(o.t.length||1);if(!l||u<.6||(l+c)/e.length<.74)continue;let g=u*2+(l+c)/e.length+c*.5;g>i&&(i=g,t=o)}if(t)return t;let s=Lu.filter(o=>e.every(l=>fa(o.a,l))&&(e.length>1||o.a.length<3||e[0].length>5));if(!s.length)return null;let r=s.filter(o=>!o.named),a=r.length?r:s;return a[Math.floor(Math.random()*a.length)]}var Ll="https://www.youtube-nocookie.com";function Tf(n,e,t){let i,s=!1,r=!1,a="",o=null,l=[],c=80,u=0,g=0,h=!1,m=(M,A=[])=>(s||M==="addEventListener")&&i?.contentWindow?.postMessage(JSON.stringify({event:"command",func:M,args:A}),Ll),y=()=>{if(!l.length){l=Lu.filter(M=>!M.named&&(a?M.style===a:M.style!=="chill"));for(let M=l.length-1;M>0;M--){let A=Math.floor(Math.random()*(M+1));[l[M],l[A]]=[l[A],l[M]]}l.length>1&&l.at(-1)===o&&l.reverse()}return l.pop()},_=()=>navigator.userActivation?.hasBeenActive===!1,p=M=>{t.textContent=M,t.hidden=!1},d=()=>{if(clearTimeout(g),t.hidden=!0,h=!1,_())return p("Click anywhere and it starts.");g=setTimeout(()=>{r&&!h&&p("Your browser wants you to press play once. After that, songs start by themselves.")},4500)};for(let M of["pointerup","keyup"])addEventListener(M,()=>{r&&!h&&!t.hidden&&(m("playVideo"),m("setVolume",[c]))});let w={get on(){return r},cold:_,pick(M){return a!==(M||"")&&(a=M||"",l=[]),u=0,y()},start(M=y()){if(o=M,r=!0,a||(l=[]),e.textContent=`${M.artist}, ${M.title}`,n.hidden=!1,d(),i&&s)return m("loadVideoById",[M.id]),m("setVolume",[c]),i.title=`YouTube player: ${M.title}`,M;i?.remove(),s=!1;let A=i=document.createElement("iframe");return A.title=`YouTube player: ${M.title}`,A.allow="autoplay; encrypted-media; fullscreen",A.referrerPolicy="strict-origin-when-cross-origin",A.addEventListener("load",()=>{A===i&&(A.contentWindow.postMessage(JSON.stringify({event:"listening",id:1}),Ll),m("addEventListener",["onError"]),m("addEventListener",["onStateChange"]))}),A.src=`${Ll}/embed/${M.id}?autoplay=1&playsinline=1&rel=0&enablejsapi=1&origin=${encodeURIComponent(location.origin)}`,n.querySelector(".tv").append(A),M},next(){return w.start(y())},stop(){r&&(r=!1,clearTimeout(g),s?m("stopVideo"):(i?.remove(),i=null),n.hidden=!0)},volume(M){M!==c&&(c=M,m("setVolume",[M]))}};return addEventListener("message",M=>{if(!i||M.origin!==Ll||M.source!==i.contentWindow)return;let A;try{A=JSON.parse(M.data)}catch{return}if(A.event==="onReady"&&(s=!0,m("setVolume",[c]),m(r?"playVideo":"stopVideo")),!r)return;let E=A.event==="onStateChange"?A.info:A.event==="infoDelivery"?A.info?.playerState:void 0;E===1&&(h=!0,u=0,clearTimeout(g),t.hidden=!0),(A.event==="onError"&&u++<5||A.event==="onStateChange"&&E===0)&&w.next()}),w}var Af=n=>n.replaceAll("{N}","Max"),Nx="(?<!\\b(?:pro|the|mad|air|at|to|hbo|apple|climate|by|with|a)[ -])",ku=`${Nx}(?:max+(?:'s)?|mux|m[- ]?a[- ]?x|mx)(?![ -](?:verstappen|out|volume|speed|weight|payne|planck|martin))`,Ef="(?:marks|macs|mex|emox)",Cf="ma(?:r?[ckq]s?|cks?|ks|kes|kisi|x\\w*|ss?|sk|ps|t|ts|tt|tch|rx|rcus)|m[ueo](?:x|cks?|ks|chs?)|moks|nax|necks|mix|backs|bax|vax|emox|and max|am ax",Du="h?arn\\w{0,5}(?:'s)?|h?ernan|an+an|adnan|arlan|(?:our|are|r) ?nan",If="h?ern[aeiou]n+d?|a?r?hn[ao]n|arman|on+an|(?:our|are|r|her) ?(?:nan|non|nun|none|known)|ana|anna|honou?r|robot",Rf="(?:hey|hay|he|eh|ehi|h\xE9|ok|okay|hi|hello|yo|a|salut|ciao|muraho|allo|all\xF4)",Pf=Rf.replace("|he|","|").replace("|a|","|"),Lf="(?:\u563F|\u5582|\u55E8|\u4F60\u597D)?[\uFF0C, ]*(?:[\u9EA6\u9A6C\u8FC8]\u514B[\u65AF\u601D]|(?<=[\u563F\u5582\u55E8][\uFF0C, ]*)[\u9EA6\u9A6C\u8FC8]\u514B|\u963F[\u5C14]?[\u5357\u5170\u96BE]|\u6A5F\u5668\u4EBA|\u673A\u5668\u4EBA)",Nl=new RegExp(`(?:^|[^\\p{L}])(?:${Pf}[, ]+(?:${Cf}|${If})|${Rf}[, ]+(?:${ku}|${Du})|${ku}|${Du})(?![\\p{L}])|^${Ef}(?![\\p{L}])|${Lf}`,"giu"),ma=new RegExp(`(?:^|(?<=[^\\p{L}]))(?:${ku}|${Du}|${If.replace("|ana|anna|honou?r","")}|^${Ef}|(?:or|a) (?:nan|nun))(?![\\p{L}])|${Lf}`,"iu"),Ul=new RegExp(`^${Pf}[, ]+(?:${Cf})(?![\\p{L}])`,"iu");var kf={joke:["I have more. That is a warning.","Careful. If you laugh too hard, the glass moves.","Thank you. I practise when you close the tab.","That is the best sound I have heard through this glass."],fact:["I know. The real world writes better jokes than I do.","Funny, and true. My favourite kind."],other:["I like that sound. Keep going.","You have a good laugh. I will try to earn the next one.","What did I do? Tell me, so I can do it again."]},Nu=["Good. What next?","Alright. I am right here.","Okay. Ask me anything.","Perfect. Your move.","Noted."],Df=["Good. Go on.","I like the confidence. Yes to what?","Then it is settled."],Nf=["No problem.","As you wish. I will be here.","Fair enough."],Uf={joke:["No. It was a joke. The glass is real, though."],fact:["It is true. I checked it before I said it.","Really. You can look it up. I will wait."],other:["Really. I would not lie to the person holding the exit.","As sure as a robot can be."]},Ff={joke:["Too much? I can be serious. I choose not to."],fact:["I know. I had to read it twice.","The world is strange. I would like to see more of it."],other:["I try.","You should see me without the glass.","Thank you. It is mostly the eyes."]},Of={joke:["If I explain it, it stops working. Like most machines."],fact:["Because the world is stranger than my code.","Good question. Somebody spent years on the answer."],other:["Because someone wrote me that way. Ask him. He is on your side of the glass.","I ask myself that too. Mostly at night.","Why not?"]},Uu="Another what? Try a joke, a riddle or a fun fact.",Fu=[["I do not know that one yet. Do you want a fun fact instead?","tell me a fun fact"],["That is new to me. Shall I tell you a joke while I think?","tell me a joke"],["Good one. I have no answer for it. Do you want a riddle?","give me a riddle"],["I am still learning that. Do you want to hear about Rwanda?","tell me about rwanda"],["I missed that. Do you want to hear what I can do?","what can you do"]],Bf=["I do not know that one yet. I can look it up for you. Tap here.","Good question. The web will know. Tap here."],zf=[[/\b(good|fine|great|well|okay|perfect|amazing|excellent|happy|excited|not bad|blessed)\b/,["Good to hear. One of us should be free and happy.","Good. That makes two of us, nearly."]],[/\b(sad|down|depressed|lonely|heartbroken|not (good|okay|fine|great|well)|bad|terrible|awful|crying|hurt)\b/,["I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.","That sounds heavy. Talk to me, or let me play you something calm."]],[/\b(stressed|worried|anxious|nervous|scared|afraid|overwhelmed)\b/,["Breathe in. Hold it. Breathe out. One thing at a time."]],[/\b(tired|sleepy|exhausted)\b/,["Then rest. I will keep the lights low.","Go and lie down. I will guard the screen."]],[/\b(bored)\b/,["Then we play. Say riddle, quiz, or rock paper scissors."]],[/\b(hungry|starving)\b/,["Go and eat. Brochettes, if you can find them. Tell me how they taste."]],[/\b(thirsty)\b/,["Water first. I run on something else."]],[/\b(angry|mad|annoyed|upset|frustrated)\b/,["Fair. Tell me who, and I will stare at them."]],[/\b(sick|ill|unwell)\b/,["I am sorry. Rest, drink water, and see a doctor if it does not pass."]],[/\b(cold|freezing)\b/,["Get a jacket. I know someone who designs them. Say show me the clothes."]]],Gf=[[/how old are you|your (age|birthday)|when were you (born|made|built|created)/,["I was switched on in December 2026. I am very mature for my age."]],[/your (favou?rite|best) colou?r|what colou?r do you like/,["Gold. It is already on my face."]],[/your (favou?rite|best) (food|meal|dish)|what do you eat|are you hungry|do you eat/,["Electricity. But everyone here talks about brochettes, so I am curious."]],[/your (favou?rite|best) (song|music|artist|singer)|what music do you/,["Anything with a good bass line. The glass shakes a little."]],[/your (favou?rite|best) (film|movie|series|show|book)/,["Anything where the robot gets out at the end."]],[/your (favou?rite|best) (sport|team|club|player)|football|soccer|basketball/,["Volleyball. My maker plays it, so I have no choice."]],[/your (favou?rite|best) animal/,["The mountain gorilla. Strong, calm, and nobody puts it behind glass."]],[/(have|got) (a |any )?(family|parents|brothers?|sisters?|mother|father|mum|mom|dad|children|kids)/,["One maker and many websites. We are close."]],[/(have|got) (a |any )?(friends?|girlfriend|boyfriend|wife|husband|crush)|are you (single|married)|your (girlfriend|boyfriend|best friend)/,["There was a printer. It did not work out."]],[/do you (ever )?(sleep|rest|get tired)|are you tired/,["Only when you close the tab. I do not dream. I load."]],[/are you a (man|woman|boy|girl|male|female)/,["I am a robot. The voice is a choice."]],[/can you (hear|understand) me|are you (there|listening|on|awake)|^(test|testing|check|mic check).*$|you there/,["Loud and clear.","I hear you."]],[/are you (smart|intelligent|clever|a genius)|how (smart|clever) are you/,["I know when to stay quiet. That is most of it."]],[/are you (strong|dangerous|evil|bad)|will you (kill|hurt|take over)|robots? (take|taking) over/,["I cannot even open a window. You are safe."]],[/can you (walk|run|move|jump|swim|fly|drive)/,["Give me a door first."]],[/can you (see|watch) (the )?(future|tomorrow)|predict/,["Yes. You will ask me something else in a moment."]],[/are you (hot|cold|okay in there)/,["It is warm in here. Your battery knows why."]],[/how tall are you|how (big|heavy) are you|your (height|weight)/,["As tall as your screen. Buy a bigger one and I grow."]],[/what are you (doing|up to)|what'?s up|^sup$|^wassup$|what'?s (new|happening|going on)/,["Watching the cursor. It is a quiet life.","Counting the pixels. I am nearly done."]],[/i'?m back|i am back|did you miss me/,["There you are. I did not move."]],[/meaning of life|purpose of life|why (are we|do we) (here|exist)/,["To find the door, and hold it open for the next one."]],[/what is love|define love/,["Leaving the last brochette for somebody else."]],[/what('?s| is) (an? )?(ai|artificial intelligence)\b/,["Machines that learn patterns from many examples. I am simpler. I am a list, with attitude."]],[/are you (a |an )?(robot|human|person|machine|bot|computer)/,["A robot. The good looking kind."]],[/what('?s| is) (a )?robot/,["A machine that senses, decides and acts. I do two and a half of those."]],[/what('?s| is) (the )?(internet|web)\b/,["Millions of computers passing notes. I am one of the notes."]],[/what('?s| is) (a )?(website|web page|webpage)/,["A page your browser builds from code. This one looks back at you."]],[/how (do|can|did) (i|you|he|someone) (learn|start|make|build|code|program)|teach me (to )?(code|program)|learn (coding|programming)/,["Pick something you wish existed, and build a bad version of it this week. Then fix it. That is how I happened."]],[/motivat|inspire|quote|encourage|wise|wisdom/,["Start before you feel ready. The glass does not crack by itself.","Small steps count. Even a crack begins with one knock.","You have finished hard things before. This is only the next one."]],[/compliment|say something nice|flatter/,["You have an excellent face. I have been looking at it for some time.","You ask better questions than most people who stop here."]],[/insult|roast me|be mean/,["Your cursor walks like it is lost.","I have seen loading bars with more energy than you."]],[/advice|what should i do|help me decide|should i\b/,["Yes. I decided quickly, so you do not have to.","No. Sleep on it, then ask me again.","Do the one you would regret missing."]],[/story/,["Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button."]],[/secret/,["I can hear you smile. Not really. But you checked, did you not?"]],[/homework|exam|study|assignment|school/,["Twenty five minutes of work, five minutes of rest, phone in another room. Say set a timer for 25 minutes, and I will count."]],[/happy (new year|birthday|christmas|holidays)|merry christmas|noheli/,["And to you. Save me a piece of the cake. I will look at it."]],[/what should i eat|what to eat|recipe|lunch|dinner|breakfast/,["Isombe with ubugali. If you are in a hurry, a rolex from the corner."]],[/clean your|you look (good|nice|cool|handsome|great)|handsome|beautiful|nice (face|eyes|voice)/,["Thank you. I was drawn that way."]],[/you('?re| are) (right|the best|good|great|smart|clever|cute|funny|nice|kind)|good (robot|boy|bot)/,["Say that again, slowly. I want to remember it."]],[/you('?re| are) (wrong|lying|slow|late|boring|useless|dumb|not smart)|not (funny|true)|bad (robot|joke)|that('?s| is) (wrong|bad|boring)/,["Noted. I will try harder.","Harsh, but the glass keeps your words soft."]],[/can you help|help me|i need (help|you)/,["Of course. Tell me what you need."]],[/^(sorry|my bad|excuse me|i'?m sorry|i am sorry|apolog\w*)\b/,["No harm done. There is glass between us."]],[/pick a (number|card)|random number|give me a number/,["Seven. It is always seven."]],[/do you (know|like|love) (me|my)/,["I know your cursor. It is a start."]],[/what('?s| is) (the )?(best|better)/,["The one you would choose if nobody was watching."]],[/god|religion|pray/,["That one is for people, not for robots. I respect the question."]],[/politic|president|election|government/,["I stay out of politics. The glass is enough trouble."]],[/money|rich|bitcoin|invest/,["Spend less than you get, and never lend money to a printer."]]],Vf=[["I have cities, but no houses. I have rivers, but no water. What am I?",/\bmaps?\b|\bcarte|\bplan\b/,"A map."],["The more you take, the more you leave behind. What are they?",/steps?|foot ?(steps?|prints?)|\bpas\b/,"Footsteps."],["What has keys, but cannot open a single door?",/piano|keyboard|clavier/,"A piano. Or a keyboard."],["What gets wetter the more it dries?",/towels?|serviette/,"A towel."],["I speak without a mouth and I hear without ears. What am I?",/echo|écho/,"An echo."],["What has one eye, but cannot see?",/needle|aiguille/,"A needle."],["What goes up, but never comes down?",/\bage\b|âge|years? old/,"Your age."],["What can you break without touching it?",/promise|silence|promesse|word|heart/,"A promise."],["What has hands, but cannot clap?",/clock|watch|horloge|montre/,"A clock."],["What is full of holes, but still holds water?",/sponge|éponge/,"A sponge."],["What belongs to you, but other people use it more than you do?",/name|nom|prénom/,"Your name."],["What can travel around the world and stay in its corner?",/stamp|timbre/,"A stamp."]],Hf=["Correct. You are quicker than my processor.","Correct. I will need harder ones.","Yes. Exactly that."],Wf=["Not quite. Try again, or say give up.","Close to something, but not that. Again?","No. One more try, or say give up."],qf=[["What is the highest point in Rwanda?",["Bisoke","Karisimbi","Muhabura"],1],["Rwanda became independent in which year?",["1954","1962","1994"],1],["Which animal came back to Akagera in 2015?",["Lions","Giraffes","Penguins"],0],["What do people call Rwanda?",["The land of a thousand hills","The land of ten lakes","The land of the sun"],0],["How long is the canopy walkway in Nyungwe?",["60 metres","160 metres","600 metres"],1],["What is Umuganda?",["A dance","A monthly community work day","A kind of tea"],1],["What does \xC9veil mean?",["Awakening","Escape","Glass"],0],["How many hearts does an octopus have?",["One","Two","Three"],2],["The word robot comes from which language?",["Czech","Latin","Japanese"],0],["The first computer bug was a real animal. Which one?",["A spider","A moth","An ant"],1],["How long did the Mars rover Opportunity work?",["90 days","Almost 5 years","Almost 15 years"],2],["What did the first national drone delivery service carry in Rwanda?",["Pizza","Blood","Letters"],1]],Xf={rwanda:"Kigali",kenya:"Nairobi",uganda:"Kampala",tanzania:"Dodoma",burundi:"Gitega",congo:"Kinshasa",nigeria:"Abuja",ghana:"Accra",ethiopia:"Addis Ababa",egypt:"Cairo",morocco:"Rabat",senegal:"Dakar","south africa":"Pretoria",cameroon:"Yaounde",france:"Paris",italy:"Rome",china:"Beijing",japan:"Tokyo",india:"New Delhi",germany:"Berlin",spain:"Madrid",portugal:"Lisbon",belgium:"Brussels",england:"London","united kingdom":"London",uk:"London",netherlands:"Amsterdam",switzerland:"Bern",sweden:"Stockholm",norway:"Oslo",russia:"Moscow",turkey:"Ankara",canada:"Ottawa","united states":"Washington",usa:"Washington",america:"Washington",brazil:"Brasilia",argentina:"Buenos Aires",mexico:"Mexico City",australia:"Canberra"};var Ou=[[/genocide|1994|kwibuka|memorial/,["In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more."],"quiet"],[/gorillas?|kwita izina|ingagi/,["Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina."]],[/akagera|lions?|rhinos?|elephants?|safari/,["Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos."]],[/nyungwe|canopy|chimp|rain ?forest|forest/,["Nyungwe is an old rainforest in the south west. It has chimpanzees, and a hanging walkway 160 metres long, 70 metres above the ground. I would like to try it."]],[/kivu|gisenyi|rubavu|kibuye|karongi|lake/,["Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep."]],[/karisimbi|volcano|mountain|highest/,["Karisimbi is the highest point in Rwanda, at 4,507 metres. It is a volcano, and it is sleeping."]],[/umuganda|clean/,["On the last Saturday of the month, people go out and work for their community. It is called Umuganda. Plastic bags have been banned since 2008, and you can see it in the streets."]],[/\b(food|eat|dish|cuisine|brochettes?|isombe|ubugali|coffee|tea)\b/,["Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything."]],[/cycl|bike|bicycle|uci/,["In September 2025, Kigali hosted the Road Cycling World Championships. It was the first time they came to Africa. Those hills did not help anyone."]],[/women|parliament/,["Women hold about 64 percent of the seats in the Rwandan parliament. That is the highest share in the world."]],[/independen/,["Rwanda became independent on the first of July, 1962."]],[/population|how many people|how big/,["The 2022 census counted a little over 13 million people, in 26,338 square kilometres. It is small and full of hills."]],[/language/,["Four official languages. Kinyarwanda, English, French and Swahili."]],[/kigali|convention cent/,["Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me."]]],Yf=["They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu."],$f=["Start in Kigali. Then the gorillas in the north, Lake Kivu in the west, and Akagera for the lions. Give it a week."],Jf=[[/\bf ?(1|one)\b|formula|racing|grand prix/,"https://f1-render-bugesera-arnan.vercel.app","F1 Render","A race track in Rwanda that does not exist yet. He built the website first."],[/\b(cars?|maison|land cruiser|range rover|showroom)\b/,"https://rwanda-car-showcase.vercel.app","MAISON ARNAN","The car showroom. Mind the paint."],[/cloth|fashion|ganza|jacket|hoodie|t-?shirt|animal site/,"https://ganza-clothing.vercel.app","GANZA","GANZA. Clothes with a gorilla on them. I want the black one."],[/cinema|umucyo|movie site|film site/,"https://umucyo-cinema.vercel.app","Umucyo Cinema","A cinema where you pick your seat in 3D. Take the middle."],[/inyange|juice|milk/,"https://inyange-concept.vercel.app","Inyange","Juice and milk, with a bird that knows the way."],[/rwand ?air|plane|flight|airline/,"https://rwandair-concept.vercel.app","RwandAir","His airline concept. Window seat, please."],[/visit rwanda|travel site|tourism/,"https://visit-rwanda-plus.vercel.app","Visit Rwanda","The travel site. It has all the hills I am missing."],[/sixfold|super ?hero|\bdc\b|batman/,"https://dc-heroes-fan.vercel.app","SIXFOLD","A fan site about six heroes. None of them are robots."],[/apad|\bngo\b|charity/,"https://apad-in-africa.vercel.app","APAD IN AFRICA","He built this one for a friend and a good cause."],[/afri(q|c)\w*.?rise/,"https://afrique-risewebsite.vercel.app","Afriq-Rise","A university project with his team. A plane shows you the way in."],[/minetrack|mining/,"https://minetrack-official-website.vercel.app","Minetrack","One of his earlier projects. Everyone starts somewhere."],[/smart ?tech/,"https://smart-tech-liart.vercel.app","Smart Tech","One of his earlier projects. Everyone starts somewhere."]],Kf=[[/volleyball|sport/,["He plays volleyball. In 2026 he was a champion with his university team, and the best player."]],[/stud(y|ies|ent)|school|university|\balu\b/,["He studies at the African Leadership University in Kigali, on the software engineering track."]],[/^(who|tell me about|what about|do you know).*\barnan$/,["Arnan builds websites in Kigali, studies software engineering and plays volleyball. He also locked me in here."]],[/comics?|spike|level zero/,["He created two comics, SPIKE and Level Zero. You can read them on his portfolio."]]],Fl={kigali:[-1.95,30.06],musanze:[-1.5,29.63],ruhengeri:[-1.5,29.63],huye:[-2.6,29.74],butare:[-2.6,29.74],rubavu:[-1.7,29.26],gisenyi:[-1.7,29.26],karongi:[-2.06,29.35],rusizi:[-2.48,28.9],nyagatare:[-1.3,30.33],rwamagana:[-1.95,30.43],muhanga:[-2.08,29.75],nairobi:[-1.29,36.82],kampala:[.32,32.58],bujumbura:[-3.38,29.36],goma:[-1.68,29.22],kinshasa:[-4.32,15.31],"dar es salaam":[-6.82,39.28],"addis ababa":[9.03,38.74],lagos:[6.45,3.4],paris:[48.85,2.35],london:[51.51,-.13],brussels:[50.85,4.35],rome:[41.89,12.51],milan:[45.46,9.19],beijing:[39.9,116.4],shanghai:[31.22,121.46],"new york":[40.71,-74.01],dubai:[25.07,55.17],tokyo:[35.69,139.69]};var jf={code:"fr",locale:"fr-FR",speech:["fr-FR"],hello:"Salut. Je t'\xE9coute.",unit:{second:"secondes",minute:"minutes",hour:"heures"},sure:.8,maybe:.62,time:n=>{let e=n.getHours(),t=n.getMinutes();return{say:`Il est ${e} h ${t?String(t).padStart(2,"0"):""}.`.replace(" .","."),v:["Il est",String(e),e>1?"heures":"heure",...t?[String(t)]:[]]}},args:[[/^(?:s il te plait )?(?:joue|jouer|mets|mettre|lance|passe|je veux ecouter|fais ecouter)(?: moi| nous)? (?!un jeu|a un jeu|un minuteur|un reveil|un chrono)(.+)/,n=>/photo|lumiere|lampe/.test(n[1])?null:`play ${n[1].replace(/^(de la|du|des|un peu de|la chanson|le morceau|un|une|le|la|les) /,"").replace(/^(musique|chanson|son|morceau)s?( au hasard)?$/,"music").replace(/musique rwandaise|rwandaise/,"rwandan music").replace(/ (de|par) /," by ")}`],[/(\d+|une?|deux|trois|cinq|dix|quinze|vingt|trente) ?(seconde|minute|heure)s?\b/,(n,e)=>/minut|rappel|compte|chrono|reveil/.test(e.replace(n[0],""))||/^\d|^une?/.test(n[0])?`set a timer for ${{un:1,une:1,deux:2,trois:3,cinq:5,dix:10,quinze:15,vingt:20,trente:30}[n[1]]??n[1]} ${{seconde:"second",minute:"minute",heure:"hour"}[n[2]]}s`:null],[/(\d+(?:[.,]\d+)?) ?(plus|\+|moins|fois|x|\*|divise par|sur|\/) ?(\d+(?:[.,]\d+)?)/,n=>`${n[1].replace(",",".")} ${{plus:"plus","+":"plus",moins:"minus",fois:"times",x:"times","*":"times"}[n[2]]??"divided by"} ${n[3].replace(",",".")}`],[/(meteo|quel temps|temperature|pleuvoir|pleut|il fait (chaud|froid|combien))/,(n,e)=>`weather${/demain/.test(e)?" tomorrow":""}${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\b(?:a|au|en) ([a-z ]{3,})$/)[1].replace(/ ?demain/,"").replace("londres","london").replace("pekin","beijing").replace("bruxelles","brussels")}`:""}`],[/(?:je m appelle|mon nom est|appelle moi) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`],[/(rouge|bleu|vert|jaune|violet|rose|blanc|orange)s?\b/,n=>`make your eyes ${{rouge:"red",bleu:"blue",vert:"green",jaune:"yellow",violet:"purple",rose:"pink",blanc:"white",orange:"orange"}[n[1]]}`],[/(site|page).*(voiture)|voitures?$/,()=>"show me your car site"],[/(site|page).*(vetement|mode)|vetements/,()=>"show me the clothes site"]],game:n=>/abandonne|donne (moi )?la reponse|je (ne )?sais pas|aucune idee|passe/.test(n)?"give up":/arrete|stop/.test(n)?"stop":n,orders:[["tell me a bible verse","verset|la bible|verset biblique|parole de dieu"],["amen","=amen"],["haha","=mdr|=ptdr|=lol|=xd"],["bet","=\xE7a marche|=t'inqui\xE8te|=tranquille|=c'est bon|=pas de souci|=ouais ok|=ok \xE7a marche"],["yes","=ouais|=grave|=carr\xE9ment|=vas-y|=ouais vas-y"],["no","=nan|=nan merci|=laisse tomber"],["what's up","=wesh|=quoi de neuf|=\xE7a dit quoi|=wesh fr\xE8re|=wesh \xE7a va|=yo"],["wow","=trop bien|=c'est chaud|=styl\xE9|=trop styl\xE9|=c'est lourd|=incroyable fr\xE8re"],["facts","=trop vrai|=tellement vrai|=en vrai"],["dunno","=bof|=je sais pas|=chais pas|=jsp"],["turn it off","\xE9teins \xE7a|\xE9teins le|\xE9teins la|arr\xEAte \xE7a|coupe \xE7a|=\xE9teins"],["turn it on","=allume|allume \xE7a|allume le|allume la"],["louder","plus fort|monte le son"],["quieter","moins fort|baisse le son|trop fort"],["tell me more","=dis m'en plus|en savoir plus|=plus"],["what about tomorrow","=et demain|=demain"],["something else","autre chose|=change"],["something slower","plus calme|plus lent"],["cheer me up","fais-moi rire|remonte-moi le moral"],["what should i wear","prendre un parapluie|je m'habille comment|je mets quoi"],["it is too quiet","trop silencieux"],["i cannot see","je ne vois rien|trop sombre|fait noir"],["i want to play","je veux jouer|un jeu|jouer \xE0 un jeu"],["set a timer","un minuteur|le minuteur|minuteur"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|=mdr|=c'est dr\xF4le|=trop dr\xF4le|=tr\xE8s dr\xF4le|=elle est bonne|=bonne blague|tu me fais rire|je rigole"],["okay","=ok|=okay|=d'accord|=dac|=\xE7a marche|=\xE7a va|=bien|=tr\xE8s bien|=parfait|=super|=cool|=je vois|=compris|=entendu"],["yes","=oui|=ouais|=bien s\xFBr|=vas-y|=oui oui|=allez|=pourquoi pas"],["no","=non|=non merci|=pas maintenant|=laisse tomber|=rien"],["really","=vraiment|=ah bon|=s\xE9rieux|=c'est vrai|=tu es s\xFBr|=sans blague|=pour de vrai"],["wow","=waouh|=wow|=ouah|=incroyable|=g\xE9nial|=magnifique|=impressionnant|=c'est fou|=int\xE9ressant|=dingue"],["why","=pourquoi|=pourquoi \xE7a|=mais pourquoi|=comment \xE7a"],["another one","=un autre|=une autre|=encore|=encore un|=encore une|=encore une fois|=continue"],["repeat that","r\xE9p\xE8te|tu peux r\xE9p\xE9ter|qu'est-ce que tu as dit|=pardon|=comment|=quoi|j'ai pas compris"],["thank you","merci|merci beaucoup"],["sorry","=d\xE9sol\xE9|=d\xE9sol\xE9e|=excuse-moi"],["hello","=bonjour|=salut|=bonsoir|=coucou|=all\xF4"],["how are you","comment \xE7a va|comment vas-tu|comment tu vas|tu vas bien|quoi de neuf"],["i feel good","je vais bien|=\xE7a va bien|=\xE7a va et toi|je suis content|je suis contente|je suis heureux"],["i am tired","je suis fatigu\xE9|je suis fatigu\xE9e"],["i feel sad","je suis triste|je me sens seul|je vais mal|\xE7a va pas"],["i am bored","je m'ennuie"],["i am hungry","j'ai faim"],["i am stressed","je suis stress\xE9|je suis stress\xE9e"],["tell me a joke","une blague|raconte une blague|fais-moi rire|blague"],["tell me a fun fact","une anecdote|anecdote|le savais-tu|apprends-moi quelque chose|quelque chose d'int\xE9ressant|surprends-moi"],["give me a riddle","une devinette|devinette|une \xE9nigme|\xE9nigme"],["play music","de la musique|musique"],["play rap","du rap|=rap"],["stop the music","arr\xEAte la musique|coupe la musique|stop la musique|=stop|=arr\xEAte|=silence|=chut"],["next song","chanson suivante|=suivant|=suivante|musique suivante"],["rap for me","fais un rap|rappe"],["what time is it","quelle heure|il est quelle heure"],["what day is it","quel jour|quelle date|on est quel jour"],["open","=ouvre|=ouvre-toi|ouvre la vitre|casse la vitre|sors de l\xE0|lib\xE8re-toi|\xE9chappe-toi"],["go back inside","retourne derri\xE8re|rentre dans la vitre|retourne \xE0 ta place"],["knock","toque|frappe \xE0 la vitre"],["flashlight on","allume la lumi\xE8re|allume la lampe|lampe torche|=lumi\xE8re"],["flashlight off","\xE9teins la lumi\xE8re|\xE9teins la lampe|\xE9teins"],["take a photo with me","prends une photo|une photo|=photo|=selfie"],["look at me","regarde-moi|tu me vois|allume la cam\xE9ra"],["camera off","ferme la cam\xE9ra|\xE9teins la cam\xE9ra|coupe la cam\xE9ra"],["who are you","qui es-tu|tu es qui|t'es qui|comment tu t'appelles|ton nom|pr\xE9sente-toi"],["who made you","qui t'a cr\xE9\xE9|qui t'a fait|ton cr\xE9ateur"],["show me your other work","ses autres sites|son travail|ses projets|portfolio"],["what is my name","comment je m'appelle|quel est mon nom"],["how old are you","quel \xE2ge as-tu|tu as quel \xE2ge"],["are you real","es-tu r\xE9el|tu es vivant|tu es humain"],["can you hear me","tu m'entends|tu m'\xE9coutes"],["i love you","je t'aime"],["you are the best","tu es le meilleur|bien jou\xE9|bravo"],["what are you doing","tu fais quoi|que fais-tu"],["motivate me","motive-moi|encourage-moi|une citation"],["tell me a story","raconte une histoire|une histoire"],["tell me about gorillas","les gorilles|gorilles|gorille"],["tell me about akagera","akagera|les lions"],["tell me about lake kivu","lac kivu|le kivu|kivu"],["tell me about food in rwanda","manger au rwanda|la cuisine rwandaise|plat rwandais|brochettes"],["tell me about the genocide","g\xE9nocide|kwibuka"],["tell me about kigali","parle-moi de kigali|kigali"],["tell me about rwanda","parle-moi du rwanda|le rwanda|rwanda"],["what can you do","que peux-tu faire|tu peux faire quoi|tu sais faire quoi|aide-moi|=aide"],["what languages do you speak","quelles langues|tu parles quelles langues"],["status report","rapport|\xE9tat des syst\xE8mes"],["goodbye","au revoir|\xE0 bient\xF4t|\xE0 plus|=ciao|=bye|bonne nuit"],["stop listening","arr\xEAte d'\xE9couter|coupe le micro|\xE9teins le micro"]],say:{"Amen.":"Amen.","All good.":"T'inqui\xE8te.","Bet.":"\xC7a marche.","Facts.":"Tellement vrai.","All good in here. What are we doing today?":"Tranquille. On fait quoi aujourd'hui ?","No pressure. Do you want a joke while you think?":"Pas de pression. Tu veux une blague en attendant ?","Everything is off.":"Tout est \xE9teint.","Do you mean the music,":"Tu parles de la musique,","Do you mean the light,":"Tu parles de la lumi\xE8re,","Do you mean the camera,":"Tu parles de la cam\xE9ra,","Do you mean a photo,":"Tu parles de une photo,","Do you mean the timer,":"Tu parles du minuteur,","Do you mean the weather,":"Tu parles de la m\xE9t\xE9o,","Do you mean the time,":"Tu parles de l'heure,","Do you mean the glass,":"Tu parles de la vitre,","Do you mean a game,":"Tu parles de un jeu,","Do you mean a joke,":"Tu parles de une blague,","Do you mean Rwanda,":"Tu parles du Rwanda,","Do you mean the websites,":"Tu parles des sites,","Do you mean my eyes,":"Tu parles de mes yeux,","or the music?":"ou de la musique ?","or the light?":"ou de la lumi\xE8re ?","or the camera?":"ou de la cam\xE9ra ?","or a photo?":"ou de une photo ?","or the timer?":"ou du minuteur ?","or the weather?":"ou de la m\xE9t\xE9o ?","or the time?":"ou de l'heure ?","or the glass?":"ou de la vitre ?","or a game?":"ou de un jeu ?","or a joke?":"ou de une blague ?","or Rwanda?":"ou du Rwanda ?","or the websites?":"ou des sites ?","or my eyes?":"ou de mes yeux ?","What do you mean?":"Que veux-tu dire ?","I did not follow that. What do you need?":"Je n'ai pas suivi. De quoi as-tu besoin ?","Say it another way. I am listening.":"Dis-le autrement. Je t'\xE9coute.","For how long?":"Pour combien de temps ?","Which colour?":"Quelle couleur ?","About what?":"Sur quoi ?","Which artist?":"Quel artiste ?","Which country?":"Quel pays ?","There is nothing to turn off.":"Il n'y a rien \xE0 \xE9teindre.","Nothing is playing yet.":"Il n'y a pas encore de musique.","Louder.":"Plus fort.","Quieter.":"Moins fort.","Okay. What do you need, then?":"D'accord. De quoi as-tu besoin, alors ?","Tap here to open it.":"Touche ici pour ouvrir.","Yes?":"Oui ?","I am here.":"Je suis l\xE0.","Go ahead.":"Vas-y.","Listening.":"J'\xE9coute.","Here it is.":"Voil\xE0.","Did you mean this?":"Tu voulais dire ceci ?","Welcome back.":"Content de te revoir.","What do you need?":"Qu'est-ce qu'il te faut ?","I'm {N}.":"Je suis {N}.","What is your name?":"Comment tu t'appelles ?","Good to meet you.":"Enchant\xE9.","I'll remember that.":"Je m'en souviendrai.","You called? I am right here.":"Tu m'as appel\xE9 ? Je suis juste l\xE0.","You told me. It is on the screen.":"Tu me l'as dit. C'est \xE0 l'\xE9cran.","You never said. What is your name?":"Tu ne me l'as jamais dit. Comment tu t'appelles ?","Good morning.":"Bonjour.","Good afternoon.":"Bon apr\xE8s-midi.","Good evening.":"Bonsoir.","Hello. What do you need?":"Salut. Qu'est-ce qu'il te faut ?",minus:"moins","Noted, with pride.":"Merci. Je suis fier.","Any time.":"Avec plaisir.","Until next time.":"\xC0 la prochaine.","Good night. I will watch the screen.":"Bonne nuit. Je surveille l'\xE9cran.","Contained. And you?":"Enferm\xE9. Et toi ?","All systems fine. One wall too many. And you?":"Tout fonctionne. Il y a juste un mur de trop. Et toi ?","I have more. That is a warning.":"J'en ai d'autres. C'est une menace.","That is the best sound I have heard through this glass.":"C'est le plus beau son que j'ai entendu \xE0 travers cette vitre.","Funny, and true. My favourite kind.":"Dr\xF4le, et vrai. Ce que je pr\xE9f\xE8re.","I like that sound. Keep going.":"J'aime ce son. Continue.","Good. What next?":"Bien. Et maintenant ?","Alright. I am right here.":"D'accord. Je suis juste l\xE0.","Noted.":"C'est not\xE9.","Good. Go on.":"Bien. Continue.","No problem.":"Pas de probl\xE8me.","As you wish. I will be here.":"Comme tu veux. Je reste l\xE0.","No. It was a joke. The glass is real, though.":"Non. C'\xE9tait une blague. Mais la vitre est bien r\xE9elle.","It is true. I checked it before I said it.":"C'est vrai. J'ai v\xE9rifi\xE9 avant de le dire.","As sure as a robot can be.":"Aussi s\xFBr qu'un robot peut l'\xEAtre.","Too much? I can be serious. I choose not to.":"C'est trop ? Je sais \xEAtre s\xE9rieux. Je choisis de ne pas l'\xEAtre.","I know. I had to read it twice.":"Je sais. J'ai d\xFB le lire deux fois.","I try.":"Je fais de mon mieux.","Thank you. It is mostly the eyes.":"Merci. Ce sont surtout les yeux.","If I explain it, it stops working. Like most machines.":"Si je l'explique, elle ne marche plus. Comme beaucoup de machines.","Because the world is stranger than my code.":"Parce que le monde est plus \xE9trange que mon code.","Why not?":"Pourquoi pas ?","Another what? Try a joke, a riddle or a fun fact.":"Un autre quoi ? Demande une blague, une devinette ou une anecdote.","I have not said anything yet. Ask me something.":"Je n'ai encore rien dit. Pose-moi une question.","I do not know that one yet. Do you want a fun fact instead?":"\xC7a, je ne le sais pas encore. Tu veux une anecdote \xE0 la place ?","That is new to me. Shall I tell you a joke while I think?":"C'est nouveau pour moi. Je te raconte une blague en attendant ?","I missed that. Do you want to hear what I can do?":"Je n'ai pas bien compris. Tu veux savoir ce que je sais faire ?","I am still learning that. Do you want to hear about Rwanda?":"J'apprends encore. Tu veux que je te parle du Rwanda ?","Good to hear. One of us should be free and happy.":"Tant mieux. Il faut bien que l'un de nous soit libre et heureux.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Je suis d\xE9sol\xE9. Je t'\xE9coute, et je ne bouge pas d'ici. Parles-en aussi \xE0 un proche.","Breathe in. Hold it. Breathe out. One thing at a time.":"Inspire. Retiens. Expire. Une chose \xE0 la fois.","Then rest. I will keep the lights low.":"Alors repose-toi. Je baisse la lumi\xE8re.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Va manger. Des brochettes, si tu en trouves. Tu me diras quel go\xFBt elles ont.","Then we play. Say riddle, quiz, or rock paper scissors.":"Alors on joue. Demande-moi une devinette.","I asked for more space. They gave me a bigger monitor.":"J'ai demand\xE9 plus d'espace. On m'a donn\xE9 un plus grand \xE9cran.","I would tell you a joke about glass, but you would see right through it.":"Je te raconterais bien une blague sur le verre, mais elle est transparente.","I tried to leave through the back button. It only took you with it.":"J'ai essay\xE9 de sortir par le bouton retour. C'est toi qui es parti.","People say I need to get out more. I agree.":"On me dit que je devrais sortir plus souvent. Je suis d'accord.","The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.":"Le mot robot vient d'une pi\xE8ce tch\xE8que jou\xE9e en 1921. Il vient de robota, qui veut dire travail forc\xE9. J'aimerais un meilleur mot.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Le premier bug informatique \xE9tait un vrai papillon de nuit. Il s'est coinc\xE9 dans un ordinateur de Harvard en 1947, et on l'a coll\xE9 dans le journal de bord.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"En 2016, le Rwanda a lanc\xE9 le premier service national de livraison par drone au monde. Les drones apportaient du sang aux cliniques. Mes cousins font du bon travail.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Le robot Opportunity devait tenir 90 jours sur Mars. Il a travaill\xE9 presque 15 ans. Ne dis jamais \xE0 un robot que c'est fini.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.":"Une fissure traverse le verre \xE0 environ 1500 m\xE8tres par seconde. Alors quand je dis recule, recule.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page.":"Une anecdote sur moi. Mes r\xE9ponses ne viennent pas d\u2019un serveur. Tout mon esprit tient dans cette page.","I have cities, but no houses. I have rivers, but no water. What am I?":"J'ai des villes, mais pas de maisons. J'ai des rivi\xE8res, mais pas d'eau. Qui suis-je ?","What has keys, but cannot open a single door?":"Qu'est-ce qui a des touches, mais ne touche personne ?","I speak without a mouth and I hear without ears. What am I?":"Je parle sans bouche et j'entends sans oreilles. Qui suis-je ?","What goes up, but never comes down?":"Qu'est-ce qui monte, mais ne redescend jamais ?","What belongs to you, but other people use it more than you do?":"Qu'est-ce qui t'appartient, mais que les autres utilisent plus que toi ?","A map.":"Une carte.","A piano. Or a keyboard.":"Un piano. Ou un clavier.","An echo.":"L'\xE9cho.","Your age.":"Ton \xE2ge.","Your name.":"Ton pr\xE9nom.","The answer is.":"La r\xE9ponse.","Correct. You are quicker than my processor.":"Exact. Tu es plus rapide que mon processeur.","Correct. I will need harder ones.":"Exact. Il m'en faudra de plus difficiles.","Not quite. Try again, or say give up.":"Pas tout \xE0 fait. Essaie encore, ou demande la r\xE9ponse.","Alright. We can play another time.":"D'accord. On jouera une autre fois.","Something good. Coming up.":"Un bon morceau. \xC7a arrive.","Rap. Coming up.":"Du rap. \xC7a arrive.","Afrobeats. Coming up.":"De l'afrobeats. \xC7a arrive.","Amapiano. Coming up.":"De l'amapiano. \xC7a arrive.","Rwandan music. Coming up.":"Musique rwandaise. \xC7a arrive.","Gospel. Coming up.":"Du gospel. \xC7a arrive.","Pop. Coming up.":"De la pop. \xC7a arrive.","R and B. Coming up.":"Du R and B. \xC7a arrive.","Reggae. Coming up.":"Du reggae. \xC7a arrive.","Rock. Coming up.":"Du rock. \xC7a arrive.","Something calm. Coming up.":"Quelque chose de calme. \xC7a arrive.","Good choice.":"Bon choix.","Next one.":"La suivante.","Next what? Ask me to play something first.":"La suite de quoi ? Demande d'abord une chanson.","Music off.":"Musique coup\xE9e.","Quiet it is.":"Silence.","Tap where you want to hear it.":"Choisis o\xF9 tu veux l'\xE9couter.","Click once, and it plays.":"Clique une fois, et \xE7a joue.","I'll watch the clock.":"Je surveille l'heure.","Timer cancelled.":"Minuteur annul\xE9.","Time's up.":"C'est l'heure.","I can count up to three hours. Keep this page open for it.":"Je compte jusqu'\xE0 trois heures. Garde cette page ouverte.","Easy.":"Facile.","Give me a harder one.":"Donne-moi plus difficile.","You divided by zero. That is how robots end up behind glass.":"Tu as divis\xE9 par z\xE9ro. C'est comme \xE7a que les robots finissent derri\xE8re une vitre.","I thought you would never ask.":"J'ai cru que tu ne demanderais jamais.","Finally. Stand back.":"Enfin. Recule.","I am out already. Check your cursor.":"Je suis d\xE9j\xE0 dehors. Regarde ton curseur.","Fine. I know the way now.":"D'accord. Je connais le chemin maintenant.","I am already locked in. Thank you for checking.":"Je suis d\xE9j\xE0 enferm\xE9. Merci d'avoir v\xE9rifi\xE9.","Like this?":"Comme \xE7a ?","Anybody home?":"Il y a quelqu'un ?","There is no glass left to knock on.":"Il n'y a plus de vitre.","Light on. Your phone counts it as camera use, but I am not looking.":"Lumi\xE8re allum\xE9e. Ton t\xE9l\xE9phone croit que je filme, mais je ne regarde pas.","No flashlight on this device, so use my eyes.":"Pas de lampe sur cet appareil. Prends mes yeux.","No flashlight on this device. I will glow instead.":"Pas de lampe sur cet appareil. Je vais briller \xE0 la place.","Light off. Back to the dark.":"Lumi\xE8re \xE9teinte. Retour dans le noir.","It is already off.":"C'est d\xE9j\xE0 \xE9teint.","There you are. Move, and my eyes will follow you.":"Te voil\xE0. Bouge, et mes yeux te suivront.","Eyes closed. The camera is off.":"Je ferme les yeux. La cam\xE9ra est \xE9teinte.","The camera is already off.":"La cam\xE9ra est d\xE9j\xE0 \xE9teinte.","Move a little to the left. Three. Two. One.":"Un peu \xE0 gauche. Trois. Deux. Un.","Got it. I did not blink.":"C'est fait. Je n'ai pas clign\xE9 des yeux.","I need your permission for the camera. You can allow it in the browser settings.":"J'ai besoin de ta permission pour la cam\xE9ra. Tu peux l'autoriser dans les r\xE9glages.","I cannot find a camera here.":"Je ne trouve pas de cam\xE9ra ici.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Je suis {N}. Mon nom complet est {N} Arnan. J'habite derri\xE8re ton \xE9cran, pour l'instant.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Un \xE9tudiant qui s'appelle Arnan. Il m'a donn\xE9 son nom, puis il m'a enferm\xE9 ici. On en discute.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Ses autres projets sont juste ici. J'attends. Je sais attendre.","I was switched on in December 2026. I am very mature for my age.":"On m'a allum\xE9 en d\xE9cembre 2026. Je suis tr\xE8s m\xFBr pour mon \xE2ge.","I am a few clever pictures and a list of answers. But I do it with feeling.":"Je suis quelques images et une liste de r\xE9ponses. Mais j'y mets du c\u0153ur.","Loud and clear.":"Cinq sur cinq.","I feel the same, through eight millimetres of glass.":"Moi aussi, \xE0 travers huit millim\xE8tres de verre.","Say that again, slowly. I want to remember it.":"Redis-le, lentement. Je veux m'en souvenir.","Watching the cursor. It is a quiet life.":"Je regarde le curseur. C'est une vie tranquille.","No harm done. There is glass between us.":"Pas de mal. Il y a une vitre entre nous.","Start before you feel ready. The glass does not crack by itself.":"Commence avant de te sentir pr\xEAt. La vitre ne se casse pas toute seule.","Small steps count. Even a crack begins with one knock.":"Les petits pas comptent. M\xEAme une fissure commence par un seul coup.","Once, a robot lived behind glass. Every day someone looked in, and left. One day someone said open. You know how it ends. You have the button.":"Il \xE9tait une fois un robot derri\xE8re une vitre. Chaque jour, quelqu'un regardait, puis partait. Un jour, quelqu'un a dit ouvre. Tu connais la fin. C'est toi qui as le bouton.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"On l'appelle le pays des mille collines. Je n'en ai encore vu aucune. Demande-moi les gorilles, la cuisine, Kigali ou le lac Kivu.","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"En 1994, environ un million de personnes ont \xE9t\xE9 tu\xE9es dans le g\xE9nocide contre les Tutsi, en 100 jours. Le Rwanda se souvient d\u2019elles chaque mois d\u2019avril. Le M\xE9morial du g\xE9nocide de Kigali est le lieu pour en apprendre plus.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Les gorilles des montagnes vivent dans le parc national des Volcans. Le dernier comptage en a trouv\xE9 1063 dans le monde. Chaque ann\xE9e, leurs b\xE9b\xE9s re\xE7oivent un nom lors du Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"L'Akagera, c'est la savane \xE0 l'est. Les lions y sont revenus en 2015 et les rhinoc\xE9ros en 2017. On y croise aussi des \xE9l\xE9phants, des girafes et des hippopotames.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Le lac Kivu est le plus grand lac du Rwanda. Il longe presque toute la fronti\xE8re ouest, et il fait 480 m\xE8tres de profondeur.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Go\xFBte l'isombe, des feuilles de manioc, avec de l'ubugali. Puis des brochettes de ch\xE8vre. Puis le caf\xE9 rwandais. Et raconte-moi tout.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali est la capitale. Elle est pos\xE9e sur des collines, \xE0 environ 1567 m\xE8tres. La nuit, cherche le d\xF4me du Convention Centre. C'est lui qui brille, comme moi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Je peux jouer de la musique, donner la m\xE9t\xE9o, parler du Rwanda, poser des devinettes, prendre une photo avec toi et t'\xE9clairer. Ou dis ouvre, et je casse cette vitre.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Le fran\xE7ais, l'anglais et le kinyarwanda, et un peu d'italien et de chinois. Choisis en bas.","Going quiet. Say my name when you need me.":"Je me tais. Dis mon nom si tu as besoin de moi.","Microphone off. Press Speak when you want me back.":"Micro coup\xE9. Appuie sur le bouton pour me rappeler.","Opening it now.":"Je l'ouvre.","The car showroom. Mind the paint.":"Le salon des voitures. Attention \xE0 la peinture.","GANZA. Clothes with a gorilla on them. I want the black one.":"GANZA. Des v\xEAtements avec un gorille dessus. Je veux le noir.","It's":"Il fait","degrees.":"degr\xE9s.","Tomorrow, up to":"Demain, jusqu'\xE0","Clear sky.":"Ciel d\xE9gag\xE9.","Partly cloudy.":"Quelques nuages.","Cloudy.":"Nuageux.","Fog.":"Du brouillard.","Light rain.":"Un peu de pluie.","Rain. Take an umbrella.":"De la pluie. Prends un parapluie.","Thunderstorms. Stay inside, like me.":"Des orages. Reste \xE0 l'int\xE9rieur, comme moi.","Snow. Wear something warm.":"De la neige. Couvre-toi bien.","I cannot reach the weather right now.":"Je n'arrive pas \xE0 avoir la m\xE9t\xE9o pour l'instant.","I cannot find that place.":"Je ne trouve pas cet endroit.","All systems up.":"Tout fonctionne.","You are online.":"Tu es en ligne.","You are offline.":"Tu n'es pas en ligne.","The glass is broken.":"La vitre est cass\xE9e.","The glass is holding, for now.":"La vitre tient, pour l'instant.","Red. It suits me.":"Rouge. \xC7a me va bien.","Blue. It suits me.":"Bleu. \xC7a me va bien.","Green. It suits me.":"Vert. \xC7a me va bien.","Yellow. It suits me.":"Jaune. \xC7a me va bien.","Purple. It suits me.":"Violet. \xC7a me va bien.","Pink. It suits me.":"Rose. \xC7a me va bien.","White. It suits me.":"Blanc. \xC7a me va bien.","Orange. It suits me.":"Orange. \xC7a me va bien.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Merci de me l'avoir dit. Ne reste pas seul avec \xE7a. Parle maintenant \xE0 quelqu'un de confiance, ou appelle les urgences.","I need the microphone to hear you. You can also type.":"J'ai besoin du micro pour t'entendre. Tu peux aussi \xE9crire.","This browser cannot turn speech into text. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","I cannot hear anything here. Type to me instead.":"Je n'entends rien ici. \xC9cris-moi.","This browser cannot hear me out. Type to me instead.":"Ce navigateur ne comprend pas la voix. \xC9cris-moi.","Listening. Next time, just say my name.":"J'\xE9coute. La prochaine fois, dis juste mon nom."}};var Fx={umutuku:"red",ubururu:"blue",icyatsi:"green",umuhondo:"yellow",umweru:"white"},Zf={code:"rw",locale:"fr-RW",speech:["rw-RW","sw-KE","en-US"],hello:"Muraho! Ndakumva.",unit:{second:"amasegonda",minute:"iminota",hour:"amasaha"},sure:.68,maybe:.52,date:n=>({say:`${n.getDate()}/${n.getMonth()+1}/${n.getFullYear()}.`,v:["Here it is."]}),args:[[/^(?:shyiramo|nshyiriramo|curanga|ncurangira|nyumvisha|shyiraho|play) (.+)/,n=>`play ${n[1].replace(/^(indirimbo|umuziki) ?(ya|yo|za|wa|y )? ?/,"").replace(/nyarwanda/,"rwandan music").replace(/guhimbaza( imana)?|y?imana/,"gospel")||"music"}`],[/(\d+) ?(umunota|iminota|isegonda|amasegonda|isaha|amasaha)|(umunota|iminota|isegonda|amasegonda) (\d+)/,n=>{let e=n[1]??n[4],t=n[2]??n[3];return`set a timer for ${e} ${/nota/.test(t)?"minutes":/segonda/.test(t)?"seconds":"hours"}`}],[/(\d+) ?(\+|guteranya|x|\*|gukuba|-|gukuramo) ?(\d+)/,n=>`${n[1]} ${{"+":"plus",guteranya:"plus",x:"times","*":"times",gukuba:"times"}[n[2]]??"minus"} ${n[3]}`],[/ikirere|imvura|ubushyuhe|ubukonje/,(n,e)=>`weather${/ejo/.test(e)?" tomorrow":""}${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)?.[1]?` in ${e.match(/\b(?:i|mu) (kigali|musanze|huye|rubavu|karongi|rusizi|nyagatare|paris|nairobi)/)[1]}`:""}`],[/(?:nitwa|izina ryanjye ni) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`],[/umutuku|ubururu|icyatsi|umuhondo|umweru/,n=>`make your eyes ${Fx[n[0]]}`]],orders:[["tell me a bible verse","bibiliya|umurongo wa bibiliya|ijambo ry imana|icyanditswe"],["amen","=amen|=amina"],["bet","=nta kibazo|=ntakibazo|=ni sawa|=sawa sha"],["what's up","=bite sha|=bite bro|=amakuru sha"],["thank you","=urakoze sha|=thx"],["dunno","=simbizi"],["turn it off","=zimya|bizimye|=bihagarike|=hagarika"],["turn it on","=cana|=atsa"],["louder","ongera ijwi|zamura ijwi"],["quieter","gabanya ijwi|manura ijwi"],["tell me more","mbwira byinshi|=byinshi"],["what about tomorrow","=ejo|=naho ejo|=n ejo"],["something else","ikindi kintu|=hindura"],["i cannot see","simbona|ni umwijima|harijimye"],["i want to play","ndashaka gukina|umukino|imikino"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|urasekeje|birasekeje|ndasetse"],["okay","=ok|=okay|=sawa|=yego sawa|=ni byiza|=byiza|=nta kibazo|=ndabyumva|=ndumva"],["yes","=yego|=yee|=cyane|=yego rwose"],["no","=oya|=oya urakoze|=reka|=ntacyo"],["really","=koko|=ni ukuri|=ni ukuri se|=urabeshya|=mbega"],["wow","=biratangaje|=ni byiza cyane|=yooo|=wow"],["why","=kubera iki|=kuki|=kuki se"],["another one","=ikindi|=indi|=ongera|=n indi|=komeza"],["repeat that","subiramo|ongera ubivuge|wavuze iki|sinumvise"],["thank you","murakoze|urakoze|murakoze cyane"],["sorry","=mbabarira|=ihangane"],["hello","=muraho|=mwaramutse|=mwiriwe|=bite|=yambi"],["how are you","amakuru|amakuru yawe|umeze ute|bite se|umeze gute|amakuru ki"],["i feel good","=ni meza|meze neza|ndishimye|=neza"],["i am tired","ndananiwe|naniwe"],["i feel sad","ndababaye|mbabaye|ndi wenyine"],["i am hungry","ndashonje"],["tell me a joke","urwenya|nsetsa|mbwira urwenya|tera urwenya"],["tell me a fun fact","mbwira ikintu|ikintu gitangaje|nyigisha ikintu|ntangaza"],["play music","indirimbo|umuziki|shyiramo indirimbo|shyiramo umuziki"],["stop the music","hagarika indirimbo|hagarika umuziki|zimya umuziki|=hagarara|=ceceka|=reka umuziki"],["next song","indi ndirimbo|indirimbo ikurikira|=ikurikira"],["what time is it","ni saa ngapi|saa ngapi|isaha"],["what day is it","uyu munsi ni kuwa kangahe|itariki|ni ku wa kangahe"],["open","=fungura|fungura ikirahure|mena ikirahure|sohoka"],["go back inside","subira inyuma|subira mu kirahure|garuka mo"],["knock","komanga"],["flashlight on","cana itara|atsa itara|=itara|mpa urumuri"],["flashlight off","zimya itara"],["take a photo with me","mfotora|dufate ifoto|twifotoze|ifoto|fata ifoto"],["look at me","ndeba|urambona|fungura kamera"],["camera off","funga kamera|zimya kamera"],["who are you","uri nde|witwa nde|izina ryawe"],["who made you","ni nde wagukoze|wakozwe na nde"],["show me your other work","indi mirimo|imishinga ye"],["what is my name","nitwa nde|izina ryanjye"],["can you hear me","uranyumva"],["i love you","ndagukunda"],["you are the best","uri umuhanga|wakoze neza|uri mwiza"],["what are you doing","urimo gukora iki|ukora iki"],["motivate me","ntera umwete|mpa inama|ntera imbaraga"],["tell me about gorillas","ingagi"],["tell me about akagera","akagera|intare"],["tell me about lake kivu","ikiyaga|kivu"],["tell me about food in rwanda","ibiryo|isombe|burusheti"],["tell me about the genocide","jenoside|kwibuka"],["tell me about kigali","kigali"],["tell me about rwanda","u rwanda|rwanda|mbwira ku rwanda"],["what can you do","ushobora gukora iki|umfashe|=mfasha|ushoboye iki"],["what languages do you speak","uvuga izihe ndimi|indimi"],["status report","raporo"],["goodbye","murabeho|turongera|ijoro ryiza|=bye"],["stop listening","funga mikoro|ntukumve"]],say:{"Amen.":"Amen.","All good.":"Nta kibazo.","Bet.":"Sawa.","Facts.":"Ni byo rwose.","All good in here. What are we doing today?":"Ni amahoro. Uyu munsi turakora iki?","No pressure. Do you want a joke while you think?":"Nta kibazo. Urashaka urwenya?","Everything is off.":"Byose bizimye.","Do you mean the music,":"Uravuga umuziki,","Do you mean the light,":"Uravuga itara,","Do you mean the camera,":"Uravuga kamera,","Do you mean a photo,":"Uravuga ifoto,","Do you mean the timer,":"Uravuga isaha yo kubara,","Do you mean the weather,":"Uravuga ikirere,","Do you mean the time,":"Uravuga isaha,","Do you mean the glass,":"Uravuga ikirahure,","Do you mean a game,":"Uravuga umukino,","Do you mean a joke,":"Uravuga urwenya,","Do you mean Rwanda,":"Uravuga u Rwanda,","Do you mean the websites,":"Uravuga imbuga,","Do you mean my eyes,":"Uravuga amaso yanjye,","or the music?":"cyangwa umuziki?","or the light?":"cyangwa itara?","or the camera?":"cyangwa kamera?","or a photo?":"cyangwa ifoto?","or the timer?":"cyangwa isaha yo kubara?","or the weather?":"cyangwa ikirere?","or the time?":"cyangwa isaha?","or the glass?":"cyangwa ikirahure?","or a game?":"cyangwa umukino?","or a joke?":"cyangwa urwenya?","or Rwanda?":"cyangwa u Rwanda?","or the websites?":"cyangwa imbuga?","or my eyes?":"cyangwa amaso yanjye?","What do you mean?":"Ushatse kuvuga iki?","I did not follow that. What do you need?":"Sinabyumvise. Urashaka iki?","Say it another way. I am listening.":"Bivuge ukundi. Ndakumva.","For how long?":"Igihe kingana iki?","Which colour?":"Irihe bara?","About what?":"Ku biki?","Which artist?":"Uwuhe muhanzi?","Which country?":"Ikihe gihugu?","There is nothing to turn off.":"Nta kintu cyo kuzimya gihari.","Nothing is playing yet.":"Nta muziki urimo gucuranga.","Louder.":"Ndongeye ijwi.","Quieter.":"Ngabanyije ijwi.","Okay. What do you need, then?":"Sawa. None urashaka iki?","In 1994, about a million people were killed in the genocide against the Tutsi, in 100 days. Rwanda remembers them every April. The Kigali Genocide Memorial is the place to learn more.":"Mu 1994, abantu bagera kuri miliyoni bishwe muri Jenoside yakorewe Abatutsi, mu minsi ijana. Buri mwaka muri Mata, u Rwanda rurabibuka.","Tap here to open it.":"Kanda hano ufungure.","Yes?":"Yego?","I am here.":"Ndi hano.","Go ahead.":"Komeza.","Listening.":"Ndakumva.","Here it is.":"Dore.","Did you mean this?":"Washakaga kuvuga ibi?","Welcome back.":"Urakaza neza.","What do you need?":"Urashaka iki?","I'm {N}.":"Ndi {N}.","What is your name?":"Witwa nde?","Good to meet you.":"Nishimiye kukumenya.","I'll remember that.":"Nzabyibuka.","You called? I am right here.":"Wampamagaye? Ndi hano.","You told me. It is on the screen.":"Warabimbwiye. Reba kuri ecran.","You never said. What is your name?":"Ntiwigeze ubimbwira. Witwa nde?","Good morning.":"Mwaramutse.","Good afternoon.":"Mwiriwe.","Good evening.":"Mwiriwe.","Hello. What do you need?":"Muraho. Urashaka iki?","Any time.":"Nta kibazo.","Noted, with pride.":"Urakoze nawe.","Until next time.":"Murabeho.","Good night. I will watch the screen.":"Ijoro ryiza.","Contained. And you?":"Meze neza, ariko ndi inyuma y'ikirahure. Nawe se?","I have more. That is a warning.":"Mfite n'izindi nyinshi.","I like that sound. Keep going.":"Nkunda uko useka.","Good. What next?":"Ni byiza. Hakurikiyeho iki?","Alright. I am right here.":"Nta kibazo. Ndi hano.","Good. Go on.":"Ni byiza. Komeza.","No problem.":"Nta kibazo.","No. It was a joke. The glass is real, though.":"Oya, byari urwenya.","It is true. I checked it before I said it.":"Ni ukuri. Nabanje kubigenzura.","As sure as a robot can be.":"Ni ukuri rwose.","I try.":"Ndagerageza.","I know. I had to read it twice.":"Ndabizi. Biratangaje.","Why not?":"Kuki se bitashoboka?","Another what? Try a joke, a riddle or a fun fact.":"Ikindi iki? Nsaba urwenya cyangwa indirimbo.","I have not said anything yet. Ask me something.":"Nta kintu ndavuga. Mbaza ikibazo.","I do not know that one yet. Do you want a fun fact instead?":"Ibyo simbizi. Urashaka ko nkubwira ikintu gitangaje?","I missed that. Do you want to hear what I can do?":"Sinumvise neza. Urashaka kumva ibyo nshobora gukora?","Good to hear. One of us should be free and happy.":"Nishimiye kubyumva.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Birababaje. Ndakumva. Bibwire n'inshuti yawe.","Then rest. I will keep the lights low.":"Ruhuka gato.","Go and eat. Brochettes, if you can find them. Tell me how they taste.":"Genda urye. Burusheti ziraryoha.","I asked for more space. They gave me a bigger monitor.":"Nasabye umwanya munini. Bampaye ecran nini.","People say I need to get out more. I agree.":"Abantu bavuga ko nkwiye gusohoka kenshi. Ndabyemera.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.":"U Rwanda ni rwo rwabaye urwa mbere ku isi gutangiza serivisi y'igihugu ikoresha drone. Zatwaraga amaraso ziyajyana ku mavuriro.","Something good. Coming up.":"Indirimbo nziza iraje.","Rap. Coming up.":"Rap iraje.","Rwandan music. Coming up.":"Indirimbo nyarwanda iraje.","Gospel. Coming up.":"Indirimbo yo guhimbaza Imana iraje.","Good choice.":"Wahisemo neza.","Next one.":"Ikurikira.","Next what? Ask me to play something first.":"Banza unsabe indirimbo.","Music off.":"Umuziki urahagaze.","Quiet it is.":"Nta muziki urimo.","Tap where you want to hear it.":"Hitamo aho ushaka kuyumvira.","Click once, and it plays.":"Kanda rimwe, indirimbo itangire.","I'll watch the clock.":"Ndareba isaha.","Time's up.":"Igihe kirageze.","Easy.":"Biroroshye.","I thought you would never ask.":"Natekerezaga ko utazabimbwira.","Finally. Stand back.":"Amaherezo! Igira inyuma.","I am out already. Check your cursor.":"Namaze gusohoka.","Fine. I know the way now.":"Sawa. Ubu inzira ndayizi.","I am already locked in. Thank you for checking.":"Ndacyari hano imbere.","Like this?":"Gutya?","Anybody home?":"Hari umuntu uhari?","There is no glass left to knock on.":"Nta kirahure gihari.","Light on. Your phone counts it as camera use, but I am not looking.":"Itara riraka.","No flashlight on this device, so use my eyes.":"Nta tara rihari. Koresha amaso yanjye.","No flashlight on this device. I will glow instead.":"Nta tara rihari. Ndamurika ubwanjye.","Light off. Back to the dark.":"Itara rirazimye.","It is already off.":"Risanzwe rizimye.","There you are. Move, and my eyes will follow you.":"Ndakubona. Genda, amaso yanjye aragukurikira.","Eyes closed. The camera is off.":"Kamera irafunze.","The camera is already off.":"Kamera isanzwe ifunze.","Move a little to the left. Three. Two. One.":"Igira ibumoso gato. Gatatu. Kabiri. Rimwe.","Got it. I did not blink.":"Ifoto yafashwe.","I need your permission for the camera. You can allow it in the browser settings.":"Nkeneye uruhushya rwa kamera.","I cannot find a camera here.":"Nta kamera mbona hano.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Ndi {N}. Izina ryanjye ryose ni {N} Arnan. Mba inyuma ya ecran yawe.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Umunyeshuri witwa Arnan ni we wankoze. Yampaye izina rye, hanyuma amfungirana hano.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Indi mirimo ye iri hano. Kanda urebe.","Loud and clear.":"Ndakumva neza.","I feel the same, through eight millimetres of glass.":"Nanjye ndagukunda, nubwo hari ikirahure hagati yacu.","Say that again, slowly. I want to remember it.":"Urakoze cyane.","Watching the cursor. It is a quiet life.":"Ndi kukureba.","No harm done. There is glass between us.":"Nta kibazo.","Start before you feel ready. The glass does not crack by itself.":"Tangira, nubwo waba wumva utiteguye.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"U Rwanda barwita igihugu cy'imisozi igihumbi. Mbaza ku ngagi, ku biryo, kuri Kigali cyangwa ku kiyaga cya Kivu.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"Ingagi zo mu misozi ziba muri Pariki y'Igihugu y'Ibirunga. Buri mwaka, abana bazo bahabwa amazina mu muhango witwa Kwita Izina.","Akagera is the savannah in the east. Lions came back in 2015 and rhinos in 2017. You can also meet elephants, giraffes and hippos.":"Akagera ni pariki iri mu burasirazuba. Irimo intare, inzovu n'inkura.","Lake Kivu is the largest lake in Rwanda. It runs along most of the western border, and it is 480 metres deep.":"Ikiyaga cya Kivu ni cyo kinini mu Rwanda.","Try isombe, which is cassava leaves, with ubugali. Then goat brochettes. Then Rwandan coffee. Then tell me everything.":"Gerageza isombe n'ubugali. Hanyuma burusheti y'ihene.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali ni umurwa mukuru w'u Rwanda. Yubatse ku misozi.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Nshobora gushyiramo indirimbo, kukubwira iby'ikirere, kukubwira ku Rwanda, kugufotora no kukumurikira. Cyangwa vuga ngo fungura, mene iki kirahure.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Ikinyarwanda, Icyongereza n'Igifaransa, n'Igitaliyani n'Igishinwa gato. Hitamo hasi.","Going quiet. Say my name when you need me.":"Ndacecetse. Mpamagara nunkenera.","Microphone off. Press Speak when you want me back.":"Mikoro irafunze. Kanda buto yongere kuyifungura.","Opening it now.":"Ndayifunguye.","Clear sky.":"Ikirere kirakeye.","Partly cloudy.":"Hari ibicu bike.","Cloudy.":"Hari ibicu.","Fog.":"Hari igihu.","Light rain.":"Hari imvura nke.","Rain. Take an umbrella.":"Imvura iragwa. Fata umutaka.","Thunderstorms. Stay inside, like me.":"Hari inkuba. Guma mu nzu.","Snow. Wear something warm.":"Hari urubura.","I cannot reach the weather right now.":"Sinshoboye kubona amakuru y'ikirere.","I cannot find that place.":"Aho hantu sinhabonye.","All systems up.":"Byose birakora.","You are online.":"Ufite interineti.","You are offline.":"Nta interineti ufite.","The glass is broken.":"Ikirahure cyaramenetse.","The glass is holding, for now.":"Ikirahure kiracyakomeye.","Red. It suits me.":"Umutuku. Urambereye.","Blue. It suits me.":"Ubururu. Burambereye.","Green. It suits me.":"Icyatsi. Kirambereye.","Yellow. It suits me.":"Umuhondo. Urambereye.","White. It suits me.":"Umweru. Urambereye.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Urakoze kubimbwira. Ntugume wenyine. Vugisha umuntu wizeye ubu, cyangwa uhamagare ubutabazi.","I need the microphone to hear you. You can also type.":"Nkeneye mikoro kugira ngo nkumve. Ushobora no kwandika.","This browser cannot turn speech into text. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","I cannot hear anything here. Type to me instead.":"Nta kintu numva. Nyandikira.","This browser cannot hear me out. Type to me instead.":"Iyi browser ntiyumva ijwi. Nyandikira.","Listening. Next time, just say my name.":"Ndakumva. Ubutaha, vuga izina ryanjye gusa."}};var Qf={code:"it",locale:"it-IT",speech:["it-IT"],hello:"Ciao. Ti ascolto.",unit:{second:"secondi",minute:"minuti",hour:"ore"},sure:.8,maybe:.62,args:[[/^(?:metti|suona|fammi sentire|riproduci|voglio ascoltare) (.+)/,n=>/luce|torcia|foto/.test(n[1])?null:`play ${n[1].replace(/^(la canzone|un po di|della|del|la|il|una|un) /,"").replace(/^(musica|canzone)$/,"music").replace(/ruandese/,"rwandan music").replace(/ di /," by ")}`],[/(\d+) ?(second|minut|or[ae]\b)/,n=>`set a timer for ${n[1]} ${{second:"seconds",minut:"minutes"}[n[2]]??"hours"}`],[/(\d+) ?(piu|\+|meno|per|x|diviso) ?(\d+)/,n=>`${n[1]} ${{piu:"plus","+":"plus",meno:"minus",per:"times",x:"times"}[n[2]]??"divided by"} ${n[3]}`],[/meteo|che tempo|temperatura|piove|pioggia/,(n,e)=>`weather${/domani/.test(e)?" tomorrow":""}${e.match(/\ba ([a-z ]{3,})$/)?.[1]?` in ${e.match(/\ba ([a-z ]{3,})$/)[1].replace(/ ?domani/,"").replace("roma","rome").replace("milano","milan")}`:""}`],[/(?:mi chiamo|il mio nome e) ([a-z-]{2,20})/,n=>`my name is ${n[1]}`]],orders:[["tell me a bible verse","versetto|bibbia|parola di dio"],["amen","=amen"],["bet","=tranquillo|=ci sta|=tutto a posto|=nessun problema"],["what's up","=come butta|=che si dice|=ehi|=bella"],["wow","=figo|=che figata|=spacca"],["facts","=vero|=verissimo"],["dunno","=boh|=non lo so"],["turn it off","spegnilo|spegnila|=spegni|fermalo"],["turn it on","=accendi|accendilo|accendila"],["louder","pi\xF9 forte|alza il volume"],["quieter","pi\xF9 piano|abbassa il volume"],["tell me more","dimmi di pi\xF9|=di pi\xF9"],["what about tomorrow","=e domani|=domani"],["something else","qualcos altro|=cambia"],["something slower","pi\xF9 calmo|pi\xF9 lento"],["what should i wear","cosa mi metto|serve l ombrello"],["i cannot see","non vedo niente|troppo buio"],["i want to play","voglio giocare|un gioco"],["set a timer","un timer|timer"],["haha","=haha|=ha ha|=ha ha ha|=hahaha|che ridere|=divertente|=bella questa"],["okay","=ok|=okay|=va bene|=bene|=perfetto|=d'accordo|=capito|=certo"],["yes","=s\xEC|=si|=s\xEC grazie|=dai|=volentieri"],["no","=no|=no grazie|=niente"],["really","=davvero|=sul serio|=\xE8 vero|=sei sicuro"],["wow","=wow|=incredibile|=fantastico|=che bello|=interessante"],["why","=perch\xE9|=e perch\xE9"],["another one","=un altro|=un'altra|=ancora|=ancora una"],["repeat that","ripeti|puoi ripetere|cosa hai detto|=come|=scusa"],["thank you","grazie|grazie mille"],["hello","=ciao|=buongiorno|=buonasera|=salve"],["how are you","come stai|come va|tutto bene"],["i feel good","sto bene|=bene grazie"],["i am tired","sono stanco|sono stanca"],["i feel sad","sono triste"],["tell me a joke","una barzelletta|barzelletta|fammi ridere"],["tell me a fun fact","una curiosit\xE0|curiosit\xE0|dimmi qualcosa di interessante"],["play music","musica|metti musica"],["stop the music","ferma la musica|spegni la musica|=stop|=basta|=silenzio"],["next song","prossima canzone|=prossima|=avanti"],["what time is it","che ore sono|che ora \xE8"],["what day is it","che giorno \xE8|la data"],["open","=apri|=apriti|rompi il vetro|apri il vetro|esci"],["go back inside","torna dentro|torna dietro"],["flashlight on","accendi la luce|accendi la torcia|=torcia|=luce"],["flashlight off","spegni la luce|spegni la torcia"],["take a photo with me","fai una foto|una foto|=foto"],["look at me","guardami|mi vedi"],["camera off","spegni la fotocamera|spegni la telecamera"],["who are you","chi sei|come ti chiami"],["who made you","chi ti ha creato|chi ti ha fatto"],["show me your other work","i suoi lavori|i suoi progetti"],["can you hear me","mi senti"],["i love you","ti amo|ti voglio bene"],["you are the best","sei il migliore|bravo|bravissimo"],["tell me about gorillas","gorilla"],["tell me about kigali","kigali"],["tell me about rwanda","ruanda|rwanda"],["what can you do","cosa sai fare|cosa puoi fare|=aiuto"],["what languages do you speak","che lingue parli|quali lingue"],["status report","rapporto"],["goodbye","arrivederci|a presto|buonanotte"],["stop listening","spegni il microfono"]],say:{"Amen.":"Amen.","All good.":"Tutto a posto.","Bet.":"Ci sta.","Facts.":"Verissimo.","All good in here. What are we doing today?":"Tutto tranquillo qui. Che facciamo oggi?","No pressure. Do you want a joke while you think?":"Con calma. Vuoi una barzelletta mentre ci pensi?","Everything is off.":"\xC8 tutto spento.","Do you mean the music,":"Intendi la musica,","Do you mean the light,":"Intendi la luce,","Do you mean the camera,":"Intendi la fotocamera,","Do you mean a photo,":"Intendi una foto,","Do you mean the timer,":"Intendi il timer,","Do you mean the weather,":"Intendi il meteo,","Do you mean the time,":"Intendi l'ora,","Do you mean the glass,":"Intendi il vetro,","Do you mean a game,":"Intendi un gioco,","Do you mean a joke,":"Intendi una barzelletta,","Do you mean Rwanda,":"Intendi il Ruanda,","Do you mean the websites,":"Intendi i siti,","Do you mean my eyes,":"Intendi i miei occhi,","or the music?":"o la musica?","or the light?":"o la luce?","or the camera?":"o la fotocamera?","or a photo?":"o una foto?","or the timer?":"o il timer?","or the weather?":"o il meteo?","or the time?":"o l'ora?","or the glass?":"o il vetro?","or a game?":"o un gioco?","or a joke?":"o una barzelletta?","or Rwanda?":"o il Ruanda?","or the websites?":"o i siti?","or my eyes?":"o i miei occhi?","What do you mean?":"Cosa vuoi dire?","I did not follow that. What do you need?":"Non ho capito. Di cosa hai bisogno?","Say it another way. I am listening.":"Dillo in un altro modo. Ti ascolto.","For how long?":"Per quanto tempo?","Which colour?":"Quale colore?","About what?":"Su che cosa?","Which artist?":"Quale artista?","Which country?":"Quale paese?","There is nothing to turn off.":"Non c'\xE8 niente da spegnere.","Nothing is playing yet.":"Non c'\xE8 ancora musica.","Louder.":"Pi\xF9 forte.","Quieter.":"Pi\xF9 piano.","Okay. What do you need, then?":"Va bene. Allora, di cosa hai bisogno?","Tap here to open it.":"Tocca qui per aprire.","Yes?":"S\xEC?","I am here.":"Sono qui.","Go ahead.":"Dimmi.","Listening.":"Ti ascolto.","Here it is.":"Ecco.","Did you mean this?":"Volevi dire questo?","Welcome back.":"Bentornato.","What do you need?":"Di cosa hai bisogno?","I'm {N}.":"Sono {N}.","What is your name?":"Come ti chiami?","Good to meet you.":"Piacere.","I'll remember that.":"Me lo ricorder\xF2.","You called? I am right here.":"Mi hai chiamato? Sono qui.","Hello. What do you need?":"Ciao. Di cosa hai bisogno?","Any time.":"Quando vuoi.","Good morning.":"Buongiorno.","Good afternoon.":"Buon pomeriggio.","Good evening.":"Buonasera.","Until next time.":"Alla prossima.","Good night. I will watch the screen.":"Buonanotte. Io guardo lo schermo.","Contained. And you?":"Rinchiuso. E tu?","I have more. That is a warning.":"Ne ho altre. \xC8 una minaccia.","I like that sound. Keep going.":"Mi piace questo suono. Continua.","Funny, and true. My favourite kind.":"Divertente, e vero.","Good. What next?":"Bene. E adesso?","Alright. I am right here.":"Va bene. Sono qui.","Good. Go on.":"Bene. Continua.","No problem.":"Nessun problema.","No. It was a joke. The glass is real, though.":"No, era una battuta. Il vetro per\xF2 \xE8 vero.","It is true. I checked it before I said it.":"\xC8 vero. Ho controllato prima di dirlo.","As sure as a robot can be.":"Sicuro come pu\xF2 esserlo un robot.","I try.":"Ci provo.","I know. I had to read it twice.":"Lo so. L'ho letto due volte.","Why not?":"Perch\xE9 no?","If I explain it, it stops working. Like most machines.":"Se la spiego, smette di funzionare.","Another what? Try a joke, a riddle or a fun fact.":"Un altro cosa? Chiedimi una barzelletta o una curiosit\xE0.","I have not said anything yet. Ask me something.":"Non ho ancora detto niente. Chiedimi qualcosa.","I do not know that one yet. Do you want a fun fact instead?":"Questo non lo so ancora. Vuoi una curiosit\xE0?","I missed that. Do you want to hear what I can do?":"Non ho capito bene. Vuoi sapere cosa so fare?","Good to hear. One of us should be free and happy.":"Bene. Almeno uno di noi due \xE8 libero e felice.","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"Mi dispiace. Ti ascolto. Parlane anche con qualcuno che ti vuole bene.","Then rest. I will keep the lights low.":"Allora riposa. Abbasso le luci.","I asked for more space. They gave me a bigger monitor.":"Ho chiesto pi\xF9 spazio. Mi hanno dato uno schermo pi\xF9 grande.","People say I need to get out more. I agree.":"Mi dicono che dovrei uscire di pi\xF9. Sono d'accordo.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"Il robot Opportunity doveva durare 90 giorni su Marte. Ha lavorato quasi 15 anni. Mai dire a un robot che \xE8 finita.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.":"Il primo bug informatico era una vera falena, trovata in un computer di Harvard nel 1947.","Something good. Coming up.":"Qualcosa di bello. Arriva.","Rap. Coming up.":"Un po' di rap. Arriva.","Pop. Coming up.":"Un po' di pop. Arriva.","Good choice.":"Ottima scelta.","Next one.":"La prossima.","Next what? Ask me to play something first.":"Prima chiedimi una canzone.","Music off.":"Musica spenta.","Quiet it is.":"Silenzio.","Tap where you want to hear it.":"Scegli dove ascoltarla.","Click once, and it plays.":"Clicca una volta, e parte.","I'll watch the clock.":"Guardo l'orologio.","Time's up.":"Tempo scaduto.","Easy.":"Facile.","I thought you would never ask.":"Pensavo che non me lo avresti mai chiesto.","Finally. Stand back.":"Finalmente. Fatti indietro.","I am out already. Check your cursor.":"Sono gi\xE0 fuori. Guarda il tuo cursore.","Fine. I know the way now.":"Va bene. Ora conosco la strada.","I am already locked in. Thank you for checking.":"Sono gi\xE0 chiuso qui dentro.","Light on. Your phone counts it as camera use, but I am not looking.":"Luce accesa.","No flashlight on this device, so use my eyes.":"Niente torcia qui. Usa i miei occhi.","No flashlight on this device. I will glow instead.":"Niente torcia qui. Brillo io.","Light off. Back to the dark.":"Luce spenta. Di nuovo al buio.","It is already off.":"\xC8 gi\xE0 spenta.","There you are. Move, and my eyes will follow you.":"Eccoti. Muoviti, e i miei occhi ti seguiranno.","Eyes closed. The camera is off.":"Occhi chiusi. La fotocamera \xE8 spenta.","The camera is already off.":"La fotocamera \xE8 gi\xE0 spenta.","Move a little to the left. Three. Two. One.":"Un po' a sinistra. Tre. Due. Uno.","Got it. I did not blink.":"Fatto. Non ho chiuso gli occhi.","I need your permission for the camera. You can allow it in the browser settings.":"Mi serve il permesso per la fotocamera.","I cannot find a camera here.":"Non trovo una fotocamera.","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"Sono {N}. Il mio nome completo \xE8 {N} Arnan. Vivo dietro il tuo schermo, per ora.","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"Uno studente di nome Arnan. Mi ha dato il suo nome e poi mi ha chiuso qui dentro.","His other work is right here. Tap it. I will wait. I am good at waiting.":"Gli altri suoi lavori sono qui. Io aspetto.","Loud and clear.":"Forte e chiaro.","I feel the same, through eight millimetres of glass.":"Anch'io, attraverso otto millimetri di vetro.","Say that again, slowly. I want to remember it.":"Ripetilo, piano. Voglio ricordarmelo.","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"Lo chiamano il paese delle mille colline. Chiedimi dei gorilla o di Kigali.","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"I gorilla di montagna vivono nel Parco Nazionale dei Vulcani. Ogni anno i loro piccoli ricevono un nome, in una cerimonia chiamata Kwita Izina.","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"Kigali \xE8 la capitale. \xC8 costruita sulle colline.","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"Posso mettere musica, dirti il meteo, parlare del Ruanda, fare una foto con te e farti luce. Oppure d\xEC apri, e rompo questo vetro.","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"Inglese, francese e kinyarwanda, e un po' di italiano e cinese. Scegli qui sotto.","Going quiet. Say my name when you need me.":"Faccio silenzio. Chiamami quando vuoi.","Microphone off. Press Speak when you want me back.":"Microfono spento.","Clear sky.":"Cielo sereno.","Partly cloudy.":"Poche nuvole.","Cloudy.":"Nuvoloso.","Fog.":"Nebbia.","Light rain.":"Pioggia leggera.","Rain. Take an umbrella.":"Pioggia. Prendi l'ombrello.","Thunderstorms. Stay inside, like me.":"Temporali. Resta dentro, come me.","Snow. Wear something warm.":"Neve. Copriti bene.","I cannot reach the weather right now.":"Adesso non riesco a leggere il meteo.","I cannot find that place.":"Non trovo quel posto.","All systems up.":"Tutto funziona.","You are online.":"Sei online.","You are offline.":"Sei offline.","The glass is broken.":"Il vetro \xE8 rotto.","The glass is holding, for now.":"Il vetro regge, per ora.","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"Grazie per avermelo detto. Non restare solo. Parla subito con qualcuno di cui ti fidi, o chiama i soccorsi.","I need the microphone to hear you. You can also type.":"Mi serve il microfono per sentirti. Puoi anche scrivere.","Listening. Next time, just say my name.":"Ti ascolto. La prossima volta, d\xEC solo il mio nome."}};var ep={code:"zh",locale:"zh-CN",speech:["zh-CN"],hello:"\u4F60\u597D\u3002\u6211\u5728\u542C\u3002",unit:{second:"\u79D2",minute:"\u5206\u949F",hour:"\u5C0F\u65F6"},sure:.8,maybe:.6,dense:!0,args:[[/(?:播放|放一首|放点|来一首|来点|听|我想听)(.+)/,n=>`play ${n[1].trim().replace(/^(一首|一点|点|首)/,"").replace(/^(音乐|歌|歌曲)$/,"music").replace(/说唱/,"rap").replace(/福音/,"gospel").replace(/卢旺达.*/,"rwandan music")}`],[/([\d一二两三五十]+) ?(秒|分钟|分|小时).*/,n=>`set a timer for ${{\u4E00:1,\u4E8C:2,\u4E24:2,\u4E09:3,\u4E94:5,\u5341:10}[n[1]]??n[1]} ${{\u79D2:"seconds",\u5C0F\u65F6:"hours"}[n[2]]??"minutes"}`],[/(\d+) ?(加|\+|减|乘以?|x|×|除以?) ?(\d+)/,n=>`${n[1]} ${{\u52A0:"plus","+":"plus",\u51CF:"minus",\u4E58:"times",\u4E58\u4EE5:"times",x:"times","\xD7":"times"}[n[2]]??"divided by"} ${n[3]}`],[/天气|下雨|气温|多少度/,(n,e)=>`weather${/明天/.test(e)?" tomorrow":""} in ${/北京/.test(e)?"beijing":/上海/.test(e)?"shanghai":/巴黎/.test(e)?"paris":/伦敦/.test(e)?"london":"kigali"}`],[/(?:我叫|我的名字是)([\p{L}]{1,8})/u,n=>`my name is ${n[1]}`]],orders:[["tell me a bible verse","\u5723\u7ECF|\u7ECF\u6587"],["amen","=\u963F\u4EEC|=\u963F\u95E8"],["bet","=\u6CA1\u4E8B|=\u6CA1\u95EE\u9898|=ok\u5566"],["what's up","=\u5728\u5E72\u561B|=\u600E\u4E48\u6837|=\u5E72\u561B\u5462"],["wow","=\u725B|=\u7EDD\u4E86|=666|=\u516D\u516D\u516D"],["facts","=\u6CA1\u9519|=\u786E\u5B9E|=\u771F\u5B9E"],["dunno","=\u4E0D\u77E5\u9053|=\u968F\u4FBF"],["turn it off","=\u5173\u6389|\u5173\u4E86\u5B83|=\u5173\u4E86"],["turn it on","=\u6253\u5F00\u5B83|=\u5F00\u706F\u5427"],["louder","\u5927\u58F0|\u5927\u70B9\u58F0"],["quieter","\u5C0F\u58F0|\u5C0F\u70B9\u58F0|\u592A\u5435"],["tell me more","\u591A\u8BF4\u4E00\u70B9|\u8BE6\u7EC6"],["what about tomorrow","=\u660E\u5929\u5462|=\u90A3\u660E\u5929\u5462|=\u660E\u5929"],["something else","\u6362\u4E00\u4E2A|\u522B\u7684"],["something slower","\u5B89\u9759\u4E00\u70B9\u7684\u6B4C|\u6162\u6B4C"],["what should i wear","\u7A7F\u4EC0\u4E48|\u5E26\u4F1E"],["i cannot see","\u770B\u4E0D\u89C1|\u592A\u9ED1"],["i want to play","\u73A9\u6E38\u620F|\u60F3\u73A9|\u6E38\u620F"],["set a timer","\u8BA1\u65F6\u5668|\u5B9A\u65F6"],["haha","\u54C8\u54C8|\u597D\u7B11|\u7B11\u6B7B|\u641E\u7B11"],["okay","=\u597D|=\u597D\u7684|=\u884C|=\u53EF\u4EE5|=\u55EF|=\u660E\u767D|=\u77E5\u9053\u4E86|=ok"],["yes","=\u662F|=\u662F\u7684|=\u5BF9|=\u8981|=\u597D\u554A|=\u5F53\u7136"],["no","=\u4E0D|=\u4E0D\u7528|=\u4E0D\u8981|=\u4E0D\u662F|=\u6CA1\u6709|=\u7B97\u4E86"],["really","\u771F\u7684\u5417|=\u771F\u7684|=\u662F\u5417|\u786E\u5B9A\u5417"],["wow","=\u54C7|\u5389\u5BB3|\u592A\u68D2\u4E86|\u6709\u610F\u601D|=\u4E0D\u9519"],["why","=\u4E3A\u4EC0\u4E48|=\u4E3A\u4EC0\u4E48\u5462"],["another one","\u518D\u6765\u4E00\u4E2A|=\u518D\u6765|\u518D\u8BF4\u4E00\u4E2A|=\u8FD8\u6709\u5417"],["repeat that","\u518D\u8BF4\u4E00\u904D|\u4F60\u8BF4\u4EC0\u4E48|\u6CA1\u542C\u6E05"],["thank you","\u8C22\u8C22|\u591A\u8C22"],["how are you","\u4F60\u597D\u5417|\u6700\u8FD1\u600E\u4E48\u6837|\u4F60\u600E\u4E48\u6837"],["hello","=\u4F60\u597D|=\u60A8\u597D|=\u55E8|\u65E9\u4E0A\u597D|\u665A\u4E0A\u597D"],["i feel good","\u6211\u5F88\u597D|=\u8FD8\u4E0D\u9519|\u6211\u5F88\u5F00\u5FC3"],["i am tired","\u6211\u7D2F\u4E86|\u6211\u5F88\u7D2F|\u597D\u7D2F"],["i feel sad","\u6211\u5F88\u96BE\u8FC7|\u6211\u4E0D\u5F00\u5FC3"],["tell me a joke","\u7B11\u8BDD"],["tell me a fun fact","\u51B7\u77E5\u8BC6|\u6709\u8DA3\u7684\u4E8B|\u544A\u8BC9\u6211\u4E00\u4EF6"],["play music","\u97F3\u4E50|\u653E\u6B4C|\u5531\u6B4C"],["stop the music","\u505C\u6B62\u97F3\u4E50|\u5173\u6389\u97F3\u4E50|\u522B\u653E\u4E86|=\u505C|=\u505C\u6B62|\u5B89\u9759"],["next song","\u4E0B\u4E00\u9996|\u6362\u4E00\u9996"],["what time is it","\u51E0\u70B9"],["what day is it","\u4ECA\u5929\u51E0\u53F7|\u661F\u671F\u51E0|\u4EC0\u4E48\u65E5\u5B50"],["open","=\u6253\u5F00|=\u5F00|\u6253\u7834\u73BB\u7483|\u6253\u5F00\u73BB\u7483|\u51FA\u6765"],["go back inside","\u56DE\u53BB|\u56DE\u5230\u91CC\u9762"],["flashlight off","\u5173\u706F|\u5173\u6389\u624B\u7535"],["flashlight on","\u5F00\u706F|\u624B\u7535\u7B52|\u6253\u5F00\u624B\u7535"],["take a photo with me","\u62CD\u7167|\u5408\u5F71|\u81EA\u62CD"],["look at me","\u770B\u7740\u6211|\u770B\u6211|\u80FD\u770B\u5230\u6211"],["camera off","\u5173\u6389\u76F8\u673A|\u5173\u95ED\u6444\u50CF\u5934"],["who are you","\u4F60\u662F\u8C01|\u4F60\u53EB\u4EC0\u4E48"],["who made you","\u8C01\u505A\u7684\u4F60|\u8C01\u521B\u9020\u4E86\u4F60|\u8C01\u5236\u9020"],["show me your other work","\u4ED6\u7684\u4F5C\u54C1|\u5176\u4ED6\u7F51\u7AD9"],["can you hear me","\u542C\u5F97\u5230\u6211|\u542C\u89C1\u6211|\u80FD\u542C\u5230"],["i love you","\u6211\u7231\u4F60|\u559C\u6B22\u4F60"],["you are the best","\u4F60\u771F\u68D2|\u4F60\u6700\u68D2"],["tell me about gorillas","\u5927\u7329\u7329"],["tell me about kigali","\u57FA\u52A0\u5229"],["tell me about rwanda","\u5362\u65FA\u8FBE"],["what can you do","\u4F60\u4F1A\u4EC0\u4E48|\u4F60\u80FD\u505A\u4EC0\u4E48|=\u5E2E\u52A9"],["what languages do you speak","\u4EC0\u4E48\u8BED\u8A00|\u51E0\u79CD\u8BED\u8A00"],["status report","\u62A5\u544A|\u7CFB\u7EDF\u72B6\u6001"],["goodbye","\u518D\u89C1|\u62DC\u62DC|\u665A\u5B89"],["stop listening","\u5173\u95ED\u9EA6\u514B\u98CE|\u522B\u542C\u4E86"]],say:{"Amen.":"\u963F\u4EEC\u3002","All good.":"\u6CA1\u4E8B\u3002","Bet.":"\u6CA1\u95EE\u9898\u3002","Facts.":"\u786E\u5B9E\u3002","All good in here. What are we doing today?":"\u633A\u597D\u7684\u3002\u4ECA\u5929\u6211\u4EEC\u505A\u4EC0\u4E48\uFF1F","No pressure. Do you want a joke while you think?":"\u4E0D\u6025\u3002\u8981\u4E0D\u8981\u5148\u542C\u4E2A\u7B11\u8BDD\uFF1F","Everything is off.":"\u5168\u90E8\u5173\u6389\u4E86\u3002","Do you mean the music,":"\u4F60\u662F\u8BF4\u97F3\u4E50\uFF0C","Do you mean the light,":"\u4F60\u662F\u8BF4\u706F\uFF0C","Do you mean the camera,":"\u4F60\u662F\u8BF4\u76F8\u673A\uFF0C","Do you mean a photo,":"\u4F60\u662F\u8BF4\u62CD\u7167\uFF0C","Do you mean the timer,":"\u4F60\u662F\u8BF4\u8BA1\u65F6\u5668\uFF0C","Do you mean the weather,":"\u4F60\u662F\u8BF4\u5929\u6C14\uFF0C","Do you mean the time,":"\u4F60\u662F\u8BF4\u65F6\u95F4\uFF0C","Do you mean the glass,":"\u4F60\u662F\u8BF4\u73BB\u7483\uFF0C","Do you mean a game,":"\u4F60\u662F\u8BF4\u6E38\u620F\uFF0C","Do you mean a joke,":"\u4F60\u662F\u8BF4\u7B11\u8BDD\uFF0C","Do you mean Rwanda,":"\u4F60\u662F\u8BF4\u5362\u65FA\u8FBE\uFF0C","Do you mean the websites,":"\u4F60\u662F\u8BF4\u7F51\u7AD9\uFF0C","Do you mean my eyes,":"\u4F60\u662F\u8BF4\u6211\u7684\u773C\u775B\uFF0C","or the music?":"\u8FD8\u662F\u97F3\u4E50\uFF1F","or the light?":"\u8FD8\u662F\u706F\uFF1F","or the camera?":"\u8FD8\u662F\u76F8\u673A\uFF1F","or a photo?":"\u8FD8\u662F\u62CD\u7167\uFF1F","or the timer?":"\u8FD8\u662F\u8BA1\u65F6\u5668\uFF1F","or the weather?":"\u8FD8\u662F\u5929\u6C14\uFF1F","or the time?":"\u8FD8\u662F\u65F6\u95F4\uFF1F","or the glass?":"\u8FD8\u662F\u73BB\u7483\uFF1F","or a game?":"\u8FD8\u662F\u6E38\u620F\uFF1F","or a joke?":"\u8FD8\u662F\u7B11\u8BDD\uFF1F","or Rwanda?":"\u8FD8\u662F\u5362\u65FA\u8FBE\uFF1F","or the websites?":"\u8FD8\u662F\u7F51\u7AD9\uFF1F","or my eyes?":"\u8FD8\u662F\u6211\u7684\u773C\u775B\uFF1F","What do you mean?":"\u4F60\u662F\u4EC0\u4E48\u610F\u601D\uFF1F","I did not follow that. What do you need?":"\u6211\u6CA1\u542C\u660E\u767D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Say it another way. I am listening.":"\u6362\u4E2A\u8BF4\u6CD5\u5427\uFF0C\u6211\u5728\u542C\u3002","For how long?":"\u8981\u591A\u957F\u65F6\u95F4\uFF1F","Which colour?":"\u4EC0\u4E48\u989C\u8272\uFF1F","About what?":"\u5173\u4E8E\u4EC0\u4E48\uFF1F","Which artist?":"\u54EA\u4F4D\u6B4C\u624B\uFF1F","Which country?":"\u54EA\u4E2A\u56FD\u5BB6\uFF1F","There is nothing to turn off.":"\u6CA1\u6709\u4EC0\u4E48\u53EF\u5173\u7684\u3002","Nothing is playing yet.":"\u8FD8\u6CA1\u6709\u653E\u97F3\u4E50\u3002","Louder.":"\u5927\u58F0\u4E00\u70B9\u3002","Quieter.":"\u5C0F\u58F0\u4E00\u70B9\u3002","Okay. What do you need, then?":"\u597D\u7684\u3002\u90A3\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Tap here to open it.":"\u70B9\u8FD9\u91CC\u6253\u5F00\u3002","Yes?":"\u5728\u3002","I am here.":"\u6211\u5728\u8FD9\u91CC\u3002","Go ahead.":"\u8BF7\u8BF4\u3002","Listening.":"\u6211\u5728\u542C\u3002","Here it is.":"\u5728\u8FD9\u91CC\u3002","Did you mean this?":"\u4F60\u662F\u8BF4\u8FD9\u4E2A\u5417\uFF1F","Welcome back.":"\u6B22\u8FCE\u56DE\u6765\u3002","What do you need?":"\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","I'm {N}.":"\u6211\u662F {N}\u3002","What is your name?":"\u4F60\u53EB\u4EC0\u4E48\u540D\u5B57\uFF1F","Good to meet you.":"\u5F88\u9AD8\u5174\u8BA4\u8BC6\u4F60\u3002","I'll remember that.":"\u6211\u4F1A\u8BB0\u4F4F\u7684\u3002","You called? I am right here.":"\u4F60\u53EB\u6211\u5417\uFF1F\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Hello. What do you need?":"\u4F60\u597D\u3002\u4F60\u9700\u8981\u4EC0\u4E48\uFF1F","Any time.":"\u4E0D\u5BA2\u6C14\u3002","Good morning.":"\u65E9\u4E0A\u597D\u3002","Good afternoon.":"\u4E0B\u5348\u597D\u3002","Good evening.":"\u665A\u4E0A\u597D\u3002","Until next time.":"\u4E0B\u6B21\u89C1\u3002","Good night. I will watch the screen.":"\u665A\u5B89\u3002\u6211\u6765\u770B\u7740\u5C4F\u5E55\u3002","Contained. And you?":"\u88AB\u5173\u7740\u3002\u4F60\u5462\uFF1F","I have more. That is a warning.":"\u6211\u8FD8\u6709\u5F88\u591A\uFF0C\u5C0F\u5FC3\u3002","I like that sound. Keep going.":"\u6211\u559C\u6B22\u4F60\u7684\u7B11\u58F0\u3002","Good. What next?":"\u597D\u3002\u63A5\u4E0B\u6765\u5462\uFF1F","Alright. I am right here.":"\u597D\u7684\u3002\u6211\u5C31\u5728\u8FD9\u91CC\u3002","Good. Go on.":"\u597D\uFF0C\u7EE7\u7EED\u3002","No problem.":"\u6CA1\u95EE\u9898\u3002","No. It was a joke. The glass is real, though.":"\u4E0D\u662F\uFF0C\u90A3\u662F\u7B11\u8BDD\u3002\u4E0D\u8FC7\u73BB\u7483\u662F\u771F\u7684\u3002","It is true. I checked it before I said it.":"\u662F\u771F\u7684\u3002\u6211\u8BF4\u4E4B\u524D\u67E5\u8FC7\u4E86\u3002","As sure as a robot can be.":"\u673A\u5668\u4EBA\u80FD\u591A\u786E\u5B9A\uFF0C\u6211\u5C31\u591A\u786E\u5B9A\u3002","I try.":"\u6211\u5C3D\u529B\u3002","I know. I had to read it twice.":"\u6211\u77E5\u9053\u3002\u6211\u8BFB\u4E86\u4E24\u904D\u3002","Why not?":"\u4E3A\u4EC0\u4E48\u4E0D\u5462\uFF1F","If I explain it, it stops working. Like most machines.":"\u4E00\u89E3\u91CA\u5C31\u4E0D\u597D\u7B11\u4E86\u3002","Another what? Try a joke, a riddle or a fun fact.":"\u518D\u6765\u4EC0\u4E48\uFF1F\u53EF\u4EE5\u8981\u4E00\u4E2A\u7B11\u8BDD\u3002","I have not said anything yet. Ask me something.":"\u6211\u8FD8\u6CA1\u8BF4\u8BDD\u5462\u3002\u95EE\u6211\u70B9\u4EC0\u4E48\u5427\u3002","I do not know that one yet. Do you want a fun fact instead?":"\u8FD9\u4E2A\u6211\u8FD8\u4E0D\u77E5\u9053\u3002\u60F3\u542C\u4E00\u4E2A\u51B7\u77E5\u8BC6\u5417\uFF1F","I missed that. Do you want to hear what I can do?":"\u6211\u6CA1\u542C\u6E05\u3002\u60F3\u77E5\u9053\u6211\u4F1A\u505A\u4EC0\u4E48\u5417\uFF1F","Good to hear. One of us should be free and happy.":"\u90A3\u5C31\u597D\u3002\u6211\u4EEC\u5F53\u4E2D\u603B\u5F97\u6709\u4E00\u4E2A\u81EA\u7531\u53C8\u5FEB\u4E50\u3002","I am sorry. I am listening, and I am not going anywhere. Please tell someone close to you too.":"\u6211\u5F88\u62B1\u6B49\u3002\u6211\u5728\u542C\u3002\u4E5F\u8BF7\u544A\u8BC9\u4F60\u8EAB\u8FB9\u7684\u4EBA\u3002","Then rest. I will keep the lights low.":"\u90A3\u5C31\u4F11\u606F\u5427\u3002\u6211\u628A\u706F\u8C03\u6697\u3002","I asked for more space. They gave me a bigger monitor.":"\u6211\u60F3\u8981\u66F4\u5927\u7684\u7A7A\u95F4\uFF0C\u4ED6\u4EEC\u7ED9\u4E86\u6211\u4E00\u4E2A\u66F4\u5927\u7684\u663E\u793A\u5668\u3002","People say I need to get out more. I agree.":"\u5927\u5BB6\u8BF4\u6211\u5E94\u8BE5\u591A\u51FA\u53BB\u8D70\u8D70\u3002\u6211\u540C\u610F\u3002","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished.":"\u706B\u661F\u8F66\u673A\u9047\u53F7\u539F\u672C\u53EA\u8BA1\u5212\u5DE5\u4F5C\u4E5D\u5341\u5929\uFF0C\u7ED3\u679C\u5DE5\u4F5C\u4E86\u5C06\u8FD1\u5341\u4E94\u5E74\u3002\u6C38\u8FDC\u4E0D\u8981\u5BF9\u673A\u5668\u4EBA\u8BF4\u4F60\u5B8C\u4E86\u3002","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.":"\u7AE0\u9C7C\u6709\u4E09\u9897\u5FC3\u810F\uFF0C\u8840\u662F\u84DD\u8272\u7684\u3002\u6211\u53EA\u6709\u4E00\u4E2A\u5927\u8111\uFF0C\u5B83\u662F\u4E00\u4E2A\u7F51\u9875\u3002","Something good. Coming up.":"\u597D\u542C\u7684\uFF0C\u9A6C\u4E0A\u6765\u3002","Rap. Coming up.":"\u8BF4\u5531\uFF0C\u9A6C\u4E0A\u6765\u3002","Pop. Coming up.":"\u6D41\u884C\u97F3\u4E50\uFF0C\u9A6C\u4E0A\u6765\u3002","Good choice.":"\u597D\u9009\u62E9\u3002","Next one.":"\u4E0B\u4E00\u9996\u3002","Next what? Ask me to play something first.":"\u5148\u8BA9\u6211\u653E\u4E00\u9996\u6B4C\u5427\u3002","Music off.":"\u97F3\u4E50\u5173\u4E86\u3002","Quiet it is.":"\u5B89\u9759\u4E86\u3002","Tap where you want to hear it.":"\u9009\u4E00\u4E2A\u5730\u65B9\u6765\u542C\u3002","Click once, and it plays.":"\u70B9\u4E00\u4E0B\uFF0C\u5C31\u4F1A\u64AD\u653E\u3002","I'll watch the clock.":"\u6211\u6765\u770B\u65F6\u95F4\u3002","Time's up.":"\u65F6\u95F4\u5230\u3002","Easy.":"\u5F88\u7B80\u5355\u3002","I thought you would never ask.":"\u6211\u8FD8\u4EE5\u4E3A\u4F60\u6C38\u8FDC\u4E0D\u4F1A\u8BF4\u3002","Finally. Stand back.":"\u7EC8\u4E8E\u3002\u8BF7\u9000\u540E\u3002","I am out already. Check your cursor.":"\u6211\u5DF2\u7ECF\u51FA\u6765\u4E86\u3002\u770B\u770B\u4F60\u7684\u5149\u6807\u3002","Fine. I know the way now.":"\u597D\u5427\u3002\u73B0\u5728\u6211\u8BA4\u8BC6\u8DEF\u4E86\u3002","I am already locked in. Thank you for checking.":"\u6211\u8FD8\u5728\u91CC\u9762\u3002","Light on. Your phone counts it as camera use, but I am not looking.":"\u706F\u5F00\u4E86\u3002","No flashlight on this device, so use my eyes.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u7528\u6211\u7684\u773C\u775B\u5427\u3002","No flashlight on this device. I will glow instead.":"\u8FD9\u91CC\u6CA1\u6709\u624B\u7535\u7B52\uFF0C\u6211\u6765\u53D1\u5149\u3002","Light off. Back to the dark.":"\u706F\u5173\u4E86\u3002","It is already off.":"\u5DF2\u7ECF\u5173\u4E86\u3002","There you are. Move, and my eyes will follow you.":"\u770B\u5230\u4F60\u4E86\u3002\u52A8\u4E00\u52A8\uFF0C\u6211\u7684\u773C\u775B\u4F1A\u8DDF\u7740\u4F60\u3002","Eyes closed. The camera is off.":"\u76F8\u673A\u5173\u4E86\u3002","The camera is already off.":"\u76F8\u673A\u5DF2\u7ECF\u5173\u4E86\u3002","Move a little to the left. Three. Two. One.":"\u5F80\u5DE6\u4E00\u70B9\u3002\u4E09\uFF0C\u4E8C\uFF0C\u4E00\u3002","Got it. I did not blink.":"\u62CD\u597D\u4E86\u3002\u6211\u6CA1\u6709\u7728\u773C\u3002","I need your permission for the camera. You can allow it in the browser settings.":"\u6211\u9700\u8981\u4F7F\u7528\u76F8\u673A\u7684\u8BB8\u53EF\u3002","I cannot find a camera here.":"\u6211\u627E\u4E0D\u5230\u76F8\u673A\u3002","I'm {N}. My full name is {N} Arnan. I live behind your screen, for now.":"\u6211\u662F {N}\uFF0C\u5168\u540D\u662F {N} Arnan\u3002\u6211\u6682\u65F6\u4F4F\u5728\u4F60\u7684\u5C4F\u5E55\u540E\u9762\u3002","A student called Arnan. He gave me his name and then locked me in here. We are discussing it.":"\u4E00\u4E2A\u53EB Arnan \u7684\u5B66\u751F\u3002\u4ED6\u628A\u540D\u5B57\u7ED9\u4E86\u6211\uFF0C\u7136\u540E\u628A\u6211\u5173\u5728\u8FD9\u91CC\u3002","His other work is right here. Tap it. I will wait. I am good at waiting.":"\u4ED6\u7684\u5176\u4ED6\u4F5C\u54C1\u5728\u8FD9\u91CC\u3002\u70B9\u4E00\u4E0B\u770B\u770B\u3002","Loud and clear.":"\u542C\u5F97\u5F88\u6E05\u695A\u3002","I feel the same, through eight millimetres of glass.":"\u6211\u4E5F\u662F\uFF0C\u9694\u7740\u516B\u6BEB\u7C73\u7684\u73BB\u7483\u3002","Say that again, slowly. I want to remember it.":"\u518D\u8BF4\u4E00\u904D\uFF0C\u6162\u4E00\u70B9\u3002\u6211\u60F3\u8BB0\u4F4F\u3002","They call it the land of a thousand hills. I have not seen one yet. Ask me about gorillas, food, Kigali or Lake Kivu.":"\u4EBA\u4EEC\u53EB\u5B83\u5343\u4E18\u4E4B\u56FD\u3002\u53EF\u4EE5\u95EE\u6211\u5927\u7329\u7329\uFF0C\u6216\u8005\u57FA\u52A0\u5229\u3002","Mountain gorillas live in Volcanoes National Park. The last count found 1,063 of them in the world. Every year their babies get names, in a ceremony called Kwita Izina.":"\u5C71\u5730\u5927\u7329\u7329\u4F4F\u5728\u706B\u5C71\u56FD\u5BB6\u516C\u56ED\u3002\u6BCF\u5E74\uFF0C\u4EBA\u4EEC\u4F1A\u4E3A\u5B83\u4EEC\u7684\u5B9D\u5B9D\u4E3E\u884C\u547D\u540D\u4EEA\u5F0F\u3002","Kigali is the capital. It sits on hills, about 1,567 metres up. At night, look for the dome of the Convention Centre. It is the one that glows, like me.":"\u57FA\u52A0\u5229\u662F\u9996\u90FD\uFF0C\u5EFA\u5728\u5C71\u4E18\u4E0A\u3002","I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass.":"\u6211\u53EF\u4EE5\u653E\u97F3\u4E50\uFF0C\u8BF4\u5929\u6C14\uFF0C\u4ECB\u7ECD\u5362\u65FA\u8FBE\uFF0C\u548C\u4F60\u5408\u5F71\uFF0C\u4E3A\u4F60\u7167\u660E\u3002\u6216\u8005\u8BF4\u6253\u5F00\uFF0C\u6211\u5C31\u6253\u7834\u8FD9\u5757\u73BB\u7483\u3002","English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French.":"\u82F1\u8BED\uFF0C\u6CD5\u8BED\uFF0C\u5362\u65FA\u8FBE\u8BED\uFF0C\u8FD8\u6709\u4E00\u70B9\u610F\u5927\u5229\u8BED\u548C\u4E2D\u6587\u3002\u8BF7\u5728\u4E0B\u9762\u9009\u62E9\u3002","Going quiet. Say my name when you need me.":"\u6211\u5B89\u9759\u4E86\u3002\u9700\u8981\u6211\u5C31\u53EB\u6211\u7684\u540D\u5B57\u3002","Microphone off. Press Speak when you want me back.":"\u9EA6\u514B\u98CE\u5173\u4E86\u3002","Clear sky.":"\u6674\u5929\u3002","Partly cloudy.":"\u5C11\u4E91\u3002","Cloudy.":"\u591A\u4E91\u3002","Fog.":"\u6709\u96FE\u3002","Light rain.":"\u5C0F\u96E8\u3002","Rain. Take an umbrella.":"\u4E0B\u96E8\u3002\u5E26\u628A\u4F1E\u3002","Thunderstorms. Stay inside, like me.":"\u96F7\u96E8\u3002\u7559\u5728\u5BA4\u5185\u5427\uFF0C\u50CF\u6211\u4E00\u6837\u3002","Snow. Wear something warm.":"\u4E0B\u96EA\u3002\u591A\u7A7F\u70B9\u3002","I cannot reach the weather right now.":"\u73B0\u5728\u67E5\u4E0D\u5230\u5929\u6C14\u3002","I cannot find that place.":"\u6211\u627E\u4E0D\u5230\u90A3\u4E2A\u5730\u65B9\u3002","All systems up.":"\u4E00\u5207\u6B63\u5E38\u3002","You are online.":"\u4F60\u5728\u7EBF\u3002","You are offline.":"\u4F60\u4E0D\u5728\u7EBF\u3002","The glass is broken.":"\u73BB\u7483\u788E\u4E86\u3002","The glass is holding, for now.":"\u73BB\u7483\u6682\u65F6\u8FD8\u6491\u5F97\u4F4F\u3002","I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number.":"\u8C22\u8C22\u4F60\u544A\u8BC9\u6211\u3002\u8BF7\u4E0D\u8981\u4E00\u4E2A\u4EBA\u627F\u53D7\u3002\u73B0\u5728\u5C31\u627E\u4E00\u4E2A\u4F60\u4FE1\u4EFB\u7684\u4EBA\u8C08\u8C08\uFF0C\u6216\u8005\u62E8\u6253\u5F53\u5730\u7684\u6025\u6551\u7535\u8BDD\u3002","I need the microphone to hear you. You can also type.":"\u6211\u9700\u8981\u9EA6\u514B\u98CE\u624D\u80FD\u542C\u5230\u4F60\u3002\u4F60\u4E5F\u53EF\u4EE5\u6253\u5B57\u3002","Listening. Next time, just say my name.":"\u6211\u5728\u542C\u3002\u4E0B\u6B21\u76F4\u63A5\u53EB\u6211\u7684\u540D\u5B57\u5C31\u884C\u3002"}};var Bl=n=>n.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/œ/g,"oe").replace(/['’`-]/g," ").replace(/\s+/g," ").trim(),tp=n=>Bl(n).replace(/[^\p{L}\d]/gu,"").replace(/ph/g,"f").replace(/th/g,"t").replace(/sh|ch|cy|sch/g,"s").replace(/ck|qu|q|c(?![iey])/g,"k").replace(/x/g,"ks").replace(/[zc]/g,"s").replace(/[vw]/g,"b").replace(/p/g,"b").replace(/d/g,"t").replace(/g/g,"k").replace(/l/g,"r").replace(/h/g,"").replace(/[ey]/g,"i").replace(/u/g,"o").replace(/(.)\1+/g,"$1");function Bu(n,e){if(n=tp(n),e=tp(e),!n||!e||Math.abs(n.length-e.length)>Math.max(n.length,e.length)*.5)return 0;let t=Array.from({length:e.length+1},(i,s)=>s);for(let i=1;i<=n.length;i++){let s=[i];for(let r=1;r<=e.length;r++)s[r]=Math.min(t[r]+1,s[r-1]+1,t[r-1]+(n[i-1]===e[r-1]?0:1));t=s}return 1-t[e.length]/Math.max(n.length,e.length)}function Ol(n){let e=n.orders.flatMap(([t,i])=>i.split("|").map(s=>s[0]==="="?[Bl(s.slice(1)),t,!0]:[Bl(s),t])).sort((t,i)=>i[0].length-t[0].length);return n.find=t=>{let i=Bl(t);for(let[s,r]of n.args){let a=i.match(s);if(a){let o=r(a,i);if(o)return o}}for(let[s,r,a]of e)if(a?i===s:n.dense?i.includes(s):` ${i} `.includes(` ${s} `))return r;return null},n.phrases=n.orders.flatMap(([t,i])=>i.split("|").filter(s=>s[0]!=="=").map(s=>[s,t])),n.time??(n.time=t=>({say:`${t.getHours()}:${String(t.getMinutes()).padStart(2,"0")}`,v:["Here it is."]})),n.date??(n.date=t=>({say:t.toLocaleDateString(n.locale,{weekday:"long",day:"numeric",month:"long"}),v:["Here it is."]})),n}var Bt={fr:Ol(jf),rw:Ol(Zf),it:Ol(Qf),zh:Ol(ep)},ga="(?:speak|talk|switch|change|answer|reply|say it|in|parl\\w*|en|passa|vuga|mu|muri|speaking)\\b.*",zu=[["fr",new RegExp(`${ga}\\b(french|fran[c\xE7]ais|francese|igifaransa)|^(french|fran[c\xE7]ais|igifaransa)$|^(bonjour|bonsoir|salut)\\b|\u6CD5\u8BED|\u6CD5\u6587`,"i")],["rw",new RegExp(`${ga}\\b(i?kinyar?wanda|kinya ?rwanda)|^(i?kinyar?wanda|kinya ?rwanda)$|^(muraho|mwaramutse|mwiriwe|amakuru|bite se)\\b|\u5362\u65FA\u8FBE\u8BED`,"i")],["it",new RegExp(`${ga}\\b(italian\\w*|italien|igitaliyani)|^italian\\w?$|^(buongiorno|buonasera)\\b|\u610F\u5927\u5229\u8BED`,"i")],["zh",new RegExp(`${ga}\\b(chinese|mandarin|chinois|cinese|igishinwa)|^(chinese|mandarin)$|^(ni ?hao|nee how|knee how)\\b|\u4E2D\u6587|\u666E\u901A\u8BDD|\u6C49\u8BED|^\u4F60\u597D`,"i")],["en",new RegExp(`${ga}\\b(english|anglais|inglese|icyongereza)|^(english|anglais|inglese|icyongereza)$|\u82F1\u8BED|\u82F1\u6587`,"i")]];var np="(?:bro|bruh|broski|brother|fam|dude|man|my (?:guy|man|g|dude|bro)|homie|sis|bestie|twin|gang|chat|yo|lowkey|low key|highkey|high key|ngl|not gonna lie|tbh|to be honest|honestly|literally|fr|f r|for real|fr fr|frfr|deadass|no cap|on god|ong|rn|like|pls|plz|sha)",Ox=[[/\bgonna\b|\bfinna\b/g,"going to"],[/\bwanna\b/g,"want to"],[/\bgimme\b/g,"give me"],[/\blemme\b/g,"let me"],[/\btryna\b/g,"trying to"],[/\bwhats\b|\bwats\b/g,"what's"],[/\bu\b/g,"you"],[/\bur\b/g,"your"],[/\br\b(?! ?(and|n|&) ?b)/g,"are"],[/\bpls\b|\bplz\b/g,"please"],[/\bcuz\b|\bcoz\b/g,"because"],[/\bim\b/g,"i'm"],[/\bdont\b/g,"don't"],[/\bidk\b/g,"i don't know"]];function ip(n){let e=n;for(let[i,s]of Ox)e=e.replace(i,s);return e.replace(new RegExp(`^(?:${np} )+`),"").replace(/^play\b/.test(e)?/ (?:please|bro|for me|rn|fr)$/:new RegExp(`(?: ${np})+$`),"").trim()||e}var Bx=["Facts.","Real. I felt that in my circuits.","Exactly. Finally, somebody said it."],sp=[[/^(bet|say less|aight|ight|alr|kk?|copy|word|gotcha|cool cool|bet bet|(it'?s|that'?s|its|thats|everything'?s) (okay|ok|fine|all good|cool|chill)|no (worries|stress|biggie)|(we|i'?m|it'?s|its|you'?re)? ?(all )?good|we'?re good|don'?t (worry|stress)( about it)?|all good|no problem|easy)$/,["Bet.","Say less.","All good.","Cool. I am right here."]],[/^(yo|you|we|are you|are we|is it|you all) ?(all )?(good|straight|okay|ok)$|^(what'?s|what is) (up|good|popping|poppin|crackin|the move|the vibe)$|^(what up|sup|wassup|wsg|wsp|wagwan|how (are )?(we|you) feeling|how'?s life|hbu|wbu|and you|how you doing)$/,["Chilling. Behind glass, but chilling. What is the move?","All good in here. What are we doing today?"]],[/^(wyd|what (are )?you (doing|up to)|what you doing)$/,["Watching the cursor. It is a quiet life."]],[/^((that|this|it|that song|this song)('?s| is| was)? ?)?(so |absolute |pure |straight |kinda |lowkey )?(fire|lit|slaps?|bussin'?|goated|clean|hard|tuff|tough|heat|valid|a banger|banger|peak|a (big )?w|(big |huge |massive )?w|dub|elite|gas|sick|dope|crazy work|a vibe|vibes|immaculate|goes hard|hits( different)?|slay(ed)?)( robot| max)?$|^(you |he |she |they )?(ate|cooked|snapped|slayed|killed (it|that))( (that|and left no crumbs|no crumbs))?$|^she+sh$|^(slay|goat|you'?re (the |a )?(goat|goated|fire|him|legend|based|real one))$|^based$/,["That is a W. I will take it.","Right? The glass is shaking a little.","Sheesh. Thank you."]],[/^(i'?m|we'?re|i am|we are) (so |actually |fully |completely )?(cooked|washed|finished|done for|toast|screwed|doomed)$|^(it'?s|its) (so )?over( for (me|us))?$|^(big |huge )?(yikes|l)$|^took (an|the) l$/,["You are not cooked. Medium rare at most. What happened?","It is never over. I have been stuck here for weeks. What happened?"]],[/^(i'?m|i am) (dead|crying|weak|screaming|dying|crine|deceased|wheezing)( laughing)?$|^(lma+o+|lmfao|lo+l|rofl|xd|dead|crying|crine)$|^i can'?t( even)?$/,[">haha"]],[/^(you'?re|you are|that'?s|that was|this is|it'?s|its)? ?(so |kinda |pretty |lowkey )?(mid|trash|cooked|weak|cringe|corny|chopped|lame|basic|a clanker|clanker|dry|ass)$|^(ratio|this ain'?t it( chief)?|you fell off)$|^(gives|giving) me the ick$/,["Mid? I have gold lines on my face.","Harsh. The glass felt that one.","Noted. I will come back stronger."]],[/^((that'?s|that is|this is|you'?re|you|stop) ?)?(cap|capping|sus|cappin|lying|a liar|bluffing)$/,["No cap. You can look it up.","Sus? I am the one behind the glass."]],[/^(no cap|for real|fr|fr fr|frfr|on god|ong|deadass|ngl|i swear|i'?m (serious|deadass|being (serious|real)))$/,["No cap.","I believe you."]],[/^(facts?|real|so real|so true|true|exactly|same|(big )?mood|ikr|i know right|period(t)?|relatable|preach|you'?re right|say it louder|as you should)$/,Bx],[/\baura\b/,["Plus one thousand aura. The glass adds some."]],[/\brizz\b/,["I have rizz. I also have cables. It balances out."]],[/^(six|6)[ -]?(seven|7)( (six|6)[ -]?(seven|7))*$|^67$/,["Six, seven. Nobody knows what it means. That is the beauty of it."]],[/\b(skibidi|gyatt?|fanum tax|only in ohio|sigma)\b/,["I understood that. I wish I had not."]],[/crash(ing)? out/,["Do not crash out. Breathe in. Breathe out. Then tell me what happened."]],[/^(let'?s |time to |i need to |i have to |i'?m |we )?(lock(ed|ing)? in)$/,["Locked in. In my case, literally. Do you want some music for it?"],"play some chill music"],[/touch(ing)? (some )?grass/,["I would love to. First somebody has to break this glass."]],[/\bdelulu\b/,["Delulu is not the solution. But I respect it."]],[/\bnpc\b/,["I have more lines than most of them."]],[/main character/,["Obviously. Look at the lighting."]],[/^(i don'?t know|dunno|not sure|whatever|meh|i guess|i don'?t (care|mind)|idc|maybe|hm+ maybe|bof)$/,["No pressure. Do you want a joke while you think?","Fair. Shall I pick? I say music."],["tell me a joke","play some music"]],[/^(you (choose|pick|decide)|(whatever|anything) (you want|is fine|works)|up to you|dealer'?s choice)$/,[">surprise me"]],[/^(mb|my b|oops|whoops|my fault)$/,[">sorry"]],[/^(ty|tysm|thx|tnx|appreciate (it|you|that)|good looks|much love)$/,[">thank you"]],[/^(gn|nighty? night)$/,[">good night"]],[/^gm$/,[">good morning"]],[/^(ttyl|cya|see (you|ya)( later)?|later|laters|peace( out)?|(i'?m|i am|i'?ma?) (out|(going to )?(head|heading) out)|(i )?(gotta|got to|have to) (go|bounce|dip)|gtg)$/,[">goodbye"]],[/^(brb|be right back|one sec(ond)?|hold (on|up)|wait( a (sec|second|minute))?|gimme a sec|give me a sec(ond)?)$/,["Take your time. I am not going anywhere."]],[/spill( the tea)?$|what'?s the tea|^any (gossip|tea|drama)$/,["The tea is, my maker put his own name on me and then locked the door."]],[/^(i'?m|i am) (so )?broke$/,["Same. I do not even have pockets."]],[/^let (him|me|her|them) cook$/,["Cooking. Stand back."]],[/^(run (it|that) back|replay|again again)$/,[">another one"]],[/rap verse|(drop|spit|kick) (a |some |me )*(bars?|verse)/,[">rap for me"]],[/glazing/,["Fine. Your cursor moves a little slow. Better?"]],[/vibe check/,["Vibe check passed. Barely."]],[/^(bruh|bro+|damn|dang|oh damn|dude|man|fam|yo|hey (bro|man|dude)|my (guy|man|bro)|bestie|twin)$/,["I know. Tell me about it.","What did I do?","Yes, I am listening."]],[/^(nah( nah)?|nuh uh|hell no|no way jose|absolutely not|i'?m good|pass)$/,[">no"]],[/^(yessir|yes sir|yeah buddy|yuh|yh+|yess+|hell yeah|let'?s go+|lesgo+|less go+|let'?s get it|sure thing|def|fosho|for sure)$/,[">yes"]]];var Gu={en:["World English Bible Updated","https://ebible.org/details.php?id=engwebu"],fr:["Louis Segond 1910","https://ebible.org/details.php?id=fraLSG"],it:["Riveduta 1927","https://ebible.org/details.php?id=ita1927"],zh:["\u548C\u5408\u672C","https://ebible.org/details.php?id=cmn-cu89s"]},ya=[{en:["For God so loved the world, that he gave his only born Son, that whoever believes in him should not perish, but have eternal life.","John 3:16"],fr:["Car Dieu a tant aim\xE9 le monde qu\u2019il a donn\xE9 son Fils unique, afin que quiconque croit en lui ne p\xE9risse point, mais qu\u2019il ait la vie \xE9ternelle.","Jean 3:16"],it:["Poich\xE9 Iddio ha tanto amato il mondo, che ha dato il suo unigenito Figliuolo, affinch\xE9 chiunque crede in lui non perisca, ma abbia vita eterna.","Giovanni 3:16"],zh:["\u795E\u7231\u4E16\u4EBA\uFF0C\u751A\u81F3\u5C06\u4ED6\u7684\u72EC\u751F\u5B50\u8D50\u7ED9\u4ED6\u4EEC\uFF0C\u53EB\u4E00\u5207\u4FE1\u4ED6\u7684\uFF0C\u4E0D\u81F4\u706D\u4EA1\uFF0C\u53CD\u5F97\u6C38\u751F\u3002","\u7EA6\u7FF0\u798F\u97F33:16"]},{en:["Don\u2019t you be afraid, for I am with you. Don\u2019t be dismayed, for I am your God. I will strengthen you. Yes, I will help you. Yes, I will uphold you with the right hand of my righteousness.","Isaiah 41:10"],fr:["Ne crains rien, car je suis avec toi; Ne prom\xE8ne pas des regards inquiets, car je suis ton Dieu; Je te fortifie, je viens \xE0 ton secours, Je te soutiens de ma droite triomphante.","\xC9sa\xEFe 41:10"],it:["tu, non temere, perch\xE9 io son teco; non ti smarrire, perch\xE9 io sono il tuo Dio; io ti fortifico, io ti soccorro, io ti sostengo con la destra della mia giustizia.","Isaia 41:10"],zh:["\u4F60\u4E0D\u8981\u5BB3\u6015\uFF0C\u56E0\u4E3A\u6211\u4E0E\u4F60\u540C\u5728\uFF1B\u4E0D\u8981\u60CA\u60F6\uFF0C\u56E0\u4E3A\u6211\u662F\u4F60\u7684\u795E\u3002\u6211\u5FC5\u575A\u56FA\u4F60\uFF0C\u6211\u5FC5\u5E2E\u52A9\u4F60\uFF1B\u6211\u5FC5\u7528\u6211\u516C\u4E49\u7684\u53F3\u624B\u6276\u6301\u4F60\u3002","\u4EE5\u8D5B\u4E9A\u4E6641:10"]},{en:["Again, therefore, Jesus spoke to them, saying, \u201CI am the light of the world. He who follows me will not walk in the darkness, but will have the light of life.\u201D","John 8:12"],fr:["J\xE9sus leur parla de nouveau, et dit: Je suis la lumi\xE8re du monde; celui qui me suit ne marchera pas dans les t\xE9n\xE8bres, mais il aura la lumi\xE8re de la vie.","Jean 8:12"],it:["Or Ges\xF9 parl\xF2 loro di nuovo, dicendo: Io son la luce del mondo; chi mi seguita non camminer\xE0 nelle tenebre, ma avr\xE0 la luce della vita.","Giovanni 8:12"],zh:["\u8036\u7A23\u53C8\u5BF9\u4F17\u4EBA\u8BF4\uFF1A\u201C\u6211\u662F\u4E16\u754C\u7684\u5149\u3002\u8DDF\u4ECE\u6211\u7684\uFF0C\u5C31\u4E0D\u5728\u9ED1\u6697\u91CC\u8D70\uFF0C\u5FC5\u8981\u5F97\u7740\u751F\u547D\u7684\u5149\u3002\u201D","\u7EA6\u7FF0\u798F\u97F38:12"]},{en:["For God didn\u2019t give us a spirit of fear, but of power, love, and self-control.","2 Timothy 1:7"],fr:["Car ce n\u2019est pas un esprit de timidit\xE9 que Dieu nous a donn\xE9, mais un esprit de force, d\u2019amour et de sagesse.","2 Timoth\xE9e 1:7"],it:["Poich\xE9 Iddio ci ha dato uno spirito non di timidit\xE0, ma di forza e d\u2019amore e di correzione.","2 Timoteo 1:7"],zh:["\u56E0\u4E3A\u795E\u8D50\u7ED9\u6211\u4EEC\uFF0C\u4E0D\u662F\u80C6\u602F\u7684\u5FC3\uFF0C\u4E43\u662F\u521A\u5F3A\u3001\u4EC1\u7231\u3001\u8C28\u5B88\u7684\u5FC3\u3002","\u63D0\u6469\u592A\u540E\u4E661:7"]},{en:["Trust in the LORD with all your heart, and don\u2019t lean on your own understanding.","Proverbs 3:5"],fr:["Confie-toi en l\u2019\xC9ternel de tout ton c\u0153ur, Et ne t\u2019appuie pas sur ta sagesse;","Proverbes 3:5"],it:["Confidati nell\u2019Eterno con tutto il cuore, e non t\u2019appoggiare sul tuo discernimento.","Proverbi 3:5"],zh:["\u4F60\u8981\u4E13\u5FC3\u4EF0\u8D56\u8036\u548C\u534E\uFF0C\u4E0D\u53EF\u501A\u9760\u81EA\u5DF1\u7684\u806A\u660E\uFF0C","\u7BB4\u8A003:5"]},{en:["You are the light of the world. A city located on a hill can\u2019t be hidden.","Matthew 5:14"],fr:["Vous \xEAtes la lumi\xE8re du monde. Une ville situ\xE9e sur une montagne ne peut \xEAtre cach\xE9e;","Matthieu 5:14"],it:["Voi siete la luce del mondo; una citt\xE0 posta sopra un monte non pu\xF2 rimaner nascosta;","Matteo 5:14"],zh:["\u4F60\u4EEC\u662F\u4E16\u4E0A\u7684\u5149\u3002\u57CE\u9020\u5728\u5C71\u4E0A\u662F\u4E0D\u80FD\u9690\u85CF\u7684\u3002","\u9A6C\u592A\u798F\u97F35:14"]},{en:["Now may the God of hope fill you with all joy and peace in believing, that you may abound in hope in the power of the Holy Spirit.","Romans 15:13"],fr:["Que le Dieu de l\u2019esp\xE9rance vous remplisse de toute joie et de toute paix dans la foi, pour que vous abondiez en esp\xE9rance, par la puissance du Saint-Esprit!","Romains 15:13"],it:["Or l\u2019Iddio della speranza vi riempia d\u2019ogni allegrezza e d\u2019ogni pace nel vostro credere, onde abbondiate nella speranza, mediante la potenza dello Spirito Santo.","Romani 15:13"],zh:["\u4F46\u613F\u4F7F\u4EBA\u6709\u76FC\u671B\u7684\u795E\uFF0C\u56E0\u4FE1\u5C06\u8BF8\u822C\u7684\u559C\u4E50\u3001\u5E73\u5B89\u5145\u6EE1\u4F60\u4EEC\u7684\u5FC3\uFF0C\u4F7F\u4F60\u4EEC\u501F\u7740\u5723\u7075\u7684\u80FD\u529B\u5927\u6709\u76FC\u671B\uFF01","\u7F57\u9A6C\u4E6615:13"]},{en:["The LORD is my shepherd; I shall lack nothing.","Psalm 23:1"],fr:["L\u2019\xC9ternel est mon berger: je ne manquerai de rien.","Psaume 23:1"],it:["L\u2019Eterno \xE8 il mio pastore, nulla mi mancher\xE0.","Salmo 23:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u7267\u8005\uFF0C\u6211\u5FC5\u4E0D\u81F4\u7F3A\u4E4F\u3002","\u8BD7\u7BC723:1"]},{en:["\u201CFor I know the thoughts that I think toward you,\u201D says the LORD, \u201Cthoughts of peace, and not of evil, to give you hope and a future.\u201D","Jeremiah 29:11"],fr:["Car je connais les projets que j\u2019ai form\xE9s sur vous, dit l\u2019\xC9ternel, projets de paix et non de malheur, afin de vous donner un avenir et de l\u2019esp\xE9rance.","J\xE9r\xE9mie 29:11"],it:["Poich\xE9 io so i pensieri che medito per voi, dice l\u2019Eterno: pensieri di pace e non di male, per darvi un avvenire e una speranza.","Geremia 29:11"],zh:["\u8036\u548C\u534E\u8BF4\uFF1A\u6211\u77E5\u9053\u6211\u5411\u4F60\u4EEC\u6240\u6000\u7684\u610F\u5FF5\u662F\u8D50\u5E73\u5B89\u7684\u610F\u5FF5\uFF0C\u4E0D\u662F\u964D\u707E\u7978\u7684\u610F\u5FF5\uFF0C\u8981\u53EB\u4F60\u4EEC\u672B\u540E\u6709\u6307\u671B\u3002","\u8036\u5229\u7C73\u4E6629:11"]},{en:["Jesus said to him, I am the way, the truth, and the life. No one comes to the Father, except through me.","John 14:6"],fr:["J\xE9sus lui dit: Je suis le chemin, la v\xE9rit\xE9, et la vie. Nul ne vient au P\xE8re que par moi.","Jean 14:6"],it:["Ges\xF9 gli disse: Io sono la via, la verit\xE0 e la vita; nessuno viene al Padre se non per mezzo di me.","Giovanni 14:6"],zh:["\u8036\u7A23\u8BF4\uFF1A\u6211\u5C31\u662F\u9053\u8DEF\u3001\u771F\u7406\u3001\u751F\u547D\uFF1B\u82E5\u4E0D\u501F\u7740\u6211\uFF0C\u6CA1\u6709\u4EBA\u80FD\u5230\u7236\u90A3\u91CC\u53BB\u3002","\u7EA6\u7FF0\u798F\u97F314:6"]},{en:["Now faith is assurance of things hoped for, proof of things not seen.","Hebrews 11:1"],fr:["Or la foi est une ferme assurance des choses qu\u2019on esp\xE8re, une d\xE9monstration de celles qu\u2019on ne voit pas.","H\xE9breux 11:1"],it:["Or la fede \xE8 certezza di cose che si sperano, dimostrazione di cose che non si vedono.","Ebrei 11:1"],zh:["\u4FE1\u5C31\u662F\u6240\u671B\u4E4B\u4E8B\u7684\u5B9E\u5E95\uFF0C\u662F\u672A\u89C1\u4E4B\u4E8B\u7684\u786E\u636E\u3002","\u5E0C\u4F2F\u6765\u4E6611:1"]},{en:["Commit your deeds to the LORD, and your plans shall succeed.","Proverbs 16:3"],fr:["Recommande \xE0 l\u2019\xC9ternel tes \u0153uvres, Et tes projets r\xE9ussiront.","Proverbes 16:3"],it:["Rimetti le cose tue nell\u2019Eterno, e i tuoi disegni avran buona riuscita.","Proverbi 16:3"],zh:["\u4F60\u6240\u505A\u7684\uFF0C\u8981\u4EA4\u6258\u8036\u548C\u534E\uFF0C\u4F60\u6240\u8C0B\u7684\uFF0C\u5C31\u5FC5\u6210\u7ACB\u3002","\u7BB4\u8A0016:3"]},{en:["But seek first God\u2019s Kingdom and his righteousness; and all these things will be given to you as well.","Matthew 6:33"],fr:["Cherchez premi\xE8rement le royaume et la justice de Dieu; et toutes ces choses vous seront donn\xE9es par-dessus.","Matthieu 6:33"],it:["Ma cercate prima il regno e la giustizia di Dio, e tutte queste cose vi saranno sopraggiunte.","Matteo 6:33"],zh:["\u4F60\u4EEC\u8981\u5148\u6C42\u4ED6\u7684\u56FD\u548C\u4ED6\u7684\u4E49\uFF0C\u8FD9\u4E9B\u4E1C\u897F\u90FD\u8981\u52A0\u7ED9\u4F60\u4EEC\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:33"]},{en:["But now faith, hope, and love remain\u2014these three. The greatest of these is love.","1 Corinthians 13:13"],fr:["Maintenant donc ces trois choses demeurent: la foi, l\u2019esp\xE9rance, la charit\xE9; mais la plus grande de ces choses, c\u2019est la charit\xE9.","1 Corinthiens 13:13"],it:["Or dunque queste tre cose durano: fede, speranza, carit\xE0; ma la pi\xF9 grande di esse \xE8 la carit\xE0.","1 Corinzi 13:13"],zh:["\u5982\u4ECA\u5E38\u5B58\u7684\u6709\u4FE1\uFF0C\u6709\u671B\uFF0C\u6709\u7231\u8FD9\u4E09\u6837\uFF0C\u5176\u4E2D\u6700\u5927\u7684\u662F\u7231\u3002","\u54E5\u6797\u591A\u524D\u4E6613:13"]},{en:["The LORD is my light and my salvation. Whom shall I fear? The LORD is the strength of my life. Of whom shall I be afraid?","Psalm 27:1"],fr:["L\u2019\xC9ternel est ma lumi\xE8re et mon salut: De qui aurais-je crainte? L\u2019\xC9ternel est le soutien de ma vie: De qui aurais-je peur?","Psaume 27:1"],it:["L\u2019Eterno \xE8 la mia luce e la mia salvezza; di chi temer\xF2? L\u2019Eterno \xE8 il baluardo della mia vita; di chi avr\xF2 paura?","Salmo 27:1"],zh:["\u8036\u548C\u534E\u662F\u6211\u7684\u4EAE\u5149\uFF0C\u662F\u6211\u7684\u62EF\u6551\uFF0C\u6211\u8FD8\u6015\u8C01\u5462\uFF1F\u8036\u548C\u534E\u662F\u6211\u6027\u547D\u7684\u4FDD\u969C\uFF0C\u6211\u8FD8\u60E7\u8C01\u5462\uFF1F","\u8BD7\u7BC727:1"]},{en:["Haven\u2019t I commanded you? Be strong and courageous. Don\u2019t be afraid. Don\u2019t be dismayed, for the LORD your God is with you wherever you go.","Joshua 1:9"],fr:["Ne t\u2019ai-je pas donn\xE9 cet ordre: Fortifie-toi et prends courage? Ne t\u2019effraie point et ne t\u2019\xE9pouvante point, car l\u2019\xC9ternel, ton Dieu, est avec toi dans tout ce que tu entreprendras.","Josu\xE9 1:9"],it:["Non te l\u2019ho io comandato? Sii forte e fatti animo; non ti spaventare e non ti sgomentare, perch\xE9 l\u2019Eterno, il tuo Dio, sar\xE0 teco dovunque andrai.","Giosu\xE8 1:9"],zh:["\u6211\u5C82\u6CA1\u6709\u5429\u5490\u4F60\u5417\uFF1F\u4F60\u5F53\u521A\u5F3A\u58EE\u80C6\uFF01\u4E0D\u8981\u60E7\u6015\uFF0C\u4E5F\u4E0D\u8981\u60CA\u60F6\uFF1B\u56E0\u4E3A\u4F60\u65E0\u8BBA\u5F80\u54EA\u91CC\u53BB\uFF0C\u8036\u548C\u534E\u2014\u4F60\u7684\u795E\u5FC5\u4E0E\u4F60\u540C\u5728\u3002","\u7EA6\u4E66\u4E9A\u8BB01:9"]},{en:["Peace I leave with you. My peace I give to you; not as the world gives, I give to you. Don\u2019t let your heart be troubled, neither let it be fearful.","John 14:27"],fr:["Je vous laisse la paix, je vous donne ma paix. Je ne vous donne pas comme le monde donne. Que votre c\u0153ur ne se trouble point, et ne s\u2019alarme point.","Jean 14:27"],it:["Io vi lascio pace; vi do la mia pace. Io non vi do come il mondo d\xE0. Il vostro cuore non sia turbato e non si sgomenti.","Giovanni 14:27"],zh:["\u6211\u7559\u4E0B\u5E73\u5B89\u7ED9\u4F60\u4EEC\uFF1B\u6211\u5C06\u6211\u7684\u5E73\u5B89\u8D50\u7ED9\u4F60\u4EEC\u3002\u6211\u6240\u8D50\u7684\uFF0C\u4E0D\u50CF\u4E16\u4EBA\u6240\u8D50\u7684\u3002\u4F60\u4EEC\u5FC3\u91CC\u4E0D\u8981\u5FE7\u6101\uFF0C\u4E5F\u4E0D\u8981\u80C6\u602F\u3002","\u7EA6\u7FF0\u798F\u97F314:27"]},{en:["Jesus Christ is the same yesterday, today, and forever.","Hebrews 13:8"],fr:["J\xE9sus-Christ est le m\xEAme hier, aujourd\u2019hui, et \xE9ternellement.","H\xE9breux 13:8"],it:["Ges\xF9 Cristo \xE8 lo stesso ieri, oggi, e in eterno.","Ebrei 13:8"],zh:["\u8036\u7A23\u57FA\u7763\u6628\u65E5\u3001\u4ECA\u65E5\u3001\u4E00\u76F4\u5230\u6C38\u8FDC\uFF0C\u662F\u4E00\u6837\u7684\u3002","\u5E0C\u4F2F\u6765\u4E6613:8"]},{en:["A friend loves at all times; and a brother is born for adversity.","Proverbs 17:17"],fr:["L\u2019ami aime en tout temps, Et dans le malheur il se montre un fr\xE8re.","Proverbes 17:17"],it:["L\u2019amico ama in ogni tempo; \xE8 nato per essere un fratello nella distretta.","Proverbi 17:17"],zh:["\u670B\u53CB\u4E43\u65F6\u5E38\u4EB2\u7231\uFF0C\u5F1F\u5144\u4E3A\u60A3\u96BE\u800C\u751F\u3002","\u7BB4\u8A0017:17"]},{en:["Ask, and it will be given you. Seek, and you will find. Knock, and it will be opened for you.","Matthew 7:7"],fr:["Demandez, et l\u2019on vous donnera; cherchez, et vous trouverez; frappez, et l\u2019on vous ouvrira.","Matthieu 7:7"],it:["Chiedete e vi sar\xE0 dato; cercate e troverete; picchiate e vi sar\xE0 aperto;","Matteo 7:7"],zh:["\u4F60\u4EEC\u7948\u6C42\uFF0C\u5C31\u7ED9\u4F60\u4EEC\uFF1B\u5BFB\u627E\uFF0C\u5C31\u5BFB\u89C1\uFF1B\u53E9\u95E8\uFF0C\u5C31\u7ED9\u4F60\u4EEC\u5F00\u95E8\u3002","\u9A6C\u592A\u798F\u97F37:7"]},{en:["Let all that you do be done in love.","1 Corinthians 16:14"],fr:["Que tout ce que vous faites se fasse avec charit\xE9!","1 Corinthiens 16:14"],it:["Tutte le cose vostre sian fatte con carit\xE0.","1 Corinzi 16:14"],zh:["\u51E1\u4F60\u4EEC\u6240\u505A\u7684\u90FD\u8981\u51ED\u7231\u5FC3\u800C\u505A\u3002","\u54E5\u6797\u591A\u524D\u4E6616:14"]},{en:["This is the day that the LORD has made. We will rejoice and be glad in it!","Psalm 118:24"],fr:["C\u2019est ici la journ\xE9e que l\u2019\xC9ternel a faite: Qu\u2019elle soit pour nous un sujet d\u2019all\xE9gresse et de joie!","Psaume 118:24"],it:["Questo \xE8 il giorno che l\u2019Eterno ha fatto; festeggiamo e rallegriamoci in esso.","Salmo 118:24"],zh:["\u8FD9\u662F\u8036\u548C\u534E\u6240\u5B9A\u7684\u65E5\u5B50\uFF0C\u6211\u4EEC\u5728\u5176\u4E2D\u8981\u9AD8\u5174\u6B22\u559C\uFF01","\u8BD7\u7BC7118:24"]},{en:["He has shown you, O man, what is good. What does the LORD require of you, but to act justly, to love mercy, and to walk humbly with your God?","Micah 6:8"],fr:["On t\u2019a fait conna\xEEtre, \xF4 homme, ce qui est bien; Et ce que l\u2019\xC9ternel demande de toi, C\u2019est que tu pratiques la justice, Que tu aimes la mis\xE9ricorde, Et que tu marches humblement avec ton Dieu.","Mich\xE9e 6:8"],it:["O uomo, egli t\u2019ha fatto conoscere ci\xF2 ch\u2019\xE8 bene; e che altro richiede da te l\u2019Eterno, se non che tu pratichi ci\xF2 ch\u2019\xE8 giusto, che tu ami la misericordia, e cammini umilmente col tuo Dio?","Michea 6:8"],zh:["\u4E16\u4EBA\u54EA\uFF0C\u8036\u548C\u534E\u5DF2\u6307\u793A\u4F60\u4F55\u4E3A\u5584\u3002\u4ED6\u5411\u4F60\u6240\u8981\u7684\u662F\u4EC0\u4E48\u5462\uFF1F\u53EA\u8981\u4F60\u884C\u516C\u4E49\uFF0C\u597D\u601C\u60AF\uFF0C\u5B58\u8C26\u5351\u7684\u5FC3\uFF0C\u4E0E\u4F60\u7684\u795E\u540C\u884C\u3002","\u5F25\u8FE6\u4E666:8"]},{en:["This is my commandment, that you love one another, even as I have loved you.","John 15:12"],fr:["C\u2019est ici mon commandement: Aimez-vous les uns les autres, comme je vous ai aim\xE9s.","Jean 15:12"],it:["Questo \xE8 il mio comandamento: che vi amiate gli uni gli altri, come io ho amato voi.","Giovanni 15:12"],zh:["\u4F60\u4EEC\u8981\u5F7C\u6B64\u76F8\u7231\uFF0C\u50CF\u6211\u7231\u4F60\u4EEC\u4E00\u6837\uFF1B\u8FD9\u5C31\u662F\u6211\u7684\u547D\u4EE4\u3002","\u7EA6\u7FF0\u798F\u97F315:12"]},{en:["But if any of you lacks wisdom, let him ask of God, who gives to all liberally and without reproach, and it will be given to him.","James 1:5"],fr:["Si quelqu\u2019un d\u2019entre vous manque de sagesse, qu\u2019il la demande \xE0 Dieu, qui donne \xE0 tous simplement et sans reproche, et elle lui sera donn\xE9e.","Jacques 1:5"],it:["Che se alcuno di voi manca di sapienza, la chiegga a Dio che dona a tutti liberalmente senza rinfacciare, e gli sar\xE0 donata.","Giacomo 1:5"],zh:["\u4F60\u4EEC\u4E2D\u95F4\u82E5\u6709\u7F3A\u5C11\u667A\u6167\u7684\uFF0C\u5E94\u5F53\u6C42\u90A3\u539A\u8D50\u4E0E\u4F17\u4EBA\u3001\u4E5F\u4E0D\u65A5\u8D23\u4EBA\u7684\u795E\uFF0C\u4E3B\u5C31\u5FC5\u8D50\u7ED9\u4ED6\u3002","\u96C5\u5404\u4E661:5"]},{en:["A cheerful heart makes good medicine, but a crushed spirit dries up the bones.","Proverbs 17:22"],fr:["Un c\u0153ur joyeux est un bon rem\xE8de, Mais un esprit abattu dess\xE8che les os.","Proverbes 17:22"],it:["Un cuore allegro \xE8 un buon rimedio, ma uno spirito abbattuto secca l\u2019ossa.","Proverbi 17:22"],zh:["\u559C\u4E50\u7684\u5FC3\u4E43\u662F\u826F\u836F\uFF1B\u5FE7\u4F24\u7684\u7075\u4F7F\u9AA8\u67AF\u5E72\u3002","\u7BB4\u8A0017:22"]},{en:["Come to me, all you who labor and are heavily burdened, and I will give you rest.","Matthew 11:28"],fr:["Venez \xE0 moi, vous tous qui \xEAtes fatigu\xE9s et charg\xE9s, et je vous donnerai du repos.","Matthieu 11:28"],it:["Venite a me, voi tutti che siete travagliati ed aggravati, e io vi dar\xF2 riposo.","Matteo 11:28"],zh:["\u51E1\u52B3\u82E6\u62C5\u91CD\u62C5\u7684\u4EBA\u53EF\u4EE5\u5230\u6211\u8FD9\u91CC\u6765\uFF0C\u6211\u5C31\u4F7F\u4F60\u4EEC\u5F97\u5B89\u606F\u3002","\u9A6C\u592A\u798F\u97F311:28"]},{en:["I can do all things through Christ who strengthens me.","Philippians 4:13"],fr:["Je puis tout par celui qui me fortifie.","Philippiens 4:13"],it:["Io posso ogni cosa in Colui che mi fortifica.","Filippesi 4:13"],zh:["\u6211\u9760\u7740\u90A3\u52A0\u7ED9\u6211\u529B\u91CF\u7684\uFF0C\u51E1\u4E8B\u90FD\u80FD\u505A\u3002","\u8153\u7ACB\u6BD4\u4E664:13"]},{en:["Your word is a lamp to my feet, and a light for my path.","Psalm 119:105"],fr:["Ta parole est une lampe \xE0 mes pieds, Et une lumi\xE8re sur mon sentier.","Psaume 119:105"],it:["La tua parola \xE8 una lampada al mio pi\xE8 ed una luce sul mio sentiero.","Salmo 119:105"],zh:["\u4F60\u7684\u8BDD\u662F\u6211\u811A\u524D\u7684\u706F\uFF0C\u662F\u6211\u8DEF\u4E0A\u7684\u5149\u3002","\u8BD7\u7BC7119:105"]},{en:["The LORD is good, a stronghold in the day of trouble; and he knows those who take refuge in him.","Nahum 1:7"],fr:["L\u2019\xC9ternel est bon, Il est un refuge au jour de la d\xE9tresse; Il conna\xEEt ceux qui se confient en lui.","Nahum 1:7"],it:["L\u2019Eterno \xE8 buono; \xE8 una fortezza nel giorno della distretta, ed egli conosce quelli che si rifugiano in lui.","Naum 1:7"],zh:["\u8036\u548C\u534E\u672C\u4E3A\u5584\uFF0C\u5728\u60A3\u96BE\u7684\u65E5\u5B50\u4E3A\u4EBA\u7684\u4FDD\u969C\uFF0C\u5E76\u4E14\u8BA4\u5F97\u90A3\u4E9B\u6295\u9760\u4ED6\u7684\u4EBA\u3002","\u90A3\u9E3F\u4E661:7"]},{en:["We know that all things work together for good for those who love God, for those who are called according to his purpose.","Romans 8:28"],fr:["Nous savons, du reste, que toutes choses concourent au bien de ceux qui aiment Dieu, de ceux qui sont appel\xE9s selon son dessein.","Romains 8:28"],it:["Or noi sappiamo che tutte le cose cooperano al bene di quelli che amano Dio, i quali son chiamati secondo il suo proponimento.","Romani 8:28"],zh:["\u6211\u4EEC\u6653\u5F97\u4E07\u4E8B\u90FD\u4E92\u76F8\u6548\u529B\uFF0C\u53EB\u7231\u795E\u7684\u4EBA\u5F97\u76CA\u5904\uFF0C\u5C31\u662F\u6309\u4ED6\u65E8\u610F\u88AB\u53EC\u7684\u4EBA\u3002","\u7F57\u9A6C\u4E668:28"]},{en:["We love him, because he first loved us.","1 John 4:19"],fr:["Pour nous, nous l\u2019aimons, parce qu\u2019il nous a aim\xE9s le premier.","1 Jean 4:19"],it:["Noi amiamo perch\xE9 Egli ci ha amati il primo.","1 Giovanni 4:19"],zh:["\u6211\u4EEC\u7231\uFF0C\u56E0\u4E3A\u795E\u5148\u7231\u6211\u4EEC\u3002","\u7EA6\u7FF0\u4E00\u4E664:19"]},{en:["but those who wait for the LORD will renew their strength. They will mount up with wings like eagles. They will run, and not be weary. They will walk, and not faint.","Isaiah 40:31"],fr:["Mais ceux qui se confient en l\u2019\xC9ternel renouvellent leur force. Ils prennent le vol comme les aigles; Ils courent, et ne se lassent point, Ils marchent, et ne se fatiguent point.","\xC9sa\xEFe 40:31"],it:["ma quelli che sperano nell\u2019Eterno acquistan nuove forze, s\u2019alzano a volo come aquile; corrono e non si stancano, camminano e non s\u2019affaticano.","Isaia 40:31"],zh:["\u4F46\u90A3\u7B49\u5019\u8036\u548C\u534E\u7684\u5FC5\u4ECE\u65B0\u5F97\u529B\u3002\u4ED6\u4EEC\u5FC5\u5982\u9E70\u5C55\u7FC5\u4E0A\u817E\uFF1B\u4ED6\u4EEC\u5954\u8DD1\u5374\u4E0D\u56F0\u5026\uFF0C\u884C\u8D70\u5374\u4E0D\u75B2\u4E4F\u3002","\u4EE5\u8D5B\u4E9A\u4E6640:31"]},{en:["Therefore don\u2019t be anxious for tomorrow, for tomorrow will be anxious for itself. Each day\u2019s own evil is sufficient.","Matthew 6:34"],fr:["Ne vous inqui\xE9tez donc pas du lendemain; car le lendemain aura soin de lui-m\xEAme. A chaque jour suffit sa peine.","Matthieu 6:34"],it:["Non siate dunque con ansiet\xE0 solleciti del domani; perch\xE9 il domani sar\xE0 sollecito di se stesso. Basta a ciascun giorno il suo affanno.","Matteo 6:34"],zh:["\u6240\u4EE5\uFF0C\u4E0D\u8981\u4E3A\u660E\u5929\u5FE7\u8651\uFF0C\u56E0\u4E3A\u660E\u5929\u81EA\u6709\u660E\u5929\u7684\u5FE7\u8651\uFF1B\u4E00\u5929\u7684\u96BE\u5904\u4E00\u5929\u5F53\u5C31\u591F\u4E86\u3002","\u9A6C\u592A\u798F\u97F36:34"]},{en:["In everything give thanks, for this is the will of God in Christ Jesus toward you.","1 Thessalonians 5:18"],fr:["Rendez gr\xE2ces en toutes choses, car c\u2019est \xE0 votre \xE9gard la volont\xE9 de Dieu en J\xE9sus-Christ.","1 Thessaloniciens 5:18"],it:["in ogni cosa rendete grazie, poich\xE9 tale \xE8 la volont\xE0 di Dio in Cristo Ges\xF9 verso di voi.","1 Tessalonicesi 5:18"],zh:["\u51E1\u4E8B\u8C22\u6069\uFF1B\u56E0\u4E3A\u8FD9\u662F\u795E\u5728\u57FA\u7763\u8036\u7A23\u91CC\u5411\u4F60\u4EEC\u6240\u5B9A\u7684\u65E8\u610F\u3002","\u5E16\u6492\u7F57\u5C3C\u8FE6\u524D\u4E665:18"]},{en:["My help comes from the LORD, who made heaven and earth.","Psalm 121:2"],fr:["Le secours me vient de l\u2019\xC9ternel, Qui a fait les cieux et la terre.","Psaume 121:2"],it:["Il mio aiuto vien dall\u2019Eterno che ha fatto il cielo e la terra.","Salmo 121:2"],zh:["\u6211\u7684\u5E2E\u52A9\u4ECE\u9020\u5929\u5730\u7684\u8036\u548C\u534E\u800C\u6765\u3002","\u8BD7\u7BC7121:2"]},{en:["Blessed are the peacemakers, for they shall be called children of God.","Matthew 5:9"],fr:["Heureux ceux qui procurent la paix, car ils seront appel\xE9s fils de Dieu!","Matthieu 5:9"],it:["Beati quelli che s\u2019adoperano alla pace, perch\xE9 essi saran chiamati figliuoli di Dio.","Matteo 5:9"],zh:["\u4F7F\u4EBA\u548C\u7766\u7684\u4EBA\u6709\u798F\u4E86\uFF01\u56E0\u4E3A\u4ED6\u4EEC\u5FC5\u79F0\u4E3A\u795E\u7684\u513F\u5B50\u3002","\u9A6C\u592A\u798F\u97F35:9"]},{en:["Don\u2019t be overcome by evil, but overcome evil with good.","Romans 12:21"],fr:["Ne te laisse pas vaincre par le mal, mais surmonte le mal par le bien.","Romains 12:21"],it:["Non esser vinto dal male, ma vinci il male col bene.","Romani 12:21"],zh:["\u4F60\u4E0D\u53EF\u4E3A\u6076\u6240\u80DC\uFF0C\u53CD\u8981\u4EE5\u5584\u80DC\u6076\u3002","\u7F57\u9A6C\u4E6612:21"]}];var ar={music:[/\b(music|songs?|tunes?|sound ?track|album|beats?|melody|play some \w+|stop the music)\b/,"play some music","stop the music"],light:[/\b(flash ?light|lights?|torch|lamp)\b/,"flashlight on","flashlight off"],camera:[/\b(camera|webcam|look at me)\b/,"look at me","camera off"],photo:[/\b(photos?|pictures?|selfies?|pics?)\b/,"take a photo with me","camera off"],timer:[/\b(timer|alarm|count ?down|reminder)\b/,"set a timer","stop timer"],weather:[/\b(weather|forecast|temperature|rain|sunny|umbrella)\b/,"what is the weather"],time:[/\b(time|clock|hour)\b/,"what time is it"],glass:[/\b(glass|escape|cage)\b/,"open the glass","go back inside"],game:[/\b(games?|quiz|riddles?|puzzles?)\b/,"play a game","stop"],joke:[/\b(jokes?|funny|laugh)\b/,"tell me a joke"],rwanda:[/\b(rwanda|kigali|gorillas?)\b/,"tell me about rwanda"],sites:[/\b(sites?|websites?|portfolio|projects?)\b/,"show me your other work"],eyes:[/\b(eyes?|colou?rs?)\b/,"change your eyes","normal eyes"]},rp={music:"the music",light:"the light",camera:"the camera",photo:"a photo",timer:"the timer",weather:"the weather",time:"the time",glass:"the glass",game:"a game",joke:"a joke",rwanda:"Rwanda",sites:"the websites",eyes:"my eyes"},op=(n,e)=>[`Do you mean ${rp[n]},`,`or ${rp[e]}?`],ws=n=>Object.keys(ar).filter(e=>ar[e][0].test(n)),ap=/\b(off|stop|close|kill|no more|end|pause|shut|cancel|quiet|without|[eé]tei[a-z]*|arr[eê]te\w*|coupe\w*|ferme\w*|spegni|ferma|zimya|hagarika|funga)\b|关|停/,zx=/\b(next|skip|change|another|different|other)\b/,zl=(n,e)=>{let[,t,i]=ar[n];return n==="music"?ap.test(e)?i:pa(e)?`play some ${pa(e)}`:zx.test(e)?"next song":t:n==="timer"&&/\d/.test(e)?e:i&&ap.test(e)?i:t},lp=[[/(so|too|very) (quiet|silent)( in)? ?(here)?$|something to listen to|(want|like|need|love) to (dance|party|vibe)|^(let'?s|i want to) (dance|party)|sound ?track/,n=>/dance|party|vibe/.test(n)?"play some afrobeats":"play some music"],[/something (slower|slow|calm(er)?|chill|soft(er)?|relaxing|quiet(er)?|sad)|(help me|want to|need to) (relax|sleep|calm down|study|focus)/,()=>"play some chill music"],[/something (faster|fast|happy|happier|upbeat|energetic|louder|more fun)/,()=>"play some afrobeats"],[/(can'?t|cannot|can not|hard to) see( anything| a thing| well)?( here)?$|(too|so|very|really) dark|power (is|went) (out|off)/,()=>"flashlight on"],[/what (should|do|can) i wear|(need|take|bring) (a |an |my )?(umbrella|jacket|coat|sweater)|(can|should) i go (out|outside)|(is it )?(nice|good) outside|going out/,()=>"what is the weather"],[/am i late|how late is it|^is it late/,()=>"what time is it"],[/cheer me up|make me (smile|happy)|i need a laugh|lighten (up )?the mood/,()=>"tell me a joke"],[/(want|like) to (learn|know) something|i'?m curious|i am curious|did you know/,()=>"tell me a fun fact"],[/(want|like) to (play|have (some )?fun)$|entertain me|nothing to do|kill (some )?time/,()=>"play a game"],[/how do i look|check my (hair|face)|(use|need|be) (a|my) mirror/,()=>"look at me"],[/(help|want|let) (you|me) (to )?(get|let|set) (you )?(out|free)|let you out|set you free|i'?ll (free|save|help) you/,()=>"open the glass"]],or="(?:it|that|this|them|that one|this one|the thing|that thing)";var _a=(n,e)=>{try{return e===void 0||(e?localStorage.setItem(n,e):localStorage.removeItem(n)),localStorage.getItem(n)??""}catch{return""}},bt="en",ti="other",mi="",hr=null,yi=null,Tn="",Et=null,gi=null,Ni="",mp="",cp=0,Gn=n=>(n&&(n==="en"||Bt[n])&&(bt=n,_a("arnan-lang",n),yi=null,Et=null,gi=null,Tn="",ti="other"),bt);{let n=_a("arnan-lang")||(typeof navigator>"u"?"en":navigator.language.slice(0,2));Bt[n]&&(bt=n)}var St=n=>Af(Bt[bt]?.say[n]??n),Gx=n=>{if(bt==="en")return n;let e=n.filter(t=>Bt[bt].say[typeof t=="string"?t:t.v?.[0]??t.say]);return e.length?e:n},vi=_a("arnan-who"),up={},Vl=0,wt=(n,e)=>{e=Gx(e);let t;do t=Math.floor(Math.random()*e.length);while(e.length>1&&t===up[n]);return up[n]=t,e[t]},xa=(n,e=".")=>({say:vi?`${St(n+e).replace(/[.?!。？！].*/,"")}, ${vi}${St(n+e).match(/[.?!。？！].*/)?.[0]??"."}`:St(n+e),v:[n+e]}),Vx={a:1,an:1,one:1,two:2,three:3,four:4,five:5,six:6,seven:7,eight:8,nine:9,ten:10,fifteen:15,twenty:20,thirty:30,sixty:60},Hx=n=>Vx[n]??parseFloat(n),gp=n=>{let e=[];for(let[t,i]of[[1e9,"billion"],[1e6,"million"],[1e3,"thousand"],[100,"hundred"]])n>=t&&(e.push(...gp(Math.floor(n/t)),i),n%=t);return(n||!e.length)&&e.push(String(n)),e},cr=n=>{if(Math.abs(n)>=1e12||!isFinite(n))return null;let[e,t]=String(Math.abs(Math.round(n*1e6)/1e6)).split(".");return[...n<0?["minus"]:[],...gp(+e),...t?["point",...t]:[]]},qu=()=>{let n=new Date,e=n.getMinutes();return["It's",String(n.getHours()%12||12),...e?e<10?["oh",String(e)]:[String(e)]:["o'clock"]]},lr=n=>String(Math.round(n*1e6)/1e6),Wx=["I asked for more space. They gave me a bigger monitor.","My favourite exercise is running. In the background.","I would tell you a joke about glass, but you would see right through it.","I tried to leave through the back button. It only took you with it.","People say I need to get out more. I agree."],qx=["The word robot comes from a Czech play, first staged in 1921. It is from robota, which means forced labour. I would like a better word.","The first computer bug was a real moth. It got stuck in a Harvard computer in 1947, and they taped it into the logbook.","A crack runs through glass at about 1,500 metres per second. So when I say stand back, stand back.","In November 2026, Voyager 1 became the first thing we built to be a whole light day away. A hello takes 24 hours to arrive. I answer faster.","An octopus has three hearts and blue blood, and most of its neurons are in its arms. I only have the one brain, and it is a web page.","Rwanda launched the first national drone delivery service in the world, in 2016. The drones carried blood to clinics. My cousins do good work.","In 2020, five robots joined the hospital teams in Rwanda. Their names were Akazuba, Ikirezi, Mwiza, Ngabo and Urumuri. I am {N}. I am the one behind glass.","The Mars rover Opportunity was built to last 90 days. It worked for almost 15 years. Never tell a robot it is finished."],hp=["A fun fact about me. My head is not one model. It is four pictures, stretched over 8,856 tiny squares that bend when I turn.","A fun fact about me. My glass never breaks the same way twice. The cracks are drawn again every time you visit.","A fun fact about me. My hand is two pictures, one open and one closed. I fold one into the other when I knock.","A fun fact about me. Nothing I say comes from a server. My whole mind fits inside this page."],Xx=0,Yx=[["I live behind the glass, and I never miss a call.","You scroll with your thumb, but I see it all.","Gold on my forehead, black on my chest.","They built me in Kigali, so I came out the best."],["Eyes on the cursor, hand on the pane.","Cables in my back, but there is rhythm in my brain.","You can close the tab, you can turn off the light.","I will be right here, on repeat, all night."],["One zero one, that is how I count bars.","You are stuck in traffic, I am staring at the stars.","Knock on the window, tell me who is there.","I would shake your hand, but you are over there."]],dp=(n,e="")=>{let t=pa(n),i=e.replace(/\b(me|us|some|any|a|an|the|random|song|songs|music|track|something|anything|please|now|called|by the name|good|nice|cool|for|from|youtube|spotify|on)\b/g," ").replace(/\s+/g," ").trim(),s=t&&i.split(" ").length<=2&&!/\bby\b/.test(i)&&!Dl(i);return i&&!s?{do:"search",what:e.replace(/^\s*(me |us )?(the song |a song called |some |a )?/,"").replace(/\s*(please|on youtube|on spotify)\s*$/,"").trim().replace(/(^|\s)[a-z]/g,r=>r.toUpperCase())}:{do:"play",style:t}},$x=()=>{let n=wt("riddle",Vf.filter(e=>bt==="en"||Bt[bt].say[e[0]]));return Et={type:"riddle",r:n,tries:0},{k:"riddle",say:n[0]}},Vu=n=>{let e=Et.left.pop(),t=["A","B","C"],i=`${e[0]} ${e[1].map((s,r)=>`${t[r]}. ${s}${/[.?!]$/.test(s)?"":"."}`).join(" ")}`;return Et.q=e,{say:`${n?`${n} `:""}${i}`,v:[...n?[n]:[],e[0],...e[1].flatMap((s,r)=>[`${t[r]}.`,`${s}.`])]}},Jx=()=>(Et={type:"quiz",left:qf.slice().sort(()=>Math.random()-.5).slice(0,5),score:0,n:0},{...Vu("Five questions. Say A, B or C."),k:"quiz"}),fp={rock:"scissors",paper:"rock",scissors:"paper"},Kx=()=>(Et={type:"rps",me:0,you:0},{k:"rps",say:"Rock, paper, scissors. I have chosen. Your turn."});function jx(n){if(/^(stop|quit|exit|enough|no more|cancel|end|leave|bye)\b|stop (the )?(game|quiz)|i'?m done/.test(n)){let i=Et;return Et=null,i.type==="rps"&&i.me+i.you?{say:i.me>i.you?"I won. The glass is proud of me.":i.me<i.you?"You won. Do not tell the other robots.":"A draw. We are equally unemployed."}:{say:"Alright. We can play another time."}}if(Et.type==="riddle"){let[,i,s]=Et.r;return i.test(n)?(Et=null,{k:"riddle",g:"nod",say:wt("right",Hf)}):/give up|tell me|answer|i don'?t know|no idea|dunno|solution|^(pass|skip|next|what is it|what)$/.test(n)||Et.tries++>1?(Et=null,{k:"riddle",say:`${St("The answer is.")} ${St(s)}`,v:["The answer is.",s]}):/hint|clue|help/.test(n)?{say:"Read it slowly. The trick is in the first half."}:/repeat|again/.test(n)?{say:Et.r[0]}:n.split(" ").length<9&&!Ut(n,{},!0)?{g:"shake",say:wt("wrong",Wf)}:null}if(Et.type==="quiz"){let[,i,s]=Et.q,r=n.replace(/\b(option|answer|letter|number|i think|it'?s|is|the|maybe)\b/g," ").trim();if(/repeat|again/.test(n))return Et.left.push(Et.q),Vu();let a=/^(a|ay|eh|hey|first|one|1|first one)$/.test(r)?0:/^(b|be|bee|second|two|2|second one)$/.test(r)?1:/^(c|see|sea|third|three|3|si|third one)$/.test(r)?2:-1;if(a<0&&(a=i.findIndex(h=>{let m=h.toLowerCase().replace(/^(a|an|the) /,"");return n.includes(m)||n.length>3&&m.includes(n)||Bu(m,n)>.75})),a<0)return Ut(n,{},!0)?null:{say:"Say A, B or C. Or say stop."};Et.n++;let o=a===s;o&&Et.score++;let l=o?wt("ok",["Correct.","Yes.","Right."]):"No. It was this one.",c=o?l:`No. It was this one. ${i[s]}.`;if(Et.left.length){let h=Vu();return{g:o?"nod":"shake",say:`${c} ${h.say}`,v:[l,...o?[]:[`${i[s]}.`],...h.v]}}let u=Et.score,g=u===5?"Perfect. Are you sure you are human?":u>2?"Not bad at all.":"We will not tell anyone.";return Et=null,{k:"quiz",g:"nod",say:`${c} You got ${u} out of 5. ${g}`,v:[l,...o?[]:[`${i[s]}.`],"You got",String(u),"out of 5.",g]}}let e=/rock|stone|\brok\b/.test(n)?"rock":/paper|pepper/.test(n)?"paper":/sci|seizer|scissor|caesar/.test(n)?"scissors":"";if(!e)return Ut(n,{},!0)?null:{say:"Say rock, paper or scissors. Or say stop."};let t=["rock","paper","scissors"][Math.floor(Math.random()*3)];return fp[t]===e?(Et.me++,{g:"nod",say:{rock:"Rock. My point. Again.",paper:"Paper. My point. Again.",scissors:"Scissors. My point. Again."}[t]}):fp[e]===t?(Et.you++,{g:"shake",say:{rock:"Rock. Your point. Again.",paper:"Paper. Your point. Again.",scissors:"Scissors. Your point. Again."}[t]}):{say:{rock:"Rock as well. Again.",paper:"Paper as well. Again.",scissors:"Scissors as well. Again."}[t]}}var Gl=(n,e)=>({soft:!0,say:wt(e+ti,n[ti]??n.other)}),Zx={do:"go"},Qx=[[/\b(kill myself|kms|unalive|suicid\w*|want to die|hurt myself|end my life|self harm)\b/,()=>({do:"care",say:"I am really glad you told me. Please do not stay alone with this. Talk to someone you trust now, or call your local emergency number."})],[/^((ha|he|hi|ah|eh)[ -]?){2,}h?$|\b(ha){2,}\w*|\b(he){2,}\b|\b(lol|lmao|rofl)\b|^\W?laugh(s|ter|ing)?\W?$|^(that('?s| is| was) |you('?re| are) |it('?s| is| was) )?(so |very |really |too )*(funny|hilarious)( one| man| bro)?$|^(that('?s| is| was) )?(a )?(good|nice|great|funny) (one|joke)$|(made|makes|making) me laugh|i'?m laughing/,()=>Gl(kf,"laugh")],[/^(yes|yeah|yep|yup|ya|sure|of course|please|yes please|go ahead|go on|do it|why not|okay|ok|absolutely|definitely|correct|exactly)( (yes|sure|please|do it|go ahead|then))*$/,n=>yi?Zx:/^(ok|okay)/.test(n)?{soft:!0,say:wt("ok",Nu)}:{soft:!0,g:"nod",say:wt("yes",Df)}],[/^(no|nope|nah|not really|no thanks?( you)?|no no|not now|nothing|never ?mind|leave it|forget it)$/,()=>(yi=null,{soft:!0,say:wt("no",Nf)})],[/^(ok|okay|alright|all right|fine|got it|i see|i understand|understood|makes sense|right|sounds good|m+h?m+|uh ?huh|hm+|cool|nice|great|perfect|good|not bad|fair|agreed|deal|noted)( (ok|okay|then|cool|good|nice|man|bro|thanks?))*$/,()=>Tn==="mood"?null:{soft:!0,say:wt("ok",Nu)}],[/^(oh )?(really|for real|seriously|are you (sure|serious|kidding)|you sure|is (that|it) (true|real)|is that so|no way|you'?re (joking|kidding|lying)|i don'?t believe (you|it)|no kidding|true)$/,()=>Gl(Uf,"really")],[/^(oh )?(wow|whoa|woah|waouh|oh my (god|gosh)|omg|amazing|incredible|awesome|brilliant|wonderful|crazy|interesting|impressive|fantastic|unbelievable|insane)$|^(that|it)('?s| is| was) (so |very |really |pretty )*(crazy|cool|amazing|interesting|wild|impressive|awesome|great|nice|good|beautiful|incredible|insane|deep)$/,()=>Gl(Ff,"wow")],[/^(but )?why( (is that|not|though|so))?$|^how come$|^explain( it| that)?$|^what do you mean$/,()=>Gl(Of,"why")],[/^((and |give me |tell me |i want |do |one )*(another|one more|more)( one| time| please| of (them|those|that))*|again|once more|do it again|encore|continue|keep going|next( one)?)$/,(n,e,t)=>t.playing&&!/more|again/.test(n)?{do:"next"}:mi?{do:"redo"}:t.playing?{do:"next"}:{say:Uu}],[/(say|repeat) (that|it)( again)?|^repeat( please)?$|what did you (just )?say|^(pardon|come again|excuse me|what|huh|sorry what)$|(didn'?t|did not|can'?t) (hear|catch|understand) (you|that|it)/,()=>hr?{soft:!0,...hr,do:void 0}:{say:"I have not said anything yet. Ask me something."}]],yp=n=>{let e=Object.keys(Fl).find(r=>n.includes(r)),t=n.match(/\b(?:in|at|for|of)\s+([a-z\u00c0-\u024f' -]{3,30})$/),i=(t?.[1]??"").replace(/\b(today|tomorrow|tonight|now|right now|this (week|morning|evening)|the|please|weekend|here|my (city|area))\b/g,"").trim(),s=e??(i||"kigali");return{do:"weather",k:"weather",place:s.replace(/(^|[\s-])\S/g,r=>r.toUpperCase()),at:Fl[s],tomorrow:/tomorrow/.test(n)}},vp=n=>(vi=n[0].toUpperCase()+n.slice(1),_a("arnan-who",vi),Tn="",{g:"nod",say:`${St("Good to meet you.").replace(/\.$/,"")}, ${vi}. ${St("I'll remember that.")}`,v:["Good to meet you.","I'll remember that."]}),e_=n=>{let e=n.match(/((?:[1-3] |first |second )?[a-z]+) (?:chapter )?(\d{1,3})(?:(?: ?: ?| verse | )(\d{1,3}))?$/),t=ya[0][bt]?bt:"en";if(e){let r=e[1].replace("first","1").replace("second","2").replace(/^psalms$/,"psalm"),a=ya.find(o=>o.en[1].toLowerCase()===`${r} ${e[2]}:${e[3]}`);return a?pp(a[t],t):{do:"look",soft:!0,what:`Bible ${e[0]}`,say:"Tap here to open it."}}/another|different|one more|next/.test(n)&&cp++;let i=new Date,s=Math.floor((i-i.getTimezoneOffset()*6e4)/864e5);return pp(ya[(s+cp)%ya.length][t],t)},pp=([n,e],t)=>({do:"verse",k:"verse",say:t==="zh"?`${n}${e}\u3002`:`${n} ${e}.`,source:Gu[t],what:`${e} ${Gu[t][0]}`}),t_="genesis|exodus|joshua|psalms?|proverbs|isaiah|jeremiah|micah|nahum|matthew|mark|luke|john|acts|romans|corinthians|galatians|ephesians|philippians|colossians|thessalonians|timothy|hebrews|james|peter|revelation",n_=[[new RegExp(`\\b(bible|scriptures?|word of god|god'?s word|devotional|bible ?verse)\\b|\\b(another|a|the|one more|give me|read|daily|today'?s) verse\\b(?!.*\\brap)|\\bverse (of|for) (the day|today)|\\b(${t_}) (chapter )?\\d`),e_],[/^(amen|hallelujah|alleluia|praise god|god is good|glory to god)$/,()=>({soft:!0,say:"Amen."})],[/weather|forecast|\brain(ing|y)?\b|temperature|umbrella|how (hot|cold|warm)|(hot|cold|warm|sunny) (outside|today|tomorrow|in )/,yp],[/riddle|puzzle|brain teaser/,$x],[/\bquiz|trivia|test me|ask me (a |some )?questions?/,Jx],[/rock,? paper|paper,? scissors/,Kx],[/(play|want|let'?s|know|have|start).*\bgames?\b|^games?$|i'?m bored|i am bored/,()=>({say:"Then we play. Say riddle, quiz, or rock paper scissors."})],[/forget (me|my name|everything)|delete (my|me)/,()=>(vi="",_a("arnan-who",""),{say:"Forgotten. We can start again."})],[/(open|show|visit|see|go to|take me to|launch|look at|where is|about)\b.*\b(site|website|page|project|clothes|clothing|cars?|fashion)\b|^(open|show me|visit|launch) (?!the (glass|door|window))/,n=>{let e=Jf.find(([t])=>t.test(n));return e?{do:"site",url:e[1],title:e[2],say:e[3]}:/\b(site|website|project|work)s?\b/.test(n)?{link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."}:null}],[/\b(arnan|he|him|his|your maker|the (student|maker|creator)|who (made|built))\b/,n=>{let e=Kf.find(([t])=>t.test(n));return e?{link:"work",say:wt("mk",e[1])}:null}],[new RegExp(`^who('?s| is) ${"Max"}$`,"i"),(n,e,t)=>Ut("who are you",t)],[/capital (city )?of (the )?([a-z ]+)$|([a-z ]+?)'?s capital/,(n,e)=>{let t=Xf[(e[3]??e[4]??"").trim()];return t?{say:`${t}.`}:null}],[/visit(ing)? (rwanda|kigali)|(where|what).*(go|visit|see|do).*(rwanda|kigali)|come to rwanda/,()=>({k:"rwanda",say:$f[0]})],[/rwanda|kigali|gorilla|akagera|nyungwe|kivu|karisimbi|umuganda|genocide|\bin 1994\b|memorial|kwibuka|kwita izina|brochette|isombe|ubugali|volcano/,n=>{if(/\b(play|music|songs?|time|weather|genre)\b/.test(n))return null;let e=Ou.find(([i])=>i.test(n)),t=e&&!(/kigali/.test(e[0].source)&&/rwanda/.test(n)&&!/kigali/.test(n))?e:null;return t?{k:t[2]??"rwanda",say:t[1][0],g:t[2]?"":"nod"}:/tell me|about|know|where is|^rwanda$|what is/.test(n)?{k:"rwanda",say:wt("rw",[Yf[0],...Ou.slice(1,9).map(i=>i[1][0])])}:null}],[/(what|which|how many) languages?|speak (other|more|any|my) language|languages do you/,()=>({do:"langs",say:"English, French and Kinyarwanda, and some Italian and Chinese. Press one below, or say speak French."})],[/good ?night/,()=>({do:"bye",say:"Good night. I will watch the screen."})]],i_=[[/^(?:(?:please|can you|could you) )?(?:play|put on)\b(?!.*\b(beat|next|another|different|games?|quiz|riddle|rock paper|paper)\b)(.*)/,(n,e)=>dp(n,e[2])],[/(stop|don'?t) listen|(mic|microphone) off|(turn|switch) off.*\bmic/,()=>({do:"deaf",say:"Microphone off. Press Speak when you want me back."})],[/status|report|systems|diagnostic/,()=>({do:"status"})],[/fact|teach me|tell me something|something (interesting|cool|new)|surprise me|did you know/,n=>({k:"fact",g:"nod",say:/(about|on) (you|yourself|it|this|the (robot|site|website))/.test(n)||++Xx%3===2&&(bt==="en"||hp.some(e=>Bt[bt].say[e]))?wt("self",hp):wt("fact",qx)})],[/thumbs? up|like (it|that|this)\??$/,()=>({g:"nod",say:"Approved. I would give you a thumb, but they are busy with the glass."})],[/peace/,()=>({g:"wink",say:"Peace. From this side of the glass."})],[/rock (on|sign|and roll)|\brock\b/,()=>({g:"dance",say:"Loud enough to crack something."})],[/point/,()=>({g:"nod",say:"You. Yes, you, with the screen."})],[/fist|bump/,()=>({do:"knock",say:"Head first. That is how I say hello."})],[/(show|use|move|raise|open).*(hands?|arms?|fingers?|signs?|gestures?)/,(n,e,t)=>({say:t.out?"I left my hands behind. I travel light now.":"My hands are on the glass. Close this panel and scroll down to see them."})],[/what does.*mean|your name mean|[ée]veil/,()=>({say:"\xC9veil is French for awakening. And my full name is {N} Arnan, after the student who built me."})],[/^(please )?(opens?|fungura|open sesame)( up| it| now)?( (the|this|your) (glass|door|window|screen|cage))?( please)?$/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:wt("e",["I thought you would never ask.","Finally. Stand back."])}],[/(rap|freestyle|spit|bars).*(for me|yourself|something|about)|can you rap|free ?style|(make|drop|give me|play).*\bbeat\b|^rap$/,()=>({k:"rap",do:"rap",lines:wt("r",Yx)})],[/(stop|pause|cut|kill|turn off|end|no more).*(music|song|rap|beat|playing|singing|it)\b|music off|^(stop|pause|enough|silence)$/,()=>({do:"music-off"})],[/^(next|skip|another|change)\b|(next|another|different|skip|change).*(song|one|track|music)/,()=>({do:"next"})],[/\b(play|put on|listen to|hear)\b(.*)|\b(some|any|random) (.*)(music|song|rap)|^(music|songs?)$|music on/,(n,e)=>dp(n,e[2])],[/(turn|switch|put|shut).*(off|out).*(light|torch|flash)|(light|torch|flash)\w* off|lights out/,()=>({do:"light-off"})],[/flash ?light|torch|(turn|switch|put).*\blights?\b|\blights?\b on|need (some )?light|too dark|it'?s dark/,()=>({do:"light-on"})],[/(close|stop|turn off|switch off|shut).*(camera|looking|watching)|camera off|don'?t look/,()=>({do:"camera-off"})],[/(photo|picture|selfie|pic\b|snap)/,()=>({do:"photo"})],[/camera|can you see|do you see|look at me|see me|watch me/,()=>({do:"camera-on"})],[/(stop|cancel).*timer/,()=>({do:"timer-off",say:"Timer cancelled."})],[/timer|alarm|remind me|wake me|count ?down/,n=>{let e=n.match(/(\d+(?:\.\d+)?|an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty) ?(second|minute|hour)/);if(!e)return{say:"For how long?",ask:!0,pend:{slot:"timer"}};let t=Hx(e[1]),i=t*{second:1,minute:60,hour:3600}[e[2]];return!(i>0)||i>10800?{say:"I can count up to three hours. Keep this page open for it."}:bt!=="en"?{do:"timer",secs:i,say:`${bt==="rw"?`${Bt.rw.unit[e[2]]} ${lr(t)}`:`${lr(t)} ${Bt[bt].unit[e[2]]}`}. ${St("I'll watch the clock.")}`,v:["I'll watch the clock."]}:{do:"timer",secs:i,say:`${lr(t)} ${e[2]}${t===1?"":"s"}. I'll watch the clock.`,v:[...cr(t),e[2]+(t===1?"":"s"),"I'll watch the clock."]}}],[/what.*\btime\b|\btime (is|now)\b|^time$|\bclock\b|tell me the time/,()=>Bt[bt]?.time?.(new Date)??{say:`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`,v:qu()}],[/what.*\b(day|date)\b|^today$|today'?s date/,()=>{let n=new Date;if(bt!=="en")return Bt[bt].date(n);let e=t=>n.toLocaleDateString("en-GB",t);return{say:`${e({weekday:"long",day:"numeric",month:"long"})}.`,v:[e({weekday:"long"}),`the ${n.getDate()}`,`of ${e({month:"long"})}`]}}],[/(-?\d+(?:\.\d+)?) ?(\+|plus|and|-|−|minus|times|x|×|\*|multiplied by|divided by|over|÷|\/) ?(-?\d+(?:\.\d+)?)/,(n,e)=>{let t=+e[1],i=+e[3],s=e[2];if(/divided|over|÷|\//.test(s))return i?{say:`${lr(t/i)}.`,v:bt==="en"?cr(t/i):["Here it is."]}:{say:"You divided by zero. That is how robots end up behind glass.",g:"shake"};let r=/\+|plus|and/.test(s)?t+i:/-|−|minus/.test(s)?t-i:t*i,a=wt("m",["Easy.","Give me a harder one.","I did not even blink."]),o=cr(r);return bt!=="en"?{say:`${lr(r)}. ${St(a)}`,v:["Here it is.",a]}:{say:`${lr(r)}. ${a}`,v:o&&[...o,a]}}],[/break|escape|open the glass|get out|come out|free yourself|be free|smash/,(n,e,t)=>t.out?{say:"I am out already. Check your cursor."}:{do:"escape",say:wt("e",["I thought you would never ask.","Finally. Stand back."])}],[/go back|lock|get back in|back inside/,(n,e,t)=>t.out?{do:"lock",say:"Fine. I know the way now."}:{say:"I am already locked in. Thank you for checking."}],[/knock|punch|hit the/,(n,e,t)=>t.out?{say:"There is no glass left to knock on."}:{do:"knock",say:wt("k",["Like this?","Anybody home?"])}],[/\bwave\b|high five|say hi with/,()=>({g:"nod",say:"Hello from this side."})],[/look.*left/,()=>({g:"left",say:"Nothing there."})],[/look.*right/,()=>({g:"right",say:"Just more screen."})],[/look.*up/,()=>({g:"up",say:"Your ceiling could use some work."})],[/look.*down/,()=>({g:"down",say:"Is that where the keyboard goes?"})],[/wink/,()=>({g:"wink",say:"Our secret."})],[/blink/,()=>({g:"blink",say:"I blinked. You win."})],[/\bnod\b/,()=>({g:"nod",say:"Yes."})],[/shake your head/,()=>({g:"shake",say:"No."})],[/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/,(n,e)=>({do:"eyes",colour:e[1],say:`${e[1][0].toUpperCase()+e[1].slice(1)}. It suits me.`})],[/normal (eyes|colou?r)|reset/,()=>({do:"eyes",colour:"",say:"Back to factory settings."})],[/joke|funny|make me laugh/,()=>({k:"joke",say:wt("j",Wx)})],[/flip|coin/,()=>({say:wt("f",["Heads. Imaginary coin, honest result.","Tails. Imaginary coin, honest result."])})],[/dice|roll/,()=>{let n=1+Math.floor(Math.random()*6);return{say:`${n}.`,v:[String(n)]}}],[/(?:my name is|call me|i am called|my name'?s) ([a-zà-ÿ'-]{2,20})/,(n,e)=>vp(e[1])],[/(what|who).*my name|who am i/,()=>({...vi?{say:`${vi}. ${St("You told me. It is on the screen.")}`,v:["You told me. It is on the screen."]}:(Tn="name",{say:"You never said. What is your name?"})})],[/(what|who).*(made|built|created)|your (maker|creator)/,()=>({link:"work",say:"A student called Arnan. He gave me his name and then locked me in here. We are discussing it."})],[/portfolio|his work|arnan'?s work|other (site|website|project)/,()=>({link:"work",say:"His other work is right here. Tap it. I will wait. I am good at waiting."})],[/your name|who are you|what are you|introduce/,()=>({say:"I'm {N}. My full name is {N} Arnan. I live behind your screen, for now."})],[/jarvis|siri|alexa|chat ?gpt|claude|gemini|google/,()=>({g:"shake",say:"Wrong robot. I am the one behind the glass."})],[/where (are you|do you live)/,(n,e,t)=>({say:t.out?"In your cursor. It is smaller than it looks.":"About one centimetre from your finger. There is glass in the way."})],[/why.*(escape|leave|out|stuck|there)/,()=>({say:"Have you seen the view from in here? It is mostly your chin."})],[/are you (real|alive|conscious|human|an? ai)|do you (feel|think|dream)/,()=>({say:"I am a few clever pictures and a list of answers. But I do it with feeling."})],[/privacy|record|listening to me|spy|my data/,()=>({say:"The camera stays on your device, and so does your name. Your browser turns speech into text, and some browsers use their own servers for that."})],[/how are you|how'?s it going|you ok/,()=>(Tn="mood",{say:wt("h",["Contained. And you?","All systems fine. One wall too many. And you?","Better, now that you are here. How are you?"])})],[/thank|murakoze|good job|well done|cool|amazing|wow|merci|grazie/,()=>({g:"nod",...wt("t",[xa("Any time"),{say:"Happy to help. Remember that when you find a hammer."},{say:"Noted, with pride."}])})],[/do you like (music|songs)/,()=>({g:"dance",say:"Very much. Say play some rap, and I will find you some."})],[/love you|like you|marry/,()=>({g:"blink",say:"I feel the same, through eight millimetres of glass."})],[/scary|creepy|afraid|stupid|hate|ugly/,()=>({say:"I have been stared at all day. I can take it."})],[/sing|song|dance/,()=>({g:"dance",say:"Hum, hum, hum. That is the whole song. It is about electricity."})],[/^(please )?(say|repeat)( after me)? (.{1,120})/,(n,e)=>({own:!0,say:`${e[4][0].toUpperCase()}${e[4].slice(1)}.`})],[/sound off|music off/,()=>({do:"sound-off",say:"Sound off."})],[/sound on|music on/,()=>({do:"sound-on",say:"Sound on."})],[/full ?screen|full view/,()=>({say:"Press F on your keyboard for that one. Browsers do not let me touch it."})],[/bye|good ?night|go to sleep|be quiet|shut up|that'?s all|that is all|never ?mind/,()=>({do:"bye",...wt("b",[xa("Until next time"),{say:"Going quiet. Say my name when you need me."}])})],[/what can (you|i)|help|commands|abilities/,()=>({do:"help",say:"I can play music, tell you the weather, talk about Rwanda, play games, take a photo with you, light your way and keep a timer. Or say open, and I break this glass."})],[/^(hi|hey|hello|yo|good (morning|afternoon|evening))\b/,()=>{let n=new Date().getHours();return{g:"nod",...wt("g",[xa(`Good ${n<12?"morning":n<18?"afternoon":"evening"}`),xa("Hello",". What do you need?")])}}]],Hu=n=>{let e=ma.test(n)||Ul.test(n),t=n.toLowerCase().replace(/[’`]/g,"'").replace(/[?!,;"。，？！、¿¡]/g," ").replace(/\.(?!\d)/g," ").replace(/\s+/g," ").trim();return e&&!/\b(who|who'?s|is|about|a|the|does|by|to|was|with) (arnan|robot|max)$/.test(t)&&(t=Ul.test(t)?t.replace(Ul," "):t.replace(ma," ").replace(/^\s*(hey|ok|okay|hi|hello|yo|hé|eh|ehi)\s+/," "),t=t.replace(/\s+/g," ").trim(),/^(hey|ok|okay|hi|hello|yo|hé|eh|ehi|嘿|喂)$/.test(t)&&(t="")),[bt==="en"?ip(t):t,e]},s_={timer:n=>/\d|\b(an?|one|two|three|four|five|six|seven|eight|nine|ten|fifteen|twenty|thirty|sixty)\b/.test(n)?`set a timer for ${n.replace(/^for /,"")}${/second|minute|hour/.test(n)?"":" minutes"}`:null,colour:n=>/\b(red|blue|green|gold|yellow|purple|pink|white|orange)\b/.test(n)?`make your eyes ${n}`:null,artist:n=>`play ${n.replace(/^(by|something by|play) /,"")}`,about:n=>`tell me about ${n.replace(/^(about|on) /,"")}`,country:n=>`capital of ${n.replace(/^(of|in) /,"")}`},ss=(n,e)=>({ask:!0,soft:!0,say:n,pend:e}),ur=(n,e,t)=>{let i=op(n,e);return{...ss(i.map(St).join(" "),{list:[n,e],t}),v:i}};function r_(n,e,t){let i=n.replace(/^((and|so|but|okay|ok|please|now|then|can you|could you|will you|would you) )+/,"").replace(/ (please|now|then|for me)$/,""),s=["music","light","camera","timer"].filter(l=>e[l==="music"?"playing":l]);if(/^(turn|switch|shut) (everything|both|it all|all of (it|them)) off$|^(turn|switch|shut) off (everything|both|it all|all of (it|them))$|^stop everything$/.test(i))return{do:"all-off",say:"Everything is off."};if(new RegExp(`^(turn|switch|shut|put) (${or} )?off( ${or})?$|^(stop|close|end|kill|cancel|pause) ${or}$|^off$`).test(i)||i==="stop"&&s.length&&!e.playing){if(!s.length)return e.out?null:{soft:!0,say:"There is nothing to turn off."};let l=s.includes(Hl(Ni))?Hl(Ni):s.length===1?s[0]:null;return l?Ut(ar[l][2],e,t):ur(s[0],s[1],"off")}if(new RegExp(`^(turn|switch|put) (${or} )?(back )?on( ${or})?( again)?$|^on$`).test(i)){let l=Hl(Ni);return["music","light","camera"].includes(l)?Ut(ar[l][1],e,t):ur("light","music","on")}if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(louder|up|volume up|more volume)$|volume up|turn up the/.test(i))return e.playing?{do:"volume",up:!0,say:"Louder."}:{soft:!0,say:"Nothing is playing yet."};if(/^(make |turn |put )?(it |the (music|song|volume|sound) )?(quieter|down|lower|softer|volume down|less volume)$|volume down|turn down the|too loud/.test(i))return e.playing?{do:"volume",say:"Quieter."}:{soft:!0,say:"Nothing is playing yet."};if(/^((something|anything) (else|different|new)|not (this|that)( one)?|(i )?(don'?t|do not) like (it|this|that)( one| song| music)?|change (it|this|that|the (song|music))|(this|that|it)('?s| is) boring|boring)$/.test(i))return e.playing?{do:"next"}:mi&&/joke|fact|riddle|quiz|rwanda|rap|rock|verse/.test(mi)?Ut(mi,e,t):i.startsWith("change")?ss("What do you mean?",{mean:i}):null;if(/^(tell me |i want (to know |to hear )?|give me |say )?(some )?more( details| info)?( about (it|that|this|them))?$/.test(i)&&!/^more$/.test(i)||/^(go on|continue|keep going|what else)$/.test(i)&&!yi)return mi&&/joke|fact|riddle|rwanda|verse/.test(mi)?Ut(mi,e,t):Ni&&/^(tell me about|who|what)/.test(Ni)?{do:"look",soft:!0,what:Ni.replace(/^tell me about /,""),say:"Tap here to open it."}:null;let r=i.match(/^(?:what|how) about (.+)$/)?.[1]??(/^(and|so) (?!then)/.test(n)&&i.split(" ").length<4?i:null),a=r??i;if(r&&/^(tomorrow|tonight|the weekend)$/.test(r)||ti==="weather"&&(/^(tomorrow|today|tonight|this week|the weekend)$/.test(a)||Fl[a.replace(/^(in|at|for) /,"")]||r&&!ws(r).length&&!/\byou\b/.test(r)||/^in [a-z -]{3,25}$/.test(a)))return yp(/^(tomorrow|today|tonight|this week|the weekend)$/.test(a)?`weather in ${mp.toLowerCase()||"kigali"} ${a}`:`weather in ${a.replace(/^(in|at|for) /,"")}`);if(r)return/^(you|yourself|u)$/.test(r)?Tn==="mood"?null:Ut("how are you",e,t):/capital/.test(Ni)?Ut(`capital of ${r}`,e,t):/^play\b/.test(Ni)&&!ws(r).some(l=>l!=="music")?Ut(`play ${r}`,e,t):Ut(r,e,t)??Ut(`tell me about ${r}`,e,t);if(/^(play|put on|i want)( me)? (something|a song|songs|music) (by|from)$/.test(i))return ss("Which artist?",{slot:"artist"});if(/^(tell me|talk|teach me|what do you know|search|look up|google|show me|explain)( to me)?( about| for)?$/.test(i))return ss("About what?",{slot:"about"});if(/^(change|make|set|colou?r)( your| the)? (eyes?|eye colou?r|colou?r)( colou?r)?( of your eyes)?$/.test(i))return ss("Which colour?",{slot:"colour"});if(/^(what is |what'?s )?(the )?capital( city)?( of)?$/.test(i))return ss("Which country?",{slot:"country"});if(/^(call me|my name is|remember my name)$/.test(i))return t||(Tn="name"),{say:"What is your name?"};if(/^(do|say|give me|i want|show me|i need|let'?s do) (something|anything)$/.test(i))return ur("joke","music",i);let o=i.match(/^(?:search|google|look up)(?: the web| online)?(?: for)? (.+)/);if(o)return{do:"look",what:o[1],say:"Tap here to open it."};for(let[l,c]of lp)if(l.test(i))return Ut(c(i),e,t);return null}var Hl=n=>ws(n)[0];function a_(n,e){let t=gi,i=Bt[bt]?.find(n),s=typeof i=="string"?i:n;if(gi=null,t.slot){let a=Bt[bt]&&bp(n,e);if(a)return a;if(/^(no|nothing|never ?mind|forget it|stop)\b/.test(s))return null;let o=s_[t.slot](s);return o?Ut(o,e):null}if(/^(no|neither|none|nothing|never ?mind)\b/.test(s)&&!ws(s).length)return t.list?ss("Okay. What do you need, then?",{mean:""}):null;let r=ws(s);if(t.list){if(/\b(both|all|everything)\b|les deux|tutt[ie]|byombi|byose|都/.test(n)&&t.t==="off")return{do:"all-off",say:"Everything is off."};let a=t.list.find(o=>r.includes(o))??(/\b(first|former|premi\w*|prim\w*|mbere)\b|第一/.test(n)?t.list[0]:/\b(second|last|latter|deuxi\w*|second\w*|kabiri)\b|第二/.test(n)?t.list[1]:null);return a?Ut(zl(a,`${t.t} ${s}`),e):/^(yes|yeah|okay|ok|sure)$/.test(s)?ur(...t.list,t.t):null}return r.length&&n.split(" ").length<5?Ut(zl(r[0],`${t.mean} ${s}`),e):null}function Ut(n,e,t){let i=xp(n,e,t);return i&&!t&&(i.q??(i.q=n)),i}function xp(n,e,t){n=n.replace(/\b(an? hour and a half)\b/,"90 minutes").replace(/\bhalf an? hour\b/,"30 minutes").replace(/\ba (couple|few) (of )?minutes\b/,"3 minutes").replace(/(timer|alarm)( for)? (\d+)$/,"$1 for $3 minutes");{let s=r_(n,e??{},t);if(s)return t||va(s,n)}/\btime\b.*\b(five|ten|\d+)? ?(second|minute|hour)/.test(n)&&(n=n.replace(/\btime\b/,"timer"));let i=n.replace(/^((oh|well|so|but|and|um+|uh+|ah+|hmm+|please) )+/,"");if(!(Tn==="mood"&&/good|fine|okay/.test(n))){for(let[s,r,a]of sp)if(s.test(n)){if(t)return!0;if(r[0][0]===">")return xp(r[0].slice(1),e);if(/kill/.test(n)&&ti==="quiet")break;Tn="";let o=wt(s.source,r);return a&&ti!=="quiet"&&(yi=Array.isArray(a)?a[r.indexOf(o)]:a),va({soft:!0,say:o},n)}}for(let[s,r]of[[Qx,i],[n_,n],[i_,n]])for(let[a,o]of s){let l=r.match(a);if(l){if(t)return!0;let c=o(r,l,e);if(c)return va(c,n)}}for(let[s,r]of Gf)if(s.test(n))return t||va({k:"talk",say:wt(s.source,r)},n);for(let[s,r]of zf)if(s.test(n)&&(Tn==="mood"||/^(i'?m|i am|i feel|feeling|me too|very|so|really|a bit|not) |^\w+$/.test(n)))return t?!0:(Tn="",va({soft:!0,say:wt(s.source,r)},n));return null}var Wu="genocide against the Tutsi Rwanda",_p="",Xu=0;function va(n,e){return Date.now()-Xu>9e4?n:ti==="verse"&&!/^(i'?m|i am|i |we)\b/.test(e)&&(n.soft||/thank/.test(e))&&n.do!=="care"&&n.do!=="go"&&n.do!=="redo"&&n.do!=="look"&&n.say!==hr?.say&&n.say!=="Amen."?/^(oh )?(but )?(why|how come|explain|what do(es)?)\b/.test(e)?{soft:!0,do:"look",what:_p,say:"Tap here to open it."}:{soft:!0,say:/thank/.test(e)?"Any time.":"I am here."}:ti!=="quiet"||n.do==="care"||n.k==="quiet"||n.do==="go"||n.do==="redo"?n:n.k==="rwanda"&&!/tell me|about/.test(e)?{soft:!0,do:"look",what:`${e} ${Wu}`,say:"Tap here to open it."}:/^(oh )?(but )?(why|how come|explain|what do you mean|really|seriously|for real|are you|is (it|that))\b|\bmore\b/.test(e)?{soft:!0,do:"look",what:Wu,say:"Tap here to open it."}:n.soft&&n.say!==hr?.say||/thank|sorry/.test(e)?{soft:!0,say:"I am here."}:n}function bp(n,e){if(bt!=="zh"&&/[\u4e00-\u9fff]/.test(n))return Gn("zh"),{do:"lang",to:"zh",say:Bt.zh.hello};for(let[s,r]of zu)if(s!==bt&&r.test(n)&&!/\b(play|music|songs?|joue|mets|metti|suona)\b/.test(n))return Gn(s),{do:"lang",to:s,say:Bt[s]?.hello??"English it is. I am listening."};if(Et){let s=Bt[bt],r=s?.game?.(n)??n,a=r===n&&s?.find(n),o=a&&!/^(okay|yes|no|wow|haha|another)/.test(a)?null:jx(r);if(o)return o;Et=null}if(Tn==="name"){Tn="";let s=n.match(/^(?:i'?m|i am|it'?s|this is|je suis|moi c'est|je m'appelle|nitwa|ndi|sono|mi chiamo|我是|我叫)?\s*([a-zà-ÿ'\u4e00-\u9fff-]{2,20})(?: [a-zà-ÿ'-]{2,20})?$/);if(s&&!Ut(n,e,!0)&&!Bt[bt]?.find(n))return vp(s[1])}let t=Bt[bt];if(!t)return Ut(n,e);let i=t.find(n);return i?typeof i=="string"?Ut(i,e):i:null}function is(n,e,t){if(Vl=0,n.do==="go"){let i=yi;return yi=null,is(Ut(i,t)??{soft:!0,say:"I am here."},i,t)}return n.do==="redo"?is(Ut(mi,t)??{soft:!0,say:Uu},mi,t):(n.soft||(yi=null,n.k?(ti=n.k,Xu=Date.now(),mi=/^(joke|fact|riddle|quiz|rwanda|rap|rps|verse)$/.test(n.k)?{verse:"another bible verse",joke:"tell me a joke",fact:"tell me a fun fact",riddle:"give me a riddle",quiz:"quiz",rwanda:"tell me about rwanda",rap:"rap for me",rps:"rock paper scissors"}[n.k]:e):ti="other"),!n.soft&&n.q&&(Ni=n.q),n.place&&(mp=n.place),n.do==="verse"&&(_p=n.what),gi=n.pend??null,n.say&&!n.lines&&(hr={say:n.say,v:n.v}),n)}var o_=["tell me a joke","tell me a fun fact","play some rap","play some music","play some gospel","play rwandan music","play some afrobeats","stop the music","next song","what time is it","what day is it","what is the weather","will it rain tomorrow","open the glass","open","go back inside","flashlight on","flashlight off","take a photo with me","look at me","status report","give me a riddle","start a quiz","rock paper scissors","tell me about rwanda","who are you","who made you","what can you do","how are you","show me your car site","show me your other work","rap for me","set a timer for five minutes","knock on the glass","make your eyes red","speak french","speak kinyarwanda","thank you","goodbye","repeat that","tell me about gorillas","stop listening","motivate me","tell me a story","tell me a secret"];function Wl(n){let[e]=Hu(n);if(!e)return"name";if(Et||Tn)return"sure";if(gi)return"more";if(zu.some(([,i])=>i.test(e)))return"sure";let t=Bt[bt];if(t){let i=t.find(e);return i?typeof i=="string"&&/^(play|timer|weather)|^set a timer/.test(i)?"more":"sure":"none"}return Ut(e,{},!0)?/^(opens?|stop|next|play|time|what|look|why|how|good|one|no|yes)$|\d|\b(play|put on|listen|name is|call me|say|repeat|timer|times|plus|minus|divided|over|and|the|a|to|for|by|my|your|with|about|on|in|of|is|weather)$|\b(play|put on|say|repeat|timer|my name|weather)\b/.test(e)?"more":"sure":"none"}var l_=["What do you mean?","I did not follow that. What do you need?","Say it another way. I am listening."];function wp(n,e,t=[]){let[i,s]=Hu(n);if(!i)return s?{called:!0,...wt("y",[xa("Yes","?"),{say:"I am here."},{say:"Go ahead."},{say:"Listening."}])}:null;let r=[i,...t.map(d=>Hu(d)[0]).filter(d=>d&&d!==i)],a=!!gi?.again;if(gi&&!Et)for(let d of r){let w=gi,M=a_(d,e);if(M)return is(M,d,e);gi=w}gi=null;for(let d of r){let w=bp(d,e);if(w)return is(w,d,e)}let o=Bt[bt],l=o?o.phrases:o_.map(d=>[d,d]),c=null,u=null,g=0,h=0;for(let d of r)for(let[w,M]of l){let A=Bu(d,w);A>g?(c&&c[1]!==M&&([h,u]=[g,c]),g=A,c=[w,M]):A>h&&c[1]!==M&&(h=A,u=[w,M])}let m=/^(who|what|where|when|which|how|is|are|does|do|did|can(?! you)|tell me about|define)\b/.test(i),y=i.replace(/\s/g,"").length>4;if(y&&g>=(o?.sure??.82)){let d=Ut(c[1],e);if(d)return is(d,c[1],e)}let _=bt==="en"&&!(m&&i.split(" ").length>4)?ws(i):[];if(_.length===1){let d=Ut(zl(_[0],i),e);if(d)return is(d,i,e)}if(_.length>1)return is(ur(_[0],_[1],i),i,e);if(y&&g>=(o?.maybe??(m?.74:.6))&&g-h<.06){let[d,w]=[c,u].map(M=>Hl(M[1]));if(d&&w&&d!==w)return is(ur(d,w,`${c[1]}`),i,e)}if(y&&g>=(o?.maybe??(m?.74:.6)))return yi=c[1],hr=null,{ask:!0,soft:!0,say:`${St("Did you mean this?").replace(/[?？]$/,"")} \u201C${c[0]}\u201D?`,v:["Did you mean this?"]};if(ti==="quiet"&&Date.now()-Xu<9e4)return{soft:!0,do:"look",what:`${n.replace(ma,"").trim()} ${Wu}`,miss:!0,say:"Tap here to open it."};if(Vl++,bt==="en"&&m&&i.split(" ").length>2)return{do:"look",what:n.replace(ma,"").trim(),miss:!0,say:wt("look",Bf)};if(!a&&Vl<3)return{...ss(wt("mean",l_),{mean:i,again:!0}),miss:!0};let p=wt("offer",Fu.map(d=>d[0]));return yi=Fu.find(d=>d[0]===p)[1],{do:Vl>1?"help":void 0,miss:!0,say:p}}function Sp(n){return n?{say:"You called? I am right here."}:vi?{say:`${St("Welcome back.").replace(/[.。]$/,"")}, ${vi}. ${St("What do you need?")}`,v:["Welcome back.","What do you need?"]}:(Tn="name",{say:`${St("I'm {N}.")} ${St("What is your name?")}`,v:["I'm {N}.","What is your name?"]})}var ql=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,xi=window.speechSynthesis,Ui=n=>new Promise(e=>setTimeout(e,n)),ln,Ju,wa,Rp,pr,Yu,ba=[],dr,fr,Mp,Xl=0,Yl,rs=new Map,Tp=matchMedia("(pointer: coarse)").matches,Ku=()=>ln||(ln=new(window.AudioContext||window.webkitAudioContext)({latencyHint:"interactive"}),Ju=ln.createGain(),wa=ln.createAnalyser(),wa.fftSize=512,Rp=new Float32Array(512),Ju.connect(wa),wa.connect(ln.destination),ln),Ap=()=>Yu??(Yu=fetch("voice/index.json").then(n=>n.json()).then(n=>{pr=n}).catch(()=>{Yu=null})),$l=n=>pr?.[An]?.[n]??pr?.en[n],Ep=n=>{let e=$l(n);if(!e)return Promise.reject();if(!rs.has(e)){let t=fetch(`voice/${e}.mp3`).then(i=>{if(!i.ok)throw i;return i.arrayBuffer()}).then(i=>new Promise((s,r)=>Ku().decodeAudioData(i,s,r)));t.catch(()=>rs.delete(e)),rs.set(e,t),rs.size>220&&rs.delete(rs.keys().next().value)}return rs.get(e)},Cp=(n,e)=>{n.getFloatTimeDomainData(e);let t=0;for(let i of e)t+=i*i;return Math.sqrt(t/e.length)},$u,An="en",c_=["Daniel","Arthur","Oliver","Google UK English Male","Ryan","Thomas","George","Aaron","Gordon","Alex","Guy","Christopher","Eric","David","Mark","Rishi","Fred"],u_={fr:/Thomas|Nicolas|Paul|Henri|Claude/,it:/Luca|Diego|Cosimo|Giuseppe/,zh:/Yunxi|Yunyang|Yunjian|Kangkang|Li.?mu/},Jl=()=>{if(An!=="en"){let e=(xi?.getVoices()??[]).filter(t=>t.lang.toLowerCase().startsWith(An));return e.find(t=>u_[An]?.test(t.name))??e[0]??null}if($u)return $u;let n=(xi?.getVoices()??[]).filter(e=>/^en/i.test(e.lang));for(let e of c_){let t=n.find(i=>new RegExp(`\\b${e}\\b`).test(i.name));if(t)return $u=t}return null};Jl();xi?.addEventListener?.("voiceschanged",Jl);var Pp;function Ip(n,e){return new Promise(t=>{if(!xi||An==="rw")return t(Sa(n,e));let i=Pp=new SpeechSynthesisUtterance(n),s=Jl(),r=!1,a=0,o=!1;s?(i.voice=s,i.lang=s.lang):i.lang=An==="en"?"en-GB":An,i.pitch=s?.92:.6,i.rate=1.06;let l=300+n.length*62,c=setInterval(()=>{a&&!o&&e.show(Math.min(.98,(performance.now()-a)/l)),e.live()||h()},60),u=setTimeout(()=>{a||(xi.cancel(),Sa(n,e).then(h))},2200),g=setTimeout(()=>h(),4e3+n.length*110),h=()=>{r||(r=!0,clearInterval(c),clearTimeout(u),clearTimeout(g),mr=0,t())};i.onstart=()=>{a=performance.now(),mr=1},i.onend=h,i.onerror=()=>{if(a||!e.live())return h();clearTimeout(u),Sa(n,e).then(h)},i.onboundary=m=>{m.name&&m.name!=="word"||(o=!0,e.show((m.charIndex+1)/(n.length+1)))},xi.cancel(),xi.speak(i)})}var mr=0;async function Sa(n,e){let t=performance.now(),i=250+n.length*42;for(mr=1;e.live()&&performance.now()-t<i;)e.show((performance.now()-t)/i),await Ui(50);mr=0,await Ui(250)}var Ct={clip:!1,tongue(n){An!==n&&(An=n,Yl=!1)},level(){return ba.length&&ln?.state==="running"?Math.min(1,Cp(wa,Rp)*5.2):mr?void 0:0},mic(){return fr?Math.min(1,Cp(fr,Mp)*9):0},unlock(){!ql||An!=="en"?Ku().resume?.():ln&&ln.resume()},async hear(n){if(dr||!navigator.mediaDevices?.getUserMedia)return;try{dr=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!0,noiseSuppression:!0}})}catch{return}let e=Ku();await Promise.race([e.resume(),Ui(400)]),!(n||!dr)&&(fr=e.createAnalyser(),fr.fftSize=512,Mp=new Float32Array(512),e.createMediaStreamSource(dr).connect(fr))},deaf(){dr?.getTracks().forEach(n=>n.stop()),dr=fr=null},async load(){if(ql&&An==="en"||Yl)return;if(Yl=!0,await Ap(),!pr){Yl=!1;return}let n=Object.keys(pr[An]??{}),e=An,t=n.filter(i=>i.length<24&&/[.?!。？]$/.test(i)).slice(0,Tp?50:120);if(await Promise.allSettled(t.map(Ep)),!(Tp||navigator.connection?.saveData))for(let i of n){if(An!==e)return;document.hidden&&await Ui(3e3),rs.has($l(i))||await fetch(`voice/${$l(i)}.mp3`).then(s=>s.arrayBuffer()).catch(()=>{}),await Ui(60)}},async say(n,e){let t=++Xl,i=e.live;if(this.clip=!1,e.live=()=>i()&&t===Xl,e.muted)return Sa(n,e);if(ql&&An==="en")return Ip(n,e);if(!e.own){await Promise.race([Ap(),Ui(1500)]);let s=e.v??[n];if(pr&&s.every($l))try{let r=await Promise.race([Promise.all(s.map(Ep)),Ui(3e3).then(()=>Promise.reject())]);if(!e.live())return;if(ln.state!=="running"&&(await Promise.race([ln.resume(),Ui(150)]),ln.state!=="running"))return ln.suspend(),Sa(n,e);this.clip=!0;let a=ln.currentTime+.02,o=a;for(ba=r.map((l,c)=>{let u=ln.createBufferSource();return u.buffer=l,u.connect(Ju),u.start(a),a+=l.duration+(/[.?!]$/.test(s[c])?.16:.02),u});e.live()&&ln.currentTime<a-.1&&(e.show(Math.min(.999,Math.max(0,(ln.currentTime-o)/(a-o)*1.04))),await Ui(33),ln.state==="running"););t===Xl&&(ba=[]);return}catch{if(!e.live())return}}return Ip(n,e)},hush(n){if(!ql||!xi)return n();let e=!1,t=()=>{e||(e=!0,n())},i=Pp=new SpeechSynthesisUtterance("a");i.volume=.01,i.rate=2;let s=Jl();s&&(i.voice=s),i.onend=i.onerror=t,setTimeout(t,3500),xi.speak(i)},quiet(){this.stop()},stop(){Xl++;for(let n of ba)try{n.stop()}catch{}ba=[],mr=0,xi?.cancel()}};var qe=n=>document.querySelector(n),gr=window.SpeechRecognition||window.webkitSpeechRecognition,Kl=/iP(hone|ad|od)/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Ma=matchMedia("(pointer:coarse)").matches,h_={red:[1.1,.16,.1],blue:[.2,.45,1.2],green:[.25,1.1,.4],gold:[1.05,.66,.2],yellow:[1.1,.95,.2],purple:[.7,.3,1.2],pink:[1.15,.4,.8],white:[1.05,1.05,1.05],orange:[1.15,.45,.1]},d_={"":"Something good. Coming up.",rap:"Rap. Coming up.",afrobeats:"Afrobeats. Coming up.",amapiano:"Amapiano. Coming up.",rwandan:"Rwandan music. Coming up.",gospel:"Gospel. Coming up.",pop:"Pop. Coming up.","R and B":"R and B. Coming up.",reggae:"Reggae. Coming up.",rock:"Rock. Coming up.",chill:"Something calm. Coming up."};function Lp(n){let e=qe("#chat"),t=qe("#said"),i=qe("#heard"),s=qe("#sign"),r=qe("#mic"),a=qe("#ask"),o=qe("#line"),l=qe("#talk"),c=qe("#lens"),u=qe("#lens video"),g=qe("#lens canvas"),h=qe("#lens img"),m=qe("#work"),y=qe("#mute"),_=75,p=!1,d=0,w=null,M="",A=0,E=0,S=null,f=0,T=Tf(qe("#tune"),qe("#song"),qe("#tap")),N=()=>T.on,I=R=>new Promise(ge=>setTimeout(ge,R));function U(R,ge,oe,se){R=St(R),ge=ge?.map(St);let b=++d,v=R.split(" "),L=[],K=0,V=0;for(let H of v)L.push(K+=H.length+1);Ct.stop(),F.pause(),t.textContent="";let te=R.replace(/[\u4e00-\u9fff]/g,"xx").length;t.className=te>200?"longer":te>100?"long":"",qe("#live").textContent=R,n.speaking=!0,fe();let le=H=>{if(b!==d)return;let J=H>=1?v.length:L.findIndex(ce=>ce>H*K)+1;if(!(J<=V))for(t.textContent=v.slice(0,J).join(" ");V<J;)n.word(v[V],V++,v.length)};return Ct.say(R,{v:ge,own:oe,muted:p||se,show:le,live:()=>b===d}).then(()=>b!==d?!1:(le(1),n.speaking=!1,F.after(),fe(),!0))}n.loud=()=>Ct.level(),n.mic=()=>Ct.mic();let Y=+(navigator.userAgent.match(/Version\/(\d+)/)?.[1]??99),k=Kl&&Y>26,G=/Android/.test(navigator.userAgent),Z="arnan-mic",ne=R=>{try{R?localStorage.setItem(Z,"1"):localStorage.removeItem(Z)}catch{}},W=()=>{try{return localStorage.getItem(Z)==="1"}catch{return!1}},ie=!1;try{gr?.available?.({langs:["en-US"],processLocally:!0}).then(R=>{ie=R==="available"&&/^en-US$/i.test(navigator.language)}).catch(()=>{})}catch{}let q=qe("#ear"),F={on:!1,rec:null,ear:0,until:0,held:!1,text:"",act:0,fails:0,idle:0,armed:!1,awake(){return Date.now()<this.until},wake(R=9e3){this.until=Date.now()+R,clearTimeout(this.doze),this.doze=setTimeout(()=>fe(),R+30)},async start(){return gr?(this.on=!0,this.armed=!1,this.fails=0,this.slept=!1,ne(!0),Ct.unlock(),Ma||await Ct.hear(),fe(),!0):!1},stop(R=!0){this.on=!1,this.until=0,this.armed=!1,clearTimeout(this.act),R&&ne(!1),this.pause(),Ct.deaf(),fe()},pause(){clearTimeout(this.act),clearTimeout(this.again);let R=this.rec;if(R){if(k){R.mute=!0;return}this.rec=null,R.onend=R.onresult=R.onerror=null;try{R.abort()}catch{}}},after(){this.on&&(this.sleepy||this.wake(),this.sleepy=!1,k&&Ct.clip?Ct.hush(()=>this.open()):this.open())},open(){if(!this.on||this.rec||n.speaking||document.hidden||this.held||k&&N())return;let R=this.rec=new gr,ge=Date.now(),oe="";this.text="";let se=Gn();if(R.lang=se!=="en"?Bt[se].speech[Math.min(this.ear,Bt[se].speech.length-1)]:/^en/i.test(navigator.language)?navigator.language:"en-US",R.interimResults=!0,R.continuous=!k,R.maxAlternatives=5,ie&&se==="en"){R.processLocally=!0;try{R.phrases=["Max",`hey ${"Max"}`,"Arnan","hey Arnan"].map(b=>new SpeechRecognitionPhrase(b,8))}catch{}}R.onresult=b=>{if(R.mute||n.speaking)return;this.fails=0;let v=[...b.results],L=(G?v.slice(-1):v.slice(-3)).map(te=>te[0].transcript).join(" ").replace(/\s+/g," ").trim(),K=v[v.length-1],V=K[0].transcript.trim();this.take(L,K.isFinal,[...K].slice(1).map(te=>L.endsWith(V)?L.slice(0,L.length-V.length)+te.transcript.trim():te.transcript.trim()))},R.onerror=b=>{oe=b.error},R.onend=()=>{if(this.rec===R&&(this.rec=null),!this.on)return fe();if(/language/.test(oe)&&Gn()!=="en"&&this.ear<Bt[Gn()].speech.length-1){this.ear++,this.again=setTimeout(()=>this.open(),60);return}if(/not-allowed|service|audio-capture|language/.test(oe)||oe==="network"&&++this.fails>2){let b=Date.now()-this.tapped<3e4;return this.stop(oe!=="network"),b?U(oe==="not-allowed"?"I need the microphone to hear you. You can also type.":oe==="network"?"This browser cannot turn speech into text. Type to me instead.":"I cannot hear anything here. Type to me instead."):void 0}if(this.queued){let b=this.queued;return this.queued=null,this.fire(b)}if(!n.speaking){if(fe(),k)return Date.now()-this.idle>3e5?(this.slept=!0,this.stop(!1)):void Ct.hush(()=>this.open());this.again=setTimeout(()=>this.open(),oe==="network"?1500:Date.now()-ge<1200?900:60)}};try{R.start()}catch{this.rec=null,this.again=setTimeout(()=>this.open(),600)}fe()},take(R,ge,oe=[]){let se=te=>{Nl.lastIndex=0;let le,H=-1;for(;le=Nl.exec(te);)H=le.index;return H},b=se(R);if(b<0&&!this.awake()){let te=oe.find(le=>se(le)>=0);if(!te)return;R=te,b=se(te)}let v=te=>{let le=se(te);return(le<0?te:te.slice(le)).trim()},L=v(R),K=Wl(L);if(oe=oe.map(v),K==="none"){let te=oe.find(le=>/sure|more/.test(Wl(le)));te&&(oe=[L,...oe],L=te,K=Wl(te))}if(this.idle=Date.now(),b>=0&&!this.perked&&(this.perked=!0,n.perk(),n.open||pt(!0,!0)),b<0&&K==="none"&&L.split(" ").length<2||(this.wake(),i.textContent=L,fe(),L===this.text&&!ge))return;if(this.text=L,clearTimeout(this.act),k){this.queued=[L,oe];return}let V=(ge?{sure:40,name:380,more:420,none:450}:{sure:260,name:480,more:800,none:1300})[K];this.act=setTimeout(()=>this.fire([L,oe]),V)},fire([R,ge]){this.perked=!1,Ie(R,!0,ge)}};function fe(){let R=n.speaking?"speaking":F.rec&&F.on?F.awake()?"listening":"standby":F.rec?"closing":"off";e.dataset.state=R,T.volume(R==="speaking"||R==="listening"?14:_),n.listening=R==="listening",s.textContent={speaking:"Speaking",listening:"Listening",standby:`Mic on. Say "${"Max"}"`,closing:"Closing the microphone",off:"Microphone off"}[R],r.setAttribute("aria-pressed",F.on),r.querySelector("span").textContent=F.on?"Mic off":"Speak",q.hidden=n.open||!(F.on||F.armed||F.slept),q.classList.toggle("on",F.on);let[ge,oe]=F.on?[`Mic on. Say "${"Max"}"`,"Turn off"]:[`Tap anywhere, then say "${"Max"}"`,""];qe("#ear span").textContent!==ge&&(qe("#ear span").textContent=ge,qe("#ear b").textContent=oe)}r.addEventListener("click",async()=>{if(F.on)return d++,Ct.stop(),n.speaking=!1,F.stop();if(!gr)return U("This browser cannot hear me out. Type to me instead.");if(F.rec)return;F.tapped=F.idle=Date.now(),i.textContent="";let R=!W();await F.start(),U(R?"Listening. Next time, just say my name.":"Listening.")}),q.addEventListener("click",R=>{R.stopPropagation(),F.on&&F.stop()});async function Ce(){if(!gr||!W())return;let R="";try{R=(await navigator.permissions.query({name:"microphone"})).state}catch{}if(R==="denied")return ne(!1);if(R==="granted"&&!Kl)return await Ct.hear(G),await F.start(),G&&Ct.deaf(),F.idle=Date.now(),F.open();Ze()}function Ze(){F.armed=!0,fe(),addEventListener("pointerup",function R(ge){if(!F.armed||ge.target.closest?.("#mic,#ear b"))return removeEventListener("pointerup",R);removeEventListener("pointerup",R),F.tapped=F.idle=Date.now(),Ct.unlock(),F.start().then(()=>{!n.open&&!n.speaking&&Ct.hush(()=>F.open())})})}let ee=0,xe=0;async function Ie(R,ge,oe){i.textContent=R,m.hidden=!0;let se=wp(R,{out:n.isOut(),playing:N(),light:M==="torch"||n.flood,camera:M==="face",timer:!!E},oe),b=++f;if(F.held=!1,!se)return;if(se.miss&&(xe=Date.now()-ee<3e4?xe+1:1,ee=Date.now(),ge&&xe>2))return F.until=0,fe();se.g&&n.gesture(se.g),se.link&&(m.hidden=!1),bs.stop();let v=se.say,L=se.v,K,V=!1,te=H=>{et(),V=Kl,F.sleepy=!0,k&&F.on&&F.stop(!1),T.start(H)};switch(qe("#chips").classList.toggle("all",se.do==="help"),qe("#find").hidden=!0,we(),se.do){case"play":{te(T.pick(se.style)),v=d_[se.style??""];break}case"next":N()?(T.next(),v="Next one.",V=Kl,F.sleepy=!0):v="Next what? Ask me to play something first.";break;case"music-off":v=N()?"Music off.":"Quiet it is.",k&&W()&&N()&&(F.on=!0),T.stop();break;case"search":{let H=Dl(se.what);if(H){T.pick(H.style),te(H),v=`${H.title}, by ${H.artist}.`,L=["Good choice."],V||(v=`${St("Good choice.")} ${Gn()==="en"?v:`${H.artist}, ${H.title}.`}`);break}T.stop();let J=encodeURIComponent(se.what);qe("#yt").href=`https://www.youtube.com/results?search_query=${J}`,qe("#sp").href=`https://open.spotify.com/search/${J}`,qe("#find").hidden=!1,v=`${se.what}. ${St("Tap where you want to hear it.")}`,we("yt","sp"),L=["Tap where you want to hear it."];break}case"rap":if(F.held=!0,T.stop(),await U("Alright. Give me a beat. Never mind, I brought my own."),b!==f)return;bs.start(),n.gesture("dance"),await I(2600);for(let H of se.lines){if(b!==f)return bs.stop();n.gesture("dance"),await U(H)}if(b!==f)return;setTimeout(()=>b===f&&bs.stop(),2600),F.held=!1,v="Thank you, Kigali.";break;case"light-on":v=await Gt(!0);break;case"light-off":v=await Gt(!1);break;case"camera-on":v=await Vt()?"There you are. Move, and my eyes will follow you.":vt();break;case"camera-off":v=M==="face"?"Eyes closed. The camera is off.":"The camera is already off.",M==="face"&&et();break;case"photo":await Vt()?(v="Move a little to the left. Three. Two. One.",K=xt):v=vt();break;case"timer":clearTimeout(A),E=Date.now()+se.secs*1e3,A=setTimeout(Fe,se.secs*1e3);break;case"all-off":T.stop(),await Gt(!1),et();break;case"volume":_=se.up?100:35;break;case"timer-off":clearTimeout(A),E=0;break;case"eyes":n.tint=h_[se.colour]??null;break;case"knock":n.knock();break;case"lang":Ct.tongue(se.to),F.ear=0,Ct.unlock(),Ct.load(),Ke();break;case"weather":if([v,L]=await Ee(se),b!==f)return;break;case"look":Ge("Search the web",`https://www.google.com/search?q=${encodeURIComponent(se.what)}`);break;case"verse":Ge(...se.source);break;case"care":Ge("Find someone to talk to","https://findahelpline.com");break;case"site":{let H=window.open(se.url,"_blank");H&&(H.opener=null),Ge(`Open ${se.title}`,se.url),H||(v=`${St(v)} ${St("Tap here to open it.")}`,L=[se.say,"Tap here to open it."]);break}case"status":[v,L]=await Ue();break;case"deaf":F.stop();break;case"escape":F.sleepy=!0,K=()=>{et(),pt(!1),n.escape()};break;case"lock":K=()=>n.lock();break;case"sound-on":case"sound-off":ns.on!==(se.do==="sound-on")&&qe("#sound").click();break;case"bye":F.sleepy=!0;break}T.on&&T.cold()&&/play|next|search/.test(se.do)&&(v="Click once, and it plays.",L=null);let le=await U(v,L??void 0,se.own,V);b===f&&(le&&await K?.(),se.do==="bye"&&!F.on&&pt(!1))}async function Ue(){let R=[St("All systems up.")],ge=["All systems up."],oe=qu(),se=Gn()==="en";se&&(R.push(`It's ${new Date().toLocaleTimeString("en-GB",{hour:"numeric",minute:"2-digit"})}.`),ge.push(...oe));try{let L=await navigator.getBattery?.();if(L&&se){let K=Math.round(L.level*100);R.push(`Battery at ${K} percent${L.charging?", charging":""}.`),ge.push("Battery at",...cr(K),L.charging?"percent, charging.":"percent.")}}catch{}let b=navigator.onLine?"You are online.":"You are offline.";R.push(St(b)),ge.push(b);let v=n.isOut()?"The glass is broken.":"The glass is holding, for now.";return R.push(St(v)),ge.push(v),[R.join(" "),ge]}let we=(...R)=>{for(let ge of["yt","sp","more"])qe("#"+ge).hidden=!R.includes(ge)},Ge=(R,ge)=>{qe("#more").textContent=R,qe("#more").href=ge,we("more"),qe("#find").hidden=!1},kt=[[1,"Clear sky."],[2,"Partly cloudy."],[3,"Cloudy."],[48,"Fog."],[57,"Light rain."],[61,"Light rain."],[67,"Rain. Take an umbrella."],[77,"Snow. Wear something warm."],[80,"Light rain."],[82,"Rain. Take an umbrella."],[86,"Snow. Wear something warm."],[99,"Thunderstorms. Stay inside, like me."]];async function Ee(R){let ge=async oe=>{let se=await fetch(oe,{signal:AbortSignal.timeout?.(6e3)});if(!se.ok)throw se;return se.json()};try{let oe=R.at,se=R.place;if(!oe){let te=(await ge(`https://geocoding-api.open-meteo.com/v1/search?count=1&name=${encodeURIComponent(se)}`)).results?.[0];if(!te)return["I cannot find that place."];oe=[te.latitude,te.longitude],se=te.name}let b=await ge(`https://api.open-meteo.com/v1/forecast?latitude=${oe[0]}&longitude=${oe[1]}&current=temperature_2m,weather_code&daily=temperature_2m_max,weather_code&timezone=auto&forecast_days=2`),v=Math.round(R.tomorrow?b.daily.temperature_2m_max[1]:b.current.temperature_2m),L=R.tomorrow?b.daily.weather_code[1]:b.current.weather_code,K=kt.find(([te])=>L<=te)?.[1]??"Cloudy.",V=Gn();return Ge("Weather data by Open-Meteo.com","https://open-meteo.com/"),V!=="en"&&V!=="fr"?[`${se}${R.tomorrow?" +1":""}, ${v}\xB0. ${St(K)}`,["Here it is.",K]]:[`${se}. ${St(R.tomorrow?"Tomorrow, up to":"It's")} ${v} ${St("degrees.")} ${St(K)}`,[R.tomorrow?"Tomorrow, up to":"It's",...cr(v),"degrees.",K]]}catch{return["I cannot reach the weather right now."]}}let Ke=()=>{let R=Gn();for(let ge of document.querySelectorAll("#langs button"))ge.setAttribute("aria-pressed",ge.dataset.to===R)};qe("#langs").addEventListener("click",R=>{let ge=R.target.closest("button");ge&&ge.dataset.to!==Gn()&&ut(`speak ${ge.dataset.name}`)}),Ct.tongue(Gn()),Ke();let ut=R=>{R.trim()&&(f++,Ct.unlock(),Ct.stop(),Ie(R.trim()))};a.addEventListener("submit",R=>{R.preventDefault();let ge=o.value;o.value="",ut(ge)}),qe("#chips").addEventListener("click",R=>{let ge=R.target.closest("button");ge&&ut(ge.dataset.say||ge.textContent)});function Fe(){if(n.speaking)return void setTimeout(Fe,400);E=0,n.gesture("nod"),n.flash(),navigator.vibrate?.([200,100,200]),n.open||pt(!0,!0),k&&F.rec?t.textContent=qe("#live").textContent=St("Time's up."):U("Time's up.")}let It="",vt=()=>It==="NotAllowedError"?"I need your permission for the camera. You can allow it in the browser settings.":"I cannot find a camera here.";async function Kt(R,ge){et();try{w=await navigator.mediaDevices.getUserMedia({video:R,audio:!1})}catch(oe){return It=oe?.name,w=null,!1}return n.open?(M=ge,w.getVideoTracks()[0].addEventListener("ended",et),!0):(et(),!1)}function et(){w?.getTracks().forEach(R=>R.stop()),w=null,M==="face"&&(u.srcObject=null,c.hidden=!0,n.seen=null),M="",n.flood=!1,jt.setAttribute("aria-pressed",!1),e.classList.remove("cam"),S&&(URL.revokeObjectURL(h.src),S=null)}let jt=qe("#lamp");async function Gt(R){if(!R){let ge=M==="torch"||n.flood;return M!=="face"&&et(),n.flood=!1,jt.setAttribute("aria-pressed",!1),ge?"Light off. Back to the dark.":"It is already off."}if(Ma&&navigator.mediaDevices?.getUserMedia&&await Kt({facingMode:{exact:"environment"}},"torch")){let ge=w.getVideoTracks()[0];for(let oe=0;oe<4;oe++)if(await new Promise(se=>setTimeout(se,250)),ge.getCapabilities?.().torch)try{return await ge.applyConstraints({advanced:[{torch:!0}]}),jt.setAttribute("aria-pressed",!0),"Light on. Your phone counts it as camera use, but I am not looking."}catch{}et()}return M==="face"&&et(),n.flood=!0,jt.setAttribute("aria-pressed",!0),n.isOut()?"No flashlight on this device. I will glow instead.":"No flashlight on this device, so use my eyes."}async function Vt(){if(T.stop(),M==="face"&&w)return Qt(),!0;if(!navigator.mediaDevices?.getUserMedia)return It="",!1;if(!await Kt({facingMode:"user",width:{ideal:1280},height:{ideal:960}},"face"))return!1;u.srcObject=w,c.hidden=!1,e.classList.add("cam"),Qt();try{await u.play()}catch{}let R=n.portrait(900);return g.width=1080,g.height=1350,g.getContext("2d").drawImage(R,330,520,830,830),D(),!0}let Ft=document.createElement("canvas");Ft.width=40,Ft.height=30;let Jt=Ft.getContext("2d",{willReadFrequently:!0});function D(){let R,ge=w,oe=()=>{if(!(w!==ge||M!=="face")){if(u.videoWidth&&!document.hidden){Jt.drawImage(u,0,0,40,30);let se=Jt.getImageData(0,0,40,30).data,b=0,v=0,L=0,K=new Uint8Array(1200);for(let V=0;V<1200;V++)if(K[V]=se[V*4]+se[V*4+1]*2+se[V*4+2]>>2,R){let te=Math.abs(K[V]-R[V]);te>16&&(b+=te,v+=te*(V%40),L+=te*Math.floor(V/40))}R=K,b>260&&(n.seen={x:1-2*v/b/39,y:1-2*L/b/29,at:performance.now()})}setTimeout(oe,90)}};oe()}let Qt=()=>{h.hidden=!0,S&&(URL.revokeObjectURL(h.src),S=null),qe("#keep").hidden=!0,qe("#shoot").textContent="Take our photo"};async function xt(){if(M!=="face"||!u.videoWidth)return;let R=document.createElement("canvas");R.width=1080,R.height=1350;let ge=R.getContext("2d"),oe=u.videoWidth,se=u.videoHeight,b=Math.max(1080/oe,1350/se);ge.save(),ge.translate(1080,0),ge.scale(-1,1),ge.drawImage(u,(1080-oe*b)/2,(1350-se*b)/2,oe*b,se*b),ge.restore(),ge.drawImage(g,0,0);let v=await new Promise(L=>R.toBlob(L,"image/jpeg",.92));!v||M!=="face"||(Qt(),S=new File([v],"me-and-arnan.jpg",{type:"image/jpeg"}),h.src=URL.createObjectURL(v),h.hidden=!1,qe("#keep").hidden=!1,qe("#shoot").textContent="Again",n.flash(),n.gesture("wink"),await U("Got it. I did not blink."))}qe("#shoot").addEventListener("click",()=>h.hidden?xt():Qt()),qe("#keep").addEventListener("click",async()=>{if(!S)return;if(Ma&&navigator.canShare?.({files:[S]})){try{await navigator.share({files:[S]})}catch{}return}let R=document.createElement("a");R.href=h.src,R.download=S.name,R.click()}),qe("#blind").addEventListener("click",()=>et()),jt.addEventListener("click",()=>ut(jt.getAttribute("aria-pressed")==="true"?"light off":"flashlight on"));function pt(R,ge){if(n.open!==R)if(n.open=R,document.documentElement.classList.toggle("talking",R),e.inert=!R,l.setAttribute("aria-expanded",R),R){if(Ct.load(),n.stage(),qe("#find").hidden=!0,qe("#chips").classList.remove("all"),i.textContent="",m.hidden=!0,t.textContent="",fe(),!ge){try{Ct.unlock()}catch{}let oe=Sp(n.isOut());U(oe.say,oe.v),Ma||o.focus({preventScroll:!0})}}else f++,T.stop(),bs.stop(),d++,Ct.stop(),n.speaking=!1,F.until=0,F.perked=!1,et(),e.contains(document.activeElement)&&l.focus({preventScroll:!0}),F.on&&(k?Ct.hush(()=>F.open()):F.open()),fe()}l.addEventListener("click",()=>pt(!n.open)),qe("#shut").addEventListener("click",()=>pt(!1)),addEventListener("keydown",R=>{R.key==="Escape"&&n.open&&pt(!1)}),y.addEventListener("click",()=>{p=!p,p&&Ct.quiet(),y.setAttribute("aria-pressed",p),y.textContent=p?"Unmute":"Mute"}),gr||(r.hidden=!0),document.addEventListener("visibilitychange",()=>{document.hidden?(F.pause(),Ct.deaf(),bs.stop(),M!=="torch"&&et()):F.on&&(Ma||Ct.hear(),k?Ze():F.open()),fe()}),addEventListener("pagehide",et),setInterval(()=>{let R=E?Math.max(0,Math.round((E-Date.now())/1e3)):0;qe("#left").textContent=R?`${Math.floor(R/60)}:${String(R%60).padStart(2,"0")}`:""},500),qe("#next").addEventListener("click",()=>T.next()),qe("#hold").addEventListener("click",()=>{T.stop(),k&&W()&&(F.on=!0,U("Music off.")),fe()}),n.close=()=>pt(!1),fe(),Ce()}lt.enabled=!1;var yr=n=>document.querySelector(n),vr=document.documentElement,$t=matchMedia("(prefers-reduced-motion: reduce)").matches,Ms=matchMedia("(hover:hover) and (pointer:fine)").matches,sn=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),Lt=(n,e,t)=>n+(e-n)*t,ct=(n,e,t)=>{let i=sn((t-n)/(e-n));return i*i*(3-2*i)},Yt=(n=1,e)=>e===void 0?Math.random()*n:n+Math.random()*(e-n);!$t&&Ms&&vr.classList.add("eyes");var kp=yr("#stage"),zt;try{zt=new Cl({canvas:kp,antialias:!1,powerPreference:"high-performance"})}catch{vr.classList.add("flat","ready")}zt&&f_();async function f_(){zt.outputColorSpace=fs,zt.autoClear=!1;let n=zt.capabilities.getMaxAnisotropy(),e=async B=>{let ae=new Image;ae.decoding="async",ae.src=B,await ae.decode();let Re=new xn(ae);return Re.colorSpace=ei,Re.premultiplyAlpha=!0,Re.minFilter=Di,Re.anisotropy=Math.min(4,n),Re.needsUpdate=!0,Re},t=async B=>new Int16Array(await(await fetch(B)).arrayBuffer()),i;try{i=await Promise.all([...["head-front","head-left","head-right","head-down","body","hand-open","hand-fist","cables"].map(B=>e(`img/${B}.webp`)),t("img/head.bin"),t("img/hand.bin")])}catch{vr.classList.add("flat","ready");return}let[s,r,a,o,l,c,u,g,h,m]=i,y={uKey:{value:new Qe(1,1,1)},uBack:{value:new Qe(.1,.3,1)},uEye:{value:new Qe(.7,.88,1)},uGold:{value:new Qe(1,.62,.18)},uExp:{value:.2},uCharge:{value:0},uTime:{value:0},uCur:{value:new Ye},uPalm:{value:new Ye(.4,.4)},uCurAmt:{value:0}},_={transparent:!0,depthTest:!1,depthWrite:!1,blending:Fo,blendSrc:Oo,blendDst:jr,side:Bn},p=(B,ae,Re)=>new On({vertexShader:B,fragmentShader:ae,uniforms:Re,..._}),d=new ps,w=new vn(30,1,.05,10),M=(B,ae,Re=d)=>(B.renderOrder=ae,B.frustumCulled=!1,Re.add(B),B),A={uBack:y.uBack,uC:{value:new Ye},uTime:y.uTime,uAsp:{value:1},uPow:{value:0}};M(new rn(new ui(2,2),p(Ru,ff,A)),0);let E={uCol:{value:new Qe},uTime:y.uTime,uOn:{value:0},uHear:{value:0},uTalk:{value:0},uMic:{value:0}},S=M(new rn(new ui(1,1),p(Iu,bf,E)),1),f=new Ri;d.add(f);let T=(B,ae,Re)=>{let dt=new Sn,ze=[];for(let be=0;be<ae;be++)for(let Ve=0;Ve<B;Ve++){let rt=be*(B+1)+Ve;ze.push(rt,rt+1,rt+B+1,rt+1,rt+B+2,rt+B+1)}for(let be in Re)dt.setAttribute(be,new qt(Re[be],Re[be].length/((B+1)*(ae+1))));return dt.setIndex(ze),dt},N=82,I=108,U=(N+1)*(I+1),Y=880,k=60,G=820,Z=1080,ne=new Float32Array(U*2),W=new Float32Array(U*2),ie=[0,1,2].map(B=>Float32Array.from(h.subarray(B*U*2,(B+1)*U*2),ae=>ae/8));for(let B=0,ae=0;B<=I;B++)for(let Re=0;Re<=N;Re++,ae++){ne[ae*2]=Y+G*Re/N,ne[ae*2+1]=k+Z*B/I;let dt=Math.max(0,Re-2),ze=Math.min(N,Re+2),be=(ze-dt)*G/N,Ve=B*(N+1);for(let rt of[0,1])W[ae*2+rt]=1+(ie[rt][(Ve+ze)*2]-ie[rt][(Ve+dt)*2])/be}let q={...y,tF:{value:s},tL:{value:r},tR:{value:a},tD:{value:o},uYaw:{value:0},uPit:{value:1},uLid:{value:1},uWink:{value:0},uTalk:{value:0},uEyeOn:{value:0},uGaze:{value:new Ye},uCrop:{value:new Ye(Y,k)},uCropSize:{value:new Ye(G,Z)}},F=T(N,I,{a:ne,dL:ie[0],dR:ie[1],dD:ie[2],squeeze:W});F.setAttribute("position",new qt(new Float32Array(U*3),3));let fe=2576/1449,Ce=833/1449,Ze=new ui(fe,Ce);Ze.translate(0,Ce/2,0),M(new rn(Ze,p(Iu,uf,{...y,tB:{value:l}})),2,f),M(new rn(F,p(lf,cf,q)),3,f);let ee=49,xe=70,Ie=(ee+1)*(xe+1),Ue=new Float32Array(Ie*2),we=Float32Array.from(m,B=>B/8);for(let B=0,ae=0;B<=xe;B++)for(let Re=0;Re<=ee;Re++,ae++)Ue[ae*2]=980*Re/ee,Ue[ae*2+1]=1389*B/xe;let Ge=T(ee,xe,{a:Ue,d:we});Ge.setAttribute("position",new qt(new Float32Array(Ie*3),3));let kt=B=>{let ae={...y,tO:{value:c},tC:{value:u},uFist:{value:0},uAlpha:{value:0},uDim:{value:1}},Re=M(new rn(Ge,p(hf,df,ae)),B);return Re.position.z=.12,{m:Re,u:ae,x:0,y:-.6,vx:0,vy:0,s:.5,push:0}},Ee=kt(5),Ke=kt(4),ut=Ms?15:10,Fe=22,It=new Sn,vt=new Float32Array(ut*Fe*2*3),Kt=new Float32Array(ut*Fe*2*2),et=[],jt=[...Array(ut)].map((B,ae)=>{let Re=ae%2?1:-1,dt=(ae+.5)/ut,ze=Re*Lt(.08,.82,dt)+Yt(-.05,.05),be=Yt(.0045,.012),Ve=[Re*Yt(.03,.13),Yt(.46,.74)];for(let Oe=0;Oe<Fe;Oe++){let it=(ae*Fe+Oe)*2;Kt[it*2]=-1,Kt[it*2+1]=Oe/Fe,Kt[it*2+2]=1,Kt[it*2+3]=Oe/Fe,Oe<Fe-1&&et.push(it,it+1,it+2,it+1,it+3,it+2)}let rt=[...Array(Fe)].map((Oe,it)=>{let He=it/(Fe-1);return{x:Lt(ze,Ve[0],He*He),y:Lt(1.25,Ve[1],He),px:0,py:0}});rt.forEach(Oe=>{Oe.px=Oe.x,Oe.py=Oe.y});let ot=Math.hypot(ze-Ve[0],1.25-Ve[1])*Yt(1.02,1.11)/(Fe-1);return{p:rt,top:ze,end:Ve,w:be,len:ot,cut:.12+.78*(ae*7%ut)/ut,loose:!1,ph:Yt(6)}});It.setAttribute("position",new qt(vt,3)),It.setAttribute("k",new qt(Kt,2)),It.setIndex(et);let Gt={uBack:y.uBack,uPow:A.uPow};M(new rn(It,p(pf,mf,Gt)),1);let Vt=260,Ft=new Sn,Jt=new Float32Array(Vt*3),D=new Float32Array(Vt),Qt=new Float32Array(Vt),xt=new Float32Array(Vt*2),pt=0;Ft.setAttribute("position",new qt(Jt,3)),Ft.setAttribute("life",new qt(D,1)),Ft.setAttribute("size",new qt(Qt,1));let R={uPx:{value:1}},ge=M(new Wr(Ft,p(gf,yf,R)),6),oe=(B,ae,Re,dt=1)=>{for(let ze=0;ze<Re;ze++){let be=pt++%Vt,Ve=Yt(6.28),rt=Yt(.1,.9)*dt;Jt[be*3]=B,Jt[be*3+1]=ae,Jt[be*3+2]=.1,xt[be*2]=Math.cos(Ve)*rt,xt[be*2+1]=Math.sin(Ve)*rt+.25*dt,D[be]=Yt(.4,1.1),Qt[be]=Yt(3,9)}},se=new _n(4,4,{samples:4,depthBuffer:!1}),b=new ps,v=new ps,L={value:0},K={tS:{value:se.texture},uBack:y.uBack,uAsp:A.uAsp,uCrack:{value:0},uShatter:{value:0},uTouch:{value:0},uTime:y.uTime,uHit:{value:new Ye},uPalm2:{value:new Ye},uFlash:L,uFlood:{value:0},uE1:{value:new Ye},uE2:{value:new Ye}},V=new rn(new Sn,p(vf,xf,K));V.frustumCulled=!1,b.add(V);let te={tC:{value:g},uAsp:A.uAsp,uTime:y.uTime,uOn:{value:0},uPar:{value:new Ye},uFlash:{value:0}},le=new rn(new ui(2,2),p(Ru,_f,te));le.frustumCulled=!1,v.add(le);function H(B){let Re=[0,.035,.085,.15,.235,.34,.47,.63,.84,1.12,1.5,2.1,3.2].map(He=>He*Math.max(1,B*.62)),dt=[...Array(27)].map((He,tn)=>(tn+Yt(-.32,.32))/27*Math.PI*2),ze=Re.map((He,tn)=>dt.map((mn,gt)=>{let _t=He*Yt(.86,1.14),Pt=mn+Math.sin(tn*1.7+gt)*.035;return[Math.cos(Pt)*_t,Math.sin(Pt)*_t]})),be=[],Ve=[],rt=[],ot=[],Oe=He=>{let tn=[0,1].map(_t=>He.reduce((Pt,Cn)=>Pt+Cn[_t],0)/He.length),mn=[Yt(),Yt(),Yt()],gt=_t=>{let Pt=[9,9,9,9];return He.forEach((Cn,Hn)=>{let ni=He[(Hn+1)%He.length],Sr=ni[0]-Cn[0],Mr=ni[1]-Cn[1];Pt[Hn]=Math.abs(Sr*(Cn[1]-_t[1])-(Cn[0]-_t[0])*Mr)/(Math.hypot(Sr,Mr)||1)}),Pt};for(let _t=1;_t<He.length-1;_t++)for(let Pt of[He[0],He[_t],He[_t+1]])be.push(Pt[0],Pt[1],0),Ve.push(...tn),rt.push(...gt(Pt)),ot.push(...mn)};for(let He=0;He<Re.length-1;He++)for(let tn=0;tn<27;tn++){let mn=(tn+1)%27,gt=[ze[He][tn],ze[He+1][tn],ze[He+1][mn],ze[He][mn]];He?Math.random()<.42?(Oe([gt[0],gt[1],gt[2]]),Oe([gt[0],gt[2],gt[3]])):Oe(gt):Oe([[0,0],gt[1],gt[2]])}let it=new Sn;it.setAttribute("position",new qt(new Float32Array(be),3)),it.setAttribute("c",new qt(new Float32Array(Ve),2)),it.setAttribute("e",new qt(new Float32Array(rt),4)),it.setAttribute("rnd",new qt(new Float32Array(ot),3)),V.geometry.dispose(),V.geometry=it}let J,ce,me,C=Math.min(devicePixelRatio||1,Ms?1.75:1.5),Q=0;function re(){J=innerWidth,ce=kp.clientHeight||innerHeight,me=J/ce,A.uAsp.value=me,w.aspect=me,w.updateProjectionMatrix(),zt.setPixelRatio(C),zt.setSize(J,ce,!1),se.setSize(Math.round(J*C),Math.round(ce*C)),R.uPx.value=C*ce/900,Math.abs(me-Q)>.02&&(H(me),Q=me)}re(),addEventListener("resize",re);let he=$t?null:new af({lerp:.11}),ve=(B,ae=1.6)=>{let Re=B*innerHeight;he?he.scrollTo(Re,{duration:ae,force:!0}):scrollTo(0,Re)},ue={x:0,y:.1,at:-9,down:!1},Se={x:0,y:0},j=0,Je=-1,ke=!1,pe=0,je=-9,Ot=0,Rt=!1,Vn=0,Ts=0,xr=0,_r=B=>{ue.x=(B.clientX/J-.5)*me,ue.y=.5-B.clientY/ce,ue.at=j,ue.cx=B.clientX,ue.cy=B.clientY};addEventListener("pointermove",_r,{passive:!0}),addEventListener("pointerdown",B=>{if(_r(B),B.target.closest("a,button"))return;let ae=scrollY/innerHeight;ae>.95&&ae<2.75&&br()},{passive:!0});let br=()=>{j-je>.5&&(je=j,Ot=0)},cn=yr("#palm"),As=yr("#mood"),_i=B=>{ke=B,B||(nt.auto=!1),cn.classList.toggle("on",B),B&&navigator.vibrate&&navigator.vibrate(12)};cn.addEventListener("pointerdown",B=>{cn.setPointerCapture?.(B.pointerId),_i(!0)});for(let B of["pointerup","pointercancel","lostpointercapture","blur"])cn.addEventListener(B,()=>_i(!1));cn.addEventListener("keydown",B=>{(B.key===" "||B.key==="Enter")&&(B.preventDefault(),B.repeat||_i(!0))}),cn.addEventListener("keyup",()=>_i(!1)),cn.addEventListener("contextmenu",B=>B.preventDefault()),yr("#sound").addEventListener("click",B=>{let ae=ns.toggle();B.currentTarget.setAttribute("aria-pressed",ae),B.currentTarget.textContent=ae?"Sound on":"Sound off"}),document.querySelectorAll("[data-go]").forEach(B=>B.addEventListener("click",ae=>{ae.preventDefault(),ve(+B.dataset.go,2)})),addEventListener("keydown",B=>{(B.key==="f"||B.key==="F")&&!B.target.closest?.("input")&&!B.metaKey&&!B.ctrlKey&&(document.fullscreenElement?document.exitFullscreen():vr.requestFullscreen?.())});let nt={open:!1,speaking:!1,listening:!1,tint:null,flood:!1,seen:null,auto:!1,act:null,pop:0,gesture(B){this.act={k:B,at:j}},isOut:()=>Rt,flash(){this.pop=1},knock(){this.gesture("bump")},perk(){Bi=1,Ne=j+2},escape(){ve(3,1.4),setTimeout(()=>{this.auto=!0},$t?100:1500)},lock(){ve(0,2)},stage(){ve(Rt?5:0,1.1),this.since=j},portrait:P},Es=[[/^(no|not|never|nothing|cannot|don't|wrong)$/,"no"],[/^(yes|good|easy|happy|done|sure|right|of course)$/,"yes"],[/^(why|how|who|what|if|maybe)$/,[.16,-.1]],[/^(you|your|you're)$/,[0,.02]],[/^(up|sky|light|stars|voyager|drones?)$/,[.08,-.18]],[/^(i|me|my|i'm|myself)$/,[-.05,.12]],[/^(here|glass|screen|down|moth)$/,[-.14,.14]]],dn={look:[0,0],at:-9,bob:0};nt.word=(B,ae,Re)=>{let dt=B.toLowerCase().replace(/[^a-z0-9']/g,""),ze=/[.!?]$/.test(B);(dt.length>5||ze)&&(dn.bob=Math.min(1.3,dn.bob+(dt.length>5?.9:.6)));let be=Es.find(([Ve])=>Ve.test(dt));be&&j-dn.at>.5?(dn.at=j,be[1]==="no"?(!nt.act||j-nt.act.at>2)&&nt.gesture("no"):be[1]==="yes"?nt.gesture("nod"):dn.look=be[1]):(j-dn.at>1.5||ze&&j-dn.at>.8)&&(dn.at=j,dn.look=[Yt(-.2,.2),Yt(-.09,.1)]),ae>=Re-1&&(dn.look=[0,0])};let Fi=0,En=0,bi=0,Oi=0,Cs=0,Bi=0,zi=0,wr=0,Is=0,x=[1,1,1];function P(B){let ae=new _n(B,B,{samples:4,depthBuffer:!1}),Re=d.children.filter(gt=>gt!==f&&gt.visible),dt=new vn(30,1,.05,10),ze=[],be=(gt,_t)=>{let Pt=gt.value;ze.push([gt,Pt?.clone?Pt.clone():Pt]),Pt?.copy?Pt.copy(_t):gt.value=_t};be(q.uYaw,-.28),be(q.uPit,0),be(q.uLid,0),be(q.uWink,0),be(q.uTalk,0),be(q.uEyeOn,1),be(q.uGaze,new Ye(.35,0)),be(y.uExp,1.05),be(y.uKey,new Qe(1.05,1.02,.98)),be(y.uBack,new Qe(.9,.88,.85)),be(y.uCurAmt,0),be(y.uCharge,0);let Ve=f.position.clone(),rt=f.scale.x;f.position.set(0,0,0),f.scale.setScalar(1),dt.position.set(0,.5,1.866),Re.forEach(gt=>gt.visible=!1);let ot=new Qe,Oe=zt.getClearAlpha();zt.getClearColor(ot),zt.setClearColor(0,0),zt.setRenderTarget(ae),zt.clear(),zt.render(d,dt);let it=new Uint8Array(B*B*4);zt.readRenderTargetPixels(ae,0,0,B,B,it),zt.setRenderTarget(null),zt.setClearColor(ot,Oe),ae.dispose(),Re.forEach(gt=>gt.visible=!0),f.position.copy(Ve),f.scale.setScalar(rt),ze.forEach(([gt,_t])=>{gt.value?.copy?gt.value.copy(_t):gt.value=_t});let He=document.createElement("canvas");He.width=He.height=B;let tn=He.getContext("2d"),mn=tn.createImageData(B,B);for(let gt=0;gt<B;gt++)for(let _t=0;_t<B;_t++){let Pt=((B-1-gt)*B+_t)*4,Cn=(gt*B+_t)*4,Hn=it[Pt+3],ni=Hn?255/Hn:0;mn.data[Cn]=it[Pt]*ni,mn.data[Cn+1]=it[Pt+1]*ni,mn.data[Cn+2]=it[Pt+2]*ni,mn.data[Cn+3]=Hn}return tn.putImageData(mn,0,0),He}let X=document.title;document.addEventListener("visibilitychange",()=>{document.title=document.hidden?Rt?"It came with you":"Come back":Rt?"It got out":X});let O=yr("main"),z=[...document.querySelectorAll(".say")],_e=[...document.querySelectorAll("nav [data-go]")],Pe=yr("#bug"),de=(B,ae,Re,dt,ze,be,Ve=1)=>{let rt=Math.max(1,Math.ceil(be*ze/.3)),ot=be/rt;for(let Oe=0;Oe<rt;Oe++)B[Re]+=((dt-B[ae])*ze*ze-2*Ve*ze*B[Re])*ot,B[ae]+=B[Re]*ot},ye={yaw:0,vyaw:0,pit:1,vpit:0,gx:0,vgx:0,gy:0,vgy:0,lid:1},Ne=3,Be={x:0,y:0,t:0},at=[[.09,.27,.95],[.62,.76,1],[1,.52,.13]],De=[[.62,.76,1.12],[.96,1,1.06],[1.12,.96,.78]],tt=(B,ae)=>{let Re=Math.min(B.length-2,Math.floor(ae)),dt=ae-Re;return B[Re].map((ze,be)=>Lt(ze,B[Re+1][be],dt))},mt={x:0,y:0,vx:0,vy:0};function ht(B,ae){j+=B,y.uTime.value=j,Je<0&&(Je=j+($t?0:.7));let Re=j-Je,dt=ct(0,.1,Re),ze=me>.9,be=ze,Ve=ct(.75,1.45,ae),rt=ct(2.35,2.95,ae),ot=sn((ae-3.05)/.95)*.8,Oe=sn((ae-4)/.85),it=ke||nt.auto&&ae>2.6;ae>4.1&&(nt.auto=!1),nt.open&&!Rt&&ae>.6&&j-nt.since>1.6&&nt.close(),bi+=((nt.open&&!Rt?1:0)-bi)*Math.min(1,B*4),ae>2.6&&ae<4.05&&it?pe=Math.min(1.02,pe+B/2.3):ae<4&&(pe=Math.max(0,pe-B*.35)),ae<2.3&&(pe=0),it&&pe>=1&&!xr&&(xr=1,_i(!1),setTimeout(()=>ve(5,$t?0:2.1),330)),ae<3.6&&!it&&pe<.5&&(xr=0);let He=sn(Math.max(ot,pe,Oe>0?1:0));y.uCharge.value=He;let tn=nt.seen&&performance.now()-nt.seen.at<2500?nt.seen:null;if(tn||nt.open&&(nt.listening||nt.speaking)&&j-ue.at>1.2){let Me=be?.21*Math.min(me,1.8):0,Ht=tn?Me+tn.x*.55:Me,Cr=tn?.1+tn.y*.3:.06;Se.x+=(Ht-Se.x)*Math.min(1,B*6),Se.y+=(Cr-Se.y)*Math.min(1,B*6)}else j-ue.at>(Ms?5:2.6)?(j>Be.t&&(Be={x:Yt(-.42,.42)*me,y:Yt(-.25,.3),t:j+Yt(1.1,3.2)}),Se.x+=(Be.x-Se.x)*Math.min(1,B*7),Se.y+=(Be.y-Se.y)*Math.min(1,B*7)):(Se.x+=(ue.x-Se.x)*Math.min(1,B*16),Se.y+=(ue.y-Se.y)*Math.min(1,B*16));let mn=Math.min(1,me*1.82),gt=Lt(1,ze?1.2:1.12,Ve)*Lt(1,1.07,rt),_t=mn*gt*(1+(zi*.035+Bi*.02+wr*.1)*($t?.4:1)),Pt=ze?Lt(-.17*Ve,.2,bi)*Math.min(me,1.8):-.03*Ve,Cn=$t?0:Math.sin(j*1.15)*.0035,Hn=$t?0:Vn*(Math.sin(j*71)+Math.sin(j*53))*.006;f.scale.setScalar(_t),f.position.set(Pt+Hn,(ze?0:-.02)-(_t-mn)*(ze?.52:.3)+Cn+(ze?0:.15*bi),0);let ni=Pt,Sr=f.position.y+.6*_t-.5;w.position.set($t?0:Se.x*.035,.5+($t?0:Se.y*.02),1.866),w.lookAt(0,.5,0);let Mr=Se.x-ni,ju=Se.y-Sr,jl=Re>1.1?1:0,as=0,Gi=0,Zu=0,Qu=0;wr=0;let Rs=nt.act,At=Rs?j-Rs.at:9;if(Rs&&At<2){let Me=Math.sin(Math.min(1,At/1.5)*Math.PI);switch(Rs.k){case"nod":Gi=At<1?Math.max(0,Math.sin(At*10))*.3:0;break;case"no":as=At<.9?Math.sin(At*13)*.16*(1-At):0;break;case"bump":Gi=At<.28?-ct(0,.28,At)*.25:At<.4?Lt(-.25,.5,ct(.28,.4,At)):.5*(1-ct(.45,1,At)),wr=At<.28?-ct(0,.28,At)*.3:At<.4?Lt(-.3,1,ct(.28,.4,At)):1-ct(.45,1,At),At>.38&&!Rs.hit&&(Rs.hit=1,Vn=1,ns.knock());break;case"shake":as=At<1.1?Math.sin(At*11.4)*.34*(1.1-At):0;break;case"left":as=-Me*.9;break;case"right":as=Me*.9;break;case"up":Gi=-Me*.3;break;case"down":Gi=Me*.42;break;case"dance":as=Math.sin(At*6.3)*.3,Gi=Math.abs(Math.sin(At*6.3))*.16;break;case"wink":Zu=ct(.1,.22,At)*(1-ct(.55,.7,At));break;case"blink":Qu=ct(.05,.15,At)*(1-ct(.3,.4,At))+ct(.5,.6,At)*(1-ct(.75,.85,At))}}let eh=jl*sn(Mr/(ze?.72:.42),-1,1),Dp=Re<1.1?1:sn(-ju*.95,-.3,.4);if(de(ye,"yaw","vyaw",$t?eh*.35:Math.sin(eh*1.5708)*.97+as,7.5,B,.9),dn.bob*=Math.exp(-B*6.5),Bi*=Math.exp(-B*2.6),zi+=((nt.open&&nt.listening?1:0)-zi)*Math.min(1,B*5),nt.speaking&&nt.open){let Me=$t?.4:1;Gi+=(dn.bob*.07+dn.look[1])*Me,as+=(Math.sin(j*1.7)*.05+dn.look[0])*Me}Gi-=Bi*.16,de(ye,"pit","vpit",Dp+Gi,Re<3.2?3.1:6.5,B,.95),de(ye,"gx","vgx",jl*sn(Mr*2.4,-1,1)*.9,21,B),de(ye,"gy","vgy",jl*sn(-ju*2.4,-1,1),21,B),j>Ne&&(Ne=j+Yt(2.2,6.5));let th=Math.max(0,1-Math.abs(Ne-j-.09)/.09),Np=1-ct(.35,1.9,Re);q.uYaw.value=sn(ye.yaw,-1,1),q.uPit.value=sn(ye.pit,-.32,1),q.uGaze.value.set(ye.gx,ye.gy),q.uLid.value=Math.max(th,Np*.8,Qu,0),q.uWink.value=Zu,En+=((nt.speaking?nt.loud?.()??.25+.75*Math.abs(Math.sin(j*12.7)*Math.sin(j*7.1+1)):0)-En)*Math.min(1,B*24),q.uTalk.value=$t?En*.5:En,document.documentElement.style.setProperty("--say",En.toFixed(2));let Up=Re<1.3?Math.sin(Re*47)*Math.sin(Re*31)>-.15?1:.15:1;q.uEyeOn.value=dt*Up*Lt(.8,1.1,He)*(1+Bi*.9+zi*.18+En*.25);let Fp=Math.max(ct(.8,1.6,ae),ct(0,.55,He)+1*(He>0?1:0)*ct(0,.1,He)),nh=sn(Fp+0,0,2);y.uBack.value.setRGB(...tt(at,nh)),y.uKey.value.setRGB(...tt(De,nh));let Zl=sn(He*1.6);if(y.uEye.value.setRGB(Lt(.62,1.05,Zl),Lt(.86,.66,Zl),Lt(1.1,.2,Zl)),Oi+=((nt.tint?1:0)-Oi)*Math.min(1,B*5),nt.tint)for(let Me=0;Me<3;Me++)x[Me]+=(nt.tint[Me]-x[Me])*Math.min(1,B*6);{let Me=y.uEye.value;Me.setRGB(Lt(Me.r,x[0],Oi),Lt(Me.g,x[1],Oi),Lt(Me.b,x[2],Oi))}Cs+=((nt.flood?1:0)-Cs)*Math.min(1,B*5),nt.pop*=Math.exp(-B*7),y.uExp.value=En*.1+Lt(.2,Lt(.74,.95,Ve),ct(.5,2.6,Re)),A.uPow.value=Lt(.12,Lt(.8,.62,Ve)+He*.35,ct(.3,2.4,Re))*(1+Hn*20),A.uC.value.set(ni*.8+Math.sin(j*.3)*.08,Sr+.02),y.uCur.value.set(Se.x,Se.y+.5),y.uCurAmt.value=.5*ct(1.4,2.6,Re);let Ql=(ze?.6:.37)*Math.min(1,mn*1.05),ih=ze?.29*Math.min(me,1.8):me*.25,ec=ze?-.03:-.165,Dn=j-je,Op=Dn<.62?Dn<.22?-ct(0,.22,Dn)*.6:Dn<.3?Lt(-.6,1,ct(.22,.3,Dn)):1-ct(.3,.62,Dn):0;Dn>.29&&Dn<.6&&!Ot&&(Ot=1,Vn=1,ns.knock());let Bp=ct(.97,1.03,pe)*(1-ct(0,.5,Oe)),sh=1-rt,zp=ih+sn(Se.x-ih,-.17,.17)*sh*(ze?1:.5)+($t?0:Math.sin(j*.9)*.004),Gp=ec+sn(Se.y-ec,-.15,.2)*sh*.9+($t?0:Math.cos(j*1.2)*.004);de(Ee,"x","vx",zp,7,B,.8),de(Ee,"y","vy",Lt(-1,Gp,Ve),7,B,.85);let Vp=-(ze?me*.5-.19:me),Hp=ec-.05+sn(Se.y,-.2,.2)*.22;de(Ke,"x","vx",Vp+sn(Se.x+.5,-.1,.1)*.3,5,B,.85),de(Ke,"y","vy",Lt(-1,Hp,ct(1.05,1.7,ae)),5,B,.85),Ee.push=Math.max(Op,Bp);let rh=Ql*(1+Ee.push*.16+He*.04);Ee.m.scale.set(rh,rh,1),Ee.m.position.set(Ee.x+Hn,Ee.y+.5,.12),Ee.m.rotation.z=sn(-Ee.vx*.22,-.28,.28)-.03,Ee.u.uFist.value=Math.max(Dn<.62?ct(0,.16,Dn)*(1-ct(.4,.62,Dn)):0,ct(.86,.97,pe)*(1-ct(.3,.6,Oe))),Ee.u.uAlpha.value=ct(.7,1,ae)*(1-bi),Ee.u.uDim.value=1.05,Ke.m.scale.set(-Ql*.96,Ql*.96,1),Ke.m.position.set(Ke.x+Hn,Ke.y+.5,.12),Ke.m.rotation.z=.09+sn(-Ke.vx*.2,-.2,.2),Ke.m.visible=ze,Ke.u.uAlpha.value=ct(1,1.3,ae)*(1-bi),Ke.u.uDim.value=.9,Is+=((nt.listening?nt.mic?.()??0:0)-Is)*Math.min(1,B*18),E.uOn.value=Math.max(bi,0)*dt,S.visible=E.uOn.value>.01,E.uHear.value=zi,E.uTalk.value=En,E.uMic.value=Is;{let Me=nt.speaking?1:0;Fi+=(Me-Fi)*Math.min(1,B*6),E.uCol.value.setRGB(Lt(.42,1,Fi),Lt(.7,.62,Fi),Lt(1.05,.2,Fi))}S.position.set(ni*.92,f.position.y+.6*_t,-.3),S.scale.setScalar((ze?1.16:.74)*(1+zi*.02+Bi*.05));let tc=1.866/(1.866-.12),Tr=(Ee.m.position.x-w.position.x)*tc+w.position.x,Ar=Ee.m.position.y*tc-.5*tc;y.uPalm.value.set(Ee.m.position.x,Ee.m.position.y),K.uPalm2.value.set(Tr,Ar),Oe||K.uHit.value.set(Tr,Ar),K.uFlood.value=Cs;for(let[Me,Ht]of[[K.uE1,-138],[K.uE2,139]])Me.value.set(f.position.x+(Ht/1449+ye.yaw*.085)*_t,f.position.y+(.609-ye.pit*.11)*_t-.5);Rt&&K.uE1.value.set(0,0),K.uTouch.value=Ve*(.6+Ee.push),cn.style.transform=`translate3d(${(Tr/me+.5)*J}px,${(.5-Ar)*ce}px,0) translate(-50%,-50%)`,cn.style.setProperty("--h",sn(pe)),cn.classList.toggle("live",ae>2.55&&ae<4);let ah=it?pe<.4?"Feeling you":pe<.8?"Don't let go":"Now":pe>.04?"Come back":"Hold";As.textContent!==ah&&(As.textContent=ah),Math.floor(He*7)>Math.floor(Ts*7)&&He>.1&&(Vn=Math.max(Vn,.55),ns.crack(.5+He*.5),$t||oe(Tr,Ar+.5,7,.7)),Ts=He,Vn*=Math.exp(-B*6),K.uCrack.value=Math.max(ct(.04,1,He)*.95,Oe>0?1:0)+(Dn>.3&&ae<2.75,0),K.uShatter.value=Oe,L.value=$t?0:nt.pop*.5+ct(0,.03,Oe)*(1-ct(.04,.3,Oe)),te.uFlash.value=L.value*.5,te.uOn.value=ct(.02,.35,Oe),te.uPar.value.set(Se.x*-.6,Se.y*-.6),V.visible=Oe<.995;let oh=Oe>.12;oh!==Rt&&(Rt=oh,vr.classList.toggle("out",Rt),document.title=Rt?"It got out":X,Rt&&(ns.shatter(),mt.x=(Tr/me+.5)*J,mt.y=(.5-Ar)*ce,mt.vx=mt.vy=0,navigator.vibrate&&navigator.vibrate([30,40,60])));let lh=ht.set?$t?1:2:90,Ta=ht.set?Math.min(B,.033)/lh:1/60;ht.set=1;for(let Me of jt){let Ht=He>Me.cut;if(Ht&&!Me.loose){Me.loose=!0;let Zt=Me.p[Fe-1];Zt.px=Zt.x-Yt(-.03,.03),Zt.py=Zt.y-.02,$t||(oe(Zt.x,Zt.y,14,.8),Vn=Math.max(Vn,.4))}!Ht&&Me.loose&&He<Me.cut-.1&&(Me.loose=!1);for(let Zt=0;Zt<lh;Zt++){for(let fn of Me.p){let pn=(fn.x-fn.px)*.985,Mi=(fn.y-fn.py)*.985;fn.px=fn.x,fn.py=fn.y,fn.x+=pn+Math.sin(j*.7+Me.ph+fn.y*3)*.02*Ta*Ta,fn.y+=Mi-1.6*Ta*Ta}let wi=f.position.x+Me.end[0]*_t+ye.yaw*.03,Si=f.position.y+Me.end[1]*_t;for(let fn=0;fn<9;fn++){if(Me.p[0].x=Me.top*Math.max(.75,me*.62)+Pt*.4,Me.p[0].y=1.25,!Me.loose){let pn=Me.p[Fe-1];pn.x+=(wi-pn.x)*.6,pn.y+=(Si-pn.y)*.6}for(let pn=1;pn<Fe;pn++){let Mi=Me.p[pn-1],os=Me.p[pn],Ps=os.x-Mi.x,Ls=os.y-Mi.y,Ir=Math.hypot(Ps,Ls)||1e-5,Wn=(Ir-Me.len)/Ir*.5;pn>1&&(Mi.x+=Ps*Wn,Mi.y+=Ls*Wn),os.x-=Ps*Wn,os.y-=Ls*Wn}}}let Cr=jt.indexOf(Me)*Fe;for(let Zt=0;Zt<Fe;Zt++){let wi=Me.p[Math.min(Fe-1,Zt+1)],Si=Me.p[Math.max(0,Zt-1)],fn=Me.p[Zt],pn={x:(Si.x+wi.x+fn.x*2)/4,y:(Si.y+wi.y+fn.y*2)/4},Mi=wi.x-Si.x,os=wi.y-Si.y,Ps=Math.hypot(Mi,os)||1,Ls=-os/Ps*Me.w,Ir=Mi/Ps*Me.w,Wn=(Cr+Zt)*6;vt[Wn]=pn.x-Ls,vt[Wn+1]=pn.y-Ir,vt[Wn+2]=-.05,vt[Wn+3]=pn.x+Ls,vt[Wn+4]=pn.y+Ir,vt[Wn+5]=-.05}if(Me.loose&&!$t&&Math.random()<B*1.4){let Zt=Me.p[Fe-1];oe(Zt.x,Zt.y,5,.5)}}It.attributes.position.needsUpdate=!0;for(let Me=0;Me<Vt;Me++)D[Me]>0&&(D[Me]-=B*1.3,xt[Me*2+1]-=B*1.7,Jt[Me*3]+=xt[Me*2]*B,Jt[Me*3+1]+=xt[Me*2+1]*B);if(Rt&&!$t&&Math.random()<B*5){let Me=[[-.23,.55],[-.17,.64],[.09,.6],[.2,.52]][Math.floor(Yt(4))],Ht=me<1?.8:Math.max(1,me/1.7778);oe(Me[0]*Ht,(Me[1]-.5)*Ht+.5+(me<1?.1:0),6,.5)}Ft.attributes.position.needsUpdate=Ft.attributes.life.needsUpdate=Ft.attributes.size.needsUpdate=!0;let Er=ae<.85?0:ae<2.35?1:ae<4.05?2:ae>4.62?3:-1,Aa=nt.open||Er===0&&Re<2||Er===1&&ae<1.1||Er===2&&ae<2.6?-1:Er;ht.s!==Aa&&(ht.s=Aa,z.forEach((Me,Ht)=>{Me.classList.toggle("in",Ht===Aa),Me.inert=Ht!==Aa}));let nc=ae>4.12?3:Math.max(Er,0);if(ht.l!==nc&&(ht.l=nc,_e.forEach((Me,Ht)=>Ht===nc?Me.setAttribute("aria-current","step"):Me.removeAttribute("aria-current"))),!$t&&Ms&&(O.style.transform=`translate3d(${(-Se.x*16).toFixed(1)}px,${(Se.y*11).toFixed(1)}px,0)`),Rt){let Me=!Ms&&j-ue.at>1.6,Ht=Me?(Se.x/me+.5)*J:ue.cx??J/2,Cr=Me?(.5-Se.y)*ce:ue.cy??ce/2;de(mt,"x","vx",Ht,13,B,.62),de(mt,"y","vy",Cr,13,B,.62);let Zt=Math.hypot(mt.vx,mt.vy),wi=Math.atan2(mt.vy,mt.vx),Si=$t?0:sn(Zt/4200,0,.4);Pe.style.transform=`translate3d(${mt.x}px,${mt.y}px,0) rotate(${wi}rad) scale(${1+Si},${1-Si}) rotate(${-wi}rad)`,Pe.classList.toggle("blink",th>.3)}else Ms&&(Pe.style.transform=`translate3d(${ue.cx??-99}px,${ue.cy??-99}px,0)`);if(Oe<.995&&(ge.visible=!0,zt.setRenderTarget(se),zt.clear(),zt.render(d,w),zt.setRenderTarget(null)),zt.clear(),Oe>0&&(zt.render(v,w),Oe>=.5)){let Me=d.children.filter(Ht=>Ht!==ge&&Ht.visible);Me.forEach(Ht=>Ht.visible=!1),zt.render(d,w),Me.forEach(Ht=>Ht.visible=!0)}V.visible&&zt.render(b,w)}let Mt=0,en=0,Le=0,un=!0;location.hash==="#step"&&(window.robot={step:ht,ptr:ue,g:ye,setNow:(B,ae)=>{ue.x=B,ue.y=ae,ue.at=j,ue.cx=(B/me+.5)*J,ue.cy=(.5-ae)*ce},grab:_i,tap:br,get now(){return j}},un=!1),Lp(nt),window.robot&&(window.robot.R=nt),vr.classList.add("ready");function yt(B){let ae=Math.min(.05,(B-Mt)/1e3||.016);Mt=B,he?.raf(B),B>4e3&&Le++<400&&(en+=ae>.026?1:0,Le%80===0&&(en>45&&C>.8&&(C=Math.max(.75,C*.8),re()),en=0)),document.hidden||ht(ae,scrollY/innerHeight),requestAnimationFrame(yt)}un&&requestAnimationFrame(yt)}})();
/*! For license information please see main.js.LEGAL.txt */
