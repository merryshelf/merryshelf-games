/* Little Light Village. Uses three.js r188, MIT licence: /christmas/credits.txt */
var j0=Object.defineProperty;var tg=(n,t)=>{for(var e in t)j0(n,e,{get:t[e],enumerable:!0})};var Gd=0,Au=1,kd=2;var zo=1,Vd=2,Ca=3,bs=0,ti=1,yi=2,Nr=0,Ra=1,Eu=2,Cu=3,Ru=4,Ys=5;var Fr=100,Hd=101,Wd=102,Xd=103,qd=104,Yd=200,Di=201,Zd=202,Kd=203,Iu=204,Ia=205,Jd=206,$d=207,Qd=208,jd=209,tp=210,ep=211,np=212,ip=213,sp=214,ql=0,Yl=1,Zl=2,sr=3,Kl=4,Jl=5,$l=6,Ql=7,Pu=0,rp=1,ap=2,ws=0,Lu=1,Du=2,Nu=3,Fu=4,Uu=5,Ou=6,Bu=7;var zu=300,Zs=301,ur=302,Go=303,ko=304,xa=1e3,ms=1001,jl=1002,yn=1003,Tc=1004;var Gu=1005;var Pn=1006,op=1007;var Ks=1008;var hi=1009,ku=1010,Vu=1011,Pa=1012,Ac=1013,Mi=1014,Ni=1015,ui=1016,Ec=1017,Cc=1018,Ur=1020,Hu=35902,Wu=35899,Xu=1021,qu=1022,Si=1023,xs=1026,Ts=1027,Rc=1028,Ic=1029,fr=1030,Pc=1031;var Lc=1033,Vo=33776,Ho=33777,Wo=33778,Xo=33779,Dc=35840,Nc=35841,Fc=35842,Uc=35843,Oc=36196,Bc=37492,zc=37496,Gc=37488,kc=37489,qo=37490,Vc=37491,Hc=37808,Wc=37809,Xc=37810,qc=37811,Yc=37812,Zc=37813,Kc=37814,Jc=37815,$c=37816,Qc=37817,jc=37818,th=37819,eh=37820,nh=37821,ih=36492,sh=36494,rh=36495,ah=36283,oh=36284,Yo=36285,lh=36286;var lo=2300,tc=2301,Wl=2302,gu=2303,xu=2400,_u=2401,vu=2402;var lp=3200;var Yu=0,cp=1,Js="",Ri="srgb",co="srgb-linear",ho="linear",en="srgb";var Xl=7680;var hp=519,up=512,fp=513,dp=514,Zu=515,pp=516,mp=517,Ku=518,Ju=519,gp=35044;var $u="300 es",Vi=2e3,uo=2001;function eg(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var ng={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(ng.Float16Array=Float16Array);function ig(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function fo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xp(){let n=fo("canvas");return n.style.display="block",n}var ad={},_a=null;function Qu(...n){let t="THREE."+n.shift();_a?_a("log",t,...n):console.log(t,...n)}function _p(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function xe(...n){n=_p(n);let t="THREE."+n.shift();if(_a)_a("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function pe(...n){n=_p(n);let t="THREE."+n.shift();if(_a)_a("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function gs(...n){let t=n.join(" ");t in ad||(ad[t]=!0,xe(...n))}function vp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var yp={[ql]:ql,[Zl]:$l,[Kl]:Kl,[sr]:Jl,[Yl]:Yl,[$l]:Zl,[Ql]:Ql,[Jl]:sr},_s=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ni=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Wh=Math.PI/180,ec=180/Math.PI;function La(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ni[n&255]+ni[n>>8&255]+ni[n>>16&255]+ni[n>>24&255]+"-"+ni[t&255]+ni[t>>8&255]+"-"+ni[t>>16&15|64]+ni[t>>24&255]+"-"+ni[e&63|128]+ni[e>>8&255]+"-"+ni[e>>16&255]+ni[e>>24&255]+ni[i&255]+ni[i>>8&255]+ni[i>>16&255]+ni[i>>24&255]).toLowerCase()}function Le(n,t,e){return Math.max(t,Math.min(e,n))}function sg(n,t){return(n%t+t)%t}function Xh(n,t,e){return(1-e)*n+e*t}function ch(n){return Math.pow(2,Math.floor(Math.log2(n)))}function ju(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function rg(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function ag(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=ju(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var yt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Hi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,l){let o=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[a+0],d=r[a+1],x=r[a+2],y=r[a+3];if(f!==y||o!==u||c!==d||h!==x){let g=o*u+c*d+h*x+f*y;g<0&&(u=-u,d=-d,x=-x,y=-y,g=-g);let m=1-l;if(g<.9995){let _=Math.acos(g),A=Math.sin(_);m=Math.sin(m*_)/A,l=Math.sin(l*_)/A,o=o*m+u*l,c=c*m+d*l,h=h*m+x*l,f=f*m+y*l}else{o=o*m+u*l,c=c*m+d*l,h=h*m+x*l,f=f*m+y*l;let _=1/Math.sqrt(o*o+c*c+h*h+f*f);o*=_,c*=_,h*=_,f*=_}}t[e]=o,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let l=i[s],o=i[s+1],c=i[s+2],h=i[s+3],f=r[a],u=r[a+1],d=r[a+2],x=r[a+3];return t[e]=l*x+h*f+o*d-c*u,t[e+1]=o*x+h*u+c*f-l*d,t[e+2]=c*x+h*d+l*u-o*f,t[e+3]=h*x-l*f-o*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,l=Math.cos,o=Math.sin,c=l(i/2),h=l(s/2),f=l(r/2),u=o(i/2),d=o(s/2),x=o(r/2);switch(a){case"XYZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"YXZ":this._x=u*h*f+c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"ZXY":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f-u*d*x;break;case"ZYX":this._x=u*h*f-c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f+u*d*x;break;case"YZX":this._x=u*h*f+c*d*x,this._y=c*d*f+u*h*x,this._z=c*h*x-u*d*f,this._w=c*h*f-u*d*x;break;case"XZY":this._x=u*h*f-c*d*x,this._y=c*d*f-u*h*x,this._z=c*h*x+u*d*f,this._w=c*h*f+u*d*x;break;default:xe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],l=e[5],o=e[9],c=e[2],h=e[6],f=e[10],u=i+l+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-o)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>l&&i>f){let d=2*Math.sqrt(1+i-l-f);this._w=(h-o)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(l>f){let d=2*Math.sqrt(1+l-i-f);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(o+h)/d}else{let d=2*Math.sqrt(1+f-i-l);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(o+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Le(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=e._x,o=e._y,c=e._z,h=e._w;return this._x=i*h+a*l+s*c-r*o,this._y=s*h+a*o+r*l-i*c,this._z=r*h+a*c+i*o-s*l,this._w=a*h-i*l-s*o-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,s=-s,r=-r,a=-a,l=-l);let o=1-e;if(l<.9995){let c=Math.acos(l),h=Math.sin(c);o=Math.sin(o*c)/h,e=Math.sin(e*c)/h,this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this._onChangeCallback()}else this._x=this._x*o+i*e,this._y=this._y*o+s*e,this._z=this._z*o+r*e,this._w=this._w*o+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(od.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(od.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,l=t.z,o=t.w,c=2*(a*s-l*i),h=2*(l*e-r*s),f=2*(r*i-a*e);return this.x=e+o*c+a*f-l*h,this.y=i+o*h+l*c-r*f,this.z=s+o*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,l=e.y,o=e.z;return this.x=s*o-r*l,this.y=r*a-i*o,this.z=i*l-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qh.copy(this).projectOnVector(t),this.sub(qh)}reflect(t){return this.sub(qh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Le(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qh=new z,od=new Hi,_e=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,l,o,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c)}set(t,e,i,s,r,a,l,o,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=o,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[3],o=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],x=i[8],y=s[0],g=s[3],m=s[6],_=s[1],A=s[4],M=s[7],I=s[2],b=s[5],p=s[8];return r[0]=a*y+l*_+o*I,r[3]=a*g+l*A+o*b,r[6]=a*m+l*M+o*p,r[1]=c*y+h*_+f*I,r[4]=c*g+h*A+f*b,r[7]=c*m+h*M+f*p,r[2]=u*y+d*_+x*I,r[5]=u*g+d*A+x*b,r[8]=u*m+d*M+x*p,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8];return e*a*h-e*l*c-i*r*h+i*l*o+s*r*c-s*a*o}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=h*a-l*c,u=l*o-h*r,d=c*r-a*o,x=e*f+i*u+s*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return t[0]=f*y,t[1]=(s*c-h*i)*y,t[2]=(l*i-s*a)*y,t[3]=u*y,t[4]=(h*e-s*o)*y,t[5]=(s*r-l*e)*y,t[6]=d*y,t[7]=(i*o-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,l){let o=Math.cos(r),c=Math.sin(r);return this.set(i*o,i*c,-i*(o*a+c*l)+a+t,-s*c,s*o,-s*(-c*a+o*l)+l+e,0,0,1),this}scale(t,e){return gs("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Yh.makeScale(t,e)),this}rotate(t){return gs("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Yh.makeRotation(-t)),this}translate(t,e){return gs("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Yh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Yh=new _e,ld=new _e().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),cd=new _e().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function og(){let n={enabled:!0,workingColorSpace:co,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===en&&(s.r=Vs(s.r),s.g=Vs(s.g),s.b=Vs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===en&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Js?ho:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[co]:{primaries:t,whitePoint:i,transfer:ho,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ri},outputColorSpaceConfig:{drawingBufferColorSpace:Ri}},[Ri]:{primaries:t,whitePoint:i,transfer:en,toXYZ:ld,fromXYZ:cd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ri}}}),n}var ke=og();function Vs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{na===void 0&&(na=fo("canvas")),na.width=t.width,na.height=t.height;let s=na.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=na}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=fo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Vs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Vs(e[i]/255)*255):e[i]=Vs(e[i]);return{data:e,width:t.width,height:t.height}}else return xe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},lg=0,va=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lg++}),this.uuid=La(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,l=s.length;a<l;a++)s[a].isDataTexture?r.push(Zh(s[a].image)):r.push(Zh(s[a]))}else r=Zh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Zh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(xe("Texture: Unable to serialize Texture."),{})}var cg=0,Kh=new z,_i=class n extends _s{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ms,s=ms,r=Pn,a=Ks,l=Si,o=hi,c=n.DEFAULT_ANISOTROPY,h=Js){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cg++}),this.uuid=La(),this.name="",this.source=new va(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=o,this.offset=new yt(0,0),this.repeat=new yt(1,1),this.center=new yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new _e,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Kh).x}get height(){return this.source.getSize(Kh).y}get depth(){return this.source.getSize(Kh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){xe(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case xa:t.x=t.x-Math.floor(t.x);break;case ms:t.x=t.x<0?0:1;break;case jl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case xa:t.y=t.y-Math.floor(t.y);break;case ms:t.y=t.y<0?0:1;break;case jl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};_i.DEFAULT_IMAGE=null;_i.DEFAULT_MAPPING=zu;_i.DEFAULT_ANISOTROPY=1;var nn=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Le(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,o=t.elements,c=o[0],h=o[4],f=o[8],u=o[1],d=o[5],x=o[9],y=o[2],g=o[6],m=o[10];if(Math.abs(h-u)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let A=(c+1)/2,M=(d+1)/2,I=(m+1)/2,b=(h+u)/4,p=(f+y)/4,v=(x+g)/4;return A>M&&A>I?A<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(A),s=b/i,r=p/i):M>I?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=b/s,r=v/s):I<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(I),i=p/r,s=v/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-x)/_,this.y=(f-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Le(this.x,t.x,e.x),this.y=Le(this.y,t.y,e.y),this.z=Le(this.z,t.z,e.z),this.w=Le(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Le(this.x,t,e),this.y=Le(this.y,t,e),this.z=Le(this.z,t,e),this.w=Le(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Le(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ic=class extends _s{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Pn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new nn(0,0,t,e),this.scissorTest=!1,this.viewport=new nn(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new _i({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Pn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let l=this.textures[r],o=l.images?l.images[0]:l.image;o.width=t,o.height=e,o.depth=i,l.isData3DTexture!==!0&&(l.isArrayTexture=o.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new va(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},jn=class extends ic{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},po=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sc=class extends _i{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=yn,this.minFilter=yn,this.wrapR=ms,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Je=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,l,o,c,h,f,u,d,x,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,l,o,c,h,f,u,d,x,y,g)}set(t,e,i,s,r,a,l,o,c,h,f,u,d,x,y,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=l,m[13]=o,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=x,m[11]=y,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ia.setFromMatrixColumn(t,0).length(),r=1/ia.setFromMatrixColumn(t,1).length(),a=1/ia.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),l=Math.sin(i),o=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,d=a*f,x=l*h,y=l*f;e[0]=o*h,e[4]=-o*f,e[8]=c,e[1]=d+x*c,e[5]=u-y*c,e[9]=-l*o,e[2]=y-u*c,e[6]=x+d*c,e[10]=a*o}else if(t.order==="YXZ"){let u=o*h,d=o*f,x=c*h,y=c*f;e[0]=u+y*l,e[4]=x*l-d,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-l,e[2]=d*l-x,e[6]=y+u*l,e[10]=a*o}else if(t.order==="ZXY"){let u=o*h,d=o*f,x=c*h,y=c*f;e[0]=u-y*l,e[4]=-a*f,e[8]=x+d*l,e[1]=d+x*l,e[5]=a*h,e[9]=y-u*l,e[2]=-a*c,e[6]=l,e[10]=a*o}else if(t.order==="ZYX"){let u=a*h,d=a*f,x=l*h,y=l*f;e[0]=o*h,e[4]=x*c-d,e[8]=u*c+y,e[1]=o*f,e[5]=y*c+u,e[9]=d*c-x,e[2]=-c,e[6]=l*o,e[10]=a*o}else if(t.order==="YZX"){let u=a*o,d=a*c,x=l*o,y=l*c;e[0]=o*h,e[4]=y-u*f,e[8]=x*f+d,e[1]=f,e[5]=a*h,e[9]=-l*h,e[2]=-c*h,e[6]=d*f+x,e[10]=u-y*f}else if(t.order==="XZY"){let u=a*o,d=a*c,x=l*o,y=l*c;e[0]=o*h,e[4]=-f,e[8]=c*h,e[1]=u*f+y,e[5]=a*h,e[9]=d*f-x,e[2]=x*f-d,e[6]=l*h,e[10]=y*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hg,t,ug)}lookAt(t,e,i){let s=this.elements;return Ei.subVectors(t,e),Ei.lengthSq()===0&&(Ei.z=1),Ei.normalize(),tr.crossVectors(i,Ei),tr.lengthSq()===0&&(Math.abs(i.z)===1?Ei.x+=1e-4:Ei.z+=1e-4,Ei.normalize(),tr.crossVectors(i,Ei)),tr.normalize(),gl.crossVectors(Ei,tr),s[0]=tr.x,s[4]=gl.x,s[8]=Ei.x,s[1]=tr.y,s[5]=gl.y,s[9]=Ei.y,s[2]=tr.z,s[6]=gl.z,s[10]=Ei.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],l=i[4],o=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],x=i[2],y=i[6],g=i[10],m=i[14],_=i[3],A=i[7],M=i[11],I=i[15],b=s[0],p=s[4],v=s[8],E=s[12],w=s[1],L=s[5],U=s[9],D=s[13],F=s[2],X=s[6],K=s[10],H=s[14],tt=s[3],k=s[7],et=s[11],nt=s[15];return r[0]=a*b+l*w+o*F+c*tt,r[4]=a*p+l*L+o*X+c*k,r[8]=a*v+l*U+o*K+c*et,r[12]=a*E+l*D+o*H+c*nt,r[1]=h*b+f*w+u*F+d*tt,r[5]=h*p+f*L+u*X+d*k,r[9]=h*v+f*U+u*K+d*et,r[13]=h*E+f*D+u*H+d*nt,r[2]=x*b+y*w+g*F+m*tt,r[6]=x*p+y*L+g*X+m*k,r[10]=x*v+y*U+g*K+m*et,r[14]=x*E+y*D+g*H+m*nt,r[3]=_*b+A*w+M*F+I*tt,r[7]=_*p+A*L+M*X+I*k,r[11]=_*v+A*U+M*K+I*et,r[15]=_*E+A*D+M*H+I*nt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],l=t[5],o=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],x=t[3],y=t[7],g=t[11],m=t[15],_=o*d-c*u,A=l*d-c*f,M=l*u-o*f,I=a*d-c*h,b=a*u-o*h,p=a*f-l*h;return e*(y*_-g*A+m*M)-i*(x*_-g*I+m*b)+s*(x*A-y*I+m*p)-r*(x*M-y*b+g*p)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],l=t[9],o=t[2],c=t[6],h=t[10];return e*(a*h-l*c)-i*(r*h-l*o)+s*(r*c-a*o)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],l=t[5],o=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],x=t[12],y=t[13],g=t[14],m=t[15],_=e*l-i*a,A=e*o-s*a,M=e*c-r*a,I=i*o-s*l,b=i*c-r*l,p=s*c-r*o,v=h*y-f*x,E=h*g-u*x,w=h*m-d*x,L=f*g-u*y,U=f*m-d*y,D=u*m-d*g,F=_*D-A*U+M*L+I*w-b*E+p*v;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let X=1/F;return t[0]=(l*D-o*U+c*L)*X,t[1]=(s*U-i*D-r*L)*X,t[2]=(y*p-g*b+m*I)*X,t[3]=(u*b-f*p-d*I)*X,t[4]=(o*w-a*D-c*E)*X,t[5]=(e*D-s*w+r*E)*X,t[6]=(g*M-x*p-m*A)*X,t[7]=(h*p-u*M+d*A)*X,t[8]=(a*U-l*w+c*v)*X,t[9]=(i*w-e*U-r*v)*X,t[10]=(x*b-y*M+m*_)*X,t[11]=(f*M-h*b-d*_)*X,t[12]=(l*E-a*L-o*v)*X,t[13]=(e*L-i*E+s*v)*X,t[14]=(y*A-x*I-g*_)*X,t[15]=(h*I-f*A+u*_)*X,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,l=t.y,o=t.z,c=r*a,h=r*l;return this.set(c*a+i,c*l-s*o,c*o+s*l,0,c*l+s*o,h*l+i,h*o-s*a,0,c*o-s*l,h*o+s*a,r*o*o+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,l=e._z,o=e._w,c=r+r,h=a+a,f=l+l,u=r*c,d=r*h,x=r*f,y=a*h,g=a*f,m=l*f,_=o*c,A=o*h,M=o*f,I=i.x,b=i.y,p=i.z;return s[0]=(1-(y+m))*I,s[1]=(d+M)*I,s[2]=(x-A)*I,s[3]=0,s[4]=(d-M)*b,s[5]=(1-(u+m))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(x+A)*p,s[9]=(g-_)*p,s[10]=(1-(u+y))*p,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ia.set(s[0],s[1],s[2]).length(),l=ia.set(s[4],s[5],s[6]).length(),o=ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),$i.copy(this);let c=1/a,h=1/l,f=1/o;return $i.elements[0]*=c,$i.elements[1]*=c,$i.elements[2]*=c,$i.elements[4]*=h,$i.elements[5]*=h,$i.elements[6]*=h,$i.elements[8]*=f,$i.elements[9]*=f,$i.elements[10]*=f,e.setFromRotationMatrix($i),i.x=a,i.y=l,i.z=o,this}makePerspective(t,e,i,s,r,a,l=Vi,o=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),x,y;if(o)x=r/(a-r),y=a*r/(a-r);else if(l===Vi)x=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(l===uo)x=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,l=Vi,o=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),x,y;if(o)x=1/(a-r),y=a/(a-r);else if(l===Vi)x=-2/(a-r),y=-(a+r)/(a-r);else if(l===uo)x=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},ia=new z,$i=new Je,hg=new z(0,0,0),ug=new z(1,1,1),tr=new z,gl=new z,Ei=new z,hd=new Je,ud=new Hi,vs=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],l=s[8],o=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Le(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Le(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,d),this._z=Math.atan2(o,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Le(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(o,r));break;case"ZYX":this._y=Math.asin(-Le(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(o,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Le(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(l,d));break;case"XZY":this._z=Math.asin(-Le(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:xe("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ud.setFromEuler(this),this.setFromQuaternion(ud,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};vs.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fg=0,fd=new z,sa=new Hi,Us=new Je,xl=new z,ja=new z,dg=new z,pg=new Hi,dd=new z(1,0,0),pd=new z(0,1,0),md=new z(0,0,1),gd={type:"added"},mg={type:"removed"},ra={type:"childadded",child:null},Jh={type:"childremoved",child:null},$h=!0,Qh=!0,Ii=class n extends _s{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fg++}),this.uuid=La(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new vs,i=new Hi,s=new z(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Je},normalMatrix:{value:new _e}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=$h,this.matrixWorldAutoUpdate=Qh,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.multiply(sa),this}rotateOnWorldAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.premultiply(sa),this}rotateX(t){return this.rotateOnAxis(dd,t)}rotateY(t){return this.rotateOnAxis(pd,t)}rotateZ(t){return this.rotateOnAxis(md,t)}translateOnAxis(t,e){return fd.copy(t).applyQuaternion(this.quaternion),this.position.add(fd.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dd,t)}translateY(t){return this.translateOnAxis(pd,t)}translateZ(t){return this.translateOnAxis(md,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Us.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xl.copy(t):xl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ja.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Us.lookAt(ja,xl,this.up):Us.lookAt(xl,ja,this.up),this.quaternion.setFromRotationMatrix(Us),s&&(Us.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(Us),this.quaternion.premultiply(sa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(pe("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gd),ra.child=t,this.dispatchEvent(ra),ra.child=null):pe("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(mg),Jh.child=t,this.dispatchEvent(Jh),Jh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Us.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Us.multiply(t.parent.matrixWorld)),t.applyMatrix4(Us),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gd),ra.child=t,this.dispatchEvent(ra),ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,t,dg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ja,pg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,l=r.length;a<l;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,o){return l[o.uuid]===void 0&&(l[o.uuid]=o.toJSON(t)),o.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let o=l.shapes;if(Array.isArray(o))for(let c=0,h=o.length;c<h;c++){let f=o[c];r(t.shapes,f)}else r(t.shapes,o)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let o=0,c=this.material.length;o<c;o++)l.push(r(t.materials,this.material[o]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let o=this.animations[l];s.animations.push(r(t.animations,o))}}if(e){let l=a(t.geometries),o=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),d=a(t.animations),x=a(t.nodes);l.length>0&&(i.geometries=l),o.length>0&&(i.materials=o),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(l){let o=[];for(let c in l){let h=l[c];delete h.metadata,o.push(h)}return o}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h}static set DEFAULT_MATRIX_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),$h=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){gs('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Qh=t}};Ii.DEFAULT_UP=new z(0,1,0);var si=class extends Ii{constructor(){super(),this.isGroup=!0,this.type="Group"}},gg={type:"move"},Ma=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new si,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new si,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new si,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,l=this._targetRay,o=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let g=e.getJointPose(y,i),m=this._getHandJoint(c,y);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&u>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else o!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,o.eventsEnabled&&o.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(gg)))}return l!==null&&(l.visible=s!==null),o!==null&&(o.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new si;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Mp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qi={h:0,s:0,l:0},wr={h:0,s:0,l:0};function jh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ze=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ri){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ke.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=ke.workingColorSpace){return this.r=t,this.g=e,this.b=i,ke.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=ke.workingColorSpace){if(t=sg(t,1),e=Le(e,0,1),i=Le(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=jh(a,r,t+1/3),this.g=jh(a,r,t),this.b=jh(a,r,t-1/3)}return ke.colorSpaceToWorking(this,s),this}setStyle(t,e=Ri){function i(r){r!==void 0&&parseFloat(r)<1&&xe("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],l=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:xe("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);xe("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ri){let i=Mp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):xe("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Vs(t.r),this.g=Vs(t.g),this.b=Vs(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ri){return ke.workingToColorSpace(ii.copy(this),t),Math.round(Le(ii.r*255,0,255))*65536+Math.round(Le(ii.g*255,0,255))*256+Math.round(Le(ii.b*255,0,255))}getHexString(t=Ri){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ke.workingColorSpace){ke.workingToColorSpace(ii.copy(this),e);let i=ii.r,s=ii.g,r=ii.b,a=Math.max(i,s,r),l=Math.min(i,s,r),o,c,h=(l+a)/2;if(l===a)o=0,c=0;else{let f=a-l;switch(c=h<=.5?f/(a+l):f/(2-a-l),a){case i:o=(s-r)/f+(s<r?6:0);break;case s:o=(r-i)/f+2;break;case r:o=(i-s)/f+4;break}o/=6}return t.h=o,t.s=c,t.l=h,t}getRGB(t,e=ke.workingColorSpace){return ke.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=Ri){ke.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,s=ii.b;return t!==Ri?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Qi),this.setHSL(Qi.h+t,Qi.s+e,Qi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Qi),t.getHSL(wr),Qi.s===0&&(Qi.h=wr.h),wr.s===0&&(wr.h=Qi.h);let i=Xh(Qi.h,wr.h,e),s=Xh(Qi.s,wr.s,e),r=Xh(Qi.l,wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new ze;ze.NAMES=Mp;var rr=class extends Ii{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new vs,this.environmentIntensity=1,this.environmentRotation=new vs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},ji=new z,Os=new z,tu=new z,Bs=new z,aa=new z,oa=new z,xd=new z,eu=new z,nu=new z,iu=new z,su=new nn,ru=new nn,au=new nn,mo=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ji.subVectors(t,e),s.cross(ji);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ji.subVectors(s,e),Os.subVectors(i,e),tu.subVectors(t,e);let a=ji.dot(ji),l=ji.dot(Os),o=ji.dot(tu),c=Os.dot(Os),h=Os.dot(tu),f=a*c-l*l;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*o-l*h)*u,x=(a*h-l*o)*u;return r.set(1-d-x,x,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Bs)===null?!1:Bs.x>=0&&Bs.y>=0&&Bs.x+Bs.y<=1}static getInterpolation(t,e,i,s,r,a,l,o){return this.getBarycoord(t,e,i,s,Bs)===null?(o.x=0,o.y=0,"z"in o&&(o.z=0),"w"in o&&(o.w=0),null):(o.setScalar(0),o.addScaledVector(r,Bs.x),o.addScaledVector(a,Bs.y),o.addScaledVector(l,Bs.z),o)}static getInterpolatedAttribute(t,e,i,s,r,a){return su.setScalar(0),ru.setScalar(0),au.setScalar(0),su.fromBufferAttribute(t,e),ru.fromBufferAttribute(t,i),au.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(su,r.x),a.addScaledVector(ru,r.y),a.addScaledVector(au,r.z),a}static isFrontFacing(t,e,i,s){return ji.subVectors(i,e),Os.subVectors(t,e),ji.cross(Os).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ji.subVectors(this.c,this.b),Os.subVectors(this.a,this.b),ji.cross(Os).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,l;aa.subVectors(s,i),oa.subVectors(r,i),eu.subVectors(t,i);let o=aa.dot(eu),c=oa.dot(eu);if(o<=0&&c<=0)return e.copy(i);nu.subVectors(t,s);let h=aa.dot(nu),f=oa.dot(nu);if(h>=0&&f<=h)return e.copy(s);let u=o*f-h*c;if(u<=0&&o>=0&&h<=0&&o-h>0)return a=o/(o-h),e.copy(i).addScaledVector(aa,a);iu.subVectors(t,r);let d=aa.dot(iu),x=oa.dot(iu);if(x>=0&&d<=x)return e.copy(r);let y=d*c-o*x;if(y<=0&&c>=0&&x<=0)return l=c/(c-x),e.copy(i).addScaledVector(oa,l);let g=h*x-d*f;if(g<=0&&f-h>=0&&d-x>=0)return xd.subVectors(r,s),l=(f-h)/(f-h+(d-x)),e.copy(s).addScaledVector(xd,l);let m=1/(g+y+u);return a=y*m,l=u*m,e.copy(i).addScaledVector(aa,a).addScaledVector(oa,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ys=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ts.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ts.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ts.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=r.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,ts):ts.fromBufferAttribute(r,a),ts.applyMatrix4(t.matrixWorld),this.expandByPoint(ts);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),_l.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),_l.copy(i.boundingBox)),_l.applyMatrix4(t.matrixWorld),this.union(_l)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,ts),ts.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(to),vl.subVectors(this.max,to),la.subVectors(t.a,to),ca.subVectors(t.b,to),ha.subVectors(t.c,to),!ou(xg,la,ca,ha,vl)))return!1;er.subVectors(ca,la),nr.subVectors(ha,ca),Tr.subVectors(la,ha);let e=[0,-er.z,er.y,0,-nr.z,nr.y,0,-Tr.z,Tr.y,er.z,0,-er.x,nr.z,0,-nr.x,Tr.z,0,-Tr.x,-er.y,er.x,0,-nr.y,nr.x,0,-Tr.y,Tr.x,0];return ou(e,la,ca,ha,vl)?(yl.crossVectors(er,nr),e=[yl.x,yl.y,yl.z],ou(e,la,ca,ha,vl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ts).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ts).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zs[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zs[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zs[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zs[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zs[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zs[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zs[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zs[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zs),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},zs=[new z,new z,new z,new z,new z,new z,new z,new z],ts=new z,_l=new ys,la=new z,ca=new z,ha=new z,er=new z,nr=new z,Tr=new z,to=new z,vl=new z,yl=new z,Ar=new z,xg=[1,0,0,0,1,0,0,0,1];function ou(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Ar.fromArray(n,r);let l=s.x*Math.abs(Ar.x)+s.y*Math.abs(Ar.y)+s.z*Math.abs(Ar.z),o=t.dot(Ar),c=e.dot(Ar),h=i.dot(Ar);if(Math.max(-Math.max(o,c,h),Math.min(o,c,h))>l)return!1}return!0}var zn=new z,Ml=new yt,_g=0,ns=class extends _s{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=gp,this.updateRanges=[],this.gpuType=Ni,this.version=0,this._normalizationScale=t!==void 0?ju(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ml.fromBufferAttribute(this,e),Ml.applyMatrix3(t),this.setXY(e,Ml.x,Ml.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix3(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyMatrix4(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.applyNormalMatrix(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)zn.fromBufferAttribute(this,e),zn.transformDirection(t),this.setXYZ(e,zn.x,zn.y,zn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):rg(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):ag(t,this.array)}};var go=class extends ns{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var xo=class extends ns{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends ns{constructor(t,e,i){super(new Float32Array(t),e,i)}},vg=new ys,eo=new z,lu=new z,Ms=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;eo.subVectors(t,this.center);let e=eo.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(eo,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(lu.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(eo.copy(t.center).add(lu)),this.expandByPoint(eo.copy(t.center).sub(lu))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},yg=0,ki=new Je,cu=new Ii,ua=new z,Ci=new ys,no=new ys,ds=new z,Sl=new z,bl=new z,Mn=class n extends _s{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yg++}),this.uuid=La(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(eg(t)?xo:go)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new _e().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return ki.makeRotationFromQuaternion(t),this.applyMatrix4(ki),this}rotateX(t){return ki.makeRotationX(t),this.applyMatrix4(ki),this}rotateY(t){return ki.makeRotationY(t),this.applyMatrix4(ki),this}rotateZ(t){return ki.makeRotationZ(t),this.applyMatrix4(ki),this}translate(t,e,i){return ki.makeTranslation(t,e,i),this.applyMatrix4(ki),this}scale(t,e,i){return ki.makeScale(t,e,i),this.applyMatrix4(ki),this}lookAt(t){return cu.lookAt(t),cu.updateMatrix(),this.applyMatrix4(cu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&xe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ys);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ci.setFromBufferAttribute(r),this.morphTargetsRelative?(Sl.addVectors(this.boundingBox.min,Ci.min),bl.addVectors(this.boundingBox.max,Ci.max),this.boundingBox.expandByPoint(Sl),this.boundingBox.expandByPoint(bl)):(this.boundingBox.expandByPoint(Ci.min),this.boundingBox.expandByPoint(Ci.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&pe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){pe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(Ci.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let l=e[r];no.setFromBufferAttribute(l),this.morphTargetsRelative?(Sl.addVectors(Ci.min,no.min),bl.addVectors(Ci.max,no.max),Ci.expandByPoint(Sl),Ci.expandByPoint(bl)):(Ci.expandByPoint(no.min),Ci.expandByPoint(no.max))}Ci.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ds.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ds));if(e)for(let r=0,a=e.length;r<a;r++){let l=e[r],o=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)ds.fromBufferAttribute(l,c),o&&(ua.fromBufferAttribute(t,c),ds.add(ua)),s=Math.max(s,i.distanceToSquared(ds))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&pe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){pe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ns(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],o=[],c=new Uint8Array(i.count);for(let E=0;E<i.count;E++)l[E]=new z,o[E]=new z;let h=new z,f=new z,u=new z,d=new yt,x=new yt,y=new yt,g=new z,m=new z;function _(E,w,L){c[E]=c[w]=c[L]=1,h.fromBufferAttribute(i,E),f.fromBufferAttribute(i,w),u.fromBufferAttribute(i,L),d.fromBufferAttribute(r,E),x.fromBufferAttribute(r,w),y.fromBufferAttribute(r,L),f.sub(h),u.sub(h),x.sub(d),y.sub(d);let U=1/(x.x*y.y-y.x*x.y);isFinite(U)&&(g.copy(f).multiplyScalar(y.y).addScaledVector(u,-x.y).multiplyScalar(U),m.copy(u).multiplyScalar(x.x).addScaledVector(f,-y.x).multiplyScalar(U),l[E].add(g),l[w].add(g),l[L].add(g),o[E].add(m),o[w].add(m),o[L].add(m))}let A=this.groups;A.length===0&&(A=[{start:0,count:t.count}]);for(let E=0,w=A.length;E<w;++E){let L=A[E],U=L.start,D=L.count;for(let F=U,X=Math.min(t.count,U+D);F<X;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let M=new z,I=new z,b=new z,p=new z;function v(E){b.fromBufferAttribute(s,E),p.copy(b);let w=l[E];M.copy(w),M.sub(b.multiplyScalar(b.dot(w))).normalize(),M.lengthSq()===0&&(Math.abs(p.x)<.9?M.set(1,0,0):M.set(0,1,0),M.crossVectors(p,M).normalize()),I.crossVectors(p,w);let U=I.dot(o[E])<0?-1:1;a.setXYZW(E,M.x,M.y,M.z,U)}for(let E=0,w=i.count;E<w;++E)c[E]&&v(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ns(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new z,r=new z,a=new z,l=new z,o=new z,c=new z,h=new z,f=new z;if(t)for(let u=0,d=t.count;u<d;u+=3){let x=t.getX(u+0),y=t.getX(u+1),g=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),l.fromBufferAttribute(i,x),o.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),l.add(h),o.add(h),c.add(h),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ds.fromBufferAttribute(t,e),ds.normalize(),t.setXYZ(e,ds.x,ds.y,ds.z)}toNonIndexed(){function t(l,o){let c=l.array,h=l.itemSize,f=l.normalized,u=new c.constructor(o.length*h),d=0,x=0;for(let y=0,g=o.length;y<g;y++){l.isInterleavedBufferAttribute?d=o[y]*l.data.stride+l.offset:d=o[y]*h;for(let m=0;m<h;m++)u[x++]=c[d++]}return new ns(u,h,f)}if(this.index===null)return xe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let l in s){let o=s[l],c=t(o,i);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let o=[],c=r[l];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);o.push(d)}e.morphAttributes[l]=o}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,o=a.length;l<o;l++){let c=a[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let o=this.parameters;for(let c in o)o[c]!==void 0&&(t[c]=o[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let o in i){let c=i[o];t.data.attributes[o]=c.toJSON(t.data)}let s={},r=!1;for(let o in this.morphAttributes){let c=this.morphAttributes[o],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[o]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let o=t.boundingSphere;return o!==null&&(this.boundingSphere=o.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var hu=new z,Mg=new z,Sg=new _e,es=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=hu.subVectors(i,e).cross(Mg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(hu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Sg.getNormalMatrix(t),s=this.coplanarPoint(hu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},bg=0,Ir=class extends _s{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bg++}),this.uuid=La(),this.name="",this.type="Material",this.blending=Ra,this.side=bs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Iu,this.blendDst=Ia,this.blendEquation=Fr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xl,this.stencilZFail=Xl,this.stencilZPass=Xl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){xe(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){xe(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let l in r){let o=r[l];delete o.metadata,a.push(o)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ze().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new es().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Gs=new z,uu=new z,wl=new z,Tl=new z,_o=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Gs.copy(this.origin).addScaledVector(this.direction,e),Gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){uu.copy(t).add(e).multiplyScalar(.5),wl.copy(e).sub(t).normalize(),Tl.copy(this.origin).sub(uu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(wl),l=Tl.dot(this.direction),o=-Tl.dot(wl),c=Tl.lengthSq(),h=Math.abs(1-a*a),f,u,d,x;if(h>0)if(f=a*o-l,u=a*l-o,x=r*h,f>=0)if(u>=-x)if(u<=x){let y=1/h;f*=y,u*=y,d=f*(f+a*u+2*l)+u*(a*f+u+2*o)+c}else u=r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u=-r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;else u<=-x?(f=Math.max(0,-(-a*r+l)),u=f>0?-r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c):u<=x?(f=0,u=Math.min(Math.max(-r,-o),r),d=u*(u+2*o)+c):(f=Math.max(0,-(a*r+l)),u=f>0?r:Math.min(Math.max(-r,-o),r),d=-f*f+u*(u+2*o)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+l)),d=-f*f+u*(u+2*o)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(uu).addScaledVector(wl,u),d}intersectSphere(t,e){if(t.radius<0)return null;Gs.subVectors(t.center,this.origin);let i=Gs.dot(this.direction),s=Gs.dot(Gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),l=i-a,o=i+a;return o<0?null:l<0?this.at(o,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,l,o,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(l=(t.min.z-u.z)*f,o=(t.max.z-u.z)*f):(l=(t.max.z-u.z)*f,o=(t.min.z-u.z)*f),i>o||l>s)||((l>i||i!==i)&&(i=l),(o<s||s!==s)&&(s=o),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Gs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,l=this.direction,o=l.x,c=l.y,h=l.z,f=t.x-a.x,u=t.y-a.y,d=t.z-a.z,x=e.x-a.x,y=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,A=i.z-a.z,M=Math.abs(o),I=Math.abs(c),b=Math.abs(h),p,v,E,w,L,U,D,F,X,K,H,tt;if(M>=I&&M>=b?(E=o,U=f,X=x,tt=m,o>=0?(p=c,v=h,w=u,L=d,D=y,F=g,K=_,H=A):(p=h,v=c,w=d,L=u,D=g,F=y,K=A,H=_)):I>=b?(E=c,U=u,X=y,tt=_,c>=0?(p=h,v=o,w=d,L=f,D=g,F=x,K=A,H=m):(p=o,v=h,w=f,L=d,D=x,F=g,K=m,H=A)):(E=h,U=d,X=g,tt=A,h>=0?(p=o,v=c,w=f,L=u,D=x,F=y,K=m,H=_):(p=c,v=o,w=u,L=f,D=y,F=x,K=_,H=m)),E===0)return null;let k=p/E,et=v/E,nt=1/E,Vt=w-k*U,Bt=L-et*U,Q=D-k*X,Ft=F-et*X,qt=K-k*tt,te=H-et*tt,Nt=qt*Ft-te*Q,ce=Vt*te-Bt*qt,dn=Q*Bt-Ft*Vt;if(s){if(Nt<0||ce<0||dn<0)return null}else if((Nt<0||ce<0||dn<0)&&(Nt>0||ce>0||dn>0))return null;let ee=Nt+ce+dn;if(ee===0)return null;let ve=nt*(Nt*U+ce*X+dn*tt);return(ee>0?ve<0:ve>0)?null:this.at(ve/ee,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Sa=class extends Ir{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new vs,this.combine=Pu,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},_d=new Je,Er=new _o,Al=new Ms,vd=new z,El=new z,Cl=new z,Rl=new z,yd=new z,Md=new z,Sd=new z,Il=new yt,Pl=new yt,Ll=new yt,fu=new nn,Dl=new nn,bd=new z,Nl=new z,En=class extends Ii{constructor(t=new Mn,e=new Sa){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],l=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(a&&o){Dl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let f=o[c];f!==0&&(fu.fromBufferAttribute(a[c],e),l?Dl.addScaledVector(fu,f):Dl.addScaledVector(fu.sub(i),f))}i.add(Dl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Al.copy(i.boundingSphere),Al.applyMatrix4(r),Er.copy(t.ray).recast(t.near),!(Al.containsPoint(Er.origin)===!1&&(Er.intersectSphere(Al,vd)===null||Er.origin.distanceToSquared(vd)>(t.far-t.near)**2))&&(_d.copy(r).invert(),Er.copy(t.ray).applyMatrix4(_d),!(i.boundingBox!==null&&Er.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Er)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,l=r.index,o=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(l!==null)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let g=u[x],m=a[g.materialIndex],_=Math.max(g.start,d.start),A=Math.min(l.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,I=A;M<I;M+=3){let b=l.getX(M),p=l.getX(M+1),v=l.getX(M+2);s=Fl(this,m,t,i,c,h,f,b,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let g=x,m=y;g<m;g+=3){let _=l.getX(g),A=l.getX(g+1),M=l.getX(g+2);s=Fl(this,a,t,i,c,h,f,_,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(o!==void 0)if(Array.isArray(a))for(let x=0,y=u.length;x<y;x++){let g=u[x],m=a[g.materialIndex],_=Math.max(g.start,d.start),A=Math.min(o.count,Math.min(g.start+g.count,d.start+d.count));for(let M=_,I=A;M<I;M+=3){let b=M,p=M+1,v=M+2;s=Fl(this,m,t,i,c,h,f,b,p,v),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,d.start),y=Math.min(o.count,d.start+d.count);for(let g=x,m=y;g<m;g+=3){let _=g,A=g+1,M=g+2;s=Fl(this,a,t,i,c,h,f,_,A,M),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function wg(n,t,e,i,s,r,a,l){let o;if(t.side===ti?o=i.intersectTriangle(a,r,s,!0,l):o=i.intersectTriangle(s,r,a,t.side===bs,l),o===null)return null;Nl.copy(l),Nl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Nl);return c<e.near||c>e.far?null:{distance:c,point:Nl.clone(),object:n}}function Fl(n,t,e,i,s,r,a,l,o,c){n.getVertexAttribute("position",l,El),n.getVertexAttribute("position",o,Cl),n.getVertexAttribute("position",c,Rl);let h=wg(n,t,e,i,El,Cl,Rl,bd);if(h){let f=new z;mo.getBarycoord(bd,El,Cl,Rl,f),s&&(n.getVertexAttribute("uv",l,Il),n.getVertexAttribute("uv",o,Pl),n.getVertexAttribute("uv",c,Ll),h.uv=new yt().addScaledVector(Il,f.x).addScaledVector(Pl,f.y).addScaledVector(Ll,f.z)),r&&(n.getVertexAttribute("uv1",l,Il),n.getVertexAttribute("uv1",o,Pl),n.getVertexAttribute("uv1",c,Ll),h.uv1=new yt().addScaledVector(Il,f.x).addScaledVector(Pl,f.y).addScaledVector(Ll,f.z)),a&&(n.getVertexAttribute("normal",l,yd),n.getVertexAttribute("normal",o,Md),n.getVertexAttribute("normal",c,Sd),h.normal=new z().addScaledVector(yd,f.x).addScaledVector(Md,f.y).addScaledVector(Sd,f.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:l,b:o,c,normal:new z,materialIndex:0};mo.getNormal(El,Cl,Rl,u.normal),h.face=u,h.barycoord=f}return h}var Hs=class extends _i{constructor(t=null,e=1,i=1,s,r,a,l,o,c=yn,h=yn,f,u){super(null,a,l,o,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var vi=class extends ns{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},fa=new Je,wd=new Je,Ul=[],Td=new ys,Tg=new Je,io=new En,so=new Ms,ar=class extends En{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new vi(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Tg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ys),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fa),Td.copy(t.boundingBox).applyMatrix4(fa),this.boundingBox.union(Td)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ms),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,fa),so.copy(t.boundingSphere).applyMatrix4(fa),this.boundingSphere.union(so)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let l=0;l<i.length;l++)i[l]=s[a+l]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(io.geometry=this.geometry,io.material=this.material,io.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),so.copy(this.boundingSphere),so.applyMatrix4(i),t.ray.intersectsSphere(so)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,fa),wd.multiplyMatrices(i,fa),io.matrixWorld=wd,io.raycast(t,Ul);for(let a=0,l=Ul.length;a<l;a++){let o=Ul[a];o.instanceId=r,o.object=this,e.push(o)}Ul.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new vi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Hs(new Float32Array(s*this.count),s,this.count,Rc,Ni));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let l=this.geometry.morphTargetsRelative?1:1-a,o=s*t;return r[o]=l,r.set(i,o+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Cr=new Ms,Ag=new yt(.5,.5),Ol=new z,Ws=class{constructor(t=new es,e=new es,i=new es,s=new es,r=new es,a=new es){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(s),l[4].copy(r),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Vi,i=!1){let s=this.planes,r=t.elements,a=r[0],l=r[1],o=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],x=r[8],y=r[9],g=r[10],m=r[11],_=r[12],A=r[13],M=r[14],I=r[15];if(s[0].setComponents(c-a,d-h,m-x,I-_).normalize(),s[1].setComponents(c+a,d+h,m+x,I+_).normalize(),s[2].setComponents(c+l,d+f,m+y,I+A).normalize(),s[3].setComponents(c-l,d-f,m-y,I-A).normalize(),i)s[4].setComponents(o,u,g,M).normalize(),s[5].setComponents(c-o,d-u,m-g,I-M).normalize();else if(s[4].setComponents(c-o,d-u,m-g,I-M).normalize(),e===Vi)s[5].setComponents(c+o,d+u,m+g,I+M).normalize();else if(e===uo)s[5].setComponents(o,u,g,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Cr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Cr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Cr)}intersectsSprite(t){Cr.center.set(0,0,0);let e=Ag.distanceTo(t.center);return Cr.radius=.7071067811865476+e,Cr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Cr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ol.x=s.normal.x>0?t.max.x:t.min.x,Ol.y=s.normal.y>0?t.max.y:t.min.y,Ol.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ad=new Je,rc=class n{constructor(){this.coordinateSystem=Vi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Ad.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ws),i[s].setFromProjectionMatrix(Ad,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ws),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var vo=class extends _i{constructor(t=[],e=Zs,i,s,r,a,l,o,c,h){super(t,e,i,s,r,a,l,o,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var Wi=class extends _i{constructor(t,e,i=Mi,s,r,a,l=yn,o=yn,c,h=xs,f=1){if(h!==xs&&h!==Ts)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,a,l,o,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new va(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},yo=class extends Wi{constructor(t,e=Mi,i=Zs,s,r,a=yn,l=yn,o,c=xs){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,l,o,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Mo=class extends _i{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ss=class n extends Mn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let l=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let o=[],c=[],h=[],f=[],u=0,d=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2));function x(y,g,m,_,A,M,I,b,p,v,E){let w=M/p,L=I/v,U=M/2,D=I/2,F=b/2,X=p+1,K=v+1,H=0,tt=0,k=new z;for(let et=0;et<K;et++){let nt=et*L-D;for(let Vt=0;Vt<X;Vt++){let Bt=Vt*w-U;k[y]=Bt*_,k[g]=nt*A,k[m]=F,c.push(k.x,k.y,k.z),k[y]=0,k[g]=0,k[m]=b>0?1:-1,h.push(k.x,k.y,k.z),f.push(Vt/p),f.push(1-et/v),H+=1}}for(let et=0;et<v;et++)for(let nt=0;nt<p;nt++){let Vt=u+nt+X*et,Bt=u+nt+X*(et+1),Q=u+(nt+1)+X*(et+1),Ft=u+(nt+1)+X*et;o.push(Vt,Bt,Ft),o.push(Bt,Q,Ft),tt+=6}l.addGroup(d,tt,E),d+=tt,u+=H}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Xs=class n extends Mn{constructor(t=1,e=1,i=4,s=8,r=1){super(),this.type="CapsuleGeometry",this.parameters={radius:t,height:e,capSegments:i,radialSegments:s,heightSegments:r},e=Math.max(0,e),i=Math.max(1,Math.floor(i)),s=Math.max(3,Math.floor(s)),r=Math.max(1,Math.floor(r));let a=[],l=[],o=[],c=[],h=e/2,f=Math.PI/2*t,u=e,d=2*f+u,x=i*2+r,y=s+1,g=new z,m=new z;for(let _=0;_<=x;_++){let A=0,M=0,I=0,b=0;if(_<=i){let E=_/i,w=E*Math.PI/2;M=-h-t*Math.cos(w),I=t*Math.sin(w),b=-t*Math.cos(w),A=E*f}else if(_<=i+r){let E=(_-i)/r;M=-h+E*e,I=t,b=0,A=f+E*u}else{let E=(_-i-r)/i,w=E*Math.PI/2;M=h+t*Math.sin(w),I=t*Math.cos(w),b=t*Math.sin(w),A=f+u+E*f}let p=Math.max(0,Math.min(1,A/d)),v=0;_===0?v=-.5/s:_===x&&(v=.5/s);for(let E=0;E<=s;E++){let w=E/s,L=w*Math.PI*2,U=Math.sin(L),D=Math.cos(L);m.x=-I*D,m.y=M,m.z=I*U,l.push(m.x,m.y,m.z),g.set(-I*D,b,I*U),g.normalize(),o.push(g.x,g.y,g.z),c.push(w+v,p)}if(_>0){let E=(_-1)*y;for(let w=0;w<s;w++){let L=E+w,U=E+w+1,D=_*y+w,F=_*y+w+1;a.push(L,U,D),a.push(U,F,D)}}}this.setIndex(a),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(o,3)),this.setAttribute("uv",new de(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ln=class n extends Mn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],l=[],o=[],c=new z,h=new yt;a.push(0,0,0),l.push(0,0,1),o.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),a.push(c.x,c.y,c.z),l.push(0,0,1),h.x=(a[u]/t+1)/2,h.y=(a[u+1]/t+1)/2,o.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("normal",new de(l,3)),this.setAttribute("uv",new de(o,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bn=class n extends Mn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,l=0,o=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:l,thetaLength:o};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],x=0,y=[],g=i/2,m=0;_(),a===!1&&(t>0&&A(!0),e>0&&A(!1)),this.setIndex(h),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function _(){let M=new z,I=new z,b=0,p=(e-t)/i;for(let v=0;v<=r;v++){let E=[],w=v/r,L=w*(e-t)+t;for(let U=0;U<=s;U++){let D=U/s,F=D*o+l,X=Math.sin(F),K=Math.cos(F);I.x=L*X,I.y=-w*i+g,I.z=L*K,f.push(I.x,I.y,I.z),M.set(X,p,K).normalize(),u.push(M.x,M.y,M.z),d.push(D,1-w),E.push(x++)}y.push(E)}for(let v=0;v<s;v++)for(let E=0;E<r;E++){let w=y[E][v],L=y[E+1][v],U=y[E+1][v+1],D=y[E][v+1];(t>0||E!==0)&&(h.push(w,L,D),b+=3),(e>0||E!==r-1)&&(h.push(L,U,D),b+=3)}c.addGroup(m,b,0),m+=b}function A(M){let I=x,b=new yt,p=new z,v=0,E=M===!0?t:e,w=M===!0?1:-1;for(let U=1;U<=s;U++)f.push(0,g*w,0),u.push(0,w,0),d.push(.5,.5),x++;let L=x;for(let U=0;U<=s;U++){let F=U/s*o+l,X=Math.cos(F),K=Math.sin(F);p.x=E*K,p.y=g*w,p.z=E*X,f.push(p.x,p.y,p.z),u.push(0,w,0),b.x=X*.5+.5,b.y=K*.5*w+.5,d.push(b.x,b.y),x++}for(let U=0;U<s;U++){let D=I+U,F=L+U;M===!0?h.push(F,F+1,D):h.push(F+1,F,D),v+=3}c.addGroup(m,v,M===!0?1:2),m+=v}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Dn=class n extends bn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,l=Math.PI*2){super(0,t,e,i,s,r,a,l),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:l}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},So=class n extends Mn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],a=[];l(s),c(i),h(),this.setAttribute("position",new de(r,3)),this.setAttribute("normal",new de(r.slice(),3)),this.setAttribute("uv",new de(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function l(_){let A=new z,M=new z,I=new z;for(let b=0;b<e.length;b+=3)d(e[b+0],A),d(e[b+1],M),d(e[b+2],I),o(A,M,I,_)}function o(_,A,M,I){let b=I+1,p=[];for(let v=0;v<=b;v++){p[v]=[];let E=_.clone().lerp(M,v/b),w=A.clone().lerp(M,v/b),L=b-v;for(let U=0;U<=L;U++)U===0&&v===b?p[v][U]=E:p[v][U]=E.clone().lerp(w,U/L)}for(let v=0;v<b;v++)for(let E=0;E<2*(b-v)-1;E++){let w=Math.floor(E/2);E%2===0?(u(p[v][w+1]),u(p[v+1][w]),u(p[v][w])):(u(p[v][w+1]),u(p[v+1][w+1]),u(p[v+1][w]))}}function c(_){let A=new z;for(let M=0;M<r.length;M+=3)A.x=r[M+0],A.y=r[M+1],A.z=r[M+2],A.normalize().multiplyScalar(_),r[M+0]=A.x,r[M+1]=A.y,r[M+2]=A.z}function h(){let _=new z;for(let A=0;A<r.length;A+=3){_.x=r[A+0],_.y=r[A+1],_.z=r[A+2];let M=g(_)/2/Math.PI+.5,I=m(_)/Math.PI+.5;a.push(M,1-I)}x(),f()}function f(){for(let _=0;_<a.length;_+=6){let A=a[_+0],M=a[_+2],I=a[_+4],b=Math.max(A,M,I),p=Math.min(A,M,I);b>.9&&p<.1&&(A<.2&&(a[_+0]+=1),M<.2&&(a[_+2]+=1),I<.2&&(a[_+4]+=1))}}function u(_){r.push(_.x,_.y,_.z)}function d(_,A){let M=_*3;A.x=t[M+0],A.y=t[M+1],A.z=t[M+2]}function x(){let _=new z,A=new z,M=new z,I=new z,b=new yt,p=new yt,v=new yt;for(let E=0,w=0;E<r.length;E+=9,w+=6){_.set(r[E+0],r[E+1],r[E+2]),A.set(r[E+3],r[E+4],r[E+5]),M.set(r[E+6],r[E+7],r[E+8]),b.set(a[w+0],a[w+1]),p.set(a[w+2],a[w+3]),v.set(a[w+4],a[w+5]),I.copy(_).add(A).add(M).divideScalar(3);let L=g(I);y(b,w+0,_,L),y(p,w+2,A,L),y(v,w+4,M,L)}}function y(_,A,M,I){I<0&&_.x===1&&(a[A]=_.x-1),M.x===0&&M.z===0&&(a[A]=I/2/Math.PI+.5)}function g(_){return Math.atan2(_.z,-_.x)}function m(_){return Math.atan2(-_.y,Math.sqrt(_.x*_.x+_.z*_.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){xe("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let l=0,o=r-1,c;for(;l<=o;)if(s=Math.floor(l+(o-l)/2),c=i[s]-a,c<0)l=s+1;else if(c>0)o=s-1;else{o=s;break}if(s=o,i[s]===a)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(a-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),l=this.getPoint(r),o=e||(a.isVector2?new yt:new z);return o.copy(l).sub(a).normalize(),o}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new z,s=[],r=[],a=[],l=new z,o=new Je;for(let d=0;d<=t;d++){let x=d/t;s[d]=this.getTangentAt(x,new z)}r[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),l.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],l),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),l.crossVectors(s[d-1],s[d]),l.length()>Number.EPSILON){l.normalize();let x=Math.acos(Le(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(o.makeRotationAxis(l,x))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(Le(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(l.crossVectors(r[0],r[t]))>0&&(d=-d);for(let x=1;x<=t;x++)r[x].applyMatrix4(o.makeRotationAxis(s[x],d*x)),a[x].crossVectors(s[x],r[x])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},ba=class extends Pi{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,l=!1,o=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=l,this.aRotation=o}getPoint(t,e=new yt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let l=this.aStartAngle+t*r,o=this.aX+this.xRadius*Math.cos(l),c=this.aY+this.yRadius*Math.sin(l);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=o-this.aX,d=c-this.aY;o=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(o,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},ac=class extends ba{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function tf(){let n=0,t=0,e=0,i=0;function s(r,a,l,o){n=r,t=l,e=-3*r+3*a-2*l-o,i=2*r-2*a+l+o}return{initCatmullRom:function(r,a,l,o,c){s(a,l,c*(l-r),c*(o-a))},initNonuniformCatmullRom:function(r,a,l,o,c,h,f){let u=(a-r)/c-(l-r)/(c+h)+(l-a)/h,d=(l-a)/h-(o-a)/(h+f)+(o-l)/f;u*=h,d*=h,s(a,l,u,d)},calc:function(r){let a=r*r,l=a*r;return n+t*r+e*a+i*l}}}var Ed=new z,Cd=new z,du=new tf,pu=new tf,mu=new tf,or=class extends Pi{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new z){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,l=Math.floor(a),o=a-l;this.closed?l+=l>0?0:(Math.floor(Math.abs(l)/r)+1)*r:o===0&&l===r-1&&(l=r-2,o=1);let c,h;this.closed||l>0?c=s[(l-1)%r]:(Cd.subVectors(s[0],s[1]).add(s[0]),c=Cd);let f=s[l%r],u=s[(l+1)%r];if(this.closed||l+2<r?h=s[(l+2)%r]:(Ed.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Ed),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(u),d),g=Math.pow(u.distanceToSquared(h),d);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),du.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,x,y,g),pu.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,x,y,g),mu.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,x,y,g)}else this.curveType==="catmullrom"&&(du.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),pu.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),mu.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(du.calc(o),pu.calc(o),mu.calc(o)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new z().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Rd(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,l=n*n,o=n*l;return(2*e-2*i+r+a)*o+(-3*e+3*i-2*r-a)*l+r*n+e}function Eg(n,t){let e=1-n;return e*e*t}function Cg(n,t){return 2*(1-n)*n*t}function Rg(n,t){return n*n*t}function ao(n,t,e,i){return Eg(n,t)+Cg(n,e)+Rg(n,i)}function Ig(n,t){let e=1-n;return e*e*e*t}function Pg(n,t){let e=1-n;return 3*e*e*n*t}function Lg(n,t){return 3*(1-n)*n*n*t}function Dg(n,t){return n*n*n*t}function oo(n,t,e,i,s){return Ig(n,t)+Pg(n,e)+Lg(n,i)+Dg(n,s)}var bo=class extends Pi{constructor(t=new yt,e=new yt,i=new yt,s=new yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(oo(t,s.x,r.x,a.x,l.x),oo(t,s.y,r.y,a.y,l.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},oc=class extends Pi{constructor(t=new z,e=new z,i=new z,s=new z){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2,l=this.v3;return i.set(oo(t,s.x,r.x,a.x,l.x),oo(t,s.y,r.y,a.y,l.y),oo(t,s.z,r.z,a.z,l.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},wo=class extends Pi{constructor(t=new yt,e=new yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new yt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},lc=class extends Pi{constructor(t=new z,e=new z){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new z){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new z){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},To=class extends Pi{constructor(t=new yt,e=new yt,i=new yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new yt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ao(t,s.x,r.x,a.x),ao(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends Pi{constructor(t=new z,e=new z,i=new z){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new z){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ao(t,s.x,r.x,a.x),ao(t,s.y,r.y,a.y),ao(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Eo=class extends Pi{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new yt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),l=r-a,o=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],f=s[a>s.length-3?s.length-1:a+2];return i.set(Rd(l,o.x,c.x,h.x,f.x),Rd(l,o.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new yt().fromArray(s))}return this}},cc=Object.freeze({__proto__:null,ArcCurve:ac,CatmullRomCurve3:or,CubicBezierCurve:bo,CubicBezierCurve3:oc,EllipseCurve:ba,LineCurve:wo,LineCurve3:lc,QuadraticBezierCurve:To,QuadraticBezierCurve3:Ao,SplineCurve:Eo}),hc=class extends Pi{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new cc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,l=this.curves[r],o=l.getLength(),c=o===0?0:1-a/o;return l.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],l=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,o=a.getPoints(l);for(let c=0;c<o.length;c++){let h=o[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new cc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Co=class extends hc{constructor(t){super(),this.type="Path",this.currentPoint=new yt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new wo(this.currentPoint.clone(),new yt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new To(this.currentPoint.clone(),new yt(t,e),new yt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let l=new bo(this.currentPoint.clone(),new yt(t,e),new yt(i,s),new yt(r,a));return this.curves.push(l),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Eo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let l=this.currentPoint.x,o=this.currentPoint.y;return this.absarc(t+l,e+o,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,l,o){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,l,o),this}absellipse(t,e,i,s,r,a,l,o){let c=new ba(t,e,i,s,r,a,l,o);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},wa=class extends Co{constructor(t){super(t),this.uuid=La(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Co().fromJSON(s))}return this}};function Ng(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Sp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let l,o,c;if(i&&(r=zg(n,t,r,e)),n.length>80*e){l=n[0],o=n[1];let h=l,f=o;for(let u=e;u<s;u+=e){let d=n[u],x=n[u+1];d<l&&(l=d),x<o&&(o=x),d>h&&(h=d),x>f&&(f=x)}c=Math.max(h-l,f-o),c=c!==0?32767/c:0}return Ro(r,a,e,l,o,c,0),a}function Sp(n,t,e,i,s){let r;if(s===Jg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Id(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Id(a/i|0,n[a],n[a+1],r);return r&&Ta(r,r.next)&&(Po(r),r=r.next),r}function Pr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ta(e,e.next)||An(e.prev,e,e.next)===0)){if(Po(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function Ro(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Wg(n,i,s,r);let l=n;for(;n.prev!==n.next;){let o=n.prev,c=n.next;if(r?Ug(n,i,s,r):Fg(n)){t.push(o.i,n.i,c.i),Po(n),n=c.next,l=c.next;continue}if(n=c,n===l){a?a===1?(n=Og(Pr(n),t),Ro(n,t,e,i,s,r,2)):a===2&&Bg(n,t,e,i,s,r):Ro(Pr(n),t,e,i,s,r,1);break}}}function Fg(n){let t=n.prev,e=n,i=n.next;if(An(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,l=t.y,o=e.y,c=i.y,h=Math.min(s,r,a),f=Math.min(l,o,c),u=Math.max(s,r,a),d=Math.max(l,o,c),x=i.next;for(;x!==t;){if(x.x>=h&&x.x<=u&&x.y>=f&&x.y<=d&&ro(s,l,r,o,a,c,x.x,x.y)&&An(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function Ug(n,t,e,i){let s=n.prev,r=n,a=n.next;if(An(s,r,a)>=0)return!1;let l=s.x,o=r.x,c=a.x,h=s.y,f=r.y,u=a.y,d=Math.min(l,o,c),x=Math.min(h,f,u),y=Math.max(l,o,c),g=Math.max(h,f,u),m=yu(d,x,t,e,i),_=yu(y,g,t,e,i),A=n.prevZ,M=n.nextZ;for(;A&&A.z>=m&&M&&M.z<=_;){if(A.x>=d&&A.x<=y&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&ro(l,h,o,f,c,u,A.x,A.y)&&An(A.prev,A,A.next)>=0||(A=A.prevZ,M.x>=d&&M.x<=y&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&ro(l,h,o,f,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;A&&A.z>=m;){if(A.x>=d&&A.x<=y&&A.y>=x&&A.y<=g&&A!==s&&A!==a&&ro(l,h,o,f,c,u,A.x,A.y)&&An(A.prev,A,A.next)>=0)return!1;A=A.prevZ}for(;M&&M.z<=_;){if(M.x>=d&&M.x<=y&&M.y>=x&&M.y<=g&&M!==s&&M!==a&&ro(l,h,o,f,c,u,M.x,M.y)&&An(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function Og(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ta(i,s)&&wp(i,e,e.next,s)&&Io(i,s)&&Io(s,i)&&(t.push(i.i,e.i,s.i),Po(e),Po(e.next),e=n=s),e=e.next}while(e!==n);return Pr(e)}function Bg(n,t,e,i,s,r){let a=n;do{let l=a.next.next;for(;l!==a.prev;){if(a.i!==l.i&&Yg(a,l)){let o=Tp(a,l);a=Pr(a,a.next),o=Pr(o,o.next),Ro(a,t,e,i,s,r,0),Ro(o,t,e,i,s,r,0);return}l=l.next}a=a.next}while(a!==n)}function zg(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let l=t[r]*i,o=r<a-1?t[r+1]*i:n.length,c=Sp(n,l,o,i,!1);c===c.next&&(c.steiner=!0),s.push(qg(c))}s.sort(Gg);for(let r=0;r<s.length;r++)e=kg(s[r],e);return e}function Gg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function kg(n,t){let e=Vg(n,t);if(!e)return t;let i=Tp(e,n);return Pr(i,i.next),Pr(e,e.next)}function Vg(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ta(n,e))return e;do{if(Ta(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,a=e.x<e.next.x?e:e.next,f===i))return a}e=e.next}while(e!==t);if(!a)return null;let l=a,o=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=o&&i!==e.x&&bp(s<c?i:r,s,o,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);Io(e,n)&&(f<h||f===h&&(e.x>a.x||e.x===a.x&&Hg(a,e)))&&(a=e,h=f)}e=e.next}while(e!==l);return a}function Hg(n,t){return An(n.prev,n,t.prev)<0&&An(t.next,n,n.next)<0}function Wg(n,t,e,i){let s=n;do s.z===0&&(s.z=yu(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Xg(s)}function Xg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,l=0;for(let c=0;c<e&&(l++,a=a.nextZ,!!a);c++);let o=e;for(;l>0||o>0&&a;)l!==0&&(o===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,l--):(s=a,a=a.nextZ,o--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function yu(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function qg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function bp(n,t,e,i,s,r,a,l){return(s-a)*(t-l)>=(n-a)*(r-l)&&(n-a)*(i-l)>=(e-a)*(t-l)&&(e-a)*(r-l)>=(s-a)*(i-l)}function ro(n,t,e,i,s,r,a,l){return!(n===a&&t===l)&&bp(n,t,e,i,s,r,a,l)}function Yg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Zg(n,t)&&(Io(n,t)&&Io(t,n)&&Kg(n,t)&&(An(n.prev,n,t.prev)||An(n,t.prev,t))||Ta(n,t)&&An(n.prev,n,n.next)>0&&An(t.prev,t,t.next)>0)}function An(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ta(n,t){return n.x===t.x&&n.y===t.y}function wp(n,t,e,i){let s=zl(An(n,t,e)),r=zl(An(n,t,i)),a=zl(An(e,i,n)),l=zl(An(e,i,t));return!!(s!==r&&a!==l||s===0&&Bl(n,e,t)||r===0&&Bl(n,i,t)||a===0&&Bl(e,n,i)||l===0&&Bl(e,t,i))}function Bl(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function zl(n){return n>0?1:n<0?-1:0}function Zg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&wp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Io(n,t){return An(n.prev,n,n.next)<0?An(n,t,n.next)>=0&&An(n,n.prev,t)>=0:An(n,t,n.prev)<0||An(n,n.next,t)<0}function Kg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Tp(n,t){let e=Mu(n.i,n.x,n.y),i=Mu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Id(n,t,e,i){let s=Mu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Po(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Mu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Jg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var Su=class{static triangulate(t,e,i=2){return Ng(t,e,i)}},Rr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Pd(t),Ld(i,t);let a=t.length;e.forEach(Pd);for(let o=0;o<e.length;o++)s.push(a),a+=e[o].length,Ld(i,e[o]);let l=Su.triangulate(i,s);for(let o=0;o<l.length;o+=3)r.push(l.slice(o,o+3));return r}};function Pd(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Ld(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Lo=class n extends Mn{constructor(t=new wa([new yt(.5,.5),new yt(-.5,.5),new yt(-.5,-.5),new yt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let l=0,o=t.length;l<o;l++){let c=t[l];a(c)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(l){let o=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:d-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:$g,A,M=!1,I,b,p,v;if(m){A=m.getSpacedPoints(h),M=!0,u=!1;let lt=m.isCatmullRomCurve3?m.closed:!1;I=m.computeFrenetFrames(h,lt),b=new z,p=new z,v=new z}u||(g=0,d=0,x=0,y=0);let E=l.extractPoints(c),w=E.shape,L=E.holes;!Rr.isClockWise(w)&&(w=w.reverse());for(let lt=0,Lt=L.length;lt<Lt;lt++){let Ct=L[lt];Rr.isClockWise(Ct)&&(L[lt]=Ct.reverse())}function D(lt){let Ct=10000000000000001e-36,Yt=lt[0];for(let zt=1;zt<=lt.length;zt++){let ye=zt%lt.length,ne=lt[ye],Ae=ne.x-Yt.x,be=ne.y-Yt.y,we=Ae*Ae+be*be,B=Math.max(Math.abs(ne.x),Math.abs(ne.y),Math.abs(Yt.x),Math.abs(Yt.y)),tn=Ct*B*B;if(we<=tn){lt.splice(ye,1),zt--;continue}Yt=ne}}D(w),L.forEach(D);let F=L.length,X=w;for(let lt=0;lt<F;lt++){let Lt=L[lt];w=w.concat(Lt)}function K(lt,Lt,Ct){return Lt||pe("ExtrudeGeometry: vec does not exist"),lt.clone().addScaledVector(Lt,Ct)}let H=w.length;function tt(lt,Lt,Ct){let Yt,zt,ye,ne=lt.x-Lt.x,Ae=lt.y-Lt.y,be=Ct.x-lt.x,we=Ct.y-lt.y,B=ne*ne+Ae*Ae,tn=ne*we-Ae*be;if(Math.abs(tn)>Number.EPSILON){let Te=Math.sqrt(B),Ee=Math.sqrt(be*be+we*we),Rt=Lt.x-Ae/Te,xn=Lt.y+ne/Te,he=Ct.x-we/Ee,me=Ct.y+be/Ee,P=((he-Rt)*we-(me-xn)*be)/(ne*we-Ae*be);Yt=Rt+ne*P-lt.x,zt=xn+Ae*P-lt.y;let S=Yt*Yt+zt*zt;if(S<=2)return new yt(Yt,zt);ye=Math.sqrt(S/2)}else{let Te=!1;ne>Number.EPSILON?be>Number.EPSILON&&(Te=!0):ne<-Number.EPSILON?be<-Number.EPSILON&&(Te=!0):Math.sign(Ae)===Math.sign(we)&&(Te=!0),Te?(Yt=-Ae,zt=ne,ye=Math.sqrt(B)):(Yt=ne,zt=Ae,ye=Math.sqrt(B/2))}return new yt(Yt/ye,zt/ye)}let k=[];for(let lt=0,Lt=X.length,Ct=Lt-1,Yt=lt+1;lt<Lt;lt++,Ct++,Yt++)Ct===Lt&&(Ct=0),Yt===Lt&&(Yt=0),k[lt]=tt(X[lt],X[Ct],X[Yt]);let et=[],nt,Vt=k.concat();for(let lt=0,Lt=F;lt<Lt;lt++){let Ct=L[lt];nt=[];for(let Yt=0,zt=Ct.length,ye=zt-1,ne=Yt+1;Yt<zt;Yt++,ye++,ne++)ye===zt&&(ye=0),ne===zt&&(ne=0),nt[Yt]=tt(Ct[Yt],Ct[ye],Ct[ne]);et.push(nt),Vt=Vt.concat(nt)}let Bt;if(g===0)Bt=Rr.triangulateShape(X,L);else{let lt=[],Lt=[];for(let Ct=0;Ct<g;Ct++){let Yt=Ct/g,zt=d*Math.cos(Yt*Math.PI/2),ye=x*Math.sin(Yt*Math.PI/2)+y;for(let ne=0,Ae=X.length;ne<Ae;ne++){let be=K(X[ne],k[ne],ye);ce(be.x,be.y,-zt),Yt===0&&lt.push(be)}for(let ne=0,Ae=F;ne<Ae;ne++){let be=L[ne];nt=et[ne];let we=[];for(let B=0,tn=be.length;B<tn;B++){let Te=K(be[B],nt[B],ye);ce(Te.x,Te.y,-zt),Yt===0&&we.push(Te)}Yt===0&&Lt.push(we)}}Bt=Rr.triangulateShape(lt,Lt)}let Q=Bt.length,Ft=x+y;for(let lt=0;lt<H;lt++){let Lt=u?K(w[lt],Vt[lt],Ft):w[lt];M?(p.copy(I.normals[0]).multiplyScalar(Lt.x),b.copy(I.binormals[0]).multiplyScalar(Lt.y),v.copy(A[0]).add(p).add(b),ce(v.x,v.y,v.z)):ce(Lt.x,Lt.y,0)}for(let lt=1;lt<=h;lt++)for(let Lt=0;Lt<H;Lt++){let Ct=u?K(w[Lt],Vt[Lt],Ft):w[Lt];M?(p.copy(I.normals[lt]).multiplyScalar(Ct.x),b.copy(I.binormals[lt]).multiplyScalar(Ct.y),v.copy(A[lt]).add(p).add(b),ce(v.x,v.y,v.z)):ce(Ct.x,Ct.y,f/h*lt)}for(let lt=g-1;lt>=0;lt--){let Lt=lt/g,Ct=d*Math.cos(Lt*Math.PI/2),Yt=x*Math.sin(Lt*Math.PI/2)+y;for(let zt=0,ye=X.length;zt<ye;zt++){let ne=K(X[zt],k[zt],Yt);ce(ne.x,ne.y,f+Ct)}for(let zt=0,ye=L.length;zt<ye;zt++){let ne=L[zt];nt=et[zt];for(let Ae=0,be=ne.length;Ae<be;Ae++){let we=K(ne[Ae],nt[Ae],Yt);M?ce(we.x,we.y+A[h-1].y,A[h-1].x+Ct):ce(we.x,we.y,f+Ct)}}}qt(),te();function qt(){let lt=s.length/3;if(u){let Lt=0,Ct=H*Lt;for(let Yt=0;Yt<Q;Yt++){let zt=Bt[Yt];dn(zt[2]+Ct,zt[1]+Ct,zt[0]+Ct)}Lt=h+g*2,Ct=H*Lt;for(let Yt=0;Yt<Q;Yt++){let zt=Bt[Yt];dn(zt[0]+Ct,zt[1]+Ct,zt[2]+Ct)}}else{for(let Lt=0;Lt<Q;Lt++){let Ct=Bt[Lt];dn(Ct[2],Ct[1],Ct[0])}for(let Lt=0;Lt<Q;Lt++){let Ct=Bt[Lt];dn(Ct[0]+H*h,Ct[1]+H*h,Ct[2]+H*h)}}i.addGroup(lt,s.length/3-lt,0)}function te(){let lt=s.length/3,Lt=0;Nt(X,Lt),Lt+=X.length;for(let Ct=0,Yt=L.length;Ct<Yt;Ct++){let zt=L[Ct];Nt(zt,Lt),Lt+=zt.length}i.addGroup(lt,s.length/3-lt,1)}function Nt(lt,Lt){let Ct=lt.length;for(;--Ct>=0;){let Yt=Ct,zt=Ct-1;zt<0&&(zt=lt.length-1);for(let ye=0,ne=h+g*2;ye<ne;ye++){let Ae=H*ye,be=H*(ye+1),we=Lt+Yt+Ae,B=Lt+zt+Ae,tn=Lt+zt+be,Te=Lt+Yt+be;ee(we,B,tn,Te)}}}function ce(lt,Lt,Ct){o.push(lt),o.push(Lt),o.push(Ct)}function dn(lt,Lt,Ct){ve(lt),ve(Lt),ve(Ct);let Yt=s.length/3,zt=_.generateTopUV(i,s,Yt-3,Yt-2,Yt-1);Fe(zt[0]),Fe(zt[1]),Fe(zt[2])}function ee(lt,Lt,Ct,Yt){ve(lt),ve(Lt),ve(Yt),ve(Lt),ve(Ct),ve(Yt);let zt=s.length/3,ye=_.generateSideWallUV(i,s,zt-6,zt-3,zt-2,zt-1);Fe(ye[0]),Fe(ye[1]),Fe(ye[3]),Fe(ye[1]),Fe(ye[2]),Fe(ye[3])}function ve(lt){s.push(o[lt*3+0]),s.push(o[lt*3+1]),s.push(o[lt*3+2])}function Fe(lt){r.push(lt.x),r.push(lt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Qg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let l=e[t.shapes[r]];i.push(l)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new cc[s.type]().fromJSON(s)),new n(i,t.options)}},$g={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],l=t[i*3],o=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new yt(r,a),new yt(l,o),new yt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],l=t[e*3+1],o=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],x=t[s*3+2],y=t[r*3],g=t[r*3+1],m=t[r*3+2];return Math.abs(l-h)<Math.abs(a-c)?[new yt(a,1-o),new yt(c,1-f),new yt(u,1-x),new yt(y,1-m)]:[new yt(l,1-o),new yt(h,1-f),new yt(d,1-x),new yt(g,1-m)]}};function Qg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Do=class n extends So{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},qs=class n extends Mn{constructor(t=[new yt(0,-.5),new yt(.5,0),new yt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=Le(s,0,Math.PI*2);let r=[],a=[],l=[],o=[],c=[],h=1/e,f=new z,u=new yt,d=new z,x=new z,y=new z,g=0,m=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,y.copy(d),d.normalize(),o.push(d.x,d.y,d.z);break;case t.length-1:y.normalize(),o.push(y.x,y.y,y.z);break;default:g=t[_+1].x-t[_].x,m=t[_+1].y-t[_].y,d.x=m*1,d.y=-g,d.z=m*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),o.push(d.x,d.y,d.z),y.copy(x)}for(let _=0;_<=e;_++){let A=i+_*h*s,M=Math.sin(A),I=Math.cos(A);for(let b=0;b<=t.length-1;b++){f.x=t[b].x*M,f.y=t[b].y,f.z=t[b].x*I,a.push(f.x,f.y,f.z),u.x=_/e,u.y=b/(t.length-1),l.push(u.x,u.y);let p=o[3*b+0]*M,v=o[3*b+1],E=o[3*b+0]*I;c.push(p,v,E)}}for(let _=0;_<e;_++)for(let A=0;A<t.length-1;A++){let M=A+_*t.length,I=M,b=M+t.length,p=M+t.length+1,v=M+1;r.push(I,b,v),r.push(p,v,b)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(l,2)),this.setAttribute("normal",new de(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},No=class n extends So{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},ci=class n extends Mn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,l=Math.floor(i),o=Math.floor(s),c=l+1,h=o+1,f=t/l,u=e/o,d=[],x=[],y=[],g=[];for(let m=0;m<h;m++){let _=m*u-a;for(let A=0;A<c;A++){let M=A*f-r;x.push(M,-_,0),y.push(0,0,1),g.push(A/l),g.push(1-m/o)}}for(let m=0;m<o;m++)for(let _=0;_<l;_++){let A=_+c*m,M=_+c*(m+1),I=_+1+c*(m+1),b=_+1+c*m;d.push(A,M,b),d.push(M,I,b)}this.setIndex(d),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};var qe=class n extends Mn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:l},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let o=Math.min(a+l,Math.PI),c=0,h=[],f=new z,u=new z,d=[],x=[],y=[],g=[];for(let m=0;m<=i;m++){let _=[],A=m/i,M=a+A*l,I=t*Math.cos(M),b=Math.sqrt(t*t-I*I),p=0;m===0&&a===0?p=.5/e:m===i&&o===Math.PI&&(p=-.5/e);for(let v=0;v<=e;v++){let E=v/e,w=s+E*r;f.x=-b*Math.cos(w),f.y=I,f.z=b*Math.sin(w),x.push(f.x,f.y,f.z),u.copy(f).normalize(),y.push(u.x,u.y,u.z),g.push(E+p,1-A),_.push(c++)}h.push(_)}for(let m=0;m<i;m++)for(let _=0;_<e;_++){let A=h[m][_+1],M=h[m][_],I=h[m+1][_],b=h[m+1][_+1];(m!==0||a>0)&&d.push(A,M,b),(m!==i-1||o<Math.PI)&&d.push(M,I,b)}this.setIndex(d),this.setAttribute("position",new de(x,3)),this.setAttribute("normal",new de(y,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Nn=class n extends Mn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:l},i=Math.floor(i),s=Math.floor(s);let o=[],c=[],h=[],f=[],u=new z,d=new z,x=new z;for(let y=0;y<=i;y++){let g=a+y/i*l;for(let m=0;m<=s;m++){let _=m/s*r;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),c.push(d.x,d.y,d.z),u.x=t*Math.cos(_),u.y=t*Math.sin(_),x.subVectors(d,u).normalize(),h.push(x.x,x.y,x.z),f.push(m/s),f.push(y/i)}}for(let y=1;y<=i;y++)for(let g=1;g<=s;g++){let m=(s+1)*y+g-1,_=(s+1)*(y-1)+g-1,A=(s+1)*(y-1)+g,M=(s+1)*y+g;o.push(m,_,M),o.push(_,A,M)}this.setIndex(o),this.setAttribute("position",new de(c,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Aa=class n extends Mn{constructor(t=new Ao(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let l=new z,o=new z,c=new yt,h=new z,f=[],u=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new de(f,3)),this.setAttribute("normal",new de(u,3)),this.setAttribute("uv",new de(d,2));function y(){for(let A=0;A<e;A++)g(A);g(r===!1?e:0),_(),m()}function g(A){h=t.getPointAt(A/e,h);let M=a.normals[A],I=a.binormals[A];for(let b=0;b<=s;b++){let p=b/s*Math.PI*2,v=Math.sin(p),E=-Math.cos(p);o.x=E*M.x+v*I.x,o.y=E*M.y+v*I.y,o.z=E*M.z+v*I.z,o.normalize(),u.push(o.x,o.y,o.z),l.x=h.x+i*o.x,l.y=h.y+i*o.y,l.z=h.z+i*o.z,f.push(l.x,l.y,l.z)}}function m(){for(let A=1;A<=e;A++)for(let M=1;M<=s;M++){let I=(s+1)*(A-1)+(M-1),b=(s+1)*A+(M-1),p=(s+1)*A+M,v=(s+1)*(A-1)+M;x.push(I,b,v),x.push(b,p,v)}}function _(){for(let A=0;A<=e;A++)for(let M=0;M<=s;M++)c.x=A/e,c.y=M/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new cc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Dd(s))s.isRenderTargetTexture?(xe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Dd(s[0])){let r=[];for(let a=0,l=s.length;a<l;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function ri(n){let t={};for(let e=0;e<n.length;e++){let i=Or(n[e]);for(let s in i)t[s]=i[s]}return t}function Dd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function jg(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function ef(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ke.workingColorSpace}var Ap={clone:Or,merge:ri},tx=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,ex=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Ir{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tx,this.fragmentShader=ex,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Or(t.uniforms),this.uniformsGroups=jg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ze().setHex(s.value);break;case"v2":this.uniforms[i].value=new yt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new z().fromArray(s.value);break;case"v4":this.uniforms[i].value=new nn().fromArray(s.value);break;case"m3":this.uniforms[i].value=new _e().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Je().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},uc=class extends Jn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var fc=class extends Ir{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dc=class extends Ir{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function da(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Gl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var lr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let l=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(i=2,r=l);for(let o=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===o)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},pc=class extends lr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:xu,endingEnd:xu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,l=s[r],o=s[a];if(l===void 0)switch(this.getSettings_().endingStart){case _u:r=t,l=2*e-i;break;case vu:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=i}if(o===void 0)switch(this.getSettings_().endingEnd){case _u:a=t,o=2*i-e;break;case vu:a=1,o=i+s[1]-s[0];break;default:a=t-1,o=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(o-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,x=(i-e)/(s-e),y=x*x,g=y*x,m=-u*g+2*u*y-u*x,_=(1+u)*g+(-1.5-2*u)*y+(-.5+u)*x+1,A=(-1-d)*g+(1.5+d)*y+.5*x,M=d*g-d*y;for(let I=0;I!==l;++I)r[I]=m*a[h+I]+_*a[c+I]+A*a[o+I]+M*a[f+I];return r}},mc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==l;++u)r[u]=a[c+u]*f+a[o+u]*h;return r}},gc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},xc=class extends lr{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=t*l,c=o-l,h=this.inTangents,f=this.outTangents;if(!h||!f){let x=(i-e)/(s-e),y=1-x;for(let g=0;g!==l;++g)r[g]=a[c+g]*y+a[o+g]*x;return r}let u=l*2,d=t-1;for(let x=0;x!==l;++x){let y=a[c+x],g=a[o+x],m=d*u+x*2,_=f[m],A=f[m+1],M=t*u+x*2,I=h[M],b=h[M+1],p=ix(i,e,_,I,s);r[x]=Ep(p,y,A,b,g)}return r}};function Ep(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function nx(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function ix(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let l=Ep(r,t,e,i,s)-n;if(Math.abs(l)<1e-10)break;let o=nx(r,t,e,i,s);if(Math.abs(o)<1e-10)break;r=Math.max(0,Math.min(1,r-l/o))}return r}var Li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=da(e,this.TimeBufferType),this.values=da(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:da(t.times,Array),values:da(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Gl(t.settings)&&(i.settings={inTangents:da(t.settings.inTangents,Array),outTangents:da(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new gc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new mc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new pc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new xc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case tc:e=this.InterpolantFactoryMethodLinear;break;case Wl:e=this.InterpolantFactoryMethodSmooth;break;case gu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return xe("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return tc;case this.InterpolantFactoryMethodSmooth:return Wl;case this.InterpolantFactoryMethodBezier:return gu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Gl(this.settings)&&(Nd(this.settings.inTangents,t),Nd(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Gl(this.settings)&&(Fd(this.settings.inTangents,t),Fd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let l=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(pe("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(pe("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==r;l++){let o=i[l];if(typeof o=="number"&&isNaN(o)){pe("KeyframeTrack: Time is not a valid number.",this,l,o),t=!1;break}if(a!==null&&a>o){pe("KeyframeTrack: Out of order keys.",this,l,o,a),t=!1;break}a=o}if(s!==void 0&&ig(s))for(let l=0,o=s.length;l!==o;++l){let c=s[l];if(isNaN(c)){pe("KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Wl,r=t.length-1,a=1;for(let l=1;l<r;++l){let o=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)o=!0;else{let f=l*i,u=f-i,d=f+i;for(let x=0;x!==i;++x){let y=e[f+x];if(y!==e[u+x]||y!==e[d+x]){o=!0;break}}}if(o){if(l!==a){t[a]=t[l];let f=l*i,u=a*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++a}}if(r>0){t[a]=t[r];for(let l=r*i,o=a*i,c=0;c!==i;++c)e[o+c]=e[l+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Gl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Nd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Fd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}Li.prototype.ValueTypeName="";Li.prototype.TimeBufferType=Float32Array;Li.prototype.ValueBufferType=Float32Array;Li.prototype.DefaultInterpolation=tc;var cr=class extends Li{constructor(t,e,i){super(t,e,i)}};cr.prototype.ValueTypeName="bool";cr.prototype.ValueBufferType=Array;cr.prototype.DefaultInterpolation=lo;cr.prototype.InterpolantFactoryMethodLinear=void 0;cr.prototype.InterpolantFactoryMethodSmooth=void 0;var _c=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};_c.prototype.ValueTypeName="color";var vc=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};vc.prototype.ValueTypeName="number";var yc=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,l=this.valueSize,o=(i-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)Hi.slerpFlat(r,0,a,c-l,a,c,o);return r}},Fo=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new yc(this.times,this.values,this.getValueSize(),t)}};Fo.prototype.ValueTypeName="quaternion";Fo.prototype.InterpolantFactoryMethodSmooth=void 0;var hr=class extends Li{constructor(t,e,i){super(t,e,i)}};hr.prototype.ValueTypeName="string";hr.prototype.ValueBufferType=Array;hr.prototype.DefaultInterpolation=lo;hr.prototype.InterpolantFactoryMethodLinear=void 0;hr.prototype.InterpolantFactoryMethodSmooth=void 0;var Mc=class extends Li{constructor(t,e,i,s){super(t,e,i,s)}};Mc.prototype.ValueTypeName="vector";var Sc=class{constructor(t,e,i){let s=this,r=!1,a=0,l=0,o,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,l),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,l),a===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),o?o(h):h},this.setURLModifier=function(h){return o=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Cp=new Sc,bc=class{constructor(t){this.manager=t!==void 0?t:Cp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};bc.DEFAULT_MATERIAL_NAME="__DEFAULT";var kl=new z,Vl=new Hi,ps=new z,Uo=class extends Ii{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=Vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(kl,Vl,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Vl,ps.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(kl,Vl,ps),ps.x===1&&ps.y===1&&ps.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(kl,Vl,ps.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},ir=new z,Ud=new yt,Od=new yt,li=class extends Uo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ec*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Wh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ec*2*Math.atan(Math.tan(Wh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ir.x,ir.y).multiplyScalar(-t/ir.z),ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ir.x,ir.y).multiplyScalar(-t/ir.z)}getViewSize(t,e){return this.getViewBounds(t,Ud,Od),e.subVectors(Od,Ud)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Wh*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let o=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/o,e-=a.offsetY*i/c,s*=a.width/o,i*=a.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Lr=class extends Uo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,l=s+e,o=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,l-=h*this.view.offsetY,o=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,l,o,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Dr=class extends Mn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pa=-90,ma=1,Ea=class extends Ii{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new li(pa,ma,t,e);s.layers=this.layers,this.add(s);let r=new li(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new li(pa,ma,t,e);a.layers=this.layers,this.add(a);let l=new li(pa,ma,t,e);l.layers=this.layers,this.add(l);let o=new li(pa,ma,t,e);o.layers=this.layers,this.add(o);let c=new li(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,l,o]=e;for(let c of e)this.remove(c);if(t===Vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),o.up.set(0,1,0),o.lookAt(0,0,-1);else if(t===uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),o.up.set(0,-1,0),o.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,l,o,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},wc=class extends li{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nf="\\[\\]\\.:\\/",sx=new RegExp("["+nf+"]","g"),sf="[^"+nf+"]",rx="[^"+nf.replace("\\.","")+"]",ax=/((?:WC+[\/:])*)/.source.replace("WC",sf),ox=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sf),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sf),hx=new RegExp("^"+ax+ox+lx+cx+"$"),ux=["material","materials","bones","map"],Hl=["__proto__","constructor","prototype"],bu=class{constructor(t,e,i){let s=i||Sn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Sn=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let l=r[a];if(l.name===e||l.uuid===e)return l;let o=i(l.children);if(o)return o}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){xe("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hl.includes(i)||Hl.includes(e.objectIndex)||Hl.includes(s)||Hl.includes(r)){pe("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){pe("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){pe("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){pe("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){pe("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){pe("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){pe("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;pe("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let o=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){pe("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){pe("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}o=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(o=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(o=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[o],this.setValue=this.SetterByBindingTypeAndVersioning[o][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Sn.Composite=bu;Sn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Sn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Sn.prototype.GetterByBindingType=[Sn.prototype._getValue_direct,Sn.prototype._getValue_array,Sn.prototype._getValue_arrayElement,Sn.prototype._getValue_toArray];Sn.prototype.SetterByBindingTypeAndVersioning=[[Sn.prototype._setValue_direct,Sn.prototype._setValue_direct_setNeedsUpdate,Sn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_array,Sn.prototype._setValue_array_setNeedsUpdate,Sn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_arrayElement,Sn.prototype._setValue_arrayElement_setNeedsUpdate,Sn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Sn.prototype._setValue_fromArray,Sn.prototype._setValue_fromArray_setNeedsUpdate,Sn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var VM=new Float32Array(1);var Bd=new Je,Oo=class{constructor(t,e,i=0,s=1/0){this.ray=new _o(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new ya,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):pe("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bd.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bd),this}intersectObject(t,e=!0,i=[]){return wu(t,this,i,e),i.sort(zd),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)wu(t[s],this,i,e);return i.sort(zd),i}};function zd(n,t){return n.distance-t.distance}function wu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,l=r.length;a<l;a++)wu(r[a],t,e,!0)}}var Tu=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};var ks=fx();function fx(){let n=new ArrayBuffer(4),t=new Float32Array(n),e=new Uint32Array(n),i=new Uint32Array(512),s=new Uint32Array(512);for(let o=0;o<256;++o){let c=o-127;c<-27?(i[o]=0,i[o|256]=32768,s[o]=24,s[o|256]=24):c<-14?(i[o]=1024>>-c-14,i[o|256]=1024>>-c-14|32768,s[o]=-c-1,s[o|256]=-c-1):c<=15?(i[o]=c+15<<10,i[o|256]=c+15<<10|32768,s[o]=13,s[o|256]=13):c<128?(i[o]=31744,i[o|256]=64512,s[o]=24,s[o|256]=24):(i[o]=31744,i[o|256]=64512,s[o]=13,s[o|256]=13)}let r=new Uint32Array(2048),a=new Uint32Array(64),l=new Uint32Array(64);for(let o=1;o<1024;++o){let c=o<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[o]=c|h}for(let o=1024;o<2048;++o)r[o]=939524096+(o-1024<<13);for(let o=1;o<31;++o)a[o]=o<<23;a[31]=1199570944,a[32]=2147483648;for(let o=33;o<63;++o)a[o]=2147483648+(o-32<<23);a[63]=3347054592;for(let o=1;o<64;++o)o!==32&&(l[o]=1024);return{floatView:t,uint32View:e,baseTable:i,shiftTable:s,mantissaTable:r,exponentTable:a,offsetTable:l}}function dx(n){Math.abs(n)>65504&&xe("DataUtils.toHalfFloat(): Value out of range."),n=Le(n,-65504,65504),ks.floatView[0]=n;let t=ks.uint32View[0],e=t>>23&511;return ks.baseTable[e]+((t&8388607)>>ks.shiftTable[e])}function px(n){let t=n>>10;return ks.uint32View[0]=ks.mantissaTable[ks.offsetTable[t]+(n&1023)]+ks.exponentTable[t],ks.floatView[0]}var Bo=class{static toHalfFloat(t){return dx(t)}static fromHalfFloat(t){return px(t)}};function rf(n,t,e,i){let s=mx(i);switch(e){case Xu:return n*t;case Rc:return n*t/s.components*s.byteLength;case Ic:return n*t/s.components*s.byteLength;case fr:return n*t*2/s.components*s.byteLength;case Pc:return n*t*2/s.components*s.byteLength;case qu:return n*t*3/s.components*s.byteLength;case Si:return n*t*4/s.components*s.byteLength;case Lc:return n*t*4/s.components*s.byteLength;case Vo:case Ho:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Wo:case Xo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Nc:case Uc:return Math.max(n,16)*Math.max(t,8)/4;case Dc:case Fc:return Math.max(n,8)*Math.max(t,8)/2;case Oc:case Bc:case Gc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case zc:case qo:case Vc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Hc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Xc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qc:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Yc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Zc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Kc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Jc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Qc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case jc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case th:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case eh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case nh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case ih:case sh:case rh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ah:case oh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Yo:case lh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function mx(n){switch(n){case hi:case ku:return{byteLength:1,components:1};case Pa:case Vu:case ui:return{byteLength:2,components:1};case Ec:case Cc:return{byteLength:2,components:4};case Mi:case Ac:case Ni:return{byteLength:4,components:1};case Hu:case Wu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?xe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Jp(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function xx(n){let t=new WeakMap;function e(o,c){let h=o.array,f=o.usage,u=h.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,h,f),o.onUploadCallback();let x;if(h instanceof Float32Array)x=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)x=n.HALF_FLOAT;else if(h instanceof Uint16Array)x=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=n.SHORT;else if(h instanceof Uint32Array)x=n.UNSIGNED_INT;else if(h instanceof Int32Array)x=n.INT;else if(h instanceof Int8Array)x=n.BYTE;else if(h instanceof Uint8Array)x=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,h){let f=c.array,u=c.updateRanges;if(n.bindBuffer(h,o),u.length===0)n.bufferSubData(h,0,f);else{u.sort(s);let d=0;for(let x=1;x<u.length;x++){let y=u[d],g=u[x];g.start<=y.start+y.count+1?y.count=Math.max(y.count,g.start+g.count-y.start):(++d,u[d]=g)}u.length=d+1;for(let x=0,y=u.length;x<y;x++){let g=u[x];n.bufferSubData(h,g.start*f.BYTES_PER_ELEMENT,f,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o,c){return o.start-c.start}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function l(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let f=t.get(o);(!f||f.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,c));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,c),h.version=o.version}}return{get:r,remove:a,update:l}}var _x=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vx=`#ifdef USE_ALPHAHASH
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
#endif`,yx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Mx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sx=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wx=`#ifdef USE_AOMAP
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
#endif`,Tx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ax=`#ifdef USE_BATCHING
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
#endif`,Ex=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ix=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Px=`#ifdef USE_IRIDESCENCE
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
#endif`,Lx=`#ifdef USE_BUMPMAP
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
#endif`,Dx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Nx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Ux=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ox=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Bx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,kx=`#define PI 3.141592653589793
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
} // validated`,Vx=`vec3 transformedNormal = objectNormal;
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
#endif`,Hx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Kx=`#ifdef USE_ENVMAP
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
#endif`,Jx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$x=`#ifdef USE_ENVMAP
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
#endif`,Qx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jx=`#ifdef USE_ENVMAP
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
#endif`,t1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,e1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,n1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,i1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,s1=`#ifdef USE_GRADIENTMAP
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
}`,r1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,a1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,o1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,l1=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,c1=`#ifdef USE_ANISOTROPY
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
#endif`,h1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,u1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,f1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,d1=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,p1=`PhysicalMaterial material;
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
#endif`,m1=`uniform sampler2D dfgLUT;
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
}`,g1=`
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
#endif`,x1=`#if defined( RE_IndirectDiffuse )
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
#endif`,_1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,v1=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,y1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,M1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,w1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,E1=`#if defined( USE_POINTS_UV )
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
#endif`,C1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,R1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,P1=`#if defined( USE_MORPHCOLORS )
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
#endif`,L1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,D1=`#ifdef USE_MORPHTARGETS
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
#endif`,N1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,U1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,O1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,z1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,G1=`#ifdef USE_NORMALMAP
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
#endif`,k1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,V1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,H1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,W1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,X1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,q1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Y1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Z1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,K1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,j1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,t_=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,e_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,n_=`float getShadowMask() {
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
}`,i_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,s_=`#ifdef USE_SKINNING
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
#endif`,r_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,a_=`#ifdef USE_SKINNING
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
#endif`,o_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,l_=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,c_=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,h_=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,u_=`#ifdef USE_TRANSMISSION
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
#endif`,f_=`#ifdef USE_TRANSMISSION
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
#endif`,d_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,m_=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,g_=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,x_=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,__=`uniform sampler2D t2D;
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
}`,v_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y_=`uniform float backgroundBlurriness;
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
}`,M_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,S_=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,b_=`#include <common>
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
}`,w_=`#if DEPTH_PACKING == 3200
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
}`,T_=`#define DISTANCE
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
}`,A_=`#define DISTANCE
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
}`,E_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,C_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,R_=`uniform float scale;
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
}`,I_=`uniform vec3 diffuse;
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
}`,P_=`#include <common>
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
}`,L_=`uniform vec3 diffuse;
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
}`,D_=`#define LAMBERT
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
}`,N_=`#define LAMBERT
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
}`,F_=`#define MATCAP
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
}`,U_=`#define MATCAP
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
}`,O_=`#define NORMAL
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
}`,B_=`#define NORMAL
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
}`,z_=`#define PHONG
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
}`,G_=`#define PHONG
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
}`,k_=`#define STANDARD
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
}`,V_=`#define STANDARD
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
}`,H_=`#define TOON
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
}`,W_=`#define TOON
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
}`,X_=`uniform float size;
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
}`,q_=`uniform vec3 diffuse;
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
}`,Y_=`#include <common>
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
}`,Z_=`uniform vec3 color;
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
}`,K_=`uniform float rotation;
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
}`,J_=`uniform vec3 diffuse;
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
}`,De={alphahash_fragment:_x,alphahash_pars_fragment:vx,alphamap_fragment:yx,alphamap_pars_fragment:Mx,alphatest_fragment:Sx,alphatest_pars_fragment:bx,aomap_fragment:wx,aomap_pars_fragment:Tx,batching_pars_vertex:Ax,batching_vertex:Ex,begin_vertex:Cx,beginnormal_vertex:Rx,bsdfs:Ix,iridescence_fragment:Px,bumpmap_pars_fragment:Lx,clipping_planes_fragment:Dx,clipping_planes_pars_fragment:Nx,clipping_planes_pars_vertex:Fx,clipping_planes_vertex:Ux,color_fragment:Ox,color_pars_fragment:Bx,color_pars_vertex:zx,color_vertex:Gx,common:kx,defaultnormal_vertex:Vx,displacementmap_pars_vertex:Hx,displacementmap_vertex:Wx,emissivemap_fragment:Xx,emissivemap_pars_fragment:qx,colorspace_fragment:Yx,colorspace_pars_fragment:Zx,envmap_fragment:Kx,envmap_common_pars_fragment:Jx,envmap_pars_fragment:$x,envmap_pars_vertex:Qx,envmap_physical_pars_fragment:c1,envmap_vertex:jx,fog_vertex:t1,fog_pars_vertex:e1,fog_fragment:n1,fog_pars_fragment:i1,gradientmap_pars_fragment:s1,lightmap_pars_fragment:r1,lights_lambert_fragment:a1,lights_lambert_pars_fragment:o1,lights_pars_begin:l1,lights_toon_fragment:h1,lights_toon_pars_fragment:u1,lights_phong_fragment:f1,lights_phong_pars_fragment:d1,lights_physical_fragment:p1,lights_physical_pars_fragment:m1,lights_fragment_begin:g1,lights_fragment_maps:x1,lights_fragment_end:_1,lightprobes_pars_fragment:v1,logdepthbuf_fragment:y1,logdepthbuf_pars_fragment:M1,logdepthbuf_pars_vertex:S1,logdepthbuf_vertex:b1,map_fragment:w1,map_pars_fragment:T1,map_particle_fragment:A1,map_particle_pars_fragment:E1,metalnessmap_fragment:C1,metalnessmap_pars_fragment:R1,morphinstance_vertex:I1,morphcolor_vertex:P1,morphnormal_vertex:L1,morphtarget_pars_vertex:D1,morphtarget_vertex:N1,normal_fragment_begin:F1,normal_fragment_maps:U1,normal_pars_fragment:O1,normal_pars_vertex:B1,normal_vertex:z1,normalmap_pars_fragment:G1,clearcoat_normal_fragment_begin:k1,clearcoat_normal_fragment_maps:V1,clearcoat_pars_fragment:H1,iridescence_pars_fragment:W1,opaque_fragment:X1,packing:q1,premultiplied_alpha_fragment:Y1,project_vertex:Z1,dithering_fragment:K1,dithering_pars_fragment:J1,roughnessmap_fragment:$1,roughnessmap_pars_fragment:Q1,shadowmap_pars_fragment:j1,shadowmap_pars_vertex:t_,shadowmap_vertex:e_,shadowmask_pars_fragment:n_,skinbase_vertex:i_,skinning_pars_vertex:s_,skinning_vertex:r_,skinnormal_vertex:a_,specularmap_fragment:o_,specularmap_pars_fragment:l_,tonemapping_fragment:c_,tonemapping_pars_fragment:h_,transmission_fragment:u_,transmission_pars_fragment:f_,uv_pars_fragment:d_,uv_pars_vertex:p_,uv_vertex:m_,worldpos_vertex:g_,background_vert:x_,background_frag:__,backgroundCube_vert:v_,backgroundCube_frag:y_,cube_vert:M_,cube_frag:S_,depth_vert:b_,depth_frag:w_,distance_vert:T_,distance_frag:A_,equirect_vert:E_,equirect_frag:C_,linedashed_vert:R_,linedashed_frag:I_,meshbasic_vert:P_,meshbasic_frag:L_,meshlambert_vert:D_,meshlambert_frag:N_,meshmatcap_vert:F_,meshmatcap_frag:U_,meshnormal_vert:O_,meshnormal_frag:B_,meshphong_vert:z_,meshphong_frag:G_,meshphysical_vert:k_,meshphysical_frag:V_,meshtoon_vert:H_,meshtoon_frag:W_,points_vert:X_,points_frag:q_,shadow_vert:Y_,shadow_frag:Z_,sprite_vert:K_,sprite_frag:J_},Jo=class extends jn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new vo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ss(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ti,blending:Nr});r.uniforms.tEquirect.value=e;let a=new En(s,r),l=e.minFilter;return e.minFilter===Ks&&(e.minFilter=Pn),new Ea(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},fh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ea(1,10,null),this._boxMesh=new En(new Ss(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Zs||t.mapping===ur?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ip(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rp(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function dh(n,t,e){return new Jo(n,{minFilter:Ks,generateMipmaps:t,type:ui,colorSpace:co,depthBuffer:e})}function Na(n,t,e){return new Jn({name:n,uniforms:t,vertexShader:De.cube_vert,fragmentShader:e,side:ti,blending:Nr,depthTest:!1,depthWrite:!1})}function Rp(n){return Na(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Ip(n){return Na(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var $_=256,Pp=256,Q_=512,lf=class{constructor(t){this._cubeMapGenerator=new fh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ch(6/r),16),$_),l=Math.min(2*a,Pp),o=2/l,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-o*o/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=dh(a,!1,!1),i.texture.minFilter=Pn);let f=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=j_());let u=this._blurMaterial.uniforms;return u.envMap.value=f.texture,u.falloff.value=-.5/(h*h),u.level.value=Math.log2(f.width/l),u.sourceSize.value=l,u.radius.value=a>16?Math.ceil(4*h/o):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Zs||t.mapping===ur?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ch(s),Pp),Q_);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=dh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function j_(){return Na("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Ht={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new _e}},envmap:{envMap:{value:null},envMapRotation:{value:new _e},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new _e}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new _e}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new _e},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new _e},normalScale:{value:new yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new _e},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new _e}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new _e}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new _e}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0},uvTransform:{value:new _e}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new _e},alphaMap:{value:null},alphaMapTransform:{value:new _e},alphaTest:{value:0}}},Es={basic:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.fog]),vertexShader:De.meshbasic_vert,fragmentShader:De.meshbasic_frag},lambert:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ze(0)},envMapIntensity:{value:1}}]),vertexShader:De.meshlambert_vert,fragmentShader:De.meshlambert_frag},phong:{uniforms:ri([Ht.common,Ht.specularmap,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,Ht.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:De.meshphong_vert,fragmentShader:De.meshphong_frag},standard:{uniforms:ri([Ht.common,Ht.envmap,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.roughnessmap,Ht.metalnessmap,Ht.fog,Ht.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag},toon:{uniforms:ri([Ht.common,Ht.aomap,Ht.lightmap,Ht.emissivemap,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.gradientmap,Ht.fog,Ht.lights,{emissive:{value:new ze(0)}}]),vertexShader:De.meshtoon_vert,fragmentShader:De.meshtoon_frag},matcap:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,Ht.fog,{matcap:{value:null}}]),vertexShader:De.meshmatcap_vert,fragmentShader:De.meshmatcap_frag},points:{uniforms:ri([Ht.points,Ht.fog]),vertexShader:De.points_vert,fragmentShader:De.points_frag},dashed:{uniforms:ri([Ht.common,Ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:De.linedashed_vert,fragmentShader:De.linedashed_frag},depth:{uniforms:ri([Ht.common,Ht.displacementmap]),vertexShader:De.depth_vert,fragmentShader:De.depth_frag},normal:{uniforms:ri([Ht.common,Ht.bumpmap,Ht.normalmap,Ht.displacementmap,{opacity:{value:1}}]),vertexShader:De.meshnormal_vert,fragmentShader:De.meshnormal_frag},sprite:{uniforms:ri([Ht.sprite,Ht.fog]),vertexShader:De.sprite_vert,fragmentShader:De.sprite_frag},background:{uniforms:{uvTransform:{value:new _e},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:De.background_vert,fragmentShader:De.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new _e}},vertexShader:De.backgroundCube_vert,fragmentShader:De.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:De.cube_vert,fragmentShader:De.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:De.equirect_vert,fragmentShader:De.equirect_frag},distance:{uniforms:ri([Ht.common,Ht.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:De.distance_vert,fragmentShader:De.distance_frag},shadow:{uniforms:ri([Ht.lights,Ht.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:De.shadow_vert,fragmentShader:De.shadow_frag}};Es.physical={uniforms:ri([Es.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new _e},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new _e},clearcoatNormalScale:{value:new yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new _e},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new _e},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new _e},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new _e},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new _e},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new _e},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new _e},transmissionSamplerSize:{value:new yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new _e},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new _e},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new _e},anisotropyVector:{value:new yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new _e}}]),vertexShader:De.meshphysical_vert,fragmentShader:De.meshphysical_frag};var hh={r:0,b:0,g:0},tv=new Je,$p=new _e;$p.set(-1,0,0,0,1,0,0,0,1);function ev(n,t,e,i,s,r){let a=new ze(0),l=s===!0?0:1,o,c,h=null,f=0,u=null,d=new WeakMap,x=null;function y(I){let b=I.isScene===!0?I.background:null;if(b&&b.isTexture){let p=b.mapping;(p===Zs||p===ur||p===Go||p===ko)&&I.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=g(I):b=t.get(b)}return b}function g(I){let b=I.background,p=d.get(I);p===void 0&&(p={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){p.texture.removeEventListener("dispose",p.onTextureDispose),p.texture=null,p.renderTarget.dispose(),p.renderTarget=null}},d.set(I,p));let v=I.backgroundBlurriness;if(p.texture!==b||p.version!==b.pmremVersion||p.blurriness!==v){let E=b.image;if(!(E&&(b.isCubeTexture===!0?E.length===6&&E.includes(void 0)===!1:E.height>0)))return null;x===null&&(x=new lf(n)),p.renderTarget=x.fromTexture(b,v,p.renderTarget),p.texture!==b&&(p.texture!==null&&p.texture.removeEventListener("dispose",p.onTextureDispose),b.addEventListener("dispose",p.onTextureDispose),p.texture=b),p.version=b.pmremVersion,p.blurriness=v}return p.renderTarget.texture}function m(I){let b=!1,p=y(I);p===null?A(a,l):p&&p.isColor&&(A(p,1),b=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,r):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(I,b){let p=y(b);p&&p.isCubeTexture?(c===void 0&&(c=new En(new Ss(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Or(Es.backgroundCube.uniforms),vertexShader:Es.backgroundCube.vertexShader,fragmentShader:Es.backgroundCube.fragmentShader,side:ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(v,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=p,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(tv.makeRotationFromEuler(b.backgroundRotation)).transpose(),p.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply($p),c.material.toneMapped=ke.getTransfer(p.colorSpace)!==en,(h!==p||f!==p.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=p,f=p.version,u=n.toneMapping),c.layers.enableAll(),I.unshift(c,c.geometry,c.material,0,0,null)):p&&p.isTexture&&(o===void 0&&(o=new En(new ci(2,2),new Jn({name:"BackgroundMaterial",uniforms:Or(Es.background.uniforms),vertexShader:Es.background.vertexShader,fragmentShader:Es.background.fragmentShader,side:bs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),o.geometry.deleteAttribute("normal"),Object.defineProperty(o.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(o)),o.material.uniforms.t2D.value=p,o.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,o.material.toneMapped=ke.getTransfer(p.colorSpace)!==en,p.matrixAutoUpdate===!0&&p.updateMatrix(),o.material.uniforms.uvTransform.value.copy(p.matrix),(h!==p||f!==p.version||u!==n.toneMapping)&&(o.material.needsUpdate=!0,h=p,f=p.version,u=n.toneMapping),o.layers.enableAll(),I.unshift(o,o.geometry,o.material,0,0,null))}function A(I,b){I.getRGB(hh,ef(n)),e.buffers.color.setClear(hh.r,hh.g,hh.b,b,r)}function M(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),o!==void 0&&(o.geometry.dispose(),o.material.dispose(),o=void 0),d=new WeakMap,x!==null&&(x.dispose(),x=null)}return{getClearColor:function(){return a},setClearColor:function(I,b=1){a.set(I),l=b,A(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(I){l=I,A(a,l)},render:m,addToRenderList:_,dispose:M}}function nv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,a=!1;function l(L,U,D,F,X){let K=!1,H=f(L,F,D,U);r!==H&&(r=H,c(r.object)),K=d(L,F,D,X),K&&x(L,F,D,X),X!==null&&t.update(X,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(L,U,D,F),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(X).buffer))}function o(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function f(L,U,D,F){let X=F.wireframe===!0,K=i[U.id];K===void 0&&(K={},i[U.id]=K);let H=L.isInstancedMesh===!0?L.id:0,tt=K[H];tt===void 0&&(tt={},K[H]=tt);let k=tt[D.id];k===void 0&&(k={},tt[D.id]=k);let et=k[X];return et===void 0&&(et=u(o()),k[X]=et),et}function u(L){let U=[],D=[],F=[];for(let X=0;X<e;X++)U[X]=0,D[X]=0,F[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:D,attributeDivisors:F,object:L,attributes:{},index:null}}function d(L,U,D,F){let X=r.attributes,K=U.attributes,H=0,tt=D.getAttributes();for(let k in tt)if(tt[k].location>=0){let nt=X[k],Vt=K[k];if(Vt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(Vt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(Vt=L.instanceColor)),nt===void 0||nt.attribute!==Vt||Vt&&nt.data!==Vt.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function x(L,U,D,F){let X={},K=U.attributes,H=0,tt=D.getAttributes();for(let k in tt)if(tt[k].location>=0){let nt=K[k];nt===void 0&&(k==="instanceMatrix"&&L.instanceMatrix&&(nt=L.instanceMatrix),k==="instanceColor"&&L.instanceColor&&(nt=L.instanceColor));let Vt={};Vt.attribute=nt,nt&&nt.data&&(Vt.data=nt.data),X[k]=Vt,H++}r.attributes=X,r.attributesNum=H,r.index=F}function y(){let L=r.newAttributes;for(let U=0,D=L.length;U<D;U++)L[U]=0}function g(L){m(L,0)}function m(L,U){let D=r.newAttributes,F=r.enabledAttributes,X=r.attributeDivisors;D[L]=1,F[L]===0&&(n.enableVertexAttribArray(L),F[L]=1),X[L]!==U&&(n.vertexAttribDivisor(L,U),X[L]=U)}function _(){let L=r.newAttributes,U=r.enabledAttributes;for(let D=0,F=U.length;D<F;D++)U[D]!==L[D]&&(n.disableVertexAttribArray(D),U[D]=0)}function A(L,U,D,F,X,K,H){H===!0?n.vertexAttribIPointer(L,U,D,X,K):n.vertexAttribPointer(L,U,D,F,X,K)}function M(L,U,D,F){y();let X=F.attributes,K=D.getAttributes(),H=U.defaultAttributeValues;for(let tt in K){let k=K[tt];if(k.location>=0){let et=X[tt];if(et===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let nt=et.normalized,Vt=et.itemSize,Bt=t.get(et);if(Bt===void 0)continue;let Q=Bt.buffer,Ft=Bt.type,qt=Bt.bytesPerElement,te=Ft===n.INT||Ft===n.UNSIGNED_INT||et.gpuType===Ac;if(et.isInterleavedBufferAttribute){let Nt=et.data,ce=Nt.isInterleavedBuffer===!0?Nt.stride:Nt.itemSize,dn=et.offset;if(Nt.isInstancedInterleavedBuffer||Nt.isInstancedBufferAttribute){for(let ee=0;ee<k.locationSize;ee++)m(k.location+ee,Nt.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Nt.meshPerAttribute*Nt.count)}else for(let ee=0;ee<k.locationSize;ee++)g(k.location+ee);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let ee=0;ee<k.locationSize;ee++)A(k.location+ee,Vt/k.locationSize,Ft,nt,ce*qt,(dn+Vt/k.locationSize*ee)*qt,te)}else{if(et.isInstancedBufferAttribute){for(let Nt=0;Nt<k.locationSize;Nt++)m(k.location+Nt,et.meshPerAttribute);L.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let Nt=0;Nt<k.locationSize;Nt++)g(k.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Q);for(let Nt=0;Nt<k.locationSize;Nt++)A(k.location+Nt,Vt/k.locationSize,Ft,nt,Vt*qt,Vt/k.locationSize*Nt*qt,te)}}else if(H!==void 0){let nt=H[tt];if(nt!==void 0)switch(nt.length){case 2:n.vertexAttrib2fv(k.location,nt);break;case 3:n.vertexAttrib3fv(k.location,nt);break;case 4:n.vertexAttrib4fv(k.location,nt);break;default:n.vertexAttrib1fv(k.location,nt)}}}}_()}function I(){E();for(let L in i){let U=i[L];for(let D in U){let F=U[D];for(let X in F){let K=F[X];for(let H in K)h(K[H].object),delete K[H];delete F[X]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let U=i[L.id];for(let D in U){let F=U[D];for(let X in F){let K=F[X];for(let H in K)h(K[H].object),delete K[H];delete F[X]}}delete i[L.id]}function p(L){for(let U in i){let D=i[U];for(let F in D){let X=D[F];if(X[L.id]===void 0)continue;let K=X[L.id];for(let H in K)h(K[H].object),delete K[H];delete X[L.id]}}}function v(L){for(let U in i){let D=i[U],F=L.isInstancedMesh===!0?L.id:0,X=D[F];if(X!==void 0){for(let K in X){let H=X[K];for(let tt in H)h(H[tt].object),delete H[tt];delete X[K]}delete D[F],Object.keys(D).length===0&&delete i[U]}}}function E(){w(),a=!0,r!==s&&(r=s,c(r.object))}function w(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:E,resetDefaultState:w,dispose:I,releaseStatesOfGeometry:b,releaseStatesOfObject:v,releaseStatesOfProgram:p,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function iv(n,t,e){let i;function s(o){i=o}function r(o,c){n.drawArrays(i,o,c),e.update(c,i,1)}function a(o,c,h){h!==0&&(n.drawArraysInstanced(i,o,c,h),e.update(c,i,h))}function l(o,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,o,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=l}function sv(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let p=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(p.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(p){return!(p!==Si&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(p){let v=p===ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(p!==hi&&p!==Ni&&!v&&i.convert(p)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function o(p){if(p==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";p="mediump"}return p==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=o(c);h!==c&&(xe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&xe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&xe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),A=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),I=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:o,textureFormatReadable:a,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:A,maxFragmentUniforms:M,maxSamples:I,samples:b}}function rv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new es,l=new _e,o={value:null,needsUpdate:!1};this.uniform=o,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let _=r?0:i,A=_*4,M=m.clippingState||null;o.value=M,M=h(x,u,A,d);for(let I=0;I!==A;++I)M[I]=e[I];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){o.value!==e&&(o.value=e,o.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=o.value,x!==!0||g===null){let m=d+y*4,_=u.matrixWorldInverse;l.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let A=0,M=d;A!==y;++A,M+=4)a.copy(f[A]).applyMatrix4(_,l),a.normal.toArray(g,M),g[M+3]=a.constant}o.value=g,o.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,g}}var Lp=256,av=3,ov=20,Qp=256,jp=16,lv=3,cv=new z,hv=new ze,ph=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new fh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:l=cv}=r,o=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=o.autoClear,u=o.autoClearColor,d=o.autoClearDepth,x=o.autoClearStencil,y=t.background;o.autoClear=!0,o.autoClearColor=!0,o.autoClearDepth=!0,o.autoClearStencil=!0,y===null&&(t.background=o.getClearColor(hv));let g=new Ea(i,s,h);return g.position.copy(l),g.update(o,t),o.autoClear=f,o.autoClearColor=u,o.autoClearDepth=d,o.autoClearStencil=x,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Lp,ch(t))}_fromTexture(t,e){t.mapping===Zs||t.mapping===ur?this._setSize(t.image.length===0?Lp:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=dh(t,!1,!1),i=Math.log2(t)-av;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=dh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uv(),this._integrationMaterial=fv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/jp);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-lv)r.roughness.value=l,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let o=l>0?Math.log2(e)+.5*Math.log2(6/(Qp*Math.pow(l,4)))+.5:0;s.roughness.value=l,s.lodBias.value=o,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=dv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function uv(){return Na("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Qp}u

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
	`)}function fv(){return Na("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:jp}},`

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
	`)}function dv(){return Na("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ov}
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
	`)}function pv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?a(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Go||d===ko)if(t.has(u)){let x=t.get(u).texture;return l(x,u.mapping)}else{let x=u.image;if(x&&x.height>0){let y=new Jo(x.height);return y.fromEquirectangularTexture(n,u),t.set(u,y),u.addEventListener("dispose",c),l(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,x=d===Go||d===ko,y=d===Zs||d===ur;if(x||y){let g=e.get(u),m=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new ph(n)),g=x?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),g.texture;if(g!==void 0)return g.texture;{let _=u.image;return x&&_&&_.height>0||y&&_&&o(_)?(i===null&&(i=new ph(n)),g=x?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,e.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function l(u,d){return d===Go?u.mapping=Zs:d===ko&&(u.mapping=ur),u}function o(u){let d=0,x=6;for(let y=0;y<x;y++)u[y]!==void 0&&d++;return d===x}function c(u){let d=u.target;d.removeEventListener("dispose",c);let x=t.get(d);x!==void 0&&(t.delete(d),x.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let x=e.get(d);x!==void 0&&(e.delete(d),x.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function mv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&gs("WebGLRenderer: "+i+" extension not supported."),s}}}function gv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(x=>delete s[x]);function l(x){o(x.target)}function o(x){x.index!==null&&t.remove(x.index);for(let g in x.attributes)t.remove(x.attributes[g]);x.removeEventListener("dispose",l),delete s[x.id],a.unregister(x);let y=r.get(x);y&&(t.remove(y),r.delete(x)),i.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function c(x,y){return s[y.id]!==void 0||(y.addEventListener("dispose",l),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(x){let y=x.attributes;for(let g in y)t.update(y[g],n.ARRAY_BUFFER)}function f(x){let y=x.index,g=x.attributes.position,m=0;if(g===void 0)return;let _=y!==null?y.count:g.count-1,A=g.count>=65535?xo:go,M=new A(Math.ceil(_/3)*6,1),I=M.array;if(y!==null){let p=y.array;m=y.version;for(let v=0,E=0;v<_;v+=3){let w=p[v+0],L=p[v+1],U=p[v+2];I[E++]=w,I[E++]=L,I[E++]=L,I[E++]=U,I[E++]=U,I[E++]=w}}else{m=g.version;for(let p=0,v=0;p<_;p+=3){let E=p+0,w=p+1,L=p+2;I[v++]=E,I[v++]=w,I[v++]=w,I[v++]=L,I[v++]=L,I[v++]=E}}M.version=m;let b=r.get(x);b&&t.remove(b),r.set(x,M)}function u(x){let y=r.get(x);if(y){let g=x.index;g!==null&&y.version<g.version&&f(x)}else f(x);return r.get(x)}function d(){for(let x in s){let y=s[x].deref();y!==void 0&&o(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function xv(n,t,e){let i;function s(f){i=f}let r,a;function l(f){r=f.type,a=f.bytesPerElement}function o(f,u){n.drawElements(i,u,r,f*a),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*a,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let y=0;for(let g=0;g<d;g++)y+=u[g];e.update(y,i,1)}this.setMode=s,this.setIndex=l,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function _v(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(r/3);break;case n.LINES:e.lines+=l*(r/2);break;case n.LINE_STRIP:e.lines+=l*(r-1);break;case n.LINE_LOOP:e.lines+=l*r;break;case n.POINTS:e.points+=l*r;break;default:pe("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function vv(n,t,e){let i=new WeakMap,s=new nn;function r(a,l,o){let c=a.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(l);if(u===void 0||u.count!==f){let E=function(){p.dispose(),i.delete(l),l.removeEventListener("dispose",E)};u!==void 0&&u.texture.dispose();let d=l.morphAttributes.position!==void 0,x=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,g=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],A=0;d===!0&&(A=1),x===!0&&(A=2),y===!0&&(A=3);let M=l.attributes.position.count*A,I=1;M>t.maxTextureSize&&(I=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let b=new Float32Array(M*I*4*f),p=new po(b,M,I,f);p.type=Ni,p.needsUpdate=!0;let v=A*4;for(let w=0;w<f;w++){let L=g[w],U=m[w],D=_[w],F=M*I*4*w;for(let X=0;X<L.count;X++){let K=X*v;d===!0&&(s.fromBufferAttribute(L,X),b[F+K+0]=s.x,b[F+K+1]=s.y,b[F+K+2]=s.z,b[F+K+3]=0),x===!0&&(s.fromBufferAttribute(U,X),b[F+K+4]=s.x,b[F+K+5]=s.y,b[F+K+6]=s.z,b[F+K+7]=0),y===!0&&(s.fromBufferAttribute(D,X),b[F+K+8]=s.x,b[F+K+9]=s.y,b[F+K+10]=s.z,b[F+K+11]=D.itemSize===4?s.w:1)}}u={count:f,texture:p,size:new yt(M,I)},i.set(l,u),l.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)o.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=l.morphTargetsRelative?1:1-d;o.getUniforms().setValue(n,"morphTargetBaseInfluence",x),o.getUniforms().setValue(n,"morphTargetInfluences",c)}o.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),o.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function yv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function l(){r=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:l}}var Mv={[Lu]:"LINEAR_TONE_MAPPING",[Du]:"REINHARD_TONE_MAPPING",[Nu]:"CINEON_TONE_MAPPING",[Fu]:"ACES_FILMIC_TONE_MAPPING",[Ou]:"AGX_TONE_MAPPING",[Bu]:"NEUTRAL_TONE_MAPPING",[Uu]:"CUSTOM_TONE_MAPPING"};function Sv(n,t,e,i,s,r){let a=new jn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,o=null,c=null,h=new Mn;h.setAttribute("position",new de([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new de([0,2,0,0,2,0],2));let f=new uc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new En(h,f),d=new Lr(-1,1,1,-1,0,1),x=null,y=null,g=!1,m,_=null,A=[],M=!1,I=performance.now();this.setSize=function(b,p){a.setSize(b,p),l!==null&&l.setSize(b,p),o!==null&&o.setSize(b,p);for(let v=0;v<A.length;v++){let E=A[v];E.setSize&&E.setSize(b,p)}},this.setEffects=function(b){A=b,M=A.length>0&&A[0].isRenderPass===!0;let p=a.width,v=a.height;A.length>0&&l===null&&(l=new jn(p,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}),o=new jn(p,v,{type:ui,depthBuffer:!1,stencilBuffer:!1}));let E=s===!0&&A.some(w=>w.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&c===null&&(c=new Wi(p,v),r===!0&&(c.format=Ts,c.type=Ur)),a.dispose(),a.depthTexture=E?c:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let w=0;w<A.length;w++){let L=A[w];L.setSize&&L.setSize(p,v),E&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,p){if(g||b.toneMapping===ws&&A.length===0)return!1;if(_=p,p!==null){let v=p.width,E=p.height;(a.width!==v||a.height!==E)&&this.setSize(v,E)}return M===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=ws,!0},this.hasRenderPass=function(){return M},this.end=function(b){b.toneMapping=m,g=!0;let p=performance.now(),v=(p-I)/1e3;I=p;let E=a,w=l;for(let L=0;L<A.length;L++){let U=A[L];U.enabled!==!1&&(U.render(b,w,E,v),U.needsSwap!==!1&&(E=w,w=w===l?o:l))}if(x!==b.outputColorSpace||y!==b.toneMapping){x=b.outputColorSpace,y=b.toneMapping,f.defines={},ke.getTransfer(x)===en&&(f.defines.SRGB_TRANSFER="");let L=Mv[y];L&&(f.defines[L]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=E.texture,b.setRenderTarget(_),b.render(u,d),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),f.dispose()}}var tm=new _i,em=new Wi(1,1),nm=new yo(1),im=new po,sm=new sc,rm=new vo,Dp=[],Np=[],Fp=new Float32Array(16),Up=new Float32Array(9),Op=new Float32Array(4);function Fa(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dp[s];if(r===void 0&&(r=new Float32Array(s),Dp[s]=r),t!==0){i.toArray(r,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(r,l)}return r}function Wn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Xn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gh(n,t){let e=Np[t];e===void 0&&(e=new Int32Array(t),Np[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function bv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2fv(this.addr,t),Xn(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Wn(e,t))return;n.uniform3fv(this.addr,t),Xn(e,t)}}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4fv(this.addr,t),Xn(e,t)}}function Ev(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,i))return;Op.set(i),n.uniformMatrix2fv(this.addr,!1,Op),Xn(e,i)}}function Cv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,i))return;Up.set(i),n.uniformMatrix3fv(this.addr,!1,Up),Xn(e,i)}}function Rv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Wn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Xn(e,t)}else{if(Wn(e,i))return;Fp.set(i),n.uniformMatrix4fv(this.addr,!1,Fp),Xn(e,i)}}function Iv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2iv(this.addr,t),Xn(e,t)}}function Lv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;n.uniform3iv(this.addr,t),Xn(e,t)}}function Dv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4iv(this.addr,t),Xn(e,t)}}function Nv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Wn(e,t))return;n.uniform2uiv(this.addr,t),Xn(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Wn(e,t))return;n.uniform3uiv(this.addr,t),Xn(e,t)}}function Ov(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Wn(e,t))return;n.uniform4uiv(this.addr,t),Xn(e,t)}}function xh(n){return n.version===0&&(n.compareFunction=Ju,n.needsUpdate=!0),n}function Bv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xh(em):r=tm,e.setTexture2D(t||r,s)}function zv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||sm,s)}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xh(nm):r=rm,e.setTextureCube(t||r,s)}function kv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||im,s)}function Vv(n){switch(n){case 5126:return bv;case 35664:return wv;case 35665:return Tv;case 35666:return Av;case 35674:return Ev;case 35675:return Cv;case 35676:return Rv;case 5124:case 35670:return Iv;case 35667:case 35671:return Pv;case 35668:case 35672:return Lv;case 35669:case 35673:return Dv;case 5125:return Nv;case 36294:return Fv;case 36295:return Uv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Bv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return kv}}function Hv(n,t){n.uniform1fv(this.addr,t)}function Wv(n,t){let e=Fa(t,this.size,2);n.uniform2fv(this.addr,e)}function Xv(n,t){let e=Fa(t,this.size,3);n.uniform3fv(this.addr,e)}function qv(n,t){let e=Fa(t,this.size,4);n.uniform4fv(this.addr,e)}function Yv(n,t){let e=Fa(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Zv(n,t){let e=Fa(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Kv(n,t){let e=Fa(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Jv(n,t){n.uniform1iv(this.addr,t)}function $v(n,t){n.uniform2iv(this.addr,t)}function Qv(n,t){n.uniform3iv(this.addr,t)}function jv(n,t){n.uniform4iv(this.addr,t)}function ty(n,t){n.uniform1uiv(this.addr,t)}function ey(n,t){n.uniform2uiv(this.addr,t)}function ny(n,t){n.uniform3uiv(this.addr,t)}function iy(n,t){n.uniform4uiv(this.addr,t)}function sy(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=xh(em):a=tm;for(let l=0;l!==s;++l)e.setTexture2D(t[l]||a,r[l])}function ry(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||sm,r[a])}function ay(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=xh(nm):a=rm;for(let l=0;l!==s;++l)e.setTextureCube(t[l]||a,r[l])}function oy(n,t,e){let i=this.cache,s=t.length,r=gh(e,s);Wn(i,r)||(n.uniform1iv(this.addr,r),Xn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||im,r[a])}function ly(n){switch(n){case 5126:return Hv;case 35664:return Wv;case 35665:return Xv;case 35666:return qv;case 35674:return Yv;case 35675:return Zv;case 35676:return Kv;case 5124:case 35670:return Jv;case 35667:case 35671:return $v;case 35668:case 35672:return Qv;case 35669:case 35673:return jv;case 5125:return ty;case 36294:return ey;case 36295:return ny;case 36296:return iy;case 35678:case 36198:case 36298:case 36306:case 35682:return sy;case 35679:case 36299:case 36307:return ry;case 35680:case 36300:case 36308:case 36293:return ay;case 36289:case 36303:case 36311:case 36292:return oy}}var cf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Vv(e.type)}},hf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ly(e.type)}},uf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let l=s[r];l.setValue(t,e[l.id],i)}}},af=/(\w+)(\])?(\[|\.)?/g;function Bp(n,t){n.seq.push(t),n.map[t.id]=t}function cy(n,t,e){let i=n.name,s=i.length;for(af.lastIndex=0;;){let r=af.exec(i),a=af.lastIndex,l=r[1],o=r[2]==="]",c=r[3];if(o&&(l=l|0),c===void 0||c==="["&&a+2===s){Bp(e,c===void 0?new cf(l,n,t):new hf(l,n,t));break}else{let f=e.map[l];f===void 0&&(f=new uf(l),Bp(e,f)),e=f}}}var Da=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),o=t.getUniformLocation(e,l.name);cy(l,o,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let l=e[r],o=i[l.id];o.needsUpdate!==!1&&l.setValue(t,o.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function zp(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var hy=37297,uy=0;function fy(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Gp=new _e;function dy(n){ke._getMatrix(Gp,ke.workingColorSpace,n);let t=`mat3( ${Gp.elements.map(e=>e.toFixed(4))} )`;switch(ke.getTransfer(n)){case ho:return[t,"LinearTransferOETF"];case en:return[t,"sRGBTransferOETF"];default:return xe("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+fy(n.getShaderSource(t),l)}else return r}function py(n,t){let e=dy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var my={[Lu]:"Linear",[Du]:"Reinhard",[Nu]:"Cineon",[Fu]:"ACESFilmic",[Ou]:"AgX",[Bu]:"Neutral",[Uu]:"Custom"};function gy(n,t){let e=my[t];return e===void 0?(xe("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var uh=new z;function xy(){ke.getLuminanceCoefficients(uh);let n=uh.x.toFixed(4),t=uh.y.toFixed(4),e=uh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _y(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ko).join(`
`)}function vy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function yy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,l=1;r.type===n.FLOAT_MAT2&&(l=2),r.type===n.FLOAT_MAT3&&(l=3),r.type===n.FLOAT_MAT4&&(l=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function Ko(n){return n!==""}function Vp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Hp(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var My=/^[ \t]*#include +<([\w\d./]+)>/gm;function ff(n){return n.replace(My,Sy)}function Sy(n,t){let e=De[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ff(e)}var by=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wp(n){return n.replace(by,wy)}function wy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Xp(n){let t=`precision ${n.precision} float;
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
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var Ty={[zo]:"SHADOWMAP_TYPE_PCF",[Ca]:"SHADOWMAP_TYPE_VSM"};function Ay(n){return Ty[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ey={[ur]:"ENVMAP_MODE_REFRACTION"};function Cy(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ey[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Ry={[Pu]:"ENVMAP_BLENDING_MULTIPLY",[rp]:"ENVMAP_BLENDING_MIX",[ap]:"ENVMAP_BLENDING_ADD"};function Iy(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Ry[n.combine]||"ENVMAP_BLENDING_NONE"}function Py(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,l=e.fragmentShader,o=Ay(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Cy(e),f=Iy(e),u=_y(e),d=vy(r),x=s.createProgram(),y,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ko).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Ko).join(`
`),g.length>0&&(g+=`
`)):(y=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ko).join(`
`),g=[Xp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+o:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ws?"#define TONE_MAPPING":"",e.toneMapping!==ws?De.tonemapping_pars_fragment:"",e.toneMapping!==ws?gy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",De.colorspace_pars_fragment,py("linearToOutputTexel",e.outputColorSpace),xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ko).join(`
`)),a=ff(a),a=Vp(a,e),a=Hp(a,e),l=ff(l),l=Vp(l,e),l=Hp(l,e),a=Wp(a),l=Wp(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",e.glslVersion===$u?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$u?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+y+a,A=m+g+l,M=zp(s,s.VERTEX_SHADER,_),I=zp(s,s.FRAGMENT_SHADER,A);s.attachShader(x,M),s.attachShader(x,I),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function b(w){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(x)||"",U=s.getShaderInfoLog(M)||"",D=s.getShaderInfoLog(I)||"",F=L.trim(),X=U.trim(),K=D.trim(),H=!0,tt=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(H=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,x,M,I);else{let k=kp(s,M,"vertex"),et=kp(s,I,"fragment");pe("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+F+`
`+k+`
`+et)}else F!==""?xe("WebGLProgram: Program Info Log:",F):(X===""||K==="")&&(tt=!1);tt&&(w.diagnostics={runnable:H,programLog:F,vertexShader:{log:X,prefix:y},fragmentShader:{log:K,prefix:g}})}s.deleteShader(M),s.deleteShader(I),p=new Da(s,x),v=yy(s,x)}let p;this.getUniforms=function(){return p===void 0&&b(this),p};let v;this.getAttributes=function(){return v===void 0&&b(this),v};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(x,hy)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=uy++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=M,this.fragmentShader=I,this}var Ly=0,df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pf(t),e.set(t,i)),i}},pf=class{constructor(t){this.id=Ly++,this.code=t,this.usedTimes=0}};function Dy(n){return n===fr||n===qo||n===Yo}function Ny(n,t,e,i,s,r){let a=new ya,l=new df,o=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(p){return o.add(p),p===0?"uv":`uv${p}`}function x(p,v,E,w,L,U){let D=w.fog,F=L.geometry,X=p.isMeshStandardMaterial||p.isMeshLambertMaterial||p.isMeshPhongMaterial?w.environment:null,K=p.isMeshStandardMaterial||p.isMeshLambertMaterial&&!p.envMap||p.isMeshPhongMaterial&&!p.envMap,H=t.get(p.envMap||X,K),tt=u[p.type],k=i.precision;p.precision!==null&&(k=i.getMaxPrecision(p.precision),k!==p.precision&&xe("WebGLProgram.getParameters:",p.precision,"not supported, using",k,"instead."));let et=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,nt=et!==void 0?et.length:0,Vt=0;F.morphAttributes.position!==void 0&&(Vt=1),F.morphAttributes.normal!==void 0&&(Vt=2),F.morphAttributes.color!==void 0&&(Vt=3);let Bt,Q,Ft,qt;if(tt){let Gt=Es[tt];Bt=Gt.vertexShader,Q=Gt.fragmentShader}else{Bt=p.vertexShader,Q=p.fragmentShader;let Gt=l.getVertexShaderStage(p),Se=l.getFragmentShaderStage(p);l.update(p,Gt,Se),Ft=Gt.id,qt=Se.id}let te=n.getRenderTarget(),Nt=n.state.buffers.depth.getReversed(),ce=L.isInstancedMesh===!0,dn=L.isBatchedMesh===!0,ee=!!p.map,ve=!!p.matcap,Fe=!!H,lt=Fe&&H.isPMREMTexture===!0,Lt=!!p.aoMap,Ct=!!p.lightMap,Yt=!!p.bumpMap&&p.wireframe===!1,zt=!!p.normalMap,ye=!!p.displacementMap,ne=!!p.emissiveMap,Ae=!!p.metalnessMap,be=!!p.roughnessMap,we=p.anisotropy>0,B=p.clearcoat>0,tn=p.diffuseRoughness>0,Te=p.dispersion>0,Ee=p.retroreflectivity>0,Rt=p.iridescence>0,xn=p.sheen>0,he=p.transmission>0,me=we&&!!p.anisotropyMap,P=B&&!!p.clearcoatMap,S=B&&!!p.clearcoatNormalMap,Y=B&&!!p.clearcoatRoughnessMap,vt=tn&&!!p.diffuseRoughnessMap,rt=Rt&&!!p.iridescenceMap,It=Rt&&!!p.iridescenceThicknessMap,Pt=xn&&!!p.sheenColorMap,it=xn&&!!p.sheenRoughnessMap,st=!!p.specularMap,Dt=!!p.specularColorMap,Zt=!!p.specularIntensityMap,N=he&&!!p.transmissionMap,j=he&&!!p.thicknessMap,_t=!!p.gradientMap,Mt=!!p.alphaMap,Ot=p.alphaTest>0,kt=!!p.alphaHash,ue=!!p.extensions,gt=ws;p.toneMapped&&(te===null||te.isXRRenderTarget===!0)&&(gt=n.toneMapping);let Me=lt?H.isCompressedCubeTexture?H.image[0].mipmaps:H.mipmaps:null,jt={shaderID:tt,shaderType:p.type,shaderName:p.name,vertexShader:Bt,fragmentShader:Q,defines:p.defines,customVertexShaderID:Ft,customFragmentShaderID:qt,isRawShaderMaterial:p.isRawShaderMaterial===!0,glslVersion:p.glslVersion,precision:k,batching:dn,batchingColor:dn&&L._colorsTexture!==null,instancing:ce,instancingColor:ce&&L.instanceColor!==null,instancingMorph:ce&&L.morphTexture!==null,outputColorSpace:te===null?n.outputColorSpace:te.isXRRenderTarget===!0?te.texture.colorSpace:ke.workingColorSpace,alphaToCoverage:!!p.alphaToCoverage,map:ee,matcap:ve,envMap:Fe,envMapMode:Fe&&H.mapping,envMapPMREM:lt,envMapMaxLod:lt?Me.length-1:null,envMapSize:lt?Me[0].width:null,aoMap:Lt,lightMap:Ct,bumpMap:Yt,normalMap:zt,displacementMap:ye,emissiveMap:ne,normalMapObjectSpace:zt&&p.normalMapType===cp,normalMapTangentSpace:zt&&p.normalMapType===Yu,packedNormalMap:zt&&p.normalMapType===Yu&&Dy(p.normalMap.format),metalnessMap:Ae,roughnessMap:be,anisotropy:we,anisotropyMap:me,clearcoat:B,clearcoatMap:P,clearcoatNormalMap:S,clearcoatRoughnessMap:Y,diffuseRoughness:tn,diffuseRoughnessMap:vt,dispersion:Te,retroreflection:Ee,iridescence:Rt,iridescenceMap:rt,iridescenceThicknessMap:It,sheen:xn,sheenColorMap:Pt,sheenRoughnessMap:it,specularMap:st,specularColorMap:Dt,specularIntensityMap:Zt,transmission:he,transmissionMap:N,thicknessMap:j,gradientMap:_t,opaque:p.transparent===!1&&p.blending===Ra&&p.alphaToCoverage===!1,alphaMap:Mt,alphaTest:Ot,alphaHash:kt,combine:p.combine,mapUv:ee&&d(p.map.channel),aoMapUv:Lt&&d(p.aoMap.channel),lightMapUv:Ct&&d(p.lightMap.channel),bumpMapUv:Yt&&d(p.bumpMap.channel),normalMapUv:zt&&d(p.normalMap.channel),displacementMapUv:ye&&d(p.displacementMap.channel),emissiveMapUv:ne&&d(p.emissiveMap.channel),metalnessMapUv:Ae&&d(p.metalnessMap.channel),roughnessMapUv:be&&d(p.roughnessMap.channel),anisotropyMapUv:me&&d(p.anisotropyMap.channel),clearcoatMapUv:P&&d(p.clearcoatMap.channel),clearcoatNormalMapUv:S&&d(p.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&d(p.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:vt&&d(p.diffuseRoughnessMap.channel),iridescenceMapUv:rt&&d(p.iridescenceMap.channel),iridescenceThicknessMapUv:It&&d(p.iridescenceThicknessMap.channel),sheenColorMapUv:Pt&&d(p.sheenColorMap.channel),sheenRoughnessMapUv:it&&d(p.sheenRoughnessMap.channel),specularMapUv:st&&d(p.specularMap.channel),specularColorMapUv:Dt&&d(p.specularColorMap.channel),specularIntensityMapUv:Zt&&d(p.specularIntensityMap.channel),transmissionMapUv:N&&d(p.transmissionMap.channel),thicknessMapUv:j&&d(p.thicknessMap.channel),alphaMapUv:Mt&&d(p.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(zt||we),vertexNormals:!!F.attributes.normal,vertexColors:p.vertexColors,vertexAlphas:p.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!F.attributes.uv&&(ee||Mt),fog:!!D,useFog:p.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:p.wireframe===!1&&(p.flatShading===!0||F.attributes.normal===void 0&&zt===!1&&(p.isMeshLambertMaterial||p.isMeshPhongMaterial||p.isMeshStandardMaterial||p.isMeshPhysicalMaterial)),sizeAttenuation:p.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:Nt,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:nt,morphTextureStride:Vt,numSunLights:v.sun.length,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numSunLightShadows:v.sunShadowMap.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(Gt=>Gt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:p.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,decodeVideoTexture:ee&&p.map.isVideoTexture===!0&&ke.getTransfer(p.map.colorSpace)===en,decodeVideoTextureEmissive:ne&&p.emissiveMap.isVideoTexture===!0&&ke.getTransfer(p.emissiveMap.colorSpace)===en,premultipliedAlpha:p.premultipliedAlpha,doubleSided:p.side===yi,flipSided:p.side===ti,useDepthPacking:p.depthPacking>=0,depthPacking:p.depthPacking||0,index0AttributeName:p.index0AttributeName,extensionClipCullDistance:ue&&p.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ue&&p.extensions.multiDraw===!0||dn)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:p.customProgramCacheKey()};return jt.vertexUv1s=o.has(1),jt.vertexUv2s=o.has(2),jt.vertexUv3s=o.has(3),o.clear(),jt}function y(p){let v=[];if(p.shaderID?v.push(p.shaderID):(v.push(p.customVertexShaderID),v.push(p.customFragmentShaderID)),p.defines!==void 0)for(let E in p.defines)v.push(E),v.push(p.defines[E]);return p.isRawShaderMaterial===!1&&(g(v,p),m(v,p)),v.push(p.customProgramCacheKey),v.join()}function g(p,v){p.push(v.precision),p.push(v.outputColorSpace),p.push(v.envMapMode),p.push(v.envMapPMREM),p.push(v.envMapMaxLod),p.push(v.envMapSize),p.push(v.mapUv),p.push(v.alphaMapUv),p.push(v.lightMapUv),p.push(v.aoMapUv),p.push(v.bumpMapUv),p.push(v.normalMapUv),p.push(v.displacementMapUv),p.push(v.emissiveMapUv),p.push(v.metalnessMapUv),p.push(v.roughnessMapUv),p.push(v.anisotropyMapUv),p.push(v.clearcoatMapUv),p.push(v.clearcoatNormalMapUv),p.push(v.clearcoatRoughnessMapUv),p.push(v.diffuseRoughnessMapUv),p.push(v.iridescenceMapUv),p.push(v.iridescenceThicknessMapUv),p.push(v.sheenColorMapUv),p.push(v.sheenRoughnessMapUv),p.push(v.specularMapUv),p.push(v.specularColorMapUv),p.push(v.specularIntensityMapUv),p.push(v.transmissionMapUv),p.push(v.thicknessMapUv),p.push(v.combine),p.push(v.fogExp2),p.push(v.sizeAttenuation),p.push(v.morphTargetsCount),p.push(v.numSunLights),p.push(v.numDirLights),p.push(v.numPointLights),p.push(v.numSpotLights),p.push(v.numSpotLightMaps),p.push(v.numHemiLights),p.push(v.numRectAreaLights),p.push(v.numSunLightShadows),p.push(v.numDirLightShadows),p.push(v.numPointLightShadows),p.push(v.numSpotLightShadows),p.push(v.numSpotLightShadowsWithMaps),p.push(v.numLightProbeGrids),p.push(v.shadowMapType),p.push(v.toneMapping),p.push(v.numClippingPlanes),p.push(v.numClipIntersection),p.push(v.depthPacking)}function m(p,v){a.disableAll(),v.instancing&&a.enable(0),v.instancingColor&&a.enable(1),v.instancingMorph&&a.enable(2),v.matcap&&a.enable(3),v.envMap&&a.enable(4),v.normalMapObjectSpace&&a.enable(5),v.normalMapTangentSpace&&a.enable(6),v.clearcoat&&a.enable(7),v.iridescence&&a.enable(8),v.alphaTest&&a.enable(9),v.vertexColors&&a.enable(10),v.vertexAlphas&&a.enable(11),v.vertexUv1s&&a.enable(12),v.vertexUv2s&&a.enable(13),v.vertexUv3s&&a.enable(14),v.vertexTangents&&a.enable(15),v.anisotropy&&a.enable(16),v.alphaHash&&a.enable(17),v.batching&&a.enable(18),v.dispersion&&a.enable(19),v.retroreflection&&a.enable(24),v.diffuseRoughness&&a.enable(25),v.batchingColor&&a.enable(20),v.gradientMap&&a.enable(21),v.packedNormalMap&&a.enable(22),v.vertexNormals&&a.enable(23),p.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reversedDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),v.numLightProbeGrids>0&&a.enable(22),v.hasPositionAttribute&&a.enable(23),p.push(a.mask)}function _(p){let v=u[p.type],E;if(v){let w=Es[v];E=Ap.clone(w.uniforms)}else E=p.uniforms;return E}function A(p,v){let E=h.get(v);return E!==void 0?++E.usedTimes:(E=new Py(n,v,p,s),c.push(E),h.set(v,E)),E}function M(p){if(--p.usedTimes===0){let v=c.indexOf(p);c[v]=c[c.length-1],c.pop(),h.delete(p.cacheKey),p.destroy()}}function I(p){l.remove(p)}function b(){l.dispose()}return{getParameters:x,getProgramCacheKey:y,getUniforms:_,acquireProgram:A,releaseProgram:M,releaseShaderCache:I,programs:c,dispose:b}}function Fy(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function s(a,l,o){n.get(a)[l]=o}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Uy(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function qp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Yp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function l(u,d,x,y,g,m){let _=n[t];return _===void 0?(_={id:u.id,object:u,geometry:d,material:x,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:m},n[t]=_):(_.id=u.id,_.object=u,_.geometry=d,_.material=x,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=m),t++,_}function o(u,d,x,y,g,m,_){_.reversedDepth===!0&&(g=-g);let A=l(u,d,x,y,g,m);x.transmission>0?i.push(A):x.transparent===!0?s.push(A):e.push(A)}function c(u,d,x,y,g,m){let _=l(u,d,x,y,g,m);x.transmission>0?i.unshift(_):x.transparent===!0?s.unshift(_):e.unshift(_)}function h(u,d){e.length>1&&e.sort(u||Uy),i.length>1&&i.sort(d||qp),s.length>1&&s.sort(d||qp)}function f(){for(let u=t,d=n.length;u<d;u++){let x=n[u];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:f,sort:h}}function Oy(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Yp,n.set(i,[a])):s>=r.length?(a=new Yp,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function By(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new ze};break;case"SpotLight":e={position:new z,direction:new z,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new ze,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":e={color:new ze,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function zy(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gy=0;function ky(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vy(n){let t=new By,e=zy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new z,r=new Je,a=new Je;function l(c){let h=0,f=0,u=0,d=0,x=0,y=0,g=0,m=0,_=0,A=0,M=0,I=0,b=0,p=0,v=0,E=0;c.sort(ky);for(let L=0,U=c.length;L<U;L++){let D=c[L],F=D.color,X=D.intensity,K=D.distance,H=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===fr?H=D.shadow.map.texture:H=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)h+=F.r*X,f+=F.g*X,u+=F.b*X;else if(D.isSunLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,et=e.get(D);et.shadowIntensity=k.intensity,et.shadowBias=k.bias,et.shadowNormalBias=k.normalBias,et.shadowRadius=k.radius,et.shadowMapSize.copy(k.mapSize).multiply(k.getFrameExtents()),i.sunShadow[x]=et,i.sunShadowMap[x]=H;let nt=k.getViewportCount();for(let Vt=0;Vt<nt;Vt++)i.sunShadowMatrix[y+Vt]=k.getMatrix(Vt),i.sunShadowCascade[y+Vt]=k._cascadeData[Vt];y+=nt,x++}i.sun[d]=tt,d++}else if(D.isDirectionalLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){let k=D.shadow,et=e.get(D);et.shadowIntensity=k.intensity,et.shadowBias=k.bias,et.shadowNormalBias=k.normalBias,et.shadowRadius=k.radius,et.shadowMapSize=k.mapSize,i.directionalShadow[g]=et,i.directionalShadowMap[g]=H,i.directionalShadowMatrix[g]=D.shadow.matrix,I++}i.directional[g]=tt,g++}else if(D.isSpotLight){let tt=t.get(D);tt.position.setFromMatrixPosition(D.matrixWorld),tt.color.copy(F).multiplyScalar(X),tt.distance=K,tt.coneCos=Math.cos(D.angle),tt.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),tt.decay=D.decay,i.spot[_]=tt;let k=D.shadow;if(D.map&&(i.spotLightMap[v]=D.map,v++,k.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[_]=k.matrix,D.castShadow){let et=e.get(D);et.shadowIntensity=k.intensity,et.shadowBias=k.bias,et.shadowNormalBias=k.normalBias,et.shadowRadius=k.radius,et.shadowMapSize=k.mapSize,i.spotShadow[_]=et,i.spotShadowMap[_]=H,p++}_++}else if(D.isRectAreaLight){let tt=t.get(D);tt.color.copy(F).multiplyScalar(X),tt.halfWidth.set(D.width*.5,0,0),tt.halfHeight.set(0,D.height*.5,0),i.rectArea[A]=tt,A++}else if(D.isPointLight){let tt=t.get(D);if(tt.color.copy(D.color).multiplyScalar(D.intensity),tt.distance=D.distance,tt.decay=D.decay,D.castShadow){let k=D.shadow,et=e.get(D);et.shadowIntensity=k.intensity,et.shadowBias=k.bias,et.shadowNormalBias=k.normalBias,et.shadowRadius=k.radius,et.shadowMapSize=k.mapSize,et.shadowCameraNear=k.camera.near,et.shadowCameraFar=k.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=H,i.pointShadowMatrix[m]=D.shadow.matrix,b++}i.point[m]=tt,m++}else if(D.isHemisphereLight){let tt=t.get(D);tt.skyColor.copy(D.color).multiplyScalar(X),tt.groundColor.copy(D.groundColor).multiplyScalar(X),i.hemi[M]=tt,M++}}A>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ht.LTC_FLOAT_1,i.rectAreaLTC2=Ht.LTC_FLOAT_2):(i.rectAreaLTC1=Ht.LTC_HALF_1,i.rectAreaLTC2=Ht.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let w=i.hash;(w.sunLength!==d||w.directionalLength!==g||w.pointLength!==m||w.spotLength!==_||w.rectAreaLength!==A||w.hemiLength!==M||w.numSunShadows!==x||w.numDirectionalShadows!==I||w.numPointShadows!==b||w.numSpotShadows!==p||w.numSpotMaps!==v)&&(i.sun.length=d,i.directional.length=g,i.spot.length=_,i.rectArea.length=A,i.point.length=m,i.hemi.length=M,i.sunShadow.length=x,i.sunShadowMap.length=x,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=I,i.directionalShadowMap.length=I,i.directionalShadowMatrix.length=I,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=p,i.spotShadowMap.length=p,i.spotLightMatrix.length=p+v-E,i.spotLightMap.length=v,i.numSpotLightShadowsWithMaps=E,w.sunLength=d,w.directionalLength=g,w.pointLength=m,w.spotLength=_,w.rectAreaLength=A,w.hemiLength=M,w.numSunShadows=x,w.numDirectionalShadows=I,w.numPointShadows=b,w.numSpotShadows=p,w.numSpotMaps=v,i.version=Gy++)}function o(c,h){let f=0,u=0,d=0,x=0,y=0,g=0,m=h.matrixWorldInverse;for(let _=0,A=c.length;_<A;_++){let M=c[_];if(M.isSunLight){let I=i.sun[f];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),f++}else if(M.isDirectionalLight){let I=i.directional[u];I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),u++}else if(M.isSpotLight){let I=i.spot[x];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),I.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),I.direction.sub(s),I.direction.transformDirection(m),x++}else if(M.isRectAreaLight){let I=i.rectArea[y];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),a.identity(),r.copy(M.matrixWorld),r.premultiply(m),a.extractRotation(r),I.halfWidth.set(M.width*.5,0,0),I.halfHeight.set(0,M.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let I=i.point[d];I.position.setFromMatrixPosition(M.matrixWorld),I.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let I=i.hemi[g];I.direction.setFromMatrixPosition(M.matrixWorld),I.direction.transformDirection(m),g++}}}return{setup:l,setupView:o,state:i}}function Zp(n){let t=new Vy(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function a(f){f.isLightProbeGrid?s.push(f):e.push(f)}function l(f){i.push(f)}function o(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:o,setupLightsView:c,pushLight:a,pushShadow:l}}function Hy(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),l;return a===void 0?(l=new Zp(n),t.set(s,[l])):r>=a.length?(l=new Zp(n),a.push(l)):l=a[r],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var Wy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xy=`uniform sampler2D shadow_pass;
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
}`,qy=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Yy=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Kp=new Je,Zo=new z,of=new z;function Zy(n,t,e){let i=new Ws,s=new yt,r=new yt,a=new nn,l=new fc,o=new dc,c={},h=e.maxTextureSize,f={[bs]:ti,[ti]:bs,[yi]:yi},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new yt},radius:{value:4}},vertexShader:Wy,fragmentShader:Xy}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let x=new Mn;x.setAttribute("position",new ns(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new En(x,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zo;let m=this.type;this.render=function(b,p,v){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===Vd&&(xe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=zo);let E=n.getRenderTarget(),w=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),U=n.state;U.setBlending(Nr),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let D=m!==this.type;D&&p.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(X=>X.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,X=b.length;F<X;F++){let K=b[F],H=K.shadow;if(H===void 0){xe("WebGLShadowMap:",K,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let tt=H.getFrameExtents();s.multiply(tt),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,H.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(H.camera._reversedDepth=k,H.map===null||D===!0){if(H.map!==null&&(H.map.depthTexture!==null&&(H.map.depthTexture.dispose(),H.map.depthTexture=null),H.map.dispose()),this.type===Ca){if(K.isPointLight){xe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}H.map=new jn(s.x,s.y,{format:fr,type:ui,minFilter:Pn,magFilter:Pn,generateMipmaps:!1}),H.map.texture.name=K.name+".shadowMap",H.map.depthTexture=new Wi(s.x,s.y,Ni),H.map.depthTexture.name=K.name+".shadowMapDepth",H.map.depthTexture.format=xs,H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn}else K.isPointLight?(H.map=new Jo(s.x),H.map.depthTexture=new yo(s.x,Mi)):(H.map=new jn(s.x,s.y),H.map.depthTexture=new Wi(s.x,s.y,Mi)),H.map.depthTexture.name=K.name+".shadowMap",H.map.depthTexture.format=xs,this.type===zo?(H.map.depthTexture.compareFunction=k?Ku:Zu,H.map.depthTexture.minFilter=Pn,H.map.depthTexture.magFilter=Pn):(H.map.depthTexture.compareFunction=null,H.map.depthTexture.minFilter=yn,H.map.depthTexture.magFilter=yn);H.camera.updateProjectionMatrix()}H.map.isWebGLCubeRenderTarget!==!0&&(H.map.width!==s.x||H.map.height!==s.y)&&H.map.setSize(s.x,s.y);let et=H.map.isWebGLCubeRenderTarget?6:H.getViewportCount();K.isPointLight!==!0&&H.updateMatrices(K,v);let nt=(H.camera.layers.mask&4294967294)!==0?H.camera.layers:v.layers;for(let Vt=0;Vt<et;Vt++){let Bt=H.getCamera(Vt);if(K.isPointLight){let Q=H.camera,Ft=H.matrix,qt=K.distance||Q.far;qt!==Q.far&&(Q.far=qt,Q.updateProjectionMatrix()),Zo.setFromMatrixPosition(K.matrixWorld),Q.position.copy(Zo),of.copy(Q.position),of.add(qy[Vt]),Q.up.copy(Yy[Vt]),Q.lookAt(of),Q.updateMatrixWorld(),Ft.makeTranslation(-Zo.x,-Zo.y,-Zo.z),Kp.multiplyMatrices(Q.projectionMatrix,Q.matrixWorldInverse),H._frustum.setFromProjectionMatrix(Kp,Q.coordinateSystem,Q.reversedDepth)}if(H.map.isWebGLCubeRenderTarget)n.setRenderTarget(H.map,Vt),n.clear();else{Vt===0&&(n.setRenderTarget(H.map),n.clear());let Q=H.getViewport(Vt);a.set(r.x*Q.x,r.y*Q.y,r.x*Q.z,r.y*Q.w),U.viewport(a)}i=H.getFrustum(Vt),M(p,v,Bt,K,nt,this.type)}H.isPointLightShadow!==!0&&this.type===Ca&&_(H,v),H.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(E,w,L)};function _(b,p){let v=t.update(y);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,d.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),b.mapPass===null?b.mapPass=new jn(s.x,s.y,{format:fr,type:ui}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),u.uniforms.shadow_pass.value=b.map.depthTexture,u.uniforms.resolution.value.set(b.map.width,b.map.height),u.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(p,null,v,u,y,null),d.uniforms.shadow_pass.value=b.mapPass.texture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(p,null,v,d,y,null)}function A(b,p,v,E){let w=null,L=v.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)w=L;else if(w=v.isPointLight===!0?o:l,n.localClippingEnabled&&p.clipShadows===!0&&Array.isArray(p.clippingPlanes)&&p.clippingPlanes.length!==0||p.displacementMap&&p.displacementScale!==0||p.alphaMap&&p.alphaTest>0||p.map&&p.alphaTest>0||p.alphaToCoverage===!0){let U=w.uuid,D=p.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let X=F[D];X===void 0&&(X=w.clone(),F[D]=X,p.addEventListener("dispose",I)),w=X}if(w.visible=p.visible,w.wireframe=p.wireframe,E===Ca?w.side=p.shadowSide!==null?p.shadowSide:p.side:w.side=p.shadowSide!==null?p.shadowSide:f[p.side],w.alphaMap=p.alphaMap,w.alphaTest=p.alphaToCoverage===!0?.5:p.alphaTest,w.map=p.map,w.clipShadows=p.clipShadows,w.clippingPlanes=p.clippingPlanes,w.clipIntersection=p.clipIntersection,w.displacementMap=p.displacementMap,w.displacementScale=p.displacementScale,w.displacementBias=p.displacementBias,w.wireframeLinewidth=p.wireframeLinewidth,w.linewidth=p.linewidth,v.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let U=n.properties.get(w);U.light=v}return w}function M(b,p,v,E,w,L){if(b.visible===!1)return;if(b.layers.test(w)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===Ca)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(v.matrixWorldInverse,b.matrixWorld);let F=t.update(b),X=b.material;if(Array.isArray(X)){let K=F.groups;for(let H=0,tt=K.length;H<tt;H++){let k=K[H],et=X[k.materialIndex];if(et&&et.visible){let nt=A(b,et,E,L);b.onBeforeShadow(n,b,p,v,F,nt,k),n.renderBufferDirect(v,null,F,nt,b,k),b.onAfterShadow(n,b,p,v,F,nt,k)}}}else if(X.visible){let K=A(b,X,E,L);b.onBeforeShadow(n,b,p,v,F,K,null),n.renderBufferDirect(v,null,F,K,b,null),b.onAfterShadow(n,b,p,v,F,K,null)}}let D=b.children;for(let F=0,X=D.length;F<X;F++)M(D[F],p,v,E,w,L)}function I(b){b.target.removeEventListener("dispose",I);for(let v in c){let E=c[v],w=b.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function Ky(n,t){function e(){let N=!1,j=new nn,_t=null,Mt=new nn(0,0,0,0);return{setMask:function(Ot){_t!==Ot&&!N&&(n.colorMask(Ot,Ot,Ot,Ot),_t=Ot)},setLocked:function(Ot){N=Ot},setClear:function(Ot,kt,ue,gt,Me){Me===!0&&(Ot*=gt,kt*=gt,ue*=gt),j.set(Ot,kt,ue,gt),Mt.equals(j)===!1&&(n.clearColor(Ot,kt,ue,gt),Mt.copy(j))},reset:function(){N=!1,_t=null,Mt.set(-1,0,0,0)}}}function i(){let N=!1,j=!1,_t=null,Mt=null,Ot=null;return{setReversed:function(kt){if(j!==kt){let ue=t.get("EXT_clip_control");kt?ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.ZERO_TO_ONE_EXT):ue.clipControlEXT(ue.LOWER_LEFT_EXT,ue.NEGATIVE_ONE_TO_ONE_EXT),j=kt;let gt=Ot;Ot=null,this.setClear(gt)}},getReversed:function(){return j},setTest:function(kt){kt?Nt(n.DEPTH_TEST):ce(n.DEPTH_TEST)},setMask:function(kt){_t!==kt&&!N&&(n.depthMask(kt),_t=kt)},setFunc:function(kt){if(j&&(kt=yp[kt]),Mt!==kt){switch(kt){case ql:n.depthFunc(n.NEVER);break;case Yl:n.depthFunc(n.ALWAYS);break;case Zl:n.depthFunc(n.LESS);break;case sr:n.depthFunc(n.LEQUAL);break;case Kl:n.depthFunc(n.EQUAL);break;case Jl:n.depthFunc(n.GEQUAL);break;case $l:n.depthFunc(n.GREATER);break;case Ql:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Mt=kt}},setLocked:function(kt){N=kt},setClear:function(kt){Ot!==kt&&(Ot=kt,j&&(kt=1-kt),n.clearDepth(kt))},reset:function(){N=!1,_t=null,Mt=null,Ot=null,j=!1}}}function s(){let N=!1,j=null,_t=null,Mt=null,Ot=null,kt=null,ue=null,gt=null,Me=null;return{setTest:function(jt){N||(jt?Nt(n.STENCIL_TEST):ce(n.STENCIL_TEST))},setMask:function(jt){j!==jt&&!N&&(n.stencilMask(jt),j=jt)},setFunc:function(jt,Gt,Se){(_t!==jt||Mt!==Gt||Ot!==Se)&&(n.stencilFunc(jt,Gt,Se),_t=jt,Mt=Gt,Ot=Se)},setOp:function(jt,Gt,Se){(kt!==jt||ue!==Gt||gt!==Se)&&(n.stencilOp(jt,Gt,Se),kt=jt,ue=Gt,gt=Se)},setLocked:function(jt){N=jt},setClear:function(jt){Me!==jt&&(n.clearStencil(jt),Me=jt)},reset:function(){N=!1,j=null,_t=null,Mt=null,Ot=null,kt=null,ue=null,gt=null,Me=null}}}let r=new e,a=new i,l=new s,o={},c=new WeakMap,h={},f={},u={},d=new WeakMap,x=[],y=null,g=!1,m=null,_=null,A=null,M=null,I=null,b=null,p=null,v=new ze(0,0,0),E=0,w=!1,L=null,U=null,D=null,F=null,X=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=tt>=1):k.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=tt>=2);let et=null,nt={},Vt=n.getParameter(n.SCISSOR_BOX),Bt=n.getParameter(n.VIEWPORT),Q=new nn().fromArray(Vt),Ft=new nn().fromArray(Bt);function qt(N,j,_t,Mt){let Ot=new Uint8Array(4),kt=n.createTexture();n.bindTexture(N,kt),n.texParameteri(N,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(N,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ue=0;ue<_t;ue++)N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY?n.texImage3D(j,0,n.RGBA,1,1,Mt,0,n.RGBA,n.UNSIGNED_BYTE,Ot):n.texImage2D(j+ue,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ot);return kt}let te={};te[n.TEXTURE_2D]=qt(n.TEXTURE_2D,n.TEXTURE_2D,1),te[n.TEXTURE_CUBE_MAP]=qt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),te[n.TEXTURE_2D_ARRAY]=qt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),te[n.TEXTURE_3D]=qt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Nt(n.DEPTH_TEST),a.setFunc(sr),zt(!1),ye(Au),Nt(n.CULL_FACE),Ct(Nr);function Nt(N){h[N]!==!0&&(n.enable(N),h[N]=!0)}function ce(N){h[N]!==!1&&(n.disable(N),h[N]=!1)}function dn(N,j){return N===n.FRAMEBUFFER?u[n.DRAW_FRAMEBUFFER]===j&&u[n.READ_FRAMEBUFFER]===j?!1:(n.bindFramebuffer(n.FRAMEBUFFER,j),u[n.DRAW_FRAMEBUFFER]=j,u[n.READ_FRAMEBUFFER]=j,!0):u[N]===j?!1:(n.bindFramebuffer(N,j),u[N]=j,!0)}function ee(N){return N===n.FRAMEBUFFER&&(N=n.DRAW_FRAMEBUFFER),u[N]||null}function ve(N,j){let _t=x,Mt=!1;if(N){_t=d.get(j),_t===void 0&&(_t=[],d.set(j,_t));let Ot=N.textures;if(_t.length!==Ot.length||_t[0]!==n.COLOR_ATTACHMENT0){for(let kt=0,ue=Ot.length;kt<ue;kt++)_t[kt]=n.COLOR_ATTACHMENT0+kt;_t.length=Ot.length,Mt=!0}}else _t[0]!==n.BACK&&(_t[0]=n.BACK,Mt=!0);Mt&&n.drawBuffers(_t)}function Fe(N){return y!==N?(n.useProgram(N),y=N,!0):!1}let lt={[Fr]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Wd]:n.FUNC_REVERSE_SUBTRACT};lt[Xd]=n.MIN,lt[qd]=n.MAX;let Lt={[Yd]:n.ZERO,[Di]:n.ONE,[Zd]:n.SRC_COLOR,[Iu]:n.SRC_ALPHA,[tp]:n.SRC_ALPHA_SATURATE,[Qd]:n.DST_COLOR,[Jd]:n.DST_ALPHA,[Kd]:n.ONE_MINUS_SRC_COLOR,[Ia]:n.ONE_MINUS_SRC_ALPHA,[jd]:n.ONE_MINUS_DST_COLOR,[$d]:n.ONE_MINUS_DST_ALPHA,[ep]:n.CONSTANT_COLOR,[np]:n.ONE_MINUS_CONSTANT_COLOR,[ip]:n.CONSTANT_ALPHA,[sp]:n.ONE_MINUS_CONSTANT_ALPHA};function Ct(N,j,_t,Mt,Ot,kt,ue,gt,Me,jt){if(N===Nr){g===!0&&(ce(n.BLEND),g=!1);return}if(g===!1&&(Nt(n.BLEND),g=!0),N!==Ys){if(N!==m||jt!==w){if((_!==Fr||I!==Fr)&&(n.blendEquation(n.FUNC_ADD),_=Fr,I=Fr),jt)switch(N){case Ra:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFunc(n.ONE,n.ONE);break;case Cu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ru:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:pe("WebGLState: Invalid blending: ",N);break}else switch(N){case Ra:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Eu:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Cu:pe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ru:pe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:pe("WebGLState: Invalid blending: ",N);break}A=null,M=null,b=null,p=null,v.set(0,0,0),E=0,m=N,w=jt}return}Ot=Ot||j,kt=kt||_t,ue=ue||Mt,(j!==_||Ot!==I)&&(n.blendEquationSeparate(lt[j],lt[Ot]),_=j,I=Ot),(_t!==A||Mt!==M||kt!==b||ue!==p)&&(n.blendFuncSeparate(Lt[_t],Lt[Mt],Lt[kt],Lt[ue]),A=_t,M=Mt,b=kt,p=ue),(gt.equals(v)===!1||Me!==E)&&(n.blendColor(gt.r,gt.g,gt.b,Me),v.copy(gt),E=Me),m=N,w=!1}function Yt(N,j){N.side===yi?ce(n.CULL_FACE):Nt(n.CULL_FACE);let _t=N.side===ti;j&&(_t=!_t),zt(_t),N.blending===Ra&&N.transparent===!1?Ct(Nr):Ct(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let Mt=N.stencilWrite;l.setTest(Mt),Mt&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),Ae(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?Nt(n.SAMPLE_ALPHA_TO_COVERAGE):ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function zt(N){L!==N&&(N?n.frontFace(n.CW):n.frontFace(n.CCW),L=N)}function ye(N){N!==Gd?(Nt(n.CULL_FACE),N!==U&&(N===Au?n.cullFace(n.BACK):N===kd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ce(n.CULL_FACE),U=N}function ne(N){N!==D&&(H&&n.lineWidth(N),D=N)}function Ae(N,j,_t){N?(Nt(n.POLYGON_OFFSET_FILL),(F!==j||X!==_t)&&(F=j,X=_t,a.getReversed()&&(j=-j,_t=-_t),n.polygonOffset(j,_t))):ce(n.POLYGON_OFFSET_FILL)}function be(N){N?Nt(n.SCISSOR_TEST):ce(n.SCISSOR_TEST)}function we(N){N===void 0&&(N=n.TEXTURE0+K-1),et!==N&&(n.activeTexture(N),et=N)}function B(N,j,_t){_t===void 0&&(et===null?_t=n.TEXTURE0+K-1:_t=et);let Mt=nt[_t];Mt===void 0&&(Mt={type:void 0,texture:void 0},nt[_t]=Mt),(Mt.type!==N||Mt.texture!==j)&&(et!==_t&&(n.activeTexture(_t),et=_t),n.bindTexture(N,j||te[N]),Mt.type=N,Mt.texture=j)}function tn(){let N=nt[et];N!==void 0&&N.type!==void 0&&(n.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function Te(){try{n.compressedTexImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function Ee(){try{n.compressedTexImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Rt(){try{n.texSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function xn(){try{n.texSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function he(){try{n.compressedTexSubImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function me(){try{n.compressedTexSubImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function P(){try{n.texStorage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function S(){try{n.texStorage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function Y(){try{n.texImage2D(...arguments)}catch(N){pe("WebGLState:",N)}}function vt(){try{n.texImage3D(...arguments)}catch(N){pe("WebGLState:",N)}}function rt(N){return f[N]!==void 0?f[N]:n.getParameter(N)}function It(N,j){f[N]!==j&&(n.pixelStorei(N,j),f[N]=j)}function Pt(N){Q.equals(N)===!1&&(n.scissor(N.x,N.y,N.z,N.w),Q.copy(N))}function it(N){Ft.equals(N)===!1&&(n.viewport(N.x,N.y,N.z,N.w),Ft.copy(N))}function st(N,j){let _t=c.get(j);_t===void 0&&(_t=new WeakMap,c.set(j,_t));let Mt=_t.get(N);Mt===void 0&&(Mt=n.getUniformBlockIndex(j,N.name),n.uniformBlockBinding(j,Mt,Mt),_t.set(N,Mt))}function Dt(N,j,_t){let Ot=c.get(j).get(N);o[Ot]!==_t&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ot,_t),o[Ot]=_t)}function Zt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},et=null,nt={},u={},o={},d=new WeakMap,x=[],y=null,g=!1,m=null,_=null,A=null,M=null,I=null,b=null,p=null,v=new ze(0,0,0),E=0,w=!1,L=null,U=null,D=null,F=null,X=null,Q.set(0,0,n.canvas.width,n.canvas.height),Ft.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),l.reset()}return{buffers:{color:r,depth:a,stencil:l},enable:Nt,disable:ce,bindFramebuffer:dn,getBoundFramebuffer:ee,drawBuffers:ve,useProgram:Fe,setBlending:Ct,setMaterial:Yt,setFlipSided:zt,setCullFace:ye,setLineWidth:ne,setPolygonOffset:Ae,setScissorTest:be,activeTexture:we,bindTexture:B,unbindTexture:tn,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Y,texImage3D:vt,pixelStorei:It,getParameter:rt,updateUBOMapping:st,uniformBlockBinding:Dt,texStorage2D:P,texStorage3D:S,texSubImage2D:Rt,texSubImage3D:xn,compressedTexSubImage2D:he,compressedTexSubImage3D:me,scissor:Pt,viewport:it,reset:Zt}}function Jy(n,t,e,i,s,r,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,o=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new yt,h=new WeakMap,f=new Set,u,d=new WeakMap,x=new Set,y=new FinalizationRegistry(P=>x.delete(P)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(P,S){return g?new OffscreenCanvas(P,S):fo("canvas")}function _(P,S,Y){let vt=1,rt=me(P);if((rt.width>Y||rt.height>Y)&&(vt=Y/Math.max(rt.width,rt.height)),vt<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){let It=Math.floor(vt*rt.width),Pt=Math.floor(vt*rt.height);u===void 0&&(u=m(It,Pt));let it=S?m(It,Pt):u;return it.width=It,it.height=Pt,it.getContext("2d").drawImage(P,0,0,It,Pt),xe("WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+It+"x"+Pt+")."),it}else return"data"in P&&xe("WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),P;return P}function A(P){return P.type===Ni&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:P.generateMipmaps}function M(P){n.generateMipmap(P)}function I(P){return P.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?n.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(P,S,Y,vt,rt,It=!1){if(P!==null){if(n[P]!==void 0)return n[P];xe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Pt;vt&&(Pt=t.get("EXT_texture_norm16"),Pt||xe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let it=S;if(S===n.RED&&(Y===n.FLOAT&&(it=n.R32F),Y===n.HALF_FLOAT&&(it=n.R16F),Y===n.UNSIGNED_BYTE&&(it=n.R8),Y===n.UNSIGNED_SHORT&&Pt&&(it=Pt.R16_EXT),Y===n.SHORT&&Pt&&(it=Pt.R16_SNORM_EXT)),S===n.RED_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.R8UI),Y===n.UNSIGNED_SHORT&&(it=n.R16UI),Y===n.UNSIGNED_INT&&(it=n.R32UI),Y===n.BYTE&&(it=n.R8I),Y===n.SHORT&&(it=n.R16I),Y===n.INT&&(it=n.R32I)),S===n.RG&&(Y===n.FLOAT&&(it=n.RG32F),Y===n.HALF_FLOAT&&(it=n.RG16F),Y===n.UNSIGNED_BYTE&&(it=n.RG8),Y===n.UNSIGNED_SHORT&&Pt&&(it=Pt.RG16_EXT),Y===n.SHORT&&Pt&&(it=Pt.RG16_SNORM_EXT)),S===n.RG_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RG8UI),Y===n.UNSIGNED_SHORT&&(it=n.RG16UI),Y===n.UNSIGNED_INT&&(it=n.RG32UI),Y===n.BYTE&&(it=n.RG8I),Y===n.SHORT&&(it=n.RG16I),Y===n.INT&&(it=n.RG32I)),S===n.RGB_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGB8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGB16UI),Y===n.UNSIGNED_INT&&(it=n.RGB32UI),Y===n.BYTE&&(it=n.RGB8I),Y===n.SHORT&&(it=n.RGB16I),Y===n.INT&&(it=n.RGB32I)),S===n.RGBA_INTEGER&&(Y===n.UNSIGNED_BYTE&&(it=n.RGBA8UI),Y===n.UNSIGNED_SHORT&&(it=n.RGBA16UI),Y===n.UNSIGNED_INT&&(it=n.RGBA32UI),Y===n.BYTE&&(it=n.RGBA8I),Y===n.SHORT&&(it=n.RGBA16I),Y===n.INT&&(it=n.RGBA32I)),S===n.RGB&&(Y===n.UNSIGNED_SHORT&&Pt&&(it=Pt.RGB16_EXT),Y===n.SHORT&&Pt&&(it=Pt.RGB16_SNORM_EXT),Y===n.UNSIGNED_INT_5_9_9_9_REV&&(it=n.RGB9_E5),Y===n.UNSIGNED_INT_10F_11F_11F_REV&&(it=n.R11F_G11F_B10F)),S===n.RGBA){let st=It?ho:ke.getTransfer(rt);Y===n.FLOAT&&(it=n.RGBA32F),Y===n.HALF_FLOAT&&(it=n.RGBA16F),Y===n.UNSIGNED_BYTE&&(it=st===en?n.SRGB8_ALPHA8:n.RGBA8),Y===n.UNSIGNED_SHORT&&Pt&&(it=Pt.RGBA16_EXT),Y===n.SHORT&&Pt&&(it=Pt.RGBA16_SNORM_EXT),Y===n.UNSIGNED_SHORT_4_4_4_4&&(it=n.RGBA4),Y===n.UNSIGNED_SHORT_5_5_5_1&&(it=n.RGB5_A1)}return(it===n.R16F||it===n.R32F||it===n.RG16F||it===n.RG32F||it===n.RGBA16F||it===n.RGBA32F)&&t.get("EXT_color_buffer_float"),it}function p(P,S){let Y;return P?S===null||S===Mi||S===Ur?Y=n.DEPTH24_STENCIL8:S===Ni?Y=n.DEPTH32F_STENCIL8:S===Pa&&(Y=n.DEPTH24_STENCIL8,xe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mi||S===Ur?Y=n.DEPTH_COMPONENT24:S===Ni?Y=n.DEPTH_COMPONENT32F:S===Pa&&(Y=n.DEPTH_COMPONENT16),Y}function v(P,S){return A(P)===!0||P.isFramebufferTexture&&P.minFilter!==yn&&P.minFilter!==Pn?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){let S=new WeakRef(P);i.get(P).__ref=S,x.add(S),y.register(P,S,S)}function w(P){let S=i.get(P).__ref;S!==void 0&&(x.delete(S),y.unregister(S))}function L(P){D(P.target)}function U(P){F(P.target)}function D(P){P.removeEventListener("dispose",L),w(P),K(P),P.isVideoTexture&&h.delete(P),P.isHTMLTexture&&f.delete(P)}function F(P){P.removeEventListener("dispose",U),w(P),tt(P)}function X(){for(let P of x){let S=P.deref();S!==void 0&&(S.isRenderTarget===!0?F(S):D(S))}x.clear(),f.clear()}function K(P){let S=i.get(P);if(S.__webglInit===void 0)return;let Y=P.source,vt=d.get(Y);if(vt){let rt=vt[S.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&H(P),Object.keys(vt).length===0&&d.delete(Y)}i.remove(P)}function H(P){let S=i.get(P);n.deleteTexture(S.__webglTexture);let Y=P.source,vt=d.get(Y);delete vt[S.__cacheKey],a.memory.textures--}function tt(P){let S=i.get(P);S.__depthDisposeCallback&&S.__depthDisposeCallback();let Y=P.depthTexture;if(Y&&Y.renderTarget===P&&D(Y),P.isWebGLCubeRenderTarget)for(let rt=0;rt<6;rt++){if(Array.isArray(S.__webglFramebuffer[rt]))for(let It=0;It<S.__webglFramebuffer[rt].length;It++)n.deleteFramebuffer(S.__webglFramebuffer[rt][It]);else n.deleteFramebuffer(S.__webglFramebuffer[rt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[rt])}else{if(Array.isArray(S.__webglFramebuffer))for(let rt=0;rt<S.__webglFramebuffer.length;rt++)n.deleteFramebuffer(S.__webglFramebuffer[rt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let rt=0;rt<S.__webglColorRenderbuffer.length;rt++)S.__webglColorRenderbuffer[rt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[rt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let vt=P.textures;for(let rt=0,It=vt.length;rt<It;rt++){let Pt=i.get(vt[rt]);Pt.__webglTexture&&(n.deleteTexture(Pt.__webglTexture),a.memory.textures--),i.remove(vt[rt])}i.remove(P)}let k=0;function et(){k=0}function nt(){return k}function Vt(P){k=P}function Bt(){let P=k;return P>=s.maxTextures&&xe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,P}function Q(P){let S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.mipmapsAutoUpdate),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function Ft(P,S){let Y=i.get(P);if(P.isVideoTexture&&xn(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&Y.__version!==P.version){let vt=P.image;if(vt===null)xe("WebGLRenderer: Texture marked for update but no image data found.");else if(vt.complete===!1)xe("WebGLRenderer: Texture marked for update but image is incomplete");else{Ct(Y,P,S);return}}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Y.__webglTexture,n.TEXTURE0+S)}function qt(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ct(Y,P,S);return}else P.isExternalTexture&&(Y.__webglTexture=P.sourceTexture?P.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Y.__webglTexture,n.TEXTURE0+S)}function te(P,S){let Y=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&Y.__version!==P.version){Ct(Y,P,S);return}e.bindTexture(n.TEXTURE_3D,Y.__webglTexture,n.TEXTURE0+S)}function Nt(P,S){let Y=i.get(P);if(P.version>0&&Y.__version!==P.version){Yt(Y,P,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture,n.TEXTURE0+S)}let ce={[xa]:n.REPEAT,[ms]:n.CLAMP_TO_EDGE,[jl]:n.MIRRORED_REPEAT},dn={[yn]:n.NEAREST,[Tc]:n.NEAREST_MIPMAP_NEAREST,[Gu]:n.NEAREST_MIPMAP_LINEAR,[Pn]:n.LINEAR,[op]:n.LINEAR_MIPMAP_NEAREST,[Ks]:n.LINEAR_MIPMAP_LINEAR},ee={[up]:n.NEVER,[Ju]:n.ALWAYS,[fp]:n.LESS,[Zu]:n.LEQUAL,[dp]:n.EQUAL,[Ku]:n.GEQUAL,[pp]:n.GREATER,[mp]:n.NOTEQUAL};function ve(P,S){let Y=S.magFilter,vt=S.minFilter;if(S.type===Ni&&S.format!==xs&&S.format!==Ts&&t.has("OES_texture_float_linear")===!1&&((Y!==yn||vt!==yn&&vt!==Tc)&&gs("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),Y=yn,vt=vt!==yn&&vt!==Pn&&S.mipmaps.length>0?Tc:yn),n.texParameteri(P,n.TEXTURE_WRAP_S,ce[S.wrapS]),n.texParameteri(P,n.TEXTURE_WRAP_T,ce[S.wrapT]),(P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY)&&n.texParameteri(P,n.TEXTURE_WRAP_R,ce[S.wrapR]),n.texParameteri(P,n.TEXTURE_MAG_FILTER,dn[Y]),n.texParameteri(P,n.TEXTURE_MIN_FILTER,dn[vt]),S.compareFunction&&(n.texParameteri(P,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(P,n.TEXTURE_COMPARE_FUNC,ee[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===yn||S.minFilter!==Gu&&S.minFilter!==Ks||S.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let rt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(P,rt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Fe(P,S){let Y=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",L),E(S));let vt=S.source,rt=d.get(vt);rt===void 0&&(rt={},d.set(vt,rt));let It=Q(S);if(It!==P.__cacheKey){rt[It]===void 0&&(rt[It]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Y=!0),rt[It].usedTimes++;let Pt=rt[P.__cacheKey];Pt!==void 0&&(rt[P.__cacheKey].usedTimes--,Pt.usedTimes===0&&H(S)),P.__cacheKey=It,P.__webglTexture=rt[It].texture}return Y}function lt(P,S,Y){return Math.floor(Math.floor(P/Y)/S)}function Lt(P,S,Y,vt){let It=P.updateRanges;if(It.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,S.width,S.height,Y,vt,S.data);else{It.sort((Zt,N)=>Zt.start-N.start);let Pt=0;for(let Zt=1;Zt<It.length;Zt++){let N=It[Pt],j=It[Zt],_t=N.start+N.count,Mt=lt(j.start,S.width,4),Ot=lt(N.start,S.width,4);j.start<=_t+1&&Mt===Ot&&lt(j.start+j.count-1,S.width,4)===Mt?N.count=Math.max(N.count,j.start+j.count-N.start):(++Pt,It[Pt]=j)}It.length=Pt+1;let it=e.getParameter(n.UNPACK_ROW_LENGTH),st=e.getParameter(n.UNPACK_SKIP_PIXELS),Dt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,S.width);for(let Zt=0,N=It.length;Zt<N;Zt++){let j=It[Zt],_t=Math.floor(j.start/4),Mt=Math.ceil(j.count/4),Ot=_t%S.width,kt=Math.floor(_t/S.width),ue=Mt,gt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Ot),e.pixelStorei(n.UNPACK_SKIP_ROWS,kt),e.texSubImage2D(n.TEXTURE_2D,0,Ot,kt,ue,gt,Y,vt,S.data)}P.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,it),e.pixelStorei(n.UNPACK_SKIP_PIXELS,st),e.pixelStorei(n.UNPACK_SKIP_ROWS,Dt)}}function Ct(P,S,Y){let vt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(vt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(vt=n.TEXTURE_3D);let rt=Fe(P,S),It=S.source;e.bindTexture(vt,P.__webglTexture,n.TEXTURE0+Y);let Pt=i.get(It);if(It.version!==Pt.__version||rt===!0){if(e.activeTexture(n.TEXTURE0+Y),(typeof ImageBitmap<"u"&&S.image instanceof ImageBitmap)===!1){let gt=ke.getPrimaries(ke.workingColorSpace),Me=S.colorSpace===Js?null:ke.getPrimaries(S.colorSpace),jt=S.colorSpace===Js||gt===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment);let st=_(S.image,!1,s.maxTextureSize);st=he(S,st);let Dt=r.convert(S.format,S.colorSpace),Zt=r.convert(S.type),N=b(S.internalFormat,Dt,Zt,S.normalized,S.colorSpace,S.isVideoTexture);ve(vt,S);let j,_t=S.mipmaps,Mt=S.isVideoTexture!==!0,Ot=Pt.__version===void 0||rt===!0,kt=It.dataReady,ue=v(S,st);if(S.isDepthTexture)N=p(S.format===Ts,S.type),Ot&&(Mt?e.texStorage2D(n.TEXTURE_2D,1,N,st.width,st.height):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,Dt,Zt,null));else if(S.isDataTexture)if(_t.length>0){Mt&&Ot&&e.texStorage2D(n.TEXTURE_2D,ue,N,_t[0].width,_t[0].height);for(let gt=0,Me=_t.length;gt<Me;gt++)j=_t[gt],Mt?kt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,Dt,Zt,j.data):e.texImage2D(n.TEXTURE_2D,gt,N,j.width,j.height,0,Dt,Zt,j.data);S.generateMipmaps=!1}else Mt?(Ot&&e.texStorage2D(n.TEXTURE_2D,ue,N,st.width,st.height),kt&&Lt(S,st,Dt,Zt)):e.texImage2D(n.TEXTURE_2D,0,N,st.width,st.height,0,Dt,Zt,st.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Mt&&Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,N,_t[0].width,_t[0].height,st.depth);for(let gt=0,Me=_t.length;gt<Me;gt++)if(j=_t[gt],S.format!==Si)if(Dt!==null)if(Mt){if(kt)if(S.layerUpdates.size>0){let jt=rf(j.width,j.height,S.format,S.type);for(let Gt of S.layerUpdates){let Se=j.data.subarray(Gt*jt/j.data.BYTES_PER_ELEMENT,(Gt+1)*jt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,Gt,j.width,j.height,1,Dt,Se)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,Dt,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,gt,N,j.width,j.height,st.depth,0,j.data,0,0);else xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Mt?kt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,gt,0,0,0,j.width,j.height,st.depth,Dt,Zt,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,gt,N,j.width,j.height,st.depth,0,Dt,Zt,j.data);S.layerUpdates.size>0&&S.clearLayerUpdates()}else{Mt&&Ot&&e.texStorage2D(n.TEXTURE_2D,ue,N,_t[0].width,_t[0].height);for(let gt=0,Me=_t.length;gt<Me;gt++)j=_t[gt],S.format!==Si?Dt!==null?Mt?kt&&e.compressedTexSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,Dt,j.data):e.compressedTexImage2D(n.TEXTURE_2D,gt,N,j.width,j.height,0,j.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Mt?kt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,j.width,j.height,Dt,Zt,j.data):e.texImage2D(n.TEXTURE_2D,gt,N,j.width,j.height,0,Dt,Zt,j.data)}else if(S.isDataArrayTexture)if(Mt){if(Ot&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ue,N,st.width,st.height,st.depth),kt)if(S.layerUpdates.size>0){let gt=rf(st.width,st.height,S.format,S.type);for(let Me of S.layerUpdates){let jt=st.data.subarray(Me*gt/st.data.BYTES_PER_ELEMENT,(Me+1)*gt/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Me,st.width,st.height,1,Dt,Zt,jt)}S.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,Dt,Zt,st.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,N,st.width,st.height,st.depth,0,Dt,Zt,st.data);else if(S.isData3DTexture)Mt?(Ot&&e.texStorage3D(n.TEXTURE_3D,ue,N,st.width,st.height,st.depth),kt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,Dt,Zt,st.data)):e.texImage3D(n.TEXTURE_3D,0,N,st.width,st.height,st.depth,0,Dt,Zt,st.data);else if(S.isFramebufferTexture){if(Ot)if(Mt)e.texStorage2D(n.TEXTURE_2D,ue,N,st.width,st.height);else{let gt=st.width,Me=st.height;for(let jt=0;jt<ue;jt++)e.texImage2D(n.TEXTURE_2D,jt,N,gt,Me,0,Dt,Zt,null),gt>>=1,Me>>=1}}else if(S.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let gt=n.canvas;if(gt.getAttribute("content")!=="drawable"&&gt.setAttribute("content","drawable"),st.hasAttribute("drawable")||st.setAttribute("drawable",""),st.parentNode!==gt){gt.appendChild(st),f.add(S),gt.onpaint=Se=>{let Tn=Se.changedElements;for(let xi of f)Tn.includes(xi.image)&&(xi.needsUpdate=!0)},gt.requestPaint();return}let Me;try{Me=gt.getElementImageDefaultSize(st)}catch(Se){if(Se.name!=="InvalidStateError")throw Se;gt.requestPaint();return}let jt=Math.ceil(Me.width),Gt=Math.ceil(Me.height);if(jt===0||Gt===0)return;(Ot||P.__width!==jt||P.__height!==Gt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,jt,Gt,0,n.RGBA,n.UNSIGNED_BYTE,null),P.__width=jt,P.__height=Gt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,st,{width:jt,height:Gt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(_t.length>0){if(Mt&&Ot){let gt=me(_t[0]);e.texStorage2D(n.TEXTURE_2D,ue,N,gt.width,gt.height)}for(let gt=0,Me=_t.length;gt<Me;gt++)j=_t[gt],Mt?kt&&e.texSubImage2D(n.TEXTURE_2D,gt,0,0,Dt,Zt,j):e.texImage2D(n.TEXTURE_2D,gt,N,Dt,Zt,j);S.generateMipmaps=!1}else if(Mt){if(Ot){let gt=me(st);e.texStorage2D(n.TEXTURE_2D,ue,N,gt.width,gt.height)}kt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Dt,Zt,st)}else e.texImage2D(n.TEXTURE_2D,0,N,Dt,Zt,st);A(S)&&S.mipmapsAutoUpdate===!0&&M(vt),Pt.__version=It.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function Yt(P,S,Y){if(S.image.length!==6)return;let vt=Fe(P,S),rt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,P.__webglTexture,n.TEXTURE0+Y);let It=i.get(rt);if(rt.version!==It.__version||vt===!0){e.activeTexture(n.TEXTURE0+Y);let Pt=ke.getPrimaries(ke.workingColorSpace),it=S.colorSpace===Js?null:ke.getPrimaries(S.colorSpace),st=S.colorSpace===Js||Pt===it?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,st);let Dt=S.isCompressedTexture||S.image[0].isCompressedTexture,Zt=S.image[0]&&S.image[0].isDataTexture,N=[];for(let Gt=0;Gt<6;Gt++)!Dt&&!Zt?N[Gt]=_(S.image[Gt],!0,s.maxCubemapSize):N[Gt]=Zt?S.image[Gt].image:S.image[Gt],N[Gt]=he(S,N[Gt]);let j=N[0],_t=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),Ot=b(S.internalFormat,_t,Mt,S.normalized,S.colorSpace),kt=S.isVideoTexture!==!0,ue=It.__version===void 0||vt===!0,gt=rt.dataReady,Me=v(S,j);ve(n.TEXTURE_CUBE_MAP,S);let jt;if(S.isDepthTexture){if(Ot=p(S.format===Ts,S.type),ue)if(kt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Ot,j.width,j.height);else for(let Gt=0;Gt<6;Gt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ot,j.width,j.height,0,_t,Mt,null)}else if(Dt){kt&&ue&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ot,j.width,j.height);for(let Gt=0;Gt<6;Gt++){jt=N[Gt].mipmaps;for(let Se=0;Se<jt.length;Se++){let Tn=jt[Se];S.format!==Si?_t!==null?kt?gt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,0,0,Tn.width,Tn.height,_t,Tn.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,Ot,Tn.width,Tn.height,0,Tn.data):xe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,0,0,Tn.width,Tn.height,_t,Mt,Tn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se,Ot,Tn.width,Tn.height,0,_t,Mt,Tn.data)}}}else{if(jt=S.mipmaps,kt&&ue){jt.length>0&&Me++;let Gt=me(N[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Me,Ot,Gt.width,Gt.height)}for(let Gt=0;Gt<6;Gt++)if(Zt){kt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,N[Gt].width,N[Gt].height,_t,Mt,N[Gt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ot,N[Gt].width,N[Gt].height,0,_t,Mt,N[Gt].data);for(let Se=0;Se<jt.length;Se++){let xi=jt[Se].image[Gt].image;kt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,0,0,xi.width,xi.height,_t,Mt,xi.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,Ot,xi.width,xi.height,0,_t,Mt,xi.data)}}else{kt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,0,0,_t,Mt,N[Gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,0,Ot,_t,Mt,N[Gt]);for(let Se=0;Se<jt.length;Se++){let Tn=jt[Se];kt?gt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,0,0,_t,Mt,Tn.image[Gt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Gt,Se+1,Ot,_t,Mt,Tn.image[Gt])}}}A(S)&&S.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),It.__version=rt.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function zt(P,S,Y,vt,rt,It){let Pt=r.convert(Y.format,Y.colorSpace),it=r.convert(Y.type),st=b(Y.internalFormat,Pt,it,Y.normalized,Y.colorSpace),Dt=i.get(S),Zt=i.get(Y);if(Zt.__renderTarget=S,!Dt.__hasExternalTextures){let N=Math.max(1,S.width>>It),j=Math.max(1,S.height>>It);rt===n.TEXTURE_3D||rt===n.TEXTURE_2D_ARRAY?e.texImage3D(rt,It,st,N,j,S.depth,0,Pt,it,null):e.texImage2D(rt,It,st,N,j,0,Pt,it,null)}e.bindFramebuffer(n.FRAMEBUFFER,P),Rt(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,vt,rt,Zt.__webglTexture,0,Ee(S)):(rt===n.TEXTURE_2D||rt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,vt,rt,Zt.__webglTexture,It),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(P,S,Y){if(n.bindRenderbuffer(n.RENDERBUFFER,P),S.depthBuffer){let vt=S.depthTexture,rt=vt&&vt.isDepthTexture?vt.type:null,It=p(S.stencilBuffer,rt),Pt=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Rt(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),It,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),It,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,It,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Pt,n.RENDERBUFFER,P)}else{let vt=S.textures;for(let rt=0;rt<vt.length;rt++){let It=vt[rt],Pt=r.convert(It.format,It.colorSpace),it=r.convert(It.type),st=b(It.internalFormat,Pt,it,It.normalized,It.colorSpace);Rt(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee(S),st,S.width,S.height):Y?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee(S),st,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,st,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ne(P,S,Y){let vt=S.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let rt=i.get(S.depthTexture);rt.__renderTarget=S;let It=vt?S.depthTexture.image[0]:S.depthTexture.image;(!rt.__webglTexture||It.width!==S.width||It.height!==S.height)&&(It.width=S.width,It.height=S.height,S.depthTexture.needsUpdate=!0),vt?Nt(S.depthTexture,0):Ft(S.depthTexture,0);let Pt=rt.__webglTexture,it=Ee(S),st=vt?n.TEXTURE_CUBE_MAP_POSITIVE_X+Y:n.TEXTURE_2D,Dt=S.depthTexture.format===Ts?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(S.depthTexture.format===xs)Rt(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,st,Pt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,st,Pt,0);else if(S.depthTexture.format===Ts)Rt(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Dt,st,Pt,0,it):n.framebufferTexture2D(n.FRAMEBUFFER,Dt,st,Pt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ae(P){let S=i.get(P),Y=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){let vt=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),vt){let rt=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,vt.removeEventListener("dispose",rt)};vt.addEventListener("dispose",rt),S.__depthDisposeCallback=rt}S.__boundDepthTexture=vt}if(P.depthTexture&&!S.__autoAllocateDepthBuffer)if(Y)for(let vt=0;vt<6;vt++)ne(S.__webglFramebuffer[vt],P,vt);else P.texture.mipmaps.length>0?ne(S.__webglFramebuffer[0],P,0):ne(S.__webglFramebuffer,P,0);else if(Y){S.__webglDepthbuffer=[];for(let vt=0;vt<6;vt++)if(e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[vt]),S.__webglDepthbuffer[vt]===void 0)S.__webglDepthbuffer[vt]=n.createRenderbuffer(),ye(S.__webglDepthbuffer[vt],P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer[vt];n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,It)}}else if(P.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ye(S.__webglDepthbuffer,P,!1);else{let rt=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,It=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,It),n.framebufferRenderbuffer(n.FRAMEBUFFER,rt,n.RENDERBUFFER,It)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(P,S,Y){let vt=i.get(P);S!==void 0&&zt(vt.__webglFramebuffer,P,P.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Y!==void 0&&Ae(P)}function we(P){let S=P.texture,Y=i.get(P),vt=i.get(S);P.addEventListener("dispose",U),E(P);let rt=P.textures,It=P.isWebGLCubeRenderTarget===!0,Pt=rt.length>1;if(Pt||(vt.__webglTexture===void 0&&(vt.__webglTexture=n.createTexture()),vt.__version=S.version,a.memory.textures++),It){Y.__webglFramebuffer=[];for(let it=0;it<6;it++)if(S.mipmaps.length>0){Y.__webglFramebuffer[it]=[];for(let st=0;st<S.mipmaps.length;st++)Y.__webglFramebuffer[it][st]=n.createFramebuffer()}else Y.__webglFramebuffer[it]=n.createFramebuffer()}else{if(S.mipmaps.length>0){Y.__webglFramebuffer=[];for(let it=0;it<S.mipmaps.length;it++)Y.__webglFramebuffer[it]=n.createFramebuffer()}else Y.__webglFramebuffer=n.createFramebuffer();if(Pt)for(let it=0,st=rt.length;it<st;it++){let Dt=i.get(rt[it]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=n.createTexture(),a.memory.textures++)}if(P.samples>0&&Rt(P)===!1){Y.__webglMultisampledFramebuffer=n.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let it=0;it<rt.length;it++){let st=rt[it];Y.__webglColorRenderbuffer[it]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Y.__webglColorRenderbuffer[it]);let Dt=r.convert(st.format,st.colorSpace),Zt=r.convert(st.type),N=b(st.internalFormat,Dt,Zt,st.normalized,st.colorSpace,P.isXRRenderTarget===!0),j=Ee(P);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,N,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+it,n.RENDERBUFFER,Y.__webglColorRenderbuffer[it])}n.bindRenderbuffer(n.RENDERBUFFER,null),P.depthBuffer&&(Y.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(Y.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(It){e.bindTexture(n.TEXTURE_CUBE_MAP,vt.__webglTexture),ve(n.TEXTURE_CUBE_MAP,S);for(let it=0;it<6;it++)if(S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)zt(Y.__webglFramebuffer[it][st],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,st);else zt(Y.__webglFramebuffer[it],P,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+it,0);A(S)?M(n.TEXTURE_CUBE_MAP):S.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}else if(Pt){for(let it=0,st=rt.length;it<st;it++){let Dt=rt[it],Zt=i.get(Dt),N=n.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(N=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(N,Zt.__webglTexture),ve(N,Dt),zt(Y.__webglFramebuffer,P,Dt,n.COLOR_ATTACHMENT0+it,N,0),A(Dt)&&M(N)}e.unbindTexture()}else{let it=n.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(it=P.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,vt.__webglTexture),ve(it,S),S.mipmaps.length>0)for(let st=0;st<S.mipmaps.length;st++)zt(Y.__webglFramebuffer[st],P,S,n.COLOR_ATTACHMENT0,it,st);else zt(Y.__webglFramebuffer,P,S,n.COLOR_ATTACHMENT0,it,0);A(S)?M(it):S.mipmaps.length>0&&n.texParameteri(it,n.TEXTURE_MAX_LEVEL,S.mipmaps.length-1),e.unbindTexture()}P.depthBuffer&&Ae(P)}function B(P){let S=P.textures;for(let Y=0,vt=S.length;Y<vt;Y++){let rt=S[Y];if(A(rt)&&rt.mipmapsAutoUpdate===!0){let It=I(P),Pt=i.get(rt).__webglTexture;e.bindTexture(It,Pt),M(It),e.unbindTexture()}}}let tn=[];function Te(P){if(P.samples>0){if(Rt(P)===!1){let S=P.textures,Y=P.width,vt=P.height,rt=n.COLOR_BUFFER_BIT,It=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Pt=i.get(P),it=S.length>1;if(it)for(let Dt=0;Dt<S.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let Dt=0;Dt<S.length;Dt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(rt|=n.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(rt|=n.STENCIL_BUFFER_BIT)),it){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Dt]);let Zt=i.get(S[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Zt,0)}n.blitFramebuffer(0,0,Y,vt,0,0,Y,vt,rt,n.NEAREST),o===!0&&(tn.length=0,tn.push(n.COLOR_ATTACHMENT0+Dt),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&tn.push(It),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),it)for(let Dt=0;Dt<S.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Pt.__webglColorRenderbuffer[Dt]);let Zt=i.get(S[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Pt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Zt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&o){let S=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Ee(P){return Math.min(s.maxSamples,P.samples)}function Rt(P){let S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function xn(P){let S=a.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function he(P,S){let Y=P.colorSpace,vt=P.format,rt=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||Y!==co&&Y!==Js&&(ke.getTransfer(Y)===en?(vt!==Si||rt!==hi)&&xe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):pe("WebGLTextures: Unsupported texture color space:",Y)),S}function me(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=Bt,this.resetTextureUnits=et,this.getTextureUnits=nt,this.setTextureUnits=Vt,this.setTexture2D=Ft,this.setTexture2DArray=qt,this.setTexture3D=te,this.setTextureCube=Nt,this.rebindTextures=be,this.setupRenderTarget=we,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=Te,this.setupDepthRenderbuffer=Ae,this.setupFrameBufferTexture=zt,this.useMultisampledRTT=Rt,this.dispose=X}function $y(n,t){function e(i,s=Js){let r,a=ke.getTransfer(s);if(i===hi)return n.UNSIGNED_BYTE;if(i===Ec)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Wu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===ku)return n.BYTE;if(i===Vu)return n.SHORT;if(i===Pa)return n.UNSIGNED_SHORT;if(i===Ac)return n.INT;if(i===Mi)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===ui)return n.HALF_FLOAT;if(i===Xu)return n.ALPHA;if(i===qu)return n.RGB;if(i===Si)return n.RGBA;if(i===xs)return n.DEPTH_COMPONENT;if(i===Ts)return n.DEPTH_STENCIL;if(i===Rc)return n.RED;if(i===Ic)return n.RED_INTEGER;if(i===fr)return n.RG;if(i===Pc)return n.RG_INTEGER;if(i===Lc)return n.RGBA_INTEGER;if(i===Vo||i===Ho||i===Wo||i===Xo)if(a===en)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ho)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Wo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Dc||i===Nc||i===Fc||i===Uc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Dc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Nc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Uc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Oc||i===Bc||i===zc||i===Gc||i===kc||i===qo||i===Vc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Oc||i===Bc)return a===en?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===zc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gc)return r.COMPRESSED_R11_EAC;if(i===kc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===qo)return r.COMPRESSED_RG11_EAC;if(i===Vc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Hc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Kc||i===Jc||i===$c||i===Qc||i===jc||i===th||i===eh||i===nh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Hc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Wc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Xc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Yc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Zc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Kc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Jc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===$c)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Qc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jc)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===th)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===nh)return a===en?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===ih||i===sh||i===rh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===ih)return a===en?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===sh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===rh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ah||i===oh||i===Yo||i===lh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ah)return r.COMPRESSED_RED_RGTC1_EXT;if(i===oh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===lh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ur?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Qy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jy=`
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

}`,mf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new Jn({vertexShader:Qy,fragmentShader:jy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new En(new ci(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gf=class extends _s{constructor(t,e){super();let i=this,s=null,r=1,a=null,l="local-floor",o=1,c=null,h=null,f=null,u=null,d=null,x=null,y=typeof XRWebGLBinding<"u",g=new mf,m={},_=e.getContextAttributes(),A=null,M=null,I=[],b=[],p=new yt,v=null,E=null,w=new li;w.viewport=new nn;let L=new li;L.viewport=new nn;let U=[w,L],D=new wc,F=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Q){let Ft=I[Q];return Ft===void 0&&(Ft=new Ma,I[Q]=Ft),Ft.getTargetRaySpace()},this.getControllerGrip=function(Q){let Ft=I[Q];return Ft===void 0&&(Ft=new Ma,I[Q]=Ft),Ft.getGripSpace()},this.getHand=function(Q){let Ft=I[Q];return Ft===void 0&&(Ft=new Ma,I[Q]=Ft),Ft.getHandSpace()};function K(Q){let Ft=b.indexOf(Q.inputSource);if(Ft===-1)return;let qt=I[Ft];qt!==void 0&&(qt.update(Q.inputSource,Q.frame,c||a),qt.dispatchEvent({type:Q.type,data:Q.inputSource}))}function H(){s.removeEventListener("select",K),s.removeEventListener("selectstart",K),s.removeEventListener("selectend",K),s.removeEventListener("squeeze",K),s.removeEventListener("squeezestart",K),s.removeEventListener("squeezeend",K),s.removeEventListener("end",H),s.removeEventListener("inputsourceschange",tt);for(let Q=0;Q<I.length;Q++){let Ft=b[Q];Ft!==null&&(b[Q]=null,I[Q].disconnect(Ft))}F=null,X=null,g.reset();for(let Q in m)delete m[Q];if(t.setRenderTarget(A),d=null,u=null,f=null,s=null,M=null,Bt.stop(),i.isPresenting=!1,t.setPixelRatio(v),t.setSize(p.width,p.height,!1),E!==null){let Q=E.camera;Q.fov=E.fov,Q.zoom=E.zoom,Q.updateProjectionMatrix(),E=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Q){r=Q,i.isPresenting===!0&&xe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Q){l=Q,i.isPresenting===!0&&xe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Q){c=Q},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(Q){if(s=Q,s!==null){if(A=t.getRenderTarget(),s.addEventListener("select",K),s.addEventListener("selectstart",K),s.addEventListener("selectend",K),s.addEventListener("squeeze",K),s.addEventListener("squeezestart",K),s.addEventListener("squeezeend",K),s.addEventListener("end",H),s.addEventListener("inputsourceschange",tt),_.xrCompatible!==!0&&await e.makeXRCompatible(),v=t.getPixelRatio(),t.getSize(p),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let qt=null,te=null,Nt=null;_.depth&&(Nt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,qt=_.stencil?Ts:xs,te=_.stencil?Ur:Mi);let ce={colorFormat:e.RGBA8,depthFormat:Nt,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(ce),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),M=new jn(u.textureWidth,u.textureHeight,{format:Si,type:hi,depthTexture:new Wi(u.textureWidth,u.textureHeight,te,void 0,void 0,void 0,void 0,void 0,void 0,qt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let qt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,qt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new jn(d.framebufferWidth,d.framebufferHeight,{format:Si,type:hi,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(o),c=null,a=await s.requestReferenceSpace(l),Bt.setContext(s),Bt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function tt(Q){for(let Ft=0;Ft<Q.removed.length;Ft++){let qt=Q.removed[Ft],te=b.indexOf(qt);te>=0&&(b[te]=null,I[te].disconnect(qt))}for(let Ft=0;Ft<Q.added.length;Ft++){let qt=Q.added[Ft],te=b.indexOf(qt);if(te===-1){for(let ce=0;ce<I.length;ce++)if(ce>=b.length){b.push(qt),te=ce;break}else if(b[ce]===null){b[ce]=qt,te=ce;break}if(te===-1)break}let Nt=I[te];Nt&&Nt.connect(qt)}}function k(Q,Ft){Ft===null?Q.matrixWorld.copy(Q.matrix):Q.matrixWorld.multiplyMatrices(Ft.matrixWorld,Q.matrix),Q.matrixWorldInverse.copy(Q.matrixWorld).invert()}this.updateCamera=function(Q){if(s===null)return;let Ft=Q.near,qt=Q.far;g.texture!==null&&(g.depthNear>0&&(Ft=g.depthNear),g.depthFar>0&&(qt=g.depthFar)),D.near=L.near=w.near=Ft,D.far=L.far=w.far=qt,(F!==D.near||X!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),F=D.near,X=D.far),D.layers.mask=Q.layers.mask|6,w.layers.mask=D.layers.mask&-5,L.layers.mask=D.layers.mask&-3;let te=Q.parent,Nt=D.cameras;k(D,te);for(let ce=0;ce<Nt.length;ce++)k(Nt[ce],te);D.projectionMatrix.copy(w.projectionMatrix),D.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&Q.isPerspectiveCamera&&(E={camera:Q,fov:Q.fov,zoom:Q.zoom}),et(Q,D,te)};function et(Q,Ft,qt){qt===null?Q.matrix.copy(Ft.matrixWorld):(Q.matrix.copy(qt.matrixWorld),Q.matrix.invert(),Q.matrix.multiply(Ft.matrixWorld)),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.updateMatrixWorld(!0),Q.projectionMatrix.copy(Ft.projectionMatrix),Q.projectionMatrixInverse.copy(Ft.projectionMatrixInverse),Q.isPerspectiveCamera&&(Q.fov=ec*2*Math.atan(1/Q.projectionMatrix.elements[5]),Q.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(u===null&&d===null))return o},this.setFoveation=function(Q){o=Q,u!==null&&(u.fixedFoveation=Q),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=Q)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Q){return m[Q]};let nt=null;function Vt(Q,Ft){if(h=Ft.getViewerPose(c||a),x=Ft,h!==null){let qt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let te=!1;qt.length!==D.cameras.length&&(D.cameras.length=0,te=!0);for(let ee=0;ee<qt.length;ee++){let ve=qt[ee],Fe=null;if(d!==null)Fe=d.getViewport(ve);else{let Lt=f.getViewSubImage(u,ve);Fe=Lt.viewport,ee===0&&(t.setRenderTargetTextures(M,Lt.colorTexture,Lt.depthStencilTexture),t.setRenderTarget(M))}let lt=U[ee];lt===void 0&&(lt=new li,lt.layers.enable(ee),lt.viewport=new nn,U[ee]=lt),lt.matrix.fromArray(ve.transform.matrix),lt.matrix.decompose(lt.position,lt.quaternion,lt.scale),lt.projectionMatrix.fromArray(ve.projectionMatrix),lt.projectionMatrixInverse.copy(lt.projectionMatrix).invert(),lt.viewport.set(Fe.x,Fe.y,Fe.width,Fe.height),ee===0&&(D.matrix.copy(lt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),te===!0&&D.cameras.push(lt)}let Nt=s.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){f=i.getBinding();let ee=f.getDepthInformation(qt[0]);ee&&ee.isValid&&ee.texture&&g.init(ee,s.renderState)}if(Nt&&Nt.includes("camera-access")&&y){t.state.unbindTexture(),f=i.getBinding();for(let ee=0;ee<qt.length;ee++){let ve=qt[ee].camera;if(ve){let Fe=m[ve];Fe||(Fe=new Mo,m[ve]=Fe);let lt=f.getCameraImage(ve);Fe.sourceTexture=lt}}}}for(let qt=0;qt<I.length;qt++){let te=b[qt],Nt=I[qt];te!==null&&Nt!==void 0&&Nt.update(te,Ft,c||a)}nt&&nt(Q,Ft),Ft.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Ft}),x=null}let Bt=new Jp;Bt.setAnimationLoop(Vt),this.setAnimationLoop=function(Q){nt=Q},this.dispose=function(){}}},tM=new Je,am=new _e;am.set(-1,0,0,0,1,0,0,0,1);function eM(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,ef(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,A,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),u(g,m),m.isMeshPhysicalMaterial&&d(g,m,M)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),y(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&l(g,m)):m.isPointsMaterial?o(g,m,_,A):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ti&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ti&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),A=_.envMap,M=_.envMapRotation;A&&(g.envMap.value=A,g.envMapRotation.value.setFromMatrix4(tM.makeRotationFromEuler(M)).transpose(),A.isCubeTexture&&A.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(am),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function l(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function o(g,m,_,A){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=A*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function u(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function d(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ti&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function y(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function nM(n,t,e,i){let s={},r={};function a(_,A){let M=A.program;i.uniformBlockBinding(_,M,s[_.id])}function l(_,A){let M=s[_.id];M===void 0&&(x(_),M=o(_),s[_.id]=M,_.addEventListener("dispose",g));let I=A.program;i.updateUBOMapping(_,I);let b=t.render.frame;r[_.id]!==b&&(c(_),r[_.id]=b)}function o(_){let A=n.createBuffer(),M=_.__size,I=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,A),n.bufferData(n.UNIFORM_BUFFER,M,I),n.bindBuffer(n.UNIFORM_BUFFER,null),A}function c(_){let A=s[_.id],M=_.uniforms,I=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,A);for(let b=0,p=M.length;b<p;b++){let v=M[b];if(Array.isArray(v))for(let E=0,w=v.length;E<w;E++)h(v[E],b,E,I);else h(v,b,0,I)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,A,M,I){if(u(_,A,M,I)===!0){let b=_.__offset,p=_.value;if(Array.isArray(p)){let v=0;for(let E=0;E<p.length;E++){let w=p[E],L=y(w,!0);f(w,_.__data,v),v+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else f(p,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,_.__data)}}function f(_,A,M){typeof _=="number"||typeof _=="boolean"?A[M]=_:_.isMatrix3?(A[M]=_.elements[0],A[M+1]=_.elements[1],A[M+2]=_.elements[2],A[M+3]=0,A[M+4]=_.elements[3],A[M+5]=_.elements[4],A[M+6]=_.elements[5],A[M+7]=0,A[M+8]=_.elements[6],A[M+9]=_.elements[7],A[M+10]=_.elements[8],A[M+11]=0):ArrayBuffer.isView(_)?A.set(_.subarray(0,A.length-M),M):_.toArray(A,M)}function u(_,A,M,I){let b=_.value,p=A+"_"+M;if(Array.isArray(b)){I[p]===void 0&&(I[p]=[]);let v=I[p],E=!1;for(let w=0;w<b.length;w++)d(b[w],v,w)===!0&&(E=!0);return E}return d(b,I,p)}function d(_,A,M){if(A[M]===void 0)return typeof _=="number"||typeof _=="boolean"?A[M]=_:ArrayBuffer.isView(_)?A[M]=_.slice():A[M]=_.clone(),!0;{let I=A[M];if(typeof _=="number"||typeof _=="boolean"){if(I!==_)return A[M]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(I.equals(_)===!1)return I.copy(_),!0}}return!1}function x(_){let A=_.uniforms,M=0,I=16;for(let p=0,v=A.length;p<v;p++){let E=Array.isArray(A[p])?A[p]:[A[p]];for(let w=0,L=E.length;w<L;w++){let U=E[w],D=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(A[p])||Array.isArray(U.value),X=M;for(let H=0,tt=D.length;H<tt;H++){let k=D[H],et=y(k,F),nt=M%I,Vt=nt%et.boundary,Bt=nt+Vt;M+=Vt,Bt!==0&&I-Bt<et.storage&&(M+=I-Bt),H===0&&(X=M),M+=et.storage}let K=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new K((M-X)/Float32Array.BYTES_PER_ELEMENT),U.__offset=X}}let b=M%I;return b>0&&(M+=I-b),_.__size=M,_.__cache={},this}function y(_,A){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=16,M.storage=48):_.isMatrix4?(M.boundary=16,M.storage=64):_.isTexture?xe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(M.boundary=16,M.storage=_.byteLength):xe("WebGLRenderer: Unsupported uniform value type.",_),A===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function g(_){let A=_.target;A.removeEventListener("dispose",g),n.deleteBuffer(s[A.id]),delete s[A.id],delete r[A.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:l,dispose:m}}var iM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),As=null;function sM(){return As===null&&(As=new Hs(iM,16,16,fr,ui),As.name="DFG_LUT",As.minFilter=Pn,As.magFilter=Pn,As.wrapS=ms,As.wrapT=ms,As.generateMipmaps=!1,As.needsUpdate=!0),As}var mh=class{constructor(t={}){let{canvas:e=xp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:o=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=hi}=t;this.isWebGLRenderer=!0;let x;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=i.getContextAttributes().alpha}else x=a;let y=d,g=new Set([Lc,Pc,Ic]),m=new Set([hi,Mi,Pa,Ur,Ec,Cc]),_=new Uint32Array(4),A=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[],intensity:[]},I=null,b=null,p=[],v=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ws,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,L=!1,U=null,D=null,F=null,X=null;this._outputColorSpace=Ri;let K=0,H=0,tt=null,k=-1,et=null,nt=new nn,Vt=new nn,Bt=null,Q=new ze(0),Ft=0,qt=e.width,te=e.height,Nt=1,ce=null,dn=null,ee=new nn(0,0,qt,te),ve=new nn(0,0,qt,te),Fe=!1,lt=new Ws,Lt=new rc,Ct=!1,Yt=!1,zt=new Je,ye=new z,ne=new nn,Ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function we(){return tt===null?Nt:1}let B=i;function tn(T,O){return e.getContext(T,O)}let Te,Ee,Rt,xn,he,me,P,S,Y,vt,rt,It,Pt,it,st,Dt,Zt,N,j,_t,Mt,Ot,kt;try{let T={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:o,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Me,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Gt,!1),B===null){let O="webgl2";if(B=tn(O,T),B===null)throw tn(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ue()}catch(T){throw e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),pe("WebGLRenderer: "+T.message),T}function ue(){Te=new mv(B),Te.init(),Mt=new $y(B,Te),Ee=new sv(B,Te,t,Mt),Rt=new Ky(B,Te),Ee.reversedDepthBuffer&&u&&Rt.buffers.depth.setReversed(!0),D=B.createFramebuffer(),F=B.createFramebuffer(),X=B.createFramebuffer(),xn=new _v(B),he=new Fy,me=new Jy(B,Te,Rt,he,Ee,Mt,xn),P=new pv(w),S=new xx(B),Ot=new nv(B,S),Y=new gv(B,S,xn,Ot),vt=new yv(B,Y,S,Ot,xn),N=new vv(B,Ee,me),st=new rv(he),rt=new Ny(w,P,Te,Ee,Ot,st),It=new eM(w,he),Pt=new Oy,it=new Hy(Te),Zt=new ev(w,P,Rt,vt,x,o),Dt=new Zy(w,vt,Ee),kt=new nM(B,xn,Ee,Rt),j=new iv(B,Te,xn),_t=new xv(B,Te,xn),xn.programs=rt.programs,w.capabilities=Ee,w.extensions=Te,w.properties=he,w.renderLists=Pt,w.shadowMap=Dt,w.state=Rt,w.info=xn}y!==hi&&(E=new Sv(y,e.width,e.height,l,s,r));let gt=new gf(w,B);this.xr=gt,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let T=Te.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Te.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Nt},this.setPixelRatio=function(T){T===void 0||T===Nt||(Nt=T,this.setSize(qt,te,!1))},this.getSize=function(T){return T.set(qt,te)},this.setSize=function(T,O,$=!0){if(gt.isPresenting){xe("WebGLRenderer: Can't change size while VR device is presenting.");return}qt=T,te=O,e.width=Math.floor(T*Nt),e.height=Math.floor(O*Nt),$===!0&&(e.style.width=T+"px",e.style.height=O+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(qt*Nt,te*Nt).floor()},this.setDrawingBufferSize=function(T,O,$){qt=T,te=O,Nt=$,e.width=Math.floor(T*$),e.height=Math.floor(O*$),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(y===hi){pe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){xe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(nt)},this.getViewport=function(T){return T.copy(ee)},this.setViewport=function(T,O,$,Z){T.isVector4?ee.set(T.x,T.y,T.z,T.w):ee.set(T,O,$,Z),Rt.viewport(nt.copy(ee).multiplyScalar(we()).round())},this.getScissor=function(T){return T.copy(ve)},this.setScissor=function(T,O,$,Z){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,O,$,Z),Rt.scissor(Vt.copy(ve).multiplyScalar(we()).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(T){Rt.setScissorTest(Fe=T)},this.setOpaqueSort=function(T){ce=T},this.setTransparentSort=function(T){dn=T},this.getClearColor=function(T){return T.copy(Zt.getClearColor())},this.setClearColor=function(){Zt.setClearColor(...arguments)},this.getClearAlpha=function(){return Zt.getClearAlpha()},this.setClearAlpha=function(){Zt.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,$=!0){let Z=0;if(T){let J=!1;if(tt!==null){let Ut=tt.texture.format;J=g.has(Ut)}if(J){let Ut=tt.texture.type,Wt=m.has(Ut),Tt=Zt.getClearColor(),At=Zt.getClearAlpha(),se=Tt.r,re=Tt.g,Re=Tt.b;Wt?(_[0]=se,_[1]=re,_[2]=Re,_[3]=At,B.clearBufferuiv(B.COLOR,0,_)):(A[0]=se,A[1]=re,A[2]=Re,A[3]=At,B.clearBufferiv(B.COLOR,0,A))}else Z|=B.COLOR_BUFFER_BIT}O&&(Z|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),Z!==0&&B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),U=T},this.dispose=function(){e.removeEventListener("webglcontextlost",Me,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Gt,!1),E!==null&&E.dispose(),Zt.dispose(),Pt.dispose(),it.dispose(),me.dispose(),he.dispose(),P.dispose(),vt.dispose(),Y.dispose(),Ot.dispose(),kt.dispose(),rt.dispose(),gt.dispose(),gt.removeEventListener("sessionstart",Kr),gt.removeEventListener("sessionend",wi),Oi.stop()};function Me(T){T.preventDefault(),Qu("WebGLRenderer: Context Lost."),L=!0}function jt(){Qu("WebGLRenderer: Context Restored."),L=!1;let T=xn.autoReset,O=Dt.enabled,$=Dt.autoUpdate,Z=Dt.needsUpdate,J=Dt.type;ue(),xn.autoReset=T,Dt.enabled=O,Dt.autoUpdate=$,Dt.needsUpdate=Z,Dt.type=J}function Gt(T){pe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Se(T){let O=T.target;O.removeEventListener("dispose",Se),Tn(O)}function Tn(T){xi(T),he.remove(T)}function xi(T){let O=he.get(T).programs;O!==void 0&&(O.forEach(function($){rt.releaseProgram($)}),(T.isShaderMaterial||T.isNodeMaterial)&&rt.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,$,Z,J,Ut){O===null&&(O=Ae);let Wt=J.isMesh&&J.matrixWorld.determinantAffine()<0,Tt=Ze(T,O,$,Z,J);Rt.setMaterial(Z,Wt);let At=$.index,se=1;if(Z.wireframe===!0){if(At=Y.getWireframeAttribute($),At===void 0)return;se=2}let re=$.drawRange,Re=$.attributes.position,Qt=re.start*se,Ie=(re.start+re.count)*se;Ut!==null&&(Qt=Math.max(Qt,Ut.start*se),Ie=Math.min(Ie,(Ut.start+Ut.count)*se)),At!==null?(Qt=Math.max(Qt,0),Ie=Math.min(Ie,At.count)):Re!=null&&(Qt=Math.max(Qt,0),Ie=Math.min(Ie,Re.count));let pn=Ie-Qt;if(pn<0||pn===1/0)return;Ot.setup(J,Z,Tt,$,At);let an,Qe=j;if(At!==null&&(an=S.get(At),Qe=_t,Qe.setIndex(an)),J.isMesh)Z.wireframe===!0?(Rt.setLineWidth(Z.wireframeLinewidth*we()),Qe.setMode(B.LINES)):Qe.setMode(B.TRIANGLES);else if(J.isLine){let _n=Z.linewidth;_n===void 0&&(_n=1),Rt.setLineWidth(_n*we()),J.isLineSegments?Qe.setMode(B.LINES):J.isLineLoop?Qe.setMode(B.LINE_LOOP):Qe.setMode(B.LINE_STRIP)}else J.isPoints?Qe.setMode(B.POINTS):J.isSprite&&Qe.setMode(B.TRIANGLES);if(J.isBatchedMesh)if(Te.get("WEBGL_multi_draw"))Qe.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{let _n=J._multiDrawStarts,$t=J._multiDrawCounts,Kn=J._multiDrawCount,Ge=At?S.get(At).bytesPerElement:1,cs=he.get(Z).currentProgram.getUniforms();for(let kn=0;kn<Kn;kn++)cs.setValue(B,"_gl_DrawID",kn),Qe.render(_n[kn]/Ge,$t[kn])}else if(J.isInstancedMesh)Qe.renderInstances(Qt,pn,J.count);else if($.isInstancedBufferGeometry){let _n=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,$t=Math.min($.instanceCount,_n);Qe.renderInstances(Qt,pn,$t)}else Qe.render(Qt,pn)};function Ja(T,O,$,Z){U!==null&&T.isNodeMaterial&&U.setObject(Z,T),Ct===!0&&st.setState(T,$,!1),T.transparent===!0&&T.side===yi&&T.forceSinglePass===!1?(T.side=ti,T.needsUpdate=!0,Fs(T,O,Z),T.side=bs,T.needsUpdate=!0,Fs(T,O,Z),T.side=yi):Fs(T,O,Z)}this.compile=function(T,O,$=null){$===null&&($=T),U!==null&&U.renderStart(T,O,$),b=it.get($),b.init(O),v.push(b),$.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),T!==$&&T.traverseVisible(function(J){J.isLight&&J.layers.test(O.layers)&&(b.pushLight(J),J.castShadow&&b.pushShadow(J))}),b.setupLights(),U!==null&&U.updateLights(b.state.lightsArray),Yt=this.localClippingEnabled,Ct=st.init(this.clippingPlanes,Yt),Ct===!0&&st.setGlobalState(this.clippingPlanes,O),U!==null&&Dt.render(b.state.shadowsArray,$,O);let Z=new Set;return T.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;let Ut=J.material;if(Ut)if(Array.isArray(Ut))for(let Wt=0;Wt<Ut.length;Wt++){let Tt=Ut[Wt];Ja(Tt,$,O,J),Z.add(Tt)}else Ja(Ut,$,O,J),Z.add(Ut)}),b=v.pop(),U!==null&&U.renderEnd(),Z},this.compileAsync=function(T,O,$=null){let Z=this.compile(T,O,$);return new Promise(J=>{function Ut(){if(Z.forEach(function(Wt){let At=he.get(Wt).currentProgram;(At===void 0||At.isReady())&&Z.delete(Wt)}),Z.size===0){J(T);return}setTimeout(Ut,10)}Te.get("KHR_parallel_shader_compile")!==null?Ut():setTimeout(Ut,10)})};let vr=null;function Zr(T){vr&&vr(T)}function Kr(){Oi.stop()}function wi(){Oi.start()}let Oi=new Jp;Oi.setAnimationLoop(Zr),typeof self<"u"&&Oi.setContext(self),this.setAnimationLoop=function(T){vr=T,gt.setAnimationLoop(T),T===null?Oi.stop():Oi.start()},gt.addEventListener("sessionstart",Kr),gt.addEventListener("sessionend",wi),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){pe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;U!==null&&U.renderStart(T,O);let $=gt.enabled===!0&&gt.isPresenting===!0,Z=E!==null&&(tt===null||$)&&E.begin(w,tt);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),gt.enabled===!0&&gt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(gt.cameraAutoUpdate===!0&&gt.updateCamera(O),O=gt.getCamera()),T.isScene===!0&&T.onBeforeRender(w,T,O,tt),b=it.get(T,v.length),b.init(O),b.state.textureUnits=me.getTextureUnits(),v.push(b),zt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),O.isArrayCamera?Lt.setFromArrayCamera(O):lt.setFromProjectionMatrix(zt,Vi,O.reversedDepth),Yt=this.localClippingEnabled,Ct=st.init(this.clippingPlanes,Yt),I=Pt.get(T,p.length),I.init(),p.push(I),this.info.render.frame++,gt.enabled===!0&&gt.isPresenting===!0){let Wt=w.xr.getDepthSensingMesh();Wt!==null&&yr(Wt,O,-1/0,w.sortObjects)}yr(T,O,0,w.sortObjects),I.finish(),U!==null&&U.updateLights(b.state.lightsArray),w.sortObjects===!0&&I.sort(ce,dn),be=gt.enabled===!1||gt.isPresenting===!1||gt.hasDepthSensing()===!1,be&&Zt.addToRenderList(I,T),this.info.autoReset===!0&&this.info.reset(),Ct===!0&&st.beginShadows();let J=b.state.shadowsArray;if(Dt.render(J,T,O),Ct===!0&&st.endShadows(),(Z&&E.hasRenderPass())===!1){let Wt=I.opaque,Tt=I.transmissive;if(b.setupLights(),O.isArrayCamera){let At=O.cameras;if(Tt.length>0)for(let se=0,re=At.length;se<re;se++){let Re=At[se];$r(Wt,Tt,T,Re)}be&&Zt.render(T);for(let se=0,re=At.length;se<re;se++){let Re=At[se];Jr(I,T,Re,Re.viewport)}}else Tt.length>0&&$r(Wt,Tt,T,O),be&&Zt.render(T),Jr(I,T,O)}tt!==null&&H===0&&(me.updateMultisampleRenderTarget(tt),me.updateRenderTargetMipmap(tt)),Z&&E.end(w),T.isScene===!0&&T.onAfterRender(w,T,O),Ot.resetDefaultState(),k=-1,et=null,v.pop(),v.length>0?(b=v[v.length-1],me.setTextureUnits(b.state.textureUnits),Ct===!0&&st.setGlobalState(w.clippingPlanes,b.state.camera)):b=null,p.pop(),p.length>0?I=p[p.length-1]:I=null,U!==null&&U.renderEnd()};function yr(T,O,$,Z){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)$=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){let Wt=O.isArrayCamera?Lt:lt;if(!T.frustumCulled||T.intersectsFrustum(Wt)){Z&&ne.setFromMatrixPosition(T.matrixWorld).applyMatrix4(zt);let Tt=vt.update(T),At=T.material;At.visible&&I.push(T,Tt,At,$,ne.z,null,O)}}else if(T.isMesh||T.isLine||T.isPoints){let Wt=O.isArrayCamera?Lt:lt;if(!T.frustumCulled||T.intersectsFrustum(Wt)){let Tt=vt.update(T),At=T.material;if(Z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),ne.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),ne.copy(Tt.boundingSphere.center)),ne.applyMatrix4(T.matrixWorld).applyMatrix4(zt)),Array.isArray(At)){let se=Tt.groups;for(let re=0,Re=se.length;re<Re;re++){let Qt=se[re],Ie=At[Qt.materialIndex];Ie&&Ie.visible&&I.push(T,Tt,Ie,$,ne.z,Qt,O)}}else At.visible&&I.push(T,Tt,At,$,ne.z,null,O)}}}let Ut=T.children;for(let Wt=0,Tt=Ut.length;Wt<Tt;Wt++)yr(Ut[Wt],O,$,Z)}function Jr(T,O,$,Z){let{opaque:J,transmissive:Ut,transparent:Wt}=T;b.setupLightsView($),Ct===!0&&st.setGlobalState(w.clippingPlanes,$),Z&&Rt.viewport(nt.copy(Z)),J.length>0&&Ti(J,O,$),Ut.length>0&&Ti(Ut,O,$),Wt.length>0&&Ti(Wt,O,$),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function $r(T,O,$,Z){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[Z.id]===void 0){let Qt=Te.has("EXT_color_buffer_half_float")||Te.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[Z.id]=new jn(1,1,{generateMipmaps:!0,type:Qt?ui:hi,minFilter:Ks,samples:Math.max(4,Ee.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ke.workingColorSpace})}let Ut=b.state.transmissionRenderTarget[Z.id],Wt=Z.viewport||nt;Ut.setSize(Wt.z*w.transmissionResolutionScale,Wt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),At=w.getActiveCubeFace(),se=w.getActiveMipmapLevel();w.setRenderTarget(Ut),w.getClearColor(Q),Ft=w.getClearAlpha(),Ft<1&&w.setClearColor(16777215,.5),w.clear(),be&&Zt.render($);let re=w.toneMapping;w.toneMapping=ws;let Re=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),b.setupLightsView(Z),Ct===!0&&st.setGlobalState(w.clippingPlanes,Z),Ti(T,$,Z),me.updateMultisampleRenderTarget(Ut),me.updateRenderTargetMipmap(Ut),Te.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let Ie=0,pn=O.length;Ie<pn;Ie++){let an=O[Ie],{object:Qe,geometry:_n,material:$t,group:Kn}=an;if($t.side===yi&&Qe.layers.test(Z.layers)){let Ge=$t.side;$t.side=ti,$t.needsUpdate=!0,Mr(Qe,$,Z,_n,$t,Kn),$t.side=Ge,$t.needsUpdate=!0,Qt=!0}}Qt===!0&&(me.updateMultisampleRenderTarget(Ut),me.updateRenderTargetMipmap(Ut))}w.setRenderTarget(Tt,At,se),w.setClearColor(Q,Ft),Re!==void 0&&(Z.viewport=Re),w.toneMapping=re}function Ti(T,O,$){let Z=O.isScene===!0?O.overrideMaterial:null;for(let J=0,Ut=T.length;J<Ut;J++){let Wt=T[J],{object:Tt,geometry:At,group:se}=Wt,re=Wt.material;re.allowOverride===!0&&Z!==null&&(re=Z),Tt.layers.test($.layers)&&Mr(Tt,O,$,At,re,se)}}function Mr(T,O,$,Z,J,Ut){U!==null&&J.isNodeMaterial&&U.setObject(T,J),T.onBeforeRender(w,O,$,Z,J,Ut),T.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),J.onBeforeRender(w,O,$,Z,T,Ut),J.transparent===!0&&J.side===yi&&J.forceSinglePass===!1?(J.side=ti,J.needsUpdate=!0,w.renderBufferDirect($,O,Z,J,T,Ut),J.side=bs,J.needsUpdate=!0,w.renderBufferDirect($,O,Z,J,T,Ut),J.side=yi):w.renderBufferDirect($,O,Z,J,T,Ut),T.onAfterRender(w,O,$,Z,J,Ut)}function Sr(T){let O=0;for(let $ of T)$.texture!==null&&O++;return O}function Fs(T,O,$){O.isScene!==!0&&(O=Ae);let Z=he.get(T),J=b.state.lights,Ut=b.state.shadowsArray,Wt=J.state.version,Tt=rt.getParameters(T,J.state,Ut,O,$,b.state.lightProbeGridArray),At=rt.getProgramCacheKey(Tt),se=Z.programs;Z.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,Z.fog=O.fog;let re=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;Z.envMap=P.get(T.envMap||Z.environment,re),Z.envMapRotation=Z.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,se===void 0&&(T.addEventListener("dispose",Se),se=new Map,Z.programs=se,Z.programVariants=new Map);let Re=se.get(At);if(Re!==void 0){if(Z.currentProgram===Re&&Z.lightsStateVersion===Wt)return Bi(T,Tt),Re}else Tt.uniforms=rt.getUniforms(T),U!==null&&T.isNodeMaterial&&U.build(T,$,Tt),T.onBeforeCompile(Tt,w),Re=rt.acquireProgram(Tt,At),se.set(At,Re),Z.uniforms=Tt.uniforms;let Qt=Z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Qt.clippingPlanes=st.uniform),Bi(T,Tt),Z.needsLights=Vh(T),Z.lightsStateVersion=Wt,Z.needsLights&&(Qt.ambientLightColor.value=J.state.ambient,Qt.sunLights.value=J.state.sun,Qt.sunLightShadows.value=J.state.sunShadow,Qt.directionalLights.value=J.state.directional,Qt.directionalLightShadows.value=J.state.directionalShadow,Qt.spotLights.value=J.state.spot,Qt.spotLightShadows.value=J.state.spotShadow,Qt.rectAreaLights.value=J.state.rectArea,Qt.ltc_1.value=J.state.rectAreaLTC1,Qt.ltc_2.value=J.state.rectAreaLTC2,Qt.pointLights.value=J.state.point,Qt.pointLightShadows.value=J.state.pointShadow,Qt.hemisphereLights.value=J.state.hemi,Qt.sunShadowMatrix.value=J.state.sunShadowMatrix,Qt.sunShadowCascade.value=J.state.sunShadowCascade,Qt.directionalShadowMatrix.value=J.state.directionalShadowMatrix,Qt.spotLightMatrix.value=J.state.spotLightMatrix,Qt.spotLightMap.value=J.state.spotLightMap,Qt.pointShadowMatrix.value=J.state.pointShadowMatrix),Z.numLightProbeGrids=Sr(b.state.lightProbeGridArray),Z.currentProgram=Re,Z.uniformsList=null,Re}function dl(T,O,$,Z,J){let Ut=he.get(T),Wt=Ut.currentProgram.id+","+Z+","+J,Tt=Ut.programVariants.get(Wt);return Tt===void 0?(Tt=Fs(T,O,$),Ut.programVariants.set(Wt,Tt)):(Ut.currentProgram=Tt,Ut.uniformsList=null,Ut.outputColorSpace=Z,Ut.toneMapping=J),Tt}function Qr(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=Da.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Bi(T,O){let $=he.get(T);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Ze(T,O,$,Z,J){O.isScene!==!0&&(O=Ae),me.resetTextureUnits();let Ut=O.fog,Wt=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial?O.environment:null,Tt=tt===null?w.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:ke.workingColorSpace,At=Z.isMeshStandardMaterial||Z.isMeshLambertMaterial&&!Z.envMap||Z.isMeshPhongMaterial&&!Z.envMap,se=P.get(Z.envMap||Wt,At),re=Z.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Re=!!$.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Qt=!!$.morphAttributes.position,Ie=!!$.morphAttributes.normal,pn=!!$.morphAttributes.color,an=ws;Z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(an=w.toneMapping);let Qe=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,_n=Qe!==void 0?Qe.length:0,$t=he.get(Z),Kn=b.state.lights;if(Ct===!0&&(Yt===!0||T!==et)){let hn=T===et&&Z.id===k;st.setState(Z,T,hn)}let Ge=!1,cs=!1;Z.version===$t.__version?$t.needsLights&&$t.lightsStateVersion!==Kn.state.version||J.isBatchedMesh&&$t.batching===!1||!J.isBatchedMesh&&$t.batching===!0||J.isBatchedMesh&&$t.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&$t.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&$t.instancing===!1||!J.isInstancedMesh&&$t.instancing===!0||J.isSkinnedMesh&&$t.skinning===!1||!J.isSkinnedMesh&&$t.skinning===!0||J.isInstancedMesh&&$t.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&$t.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&$t.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&$t.instancingMorph===!1&&J.morphTexture!==null||$t.envMap!==se||Z.fog===!0&&$t.fog!==Ut||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==st.numPlanes||$t.numIntersection!==st.numIntersection)||$t.vertexAlphas!==re||$t.vertexTangents!==Re||$t.morphTargets!==Qt||$t.morphNormals!==Ie||$t.morphColors!==pn||$t.morphTargetsCount!==_n||$t.numLightProbeGrids!==Sr(b.state.lightProbeGridArray)?Ge=!0:($t.outputColorSpace!==Tt||$t.toneMapping!==an)&&(cs=!0):(Ge=!0,$t.__version=Z.version);let kn=$t.currentProgram;(Ge===!0||cs===!0)&&(kn=cs===!0?dl(Z,O,J,Tt,an):Fs(Z,O,J),U&&Z.isNodeMaterial&&U.onUpdateProgram(Z,kn,$t));let br=!1,hs=!1,us=!1,Xe=kn.getUniforms(),vn=$t.uniforms;if(Rt.useProgram(kn.program)&&(br=!0,hs=!0,us=!0),Z.id!==k&&(k=Z.id,hs=!0),br||et!==T){Rt.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Xe.setValue(B,"projectionMatrix",T.projectionMatrix),Xe.setValue(B,"viewMatrix",T.matrixWorldInverse);let on=Xe.map.cameraPosition;on!==void 0&&on.setValue(B,ye.setFromMatrixPosition(T.matrixWorld)),Ee.logarithmicDepthBuffer&&Xe.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Xe.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),et!==T&&(et=T,hs=!0,us=!0)}if($t.needsLights&&(Kn.state.sunShadowMap.length>0&&Xe.setValue(B,"sunShadowMap",Kn.state.sunShadowMap,me),Kn.state.directionalShadowMap.length>0&&Xe.setValue(B,"directionalShadowMap",Kn.state.directionalShadowMap,me),Kn.state.spotShadowMap.length>0&&Xe.setValue(B,"spotShadowMap",Kn.state.spotShadowMap,me),Kn.state.pointShadowMap.length>0&&Xe.setValue(B,"pointShadowMap",Kn.state.pointShadowMap,me)),J.isSkinnedMesh){Xe.setOptional(B,J,"bindMatrix"),Xe.setOptional(B,J,"bindMatrixInverse");let hn=J.skeleton;hn&&(hn.boneTexture===null&&hn.computeBoneTexture(),Xe.setValue(B,"boneTexture",hn.boneTexture,me))}J.isBatchedMesh&&(Xe.setOptional(B,J,"batchingTexture"),Xe.setValue(B,"batchingTexture",J._matricesTexture,me),Xe.setOptional(B,J,"batchingIdTexture"),Xe.setValue(B,"batchingIdTexture",J._indirectTexture,me),Xe.setOptional(B,J,"batchingColorTexture"),J._colorsTexture!==null&&Xe.setValue(B,"batchingColorTexture",J._colorsTexture,me));let cn=$.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&N.update(J,$,kn),(hs||$t.receiveShadow!==J.receiveShadow)&&($t.receiveShadow=J.receiveShadow,Xe.setValue(B,"receiveShadow",J.receiveShadow)),(Z.isMeshStandardMaterial||Z.isMeshLambertMaterial||Z.isMeshPhongMaterial)&&Z.envMap===null&&O.environment!==null&&(vn.envMapIntensity.value=O.environmentIntensity),vn.dfgLUT!==void 0&&(vn.dfgLUT.value=sM()),hs){if(Xe.setValue(B,"toneMappingExposure",w.toneMappingExposure),$t.needsLights&&jr(vn,us),Ut&&Z.fog===!0&&It.refreshFogUniforms(vn,Ut),It.refreshMaterialUniforms(vn,Z,Nt,te,b.state.transmissionRenderTarget[T.id]),$t.needsLights&&$t.numLightProbeGrids>0){let hn=M,on=0;for(let oi of b.state.lightProbeGridArray)oi.texture!==null&&(hn.textures[on]=oi.texture,hn.min[on]=oi.boundingBox.min,hn.max[on]=oi.boundingBox.max,hn.resolution[on]=oi.resolution,hn.intensity[on]=oi.intensity,on++);for(let oi in hn)hn[oi].length=on;vn.probesSH.value=hn.textures,vn.probesMin.value=hn.min,vn.probesMax.value=hn.max,vn.probesResolution.value=hn.resolution,vn.probesIntensity.value=hn.intensity}Da.upload(B,Qr($t),vn,me)}if(Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Da.upload(B,Qr($t),vn,me),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Xe.setValue(B,"center",J.center),Xe.setValue(B,"modelViewMatrix",J.modelViewMatrix),Xe.setValue(B,"normalMatrix",J.normalMatrix),Xe.setValue(B,"modelMatrix",J.matrixWorld),Z.uniformsGroups!==void 0){let hn=Z.uniformsGroups;for(let on=0,oi=hn.length;on<oi;on++){let ta=hn[on];kt.update(ta,kn),kt.bind(ta,kn)}}return kn}function jr(T,O){T.ambientLightColor.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function Vh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return H},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(T,O,$){let Z=he.get(T);Z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),he.get(T.texture).__webglTexture=O,he.get(T.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:$,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){let $=he.get(T);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,$=0){tt=T,K=O,H=$;let Z=null,J=!1,Ut=!1;if(T){let Tt=he.get(T);if(Tt.__useDefaultFramebuffer!==void 0){Rt.bindFramebuffer(B.FRAMEBUFFER,Tt.__webglFramebuffer),nt.copy(T.viewport),Vt.copy(T.scissor),Bt=T.scissorTest,Rt.viewport(nt),Rt.scissor(Vt),Rt.setScissorTest(Bt),k=-1;return}else if(Tt.__webglFramebuffer===void 0)me.setupRenderTarget(T);else if(Tt.__hasExternalTextures)me.rebindTextures(T,he.get(T.texture).__webglTexture,he.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let re=T.depthTexture;if(Tt.__boundDepthTexture!==re){if(re!==null&&he.has(re)&&(T.width!==re.image.width||T.height!==re.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");me.setupDepthRenderbuffer(T)}}let At=T.texture;(At.isData3DTexture||At.isDataArrayTexture||At.isCompressedArrayTexture)&&(Ut=!0);let se=he.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(se[O])?Z=se[O][$]:Z=se[O],J=!0):T.samples>0&&me.useMultisampledRTT(T)===!1?Z=he.get(T).__webglMultisampledFramebuffer:Array.isArray(se)?Z=se[$]:Z=se,nt.copy(T.viewport),Vt.copy(T.scissor),Bt=T.scissorTest}else nt.copy(ee).multiplyScalar(Nt).round(),Vt.copy(ve).multiplyScalar(Nt).round(),Bt=Fe;if($!==0&&(Z=D),Rt.bindFramebuffer(B.FRAMEBUFFER,Z)&&Rt.drawBuffers(T,Z),Rt.viewport(nt),Rt.scissor(Vt),Rt.setScissorTest(Bt),J){let Tt=he.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,Tt.__webglTexture,$)}else if(Ut){let Tt=O;for(let At=0;At<T.textures.length;At++){let se=he.get(T.textures[At]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+At,se.__webglTexture,$,Tt)}}else if(T!==null&&$!==0){let Tt=he.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Tt.__webglTexture,$)}k=-1};function $a(T){let O=he.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=Ee.textureFormatReadable(T.format),O.__typeReadable=Ee.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,$,Z,J,Ut,Wt,Tt=0){if(!(T&&T.isWebGLRenderTarget)){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=he.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Wt!==void 0&&(At=At[Wt]),Array.isArray(At)&&(At=At[0]),At){let se=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,At);try{let re=T.textures[Tt],Re=re.format,Qt=re.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let Ie=$a(re);if(Ie.__formatReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ie.__typeReadable===!1){pe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-Z&&$>=0&&$<=T.height-J&&B.readPixels(O,$,Z,J,Mt.convert(Re),Mt.convert(Qt),Ut)}finally{Rt.bindFramebuffer(B.READ_FRAMEBUFFER,se)}}},this.readRenderTargetPixelsAsync=async function(T,O,$,Z,J,Ut,Wt,Tt=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=he.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Wt!==void 0&&(At=At[Wt]),Array.isArray(At)&&(At=At[0]),At)if(O>=0&&O<=T.width-Z&&$>=0&&$<=T.height-J){let se=Rt.getBoundFramebuffer(B.READ_FRAMEBUFFER);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,At);let re=T.textures[Tt],Re=re.format,Qt=re.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Tt);let Ie=$a(re);if(Ie.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ie.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pn=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,pn),B.bufferData(B.PIXEL_PACK_BUFFER,Ut.byteLength,B.STREAM_READ),B.readPixels(O,$,Z,J,Mt.convert(Re),Mt.convert(Qt),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),Rt.bindFramebuffer(B.READ_FRAMEBUFFER,se);let an=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await vp(B,an,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,pn),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,Ut),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(pn),B.deleteSync(an),Ut}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,$=0){let Z=Math.pow(2,-$),J=Math.floor(T.image.width*Z),Ut=Math.floor(T.image.height*Z),Wt=O!==null?O.x:0,Tt=O!==null?O.y:0;me.setTexture2D(T,0),Rt.activeTexture(B.TEXTURE0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,Wt,Tt,J,Ut),Rt.unbindTexture()},this.copyTextureToTexture=function(T,O,$=null,Z=null,J=0,Ut=0){let Wt,Tt,At,se,re,Re,Qt,Ie,pn,an=T.isCompressedTexture?T.mipmaps[Ut]:T.image;if($!==null)Wt=$.max.x-$.min.x,Tt=$.max.y-$.min.y,At=$.isBox3?$.max.z-$.min.z:1,se=$.min.x,re=$.min.y,Re=$.isBox3?$.min.z:0;else{let Xe=Math.pow(2,-J);Wt=Math.floor(T.width*Xe),Tt=Math.floor(T.height*Xe),T.isDataArrayTexture?At=an.depth:T.isData3DTexture?At=Math.floor(an.depth*Xe):At=1,se=0,re=0,Re=0}Z!==null?(Qt=Z.x,Ie=Z.y,pn=Z.z):(Qt=0,Ie=0,pn=0);let Qe=Mt.convert(O.format),_n=Mt.convert(O.type),$t;O.isData3DTexture?(me.setTexture3D(O,0),$t=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(me.setTexture2DArray(O,0),$t=B.TEXTURE_2D_ARRAY):(me.setTexture2D(O,0),$t=B.TEXTURE_2D),Rt.activeTexture(B.TEXTURE0),Rt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),Rt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),Rt.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);let Kn=Rt.getParameter(B.UNPACK_ROW_LENGTH),Ge=Rt.getParameter(B.UNPACK_IMAGE_HEIGHT),cs=Rt.getParameter(B.UNPACK_SKIP_PIXELS),kn=Rt.getParameter(B.UNPACK_SKIP_ROWS),br=Rt.getParameter(B.UNPACK_SKIP_IMAGES);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,an.width),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,an.height),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,se),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,re),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,Re);let hs=T.isDataArrayTexture||T.isData3DTexture,us=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){let Xe=he.get(T),vn=he.get(O),cn=he.get(Xe.__renderTarget),hn=he.get(vn.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,cn.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,hn.__webglFramebuffer);for(let on=0;on<At;on++)hs&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(T).__webglTexture,J,Re+on),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,he.get(O).__webglTexture,Ut,pn+on)),B.blitFramebuffer(se,re,se+Wt,re+Tt,Qt,Ie,Qt+Wt,Ie+Tt,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(J!==0||T.isRenderTargetTexture||he.has(T)){let Xe=he.get(T),vn=he.get(O);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,F),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,X);for(let cn=0;cn<At;cn++)hs?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Xe.__webglTexture,J,Re+cn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Xe.__webglTexture,J),us?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,vn.__webglTexture,Ut,pn+cn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,vn.__webglTexture,Ut),J!==0?B.blitFramebuffer(se,re,se+Wt,re+Tt,Qt,Ie,Qt+Wt,Ie+Tt,B.COLOR_BUFFER_BIT,B.NEAREST):us?B.copyTexSubImage3D($t,Ut,Qt,Ie,pn+cn,se,re,Wt,Tt):B.copyTexSubImage2D($t,Ut,Qt,Ie,se,re,Wt,Tt);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else us?T.isDataTexture||T.isData3DTexture?B.texSubImage3D($t,Ut,Qt,Ie,pn,Wt,Tt,At,Qe,_n,an.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D($t,Ut,Qt,Ie,pn,an.width,an.height,At,Qe,an.data):B.texSubImage3D($t,Ut,Qt,Ie,pn,Wt,Tt,At,Qe,_n,an):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,Ut,Qt,Ie,Wt,Tt,Qe,_n,an.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,Ut,Qt,Ie,an.width,an.height,Qe,an.data):B.texSubImage2D(B.TEXTURE_2D,Ut,Qt,Ie,Wt,Tt,Qe,_n,an);Rt.pixelStorei(B.UNPACK_ROW_LENGTH,Kn),Rt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ge),Rt.pixelStorei(B.UNPACK_SKIP_PIXELS,cs),Rt.pixelStorei(B.UNPACK_SKIP_ROWS,kn),Rt.pixelStorei(B.UNPACK_SKIP_IMAGES,br),Ut===0&&O.generateMipmaps===!0&&O.mipmapsAutoUpdate===!0&&B.generateMipmap($t),Rt.unbindTexture()},this.initRenderTarget=function(T){he.get(T).__webglFramebuffer===void 0&&me.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?me.setTextureCube(T,0):T.isData3DTexture?me.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?me.setTexture2DArray(T,0):me.setTexture2D(T,0),Rt.unbindTexture()},this.resetState=function(){K=0,H=0,tt=null,Rt.reset(),Ot.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ke._getDrawingBufferColorSpace(t),e.unpackColorSpace=ke._getUnpackColorSpace()}};var _f="uniform sampler2D Dp; uniform vec4 dp; uniform vec2 res; varying float vD; float dt(float s){ float z=texture2D(Dp,gl_FragCoord.xy/res).r; float l=dp.x*dp.y/(dp.y-z*(dp.y-dp.x)); return clamp((l-vD)/s+1.,0.,1.); } ",om="uniform vec4 dp; uniform float tanF; varying float vD; float blr(float D){ return abs(clamp((D-dp.z)/D*dp.w,-1.,1.))*D*tanF*.016; } ",lm=`
precision highp float; precision highp sampler2D;
uniform float t; uniform sampler2D NOI,LM,SM,INFO,SHD; uniform mat4 shdM; uniform vec4 smR; uniform vec3 spk,spkC,eye,moonL,moonC,flash,flashP; uniform float fogD,roomOn,snowUp;
uniform vec3 candleP; uniform float candleI;
#define sat(x) clamp(x,0.,1.)
const vec3 MOON=vec3(MOONX,MOONY,MOONZ);
vec4 nz(vec2 p){return texture2D(NOI,p);}
vec3 fogCol(vec3 d){float m=max(dot(d,MOON),0.);return mix(vec3(.030,.052,.125),vec3(.060,.105,.225),sat(1.-abs(d.y)*2.2))+vec3(.10,.15,.24)*pow(m,7.);}
`,Ua=`
attribute vec4 mat; varying vec3 vN,vW,vC; varying vec4 vM; varying vec3 vE;
#ifdef BULB
attribute vec2 iOn;
#endif
#ifdef SPRIG
attribute vec4 iGG; attribute vec4 iGL; varying vec2 vP;
#endif
uniform float t,ys;
void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
 m=modelMatrix*instanceMatrix;
#endif
 vec4 w=m*vec4(position,1.); vN=mat3(m)*normal; vC=color; vM=mat; vE=vec3(0);
#ifdef USE_INSTANCING_COLOR
 vC*=instanceColor;
#endif
#ifdef BULB
 vM.y=iOn.x; vM.w=iOn.y;
#endif
#ifdef SPRIG
 vP=position.xz; float a=smoothstep(iGG.w,iGG.w+.5,t), b=smoothstep(iGL.w,iGL.w+.4,t); float tw=.82+.18*sin(t*2.1+iGL.w*37.+position.z*2.);
 vE=(iGG.rgb*a*.9+iGL.rgb*b*tw)*(.35+position.z*.65);
#endif
 vW=w.xyz;
#ifndef ROOM
 w.y*=w.y>0.?ys:1.;
#endif
 gl_Position=projectionMatrix*viewMatrix*w; }`,Oa=`
#ifdef SPRIG
varying vec2 vP;
#endif
varying vec3 vN,vW,vC; varying vec4 vM; varying vec3 vE;
float shadow(vec3 p,vec3 N){ vec4 q=shdM*vec4(p+N*.12,1.); vec3 s=q.xyz*.5+.5; if(s.x<0.||s.x>1.||s.y<0.||s.y>1.) return 1.; float r=0.; float z=s.z-.0012; const float e=.00055;
 r+=step(z,texture2D(SHD,s.xy).r)*2.; r+=step(z,texture2D(SHD,s.xy+vec2(e,e)).r); r+=step(z,texture2D(SHD,s.xy+vec2(-e,e)).r); r+=step(z,texture2D(SHD,s.xy+vec2(e,-e)).r); r+=step(z,texture2D(SHD,s.xy+vec2(-e,-e)).r); return r/6.; }
vec3 env(vec3 r){ vec3 c=mix(vec3(.03,.05,.12),vec3(.10,.16,.32),sat(r.y*.5+.5)); float n=nz(r.xy*.21+r.z*.13).r; c+=vec3(1.,.62,.28)*smoothstep(.62,.8,n)*1.6*snowUp; return c; }
void main(){
 vec3 V=eye-vW; float D=length(V); V/=D; vec3 N=normalize(vN); if(dot(N,V)<-.22) N=-N; vec3 alb=vC;
#ifdef SPRIG
 { float ax=abs(vP.x), nd=smoothstep(40.,17.,D), c=vP.y-ax*.95, st=abs(fract(c*7.5+floor(vP.x+1.)*.5)-.5)*2.; if(ax>.035&&st>mix(1.6,.60-.25*ax,nd)) discard; alb*=mix(1.,.42+1.15*(1.-st),nd); alb=mix(alb,vec3(.050,.030,.018),nd*smoothstep(.034,.018,ax)); N=normalize(N+vec3(vP.x*.9,0.,0.)*nd); }
#endif
 float gloss=vM.x>0.?0.:vM.w;
#ifdef ROOM
 vec3 W=vW; 
 #ifdef SILL
 #endif
 if(gloss>.3&&gloss<.4){ vec4 g=nz(vec2(W.x*.0011,W.z*.016)); vec4 g2=nz(vec2(W.x*.004+.3,W.z*.06)); alb*=mix(.45,1.3,g.r)*mix(.78,1.12,g2.g); float pl=abs(fract(W.z/46.)-.5); alb*=mix(.35,1.,smoothstep(.496,.488,pl)); }
 if(gloss>.7&&gloss<.9){ vec4 g=nz(vec2(atan(W.x,W.z)*.9,W.y*.035)); alb*=mix(.6,1.35,g.r); }
 float fl=.86+.14*sin(t*7.3)*sin(t*11.7+1.)+.06*sin(t*23.);
 vec3 c=alb*vec3(.030,.024,.034);
 vec3 L=candleP-W; float d2=dot(L,L); L*=inversesqrt(d2); c+=alb*vec3(1.,.47,.16)*candleI*fl*(sat(dot(N,L))*.9+.1)/(1.+d2/900.);
 vec3 fd=normalize(vec3(.62,.35,.72)); c+=alb*vec3(.46,.19,.075)*(sat(dot(N,fd))*.9+.1)*(.9+.1*sin(t*5.1)*sin(t*3.3));
 vec3 G=vec3(0.,4.,0.)-W; float g2=dot(G,G); G*=inversesqrt(g2); c+=alb*vec3(1.,.58,.25)*1.5*(sat(dot(N,G))*.8+.2)/(1.+g2/3600.);
 c+=alb*vec3(.10,.17,.36)*sat(dot(N,normalize(vec3(-.25,.42,-.85))))*1.25;
 float rr=length(W.xz); if(N.y>.9&&W.y<-28.) c*=mix(.16,1.,smoothstep(62.,96.,rr));
 vec3 R=reflect(-V,N); float sp=gloss>1.6?1.:gloss>.6?.35:gloss>.2?.10:.02; float pw=gloss>1.6?50.:22.;
 c+=sp*(gloss>1.6?alb*1.6:vec3(1))*(vec3(1.,.55,.2)*candleI*fl*pow(sat(dot(R,L)),pw)*1.6+vec3(1.,.5,.2)*pow(sat(dot(R,fd)),pw*.6)*.7+vec3(.4,.6,1.)*pow(sat(dot(R,normalize(vec3(-.1,.25,-.95)))),pw*.5)*.6);
 if(vM.x>0.) c+=vC*vM.x*(vM.w>2.5?fl*candleI*.9:1.);
 gl_FragColor=vec4(c*roomOn,1.); return;
#else
 vec2 uv=vW.xz/128.+.5; float ground=0.; float ao=1.; float spv=1.; float ice=0.;
#ifdef GROUND
 ground=1.; vec4 inf=texture2D(INFO,uv); vec4 n1=nz(vW.xz*.083), n2=nz(vW.xz*.31+.37), n3=nz(vW.xz*1.1);
 vec2 dn=(n1.gb-.5)*.34+(n2.gb-.5)*.26+(n3.gb-.5)*.20*(1.-sat(D*.02)); 
 float path=inf.r; dn*=1.+path*1.5; ice=inf.b; dn*=1.-ice*.85; N=normalize(N+vec3(dn.x,0.,dn.y));
 alb=mix(vec3(.84,.89,.97),vec3(.60,.64,.75)*(.82+.36*n2.r),path*.8); alb=mix(alb,vec3(.16,.17,.22)*(.6+.8*n3.r),inf.a*.75*smoothstep(.3,.62,n2.r+.18)); alb=mix(alb,mix(vec3(.10,.19,.30),vec3(.42,.55,.68),smoothstep(.45,.8,n1.r)*.6+smoothstep(.72,.78,n2.g)*.3),ice);
 ao=inf.g; vec2 su=(vW.xz-smR.xy)/smR.z+.5; vec2 ed=smoothstep(vec2(0.),vec2(.06),su)*smoothstep(vec2(1.),vec2(.94),su); spv=mix(1.,texture2D(SM,su).r,ed.x*ed.y);
#else
 float sn=0.; if(vM.z>0.){ float n=nz(vW.xz*.23+vW.y*.17).r; sn=smoothstep(.30,.66,N.y+(n-.5)*.75)*vM.z; alb=mix(alb,vec3(.82,.88,.97),sn); }
#endif
 float nl=dot(N,moonL); float sh=nl>0.?shadow(vW,N):0.; vec3 amb=mix(vec3(.045,.058,.125),vec3(.105,.160,.340),N.y*.5+.5);
 vec3 li=amb*ao+moonC*sat(nl)*sh*mix(1.,ao,.4);
 // street and window light, accumulated top-down; sampling toward the normal gives walls a facing term
 vec4 lm=texture2D(LM,uv+N.xz*(1.-ground)*.011); float hf=exp(-max(vW.y-4.6,0.)*.24)*(ground>0.?1.:.62+.38*sat(.6-N.y*.4));
#ifdef SPRIG
 hf*=.10;
#endif
 li+=lm.rgb*hf*mix(.55,1.,ao); li*=1.-lm.a*ground;
 vec3 L=spk-vW; float d2=dot(L,L); L*=inversesqrt(d2+1e-4); float wrap=sat((dot(N,L)+.18)/1.18); li+=spkC*wrap*spv/(1.+d2*.055)*mix(.65,1.,ao);
 vec3 F=flashP-vW; F=normalize(F); li+=flash*(sat(dot(N,F))*.7+.3)*mix(.6,1.,ao);
 vec3 c=alb*li;
 float fr=pow(1.-sat(dot(N,V)),3.); c+=mix(alb,vec3(1),.3)*fr*vec3(.055,.085,.17)*(.25+.75*sat(dot(-V,MOON)*.6+.4))*ao;
 if(gloss>.5){ vec3 R=reflect(-V,N); vec3 e=env(R); c+=mix(alb,vec3(1),.12+.5*fr)*e*(gloss>1.5?1.5:.7); c+=spkC*.02*pow(sat(dot(R,L)),24.); }
#ifdef GROUND
 { vec3 R=reflect(-V,normalize(N+vec3(0,1.2*ice,0))); float gl=pow(1.-sat(dot(vec3(0,1,0),V)),3.); c+=ice*(fogCol(R)*1.2*(.25+gl)+texture2D(LM,uv+R.xz*.03).rgb*.35*gl);
   float s1=nz(vW.xz*2.9+eye.xz*.013).a,s2=nz(vW.zx*2.3-eye.zx*.017+eye.y*.011).a; float gs=smoothstep(1.52,1.80,s1+s2)*(1.-ice)*(1.-path*.7)*sat(1.4-D*.035); c+=gs*(li*2.6+vec3(.03,.05,.09)); }
#endif
 c+=vE*(vC*4.2+vec3(.018))*(.45+.55*sat(N.y*.5+.5)+.5*fr);
 if(vM.x>0.){ float on=smoothstep(vM.y,vM.y+.18,t); float k=t-vM.y; float pop=1.+1.4*exp(-max(k,0.)*4.5); float tw=vM.w>0.?.72+.28*sin(t*(1.6+fract(vM.w*.37)*2.2)+vM.w*5.):1.; vec3 off=alb*.05+vec3(.004,.007,.016); c=mix(c*mix(1.,.25,step(1.,vM.x))+off,vC*vM.x*pop*tw,on); }
 float fg=1.-exp(-pow(D*fogD,1.25)); fg*=mix(1.,.45,sat((vW.y-2.)*.03)); c=mix(c,fogCol(-V),fg);
 gl_FragColor=vec4(c,1.);
#endif
}`,cm="varying vec3 d; void main(){ d=position; vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.); gl_Position=p.xyww; }",hm=`varying vec3 d; uniform float aur;
float ridge(float a,float s,float o){ return nz(vec2(a*s+o,.31+o)).r*.62+nz(vec2(a*s*3.1+o,.77)).r*.27+nz(vec2(a*s*9.+o,.13)).r*.11; }
void main(){ vec3 D=normalize(d); float y=D.y, az0=atan(D.x,-D.z), az=az0<-1.2?-1.2+(-1.2-az0)*2.2353:az0; // continuous all the way round
 vec3 c=mix(vec3(.052,.098,.215),vec3(.013,.026,.082),smoothstep(-.02,.42,y)); c=mix(c,vec3(.004,.008,.034),smoothstep(.3,.95,y)); c+=vec3(.030,.052,.058)*exp(-abs(y-.03)*9.);
 float m=dot(D,MOON); float ma=acos(clamp(m,-1.,1.)); c+=vec3(.16,.22,.34)*exp(-ma*6.5)*1.15+vec3(.30,.36,.46)*exp(-ma*24.);
 // aurora curtains
 { vec3 A=vec3(0); for(int i=0;i<3;i++){ float f=float(i); float b=.20+f*.11+.09*(nz(vec2(az*.16+f*.37+t*.0035,.2+f*.31)).r-.5)*2.+.05*sin(az*(2.1+f)+t*.11+f*2.); float e=y-b; float ray=nz(vec2(az*(1.5+f*.4)+t*.011,.5+f*.2)).r*.55+nz(vec2(az*5.3-t*.017,.1+f*.27)).r*.45; float band=nz(vec2(az*.33-t*.006+f*.21,.63)).r;
   float h=.05+.13*ray; float v=smoothstep(-.012,.012,e)*exp(-max(e,0.)/h)*smoothstep(.34,.72,band)*(.35+ray); A+=v*mix(vec3(.05,.62,.38),vec3(.36,.16,.62),sat(e/h*.42)); } c+=A*aur; }
 // stars
 { vec2 q=vec2(az0*3.2,asin(clamp(y,-1.,1.))*3.2)*13.; vec2 id=floor(q),f=fract(q)-.5; vec4 h=nz((id+.5)/256.); vec4 h2=nz((id.yx+37.5)/256.); vec2 o=(vec2(h.a,h2.a)-.5)*.7; float r=length((f-o)*vec2(max(cos(asin(y)),.2),1.)); float mg=pow(fract(h.a*7.31+h2.a*3.7),7.); float tw=.65+.35*sin(t*(1.5+h2.a*3.)+h.a*40.); c+=(mix(vec3(.7,.82,1.),vec3(1.,.86,.66),h2.a)*mg*tw*exp(-r*r*mix(420.,130.,mg))*3.2)*smoothstep(.03,.18,y)*smoothstep(.05,.13,ma); }
 // moon
 { vec3 X=normalize(cross(MOON,vec3(0,1,0))),Y=cross(X,MOON); vec2 p=vec2(dot(D,X),dot(D,Y))/.047; float r=length(p); float n=nz(p*.11+.42).r*.6+nz(p*.27+.1).r*.4; vec3 mc=vec3(1.,.95,.84)*mix(.62,1.12,smoothstep(.32,.66,n))*(1.-.28*r*r); c=mix(c,mc*1.35,smoothstep(1.02,.97,r)*step(0.,m)); }
 // painted ranges far away
 for(int i=0;i<2;i++){ float f=float(i); float h=(i==0?.085:.045)+(i==0?.13:.075)*(ridge(az,.20+f*.13,.17+f*.4)-.42); float a=smoothstep(h+.0016,h-.0016,y); float sl=nz(vec2(az*2.2+f,y*4.5-az*.7)).r; vec3 mt=mix(vec3(.040,.070,.155),vec3(.13,.19,.33),smoothstep(.46,.60,sl)*smoothstep(-.09,.02,y-h)); mt=mix(mt,vec3(.046,.082,.178),(i==0?.55:.25)); mt=mix(mt,vec3(.060,.105,.215),smoothstep(.06,-.02,y)); c=mix(c,mt,a); }
 gl_FragColor=vec4(c,1.); }`,um=`void main(){ mat4 m=modelMatrix;
#ifdef USE_INSTANCING
 m=modelMatrix*instanceMatrix;
#endif
 gl_Position=projectionMatrix*viewMatrix*m*vec4(position,1.); }`,fm="varying vec2 uv0; void main(){ uv0=uv; gl_Position=vec4(position.xy,0.,1.); }",dm="attribute vec3 iP; attribute vec4 iC; varying vec2 q; varying vec4 vC; uniform float t; void main(){ q=position.xy; float on=smoothstep(iC.w,iC.w+.35,t); float k=t-iC.w; vC=vec4(iC.rgb*on*(1.+1.2*exp(-max(k,0.)*3.5)),0.); vec2 p=(iP.xy+position.xy*iP.z)/64.; gl_Position=vec4(p.x,p.y,0.,1.); }",pm="varying vec2 q; varying vec4 vC; void main(){ float d=dot(q,q); if(d>1.) discard; float k=(1.-d); gl_FragColor=vec4(vC.rgb*k*k/(1.+d*7.),0.); }",mm="varying vec2 q; varying vec4 vC; void main(){ float d=dot(q,q); if(d>1.) discard; float k=(1.-d); gl_FragColor=vec4(0.,0.,0.,vC.r*k*k); }",gm="precision highp float; varying vec2 uv0; uniform sampler2D HM; uniform vec3 spk; uniform vec4 smR; uniform sampler2D NOI; void main(){ vec2 g=(uv0-.5)*smR.z+smR.xy; float h=texture2D(HM,g/128.+.5).g; vec3 p=vec3(g.x,h+.06,g.y), L=spk-p; float len=length(L); if(smR.w>0.&&len>smR.w){gl_FragColor=vec4(1);return;} float j=texture2D(NOI,gl_FragCoord.xy/256.).a; float v=1.; const int N=26; for(int i=0;i<N;i++){ float s=(float(i)+.35+j*.6)/float(N); s=s*s*.97; vec3 q=p+L*s; float o=texture2D(HM,q.xz/128.+.5).r; float a=.5+(q.y-o)*mix(3.4,1.1,s); v=min(v,a);} gl_FragColor=vec4(vec3(clamp(v,.0,1.)),1.); }",xm=om+"uniform float ys; attribute vec4 iP; attribute vec4 iC; varying vec2 q; varying vec4 vC; void main(){ q=position.xy*2.; vC=iC; vec3 P=iP.xyz; if(length(P.xz)<59.&&P.y>0.&&iC.a<1.5) P.y*=ys; vec4 v=viewMatrix*vec4(P,1.); vD=-v.z; float z=iP.w, b=(iC.a>1.5||iC.a>.5)?0.:blr(vD)*1.6; float z2=sqrt(z*z+b*b); vC.rgb*=pow(z/z2,1.7)*(iC.a>1.5?1.:smoothstep(.6,6.5,vD)); v.xy+=position.xy*2.*z2; gl_Position=projectionMatrix*v; }",_m="precision highp float; "+_f+" varying vec2 q; varying vec4 vC; void main(){ float r=length(q); if(r>1.) discard; float a; if(vC.a<.5){ a=exp(-r*r*5.5)-.004; a+=exp(-r*r*70.)*1.5; } else if(vC.a<1.5){ vec2 p=abs(q); a=exp(-r*r*9.)*.35+exp(-r*r*90.)*2.+(.012/(p.x*p.x*9.+.012))*exp(-p.y*4.2)*.9*(1.-r)+(.012/(p.y*p.y*9.+.012))*exp(-p.x*4.2)*.9*(1.-r); a*=1.-r*r; } else if(vC.a<2.5){ a=smoothstep(1.,.93,r)*(.62+.38*smoothstep(.55,.95,r)); } else a=exp(-r*r*16.); gl_FragColor=vec4(vC.rgb*max(a,0.)*dt(vC.a<.5?.6:.25),0.); }",vm="uniform float ys; attribute vec4 iP; attribute vec4 iC; varying vec2 q; varying vec4 vC; varying float s; void main(){ q=position.xy*2.; vC=iC; s=iP.x*3.1+iP.z*1.7; vec4 v=viewMatrix*vec4(iP.x,iP.y*ys,iP.z,1.); v.xy+=position.xy*2.*iP.w; gl_Position=projectionMatrix*v; }",ym="precision highp float; varying vec2 q; varying vec4 vC; varying float s; uniform sampler2D NOI; void main(){ float r=dot(q,q); if(r>1.) discard; float n=texture2D(NOI,q*.13+fract(s)).r; float a=(1.-r)*smoothstep(.18,.62,n+.22*(1.-r))*vC.a; gl_FragColor=vec4(vC.rgb*(.7+.5*q.y)*a,a); }",Mm=om+`attribute vec4 iR; varying vec2 q; varying vec3 vC; uniform float t; uniform vec4 bx,bs; uniform vec3 eye,spk,spkC,vel; uniform sampler2D LM; uniform float sz,sph,gain;
void main(){ q=position.xy*2.; vec3 b=bs.xyz; vec3 p=iR.xyz*b*vec3(1.)+vec3(vel.x*t*(.5+iR.w),-vel.y*t*(.65+.7*iR.w),vel.z*t)+vec3(sin(t*.7+iR.w*40.),0.,cos(t*.6+iR.x*50.))*bs.w; p=mod(p-bx.xyz+b*.5,b)-b*.5+bx.xyz;
 float ok=1.; if(sph>.5&&length(p-vec3(0.,14.,0.))>58.8) ok=0.; vec3 d=spk-p; float d2=dot(d,d); vec3 li=vec3(.20,.27,.42)+spkC*.30/(1.+d2*.35); if(sph>.5){ li+=texture2D(LM,p.xz/128.+.5).rgb*.45*exp(-max(p.y-4.,0.)*.2); }
 vec4 v=viewMatrix*vec4(p,1.); float D=-v.z; vD=D; float z=sz*(.55+.9*iR.w), bb=blr(max(D,.5)); float z2=sqrt(z*z+bb*bb); vC=li*gain*ok*smoothstep(1.,3.2,D)*(.55+.8*iR.w)*pow(z/z2,1.55); v.xy+=position.xy*2.*z2*ok; gl_Position=projectionMatrix*v; }`,Sm="precision highp float; "+_f+" varying vec2 q; varying vec3 vC; void main(){ float r=dot(q,q); if(r>1.) discard; float a=(1.-r); gl_FragColor=vec4(vC*a*(.45+.55*a)*1.5*dt(.3),0.); }",vf="varying float vD; varying vec3 n,w; void main(){ n=normalize(position); w=(modelMatrix*vec4(position,1.)).xyz; vec4 v=viewMatrix*vec4(w,1.); vD=-v.z; gl_Position=projectionMatrix*v; }",yf=_f+`varying vec3 n,w; uniform float gA,wK; float bx(vec2 p,vec2 c,vec2 h,float s){ vec2 d=smoothstep(h+s,h-s,abs(p-c)); return d.x*d.y; }
void main(){ vec3 V=normalize(eye-w); 
#ifdef BACK
 float k=pow(sat(1.-abs(dot(n,V))),1.5); float a=(.20+.30*k)*gA; vec3 c=mix(vec3(.060,.105,.225),vec3(.13,.17,.30),k)+vec3(.12,.07,.03)*exp(-abs(w.y-2.)*.055); gl_FragColor=vec4(c*a,a); return;
#else
 float nv=sat(dot(n,V)); float f=pow(1.-nv,3.4); vec3 X=normalize(cross(vec3(0,1,0),V)),Y=cross(V,X); vec2 p=vec2(dot(n,X),dot(n,Y)); float r=length(p); vec2 pc=p*(1.+.28*r*r);
 vec3 c=vec3(.10,.17,.34)*f*1.5+vec3(.75,.88,1.)*smoothstep(.90,.985,r)*smoothstep(1.0,.985,r)*.25*(.55+.45*p.y);
 // softbox of a second window, bent by the sphere
 float wnd=bx(pc,vec2(-.63,.52),vec2(.125,.20),.018); wnd*=1.-.85*bx(pc,vec2(-.63,.52),vec2(.008,.3),.006); wnd*=1.-.85*bx(pc,vec2(-.63,.53),vec2(.3,.008),.006); c+=vec3(.42,.56,.80)*wnd*.34*wK*(.6+.6*smoothstep(-.8,-.45,p.x));
 // firelight and candle on the glass
 float ar=smoothstep(.80,.93,r)*smoothstep(.998,.95,r); float an=atan(p.y,p.x); c+=vec3(1.,.44,.15)*ar*(.42*exp(-pow((an+.55)/.42,2.))+.18*exp(-pow((an-2.5)/.3,2.))); 
 vec3 R=reflect(-V,n); vec3 L=normalize(candleP-w); c+=vec3(1.,.66,.32)*candleI*(pow(sat(dot(R,L)),900.)*9.+pow(sat(dot(R,L)),60.)*.10);
 c+=vec3(1.,.72,.42)*exp(-dot(p-vec2(.50,.66),p-vec2(.50,.66))*900.)*1.1;
 float a=sat(f*.62+smoothstep(.93,1.,r)*.35); float k=dt(.5)*smoothstep(1.,.992,r); gl_FragColor=vec4(c*gA,a*gA)*k;
#endif
}`,bm="precision highp float; varying vec2 uv0; uniform float t,I; void main(){ vec2 p=(uv0-vec2(.5,.16))*vec2(1.35,1.25); float w=sin(t*6.1+p.y*5.)*.05+sin(t*9.7+p.y*8.)*.035; p.x-=w*smoothstep(0.,.8,p.y); float y=p.y; float W=.30*sqrt(clamp(y+.08,0.,1.))*pow(clamp(1.-y/.78,0.,1.),.72)*1.55; float a=(1.-smoothstep(W*.35,W+.002,abs(p.x)))*step(-.08,y)*step(y,.775); float core=(1.-smoothstep(0.,W*.75+.002,abs(p.x)))*smoothstep(-.02,.16,y); vec3 c=mix(vec3(1.,.34,.05),vec3(1.,.80,.42),core)*mix(.6,4.5,core); c=mix(vec3(.10,.22,.9)*.7,c,smoothstep(-.06,.10,y)); gl_FragColor=vec4(c*a*I,0.); }",dr="precision highp float; varying vec2 uv0; uniform sampler2D A,B0,Dp; uniform vec2 px; ",wm=dr+"uniform vec4 dp; uniform float roomOn; void main(){ vec4 s=vec4(0); float mx=0.; float z=texture2D(Dp,uv0).r; float d=dp.x*dp.y/(dp.y-z*(dp.y-dp.x)); float c=clamp((d-dp.z)/d*dp.w,-1.,1.); if(z>.99999) c*=mix(.12,1.,roomOn); vec3 a=texture2D(A,uv0+px*vec2(-.5,-.5)).rgb,b=texture2D(A,uv0+px*vec2(.5,-.5)).rgb,e=texture2D(A,uv0+px*vec2(-.5,.5)).rgb,f=texture2D(A,uv0+px*.5).rgb; vec3 m=min((a+b+e+f)*.25,vec3(24.)); gl_FragColor=vec4(m,c); }",Tm=dr+"uniform float R; void main(){ vec4 c0=texture2D(A,uv0); vec3 s=c0.rgb; float w=1.; const int N=26; for(int i=1;i<=N;i++){ float f=float(i); float r=sqrt(f/float(N)); float a=f*2.399963; vec4 c=texture2D(A,uv0+vec2(cos(a),sin(a))*r*R*px); float sc=c.a; if(sc>0.) sc=min(sc,abs(c0.a)+.02+sc*.0); float k=smoothstep(r-.12,r+.04,abs(sc)); k*=1.+min(dot(c.rgb,vec3(.33)),4.)*.55; s+=c.rgb*k; w+=k; } gl_FragColor=vec4(s/w,abs(c0.a)); }",Am=dr+"uniform float th; void main(){ vec3 s=vec3(0); s+=texture2D(A,uv0).rgb*.5; s+=(texture2D(A,uv0+px*vec2(-1,-1)).rgb+texture2D(A,uv0+px*vec2(1,-1)).rgb+texture2D(A,uv0+px*vec2(-1,1)).rgb+texture2D(A,uv0+px).rgb)*.125; if(th>0.){ float l=max(s.r,max(s.g,s.b)); s*=smoothstep(th*.45,th*1.8,l); s=min(s,vec3(14.)); } gl_FragColor=vec4(s,1.); }",Em=dr+"uniform float k; void main(){ vec3 s=texture2D(A,uv0).rgb*4.; s+=(texture2D(A,uv0+px*vec2(-1,0)).rgb+texture2D(A,uv0+px*vec2(1,0)).rgb+texture2D(A,uv0+px*vec2(0,1)).rgb+texture2D(A,uv0+px*vec2(0,-1)).rgb)*2.; s+=texture2D(A,uv0+px*vec2(-1,-1)).rgb+texture2D(A,uv0+px*vec2(1,-1)).rgb+texture2D(A,uv0+px*vec2(-1,1)).rgb+texture2D(A,uv0+px).rgb; gl_FragColor=vec4(s/16.*k+texture2D(B0,uv0).rgb,1.); }",Cm=dr+"uniform vec3 src; void main(){ vec2 d=(src.xy-uv0)/34.*.92; vec2 p=uv0; vec3 s=vec3(0); float w=1.; for(int i=0;i<34;i++){ p+=d; s+=texture2D(A,p).rgb*w; w*=.955; } gl_FragColor=vec4(s/34.*src.z,1.); }",Rm=dr+"void main(){ vec4 c=texture2D(A,uv0); vec2 o=px*(.6+c.a*2.6); vec4 s=c*4.; s+=(texture2D(A,uv0+o*vec2(1,0))+texture2D(A,uv0-o*vec2(1,0))+texture2D(A,uv0+o*vec2(0,1))+texture2D(A,uv0-o*vec2(0,1)))*2.; s+=texture2D(A,uv0+o)+texture2D(A,uv0-o)+texture2D(A,uv0+o*vec2(1,-1))+texture2D(A,uv0+o*vec2(-1,1)); gl_FragColor=s/16.; }",Im=dr+"uniform sampler2D DF; uniform vec4 dp; uniform float roomOn; void main(){ vec3 c=vec3(0); float wt=0.; for(int i=0;i<4;i++){ vec3 q=min(texture2D(A,uv0+px*vec2(i<2?-1.:1.,(i==0||i==2)?-1.:1.)).rgb,vec3(60.)); float w=1./(1.+max(q.r,max(q.g,q.b))*.8); c+=q*w; wt+=w; } c/=wt; float z=texture2D(Dp,uv0).r; float d=dp.x*dp.y/(dp.y-z*(dp.y-dp.x)); float co=abs(clamp((d-dp.z)/d*dp.w,-1.,1.)); if(z>.99999) co*=mix(.12,1.,roomOn); vec4 df=texture2D(DF,uv0); gl_FragColor=vec4(mix(c,df.rgb,smoothstep(.05,.22,max(co,df.a*.85))),1.); }",Pm=dr+`uniform sampler2D DF,BL,RY,TX,Dp2,NOI; uniform vec4 dp; uniform float t,expo,fade,txA,seed,bloomK; uniform vec2 res;
vec3 aces(vec3 x){ x*=.62; return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.); }
void main(){ vec3 c=texture2D(A,uv0).rgb; 
 vec3 bl=texture2D(BL,uv0).rgb; c+=bl*bloomK; c+=texture2D(RY,uv0).rgb; vec2 v=uv0-.5; c*=1.-dot(v,v)*.85; c*=expo; c=aces(c*1.55);
 float l=dot(c,vec3(.3,.59,.11)); c=mix(c,c*vec3(.93,.99,1.10),(1.-smoothstep(0.,.45,l))*.55); c=mix(vec3(l),c,1.10); c=pow(c,vec3(1./2.2)); c=mix(c,c*c*(3.-2.*c),.22);
 c*=fade; vec4 tx=texture2D(TX,uv0); c=c*(1.-tx.a*txA)+tx.rgb*txA; float g=texture2D(NOI,uv0*res/256.+vec2(fract(seed*.6180),fract(seed*.3819))).a-.5; c+=g*.018; gl_FragColor=vec4(c,1.); }`;var $o=new z;function Xi(n,t,e,i,s,r){let a=2*Math.PI*s/4,l=Math.max(r-2*s,0),o=Math.PI/4;$o.copy(t),$o[i]=0,$o.normalize();let c=.5*a/(a+l),h=1-$o.angleTo(n)/o;return Math.sign($o[e])===1?h*c:l/(a+l)+c+c*(1-h)}var _h=class n extends Ss{constructor(t=1,e=1,i=1,s=2,r=.1){let a=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let o=new z,c=new z,h=new z(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,y=new z,g=.5/a;for(let m=0,_=0;m<f.length;m+=3,_+=2)switch(o.fromArray(f,m),c.copy(o),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[m+0]=h.x*Math.sign(o.x)+c.x*r,f[m+1]=h.y*Math.sign(o.y)+c.y*r,f[m+2]=h.z*Math.sign(o.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/x)){case 0:y.set(1,0,0),d[_+0]=Xi(y,c,"z","y",r,i),d[_+1]=1-Xi(y,c,"y","z",r,e);break;case 1:y.set(-1,0,0),d[_+0]=1-Xi(y,c,"z","y",r,i),d[_+1]=1-Xi(y,c,"y","z",r,e);break;case 2:y.set(0,1,0),d[_+0]=1-Xi(y,c,"x","z",r,t),d[_+1]=Xi(y,c,"z","x",r,i);break;case 3:y.set(0,-1,0),d[_+0]=1-Xi(y,c,"x","z",r,t),d[_+1]=1-Xi(y,c,"z","x",r,i);break;case 4:y.set(0,0,1),d[_+0]=1-Xi(y,c,"x","y",r,t),d[_+1]=1-Xi(y,c,"y","x",r,e);break;case 5:y.set(0,0,-1),d[_+0]=Xi(y,c,"x","y",r,t),d[_+1]=1-Xi(y,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Th={};tg(Th,{B:()=>Xt,BAR:()=>aM,CAM0:()=>Af,DURATION:()=>oM,FIREWORKS:()=>gM,LAMP_BAR:()=>wh,LAMP_Z:()=>bh,MOON_AZ:()=>wf,MOON_EL:()=>Tf,POND:()=>ei,SP0:()=>Om,STAR:()=>Ba,TRACK_R:()=>qi,TREE_H:()=>ss,TURNS:()=>Bm,WORLD_R:()=>tl,camera:()=>nl,clamp:()=>is,dirOf:()=>za,ground:()=>Fi,lerp:()=>wt,mix3:()=>$s,passTime:()=>el,rng:()=>Rs,smooth:()=>wn,smoother:()=>Cs,spark:()=>Ga,spiral:()=>zm,spiralU:()=>Ef,spline:()=>Sh,vnoise:()=>jo});var aM=1.125,oM=75,Xt=n=>n*1.125,is=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),wt=(n,t,e)=>n+(t-n)*e,wn=(n,t,e)=>{let i=is((e-n)/(t-n));return i*i*(3-2*i)},Cs=(n,t,e)=>{let i=is((e-n)/(t-n));return i*i*i*(i*(i*6-15)+10)},$s=(n,t,e)=>[wt(n[0],t[0],e),wt(n[1],t[1],e),wt(n[2],t[2],e)];function Rs(n){let t=n>>>0;return()=>{t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var vh=(n,t)=>{let e=Math.imul(n,374761393)+Math.imul(t,668265263)|0;return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967296};function jo(n,t){let e=Math.floor(n),i=Math.floor(t),s=n-e,r=t-i,a=s*s*(3-2*s),l=r*r*(3-2*r);return wt(wt(vh(e,i),vh(e+1,i),a),wt(vh(e,i+1),vh(e+1,i+1),a),l)}var qi=37.5,tl=57.4,ei=[20.6,17.6,5.5];function Fi(n,t){let e=Math.hypot(n,t)||1e-6,i=is(.5-t/e*.5),s=wt(2.4,10.5,Math.pow(i,1.15)),r=Math.pow(wn(38.8,60,e),1.1)*s;return r+=(jo(n*.13+7,t*.13+3)-.5)*2.4*wn(39,50,e),r+=(jo(n*.35,t*.35)-.5)*.35*wn(8,20,e)*(1-.8*wn(5.5,3,Math.abs(n))*wn(8,16,t)),r-=.5*wn(ei[2]+1.6,ei[2]-.8,Math.hypot(n-ei[0],t-ei[1])),r}function Sh(n,t){let e=n.length;if(t<=n[0][0])return n[0].slice(1);if(t>=n[e-1][0])return n[e-1].slice(1);let i=0;for(;t>n[i+1][0];)i++;let s=n[i],r=n[i+1],a=n[i-1],l=n[i+2],o=r[0]-s[0],c=(t-s[0])/o,h=c*c,f=h*c,u=[];for(let d=1;d<s.length;d++){let x=a?(r[d]-a[d])/(r[0]-a[0])*o:0,y=l?(l[d]-s[d])/(l[0]-s[0])*o:0;u.push((2*f-3*h+1)*s[d]+(f-2*h+c)*x+(-2*f+3*h)*r[d]+(f-h)*y)}return u}var ss=25,Ba=[0,ss+1.7,0],bh=[43,33,27,21,15],wh=[20,21,22,23,24],wf=-13.5*Math.PI/180,Tf=17*Math.PI/180,za=(n,t)=>[Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)],Af=[-6,18.5,-31],Mf=[-21,-45],lM=[[8,-21,-45,.45],[8.6,-20.6,-44.8,2.1],[9.3,-21.6,-44.1,1.2],[10,-22.3,-43.6,2.5],[10.7,-25,-45.3,3.8],[11.4,-30.4,-41.4,3.3],[12.2,-37.6,-31.4,2.2],[13,-43,-20,2.7],[14,-46,-5,1.7],[15,-44,11,3],[16,-36,27,2],[17,-22,41,3],[17.8,-8,49,3.6],[18.6,0,48.6,4.1],[19.4,.6,46.6,4],[20,-1.8,43,3.4],[21,1.9,33,3.6],[22,-1.9,27,3.4],[23,1.9,21,3.6],[24,0,15.5,3.4],[24.5,10,11,3.8],[25,15,0,4.2],[25.5,10.5,-11,4.4],[26,0,-15,4.6],[26.5,-10.5,-10.5,4.6],[27,-15,0,4.2],[27.5,-11,9.5,3.2],[28,-3.4,11.6,2]],Qo=lM.map(n=>[Xt(n[0]),n[1],n[2],n[3]]),Om=Math.atan2(-3.4,11.6),Bm=3.6;function zm(n){let t=Om+n*Bm*Math.PI*2,e=wt(2,ss+1.2,n),i=wt(12,.35,Math.pow(n,.86));return[Math.sin(t)*i,e,Math.cos(t)*i]}var Ef=n=>{let t=is((n-Xt(28))/Xt(4));return t*(.72+.28*t)},cM=za(10*Math.PI/180,23.5*Math.PI/180);function Ga(n){if(n<Xt(8)){let t=is((n-Xt(4.6))/Xt(3.4)),e=[Mf[0],Fi(...Mf)+.45,Mf[1]],i=cM.map((c,h)=>Af[h]+c*300),s=i.map((c,h)=>c-e[h]),r=Math.hypot(...s),a=$s(s.map(c=>c/r),[-.05,.48,-.88],wn(.15,.8,t)),l=Math.hypot(...a),o=r*Math.pow(1-t,2.35)*(1-.25*t);return a.map((c,h)=>e[h]+c/l*o)}if(n<Xt(28)){let t=Sh(Qo,n),e=wn(Xt(10.5),Xt(12),n);return[t[0]+Math.sin(n*5.1)*.25*e,Fi(t[0],t[1])+t[2]+Math.sin(n*4.3)*.3*e,t[1]+Math.cos(n*4.7)*.25*e]}if(n<Xt(32)){let t=zm(Ef(n)),e=wn(Xt(28),Xt(28.4),n),i=[Qo.at(-1)[1],Fi(Qo.at(-1)[1],Qo.at(-1)[2])+2,Qo.at(-1)[2]];return $s(i,t,Math.max(e,0))}return Ba.slice()}function el(n,t,e=19.4,i=28){let s=1e9,r=0;for(let a=Xt(e);a<Xt(i);a+=.03){let l=Ga(a),o=Math.hypot(l[0]-n,l[2]-t);o<s&&(s=o,r=a)}return r}var Sf=(n,t,e)=>Fi(n,t)+e,Mh=(n,t=.5)=>{let e=[0,0,0],i=0;for(let s=-4;s<=4;s++){let r=1-Math.abs(s)/5,a=Ga(n+s/4*t);e=e.map((l,o)=>l+a[o]*r),i+=r}return e.map(s=>s/i)},bf=(n,t)=>n.map((e,i)=>e+t[i]);function hM(n){let t=Cs(Xt(4),Xt(8.7),n),e=Cs(Xt(8),Xt(11.5),n),i=[-15.4,Sf(-15.4,-36.6,1.9),-36.6],s=[-17.2,Sf(-17.2,-37.8,1.9),-37.8],r=bf($s(Af,$s(i,s,e),t),[0,wt(.9,0,wn(0,Xt(5),n))-.9,0]),a=bf(r,za(wt(-9,-6,wn(0,Xt(5),n))*Math.PI/180,wt(11,7.5,wn(0,Xt(5),n))*Math.PI/180).map(c=>c*30)),l=[-22.6,Sf(-22.6,-43,1.7),-43],o=Cs(Xt(6.2),Xt(8.8),n);return{pos:r,tgt:$s(a,l,o),fov:wt(44,38,t),focus:Math.exp(wt(Math.log(60),Math.log(10),wn(Xt(5.2),Xt(7.4),n))),ap:wt(.25,.5,t)}}function Lm(n){let t=Mh(n+.1,1.1),e=Mh(n-.85,1),i=Fi(e[0],e[2]);return{pos:[e[0]*.985,Math.max(i+2.6,e[1]+.9),e[2]*.985],tgt:bf(t,[0,.3,0]),fov:50,focus:7.5,ap:.55}}function Dm(n){let t=Sh([[Xt(16.8),-2.5,8.6,57],[Xt(18.6),0,8.2,57.2],[Xt(19.6),.6,7.6,55.6],[Xt(21),.4,5.2,44],[Xt(22),-.5,4.7,37],[Xt(23),.5,4.7,31],[Xt(24),.4,5.2,26.5],[Xt(26),1.2,6.4,24.6],[Xt(28),1.6,5.6,23.4]],n),e=Mh(n,.9),i=wn(Xt(19),Xt(20.4),n),s=wn(Xt(23.6),Xt(24.8),n),r=$s([0,9.2,0],[e[0]*.5,6.2,e[2]-9],i*.8);return r=$s(r,[e[0]*.42,7.6,e[2]*.25],s),{pos:t,tgt:r,fov:wt(40,46,i),focus:wt(40,15,i)+s*9,ap:.34}}function Nm(n){let t=Ef(n),e=Mh(n,.8),i=wt(.07,.42,wn(Xt(28),Xt(32),n)),s=wt(23.4,25.5,t);return{pos:[Math.sin(i)*s,wt(5.6,17.5,wn(0,1,t)),Math.cos(i)*s],tgt:[e[0]*.35,wt(7.6,21.5,wn(0,1,t)),e[2]*.35],fov:46,focus:18,ap:.45}}function Fm(n){let t=wn(Xt(31.6),Xt(36.4),n),e=wt(.42,.16,t),i=wt(25.5,35,t);return{pos:[Math.sin(e)*i,wt(17.5,13.5,t),Math.cos(e)*i],tgt:[0,wt(21.5,12.2,wn(Xt(32),Xt(35),n)),0],fov:wt(46,50,t),focus:i-2,ap:.35}}function uM(n){let t=(n-Xt(36))/Xt(4),e=wt(-.2,.17,t);return{pos:[Math.sin(e)*18.2,wt(1.7,2.8,t),Math.cos(e)*18.2],tgt:[wt(-2.2,.6,t),wt(5.4,7.4,t),0],fov:50,focus:7,ap:.3}}function fM(n){let t=(n-Xt(40))/Xt(4);return{pos:[wt(17,12,t),wt(12,15.5,t),wt(40,45,t)],tgt:[wt(-3.4,-4,t),wt(17,18.6,t),0],fov:44,focus:44,ap:.3}}function dM(n){let t=Math.exp(Sh([[Xt(44),Math.log(47)],[Xt(48),Math.log(53)],[Xt(51),Math.log(74)],[Xt(54),Math.log(140)],[Xt(57.5),Math.log(212)],[Xt(67),Math.log(228)]],n)[0]),e=wn(52,215,t),i=wt(0,46,Cs(60,230,t));return{pos:[wt(0,26,e),wt(12.5,34,wn(52,200,t)),t],tgt:[i,wt(9.5,13.5,e),0],fov:wt(46,35,wn(60,225,t)),focus:Math.max(t-wt(8,14,e),20),ap:wt(.3,1,e)}}function pM(n,t,e){let i=is(n[0]*t[0]+n[1]*t[1]+n[2]*t[2],-1,1),s=Math.acos(i);if(s<.001)return t;let r=Math.sin(s),a=Math.sin((1-e)*s)/r,l=Math.sin(e*s)/r;return n.map((o,c)=>o*a+t[c]*l)}var Um=n=>{let t=n.tgt.map((i,s)=>i-n.pos[s]),e=Math.hypot(...t);return[t.map(i=>i/e),e]};function yh(n,t,e){let[i,s]=Um(n),[r,a]=Um(t),l=$s(n.pos,t.pos,e),o=pM(i,r,e),c=wt(s,a,e);return{pos:l,tgt:l.map((h,f)=>h+o[f]*c),fov:wt(n.fov,t.fov,e),focus:Math.exp(wt(Math.log(n.focus),Math.log(t.focus),e)),ap:wt(n.ap,t.ap,e)}}function nl(n){let t=mM(n);if(n>Xt(9)&&n<Xt(14)){let e=t.pos[0]+24,i=t.pos[2]+42.6,s=4.4*Math.exp(-(e*e+i*i)/26)*Cs(Xt(9),Xt(11),n);t.pos=[t.pos[0]+.62*s,t.pos[1]+.28*s,t.pos[2]+.78*s]}return t}function mM(n){if(n>=Xt(44))return dM(n);if(n>=Xt(40))return fM(n);if(n>=Xt(36))return uM(n);let t=hM(n),e;return(e=Cs(Xt(10),Xt(12.6),n))>0&&(t=e<1?yh(t,Lm(n),e):Lm(n)),(e=Cs(Xt(15.5),Xt(18.6),n))>0&&(t=e<1?yh(t,Dm(n),e):Dm(n)),(e=Cs(Xt(27.2),Xt(29),n))>0&&(t=e<1?yh(t,Nm(n),e):Nm(n)),(e=Cs(Xt(31.4),Xt(32.6),n))>0&&(t=e<1?yh(t,Fm(n),e):Fm(n)),t}var gM=[[32.7,-24,41,-22,0],[33.4,22,44,-26,1],[34.3,-9,48,-32,2],[35.2,17,40,-18,3],[38,-20,43,-20,1],[38.6,14,46,-26,0],[40.6,19,39,-28,2],[41.3,28,34,-22,0],[42,9,45,-34,1],[42.8,24,42,-30,3],[43.5,13,37,-26,0],[45,-21,40,-22,2],[46,20,43,-24,1],[47,-14,46,-20,0],[49,22,38,-18,3],[50.5,-20,42,-14,1],[53,16,44,-12,0],[55,-18,40,-10,2]];var q=n=>{let t=new ze(n);return[t.r,t.g,t.b]},Qs=(n,t,e)=>new z(n,t,e),xM=1e6,gn=class{constructor(){this.p=[],this.n=[],this.c=[],this.m=[],this.i=[],this.stack=[new Je]}get M(){return this.stack[this.stack.length-1]}push(t=0,e=0,i=0,s=0,r=0,a=0,l=1){let o=new Je().compose(Qs(t,e,i),new Hi().setFromEuler(new vs(r,s,a,"YXZ")),typeof l=="number"?Qs(l,l,l):Qs(...l));return this.stack.push(this.M.clone().multiply(o)),this}pop(){return this.stack.pop(),this}add(t,e,{e:i=0,on:s=0,snow:r=0,g:a=0,colFn:l}={}){t.attributes.normal||t.computeVertexNormals();let o=t.attributes.position,c=t.attributes.normal,h=this.p.length/3,f=new _e().getNormalMatrix(this.M),u=Qs(0,0,0),d=this.M.determinant()<0;for(let g=0;g<o.count;g++){u.fromBufferAttribute(o,g);let m=l?l(u,e):e;u.applyMatrix4(this.M),this.p.push(u.x,u.y,u.z),u.fromBufferAttribute(c,g).applyMatrix3(f).normalize(),this.n.push(u.x,u.y,u.z),this.c.push(m[0],m[1],m[2]),this.m.push(i,s,r,a)}let x=t.index?t.index.array:null,y=x?x.length:o.count;for(let g=0;g<y;g+=3){let m=h+(x?x[g]:g),_=h+(x?x[g+1]:g+1),A=h+(x?x[g+2]:g+2);d?this.i.push(m,A,_):this.i.push(m,_,A)}return this}at(t,e,i,s,r,a={}){return this.push(t,e,i,a.ry||0,a.rx||0,a.rz||0,a.s||1).add(s,r,a),this.pop()}box(t,e,i,s,r,a,l,o={}){return this.at(t,e,i,new Ss(s,r,a),l,o)}rbox(t,e,i,s,r,a,l,o,c={}){return this.at(t,e,i,new _h(s,r,a,3,l),o,c)}cyl(t,e,i,s,r,a,l,o={}){return this.at(t,e,i,new bn(s,r,a,o.seg||14,1),l,o)}ball(t,e,i,s,r,a={}){return this.at(t,e,i,new qe(s,a.seg||14,(a.seg||14)*.7|0),r,a)}tube(t,e,i,s={}){return this.add(new Aa(new or(t.map(r=>Qs(...r))),s.ts||t.length*5,e,s.seg||7,!1),i,s)}taper(t,e,i,s={}){let r=new or(t.map(u=>Qs(...u))),a=s.ts||24,l=s.seg||16,o=new Aa(r,a,1,l,!1),c=o.attributes.position,h=Qs(0,0,0),f=Qs(0,0,0);for(let u=0;u<=a;u++){let d=u/a;r.getPointAt(d,h);let x=d*(e.length-1),y=Math.min(e.length-2,x|0),g=x-y,m=g*g*(3-2*g),_=wt(e[y],e[y+1],m);for(let A=0;A<=l;A++){let M=u*(l+1)+A;f.fromBufferAttribute(c,M).sub(h).multiplyScalar(_),f.x*=s.sq||1,c.setXYZ(M,h.x+f.x,h.y+f.y,h.z+f.z)}}return o.computeVertexNormals(),this.add(o,i,s)}geo(){let t=new Mn;return t.setAttribute("position",new de(this.p,3)),t.setAttribute("normal",new de(this.n,3)),t.setAttribute("color",new de(this.c,3)),t.setAttribute("mat",new de(this.m,4)),t.setIndex(this.i),t}},Ve=[.84,.89,.97],ka=q("#ffb352"),fi=q("#d9a13b"),Cf=q("#5b3826"),rs=q("#241a1c"),Br=q("#b3202a"),as=q("#1d4a36");function Gm(n,t=7,e=22,i=6,s=1.75,r=1){let a=new gn,l=Rs(n);a.cyl(0,.35,0,.16,.24,1.1,q("#3c2a24"),{seg:7});let o=[],c=[],h=[],f=wt(.85,1.15,l());for(let x=0;x<t;x++){let y=x/t,g=.55+y*(i-1.1),m=i/t*wt(1.75,1.9,y),_=s*Math.pow(1-y,.82)*wt(.94,1.06,l())+.1,A=l()*9,M=7+(l()*4|0),I=o.length/3;for(let E=0;E<3;E++)for(let w=0;w<=e;w++){let L=w%e/e*Math.PI*2,U=Math.cos(L*M+A)*.5+.5,D=1-.2*U-.07*Math.cos(L*3+A*2),F=[.05,.56,1][E],X=_*F*(E==2?D:1),K=g+m*[1,.36,0][E]-(E==2?.13*_*(1-U):0);o.push(Math.sin(L)*X,K,Math.cos(L)*X);let H=[.55,.8,1.25][E]*f;h.push(as[0]*H,as[1]*H,as[2]*H)}let b=e+1;for(let E=0;E<2;E++)for(let w=0;w<e;w++){let L=I+E*b+w;c.push(L,L+b,L+1,L+1,L+b,L+b+1)}let p=o.length/3,v=I+2*b;o.push(0,g+m*.3,0),h.push(.004,.012,.012);for(let E=0;E<e;E++)c.push(v+E,p,v+E+1)}let u=new Mn;u.setAttribute("position",new de(o,3)),u.setIndex(c),u.computeVertexNormals();let d=0;return a.add(u,as,{snow:r,colFn:()=>{let x=h.slice(d,d+3);return d+=3,x}}),a.geo()}function pr(n,t,e,i,s,r,a,l={}){let o=l.trim||q("#efe6d8"),c=l.e??2.3;n.push(t,e,i,l.ry||0),n.box(0,0,0,s+.22,r+.22,.1,o);let h=l.col||ka;if(n.at(0,0,.056,new ci(s,r,1,2),h,{e:c,on:a,colFn:(f,u)=>{let d=f.y<-.01?1.15:f.y>.01?.62:.95;return[u[0]*d,u[1]*d*(f.y>.01?.9:1),u[2]*d]}}),n.box(0,0,.08,.055,r,.05,o),n.box(0,r*.08,.08,s,.055,.05,o),n.rbox(0,-r/2-.1,.16,s+.42,.16,.3,.07,Ve),l.shutter)for(let f of[-1,1])n.box(f*(s/2+.3),0,.03,.32,r+.16,.09,l.shutter);n.pop()}function Ah(n,t,e,i,s,r=xM){n.push(t,e,i),n.at(0,0,0,new Nn(s,s*.32,7,18),q("#2b6a43"),{snow:.5});for(let a=0;a<7;a++){let l=a/7*6.283+.3;n.ball(Math.cos(l)*s,Math.sin(l)*s,s*.3,s*.13,q("#e0343a"),{seg:6,e:.8,on:r})}n.ball(0,-s,s*.34,s*.26,Br,{seg:8}),n.box(-s*.28,-s*1.35,s*.3,s*.2,s*.7,.03,Br,{rz:-.35}),n.box(s*.28,-s*1.35,s*.3,s*.2,s*.7,.03,Br,{rz:.35}),n.pop()}var km=["#ff4a3d","#ffc14a","#46d37c","#4aa8ff","#ff7ad0"].map(q);function zr(n,t,e,i,s,r,a,l=3.4,o=6){for(let c=0;c<=i;c++){let h=c/i;n.ball(wt(t[0],e[0],h),wt(t[1],e[1],h)-s*4*h*(1-h),wt(t[2],e[2],h),.1,km[c%5],{e:l,on:wt(r,a,h),seg:o,g:c*1.7})}}function Vm(n,t,e){let{x:i,z:s,ry:r,w:a,d:l,h:o,rh:c,wall:h,roof:f,on:u,r:d}=e,x=Math.min(Fi(i,s),Fi(i+2,s),Fi(i,s+2))-.1,y=q(h),g=q(f),m=q("#f0e7d6");n.push(i,x,s,r);let _=Math.cos(r),A=Math.sin(r),M=(k,et)=>[i+_*k+A*et,s-A*k+_*et];n.rbox(0,.22,0,a+.3,.55,l+.3,.1,q("#6f7488"),{snow:.8}),n.box(0,o/2,0,a,o,l,y,{colFn:(k,et)=>{let nt=wt(.62,1.04,k.y/o+.5);return et.map(Vt=>Vt*nt)}});let I=new Mn,b=a/2,p=l/2;I.setAttribute("position",new de([-b,0,p,b,0,p,0,c,p,b,0,-p,-b,0,-p,0,c,-p],3)),I.setIndex([0,1,2,3,4,5]),I.computeVertexNormals(),n.at(0,o,0,I,y);let v=Math.atan2(c,b),E=Math.hypot(c,b)+.75;for(let k of[-1,1])n.push(k*b*.5,o+c*.5,0,0,0,-k*v),n.rbox(k*.22,.1,0,E,.2,l+1,.07,g),n.rbox(k*.16,.36,0,E-.16,.46,l+1.12,.21,Ve),n.pop(),n.box(k*b,o/2,p,.24,o,.24,m),n.box(k*b,o/2,-p,.24,o,.24,m);n.rbox(0,o+c+.36,0,.8,.5,l+1.1,.24,Ve);for(let k of[-1,1])n.box(k*b*.5,o+c*.5+.02,p+.5,E-.1,.2,.08,m,{rz:-k*v});n.box(0,o,p+.02,a,.18,.12,m);let w=1.15,L=e.side||1;n.box(L*a*.23,1.2,p+.06,w+.3,2.25,.12,m),n.box(L*a*.23,1.12,p+.13,w,2,.08,q(e.door||"#8d2430")),n.ball(L*a*.23+.38,1.1,p+.2,.07,fi,{seg:6}),n.rbox(L*a*.23,2.58,p+.45,w+.7,.16,.9,.06,g),n.rbox(L*a*.23,2.74,p+.46,w+.66,.26,.92,.12,Ve),n.rbox(L*a*.23,.1,p+.75,w+.5,.22,1,.08,q("#8c93a8"),{snow:.7}),Ah(n,L*a*.23,1.52,p+.2,.3,u);let U=e.shutter?q(e.shutter):null;pr(n,-L*a*.22,1.62,p+.04,a*.27,1.35,u,{shutter:U});let D=o>4;if(D)for(let k of[-1,1])pr(n,k*a*.23,o-1,p+.04,a*.19,1.15,u+.12+d()*.35,{shutter:U});pr(n,0,o+c*.36,p+.04,.78,.92,u+.3+d()*.3);for(let k of[-1,1])for(let et of[-.24,.24])pr(n,k*(b+.04),1.62,et*l,.95,1.25,u+d()*.5,{ry:k*Math.PI/2}),D&&pr(n,k*(b+.04),o-1,et*l,.85,1.1,u+.2+d()*.6,{ry:k*Math.PI/2});for(let k of[-.22,.22])pr(n,k*a,1.7,-p-.04,.95,1.2,u+d()*.5,{ry:Math.PI});for(let k of[-1,1])for(let et=0;et<16;et++){let nt=.16+d()*.42;n.at(k*(b+.58),o-.47-nt/2,wt(-p-.4,p+.4,(et+d()*.7)/16),new Dn(.045,nt,5),[.62,.78,.95],{rx:Math.PI})}let F=-L*a*.24,X=-l*.18,K=o+c*.52;n.box(F,K+.8,X,.85,2.4,.85,q("#7d3b34")),n.box(F,K+2,X,1.05,.2,1.05,q("#5b2c29")),n.rbox(F,K+2.18,X,1.08,.26,1.08,.12,Ve),n.box(F,K+2.28,X,.5,.12,.5,rs);{let k=M(F,X);t.smoke.push([k[0],x+K+2.4,k[1],u+.6])}let H=e.party;for(let k of[-1,1])zr(n,[k*(b+.62),o-.42,-p-.4],[k*(b+.62),o-.42,p+.5],11,0,H,H+.5),zr(n,[k*(b+.5),o-.2,p+.62],[0,o+c+.02,p+.62],8,0,H+.1,H+.6);n.pop();let tt=(k,et,nt,Vt,Bt)=>{let Q=M(k,et);t.lamps.push([Q[0],Q[1],nt,ka[0]*Vt,ka[1]*Vt,ka[2]*Vt,Bt])};tt(-L*a*.2,p+1.7,3.6,1.05,u),tt(L*a*.2,p+1.5,2.6,.5,u+.2);for(let k of[-1,1])tt(k*(b+1.4),0,3.6,.75,u+.3);tt(0,-p-1.4,3,.6,u+.3),t.boxes.push([i,s,r,a+1.2,l+1,x+o+c*.55,x])}function Hm(n,t,e,i,s,r,a){let l=Fi(e,i)-.1,o=q("#a9a3b4"),c=q("#e9e2d8"),h=q("#33475e");n.push(e,l,i,s),n.rbox(0,.25,0,6.2,.7,6.2,.12,q("#6d7287"),{snow:1});let f=(u,d,x)=>n.box(0,x+d/2,0,u,d,u,o,{colFn:(y,g)=>{let m=wt(.62,1.05,y.y/d+.5);return g.map(_=>_*m)}});f(5,7,0),n.rbox(0,7.1,0,5.7,.4,5.7,.1,c,{snow:1}),f(4.3,5.4,7),n.rbox(0,12.5,0,5.1,.4,5.1,.1,c,{snow:1});for(let u of[-1,1])for(let d of[-1,1])n.box(u*2.5,3.5,d*2.5,.5,7,.5,c),n.box(u*1.75,14,d*1.75,.55,2.8,.55,c);n.rbox(0,15.5,0,4.7,.4,4.7,.1,c,{snow:1}),n.at(0,18.6,0,new Dn(3.15,6,4,6),h,{ry:Math.PI/4,snow:0}),n.at(0,18.95,0,new Dn(2.8,5.6,4,6),Ve,{ry:Math.PI/4}),n.cyl(0,22.2,0,.06,.1,1.6,fi,{seg:6}),n.ball(0,23,0,.28,fi,{e:1.2,on:r}),n.at(0,13.9,0,new qs([[0,.8],[.35,.78],[.5,.4],[.6,0],[.85,-.35],[.8,-.42]].map(u=>new yt(...u)),16),fi,{e:.35,on:r,g:1});for(let u=0;u<4;u++){n.push(0,0,0,u*Math.PI/2),n.at(0,9.9,2.2,new bn(1.55,1.55,.16,32),c,{rx:Math.PI/2}),n.at(0,9.9,2.3,new Ln(1.32,32),q("#ffd58a"),{e:1.55,on:r});for(let d=0;d<12;d++){let x=d/12*6.2832;n.box(Math.sin(x)*1.12,9.9+Math.cos(x)*1.12,2.33,.09,d%3?.18:.3,.04,rs,{rz:-x})}n.box(-.02,10.32,2.36,.1,.86,.04,rs,{rz:.06}),n.box(.13,10.2,2.36,.13,.62,.04,rs,{rz:-.42}),pr(n,0,4.7,2.54,1.1,2,r+.2),u==0?(n.box(0,1.5,2.55,1.9,2.9,.14,c),n.box(0,1.4,2.62,1.5,2.6,.1,q("#5d2a22")),Ah(n,0,1.9,2.75,.42,r)):pr(n,0,1.8,2.54,1.1,1.6,r+.3),zr(n,[-2.5,6.8,2.95],[2.5,6.8,2.95],12,.45,a,a+.5),zr(n,[-2.2,12.2,2.65],[2.2,12.2,2.65],10,.4,a+.2,a+.7),n.pop()}n.pop(),t.lamps.push([e+Math.sin(s)*4,i+Math.cos(s)*4,5,1,.62,.25,r]),t.boxes.push([e,i,s,5,5,l+14,l])}function Rf(n,t,e,i,s,r){let a=Fi(e,i),l=q("#1c2733");n.push(e,a,i,r),n.cyl(0,.25,0,.2,.3,.5,l),n.cyl(0,2.8,0,.075,.12,5.4,l,{seg:8}),n.ball(0,.62,0,.2,l,{seg:8}),n.tube([[0,5.3,0],[0,6,0],[0,6.5,.35],[0,6.45,.85],[0,5.95,1]],.07,l),n.push(0,5.3,1),n.cyl(0,.5,0,.08,.42,.24,l,{seg:6}),n.at(0,.66,0,new qe(.36,10,6,0,6.3,0,1.6),Ve,{s:[1,.5,1]}),n.cyl(0,.05,0,.32,.24,.66,q("#ffb95c"),{seg:6,e:3.4,on:s});for(let h=0;h<6;h++){let f=(h+.5)/6*6.283+.52;n.cyl(Math.sin(f)*.29,.05,Math.cos(f)*.29,.025,.025,.7,l,{seg:4})}n.cyl(0,-.34,0,.27,.2,.1,l,{seg:6}),n.pop(),Ah(n,0,4.3,.16,.34,s),n.ball(0,6.62,.5,.17,Ve,{seg:8,s:[.8,.6,2.2]}),n.pop();let o=e+Math.sin(r),c=i+Math.cos(r);t.lamps.push([o,c,8.5,1.5,.84,.32,s]),t.halos.push([o,a+5.35,c,2.4,.55,.32,.12,s])}function Wm(){let n=Rs(77),t=ss,e=o=>7.7*Math.pow(is(1-(o-1.6)/(t-1.2)),.86)+.12,i=[],s=[];for(let o=0;o<330;o++){let c=o/330,h=wt(2.3,t-.5,c),f=Math.atan2(-3.4,11.6)+c*3.6*6.28318,u=e(h)*1.04+.1;i.push({p:[Math.sin(f)*u,h-.25*Math.abs(Math.sin(o*.5)),Math.cos(f)*u],c:[1,.62,.22],k:"gold",u:c,s:.13})}for(let o=0;o<640;o++){let c=1-Math.sqrt(1-n()*.985),h=wt(2,t-.6,c),f=n()*6.283,u=e(h)*wt(.93,1.06,n()),d=n()<.42?[1,.72,.34]:km[n()*5|0];i.push({p:[Math.sin(f)*u,h,Math.cos(f)*u],c:d,k:"col",u:c,s:wt(.085,.13,n())})}let r=["#c01f2e","#d8a03a","#c9d2de","#a3182b","#e0b252","#2f6fb0"].map(q);for(let o=0;o<210;o++){let c=1-Math.sqrt(1-n()*.95),h=wt(1.9,t-2,c),f=n()*6.283,u=e(h)*1.03;s.push({p:[Math.sin(f)*u,h-.2,Math.cos(f)*u],c:r[n()*6|0],s:wt(.2,.36,n())*wt(1.1,.7,c)})}let a=[],l=11500;for(let o=0;o<l;o++){let c=1-Math.sqrt(1-(o+n())/l*.996),h=wt(1.5,t+.1,c),f=o*2.399963+n()*.5,u=n()<.28?wt(.6,.85,n()):wt(.86,1.02,n()),d=Math.sin(h*3.1+Math.sin(f*3)*.5)*.5+.5,x=e(h)*u*wt(.9,1.04,d),y=wt(1.5,.7,c)*wt(.75,1.2,n()),g=[Math.sin(f)*x,h-d*.3,Math.cos(f)*x],m=[0,0,0],_=1e9,A=[0,0,0];for(let M of i){let I=(M.p[0]-g[0])**2+(M.p[1]-g[1])**2+(M.p[2]-g[2])**2;if(I>5)continue;let b=.11/(.09+I),p=M.k=="gold"?A:m;for(let v=0;v<3;v++)p[v]+=M.c[v]*b}a.push({p:g,a:f,tilt:wt(-.3,.42,n())+(c>.93?1.1*(c-.93)/.07:0),len:y,u:c,gg:A,gl:m,tint:wt(.7,1.25,n())*(u<.85?.55:1),rad:x})}return{bulbs:i,balls:s,sprigs:a}}function Xm(){let n=[],t=[],e=[],i=(o,c,h,f)=>{n.push(-c,h-.1*c,o,0,h+.1,o,c,h-.1*c,o);for(let u=0;u<3;u++)t.push(f)};i(-.35,.15,.1,.4),i(.1,.37,.07,.65),i(.45,.32,0,1),i(.8,.17,-.09,1.4),n.push(0,-.17,1.12),t.push(1.7);for(let o=0;o<3;o++)for(let c=0;c<2;c++){let h=o*3+c;e.push(h,h+3,h+1,h+1,h+3,h+4)}e.push(9,12,10,10,12,11);let s=new Mn;s.setAttribute("position",new de(n,3)),s.setIndex(e),s.computeVertexNormals();let r=n.length/3,a=[],l=[];for(let o=0;o<r;o++)a.push(as[0]*t[o]*1.1,as[1]*t[o]*1.15,as[2]*t[o]),l.push(0,0,.15,0);return s.setAttribute("color",new de(a,3)),s.setAttribute("mat",new de(l,4)),s}function If(){let n=new gn,t=[],e=[],i=[];for(let r=0;r<10;r++){let a=r/10*6.28318,l=r%2?.62:1.45;i.push([Math.sin(a)*l,Math.cos(a)*l,0])}for(let r of[1,-1])for(let a=0;a<10;a++){let l=i[a],o=i[(a+1)%10],c=t.length/3;t.push(0,0,r*.42,...r>0?[...o,...l]:[...l,...o]),e.push(c,c+1,c+2)}let s=new Mn;return s.setAttribute("position",new de(t,3)),s.setIndex(e),s.computeVertexNormals(),n.add(s,q("#ffc964"),{e:3.2,on:32*1.125}),n.geo()}function qm(n,t){let e=Rs(5),i=[["#b3202a","#f1d58a"],["#1f5d45","#e33a3f"],["#e8e2d4","#b3202a"],["#28497f","#e9c364"],["#d9a13b","#8d1f2b"],["#6b2a52","#f0d9a0"]];for(let s=0;s<26;s++){let r=s/26*6.283+e()*.2,a=wt(6.4,9,e()),l=Math.sin(r)*a,o=Math.cos(r)*a,c=wt(.7,1.35,e()),h=c*wt(.6,1.1,e()),[f,u]=i[e()*6|0].map(q),d=Fi(l,o)+h/2-.04;n.push(l,d,o,e()*3),n.rbox(0,0,0,c,h,c,.05,f,{snow:.25}),n.box(0,0,0,c*.18,h+.04,c+.04,u),n.box(0,0,0,c+.04,h+.04,c*.18,u);for(let x of[-1,1])n.at(x*c*.16,h/2+c*.12,0,new Nn(c*.14,c*.045,6,12),u,{rz:x*.5,s:[1.2,.8,1]});n.ball(0,h/2+c*.06,0,c*.08,u,{seg:6}),n.pop(),t.blobs.push([l,o,c*1,.5])}}function Pf(){let n=new gn,t=q("#8a5a38"),e=q("#d9b48c"),i=q("#4a2f22");n.taper([[0,1.72,-1.02],[0,1.68,-.6],[0,1.6,0],[0,1.66,.5],[0,1.84,.86]],[.04,.36,.45,.43,.41,.44,.42,.3,.06],t,{sq:.84,ts:36,seg:22,snow:.2,colFn:(s,r)=>s.y<1.36?e:r}),n.ball(0,1.84,-1,.13,e,{s:[.8,1.3,.9]});for(let[s,r,a]of[[.22,.55,.06],[-.22,.55,-.05],[.24,-.6,-.1],[-.24,-.6,.1]])n.taper([[s*.8,1.58,r],[s,1.1,r+a*.4],[s,.72,r+a+(r<0?-.13:.02)],[s,.38,r+a*.7+(r<0?-.02:0)],[s,.06,r+a]],[.2,.19,.1,.07,.075,.055,.06],t,{seg:12,ts:20}),n.cyl(s,.06,r+a,.075,.1,.14,i,{seg:8});return n.geo()}function Lf(){let n=new gn,t=q("#8a5a38"),e=q("#e2c29c"),i=q("#1c1412"),s=q("#c9a77c");n.taper([[0,-.42,-.22],[0,-.05,-.02],[0,.4,.14],[0,.82,.27],[0,1.1,.4]],[.3,.36,.29,.21,.18,.17,.12],t,{sq:.82,seg:18,ts:26,colFn:(r,a)=>r.z>wt(.22,.4,is(r.y))&&r.y<.8?e:a}),n.at(0,1.1,.46,new qe(.23,16,12),t,{s:[.92,.95,1.15]}),n.at(0,1,.72,new qe(.15,14,10),q("#b98a62"),{s:[.86,.84,1.5]}),n.ball(0,1.04,.94,.062,i,{seg:10,s:[1.2,.9,.8]});for(let r of[-1,1])n.ball(r*.175,1.16,.6,.046,i,{seg:10}),n.ball(r*.2,1.18,.63,.014,[1,1,1],{seg:6,e:1.6,on:9}),n.at(r*.32,1.24,.32,new qe(.15,10,8),t,{s:[1.5,.62,.4],rz:r*.5,ry:r*.3}),n.tube([[r*.09,1.26,.38],[r*.24,1.6,.24],[r*.46,1.86,.2],[r*.46,2.2,.34]],.034,s,{seg:6}),n.tube([[r*.25,1.6,.24],[r*.2,1.84,.4],[r*.22,2,.5]],.026,s,{seg:6}),n.tube([[r*.45,1.86,.2],[r*.66,2.02,.24],[r*.7,2.24,.36]],.024,s,{seg:6});return n.geo()}function Ym(n,t,e,i){let s=new gn,r=q(n),a=q(t),l=q(e),o=q(i);s.at(0,0,0,new qs([[0,0],[.44,.02],[.46,.12],[.36,.7],[.24,1.12],[.12,1.2],[0,1.2]].map(c=>new yt(...c)),16),r),s.at(0,.1,0,new Nn(.44,.07,7,18),Ve,{rx:Math.PI/2}),s.ball(0,1.42,0,.3,o,{seg:16}),s.ball(0,1.43,-.07,.285,q("#3a2418"),{seg:14}),s.at(0,1.16,0,new Nn(.21,.09,8,16),a,{rx:Math.PI/2}),s.box(.14,.92,.3,.15,.5,.07,a,{rx:-.24}),s.at(0,1.52,-.02,new qe(.325,16,8,0,6.3,0,1.5),l),s.at(0,1.53,-.02,new Nn(.31,.06,7,18),Ve,{rx:Math.PI/2}),s.ball(0,1.92,-.02,.11,Ve,{seg:8});for(let c of[-1,1])s.ball(c*.1,1.45,.275,.032,rs,{seg:6}),s.ball(c*.17,1.37,.25,.045,q("#e88a78"),{seg:6}),s.at(c*.4,.86,.08,new Xs(.085,.42,3,8),r,{rz:c*1.9}),s.ball(c*.64,.97,.08,.1,a,{seg:8});return s.geo()}function Zm(){let n=new gn;n.ball(0,.85,0,1,Ve,{seg:24}),n.ball(0,2.15,0,.74,Ve,{seg:22});for(let t=0;t<3;t++)n.ball(0,1.8+t*.32,.69-Math.abs(t-1)*.03,.075,rs,{seg:8});return n.at(0,2.78,0,new Nn(.46,.15,8,20),Br,{rx:Math.PI/2}),n.box(.3,2.35,.62,.3,.85,.12,Br,{rx:-.12,rz:.12}),n.box(.31,2,.665,.3,.12,.13,q("#f0e2c4"),{rx:-.12,rz:.12}),n.geo()}function Km(){let n=new gn;n.ball(0,.42,0,.54,Ve,{seg:20}),n.at(0,.42,.74,new Dn(.095,.56,10),q("#ef7a25"),{rx:Math.PI/2});for(let t of[-1,1])n.ball(t*.19,.58,.47,.07,rs,{seg:8});for(let t=-2;t<=2;t++)n.ball(t*.1,.24+Math.abs(t)*.035,.495-Math.abs(t)*.02,.036,rs,{seg:6});return n.cyl(0,.86,-.03,.62,.62,.07,rs,{seg:22,rx:-.12}),n.cyl(0,1.22,-.07,.42,.4,.7,rs,{seg:22,rx:-.12}),n.cyl(0,.98,-.045,.415,.415,.14,Br,{seg:22,rx:-.12}),n.at(0,1.58,-.12,new qe(.42,14,7,0,6.3,0,1.5),Ve,{s:[1,.3,1],rx:-.12}),n.geo()}function Df(){let n=new gn;return n.tube([[0,0,0],[.5,.25,.05],[1,.62,.05]],.05,Cf,{seg:6}),n.tube([[.8,.46,.05],[.86,.74,.1]],.035,Cf,{seg:5}),n.tube([[.9,.54,.05],[1.16,.6,.1]],.035,Cf,{seg:5}),n.geo()}function Jm(n,t){let e=new gn,i=q("#23272f"),s=q("#b3222c"),r=q("#1f5a46"),a=(l,o,c)=>{e.at(l,c,o,new bn(c,c,.16,18),i,{rz:Math.PI/2}),e.at(l+Math.sign(l)*.09,c,o,new bn(c*.62,c*.62,.05,14),s,{rz:Math.PI/2})};if(n==0){e.rbox(0,.78,0,1.5,.34,4.1,.08,s,{}),e.at(0,1.55,.7,new bn(.66,.66,2.5,22),r,{rx:Math.PI/2});for(let l of[-.3,.6,1.5])e.at(0,1.55,l,new bn(.69,.69,.1,22),fi,{rx:Math.PI/2});e.at(0,1.55,1.98,new bn(.6,.66,.14,22),i,{rx:Math.PI/2}),e.at(0,1.62,2.12,new qe(.24,14,10),q("#fff0c4"),{e:7,on:t}),e.cyl(0,2.5,1.35,.3,.2,.9,i),e.cyl(0,2.98,1.35,.38,.32,.16,fi),e.ball(0,2.25,.5,.26,fi,{}),e.box(0,1.85,-1.2,1.6,1.85,1.5,r),e.rbox(0,2.92,-1.2,1.95,.2,1.9,.08,s),e.rbox(0,3.1,-1.2,1.85,.26,1.8,.12,Ve);for(let l of[-1,1])e.at(l*.81,2.15,-1.2,new ci(.9,.8),ka,{ry:l*Math.PI/2,e:2.4,on:t});e.at(0,.5,2.3,new Dn(.85,.7,4,1),s,{ry:Math.PI/4,s:[1,1,.7]});for(let l of[-1,1])a(l*.72,1.3,.42),a(l*.72,.35,.5),a(l*.72,-1.1,.5),e.box(l*.84,.52,-.35,.06,.1,1.7,fi);Ah(e,0,1.5,2.2,.46,t)}else{let l=[0,q("#a8222c"),q("#1d5a78"),q("#c78a2c")][n];e.rbox(0,.72,0,1.45,.26,3.7,.08,i),e.rbox(0,1.72,0,1.6,1.8,3.5,.12,l),e.box(0,1.25,0,1.64,.1,3.52,fi),e.rbox(0,2.72,0,1.9,.24,3.85,.1,i),e.rbox(0,2.92,0,1.82,.3,3.8,.14,Ve);for(let o of[-1,1]){for(let c of[-1.1,0,1.1])e.box(o*.79,1.92,c,.06,.88,.84,q("#f0e2c4")),e.at(o*.83,1.92,c,new ci(.66,.7),ka,{ry:o*Math.PI/2,e:2.6,on:t});for(let c of[-1.2,1.2])a(o*.7,c,.36)}}return e.geo()}function $m(){let n=new gn,t=q("#141320"),e=q("#a01c26");return n.tube([[-2.2,.1,.5],[0,0,.5],[2,.05,.5],[2.8,.7,.5],[2.5,1.2,.5]],.07,fi),n.tube([[-2.2,.1,-.5],[0,0,-.5],[2,.05,-.5],[2.8,.7,-.5],[2.5,1.2,-.5]],.07,fi),n.rbox(0,.85,0,3.4,.8,1.3,.3,e),n.rbox(-1.5,1.6,0,.4,1.6,1.3,.18,e),n.rbox(1.5,1.25,0,.35,.8,1.2,.15,e),n.ball(-.95,2.1,0,.85,q("#6b3b28")),n.ball(.35,1.75,0,.62,e),n.ball(.42,2.5,0,.36,q("#e8b79a")),n.ball(.55,2.3,0,.34,Ve),n.at(.3,2.95,0,new Dn(.34,.8,10),e,{rz:.5}),n.ball(-.05,3.25,0,.13,Ve),n.tube([[.5,1.9,.3],[1,1.9,.3],[1.4,1.8,.2]],.13,e),n.geo()}function Qm(n){let t=new gn,e=q("#3a241a");t.at(0,1.2,0,new qe(.5,12,9),e,{s:[1.6,.8,.75]}),t.tube([[.6,1.3,0],[1,1.85,0],[1.15,2.1,0]],.19,e),t.at(1.35,2.2,0,new qe(.24,10,8),e,{s:[1.5,.9,.8],rz:-.2});for(let i of[-1,1])t.tube([[1.15,2.35,i*.08],[1,2.8,i*.3],[1.2,3.15,i*.34]],.045,e,{seg:5}),t.tube([[1.02,2.75,i*.28],[.7,3,i*.4]],.04,e,{seg:5});return t.ball(1.72,2.18,0,n?.13:.07,q(n?"#ff2a1a":"#1a1010"),{e:n?12:0,on:0,seg:8}),t.ball(-.85,1.4,0,.14,Ve,{seg:6}),t.geo()}function jm(){let n=new gn;return n.tube([[0,0,0],[.1,-.45,0],[-.05,-.95,0]],.075,q("#3a241a"),{seg:6}),n.geo()}function t0(){let n=new gn,t=q("#4a2517"),e=[[0,-12.6],[53.2,-12.6],[55.6,-13.2],[56.6,-14.6],[56.2,-16.2],[57.6,-17.2],[58.6,-19.5],[59.4,-25],[61.4,-29],[64.5,-31.4],[65.6,-33.4],[65.2,-35.6],[64,-36],[0,-36]];n.add(new qs(e.map(i=>new yt(...i)),128),t,{g:.8}),n.at(0,-14.6,0,new Nn(56.4,.85,10,128),fi,{rx:Math.PI/2,g:2}),n.at(0,-30.6,0,new Nn(63.3,.6,10,128),fi,{rx:Math.PI/2,g:2});for(let i=0;i<28;i++){let s=i/28*6.28318;n.push(Math.sin(s)*58.95,-23,Math.cos(s)*58.95,s,-.12);let r=new wa;for(let a=0;a<10;a++){let l=a/10*6.28318,o=a%2?1.05:2.4;r[a?"lineTo":"moveTo"](Math.sin(l)*o,Math.cos(l)*o)}n.add(new Lo(r,{depth:.5,bevelSize:.25,bevelThickness:.25,bevelSegments:2}),fi,{g:2}),n.pop()}return n.geo()}function e0(){let n=new gn,t=q("#cdbfae"),e=q("#8a5a3a"),i=-135,s=q("#5e3230");n.rbox(0,-41,20,1400,10,330,3,e,{g:.35}),n.rbox(0,-47,-160,1500,14,60,4,Ve);let r=(l,o,c,h,f=9)=>{n.rbox(l,o,i,c,h,f,1.6,t),n.rbox(l,o,i,c*.55,h*(c>h?.55:1),f+5,1.2,t)};r(-112,110,7,300),r(150,110,7,300),r(0,122,700,7),r(-330,110,22,320,16),r(360,110,22,320,16),r(0,-31,720,9,14);let a=Rs(9);for(let[l,o]of[[-319,-115.5],[-108.5,146.5],[153.5,349]])for(let c=0;c<26;c++){let h=c/25,f=Math.pow(Math.abs(h*2-1),2.4),u=wt(l,o,h);n.at(u,-27,i-5,new qe(8,10,7),Ve,{s:[1.1,.28+f*1.35+a()*.1,.5]})}for(let l of[-1,1]){let o=l>0?330:-300,c=new ci(120,330,90,8),h=c.attributes.position;for(let f=0;f<h.count;f++){let u=h.getX(f),d=h.getY(f);h.setZ(f,Math.sin(u*.33+Math.sin(d*.01))*6+Math.sin(u*.77)*2.4),h.setX(f,u*(1-.16*Math.exp(-(((d+40)/50)**2))))}c.computeVertexNormals(),n.at(o,118,-112,c,q("#7c1a26"))}return n.geo()}function Nf(n,t,e,i,s){let r=new gn;r.push(n,t,e),r.add(new qs([[0,0],[s*2.1,0],[s*2.3,1.6],[s*2.15,2],[s*1.5,1.6],[0,1.6]].map(l=>new yt(...l)),40),fi,{g:2}),r.add(new qs([[s,1.6],[s*1.02,i*.5],[s,i-1.2],[s*.9,i],[s*.6,i-1.4],[0,i-1.8]].map(l=>new yt(...l)),40),q("#f3e3c6"),{e:.5,on:0,g:3,colFn:(l,o)=>{let c=wt(.12,1.5,Math.pow(is(l.y/i),2.2));return[o[0]*c,o[1]*c*wt(.72,.86,l.y/i),o[2]*c*wt(.45,.6,l.y/i)]}}),r.cyl(0,i-.2,0,.32,.4,4,rs,{seg:6});let a=Rs(3);for(let l=0;l<26;l++){let o=l/26*6.283;r.push(Math.sin(o)*s*2.5,2.4,Math.cos(o)*s*2.5,o+a(),-.2+a()*.5),r.at(0,0,2,new Dn(2.2,9,5),as,{rx:Math.PI/2,s:[1,.5,1]}),l%4==0&&r.ball(0,2,0,1.4,Br,{g:1.5}),r.pop()}return r.pop(),r.geo()}function Ff(n,t,e){let i=new gn,s=Rs(t),r=new or(n.map(a=>Qs(...a)));for(let a=0;a<e;a++){let l=s(),o=r.getPoint(l);i.push(o.x+(s()-.5)*9,o.y+s()*5,o.z+(s()-.5)*9,s()*6.28,-.75*s());let c=wt(.55,1.35,s());i.at(0,0,5,new Dn(1.5,13,4),[as[0]*c,as[1]*c,as[2]*c],{rx:Math.PI/2,s:[1,.45,1]}),i.pop()}for(let a=0;a<e/11;a++){let l=r.getPoint(s());i.ball(l.x+(s()-.5)*14,l.y+4+s()*4,l.z+(s()-.5)*10,1.5+s()*.6,q("#c4202b"),{g:1.5,seg:10})}for(let a=0;a<e/60;a++){let l=r.getPoint((a+.5)/(e/60));i.ball(l.x,l.y+6,l.z+5,6.2,q(a%2?"#d9a13b":"#b81f2c"),{g:2,seg:26})}return i.geo()}var Cn=q("#d9a13b"),Ce=q("#7a4a30"),On=q("#a9744a"),di=q("#4a2c20"),He=q("#efe6d8"),Rn=q("#241a1c"),un=q("#b3202a"),Gr=q("#1f5a46"),js=q("#28497f"),n0=[.045,.17,.1],aw=q("#ff8a2a"),qn=["#b3202a","#1f5a46","#28497f","#c78a2c","#6b2a52","#3f7a78","#e8e2d4","#8f4a5c"].map(q),Eh=["#ff4a3d","#ffc14a","#46d37c","#4aa8ff","#ff7ad0"].map(q),Fn=(n,t)=>n.map(e=>e*t),vM=(n,t)=>{let e={leg4(i,s,r,a,l=.09){for(let o of[-1,1])for(let c of[-1,1])n.box(o*(i/2-l),r/2,c*(s/2-l),l,r,l,a)},table(i,s,r,a,l=.82,o=On,c=0){n.push(i,0,s,c),e.leg4(r,a,l,Ce),n.rbox(0,l,0,r,.09,a,.035,o),n.pop()},round(i,s,r,a=.8,l){n.push(i,0,s),n.cyl(0,a/2,0,.07,.12,a,Ce),n.cyl(0,.04,0,r*.5,r*.55,.08,Ce),n.cyl(0,a,0,r,r,.07,l||On,{seg:28}),l&&n.cyl(0,a-.16,0,r*1.01,r*1.1,.3,l,{seg:28}),n.pop()},chair(i,s,r,a=Ce,l){n.push(i,0,s,r),e.leg4(.5,.48,.46,a,.06),n.rbox(0,.48,0,.52,.07,.5,.03,a),l&&n.rbox(0,.55,0,.46,.1,.44,.05,l);for(let o of[-1,1])n.box(o*.22,.85,-.22,.06,.8,.06,a);for(let o of[.78,.98,1.18])n.rbox(0,o,-.22,.46,.1,.05,.02,a);n.pop()},armchair(i,s,r,a){n.push(i,0,s,r),n.rbox(0,.32,0,1,.42,.9,.12,a),n.rbox(0,.56,.06,.72,.2,.74,.09,Fn(a,1.25)),n.rbox(0,.9,-.38,1,1.1,.26,.12,a);for(let l of[-1,1])n.rbox(l*.47,.56,.02,.22,.5,.86,.1,a);for(let l of[-1,1])n.cyl(l*.4,.06,.36,.05,.04,.12,di,{seg:8});n.pop()},candle(i,s,r,a=.2){n.cyl(i,s+a/2,r,.035,.04,a,He,{seg:8}),n.cyl(i,s+.012,r,.1,.11,.024,Cn,{seg:14,g:1.2}),n.at(i,s+a+.065,r,new qe(.028,8,8),q("#ffd27a"),{s:[1,2.1,1],e:7,g:i*9+2})},lantern(i,s,r){n.cyl(i,s+.03,r,.12,.14,.06,Rn,{seg:10}),n.cyl(i,s+.2,r,.09,.09,.26,q("#ffb95c"),{seg:10,e:3});for(let a=0;a<4;a++)n.cyl(i+Math.sin(a*1.571)*.11,s+.2,r+Math.cos(a*1.571)*.11,.012,.012,.3,Rn,{seg:5});n.at(i,s+.42,r,new Dn(.15,.14,10),Rn)},books(i,s,r,a,l=0,o=.34){n.push(i,s,r,l);let c=-a/2;for(;c<a/2-.06;){let h=wt(.045,.1,t()),f=wt(o*.68,o,t()),u=Fn(qn[t()*qn.length|0],wt(.6,1.05,t()));if(t()<.07){c+=h*1.4;continue}n.box(c+h/2,f/2,0,h*.92,f,.22,u,{rz:t()<.06?-.18:0}),t()<.5&&n.box(c+h/2,f*.72,.112,h*.7,.025,.004,Cn),c+=h}n.pop()},shelf(i,s,r,a,l=0,o=.3,c=Ce){n.push(i,s,r,l),n.rbox(0,0,0,a,.06,o,.02,c);for(let h of[-1,1])n.box(h*a*.4,-.11,-.05,.05,.2,o*.6,Fn(c,.8));n.pop()},bookcase(i,s,r,a,l=0,o=5){n.push(i,0,s,l),n.box(0,a/2,-.17,r,a,.04,di);for(let c of[-1,1])n.box(c*r/2,a/2,0,.08,a,.38,Ce);for(let c=0;c<=o;c++){let h=.1+(a-.16)*c/o;n.box(0,h,0,r,.05,.36,Ce),c<o&&e.books(0,h+.03,.02,r-.12,0,(a-.16)/o-.1)}n.rbox(0,a+.03,0,r+.2,.1,.46,.03,Ce),n.pop()},parcel(i,s,r,a,l,o,c=0,h=a*.8){n.push(i,s+h/2,r,c),n.rbox(0,0,0,a,h,a,.03,l),n.box(0,0,0,a*.17,h+.015,a+.015,o),n.box(0,0,0,a+.015,h+.015,a*.17,o);for(let f of[-1,1])n.at(f*a*.16,h/2+a*.1,0,new Nn(a*.13,a*.04,6,12),o,{rz:f*.5,s:[1.2,.8,1]});n.pop()},jar(i,s,r,a,l=.24){n.cyl(i,s+l/2,r,.085,.085,l,a,{seg:12,g:.8}),n.cyl(i,s+l+.015,r,.07,.07,.05,On,{seg:12})},picture(i,s,r,a,l,o,c){n.push(i,s,r,o),n.rbox(0,0,0,a+.12,l+.12,.06,.02,Cn,{}),n.box(0,0,.03,a,l,.012,q("#1a2648")),c?.(a,l),n.pop()},village(i,s){n.box(0,-s*.3,.038,i,s*.4,.004,Ve),n.at(i*.28,s*.24,.04,new Ln(s*.1,16),q("#fff0c4"));for(let[r,a,l]of[[-.3,1,"#a63a32"],[-.08,.8,"#3f7a78"],[.33,.9,"#c98a3e"]])n.box(r*i,-s*.08,.042,i*.15*a,s*.16*a,.004,q(l)),n.at(r*i,s*.03*a,.044,new Ln(i*.11*a,3,Math.PI/2),Ve,{s:[1,.7,1]}),n.box(r*i,-s*.08,.046,i*.04,s*.06,.004,q("#ffb352"),{e:1.4});n.at(i*.12,s*.04,.046,new Ln(s*.2,3,Math.PI/2),Gr,{s:[.6,1.2,1]})},rug(i,s,r,a,l,o=0){n.push(i,.004,s,o),l.forEach((c,h)=>{let f=1-h/(l.length+.35);n.cyl(0,.012+h*.006,0,r/2*f,r/2*f,.012,q(c),{seg:40,s:[1,1,a/r]})}),n.pop()},runner(i,s,r,a,l,o){n.box(i,.012,s,r,.016,a,q(l)),n.box(i,.02,s,r*.86,.012,a*.9,q(o));for(let c=0;c<5;c++)n.box(i,.026,s+(c-2)*a*.17,r*.7,.008,a*.045,q(l))},fireplace(i,s,r,a="#8a4a3c"){let l=q(a);n.push(i,0,s,r);for(let o of[-1,1])n.box(o*.72,.72,0,.36,1.44,.5,l);n.box(0,1.28,0,1.2,.34,.5,l),n.box(0,.7,-.2,1.1,1.3,.06,[.02,.014,.012]),n.box(0,.05,.16,1.9,.1,.86,q("#6f7488")),n.rbox(0,1.52,.06,2.05,.13,.7,.04,Ce),n.box(0,2.3,-.08,1.3,1.5,.3,Fn(l,.9));for(let o=0;o<30;o++){let c=o%2?1:-1;n.box(c*(.62+.1*((o>>1)%2)),.16+(o>>1)*.085,.253,.2,.012,.004,Fn(l,.55))}for(let[o,c,h,f]of[[-.2,.17,.05,.25],[.2,.17,.05,-.25],[0,.28,.04,.05]])n.cyl(o,c,h,.075,.08,.62,di,{rz:Math.PI/2+f,seg:8});for(let[o,c,h,f,u]of[[-.2,.42,.15,2.4,"#ff7a1e"],[.18,.5,.16,2.4,"#ff7a1e"],[0,.66,.19,2.8,"#ff9a34"],[-.05,.4,.11,4.6,"#ffd27a"],[.1,.3,.08,4.6,"#ffd27a"]])n.at(o,.26+c/2,.06+(f>4?.08:0),new Dn(h,c,9),q(u),{e:f,g:5+o*7});n.box(0,.18,.06,.8,.05,.24,q("#ff5a1a"),{e:1.8,g:3}),n.pop()},garland(i,s,r,a,l,o,c=.16,h=26){for(let f=0;f<=h;f++){let u=f/h,d=wt(i,a,u),x=wt(s,l,u)-c*4*u*(1-u),y=wt(r,o,u);for(let g=0;g<2;g++)n.at(d+(t()-.5)*.08,x+(t()-.5)*.08,y+(t()-.5)*.06,new Dn(.055,.2,5),Fn(n0,wt(.7,1.6,t())),{rx:t()*6,rz:t()*6});f%3==1&&n.ball(d,x-.02,y+.07,.032,Eh[(f/3|0)%5],{seg:7,e:3.2,g:f*1.7+1})}},stocking(i,s,r,a,l=0){n.push(i,s,r,l),n.rbox(0,-.2,0,.17,.36,.09,.04,a),n.rbox(.07,-.38,0,.3,.15,.09,.04,a),n.rbox(0,-.02,0,.21,.1,.12,.04,Ve),n.pop()},minitree(i,s,r,a=1.5,l=un){n.push(i,s,r),n.cyl(0,.11,0,.17,.13,.22,l,{seg:12}),n.cyl(0,.28,0,.04,.05,.2,di,{seg:6});for(let o=0;o<5;o++){let c=o/5;n.at(0,.3+a*(.17+c*.74),0,new Dn(a*.3*(1-c*.78),a*.34,14),Fn(n0,.9+c*.5))}for(let o=0;o<24;o++){let c=o/24,h=o*2.4,f=a*.27*(1-c*.86);n.ball(Math.sin(h)*f,.3+a*(.06+c*.86),Math.cos(h)*f,.03,Eh[o%5],{seg:6,e:3.2,g:o*1.3+1})}n.ball(0,.34+a*1.09,0,.07,q("#ffc964"),{seg:8,e:3.5,s:[1,1.3,1]}),n.pop()},cat(i,s,r,a,l,o=1){n.push(i,s,r,a,0,0,o);let c=Fn(l,1.5);n.at(0,.12,0,new qe(.24,18,12),l,{s:[1.15,.62,.9]}),n.ball(.2,.19,.1,.12,l,{seg:14});for(let h of[-1,1])n.at(.2+h*.06,.305,.09,new Dn(.042,.08,5),l);n.ball(.245,.165,.195,.045,c,{seg:8});for(let h of[-1,1])n.box(.215+h*.042,.2,.212,.035,.008,.006,Rn);n.tube([[-.2,.08,-.1],[-.3,.06,.08],[-.12,.06,.24],[.08,.06,.25]],.045,c,{seg:7}),n.pop()},bed(i,s,r,a,l=1.85,o=.95){n.push(i,0,s,r),n.rbox(0,.3,0,o,.26,l,.05,On),n.rbox(0,.46,0,o*.95,.2,l*.97,.08,He),n.rbox(0,.75,-l/2,o+.08,1,.09,.04,Ce),n.rbox(0,.45,l/2,o+.08,.6,.09,.04,Ce),n.rbox(0,.55,l*.13,o*1.02,.22,l*.7,.1,a);for(let c=0;c<4;c++)n.box(0,.665,l*(-.12+c*.15),o*.98,.012,.05,Fn(a,1.7));n.rbox(0,.6,-l*.36,o*.7,.15,.34,.07,Ve),n.pop()},sleeper(i,s,r,a,l){n.push(i,0,s,r),n.ball(0,.76,-.6,.17,q(l),{seg:14}),n.at(0,.8,-.65,new qe(.18,14,8,0,6.3,0,1.7),q(a),{rx:-.5});for(let o of[-1,1])n.box(o*.06,.8,-.452,.05,.01,.01,Rn);n.pop()},teddy(i,s,r,a,l,o=1){n.push(i,s,r,a,0,0,o);let c=Fn(l,1.5);n.ball(0,.17,0,.16,l),n.ball(0,.42,.01,.13,l),n.ball(0,.39,.115,.055,c,{seg:8}),n.ball(0,.405,.165,.02,Rn,{seg:6});for(let h of[-1,1])n.ball(h*.1,.525,0,.05,l,{seg:8}),n.ball(h*.05,.45,.12,.017,Rn,{seg:6}),n.at(h*.16,.24,.06,new Xs(.045,.12,3,8),l,{rz:h*.9}),n.at(h*.1,.06,.16,new Xs(.055,.1,3,8),l,{rx:1.3});n.rbox(0,.3,.13,.14,.05,.04,.02,un),n.pop()},loaf(i,s,r,a=0,l=1){n.push(i,s,r,a,0,0,l),n.at(0,.07,0,new qe(.15,14,9),q("#b9732f"),{s:[1.35,.6,.85]});for(let o=-1;o<2;o++)n.box(o*.1,.15,0,.025,.012,.13,q("#e6b878"),{ry:.5});n.pop()},mug(i,s,r,a){n.cyl(i,s+.06,r,.05,.045,.12,a,{seg:12}),n.at(i+.065,s+.06,r,new Nn(.03,.01,6,10),a),n.cyl(i,s+.115,r,.042,.042,.01,di,{seg:10})},letter(i,s,r,a,l=He){n.push(i,s,r,a),n.box(0,0,0,.24,.012,.16,l),n.ball(0,.01,0,.018,un,{seg:6}),n.pop()},lamp(i,s,r){n.cyl(i,(s+3.2)/2+.2,r,.012,.012,3-s,Rn,{seg:5}),n.at(i,s,r,new Dn(.3,.24,18,1,!0),un),n.ball(i,s-.08,r,.08,q("#ffd58a"),{seg:10,e:4})}};return e},yM=[{wall:["#c9824e","#d59460"],floor:"#8a5a3a",fill(n,t,e,i,s){t.fireplace(-e/2+.4,-.5,Math.PI/2,"#9a5a44"),t.table(.75,-.1,2.5,1.05,.86),t.runner(.7,1.45,2.6,.9,"#7c2430","#c9a368"),n.push(.3,.905,-.1),n.box(0,.02,0,.95,.04,.75,He),n.box(0,.24,0,.52,.4,.42,q("#9a5a2a"));for(let r of[-1,1]){n.box(r*.16,.57,0,.46,.045,.54,q("#7a4320"),{rz:-r*.72});for(let a=0;a<5;a++)n.ball(r*.33,.42,-.22+a*.11,.032,Ve,{seg:6});for(let a=0;a<4;a++)n.ball(r*(.08+.07*a),.72-.062*a,.285,.028,Eh[a],{seg:6})}n.box(0,.14,.215,.13,.22,.02,un),n.box(-.17,.27,.215,.1,.1,.02,q("#ffc14a"),{e:2}),n.box(.17,.27,.215,.1,.1,.02,q("#ffc14a"),{e:2}),n.pop(),t.loaf(1.15,.905,.15,.3),t.loaf(1.5,.905,-.2,-.5),t.loaf(1.35,.905,-.35,1.1),t.loaf(1.72,.905,.12,.8,.8);for(let r=0;r<9;r++)n.cyl(-.28+r%3*.15,.92,.08+(r/3|0)*.13-.02,.055,.055,.02,q("#c98a48"),{seg:10});for(let r of[1.55,2.1]){t.shelf(1.35,r,-i/2+.2,2.3);for(let a=0;a<7;a++)s()<.55?t.jar(.42+a*.31,r+.03,-i/2+.2,qn[a%7]):t.loaf(.42+a*.31,r+.03,-i/2+.2,s()*3,.8)}n.box(2,.5,-i/2+.45,.9,1,.7,Ce),n.rbox(2,1.03,-i/2+.45,1,.07,.8,.03,He);for(let r=0;r<3;r++)n.rbox(1.75+r*.24,1.13,-i/2+.5,.17,.16,.28,.06,q("#dcc79a"));return n.at(-1.2,.28,-i/2+.5,new bn(.3,.24,.56,14),On),n.ball(-1.2,.58,-i/2+.5,.27,Ve,{s:[1,.4,1]}),t.lamp(.7,2.25,.1),{star:[2.35,1.2,-i/2+.3],who:[[1.7,-1.05,.1,3,1]]}}},{wall:["#3d5f66","#486d74"],floor:"#6e452e",fill(n,t,e,i,s){t.table(-1.3,-.9,2.4,.95,.9),t.rug(.6,.7,2.9,2,["#7c2430","#d9a13b","#24495c"]),n.push(-1.9,.95,-.95,.4);for(let[r,a]of[[0,un],[-.36,js],[-.7,Cn]]){n.rbox(r,.12,0,.3,.16,.18,.03,a);for(let l of[-1,1])for(let o of[-.09,.09])n.cyl(r+o,.05,l*.1,.05,.05,.03,Rn,{rx:Math.PI/2,seg:10})}n.cyl(.08,.25,0,.035,.03,.12,Rn,{seg:8}),n.pop(),t.teddy(-.75,.945,-.9,.3,q("#a9744a")),t.teddy(1.75,0,-1.2,-.5,q("#8a5a3c"),1.9),n.push(.75,0,.55,-.7);for(let r of[-1,1])n.tube([[-.75,.2,r*.2],[-.35,.06,r*.2],[.35,.06,r*.2],[.8,.22,r*.2]],.035,un);for(let r of[-.3,.3])for(let a of[-1,1])n.cyl(r,.35,a*.17,.045,.04,.55,He,{seg:8});n.at(0,.72,0,new qe(.26,16,12),He,{s:[1.7,.8,.75]}),n.tube([[.32,.8,0],[.5,1.1,0],[.55,1.22,0]],.12,He),n.at(.66,1.25,0,new qe(.13,12,9),He,{s:[1.5,.9,.8],rz:-.35});for(let r=0;r<5;r++)n.ball(.38-r*.02+r*.03,1.3-r*.11,0,.06,un,{seg:8});n.rbox(-.02,.95,0,.34,.07,.36,.03,un),n.ball(.7,1.29,.1,.02,Rn,{seg:6}),n.ball(.7,1.29,-.1,.02,Rn,{seg:6}),n.tube([[-.42,.8,0],[-.6,.7,0],[-.62,.45,0]],.05,un),n.pop();for(let r of[1.45,2.05,2.62]){t.shelf(.6,r,-i/2+.2,3.6);for(let a=0;a<9;a++){let l=-1+a*.4,o=s(),c=qn[s()*8|0];o<.3?n.ball(l,r+.15,-i/2+.22,.12,c,{g:1}):o<.5?t.teddy(l,r+.03,-i/2+.2,0,Fn(On,.7+s()),.55):o<.75?(n.box(l,r+.11,-i/2+.22,.15,.15,.15,c,{ry:s()}),n.box(l,r+.25,-i/2+.22,.12,.12,.12,qn[s()*8|0],{ry:s()*2})):(n.cyl(l,r+.15,-i/2+.22,.09,.09,.2,c,{seg:14}),n.cyl(l,r+.06,-i/2+.22,.1,.1,.03,Cn,{seg:14}),n.cyl(l,r+.25,-i/2+.22,.1,.1,.03,Cn,{seg:14}))}}for(let r=0;r<6;r++)n.box(2.3-s()*.4,.1+(r/3|0)*.2,.9+r%3*.23-.3,.19,.19,.19,qn[r],{ry:s()});return t.lamp(-1.2,2.2,-.7),t.candle(-.4,.945,-1.1),{star:[2.42,.38,.62],who:[[-1.3,-1.75,.1,1,1.05]]}}},{wall:["#5a3346","#673c50"],floor:"#7a4a30",fill(n,t,e,i,s){n.push(-1.35,0,-1.3,.25),n.rbox(0,.95,-.1,1.9,1.3,.55,.05,di,{g:.7}),n.rbox(0,.82,.32,1.86,.09,.46,.03,di,{g:.7}),n.box(0,.875,.36,1.66,.02,.32,He);for(let a=0;a<22;a++)[2,6].includes(a%7)||n.box(-.79+a*.075,.895,.29,.04,.03,.18,Rn);for(let a=0;a<23;a++)n.box(-.83+a*.0755,.887,.36,.004,.004,.32,Rn);n.rbox(0,1.62,-.1,2,.07,.62,.03,di);for(let a of[-1,1])n.box(a*.86,.4,.45,.09,.8,.09,di);n.box(0,1.18,.19,.7,.4,.02,He,{rx:-.12});for(let a=0;a<5;a++)n.box(0,1.05+a*.06,.213-a*.007,.6,.006,.004,Rn);t.candle(-.75,1.655,-.05,.24),t.candle(.75,1.655,-.05,.18),n.pop(),n.push(-1.12,0,-.35,.25),n.cyl(0,.22,0,.05,.09,.42,di),n.cyl(0,.5,0,.24,.24,.1,un,{seg:20}),n.pop(),t.rug(.5,.75,3.1,2.1,["#28497f","#efe6d8","#6b2a52","#d9a13b"]),n.push(1.65,.06,-1.35,-.35,-.16);let r=q("#9a4e22");n.at(0,.5,0,new qe(.34,18,12),r,{s:[1,1,.36],g:.8}),n.at(0,1.02,0,new qe(.26,18,12),r,{s:[1,1,.4],g:.8}),n.rbox(0,.78,0,.3,.5,.2,.06,r,{g:.8}),n.box(0,1.35,.1,.06,1.1,.04,Rn),n.rbox(0,1.95,.06,.1,.24,.1,.04,di);for(let a=-1;a<2;a++)n.box(a*.017,1.2,.15,.005,1.4,.005,He);n.box(0,.58,.13,.16,.1,.02,On),n.pop(),n.push(2.2,0,.1,-.9),t.leg4(.6,.5,.7,Ce,.06),n.rbox(0,.72,0,.66,.06,.56,.02,Ce),n.rbox(0,.85,0,.46,.2,.42,.03,On),n.cyl(0,.965,0,.18,.18,.02,Rn,{seg:26}),n.cyl(0,.98,0,.05,.05,.01,un,{seg:12}),n.tube([[-.18,.95,-.14],[-.2,1.2,-.16],[-.1,1.35,-.08]],.025,Cn),n.at(.02,1.5,.06,new bn(.34,.05,.42,22,1,!0),Cn,{rx:.9,rz:-.4,g:1.4}),n.pop(),t.picture(.35,1.95,-i/2+.04,.5,.62,0,(a,l)=>{n.at(0,.08,.04,new Ln(.13,18),q("#e2ab84")),n.at(0,-.2,.038,new Ln(.22,18),Gr),n.at(0,.16,.042,new Ln(.13,18,0,3.14),He)}),t.minitree(1,0,-i/2+.55,1.5),n.push(-.1,0,.95,-.3),n.at(0,.3,0,new bn(.32,.32,.4,22),un);for(let a of[.12,.48])n.cyl(0,a,0,.335,.335,.05,Cn,{seg:22});return n.cyl(0,.505,0,.31,.31,.012,He,{seg:22}),n.tube([[-.25,.54,.1],[.25,.6,-.12]],.015,On),n.pop(),{star:[2.55,1.05,.2],who:[[-1.02,-.3,3.35,2,.8]]}}},{wall:["#2c4a40","#335548"],floor:"#5b3826",fill(n,t,e,i,s){t.bookcase(-1.95,-i/2+.22,1.7,2.75),t.bookcase(1.95,-i/2+.22,1.7,2.75),t.fireplace(0,-i/2+.3,0,"#6f5a52"),t.rug(0,.7,3.2,2.2,["#6b2a52","#c78a2c","#7c2430"]),t.armchair(-1.35,.35,.7,q("#7a2a30")),t.armchair(1.35,.35,-.7,q("#24495c")),t.round(0,.55,.38,.55),t.mug(.12,.59,.6,un),t.books(-.1,.59,.5,.2,.5,.2),n.push(2.35,0,1.45),n.cyl(0,.35,0,.04,.05,.7,Ce),n.cyl(0,.03,0,.24,.26,.06,Ce),n.ball(0,.95,0,.28,q("#3f7a98"),{seg:22,g:.8});for(let[r,a,l]of[[.5,.3,.15],[1.4,-.2,.12],[-.6,.1,.17],[2.6,.2,.16],[-1.5,-.4,.1]])n.ball(Math.sin(r)*Math.cos(a)*.2,.95+Math.sin(a)*.2,Math.cos(r)*Math.cos(a)*.2,l*.85,q("#5a8a4a"),{seg:10});n.at(0,.95,0,new Nn(.33,.018,6,30),Cn,{rz:.4}),n.pop(),n.push(-2.45,0,1.2,.4);for(let r=0;r<7;r++)n.box((s()-.5)*.06,.04+r*.075,(s()-.5)*.05,.36,.07,.27,qn[r],{ry:(s()-.5)*.5});return n.pop(),t.cat(0,.02,1.25,.5,q("#c98a48"),1.35),t.candle(-.7,1.59,-i/2+.35),t.candle(.75,1.59,-i/2+.35,.28),t.garland(-1,1.6,-i/2+.72,1,1.6,-i/2+.72,.13),{star:[-1.5,2.84,-i/2+.3],who:[[1.28,.42,-.7,5,.78,.18]],fire:[0,.5,-1.9]}}},{wall:["#5b6f9a","#667ba6"],floor:"#8a6242",fill(n,t,e,i,s){t.bed(-1.75,-1.2,0,q("#b3202a")),t.sleeper(-1.75,-1.2,0,"#3a2418","#f0c6a4"),t.bed(.15,-1.2,0,q("#1f5a46")),t.sleeper(.15,-1.2,0,"#c98a3e","#f0c6a4"),t.rug(-.6,.9,2.8,1.9,["#efe6d8","#d9a13b","#efe6d8","#b3202a"]),t.table(-.8,-1.85,.5,.45,.55),t.lantern(-.8,.6,-1.85),t.teddy(.42,.68,-.75,.3,q("#a9744a"),.8),t.minitree(1.75,0,-1.65,1.9,Cn);for(let[r,a,l,o]of[[1.25,-1.2,.4,0],[1.75,-.95,.5,2],[2.3,-1.25,.36,1],[2.15,-.6,.3,4]])t.parcel(r,0,a,l,qn[o],[Cn,He,un][o%3],s());for(let r=0;r<3;r++)t.stocking(-.55-r*.42,2,-i/2+.08,[un,Gr,js][r]);n.box(-.95,2.04,-i/2+.05,1.4,.05,.06,Ce),n.push(1.7,0,.85,-.5),n.rbox(0,.3,0,1,.5,.6,.05,On),n.rbox(0,.62,-.27,1.04,.62,.08,.04,Ce),t.teddy(-.2,.5,.02,.2,q("#8a5a3c"),.8),n.ball(.22,.62,0,.16,js,{g:1}),n.pop();for(let[r,a,l]of[[-.9,1.1,0],[-.55,.85,1],[-.72,1.02,3]])n.box(r,.13,a,.2,.2,.2,qn[l],{ry:r*5});for(let r=0;r<9;r++){let a=-2.3+r*.55;n.cyl(a,2.95-.1*Math.sin(r),-i/2+.3,.006,.006,.3,Rn,{seg:4}),n.at(a,2.75-.1*Math.sin(r),-i/2+.3,new No(.075),q("#ffd58a"),{e:1.6,g:r+1})}return{star:[.62,.78,-1.95],who:[]}}},{wall:["#a3805a","#ad8a63"],floor:"#6b4128",fill(n,t,e,i,s){t.fireplace(-1.2,-i/2+.3,0),t.garland(-2.2,1.62,-i/2+.7,-.2,1.62,-i/2+.7,.1);for(let r=0;r<4;r++)t.stocking(-1.85+r*.43,1.5,-i/2+.72,[un,Gr,He,js][r]);t.candle(-1.9,1.59,-i/2+.36,.26),t.candle(-.5,1.59,-i/2+.36,.18),t.rug(-.6,.55,3,2,["#1f5a46","#efe6d8","#b3202a","#efe6d8","#1f5a46"]),n.push(-.1,0,-.1,.55);for(let r of[-1,1])n.tube([[r*.3,.14,-.6],[r*.3,.03,-.15],[r*.3,.04,.25],[r*.3,.18,.6]],.035,Ce),n.box(r*.3,.28,.22,.05,.5,.05,Ce),n.box(r*.3,.75,-.24,.055,1.5,.055,Ce,{rx:-.12}),n.rbox(r*.32,.78,.02,.08,.06,.56,.02,Ce);n.rbox(0,.5,0,.62,.08,.56,.03,Ce),n.rbox(0,.57,0,.54,.1,.5,.05,un);for(let r=0;r<5;r++)n.box(-.22+r*.11,1.05,-.27,.04,.95,.03,Ce,{rx:-.12});n.rbox(0,1.5,-.34,.66,.14,.06,.03,Ce),n.pop(),n.push(1.15,0,.75),n.at(0,.2,0,new bn(.34,.26,.38,16,1,!0),On),n.cyl(0,.06,0,.26,.26,.04,On);for(let[r,a,l,o]of[[-.12,.33,.06,0],[.13,.36,.05,3],[0,.34,-.14,5],[.02,.5,.03,4]])n.ball(r,a,l,.14,qn[o],{seg:12}),n.at(r,a,l,new Nn(.137,.012,5,18),Fn(qn[o],1.5),{rx:r*9,ry:l*9});n.pop(),n.tube([[1.05,.3,1],[.9,.04,1.25],[.5,.03,1.35],[.25,.03,1.15]],.012,q("#c78a2c")),t.cat(-1.35,.02,.75,.3,q("#6b6670"),1.3),t.round(2,-1,.52,.8,q("#efe6d8")),t.mug(1.85,.84,-.9,js),n.at(2.1,.95,-1.1,new qe(.13,14,10),He,{s:[1.1,.9,1]}),n.tube([[2.2,.93,-1.05],[2.32,.97,-1],[2.36,1.04,-.98]],.025,He),t.chair(2.2,-.15,3.5,Ce,Gr),t.shelf(1.75,1.75,-i/2+.2,1.5);for(let r=0;r<5;r++)n.at(1.2+r*.28,1.92,-i/2+.16,new bn(.12,.12,.02,18),r%2?js:He,{rx:1.4});return{star:[-2.05,.62,-i/2+.45],who:[[-.1,-.08,.55,4,.95,.14]]}}},{wall:["#d8cfc0","#e2dacd"],floor:"#7d6048",fill(n,t,e,i,s){n.push(.3,0,-.6,-.15);for(let r of[-1,1])n.tube([[r*.5,0,.15],[r*.08,2.2,-.1]],.035,Ce);n.tube([[0,0,-.75],[0,2,-.12]],.035,Ce),n.rbox(0,.82,.14,1.3,.06,.14,.02,Ce),n.push(0,1.42,.1,0,-.1),n.box(0,0,0,1.55,1.1,.05,He),n.box(0,0,.02,1.5,1.05,.03,q("#20305c")),t.village(1.5,1.05),n.pop(),n.pop(),t.table(-1.7,-1.1,1.5,.8,.82);for(let r=0;r<8;r++){let a=-2.25+r%4*.24,l=-1.3+(r>>2)*.26;n.cyl(a,.94,l,.065,.065,.14,He,{seg:12}),n.cyl(a,1.012,l,.055,.055,.01,Fn(qn[r],1.4),{seg:12})}n.cyl(-1.25,.98,-1.25,.085,.075,.22,js,{seg:12});for(let r=0;r<6;r++)n.push(-1.25,1.05,-1.25,r,.22),n.cyl(0,.16,0,.01,.01,.34,On,{seg:5}),n.at(0,.37,0,new Dn(.022,.08,6),qn[r]),n.pop();n.at(-1.55,.885,-.85,new bn(.24,.24,.025,22),On,{s:[1.2,1,.85]});for(let r=0;r<6;r++)n.at(-1.55+Math.sin(r)*.17,.905,-.85+Math.cos(r)*.12,new qe(.035,8,6),Fn(qn[r],1.4),{s:[1,.4,1]});t.picture(-1.7,1.95,-i/2+.04,.8,.6,0,(r,a)=>t.village(r,a)),t.picture(-.7,2.05,-i/2+.04,.45,.6,0,()=>{n.at(0,-.05,.04,new Ln(.2,20),Ve),n.at(0,.14,.042,new Ln(.12,20),Ve),n.box(0,.27,.045,.2,.05,.004,Rn),n.box(0,.13,.046,.1,.02,.004,q("#ef7a25"))}),t.picture(1.75,1.9,-i/2+.04,.7,.9,0,()=>{n.at(0,0,.04,new Ln(.3,3,Math.PI/2),Gr,{s:[.8,1.2,1]}),n.at(0,.36,.044,new Ln(.06,5),Cn,{e:1});for(let r=0;r<9;r++)n.at((s()-.5)*.25,-.12+s()*.3,.045,new Ln(.018,8),Eh[r%5],{e:1.2})});for(let[r,a,l]of[[2.05,-.5,4],[2.25,-.62,0],[2.42,-.72,2]])n.push(r,.45,-1.55,a,-.16),n.box(0,0,0,.9,.75,.05,He),n.box(0,0,.03,.82,.67,.012,Fn(qn[l],.9)),n.at(.1,.05,.04,new Ln(.18,16),Fn(qn[(l+3)%8],1.2)),n.pop();n.push(1.4,0,.75),n.cyl(0,.55,0,.2,.2,.06,On,{seg:18});for(let r=0;r<3;r++)n.push(0,0,0,r*2.094),n.tube([[.08,.54,0],[.24,0,0]],.022,Ce),n.pop();n.pop();for(let r=0;r<12;r++)n.at(-.2+s()*1.5,.012,-.3+s()*1.7,new bn(.05+s()*.06,.05+s()*.06,.008,12),Fn(qn[r%8],1.2));return t.lamp(-1.7,2.3,-1),{star:[2.62,.16,-.95],who:[[-.62,.25,2.55,0,1]]}}},{wall:["#8a3a3e","#96444a"],floor:"#6e4a34",fill(n,t,e,i,s){n.push(0,0,-i/2+.22),n.box(0,1.9,-.14,4.6,1.7,.04,di);for(let r=0;r<=10;r++)n.box(-2.3+r*.46,1.9,0,.04,1.7,.3,Ce);for(let r=0;r<=4;r++)n.box(0,1.05+r*.425,0,4.64,.04,.32,Ce);for(let r=0;r<10;r++)for(let a=0;a<4;a++)if(s()<.72){let l=1+s()*3|0;for(let o=0;o<l;o++)n.box(-2.07+r*.46+(s()-.5)*.05,1.12+a*.425+o*.035,.04,.3,.022,.2,Fn([He,q("#d8c4a0"),q("#e8b8a8"),q("#b8c8d8")][s()*4|0],.9),{ry:(s()-.5)*.3})}n.pop(),n.rbox(-.4,.5,-.55,3,1,.75,.05,On),n.rbox(-.4,1.04,-.55,3.2,.09,.9,.03,Ce);for(let r=0;r<9;r++)t.letter(-1.5+s()*1.6,1.095+r*.002,-.6+s()*.4,s()*3,Fn(He,.8+s()*.3));n.cyl(.75,1.12,-.5,.1,.12,.06,Cn,{seg:14}),n.at(.75,1.17,-.5,new qe(.1,14,8,0,6.3,0,1.57),Cn,{g:1.5}),n.ball(.75,1.28,-.5,.02,Cn,{seg:6}),t.lantern(-1.75,1.09,-.55),n.push(2.15,0,.35,-.5),n.cyl(0,.62,0,.33,.33,1.24,un,{seg:24,g:.7}),n.at(0,1.24,0,new qe(.36,24,8,0,6.3,0,1.57),un,{s:[1,.5,1],g:.7}),n.cyl(0,.06,0,.36,.38,.12,Rn,{seg:24}),n.box(0,1.02,.33,.3,.05,.03,Rn),n.box(0,.72,.335,.24,.2,.02,He),n.pop();for(let[r,a,l,o,c]of[[-2.2,.6,.62,3,0],[-1.65,.95,.45,0,0],[-2.25,.55,.4,1,.5],[-2.45,1.3,.4,2,0],[1.1,.3,.36,4,0]])t.parcel(r,c,a,l,o==3?On:qn[o],o==3?He:Cn,s());t.runner(-.1,1.3,2.9,1,"#28497f","#c9a368"),n.push(.35,0,1.15,.3),n.at(0,.27,0,new qe(.34,16,12),q("#a08a64"),{s:[1,.9,.9]}),n.tube([[-.2,.5,0],[0,.6,.05],[.2,.5,0]],.09,q("#a08a64"));for(let r=0;r<5;r++)n.box(-.14+r*.07,.6,.02+r%2*.06,.16,.2,.012,Fn(He,.9),{ry:r,rz:(r-2)*.2});return n.pop(),t.lamp(-.4,2.3,-.3),{star:[1.38,2.42,-i/2+.38],who:[[-.5,-1.25,0,2,1.05]]}}},{wall:["#7b8f6a","#869a75"],floor:"#7a4a30",fill(n,t,e,i,s){t.table(0,.05,3.3,1.2,.84,Ce),n.box(0,.89,.05,3.36,.012,1.26,He),n.box(0,.8,.69,3.36,.2,.012,He),n.box(0,.898,.05,3.36,.008,.34,un);for(let r of[-1.1,0,1.1]){t.chair(r,-.78,0,Ce,un),t.chair(r,.95,Math.PI,Ce,un);for(let a of[-1,1])n.cyl(r,.905,.05+a*.42,.16,.13,.02,Ve,{seg:20}),n.cyl(r,.918,.05+a*.42,.1,.1,.008,Fn(He,.9),{seg:18}),n.box(r+.21,.905,.05+a*.42,.02,.008,.16,q("#b9c2cf"),{g:1}),n.box(r-.21,.905,.05+a*.42,.02,.008,.16,q("#b9c2cf"),{g:1}),n.cyl(r+.24,.96,.05+a*.24,.035,.025,.12,un,{seg:10,g:1})}n.cyl(0,.91,.05,.32,.28,.03,q("#c9d2de"),{seg:24,s:[1.3,1,.8],g:1}),n.at(0,1.05,.05,new qe(.2,18,12),q("#a8642a"),{s:[1.35,.78,.95],g:.6});for(let r of[-1,1])n.at(.18,1.05,.05+r*.15,new Xs(.05,.14,3,8),q("#9a5822"),{rz:1.1});for(let r=0;r<9;r++)n.ball(Math.sin(r*.7)*.37,.95,.05+Math.cos(r*.7)*.22,.035,r%2?q("#5a8a3a"):q("#e07a3a"),{seg:7});for(let r of[-.72,.72])t.candle(r,.9,.05,.26),t.candle(r+.12,.9,-.03,.18);n.at(-1.35,1,.05,new qe(.14,14,10),q("#4a2418"),{}),n.at(-1.35,1.07,.05,new qe(.13,14,6,0,6.3,0,1.2),He),n.ball(-1.35,1.21,.05,.025,un,{seg:6}),n.at(1.38,.93,.05,new bn(.17,.14,.06,18),On);for(let r=0;r<6;r++)n.ball(1.38+Math.sin(r)*.08,.98,.05+Math.cos(r)*.08,.05,r%2?un:q("#e07a3a"),{seg:8});t.garland(-2.7,2.9,-i/2+.15,2.7,2.9,-i/2+.15,.32,54),t.minitree(-2.3,0,-1.9,1.75),t.minitree(2.3,0,-1.9,1.75,Gr),n.rbox(0,.45,-i/2+.4,1.7,.9,.5,.04,Ce),n.rbox(0,.93,-i/2+.4,1.8,.06,.56,.02,On),t.candle(-.7,.96,-i/2+.4,.3),t.candle(.7,.96,-i/2+.4,.3),n.cyl(0,1.02,-i/2+.4,.2,.1,.12,He,{seg:18});for(let r=0;r<5;r++)n.ball(Math.sin(r*1.3)*.1,1.1,-i/2+.4+Math.cos(r*1.3)*.08,.06,[un,Cn,q("#e07a3a")][r%3],{seg:9});return t.lamp(0,2.35,.05),{star:[.42,1.06,-i/2+.52],who:[[-1.1,-.78,0,0,.95,.3],[1.1,-.78,0,4,.95,.3],[0,-.78,0,1,.72,.42]]}}},{wall:["#1d2547","#232c52"],floor:"#4a3428",fill(n,t,e,i,s){for(let a=0;a<70;a++){let l=(s()-.5)*(e-.3),o=1.2+s()*1.95;n.at(l,o,-i/2+.012,new Ln(.012+s()*s()*.03,5),q("#ffe9b8"),{e:.7+s()*1.6,g:a*1.3+1})}let r=[[-1.9,2.75],[-1.45,2.85],[-1.1,2.65],[-.75,2.5],[-.7,2.15],[-.15,2.1],[-.1,2.5]];r.forEach(([a,l],o)=>{n.at(a,l,-i/2+.02,new Ln(.05,8),q("#fff0c4"),{e:3});let c=o==6?r[3]:r[o+1],h=Math.hypot(c[0]-a,c[1]-l);n.box((a+c[0])/2,(l+c[1])/2,-i/2+.014,h,.012,.004,q("#8aa4d8"),{rz:Math.atan2(c[1]-l,c[0]-a)})}),n.push(.95,0,-.35,-.5);for(let a=0;a<3;a++)n.push(0,0,0,a*2.094),n.tube([[0,1.15,0],[0,0,.55]],.03,Ce),n.pop();n.ball(0,1.2,0,.09,Cn,{g:1.5}),n.push(0,1.32,0,0,-.62),n.at(0,0,.15,new bn(.12,.12,1,20),q("#7c2430"),{rx:Math.PI/2,g:.7}),n.at(0,0,.78,new bn(.155,.135,.34,20),Cn,{rx:Math.PI/2,g:1.4}),n.at(0,0,-.52,new bn(.085,.085,.42,16),Cn,{rx:Math.PI/2,g:1.4}),n.at(0,0,-.78,new bn(.05,.06,.14,14),Rn,{rx:Math.PI/2}),n.pop(),n.pop(),t.rug(.6,.45,3,2.2,["#28497f","#d9a13b","#1d2547","#8aa4d8"]),t.table(-1.75,-1,1.7,.95,.84),n.box(-1.75,.895,-1,1.15,.008,.75,q("#d8c4a0"));for(let a=0;a<4;a++)n.at(-1.75,.902,-1,new Nn(.08+a*.08,.004,4,28),js,{rx:Math.PI/2});for(let[a,l,o]of[[.5,.16,0],[2,.24,3],[4,.32,5]])n.ball(-1.75+Math.sin(a)*l,.92,-1+Math.cos(a)*l,.025,qn[o],{seg:8});return t.candle(-2.4,.885,-1.2,.22),t.books(-1.2,.885,-1.35,.45,.1,.26),t.chair(-1.75,-.2,Math.PI,Ce,js),n.push(2.15,2.35,-1.3),n.ball(0,0,0,.14,q("#ffd27a"),{e:2.4,seg:16}),[[.3,.045,"#c98a48",.4],[.45,.06,"#4aa8ff",2.2],[.62,.1,"#d9a13b",4.1]].forEach(([a,l,o,c])=>{n.at(0,0,0,new Nn(a,.006,4,40),Cn,{rx:Math.PI/2+.25}),n.ball(Math.sin(c)*a,Math.cos(c)*a*-.25,Math.cos(c)*a,l,q(o),{seg:14,g:.8})}),n.cyl(0,.5,0,.006,.006,.9,Rn,{seg:4}),n.pop(),t.bookcase(2.2,-i/2+.22,1.2,1.3,0,2),t.cat(2.25,1.38,-i/2+.24,.2,q("#2a2430"),1.05),{star:[-2.5,.1,-.35],who:[[1.28,-.98,-.5,3,1.02]]}}}];function i0(n,t,e){let s=yM[n],r=Rs(700+n),a=new gn,l=new gn,o=new gn,c=vM(a,r),h=q(s.floor),[f,u]=s.wall.map(q);t-=.3,e-=.3;let d=13;for(let m=0;m<d;m++)for(let _=0;_<3;_++){let A=t/d,M=m%3*.45;a.box(-t/2+A*(m+.5),-.05,-e/2+e*(_+.5)/3,A-.012,.1,e/3-.012,Fn(h,wt(.72,1.12,r())))}a.box(0,-.13,0,t+.24,.1,e+.12,di);let x=(m,_)=>{let A=Math.round(_/.34);for(let I=0;I<A;I++)m.box(-_/2+_*(I+.5)/A,3.25/2,0,_/A+.002,3.25,.1,I%2?f:u,{colFn:(b,p)=>{let v=b.y>0?.78:1;return p.map(E=>E*v)}});m.box(0,.5,.06,_,1,.03,Ce);let M=Math.round(_/.55);for(let I=0;I<M;I++)m.rbox(-_/2+_*(I+.5)/M,.52,.08,_/M-.12,.66,.02,.01,On);m.rbox(0,1.02,.08,_,.07,.07,.02,On),m.box(0,.06,.08,_,.12,.06,di),m.rbox(0,3.25+.02,0,_+.1,.1,.22,.03,di)};a.push(0,0,-e/2-.05),x(a,t),a.pop(),l.push(-t/2-.05,0,0,Math.PI/2),x(l,e),l.pop(),o.push(t/2+.05,0,0,-Math.PI/2),x(o,e),o.pop();let y={0:[-.55,1.95],2:[-1.45,2.35],4:[.95,2.05],5:[.55,2.05],6:[.55,2.1]}[n];if(y){let[m,_]=y;a.push(m,_,-e/2+.01),a.box(0,0,0,1,1.06,.05,He),a.box(0,0,.03,.86,.92,.012,q("#1c3a7a"),{e:.55}),a.at(.2,.24,.04,new Ln(.1,18),q("#fff0c4"),{e:1.6});for(let A=0;A<9;A++)a.at((r()-.5)*.78,(r()-.5)*.8,.04,new Ln(.012,6),Ve,{e:1.2});a.box(0,0,.05,.05,.94,.03,He),a.box(0,.05,.05,.88,.05,.03,He),a.rbox(0,-.55,.1,1.2,.08,.22,.03,He);for(let A of[-1,1])a.rbox(A*.56,-.02,.08,.2,1.24,.06,.03,un);a.rbox(0,.66,.09,1.45,.07,.07,.03,Cn),a.pop()}for(let m of[-e*.3,e*.12])a.box(0,3.25+.02,m,t,.16,.18,Ce);let g=s.fill(a,c,t,e,r);return{geo:a.geo(),left:l.geo(),right:o.geo(),...g}}var{B:Gn,rng:kr,lerp:We,clamp:Ui,smooth:Un,smoother:Uf,ground:sn}=Th,fn=(...n)=>new z(...n);function Of({canvas:n,w:t,h:e,msaa:i}){let s=[],r={},a={},l=t,o=e;n.width=l,n.height=o;let c=new mh({canvas:n,antialias:!1,powerPreference:"high-performance"});c.setPixelRatio(1),c.setSize(l,o,!1),c.autoClear=!1;let h=c.getContext();h.getExtension("EXT_color_buffer_float"),h.getExtension("OES_texture_float_linear");let f=new rr,u=new li(40,l/o,.3,1800);function d(C=256){let R=(St,bt,ht)=>{let Et=new Float32Array(C*C),pt=1,ut=0;for(let mt=0;mt<ht;mt++){let oe=kr(St+mt*91),Ue=new Float32Array(bt*bt).map(()=>oe()),Oe=bt/C;for(let Ke=0;Ke<C;Ke++)for(let Pe=0;Pe<C;Pe++){let ot=Pe*Oe,ft=Ke*Oe,ae=ot|0,ge=ft|0,Be=ot-ae,mn=ft-ge,ln=Be*Be*(3-2*Be),Vn=mn*mn*(3-2*mn),Hn=(ae+1)%bt,Ai=(ge+1)%bt;Et[Ke*C+Pe]+=pt*We(We(Ue[ge*bt+ae],Ue[ge*bt+Hn],ln),We(Ue[Ai*bt+ae],Ue[Ai*bt+Hn],ln),Vn)}ut+=pt,pt*=.5,bt*=2}return Et.map(mt=>Ui((mt/ut-.5)*1.5+.5))},V=R(1,8,5),G=R(22,16,4),W=R(333,16,4),xt=kr(4),ct=new Uint8Array(C*C*4);for(let St=0;St<C*C;St++)ct[St*4]=V[St]*255,ct[St*4+1]=G[St]*255,ct[St*4+2]=W[St]*255,ct[St*4+3]=xt()*255;let at=new Hs(ct,C,C,Si);return at.wrapS=at.wrapT=xa,at.minFilter=Ks,at.magFilter=Pn,at.generateMipmaps=!0,at.needsUpdate=!0,at}let x=d(),y=(C,R,V={})=>new jn(C,R,{type:ui,minFilter:Pn,magFilter:Pn,depthBuffer:!1,...V}),g=y(1024,1024),m=y(768,768),_=new jn(3072,3072,{depthBuffer:!0,minFilter:yn,magFilter:yn});_.depthTexture=new Wi(3072,3072,Mi);let A=za(wf,Tf),M=lm.replace("MOONX",A[0].toFixed(5)).replace("MOONY",A[1].toFixed(5)).replace("MOONZ",A[2].toFixed(5)),I=fn(...za(-34*Math.PI/180,33*Math.PI/180)),b=fn(140,0,34),p=fn(171,0,6),v={t:{value:0},NOI:{value:x},LM:{value:g.texture},SM:{value:m.texture},INFO:{value:null},SHD:{value:_.depthTexture},shdM:{value:new Je},smR:{value:new nn(0,0,128,0)},spk:{value:fn()},spkC:{value:fn()},eye:{value:fn()},moonL:{value:I},moonC:{value:fn(.4,.56,.95)},flash:{value:fn()},flashP:{value:fn(0,40,0)},fogD:{value:.012},roomOn:{value:0},snowUp:{value:0},candleP:{value:fn(140,3.5,34)},candleI:{value:1.5},aur:{value:.5},HM:{value:null},Dp:{value:null},dp:{value:new nn(.3,400,20,.4)},res:{value:new yt(l,o)},tanF:{value:.4},ys:{value:1},wK:{value:1},gA:{value:0},I:{value:1}},E=(C,R,V={},G={})=>new Jn({uniforms:v,vertexShader:C,fragmentShader:M+R,defines:V,side:yi,vertexColors:!0,...G}),w=E(Ua,Oa),L=E(Ua,Oa,{GROUND:1}),U=E(Ua,Oa,{BULB:1}),D=E(Ua,Oa,{SPRIG:1}),F=E(Ua,Oa,{ROOM:1}),X=[],K=new si,H=new si,tt=5.6;H.position.y=tt,f.add(K,H);let k=(C,R,V=K,G=!0)=>{let W=new En(C,R);return W.frustumCulled=!1,V.add(W),G&&X.push(W),W},et=()=>{if(Bt.p.length){let C=k(Bt.geo(),w);C.frustumCulled=!0,s.push(C)}Bt.p=[],Bt.n=[],Bt.c=[],Bt.m=[],Bt.i=[]},nt={lamps:[],halos:[],smoke:[],boxes:[],blobs:[]},Vt=kr(2024),Bt=new gn,Q=Gn(32),Ft=(C,R)=>{et();let V=[nt.lamps.length,nt.halos.length,nt.smoke.length],G=s.length;R(),et();let W=(xt,ct)=>xt.slice(ct).map((at,St)=>ct+St);r[C]={meshes:s.slice(G),lamps:W(nt.lamps,V[0]),halos:W(nt.halos,V[1]),smoke:W(nt.smoke,V[2])}},qt=[[10.8,30.5,-Math.PI/2,6,5.6,4.9,3,"#a63a32","#3a2f3b","#efe6d8","#1f5a46",-1],[-10.8,29.5,Math.PI/2,6,5.4,4.7,3.3,"#c9a368","#51333a","#7c2430","#7c2430",1],[10.6,22.2,-Math.PI/2,5.6,5.4,5.4,2.9,"#3f7a78","#2c3444","#e9dcc0","#b3202a",1],[-10.9,21.2,Math.PI/2,6.2,5.6,5.2,3.1,"#8f4a5c","#38313f","#efe6d8","#2c4d6b",-1],[-13.4,12.6,Math.PI/2+.45,5.6,5.2,4.9,3.2,"#d2b48a","#43303a","#33665a","#8d2430",1],[21,4,-Math.PI/2-.1,6.4,5.6,5,3.2,"#c98a3e","#3b2f3c","#7c2430","#24495c",1],[20.4,-7.6,-Math.PI/2+.42,6,5.6,5.6,3.1,"#7d2f38","#2f3546","#e9dcc0","#d9a13b",-1],[12.4,-18.4,-.58,6.6,5.6,5.1,3.3,"#5f8399","#3f2f38","#efe6d8","#a3222c",1],[2.2,-22.6,-.06,6.2,5.6,5.6,3.4,"#d8c4a0","#5a2f34","#2c4d6b","#1f5a46",-1],[-22.2,-3.2,Math.PI/2-.12,6.2,5.6,4.9,3.2,"#4f7a5a","#37303c","#efe6d8","#b3202a",-1],[-20.6,6.8-.2,Math.PI/2+.15,0,0,0,0]];qt.forEach(([C,R,V,G,W,xt,ct,at,St,bt,ht,Et],pt)=>{if(!G)return;let ut=C+Math.sin(V)*4,mt=R+Math.cos(V)*4;Ft("house"+pt,()=>Vm(Bt,nt,{x:C,z:R,ry:V,w:G,d:W,h:xt,rh:ct,wall:at,roof:St,shutter:bt,door:ht,side:Et,r:Vt,on:el(ut,mt)+.05,party:Q+.5+pt%5*.16}))});let te=[-12.8,-18.6,.6];Ft("tower",()=>Hm(Bt,nt,...te,el(-9.5,-14),Q+.8));let Nt=[];bh.forEach((C,R)=>{for(let V of[-1,1])Ft("lamp"+Nt.length,()=>Rf(Bt,nt,V*5.7,C,10,-V*Math.PI/2)),Nt.push([V*5.7,C,-V*Math.PI/2])});for(let[C,R]of[[14.6,8.6],[15.6,-2.5],[7.6,-14.4],[-5.6,-15.4],[-15.4,-6.4],[-15.2,4.2]])Ft("lamp"+Nt.length,()=>Rf(Bt,nt,C,R,10,Math.atan2(-C,-R))),Nt.push([C,R,Math.atan2(-C,-R)]);bh.slice(1,3).forEach((C,R)=>Ft("string"+R,()=>zr(Bt,[-6.9,7.6,C+(R?1.2:-2.6)],[6.9,7.6,C+(R?1.2:-2.6)],22,1.1,Gn(wh[R+1])+.35,Gn(wh[R+1])+.8,3,16))),et();let ce=nt.blobs.length;qm(Bt,nt),et();let dn=nt.blobs.slice(ce).map(C=>[C[0],C[1],C[2]]);{let C=qi;for(let R of[-.72,.72])Bt.at(0,sn(0,C)+.22,0,new Nn(C+R,.07,5,220),q("#8b93a6"),{rx:Math.PI/2,g:.6});for(let R=0;R<230;R++){let V=R/230*6.28318,G=Math.sin(V)*C,W=Math.cos(V)*C;Bt.push(G,sn(G,W)+.06,W,V),Bt.box(0,0,0,.3,.18,2.3,q("#4a3428"),{snow:.9}),Bt.pop()}}for(let C=0;C<15;C++){let R=-.45+C/14*3.9,V=ei[0]+Math.sin(R)*(ei[2]+1.4),G=ei[1]+Math.cos(R)*(ei[2]+1.4),W=sn(V,G);if(Bt.push(V,W,G,R),Bt.box(0,.45,0,.16,1.1,.16,q("#6a4632"),{}),Bt.rbox(0,1.04,0,.26,.16,.26,.07,Ve),C<14)for(let xt of[.42,.78])Bt.box(.94,xt,-.13,1.95,.1,.07,q("#6a4632"),{snow:.8,ry:.13});Bt.pop()}Ft("stall",()=>{let[C,R]=[8.9,9.2];Bt.push(C,sn(C,R),R,Math.atan2(C,R)+.25+Math.PI),Bt.box(0,.6,.5,3,1.15,.9,q("#7a4a30")),Bt.rbox(0,1.2,.5,3.2,.12,1.1,.05,q("#a9744a"));for(let V of[-1,1])for(let G of[-.8,.95])Bt.box(V*1.42,1.4,G,.11,2.8,.11,q("#5b3826"));for(let V=0;V<6;V++)Bt.rbox(-1.35+V*.54,2.95,.1,.54,.1,2.6,.04,V%2?q("#efe6d8"):q("#b3202a"),{rx:.16});Bt.rbox(0,3.16,-.25,3.2,.26,1.7,.12,Ve,{rx:.16});for(let V=0;V<5;V++)Bt.cyl(-1+V*.5,1.4,.55,.1,.08,.22,q(V%2?"#c4303a":"#e9dcc0"));zr(Bt,[-1.6,2.72,1.45],[1.6,2.72,1.45],9,.12,Gn(27.4),Gn(27.8)),Bt.pop(),nt.lamps.push([C-.6,R-.8,4,1.1,.62,.24,Gn(27.5)]),nt.boxes.push([C,R,Math.atan2(C,R)+.25,3,2,sn(C,R)+2.5,sn(C,R)])});{let V=[],G=[];for(let at=0;at<=168;at++)for(let St=0;St<=288;St++){let bt=St/288*6.283185,ht=at/168,Et,pt;if(ht<.94)Et=tl*Math.pow(ht/.94,.9),pt=sn(Math.sin(bt)*Et,Math.cos(bt)*Et);else{let ut=sn(Math.sin(bt)*tl,Math.cos(bt)*tl),mt=(ht-.94)/.06;pt=We(ut,-13,mt),Et=Math.sqrt(3600-(pt-14)**2)-We(1.2,.5,mt)}V.push(Math.sin(bt)*Et,pt,Math.cos(bt)*Et)}let W=289;for(let at=0;at<168;at++)for(let St=0;St<288;St++){let bt=at*W+St;G.push(bt,bt+W,bt+1,bt+1,bt+W,bt+W+1)}let xt=new Mn;xt.setAttribute("position",new de(V,3)),xt.setIndex(G),xt.computeVertexNormals();let ct=V.length/3;xt.setAttribute("color",new de(new Float32Array(ct*3).fill(.9),3)),xt.setAttribute("mat",new de(new Float32Array(ct*4),4)),k(xt,L)}let ee=[],ve=[];{let C=[];for(let ct=Gn(8);ct<Gn(19);ct+=.06){let at=Ga(ct);C.push([at[0],at[2],1.75]);let St=nl(ct).pos;C.push([St[0],St[2],1.9])}for(let ct=0;ct<Gn(10);ct+=.5){let at=nl(ct).pos;C.push([at[0],at[2],2.6])}for(let ct=0;ct<8;ct++)C.push([We(-16,-23.6,ct/7),We(-37,-42.6,ct/7),1.7]);C.push([-23.4,-42.9,3.2],[-26,-42.5,2.6]);let R=kr(11),V=0;for(;ee.length<640&&V++<26e3;){let ct=R()*6.283,at=Math.sqrt(We(40.3**2,56.6**2,R())),St=Math.sin(ct)*at,bt=Math.cos(ct)*at,ht=Ui(.5-bt/at*.5),Et=1-ht;if(R()>We(1,.1,Un(.45,.92,Et))||bt>30&&Math.abs(St)<9)continue;let pt=We(.62,1.35,Math.pow(R(),1.3))*We(1.05,.62,Un(.6,1,Et)),ut=1.55*pt;C.some(mt=>Math.hypot(mt[0]-St,mt[1]-bt)<mt[2]+ut*.72)||ee.some(mt=>Math.hypot(mt[0]-St,mt[1]-bt)<(mt[2]+pt)*.92)||Math.hypot(St,sn(St,bt)+6*pt-14,bt)>58.5||ee.push([St,bt,pt,R()*6.28])}for(let[ct,at,St]of[[-24,13,.95],[-27.4,17.5,1.15],[-20.4,26.2,1.05],[-28.6,9.6,.8],[16.4,29.6,.8],[29.8,11.4,1],[27.4,-1.8,.95],[28.6,-13.2,1.1],[20.6,-20.2,1.2],[7.2,-29,1],[-22.6,-15.6,1.1],[-29,-8.6,.95],[-16.9,28.4,.8],[-15.4,4,0]])St&&!(ct<-2&&ct>-20&&at<-26)&&ee.push([ct,at,St,ct]);let G=[];for(let ct=Gn(7.5);ct<Gn(10.9);ct+=.08){let at=nl(ct).pos,St=Ga(ct);ct>Gn(7.85)&&G.push([at[0],at[2],St[0],St[2]]),G.push([at[0],at[2],-24,-42.6],[at[0],at[2],-22.4,-46.4])}let W=([ct,at,St])=>G.some(([bt,ht,Et,pt])=>{let ut=Et-bt,mt=pt-ht,oe=Ui(((ct-bt)*ut+(at-ht)*mt)/(ut*ut+mt*mt));return Math.hypot(bt+ut*oe-ct,ht+mt*oe-at)<1.6*St+.45});for(let ct=ee.length;ct--;)W(ee[ct])&&ee.splice(ct,1);let xt=new Ii;[101,202,303,404].forEach((ct,at)=>{let St=ee.filter((Et,pt)=>pt%4==at),bt=[36,15].map(Et=>{let pt=new ar(Gm(ct,8+at%2,Et,6+at*.35,1.6+at%3*.14),w,St.length);return pt.frustumCulled=!1,K.add(pt),pt}),ht=St.map(([Et,pt,ut,mt],oe)=>(xt.position.set(Et,sn(Et,pt)-.15,pt),xt.rotation.set(0,mt,0),xt.scale.set(ut,ut*We(.92,1.16,mt*7%1),ut),xt.updateMatrix(),bt[1].setMatrixAt(oe,xt.matrix),{m:xt.matrix.clone(),p:fn(Et,sn(Et,pt)+3.4*ut,pt),r:4.6*ut}));X.push(bt[1]),ve.push({ims:bt,ms:ht})})}let Fe=new Ws,lt=new Ms,Lt=new Je,Ct=fn();function Yt(){for(let C of[K,H])C.traverse(R=>{if(!(!R.isMesh||R.layers.mask!=1||R.renderOrder>=5)){if(R.material===L){R.renderOrder=4;return}if(R.isInstancedMesh){R.renderOrder=R.material===w?1:.5;return}R.geometry.boundingSphere||R.geometry.computeBoundingSphere(),Ct.copy(R.geometry.boundingSphere.center).applyMatrix4(R.matrixWorld),R.renderOrder=Math.min(3,Math.max(0,Ct.distanceTo(u.position)-R.geometry.boundingSphere.radius)/400)}});for(let C of ve)C.ims[0].renderOrder=.02,C.ims[1].renderOrder=1}function zt(){Fe.setFromProjectionMatrix(Lt.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse));for(let{ims:C,ms:R}of ve){let V=[0,0];for(let G of R)G.d=G.p.distanceTo(u.position);R.sort((G,W)=>G.d-W.d);for(let G of R){if(lt.center.copy(G.p),lt.center.y*=v.ys.value,lt.radius=G.r*v.ys.value,!Fe.intersectsSphere(lt))continue;let W=G.d<24?0:1;C[W].setMatrixAt(V[W]++,G.m)}C.forEach((G,W)=>{G.count=V[W],G.visible=V[W]>0,G.instanceMatrix.needsUpdate=!0})}}let ye=C=>(-.72+Math.sqrt(.72*.72+4*.28*C))/.56,ne=C=>Gn(28)+Gn(4)*ye(Ui(C))+.06,Ae=C=>Gn(32)+.08+(1-C)*1.15;{let C=Wm(),R=new Ii;Bt.cyl(0,1,0,.5,.75,2.4,q("#3c2a24")),Bt.at(0,13.4,0,new Dn(5.9,23,40,12,!0),[.006,.018,.016]),et();let V=Xm(),G=new Float32Array(C.sprigs.length*4),W=G.slice(),xt=new ar(V,D,C.sprigs.length),ct=new ze;C.sprigs.forEach((ut,mt)=>{R.position.set(...ut.p),R.rotation.set(ut.tilt+.35,ut.a,0,"YXZ"),R.scale.set(ut.len*1.15,ut.len,ut.len),R.updateMatrix(),xt.setMatrixAt(mt,R.matrix),xt.setColorAt(mt,ct.setRGB(ut.tint,ut.tint,ut.tint)),G.set([...ut.gg.map(oe=>Math.min(oe,1.6)*.5),ne(ut.u)],mt*4),W.set([...ut.gl.map(oe=>Math.min(oe,2.2)*.5),Ae(ut.u)],mt*4)}),V.setAttribute("iGG",new vi(G,4)),V.setAttribute("iGL",new vi(W,4)),xt.frustumCulled=!1,K.add(xt),X.push(xt);let at=new gn;at.ball(0,0,0,1,[1,1,1],{seg:6,e:4});let St=at.geo(),bt=new Float32Array(C.bulbs.length*2),ht=new ar(St,U,C.bulbs.length);C.bulbs.forEach((ut,mt)=>{R.position.set(...ut.p),R.rotation.set(0,0,0),R.scale.setScalar(ut.s),R.updateMatrix(),ht.setMatrixAt(mt,R.matrix),ht.setColorAt(mt,ct.setRGB(...ut.c)),bt.set([ut.k=="gold"?ne(ut.u):Ae(ut.u)+mt*.37%1*.15,ut.k=="gold"?0:1+mt*1.37%9],mt*2)}),St.setAttribute("iOn",new vi(bt,2)),ht.frustumCulled=!1,K.add(ht),Object.assign(a,{list:[[V.attributes.iGG,3,4],[V.attributes.iGL,3,4],[St.attributes.iOn,0,2]].map(([ut,mt,oe])=>({a:ut,k:mt,n:oe,o:ut.array.slice()}))});let Et=new gn;Et.ball(0,0,0,1,[1,1,1],{seg:14,g:2}),Et.cyl(0,1.05,0,.22,.22,.25,q("#d9a13b"),{seg:6});let pt=new ar(Et.geo(),w,C.balls.length);C.balls.forEach((ut,mt)=>{R.position.set(...ut.p),R.scale.setScalar(ut.s),R.updateMatrix(),pt.setMatrixAt(mt,R.matrix),pt.setColorAt(mt,ct.setRGB(...ut.c))}),pt.frustumCulled=!1,K.add(pt),r.tree={meshes:[],lamps:Array.from({length:10},(ut,mt)=>nt.lamps.length+mt),halos:[],smoke:[]};for(let ut=0;ut<9;ut++)nt.lamps.push([0,0,We(10,21,ut/8),.34,.2,.075,ne((ut+.3)/9)]);nt.lamps.push([0,0,27,1.7,1.05,.42,Gn(32)])}let be=k(If(),w,K,!1);be.position.set(...Ba),r.tree.meshes.push(be);{let V=new Float32Array(1048576),G=new Float32Array(1024*1024),W=new Float32Array(1024*1024),xt=(pt,ut,mt,oe,Ue)=>{let Oe=Math.max(0,(pt-Ue+64)/.125|0),Ke=Math.min(1023,(pt+Ue+64)/.125|0),Pe=Math.max(0,(ut-Ue+64)/.125|0),ot=Math.min(1023,(ut+Ue+64)/.125|0);for(let ft=Pe;ft<=ot;ft++)for(let ae=Oe;ae<=Ke;ae++){let ge=Math.hypot((ae+.5)*.125-64-pt,(ft+.5)*.125-64-ut);if(ge<Ue){let Be=ft*1024+ae;G[Be]=Math.max(G[Be],mt+oe*(1-ge/Ue)),W[Be]=1}}};for(let pt=0;pt<1024;pt++)for(let ut=0;ut<1024;ut++){let mt=(ut+.5)*.125-64,oe=(pt+.5)*.125-64;G[pt*1024+ut]=V[pt*1024+ut]=Math.hypot(mt,oe)<59?sn(mt,oe):0}for(let[pt,ut,mt]of ee)xt(pt,ut,sn(pt,ut)+.5*mt,6.3*mt,1.5*mt);xt(0,0,.6,ss,7.6);for(let[pt,ut,mt,oe,Ue,Oe,Ke]of nt.boxes){let Pe=Math.cos(mt),ot=Math.sin(mt),ft=Math.hypot(oe,Ue)/2+.3;for(let ae=(ut-ft+64)/.125|0;ae<(ut+ft+64)/.125;ae++)for(let ge=(pt-ft+64)/.125|0;ge<(pt+ft+64)/.125;ge++){let Be=(ge+.5)*.125-64-pt,mn=(ae+.5)*.125-64-ut,ln=Pe*Be-ot*mn,Vn=ot*Be+Pe*mn;if(Math.abs(ln)<oe/2&&Math.abs(Vn)<Ue/2){let Hn=ae*1024+ge;G[Hn]=Math.max(G[Hn],Oe),W[Hn]=1}}}let ct=(pt,ut)=>{let mt=new Float32Array(1048576),oe=new Float32Array(1024*1024),Ue=2*ut+1;for(let Oe=0;Oe<1024;Oe++){let Ke=0;for(let Pe=-ut;Pe<1024;Pe++)Ke+=(Pe+ut<1024?pt[Oe*1024+Pe+ut]:0)-(Pe-ut-1>=0?pt[Oe*1024+Pe-ut-1]:0),Pe>=0&&(mt[Oe*1024+Pe]=Ke/Ue)}for(let Oe=0;Oe<1024;Oe++){let Ke=0;for(let Pe=-ut;Pe<1024;Pe++)Ke+=(Pe+ut<1024?mt[(Pe+ut)*1024+Oe]:0)-(Pe-ut-1>=0?mt[(Pe-ut-1)*1024+Oe]:0),Pe>=0&&(oe[Pe*1024+Oe]=Ke/Ue)}return oe},at=ct(ct(W,9),7),St=new Uint8Array(1024*1024*4),bt=new Uint16Array(1024*1024*4),ht=Bo.toHalfFloat;for(let pt=0;pt<1024;pt++)for(let ut=0;ut<1024;ut++){let mt=pt*1024+ut,oe=(ut+.5)*.125-64,Ue=(pt+.5)*.125-64,Oe=Math.hypot(oe,Ue),Ke=jo(oe*.9,Ue*.9)*1.1,Pe=Math.max(Un(4.4+Ke,3+Ke*.6,Math.abs(oe))*Un(8,12,Ue)*Un(60,50,Ue),Un(16.8+Ke,14.8+Ke,Oe)*Un(8,9.6,Oe)),ot=Un(ei[2]+.15+Ke*.3,ei[2]-.15+Ke*.3,Math.hypot(oe-ei[0],Ue-ei[1])),ft=Un(1.5,1,Math.abs(Oe-qi));St.set([Pe*255,Ui(1-.78*at[mt])*255,ot*255,ft*255],mt*4),bt.set([ht(G[mt]),ht(V[mt]),0,ht(1)],mt*4)}let Et=(pt,ut)=>{let mt=new Hs(pt,1024,1024,Si,ut);return mt.minFilter=mt.magFilter=Pn,mt.needsUpdate=!0,mt};v.INFO.value=Et(St,hi),v.HM.value=Et(bt,ui)}let we=new si,B=k(Lf(),w,we,!1);k(Pf(),w,we,!1),K.add(we),we.position.set(-24,sn(-24,-42.6)-.03,-42.6),we.rotation.y=1.25,we.scale.setScalar(.92),B.position.set(0,1.86,.62);let tn=new si,Te=k(Lf(),w,tn,!1);k(Pf(),w,tn,!1),K.add(tn),tn.position.set(-22.4,sn(-22.4,-46.4)-.03,-46.4),tn.rotation.y=.35,tn.scale.setScalar(.62),Te.position.set(0,1.86,.62);let Ee=new si;K.add(Ee);{let[C,R]=[-8.6,10.6];Ee.position.set(C,sn(C,R),R),Ee.rotation.y=.62}k(Zm(),w,Ee,!1);let Rt=k(Km(),w,Ee,!1);Rt.position.y=2.72;let xn=k(Df(),w,Ee,!1),he=k(Df(),w,Ee,!1);xn.position.set(.62,2.3,0),he.position.set(-.62,2.3,0),Ee.scale.setScalar(.92),nt.blobs.push([-8.6,10.6,1.5,.5]);let me=[["#b3202a","#efe6d8","#1f5a46","#f0c6a4"],["#28497f","#e0b04a","#b3202a","#8a5a3c"],["#1f5d45","#c4303a","#e0b04a","#e2ab84"],["#c78a2c","#28497f","#28497f","#6b4530"],["#6b2a52","#efe6d8","#c4303a","#f0c6a4"],["#3f7a78","#e07a3a","#6b2a52","#b57b52"]].map(C=>Ym(...C)),P=[];{let C=kr(31);for(let R=0;R<36;R++){let V=-2.7+R/36*5.9+(C()-.5)*.16,G=We(11.2,13.8,C());if(Math.abs(V)<.05)continue;let W=Math.sin(V)*G,xt=Math.cos(V)*G;Math.hypot(W+8.6,xt-10.6)<2||Math.hypot(W-8.9,xt-9.2)<2.3||P.push({x:W,z:xt,ry:Math.atan2(-W,-xt),s:C()<.3?We(.68,.8,C()):We(.95,1.12,C()),on:el(W*1.1,xt*1.1,24,28)+.25+C()*.6,ph:C(),k:R%6})}for(let R=0;R<4;R++)P.push({skate:R,s:.9,on:Gn(24.4)+R*.1,ph:R/4,k:(R*2+1)%6})}P.forEach((C,R)=>{C.i=R,C.o=k(me[C.k],w,K,!1),C.b=nt.blobs.push([C.x||0,C.z||0,.95,.55])-1});let S=Gn(20.7),Y=[0,1,2,3].map(C=>k(Jm(C,S+C*.12),w,K,!1));r.train={meshes:Y,lamps:[],halos:[],smoke:[]};let vt=Y.map(()=>nt.blobs.push([0,0,2.2,.6])-1),rt=new si;K.add(rt),k($m(),w,rt,!1);let It=[];for(let C=0;C<7;C++){let R=new si,V=C==0?3:C-1>>1;R.position.set(5.2+(C==0?3:2-V)*3.3,-.4,C==0?0:C%2?.95:-.95),k(Qm(C==0),w,R,!1),R.legs=[[.55,.22],[.55,-.22],[-.55,.22],[-.55,-.22]].map(([G,W])=>{let xt=k(jm(),w,R,!1);return xt.position.set(G,1,W),xt}),rt.add(R),It.push(R)}let Pt=[-13.5,-30.2];for(let[C,R]of[[0,2.4],[5,1.6],[7.6,1.6],[10.2,1.6]])nt.blobs.push([Pt[0]+C*.8,Pt[1],R,.4]);let it=nt.blobs.length;{let C=k(e0(),F,H,!1);k(t0(),F,H,!1).scale.set(1.022,1,1.022),k(Nf(b.x,-36,b.z,29,8),F,H,!1),k(Nf(p.x,-36,p.z,19,7),F,H,!1),k(Ff([[-330,-36,-60],[-200,-36,-72],[-110,-36,-58],[-20,-36,-74],[80,-36,-66],[180,-36,-50],[360,-36,-60]],8,900),F,H,!1),k(Ff([[118,-36,62],[150,-36,58],[200,-36,40],[260,-36,48]],12,300),F,H,!1);let R=new gn;for(let[V,G,W,xt,ct,at,St]of[[210,-34,42,34,-.35,"#8d1f2b","#d9a13b"],[250,10,40,24,.3,"#1f5144","#efe0c0"],[-96,10,34,26,.4,"#1f5144","#efe0c0"]]){R.push(V,-36+xt/2,G,ct),R.rbox(0,0,0,W,xt,W*.86,1,q(at),{g:.65}),R.box(0,0,0,W*.15,xt+.5,W*.86+.5,q(St),{g:.65}),R.box(0,0,0,W+.5,xt+.5,W*.13,q(St),{g:.65});for(let bt of[-1,1])R.at(bt*W*.15,xt/2+W*.1,0,new Nn(W*.13,W*.035,10,26),q(St),{rz:bt*.5,s:[1.35,.85,1.7],g:.65});R.ball(0,xt/2+W*.05,0,W*.06,q(St),{g:.65}),R.pop()}k(R.geo(),F,H,!1)}let st=[[b.x,-7,b.z,1],[p.x,-17,p.z,.85]].map(([C,R,V,G])=>{let W=new En(new ci(13*G,20*G).translate(0,6.9*G,0),new Jn({uniforms:{t:v.t,I:v.I},vertexShader:"varying vec2 uv0; void main(){uv0=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:bm,blending:Ys,blendSrc:Di,blendDst:Di,depthTest:!1,transparent:!0,depthWrite:!1}));return W.position.set(C,R,V),W.renderOrder=20,W.layers.set(1),H.add(W),W}),Dt=new qe(60.4,96,64).translate(0,0,0),Zt={transparent:!0,depthWrite:!1,blending:Ys,blendSrc:Di,blendDst:Ia,vertexColors:!1},N=new En(Dt,E(vf,yf,{BACK:1},{...Zt,side:ti})),j=new En(Dt,E(vf,yf,{},{...Zt,side:bs}));for(let C of[N,j])C.position.y=14,C.frustumCulled=!1,f.add(C);N.renderOrder=6,j.renderOrder=9,j.layers.set(1);let _t=new En(new Do(1,4),E(cm,hm,{},{depthWrite:!1,depthFunc:sr,vertexColors:!1}));_t.frustumCulled=!1,_t.renderOrder=5,f.add(_t);let Mt=new ci(1,1);function Ot(C,R,V,G,W){let xt=new Dr;xt.index=Mt.index,xt.setAttribute("position",Mt.attributes.position);let ct=new Float32Array(C*4),at=new Float32Array(C*4),St=new vi(ct,4),bt=new vi(at,4);xt.setAttribute("iP",St),xt.setAttribute("iC",bt);let ht=new En(xt,new Jn({uniforms:G,vertexShader:R,fragmentShader:V,transparent:!0,depthWrite:!1,...W}));ht.frustumCulled=!1,f.add(ht);let Et=0;return{m:ht,reset(){Et=0},add(pt,ut,mt,oe,Ue,Oe,Ke,Pe=0){if(Et>=C)return;let ot=Et*4;ct[ot]=pt,ct[ot+1]=ut,ct[ot+2]=mt,ct[ot+3]=oe,at[ot]=Ue,at[ot+1]=Oe,at[ot+2]=Ke,at[ot+3]=Pe,Et++},done(){xt.instanceCount=Et,St.needsUpdate=bt.needsUpdate=!0,ht.visible=Et>0}}}let kt={Dp:v.Dp,dp:v.dp,res:v.res,tanF:v.tanF,ys:v.ys},ue=Ot(14e3,xm,_m,kt,{blending:Ys,blendSrc:Di,blendDst:Di}),gt=Ot(900,vm,ym,{NOI:v.NOI,ys:v.ys},{blending:Ys,blendSrc:Di,blendDst:Ia});ue.m.renderOrder=12,ue.m.layers.set(1),gt.m.renderOrder=10;function Me(C,R,V,G,W,xt,ct){let at=new Dr;at.index=Mt.index,at.setAttribute("position",Mt.attributes.position);let St=kr(R),bt=new Float32Array(C*4).map(()=>St());at.setAttribute("iR",new vi(bt,4)),at.instanceCount=C;let ht={...kt,t:v.t,eye:v.eye,spk:v.spk,spkC:v.spkC,LM:v.LM,bx:{value:new nn},bs:{value:new nn},sz:{value:V},sph:{value:G},gain:{value:W},vel:{value:fn(...xt)}},Et=new En(at,new Jn({uniforms:ht,vertexShader:Mm,fragmentShader:Sm,transparent:!0,depthWrite:!1,blending:Ys,blendSrc:Di,blendDst:Di}));return Et.frustumCulled=!1,Et.renderOrder=ct,Et.layers.set(1),f.add(Et),{m:Et,u:ht}}let jt=Me(3600,5,.042,1,1,[.35,1.15,.12],13),Gt=Me(5200,6,.15,1,.95,[.5,1.5,.2],13),Se=Me(1700,7,1.1,0,.8,[3,13,0],7);Gt.u.bx.value.set(0,14,0,0),Gt.u.bs.value.set(121,121,121,.8),Se.u.bx.value.set(20,90,-330,0),Se.u.bs.value.set(620,330,330,5);let Tn=new rr,xi=new Lr(-1,1,1,-1,0,1);function Ja(C,R,V){let G=new Dr,W=new ci(2,2);G.index=W.index,G.setAttribute("position",W.attributes.position);let xt=new vi(new Float32Array(V*3),3),ct=new vi(new Float32Array(V*4),4);G.setAttribute("iP",xt),G.setAttribute("iC",ct),G.instanceCount=V;let at=new En(G,new Jn({uniforms:{t:v.t},vertexShader:dm,fragmentShader:"precision highp float;"+R,side:yi,depthTest:!1,transparent:!0,blending:Ys,blendSrc:Di,blendDst:Di}));return at.frustumCulled=!1,Tn.add(at),{p:xt,c:ct}}let vr;{let C=Ja(nt.lamps,pm,nt.lamps.length);nt.lamps.forEach((R,V)=>{C.p.setXYZ(V,R[0],R[1],R[2]),C.c.setXYZW(V,R[3],R[4],R[5],R[6])}),vr=C.c}let Zr=Ja(nt.blobs,mm,nt.blobs.length);{let C=new Lr(-66,66,66,-66,1,260);C.position.copy(I).multiplyScalar(130),C.lookAt(0,0,0),C.updateMatrixWorld(),v.shdM.value.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse);let R=new rr,V=new Jn({vertexShader:um,fragmentShader:"void main(){gl_FragColor=vec4(1);}",side:yi});R.overrideMaterial=V;let G=X.map(W=>W.parent);X.forEach(W=>R.add(W)),c.setRenderTarget(_),c.clear(),c.render(R,C),X.forEach((W,xt)=>G[xt].add(W))}let Kr=[l>>1,o>>1],wi=new jn(l,o,{type:ui,samples:i,minFilter:Pn,magFilter:Pn});wi.depthTexture=new Wi(l,o,Mi),v.Dp.value=wi.depthTexture;let Oi=y(l,o),yr=y(...Kr),Jr=y(...Kr),$r=y(...Kr),Ti=[1,2,3,4,5,6].map(C=>y(Math.max(2,l>>C),Math.max(2,o>>C))),Mr=Ti.slice(0,5).map(C=>y(C.width,C.height)),Sr=y(l>>2,o>>2),Fs=new Hs(new Uint8Array(4),1,1);Fs.needsUpdate=!0;let dl=new rr,Qr=new En(new ci(2,2));Qr.frustumCulled=!1,dl.add(Qr);let Bi=(C,R)=>new Jn({uniforms:R,vertexShader:fm,fragmentShader:C,depthTest:!1,depthWrite:!1}),Ze=C=>({value:C}),jr=v.dp,Vh=Bi(gm,{HM:v.HM,spk:v.spk,smR:v.smR,NOI:v.NOI}),$a=Bi(wm,{A:Ze(wi.texture),Dp:Ze(wi.depthTexture),px:Ze(new yt(1/l,1/o)),dp:jr,roomOn:v.roomOn}),T=Bi(Rm,{A:Ze(Jr.texture),px:Ze(new yt(2/l,2/o))}),O=Bi(Tm,{A:Ze(yr.texture),px:Ze(new yt(1/l,1/o)),R:Ze(20*o/1080)}),$=Bi(Am,{A:Ze(null),px:Ze(new yt),th:Ze(0)}),Z=Bi(Em,{A:Ze(null),B0:Ze(null),px:Ze(new yt),k:Ze(1)}),J=Bi(Cm,{A:Ze(Ti[2].texture),src:Ze(fn())}),Ut=Bi(Im,{A:Ze(wi.texture),DF:Ze($r.texture),Dp:Ze(wi.depthTexture),dp:jr,roomOn:v.roomOn,px:Ze(new yt(0,0))}),Wt=Bi(Pm,{A:Ze(Oi.texture),BL:Ze(Mr[0].texture),RY:Ze(Sr.texture),TX:Ze(Fs),NOI:v.NOI,dp:jr,t:v.t,expo:Ze(1),fade:Ze(1),txA:Ze(0),seed:Ze(0),bloomK:Ze(.1),res:Ze(new yt(l,o))}),Tt=(C,R)=>{Qr.material=C,c.setRenderTarget(R),c.render(dl,xi)},At=r,se=1e6,re={},Re=qt.length-1,Qt=4.5,Ie=C=>{C.on=C.meshes.map(G=>G.geometry.attributes.mat.array.slice()),C.lo=C.lamps.map(G=>nt.lamps[G][6]),C.ho=C.halos.map(G=>nt.halos[G][7]),C.so=C.smoke.map(G=>nt.smoke[G][3]);let R=1e9,V=G=>{G>0&&G<R&&(R=G)};C.on.forEach(G=>{for(let W=0;W<G.length;W+=4)G[W]>0&&V(G[W+1])}),C.lo.forEach(V),C.ho.forEach(V),C.base=R};function pn(C,R){C.meshes.forEach((V,G)=>{let W=V.geometry.attributes.mat,xt=C.on[G];for(let ct=0;ct<xt.length;ct+=4)if(xt[ct]>0&&xt[ct+1]>0){let at=R(xt[ct+1]);at!==void 0&&(W.array[ct+1]=at)}W.needsUpdate=!0}),C.lamps.forEach((V,G)=>{let W=R(C.lo[G]);W!==void 0&&vr.setW(V,W)}),vr.needsUpdate=!0,C.halos.forEach((V,G)=>{let W=R(C.ho[G]);W!==void 0&&(nt.halos[V][7]=W)}),C.smoke.forEach((V,G)=>{let W=R(C.so[G]);W!==void 0&&(nt.smoke[V][3]=W)})}for(let C in At)Ie(At[C]),pn(At[C],()=>se);let an=C=>{for(let R of a.list){for(let V=R.k;V<R.o.length;V+=R.n)R.a.array[V]=C(R.o[V]);R.a.needsUpdate=!0}};an(()=>se);function Qe(C,R){if(re[C]!==void 0)return!1;if(re[C]=R,C==="tree"){pn(At.tree,V=>R+V-Gn(28)),an(V=>R+V-Gn(28));for(let V in At)V!=="tree"&&pn(At[V],G=>G>=Q&&G<se?R+Qt+G-Q:void 0)}else At[C]&&pn(At[C],V=>V<Q?R+V-At[C].base:void 0);return(C==="lamp2"||C==="lamp3")&&Qe("string0",R+.3),(C==="lamp4"||C==="lamp5")&&Qe("string1",R+.3),!0}for(let C of[P.map(R=>R.o),Y,[B,Te,Rt,he,xn],we.children,tn.children,Ee.children])C.forEach(R=>{R.frustumCulled=!0});let _n=qt.slice(0,Re).map(([C,R,V,G,W,xt,ct],at)=>({i:at,x:C,z:R,ry:V,w:G,d:W,h:xt,rh:ct,c:Math.cos(V),s:Math.sin(V),y:Math.min(sn(C,R),sn(C+2,R),sn(C,R+2))-.1})),$t={x:te[0],z:te[1],ry:te[2],w:5.4,d:5.4,h:21.5,rh:0,c:Math.cos(te[2]),s:Math.sin(te[2]),y:sn(te[0],te[1])},Kn=[..._n,$t],Ge=(C,R,V)=>{let G=R-C.x,W=V-C.z;return[C.c*G-C.s*W,C.s*G+C.c*W]},cs=(C,R,V,G)=>fn(C.x+C.c*R+C.s*G,C.y+V,C.z-C.s*R+C.c*G),kn=(C,R)=>C.y+C.h+C.rh*Math.max(0,1-Math.abs(R)/(C.w/2+.6))+.6,br=C=>C>ss+1?0:7.7*Math.pow(Ui(1-(C-1.6)/(ss-1.2)),.86)+.5;function hs(C,R=.55){for(let at of Kn){let[St,bt]=Ge(at,C.x,C.z),ht=at.w/2+R+.1-Math.abs(St),Et=at.d/2+R+.1-Math.abs(bt);if(ht<=0||Et<=0)continue;let pt=kn(at,St)+R-C.y;if(pt<=0)continue;if(pt<ht&&pt<Et){C.y+=pt;continue}let ut=ht<Et?St+Math.sign(St||1)*ht:St,mt=ht<Et?bt:bt+Math.sign(bt||1)*Et,oe=cs(at,ut,0,mt);C.x=oe.x,C.z=oe.z}let V=Math.hypot(C.x,C.z),G=br(C.y)+R;if(V<G){let at=G/(V||.001);C.x=V?C.x*at:G,C.z*=at}C.y=Math.max(C.y,sn(C.x,C.z)+R+.25);let W=C.y-14,xt=Math.hypot(C.x,W,C.z),ct=56.5;if(xt>ct){let at=ct/xt;C.x*=at,C.z*=at,C.y=14+W*at}return C}let us=(C,R,V,G)=>{if(R<sn(C,V)+.28)return!0;for(let W of Kn){if(W===G)continue;let[xt,ct]=Ge(W,C,V);if(Math.abs(xt)<W.w/2+.35&&Math.abs(ct)<W.d/2+.35&&R<kn(W,xt))return!0}return G!=="tree"&&Math.hypot(C,V)<br(R)+1.3&&R<ss};function Xe(C,R,V,G){let W=Math.ceil(V/.3);for(let xt=2;xt<=W;xt++){let ct=V*xt/W;if(us(C.x+R.x*ct,C.y+R.y*ct,C.z+R.z*ct,G))return Math.max(.7,ct-.5)}return V}let vn={},cn=-1;function hn(C){if(vn[C])return vn[C];let R=_n[C],V=i0(C,R.w,R.d),G=new si;G.position.set(R.x,R.y+.62,R.z),G.rotation.y=R.ry,K.add(G);let[W,xt,ct]=[V.geo,V.left,V.right].map(bt=>k(bt,w,G,!1)),at=V.who.map(([bt,ht,Et,pt,ut,mt=0])=>{let oe=k(me[pt],w,G,!1);return oe.position.set(bt,mt,ht),oe.rotation.y=Et,oe.scale.setScalar(ut),oe.userData={ry:Et,y:mt},oe}),St=k(If(),w,G,!1);return St.geometry.attributes.mat.array.forEach((bt,ht,Et)=>{ht%4===1&&(Et[ht]=0)}),St.scale.setScalar(.085),St.position.set(...V.star),G.updateMatrixWorld(!0),vn[C]={o:G,lf:xt,rt:ct,who:at,st:St,star:fn(...V.star).applyMatrix4(G.matrixWorld),fire:fn(...V.fire||[-1,1,-1]).applyMatrix4(G.matrixWorld)}}let on=[],oi=[],ta=(C,R,V,G,W,xt,ct,at,St,bt,ht,Et=0,pt=.8)=>{on.length>2600&&on.shift(),on.push({x:C,y:R,z:V,vx:G,vy:W,vz:xt,a:0,life:ct,size:at,r:St,g:bt,b:ht,kind:Et,grav:pt,ph:Math.random()*20})},G0=(C,R=60,V=3,G=[2.6,1.7,.7])=>{for(let W=0;W<R;W++){let xt=Math.random()*6.283,ct=Math.random()*2-1,at=Math.sqrt(1-ct*ct),St=V*(.3+Math.random());ta(C.x,C.y,C.z,Math.cos(xt)*at*St,ct*St+.6,Math.sin(xt)*at*St,.7+Math.random()*1.2,.06+Math.random()*.1,...G,Math.random()<.2?1:0,1.6)}},pl=[],td=[[1,.72,.3],[1,.22,.16],[.35,1,.5],[.55,.75,1],[1,.45,.8]],k0=Array.from({length:150},(C,R)=>{let V=1-2*(R+.5)/150,G=R*2.39996,W=Math.sqrt(1-V*V);return[W*Math.cos(G),V,W*Math.sin(G),.82+fs(R)*.3,fs(R+500)]});function fs(C){let R=Math.sin(C*127.1+311.7)*43758.5453;return R-Math.floor(R)}let V0=(C,R,V)=>{pl.push({t:C+.75,p:[R.x,R.y,R.z],pal:td[V%td.length],R:8+Math.random()*3.5}),pl.length>7&&pl.shift()},H0=(()=>{let C=kr(64),R=[];for(let V=0;V<46;V++){let G=V/45,W=We(-300,330,G);R.push([W,118-14*Math.sin(G*Math.PI*5)**2+26,-118,5.2+C()*1.6,V])}for(let V=0;V<30;V++)for(let G of[-1,1])R.push([G<0?-246-C()*34:262+C()*40,We(-20,125,V/29),-100,5+C()*2,V*3+G]);return R})(),W0=[[1,.62,.24],[1,.2,.13],[1,.66,.3],[.3,.8,.42],[1,.5,.2],[.35,.55,1]],X0=Array.from({length:520},(C,R)=>[fs(R),fs(R+1e3),fs(R+2e3)]);P.forEach((C,R)=>{C.h=C.skate!==void 0?"pond":"house"+R%Re,C.dl=.3+(R/Re|0)*.35+C.ph*.3,C.turn=0,C.p=fn()});let zi={a:1.32,v:0,puff:0},Gi={p:fn(),f:fn(1,0,0),up:!1,k:0},ea={deer:0,snow:0},ed=C=>Math.atan2(Math.sin(C),Math.cos(C)),nd=C=>{let R=-.36+C*.15,V=31+2.4*Math.sin(C*.23);return fn(Math.sin(R)*31,V,-Math.cos(R)*31)},ml=new En(new qe(.12,18,14),new Sa({color:new ze(2.1,.035,.025)}));ml.position.set(0,1.045,.955),ml.visible=!1,B.add(ml);let id=fn(Pt[0],sn(...Pt)+.1,Pt[1]);function sd(C){let{t:R,dt:V,spark:G,beat:W}=C,xt=re.tree,ct=xt!==void 0&&R>xt+Qt,at=ct?R-xt-Qt:0,St=(ht,Et)=>Math.hypot(ht.x-G.x,ht.y-G.y,ht.z-G.z)<Et,bt=(ht,Et,pt)=>ht+(Et-ht)*(1-Math.exp(-V*pt));be.rotation.y=ct?.55*Math.sin(at*.8):0,be.scale.setScalar(ct?1+.55*Math.exp(-at*3)*Math.cos(at*9):.92);{ea.deer=bt(ea.deer,re.deer!==void 0&&St(we.position,11)?1:0,2.2);let ht=ea.deer,Et=(pt,ut)=>Ui(ed(Math.atan2(G.x-pt.position.x,G.z-pt.position.z)-pt.rotation.y),-1.1,1.1)*ut*.85;B.rotation.set(We(1.35,.02,ht)+Math.sin(R*1.3)*.03+.06*Math.sin(R*5)*(1-ht),Et(we,ht),0,"YXZ"),Te.rotation.set(We(.7,-.05,ht)+Math.sin(R*1.7)*.03,Et(tn,ht),.1*ht*Math.sin(R*1.1),"YXZ")}{ea.snow=bt(ea.snow,re.snowman!==void 0&&(ct||St(Ee.position,9))?1:0,3);let ht=ea.snow;Rt.rotation.set(-.12*ht,.3*Math.sin(R*1.1)*ht,.13*Math.sin(W*Math.PI/2)*ht),xn.rotation.z=We(-.35,.5+.45*Math.sin(W*Math.PI),ht),he.rotation.set(0,Math.PI,We(-.35,.5+.45*Math.sin(W*Math.PI+1.4),ht))}if(P.forEach(ht=>{let Et=re[ht.h],pt=Et===void 0?0:Ui((R-Et-ht.dl)/.55),ut=pt<=0?0:1+2.2*Math.pow(pt-1,3)+1.2*Math.pow(pt-1,2);ht.on2=pt>0,ht.o.visible=pt>0&&!(cn>=0&&Math.hypot(ht.p.x-_n[cn].x,ht.p.z-_n[cn].z)<10);let mt=ht.x,oe=ht.z,Ue=ht.ry,Oe,Ke=0,Pe=0;if(ht.skate!==void 0){let ot=R*.62+ht.ph*6.283,ft=3.9+.8*Math.sin(R*.5+ht.ph*9);mt=ei[0]+Math.sin(ot)*ft,oe=ei[1]+Math.cos(ot)*ft,Ue=ot+Math.PI/2,Pe=.2,Oe=sn(mt,oe)+.02}else{Oe=sn(mt,oe);let ot=Math.hypot(G.x-mt,G.z-oe),ft=ot<7&&G.y<9?1:0;if(ht.turn=bt(ht.turn,ft,4),Ue+=ed(Math.atan2(G.x-mt,G.z-oe)-Ue)*ht.turn,ct){let ae=W+(ht.ph<.5?0:1);Ke=Math.abs(Math.sin(ae*Math.PI/2))*.5*ht.s*Un(0,.4,at),Pe=.12*Math.sin(ae*Math.PI/2)}else Pe=.03*Math.sin(R*1.4+ht.ph*9)}ht.p.set(mt,Oe,oe),ht.ry2=Ue,ht.o.position.set(mt,Oe+Ke,oe),ht.o.rotation.set(0,Ue,Pe,"YXZ"),ht.o.scale.set(ht.s*ut,ht.s*ut*(1+.06*Math.sin(Ke*5)),ht.s*ut),nt.blobs[ht.b]=[mt,oe,.95*ht.s,.55*ut*(1-Ke*.5)]}),zi.v=bt(zi.v,re.train!==void 0?.13:0,.5),zi.a+=zi.v*V,Y.forEach((ht,Et)=>{let pt=zi.a-Et*4.35/qi-(Et?.012:0),ut=Math.sin(pt)*qi,mt=Math.cos(pt)*qi;ht.position.set(ut,sn(ut,mt)+.28+.02*Math.sin(R*9+Et)*(zi.v>.02),mt),ht.rotation.y=pt+Math.PI/2,nt.blobs[vt[Et]]=[ut,mt,2.4,.6]}),zi.v>.02&&(zi.puff-=V)<0){zi.puff=.16;let ht=zi.a+1.35/qi,Et=Math.sin(ht)*qi,pt=Math.cos(ht)*qi;oi.push({x:Et,y:sn(Et,pt)+3.4,z:pt,a:0}),oi.length>24&&oi.shift()}{let ht=ct&&at>7?Uf(0,7,at-7):0,Et=Math.max(0,at-7),pt=nd(Et),ut=nd(Et+.1);if(Gi.up=ht>0,Gi.p.copy(id).lerp(pt,ht),ht>0){let mt=fn().copy(id).lerp(ut,Uf(0,7,Et+.1));Gi.f.copy(mt).sub(Gi.p).normalize()}rt.visible=!0,rt.position.copy(Gi.p),rt.rotation.set(0,Math.atan2(-Gi.f.z,Gi.f.x),Math.asin(Ui(Gi.f.y,-1,1))*.8,"YXZ"),rt.scale.setScalar(.8),It.forEach((mt,oe)=>{mt.position.y=We(.02,-.4+.22*Math.sin(R*7+oe*.9),ht),mt.legs.forEach((Ue,Oe)=>{Ue.rotation.z=ht*((Oe<2?.9:-.7)+.75*Math.sin(R*9+oe*.7+(Oe<2?0:1.6)+Oe%2*.5))})});for(let mt=it-4;mt<it;mt++)nt.blobs[mt][3]=.4*(1-Math.min(1,ht*5));if(ht>0&&V>0)for(let mt=0;mt<3;mt++)ta(Gi.p.x+(Math.random()-.5)*2,Gi.p.y+.4+Math.random(),Gi.p.z+(Math.random()-.5)*2,0,-.3,0,2.2,.1+Math.random()*.14,2.4,1.6,.7,mt?0:1,.3)}if(nt.blobs.forEach((ht,Et)=>{Zr.p.setXYZ(Et,ht[0],ht[1],ht[2]),Zr.c.setXYZW(Et,ht[3],0,0,-10)}),Zr.p.needsUpdate=Zr.c.needsUpdate=!0,cn>=0)for(let[ht,Et]of vn[cn].who.entries())Et.rotation.y=Et.userData.ry+.1*Math.sin(R*.9+ht*2),Et.position.y=Et.userData.y+Math.abs(Math.sin(R*1.6+ht))*.025;return{lit:ct,sl:at}}let GM=fn(),q0=1,Qn=null,Qa=(C,R,V,G)=>{if(!Qn)return!1;let W=u.position,xt=Qn.c.x-W.x,ct=Qn.c.z-W.z,at=xt*xt+ct*ct||1,St=Math.sqrt(at),bt=((C-W.x)*xt+(R-W.z)*ct)/at;if(bt<-.12||bt>1-(Qn.r*.8+V)/St)return!1;let ht=Math.hypot(W.x+xt*bt-C,W.z+ct*bt-R),Et=W.y+(Qn.c.y-W.y)*Ui(bt);return ht<V+Qn.r*.62*Ui(bt+.25)&&Et-Qn.r*.5<G};function Y0(){for(let{ms:R}of ve)for(let V of R)V.hide=Math.hypot(V.p.x-u.position.x,V.p.z-u.position.z)<V.r*.42&&u.position.y<V.p.y+V.r||Qa(V.p.x,V.p.z,V.r*.36,V.p.y+V.r*.8)&&!(Qn.self==="pine"&&Math.hypot(V.p.x-Qn.c.x,V.p.z-Qn.c.z)<.1);if(cn>=0)return;Nt.forEach(([R,V,G],W)=>{let xt=Qn?.self!=="lamp"+W&&Qn?.self!==void 0&&Qa(R+Math.sin(G)*.5,V+Math.cos(G)*.5,.7,7);At["lamp"+W].meshes.forEach(ct=>{ct.visible=!xt})});let C=Qn?.self!==void 0;if(C)for(let R of P)Qn.self!==R&&R.o.visible&&Qa(R.p.x,R.p.z,.6,R.p.y+2)&&(R.o.visible=!1);Ee.visible=!(C&&Qn.self!=="snowman"&&Qa(-8.6,10.6,1.1,4)),At.stall.meshes.forEach(R=>{R.visible=!(C&&Qn.self!=="stall"&&Qa(8.9,9.2,1.7,3.6))})}function Z0(){Fe.setFromProjectionMatrix(Lt.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse)),Y0();for(let{ims:C,ms:R}of ve){let V=[0,0];for(let G of R)G.d=G.p.distanceTo(u.position);R.sort((G,W)=>G.d-W.d);for(let G of R){if(G.hide||(lt.center.copy(G.p),lt.center.y*=v.ys.value,lt.radius=G.r*v.ys.value,!Fe.intersectsSphere(lt)))continue;let W=G.d<20?0:1;C[W].setMatrixAt(V[W]++,G.m)}C.forEach((G,W)=>{G.count=V[W],G.visible=V[W]>0,G.instanceMatrix.needsUpdate=!0})}}function K0(C){cn>=0&&(vn[cn].o.visible=!1,At["house"+cn].meshes.forEach(G=>{G.visible=!0})),cn=C;let R=_n[C];if(R){let G=hn(C);G.o.visible=!0,At["house"+C].meshes.forEach(W=>{W.visible=!1})}let V=(G,W)=>!R||Math.hypot(G-R.x,W-R.z)>10.5;Nt.forEach(([G,W],xt)=>At["lamp"+xt].meshes.forEach(ct=>{ct.visible=V(G,W)})),At.string0.meshes.concat(At.string1.meshes).forEach(G=>{G.visible=!(R&&R.z>18)}),At.stall.meshes.forEach(G=>{G.visible=V(8.9,9.2)}),Ee.visible=V(-8.6,10.6),ve.forEach(({ms:G})=>G.forEach(W=>{W.near=R&&Math.hypot(W.p.x-R.x,W.p.z-R.z)<6}))}function J0(C){let{t:R,dt:V,spark:G,cam:W}=C,{lit:xt,sl:ct}=sd(C),at=cn>=0?vn[cn]:null;Qn=at?null:C.sight||null,v.t.value=R,v.spk.value.copy(G),v.eye.value.copy(W.pos);let St=Math.hypot(W.pos.x,W.pos.y-14,W.pos.z)-60.4,bt=St>0;u.position.copy(W.pos),u.up.set(0,1,0),u.lookAt(W.tgt),u.fov=W.fov,u.aspect=l/o,u.near=bt?4:at?.12:.16,u.far=bt?1500:420,u.updateProjectionMatrix(),u.updateMatrixWorld(),q0=l/o;let ht=1+.07*Math.sin(R*17)*Math.sin(R*23.7),Et=(at?2.1:2.9)*ht*C.glow*(C.shine??1);v.spkC.value.set(1,.56,.21).multiplyScalar(Et),v.smR.value.set(G.x,G.z,46,27),v.fogD.value=We(.0105,0,Un(-20,90,St)),v.roomOn.value=bt?1:0,H.visible=bt,v.snowUp.value=xt?Un(0,2,ct):.15,v.aur.value=We(.5,.95,xt?Un(0,4,ct):0)*We(1,.55,Un(20,140,St)),v.moonC.value.set(.36,.52,.92).multiplyScalar(xt?.85:1.05),v.gA.value=bt?1:0,v.wK.value=Un(12,110,St),v.ys.value=We(1,1.42,Uf(8,160,St)),N.visible=j.visible=bt,v.I.value=1,v.candleI.value=1.35,ue.reset(),gt.reset();let pt=ue.add;{let ot=W.pos.distanceTo(G),ft=C.glow,ae=Math.max(.62,ot*.012)*(1+.1*Math.sin(R*19))*(at?.36:1);ft>.01&&(pt(G.x,G.y,G.z,ae*1.7,1.25*ft,.75*ft,.3*ft,1),pt(G.x,G.y,G.z,ae*.5,4.2*ft,2.9*ft,1.4*ft,0))}if(xt){let ot=Math.exp(-ct*1.7),ft=be.position;pt(ft.x,ft.y,ft.z,4.2+11*ot+.5*Math.sin(R*2.3),1.3+2.6*ot,.8+1.6*ot,.34+.65*ot,1),pt(ft.x,ft.y,ft.z,5.5+7*ot,.5+1.2*ot,.28+.7*ot,.1+.26*ot,0)}for(let ot=on.length;ot--;){let ft=on[ot];if(ft.a+=V,ft.a>ft.life){on[ot]=on[on.length-1],on.pop();continue}let ae=Math.exp(-V*1.3);ft.vx*=ae,ft.vz*=ae,ft.vy=ft.vy*ae-ft.grav*V,ft.x+=ft.vx*V,ft.y+=ft.vy*V,ft.z+=ft.vz*V;let ge=1-ft.a/ft.life,Be=.5+.5*Math.sin(ft.a*21+ft.ph);pt(ft.x,ft.y,ft.z,ft.size*(1+ge)*(at?.5:1),ft.r*ge*Be+.1*ge,ft.g*ge*ge*Be+.06*ge,ft.b*ge*ge*Be+.03*ge,ft.kind)}for(let ot of nt.halos){let ft=Un(ot[7],ot[7]+.25,R);if(ft&&!(at&&Math.hypot(ot[0]-_n[cn].x,ot[2]-_n[cn].z)<10.5)){let ae=1+1.5*Math.exp(-(R-ot[7])*4);pt(ot[0],ot[1],ot[2],ot[3]*(.9+.1*ae),ot[4]*.52*ft*ae,ot[5]*.5*ft*ae,ot[6]*.5*ft*ae,0)}}if(re.train!==void 0){let ot=zi.a+.075,ft=Math.sin(ot)*qi,ae=Math.cos(ot)*qi;pt(ft,sn(ft,ae)+1.9,ae,1.9,.9,.68,.36,0)}if(xt&&!at)for(let ot=0;ot<90;ot++){let ft=.8+1.4*fs(ot),ae=Math.floor(R/ft+fs(ot+90)*9),ge=(R/ft+fs(ot+90)*9)%1,Be=ot*77+ae*13,mn=1-Math.sqrt(1-fs(Be)*.97),ln=fs(Be+7)*6.283,Vn=We(2,ss,mn),Hn=7.9*Math.pow(1-mn,.86)+.2,Ai=Math.sin(ge*Math.PI)**6;pt(Math.sin(ln)*Hn,Vn,Math.cos(ln)*Hn,.75,1.7*Ai,1.3*Ai,.8*Ai,1)}for(let ot of C.marks||[])pt(ot.x,ot.y,ot.z,ot.s||.5,1.5,1.05,.45,1);if(at&&at.st.visible){let ot=at.star,ft=.75+.25*Math.sin(R*3);pt(ot.x,ot.y,ot.z,.17,1.3*ft,.95*ft,.45*ft,1),at.st.rotation.y=R*1.2}let ut=[0,0,0],mt=[0,0,0],oe=.001;for(let ot of pl){let ft=R-ot.t;if(ft>-.75&&ft<0){let ge=1+ft/.75;for(let Be=0;Be<12;Be++){let mn=Ui(ge-Be*.035);pt(ot.p[0]*We(.8,1,mn),We(8,ot.p[1],1-(1-mn)**2),ot.p[2],.32*(1-Be/13),2.2*(1-Be/12),1.4*(1-Be/12),.6*(1-Be/12),0)}}if(ft<0||ft>2.9)continue;let ae=Math.exp(-ft*2.6);for(let ge=0;ge<3;ge++)ut[ge]+=We(ot.pal[ge],.62,.35)*ae*.4,mt[ge]+=ot.p[ge]*ae;oe+=ae,ft<.3&&pt(...ot.p,4*(1-ft/.3)+1.5,ot.pal[0]*4*(1-ft/.3),ot.pal[1]*4*(1-ft/.3),ot.pal[2]*4*(1-ft/.3),0);for(let ge of k0)for(let Be=0;Be<5;Be++){let mn=ft-Be*.055;if(mn<0)continue;let ln=ot.R*ge[3]*(1-Math.exp(-2.3*mn)),Vn=Ui(1-ft/(2+ge[4]*.8))*(1-Be*.19),Hn=ft>1.1?.4+.6*Math.abs(Math.sin(ft*17+ge[4]*30)):1;if(Vn<=0)continue;let Ai=Math.exp(-ft*3.2);pt(ot.p[0]+ge[0]*ln,ot.p[1]+ge[1]*ln-1.35*mn*mn,ot.p[2]+ge[2]*ln,.3*(1-Be*.12),(ot.pal[0]+Ai)*2.3*Vn*Hn,(ot.pal[1]+Ai*.8)*2.3*Vn*Hn,(ot.pal[2]+Ai*.5)*2.3*Vn*Hn,0)}}if(at){let ot=.3+.05*Math.sin(R*7.3)*Math.sin(R*11.7+1);v.flash.value.set(1*ot,.5*ot,.2*ot),v.flashP.value.copy(at.fire)}else{let ot=xt?.22+1.5*Math.exp(-ct*2):0;v.flash.value.set(ut[0]+ot,ut[1]+ot*.68,ut[2]+ot*.36),oe>.05?v.flashP.value.set(mt[0]/oe,Math.max(20,mt[1]/oe),mt[2]/oe):v.flashP.value.set(...Ba)}for(let[ot,ft]of nt.smoke.entries())if(ft[3]<R)for(let ae=0;ae<9;ae++){let Be=(ae/9*5.4+R+ot*.37)%5.4,mn=R-Be;if(mn<ft[3])continue;let ln=Be/5.4,Vn=Math.sin(Math.PI*Math.min(1,ln*1.15))*.34;gt.add(ft[0]+ln*ln*3.6+Math.sin(ot+mn)*.4*ln,ft[1]+ln*6.2,ft[2]-ln*1.2,.35+1.7*ln,We(.34,.13,ln),We(.27,.17,ln),We(.27,.3,ln),Vn)}for(let ot of oi){ot.a+=V;let ft=ot.a/2.6;ft<1&&gt.add(ot.x+ft,ot.y+3.4*ft,ot.z,.3+1.3*ft,.42,.4,.46,.5*(1-ft))}if(bt){let ot=Un(20,140,St)*(xt?1:.25);pt(0,5,0,34,.2*ot,.115*ot,.045*ot,0);let ft=Un(10,120,St);X0.forEach((ae,ge)=>{let Be=7+5*ae[1],mn=(R/Be+ae[0])%1,ln=ae[2]*6.283+mn*4.2+R*.12,Vn=58-52*mn,Hn=Math.sqrt(Math.max(0,3025-(Vn-14)**2)),Ai=Hn*(.12+.84*Math.sqrt(ae[1]))*Un(0,.16,mn),Hh=Math.sin(Math.PI*mn)*ft*(.35+.65*Math.max(0,Math.sin(R*(3+4*ae[1])+ge*2.4))**3);pt(Math.sin(ln)*Ai,Vn/v.ys.value,Math.cos(ln)*Ai,.34+.3*ae[2],2.6*Hh,1.75*Hh,.72*Hh,ge%4==0?1:0)});for(let[ae,ge,Be,mn,ln]of H0){let Vn=W0[(ln%6+6)%6],Hn=.3*(.7+.3*Math.sin(R*(.8+ln%7*.13)+ln*2.1));pt(ae,ge,Be,mn,Vn[0]*Hn*1.8,Vn[1]*Hn*1.8,Vn[2]*Hn*1.8,2)}for(let[ae,ge]of[[st[0],1],[st[1],.8]])ae.rotation.y=Math.atan2(W.pos.x-ae.position.x,W.pos.z-ae.position.z),pt(ae.position.x,ae.position.y+tt+9*ge,ae.position.z,40*ge,.3,.135,.045,0)}ue.done(),gt.done(),jt.m.visible=!at&&(!bt||St<60),jt.u.gain.value=1-Un(0,60,St);{let ot=fn().copy(W.tgt).sub(W.pos).normalize().multiplyScalar(15);jt.u.bx.value.set(W.pos.x+ot.x,W.pos.y+ot.y,W.pos.z+ot.z,0),jt.u.bs.value.set(36,26,36,.5)}if(Se.m.visible=bt,Gt.m.visible=!at,Gt.u.gain.value=We(.8,1.5,Un(0,120,St)),at){let ot=_n[cn],[ft]=Ge(ot,W.pos.x,W.pos.z);at.lf.visible=ft>-ot.w/2+.1,at.rt.visible=ft<ot.w/2-.1}Z0(),Yt(),c.setClearColor(0,0),c.setRenderTarget(g),c.clear(),c.render(Tn,xi),Tt(Vh,m),jr.value.set(u.near,u.far,W.focus,W.ap*1.15),v.tanF.value=Math.tan(u.fov*Math.PI/360),c.setRenderTarget(wi),c.clear(),u.layers.set(0),c.render(f,u),Tt($a,yr),Tt(O,Jr),Tt(T,$r),Tt(Ut,Oi),u.layers.set(1),c.render(f,u);let Ue=Oi;Ti.forEach((ot,ft)=>{$.uniforms.A.value=Ue.texture,$.uniforms.px.value.set(1/Ue.width,1/Ue.height),$.uniforms.th.value=ft==0?.8:0,Tt($,ot),Ue=ot});let Oe=Ti[5];for(let ot=4;ot>=0;ot--)Z.uniforms.A.value=Oe.texture,Z.uniforms.B0.value=Ti[ot].texture,Z.uniforms.px.value.set(1/Oe.width,1/Oe.height),Z.uniforms.k.value=1,Tt(Z,Mr[ot]),Oe=Mr[ot];let Ke=fn(...Ba).project(u),Pe=xt&&!at&&!bt&&Ke.z<1&&Math.abs(Ke.x)<1.4&&Math.abs(Ke.y)<1.4?.05+.55*Math.exp(-ct*1.6):0;return Pe>.002&&(J.uniforms.src.value.set(Ke.x*.5+.5,Ke.y*.5+.5,Pe),Tt(J,Sr)),Wt.uniforms.RY.value=Pe>.002?Sr.texture:Fs,Wt.uniforms.seed.value=C.frame,Wt.uniforms.bloomK.value=at?.07:.09,Wt.uniforms.expo.value=at?1.42:We(1.1,1,bt?1:xt?Un(0,1,ct):0),Wt.uniforms.fade.value=C.fade??1,Tt(Wt,null),{lit:xt,sl:ct}}let $0=new Uint8Array(4),Q0=()=>{c.setRenderTarget(null),h.readPixels(0,0,1,1,h.RGBA,h.UNSIGNED_BYTE,$0)};function rd(C,R,V){l=C,o=R,c.setSize(C,R,!1),wi.samples=V,wi.dispose(),wi.setSize(C,R),Oi.setSize(C,R);for(let G of[yr,Jr,$r])G.setSize(C>>1,R>>1);Ti.forEach((G,W)=>G.setSize(Math.max(2,C>>W+1),Math.max(2,R>>W+1))),Mr.forEach((G,W)=>G.setSize(Ti[W].width,Ti[W].height)),Sr.setSize(C>>2,R>>2),v.res.value.set(C,R),$a.uniforms.px.value.set(1/C,1/R),T.uniforms.px.value.set(2/C,2/R),O.uniforms.px.value.set(1/C,1/R),O.uniforms.R.value=20*Math.min(R,C*1.3)/1080,Wt.uniforms.res.value.set(C,R)}return rd(l,o,i),{K:Th,V3:fn,ground:sn,frame:J0,movers:sd,inSolid:us,finish:Q0,size:rd,wake:Qe,awake:re,enter:K0,room:hn,rooms:vn,push:hs,clear:Xe,toLocal:Ge,toWorld:cs,burst:G0,spark:ta,firework:V0,cam:u,houses:_n,towerB:$t,LAMPS:Nt,GIFTS:dn,folk:P,trees:ee,cars:Y,train:zi,sleigh:Gi,deer:we,fawn:tn,nose:ml,snowman:Ee,star:be,POND:ei,STALL:fn(8.9,sn(8.9,9.2),9.2),get inRoom(){return cn},SPIRAL:Qt,info:c.info}}var MM={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Ch=n=>440*2**((n-69)/12),s0=n=>{let t=/^([A-G])([#b]?)(\d)$/.exec(n);return 12*(+t[3]+1)+MM[t[1]]+(t[2]==="#"?1:t[2]==="b"?-1:0)},SM={C:["C3","E4","G4"],G:["G2","D4","B3"],G7:["G2","F4","B3"],F:["F2","C4","A3"],Bb:["Bb2","D4","F4"],C7:["C3","E4","Bb3"],D:["D3","F#4","A3"],D7:["D3","F#4","C4"],A:["A2","E4","C#4"],Am:["A2","E4","C4"],Em:["E3","G4","B3"],Gm:["G2","D4","Bb3"],A7:["A2","G4","C#4"]},bM={silent:[3,.74,0,"G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1 G4 1 E4 1 G4 1.5 F4 .5 D4 1 C4 3 r 3","C C C C G G7 C C F F C C F F C C G G7 C C C G7 C C"],tree:[3,.62,1,"C4 1 F4 .75 F4 .25 F4 1 G4 1 A4 .75 A4 .25 A4 1.5 A4 .5 G4 .5 A4 .5 Bb4 1 E4 1 G4 1 F4 1 C4 1 F4 .75 F4 .25 F4 1 G4 1 A4 .75 A4 .25 A4 1.5 A4 .5 G4 .5 A4 .5 Bb4 1 E4 1 G4 1 F4 1 r .5 C5 .5 C5 .5 A4 .5 D5 1.5 C5 .5 C5 .5 Bb4 .5 Bb4 1.5 Bb4 .5 Bb4 .5 G4 .5 C5 1.5 Bb4 .5 Bb4 .5 A4 .5 A4 1 C4 1 F4 .75 F4 .25 F4 1 G4 1 A4 .75 A4 .25 A4 1.5 A4 .5 G4 .5 A4 .5 Bb4 1 E4 1 G4 1 F4 1 r 1","F F C7 F F F C7 F F Gm C7 F F F C7 F"],wish:[3,.36,1,"D4 1 G4 1 G4 .5 A4 .5 G4 .5 F#4 .5 E4 1 E4 1 E4 1 A4 1 A4 .5 B4 .5 A4 .5 G4 .5 F#4 1 D4 1 D4 1 B4 1 B4 .5 C5 .5 B4 .5 A4 .5 G4 1 E4 1 D4 .5 D4 .5 E4 1 A4 1 F#4 1 G4 2 D4 1 G4 1 G4 1 G4 1 F#4 2 F#4 1 G4 1 F#4 1 E4 1 D4 2 A4 1 B4 1 A4 1 G4 1 D5 1 D4 1 D4 .5 D4 .5 E4 1 A4 1 F#4 1 G4 2 r 1","G C A D G Em D7 G G D A7 D G G D7 G"],jingle:[4,.3,0,"B4 1 B4 1 B4 2 B4 1 B4 1 B4 2 B4 1 D5 1 G4 1.5 A4 .5 B4 4 C5 1 C5 1 C5 1.5 C5 .5 C5 1 B4 1 B4 1 B4 .5 B4 .5 B4 1 A4 1 A4 1 B4 1 A4 2 D5 2 B4 1 B4 1 B4 2 B4 1 B4 1 B4 2 B4 1 D5 1 G4 1.5 A4 .5 B4 4 C5 1 C5 1 C5 1.5 C5 .5 C5 1 B4 1 B4 1 B4 .5 B4 .5 D5 1 D5 1 C5 1 A4 1 G4 4","G G G G C G A D G G G G C G D7 G"],deck:[4,.32,0,"C5 1.5 Bb4 .5 A4 1 G4 1 F4 1 G4 1 A4 1 F4 1 G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5 F4 1 E4 1 F4 2 C5 1.5 Bb4 .5 A4 1 G4 1 F4 1 G4 1 A4 1 F4 1 G4 .5 A4 .5 Bb4 .5 G4 .5 A4 1.5 G4 .5 F4 1 E4 1 F4 2 G4 1.5 A4 .5 Bb4 1 G4 1 A4 1.5 Bb4 .5 C5 1 G4 1 A4 .5 B4 .5 C5 1 D5 .5 E5 .5 F5 1 E5 1 D5 1 C5 2 C5 1.5 Bb4 .5 A4 1 G4 1 F4 1 G4 1 A4 1 F4 1 D5 .5 D5 .5 D5 .5 D5 .5 C5 1.5 Bb4 .5 A4 1 G4 1 F4 2","F F C7 F F F C7 F C7 F F C F F Bb F"]},wM=([n,t,e,i,s])=>{let r=i.split(" "),a=[],l=-e;for(let o=0;o<r.length;o+=2){let c=+r[o+1];r[o]!=="r"&&a.push([l,s0(r[o]),c]),l+=c}return{bar:n,beat:t,pick:e,notes:a,chords:s.split(" ").map(o=>SM[o].map(s0)),len:l}};function r0(){let n=null,t,e,i,s,r=!0,a=0,l=0,o=null,c=0,h=0,f=0,u=!1,d=0,x=0,y=()=>{let E=n.createBuffer(1,n.sampleRate*2,n.sampleRate),w=E.getChannelData(0);for(let L=0;L<w.length;L++)w[L]=Math.random()*2-1;return E},g;function m(){if(n){n.resume?.();return}let E=window.AudioContext||window.webkitAudioContext;if(!E)return;try{navigator.audioSession&&(navigator.audioSession.type="playback")}catch{}n=new E,n.resume?.(),t=n.createGain(),t.gain.value=r?.9:0;let w=n.createDynamicsCompressor();w.threshold.value=-10,w.ratio.value=6,t.connect(w).connect(n.destination);let L=n.sampleRate*2.6|0,U=n.createBuffer(2,L,n.sampleRate);for(let k=0;k<2;k++){let et=U.getChannelData(k);for(let nt=0;nt<L;nt++)et[nt]=(Math.random()*2-1)*(1-nt/L)**3.2}let D=n.createConvolver();D.buffer=U,e=n.createGain(),e.gain.value=.34,e.connect(D).connect(t),i=n.createGain(),i.gain.value=.5,i.connect(t),i.connect(e),s=n.createGain(),s.gain.value=.55,s.connect(t),s.connect(e),g=y();let F=n.createBufferSource(),X=n.createBiquadFilter(),K=n.createGain(),H=n.createOscillator(),tt=n.createGain();F.buffer=g,F.loop=!0,X.type="bandpass",X.frequency.value=420,X.Q.value=.8,K.gain.value=.02,H.frequency.value=.07,tt.gain.value=180,H.connect(tt).connect(X.frequency),F.connect(X).connect(K).connect(t),F.start(),H.start(),l=setInterval(b,90),I(u?"wish":"silent",1.2)}function _(E,w,L=.3,U=1.6,D=i){for(let[F,X,K]of[[1,1,1],[2.01,.32,.55],[4.02,.16,.28],[6.8,.05,.12]]){let H=n.createOscillator(),tt=n.createGain();H.frequency.value=Ch(E)*F,tt.gain.setValueAtTime(0,w),tt.gain.linearRampToValueAtTime(L*X,w+.004),tt.gain.exponentialRampToValueAtTime(4e-4,w+U*K),H.connect(tt).connect(D),H.start(w),H.stop(w+U*K+.02)}}function A(E,w,L,U){let D=n.createOscillator(),F=n.createGain();D.type="triangle",D.frequency.value=Ch(E),F.gain.setValueAtTime(0,w),F.gain.linearRampToValueAtTime(U,w+Math.min(.35,L*.4)),F.gain.linearRampToValueAtTime(0,w+L*1.15),D.connect(F).connect(i),D.start(w),D.stop(w+L*1.2)}function M(E,w,L,U,D=2,F=s,X=L){let K=n.createBufferSource(),H=n.createBiquadFilter(),tt=n.createGain();K.buffer=g,H.type="bandpass",H.Q.value=D,H.frequency.setValueAtTime(L,E),H.frequency.exponentialRampToValueAtTime(X,E+w),tt.gain.setValueAtTime(0,E),tt.gain.linearRampToValueAtTime(U,E+Math.min(.02,w*.2)),tt.gain.exponentialRampToValueAtTime(4e-4,E+w),K.connect(H).connect(tt).connect(F),K.start(E,Math.random()),K.stop(E+w+.02)}function I(E,w=1.5){o=wM(bM[E]),o.name=E,c=0,h=0,f=n.currentTime+w+o.pick*o.beat}function b(){if(!n||n.state!=="running"||!o)return;let E=o,w=n.currentTime+.35,L=E.beat;for(f+E.len*L<n.currentTime-1&&(f=n.currentTime+.3,c=0,h=0);c<E.notes.length&&f+E.notes[c][0]*L<w;){let[U,D,F]=E.notes[c++],X=f+U*L;_(D+12,X,u?.24:.26,Math.max(1.1,F*L*1.8)),x>.5&&_(D+24,X,.05,.7)}for(;h<E.chords.length&&f+h*E.bar*L<w;){let U=f+h*E.bar*L,D=E.chords[h++];if(u){_(D[0],U,.2,.8);for(let F=1;F<E.bar;F++)_(D[1],U+F*L,.055,.5),_(D[2]+12,U+F*L,.05,.5);for(let F=0;F<E.bar;F++)M(U+F*L,.09,7200,.035,5,i),M(U+(F+.5)*L,.06,8200,.018,5,i)}else{A(D[0],U,E.bar*L,.1+.05*x),x>.15&&(A(D[1],U,E.bar*L,.05*x+.02),A(D[2],U,E.bar*L,.05*x+.02));for(let F=1;F<E.bar;F++)_(D[F%2?1:2],U+F*L,.045,.9)}}if(c>=E.notes.length&&h>=E.chords.length&&f+E.len*L<w){let U=u?["wish","jingle","deck"]:["silent","tree"],D=f+E.len*L;d=(d+1)%U.length,I(U[d],0),f=D+(u?1:2.2)+o.pick*o.beat}}let p=E=>{n&&n.state==="running"&&E(n.currentTime)},v=()=>o?o.chords[Math.max(0,Math.min(o.chords.length-1,h-1))].map(E=>60+E%12):[60,64,67];return{boot:m,chord:v,get on(){return r},set(E){r=E,n&&t.gain.setTargetAtTime(E?.9:0,n.currentTime,.05)},pause(){n?.suspend?.()},resume(){n?.resume?.()},level(E){x=E},party(){u=!0,d=0,n&&I("wish",.1)},setLively(E){u=E},beat(){return n&&o&&n.state==="running"?Math.max(0,(n.currentTime-f)/o.beat):performance.now()/420},lit(E=0){p(w=>{let L=v().sort((U,D)=>U-D);[L[0]+12,L[1]+12,L[2]+12,L[0]+24].forEach((U,D)=>_(U,w+D*.075,.22,1.8,s)),M(w,.5,5200,.03,3)})},tap(){p(E=>_(v()[1]+24,E,.1,.5,s))},star(){p(E=>{[0,4,7,12,16,19,24].forEach((w,L)=>_(72+w,E+L*.06,.18,1.4,s))})},door(){p(E=>{M(E,.16,320,.5,1.2),M(E+.12,.1,200,.4,1.2)})},bell(){p(E=>{for(let w=0;w<3;w++)for(let[L,U,D]of[[45,.4,4.5],[57,.2,3],[60.2,.16,2.4],[64,.1,2],[69,.08,1.4]])_(L,E+w*1.5,U,D,s)})},whistle(){p(E=>{for(let[w,L]of[[0,.35],[.5,.8]])for(let U of[74,78,81]){let D=n.createOscillator(),F=n.createGain();D.type="triangle",D.frequency.setValueAtTime(Ch(U)*.97,E+w),D.frequency.linearRampToValueAtTime(Ch(U),E+w+.08),F.gain.setValueAtTime(0,E+w),F.gain.linearRampToValueAtTime(.09,E+w+.05),F.gain.setValueAtTime(.09,E+w+L-.08),F.gain.linearRampToValueAtTime(0,E+w+L),D.connect(F).connect(s),D.start(E+w),D.stop(E+w+L+.02)}M(E,1.3,1800,.05,1)})},swell(){p(E=>{for(let w=0;w<28;w++)_(55+[0,4,7,12,16,19,24,28,31,36][w%10]+(w/10|0)*3,E+w*.155,.1+w*.004,1.2,s);M(E,4.4,500,.09,1,s,6500)})},bang(E=.5){p(w=>{M(w,.7,120,E,.7),M(w+.02,.35,900,E*.3,.6);for(let L=0;L<9;L++)M(w+.5+Math.random()*.9,.05,4500+Math.random()*3e3,.05*E,4)})},rise(){p(E=>M(E,.7,900,.03,9,s,2600))}}}var Rh=[["The bakery","Something sweet comes out of the oven every hour.","A gingerbread house is cooling on the table. The baker has one eye on you."],["The toymaker\u2019s","The light in this window is always the last to go out.","The rocking horse is dry. The bear is waiting for a name."],["The music house","You can hear the piano from the square.","Practice before the big night. The gramophone knows the hard parts."],["The book house","Every wall inside is made of stories.","Two chairs, one fire and a cat who has read nothing at all."],["The sleepy house","Fly softly. Somebody is dreaming.","Two children pretend to be asleep. The stockings are up early, just in case."],["Grandmother\u2019s house","Red wool, green wool, and tea for anyone who knocks.","The scarf is nearly done. It\u2019s longer than the cat."],["The painter\u2019s house","Look at the paint on the doorstep.","A picture of this very village, with the lamps already lit."],["The post office","Every letter leaves tonight.","Letters to the north on the left. Letters from the north in the sack."],["The long table","There is one more chair than there are guests.","Dinner is ready. The best places are by the pudding."],["The stargazer\u2019s house","The person who saw you fall lives here.","They wrote it down: one small light, coming this way."]],Ne={tree:["The great tree","Twenty-five meters of dark branches, waiting for a light.","You climbed all the way round it. The village can see it from every window."],star:["The star","Cold brass, at the very top of the tree.","This is where the little light belongs."],gifts:["Presents under the tree","Twenty-six of them. No peeking until morning."],stall:["The cocoa stall","Five warm cups on the counter."],snowman:["The snowman","He waves when you come near."],tower:["The clock tower","The bell rings when you wake it.","Wide awake, and right on time."],lamp:["A street lamp","There are sixteen in the village."],deer:["The stag and his fawn","Come close and they look up."],pond:["The frozen pond","Wake it and the skaters come out.","The skaters are out. They\u2019ll be here all night."],train:["The night train","It goes all the way round the village."],sleigh:["The sleigh","Parked behind the clock tower. It leaves when the great tree is lit.","On its way, with a full sack."],pine:["A snowy pine","One of the trees in the forest around the village."],moon:["The moon","Full tonight."],aurora:["The northern lights","They get brighter once the tree is lit."],globe:["The snow globe","The whole village lives inside a glass globe, on a windowsill."],candle:["The candle","Burning on the windowsill, right beside the globe."],parcels:["Presents on the sill","These are for the people outside the globe."]},il=[["Ada","She saved you the last ginger biscuit."],["Bruno","He carried the ladder. Nobody thanked him."],["Clara","She counted the lamps. Sixteen, she says."],["Dov","His hat is new. Please notice his hat."],["Elin","She has been humming the same song since Monday."],["Felix","He can\u2019t feel his nose."],["Greta","She bakes. You can smell the cinnamon."],["Hugo","He wished for a train. A real one."],["Ines","She wrote a very long letter to the north."],["Jonas","He has built three snowmen. This one is the best."],["Kaya","She saw you first."],["Levi","He is not cold. He says so every minute."],["Mila","She knows what is in the blue box."],["Nils","He drives the train on Sundays."],["Orla","She sings the high part."],["Pavel","He sings the low part."],["Quinn","They tied all the ribbons."],["Rosa","She painted the shutters green, then red."],["Sami","He is saving his cocoa for later."],["Tove","She lost a mitten. It\u2019s on the fence."],["Umar","He fixed the clock with a spoon."],["Vera","She is a hundred and one, and a half."],["Willem","He came for the pudding."],["Yara","She stayed up past bedtime."],["Zeno","He tells everyone the star will light up."],["Bea","She has a snowball behind her back."],["Otto","He is looking for Tove\u2019s mitten."],["Nell","She is next on the sleigh, she hopes."],["Arlo","He practised his dance all week."],["Freya","She thinks you are a firefly."],["Milo","He thinks you are a very small moon."],["Ruth","She turned the ovens off. She thinks."],["Kit","They know every carol but one."],["Lena","She waved. Wave back."],["Timo","He skates backwards when nobody is looking."],["Isa","She has only fallen twice tonight."],["Bo","He is faster than Timo. Ask him."],["Wren","They skate in time with the bells."],["Emil","He is waiting for the dancing to start."],["Dora","She put the star up there herself, years ago."]];Rh.concat(Object.values(Ne),il).forEach(n=>n.forEach((t,e)=>{n[e]=window.$t(t)}));var Jt=n=>document.getElementById(n),Ji=Jt("view"),Lh=document.body,a0=n=>new Promise(t=>setTimeout(t,n)),In=(n,t=0,e=1)=>Math.min(e,Math.max(t,n)),Ha=(n,t,e)=>n+(t-n)*e,Dh=n=>(n=In(n),n*n*n*(n*(n*6-15)+10)),Is=24,g0=[207e4,92e4,59e4,41e4,23e4],x0=[4,2,2,0,0],Ye=r0(),_0=matchMedia("(prefers-reduced-motion:reduce)").matches,Uh={get:(n,t)=>{try{return JSON.parse(localStorage.getItem(n))??t}catch{return t}},set:(n,t)=>{try{localStorage.setItem(n,JSON.stringify(t))}catch{}}},Yi=(n,t)=>{try{if(t===void 0)return sessionStorage.getItem(n);t===null?sessionStorage.removeItem(n):sessionStorage.setItem(n,t)}catch{}},dt,le,Zi=1,Hf=!1,ls=100,$e=0,Ph=0,o0=0,Ih=16,l0=0,Xr=!1,rn={w:[],s:[],tree:0,...Uh.get("little-light-village",{})};(!Array.isArray(rn.w)||!Array.isArray(rn.s))&&(rn={w:[],s:[],tree:0});var hl=()=>Uh.set("little-light-village",rn),Ki=new Map,Oh=[],Ya=[];function TM(){let n=(o,c)=>{Ki.set(o,{id:o,yaw:0,pitch:.18,near:1.3,...c}),c.list&&Oh.push(o)};dt.houses.forEach((o,c)=>n("house"+c,{name:Rh[c][0],text:Rh[c][1],key:"house"+c,list:"Homes",house:c,at:()=>dt.toWorld(o,0,3.6,0),r:5.2,yaw:o.ry,skip:o,meshes:!0,touch:()=>{let[h,f]=dt.toLocal(o,ie.x,ie.z);return Math.hypot(Math.max(0,Math.abs(h)-o.w/2),Math.max(0,Math.abs(f)-o.d/2))<2.6&&ie.y<o.y+o.h+o.rh+2.4},box:o}));let t=dt.towerB,e=dt.snowman.position,i=dt.STALL,s=dt.POND;n("tree",{name:Ne.tree[0],text:Ne.tree[1],done:Ne.tree[2],key:"tree",list:"The square",at:()=>le(0,12.4,0),r:14.2,skip:"tree",pitch:.06,yaw:.12}),n("star",{name:Ne.star[0],text:Ne.star[1],done:Ne.star[2],needs:"tree",list:"The square",at:()=>dt.star.position,r:2.4,hit:[[()=>dt.star.position,2]],skip:"tree",pitch:.02}),n("gifts",{name:Ne.gifts[0],text:Ne.gifts[1],list:"The square",at:()=>le(1.2,1.2,7.8),r:2.1,pitch:.2,skip:"tree",hit:dt.GIFTS.map(([o,c,h])=>[()=>le(o,.5,c),h*.85])}),n("stall",{name:Ne.stall[0],text:Ne.stall[1],key:"stall",list:"The square",at:()=>le(i.x,i.y+1.7,i.z),r:2.5,yaw:Math.atan2(i.x,i.z)+.25+Math.PI,pitch:.12,hit:[[()=>le(i.x,i.y+1.2,i.z),1.9],[()=>le(i.x,i.y+2.7,i.z),1.6]],range:4}),n("snowman",{name:Ne.snowman[0],text:Ne.snowman[1],key:"snowman",list:"The square",at:()=>le(e.x,e.y+1.95,e.z),r:2.2,yaw:dt.snowman.rotation.y,pitch:.08,hit:[[()=>le(e.x,e.y+.9,e.z),1.1],[()=>le(e.x,e.y+2.4,e.z),1.2]],range:4.2}),n("tower",{name:Ne.tower[0],text:Ne.tower[1],done:Ne.tower[2],key:"tower",list:"The square",at:()=>le(t.x,t.y+11.2,t.z),r:11.6,yaw:t.ry,skip:t,meshes:!0,pitch:.04,box:t,touch:()=>Math.hypot(ie.x-t.x,ie.z-t.z)<6.4}),dt.LAMPS.forEach(([o,c,h],f)=>n("lamp"+f,{name:Ne.lamp[0],text:Ne.lamp[1],key:"lamp"+f,list:f===0?"The square":0,at:()=>le(o+Math.sin(h)*.5,dt.ground(o,c)+4.9,c+Math.cos(h)*.5),r:2.3,yaw:h+.7,pitch:-.02,hit:[[()=>le(o+Math.sin(h),dt.ground(o,c)+5.4,c+Math.cos(h)),.85],[()=>le(o,dt.ground(o,c)+3.6,c),.5],[()=>le(o,dt.ground(o,c)+1.6,c),.5]],touch:()=>Math.hypot(ie.x-o-Math.sin(h),ie.z-c-Math.cos(h))<3.1&&ie.y<10}));let r=dt.deer.position;n("deer",{name:Ne.deer[0],text:Ne.deer[1],key:"deer",list:"Further out",at:()=>le(r.x+.7,r.y+1.5,r.z-1.4),r:3.2,yaw:1.2,pitch:.14,hit:[[()=>le(r.x,r.y+1.6,r.z),1.5],[()=>le(-22.4,dt.fawn.position.y+1.1,-46.4),1.2]],range:6}),n("pond",{name:Ne.pond[0],text:Ne.pond[1],done:Ne.pond[2],key:"pond",list:"Further out",at:()=>le(s[0],dt.ground(s[0],s[1])+.7,s[1]),r:5.6,yaw:Math.atan2(s[0],s[1])-.35,pitch:.3,touch:()=>Math.hypot(ie.x-s[0],ie.z-s[1])<6.4&&ie.y<7}),n("train",{name:Ne.train[0],text:Ne.train[1],key:"train",list:"Further out",at:()=>{let o=dt.cars[1].position,c=dt.cars[2].position;return le((o.x+c.x)/2,o.y+1.7,(o.z+c.z)/2)},r:7,turn:()=>{let o=dt.cars[1].position;return Math.atan2(-o.x,-o.z)+.5},pitch:.2,yaw:0,hit:dt.cars.flatMap(o=>[-1.2,0,1.2].map(c=>[()=>le(o.position.x+Math.sin(o.rotation.y)*c,o.position.y+1.6,o.position.z+Math.cos(o.rotation.y)*c),1.3])),touch:()=>dt.cars.some(o=>o.position.distanceTo(ie)<5)}),n("sleigh",{name:Ne.sleigh[0],text:Ne.sleigh[1],done:Ne.sleigh[2],needs:"tree",list:"Further out",at:()=>{let o=dt.sleigh.p,c=dt.sleigh.f;return le(o.x+c.x*4,o.y+c.y*4+1.4,o.z+c.z*4)},r:6,turn:()=>Math.atan2(dt.sleigh.f.x,dt.sleigh.f.z)+1.9,yaw:0,pitch:.22,hit:[0,3,5.5,8,10].map(o=>[()=>{let c=dt.sleigh.p,h=dt.sleigh.f;return le(c.x+h.x*o*.8,c.y+h.y*o*.8+1.2,c.z+h.z*o*.8)},1.6])});let a=dt.trees.reduce((o,c)=>Math.hypot(c[0]+27.4,c[1]-17.5)<Math.hypot(o[0]+27.4,o[1]-17.5)?c:o);dt.trees.forEach((o,c)=>n("pine"+c,{name:Ne.pine[0],text:Ne.pine[1],list:o===a?"Further out":0,at:()=>le(o[0],dt.ground(o[0],o[1])+3.1*o[2],o[1]),r:3.7*o[2],yaw:Math.atan2(-o[0],-o[1]),pitch:.06,hit:[[1.2,1.35],[3,1.05],[4.8,.6]].map(([h,f])=>[()=>le(o[0],dt.ground(o[0],o[1])+h*o[2],o[1]),f*o[2]])})),dt.folk.forEach((o,c)=>n("folk"+c,{name:il[c%il.length][0],text:il[c%il.length][1],folk:o,at:()=>le(o.p.x,o.p.y+1.05*o.s,o.p.z),r:1.45*o.s,turn:()=>o.skate!==void 0?o.ry2:o.ry,yaw:.25,pitch:.1,hit:[[()=>le(o.p.x,o.p.y+.95*o.s,o.p.z),.8]],shown:()=>o.on2}));let l=le(-6,21,30);n("moon",{name:Ne.moon[0],text:Ne.moon[1],list:"The sky",gaze:l,yaw:-13.5*Math.PI/180,pitch:17*Math.PI/180,fov:12,fmin:6,fmax:50}),n("aurora",{name:Ne.aurora[0],text:Ne.aurora[1],list:"The sky",gaze:l,yaw:.32,pitch:.34,fov:48,fmin:24,fmax:64}),n("globe",{name:Ne.globe[0],text:Ne.globe[1],list:"Outside the glass",at:()=>le(0,6,0),r:74,yaw:.12,pitch:.12,lim:[-.8,.8,.02,.75,150,290],out:!0}),n("candle",{name:Ne.candle[0],text:Ne.candle[1],list:"Outside the glass",at:()=>le(140,-12,34),r:27,yaw:.1,pitch:.14,lim:[-.7,.8,.02,.7,62,150],out:!0}),n("parcels",{name:Ne.parcels[0],text:Ne.parcels[1],list:"Outside the glass",at:()=>le(212,-14,-30),r:36,yaw:.35,pitch:.2,lim:[-.3,.9,.05,.7,90,190],out:!0}),Ya=[...Ki.values()].filter(o=>o.key&&o.key!=="tree")}var Wa=n=>n.key?dt.awake[n.key]!==void 0:n.needs?dt.awake[n.needs]!==void 0:!0,Ns=()=>Ya.filter(Wa).length,ie,Ps,gi=null,Va=1,Bf=1,zf=0,Zn={x:0,y:0,up:0},Za=new Set,Wf=10,c0=!1,fe="title",Kt=null,bi=0,gr=-.12,qr=6.5,mi=0,pi=0,je=10,Bn=10,os=null,Ls=null,Xf=null,Bh=0,$n=null,Hr=1,v0=1,Vr=null,Yn=null,y0=0;var M0=()=>innerHeight<480?.24:.11,ai=()=>innerWidth<innerHeight,Yr=()=>ai()?62:innerHeight<480?50:46,zh=(n,t)=>le(Math.sin(n)*Math.cos(t),Math.sin(t),-Math.cos(n)*Math.cos(t)),qf=(n,t)=>le(Math.sin(n)*Math.cos(t),Math.sin(t),Math.cos(n)*Math.cos(t)),Yf=()=>ai()?54:35,Zf=(n,t=Yr())=>{let e=t*Math.PI/360,i=Math.atan(Math.tan(e)*innerWidth/innerHeight);return n/Math.sin(Math.min(e,i*1.12))*1.02},S0=n=>n.turn?n.turn():0,b0=n=>({c:n.at(),y:S0(n)+mi});function Ka(n){Yn&&(Vr={pos:Yn.pos.clone(),tgt:Yn.tgt.clone(),fov:Yn.fov,focus:Yn.focus,ap:Yn.ap},Hr=0,v0=_0?.01:n)}function AM(n){let t=Yr(),e=zh(bi,gr),i=le(ie.x,ie.y+.55,ie.z),s=e.clone().negate(),r=dt.clear(i,s,qr);Bn+=(r-Bn)*(1-Math.exp(-n*(r<Bn?14:3)));let a=i.clone().addScaledVector(s,Bn);a.y=Math.max(a.y,dt.ground(a.x,a.z)+.5);let l=Math.hypot(a.x,a.y-14,a.z);return l>57.6&&(a.multiplyScalar(1),a.x*=57.6/l,a.z*=57.6/l,a.y=14+(a.y-14)*57.6/l),{pos:a,tgt:i.addScaledVector(e,4),fov:t,focus:Bn+5,ap:.1}}function EM(n){let t=Kt;if(t.gaze){let u=zh(mi,pi);return{pos:t.gaze.clone(),tgt:t.gaze.clone().addScaledVector(u,30),fov:je,focus:200,ap:.02}}let{c:e,y:i}=b0(t),s=t.out?Yf():Yr();t.out&&ai();let r=os||e;os&&(os.k=1);let a=le(r.x,r.y,r.z),l=qf(i,pi),o=je;if(t.out)Bn=je;else{let u=dt.clear(a,l,je,t.skip);Bn+=(u-Bn)*(1-Math.exp(-n*(u<Bn?9:4))),o=Math.min(je,Math.max(Bn,t.near))}let c=a.clone().addScaledVector(l,o);t.out||(c.y=Math.max(c.y,dt.ground(c.x,c.z)+.45));let h=o*Math.tan(s*Math.PI/360)*(ai()?.3:.1),f=a.clone();if(f.y-=h,!ai()&&innerWidth>700){let u=o*M0();f.x-=Math.cos(i)*u,f.z+=Math.sin(i)*u}return{pos:c,tgt:f,fov:s,focus:o,ap:t.out?.55:.12}}function CM(n){let t=dt.houses[Kt.house],e=dt.toWorld(t,0,2.05,0),i=Ls||e;os=os||e.clone();let s=1-Math.exp(-n*5);os.lerp(i,s),Bn+=(je-Bn)*s;let r=ai()?58:42,a=qf(t.ry+mi,pi),l=os.clone().addScaledVector(a,Bn),o=Bn*Math.tan(r*Math.PI/360)*(ai()?.26:.12),c=os.clone();if(c.y-=o,!ai()&&innerWidth>700){let h=Bn*M0(),f=t.ry+mi;c.x-=Math.cos(f)*h,c.z+=Math.sin(f)*h}return l.y=Math.max(l.y,t.y+.8),{pos:l,tgt:c,fov:r,focus:Bn,ap:.06}}function w0(){let n=.1+.22*Math.sin($e*.05),t=ai()?50:47;return{pos:le(Math.sin(n)*t,13.5+Math.sin($e*.07),Math.cos(n)*t),tgt:le(0,ai()?6:10,0),fov:Yr(),focus:42,ap:.16}}function RM(){let n=$n.q,t=Dh(n/5),e=Ha(.16,-.1,Dh(n/14)),i=ai()?40:33;return{pos:le(Math.sin(e)*i,Ha(5,15,t),Math.cos(e)*i),tgt:le(0,Ha(5,ai()?13:14.5,t),0),fov:Yr()+4,focus:i-3,ap:.16}}function xr(n){fe=n,Lh.dataset.mode=n,Jt("hud").inert=n==="title"||n==="finale",Jt("card").hidden=!(n==="view"||n==="room"),n!=="room"&&dt.inRoom>=0&&dt.enter(-1),n==="fly"&&(Kt=null),Jt("chip").hidden=!0}function ol(){if(fe==="fly")return;let n=Yn?Math.atan2(Yn.tgt.x-Yn.pos.x,-(Yn.tgt.z-Yn.pos.z)):0,t=Kt?.out;Kt?.house!==void 0&&fe==="room"&&ie.copy(dt.toWorld(dt.houses[Kt.house],0,3,dt.houses[Kt.house].d/2+3)),t&&ie.set(0,6,44),Kt?.gaze&&ie.copy(Kt.gaze).add(zh(0,0).multiplyScalar(5)),dt.push(ie),Ps.set(0,0,0),gi=null,Ka(t?2.2:1.1),bi=t||Kt?.gaze?0:n,gr=-.14,Bn=3,qr=In(qr,4,9),xr("fly"),Ji.focus({preventScroll:!0})}function _r(n,t={}){let e=Ki.get(n);if(!e)return;let i=Yn?.pos,s=fe==="room";if(Kt===e&&fe==="view")return;if(Kt=e,os=null,Ls=null,gi=null,Zn.x=Zn.y=0,Jf(),s&&xr("view"),mi=e.yaw,pi=e.pitch,e.gaze)je=e.fov;else if(je=In(Zf(e.r,e.out?Yf():Yr()),e.near,e.out?e.lim[5]:40),!e.out){let a=e.at(),l=S0(e),o=-1,c=mi;for(let h of[0,.35,-.35,.7,-.7,1.1,-1.1,1.6,-1.6,2.2,-2.2,3.1]){let f=dt.clear(a,qf(l+e.yaw+h,pi),je,e.skip)-Math.abs(h)*.25;f>o+.4&&(o=f,c=e.yaw+h)}mi=c}Bn=Wf=je;let r=i&&e.at?i.distanceTo(e.at()):20;Ka(e.out||Yn&&Yn.pos.length()>80?3:In(.9+r*.018,1,2.1)),xr("view"),Gh(),Ye.tap(),t.quiet||Jt("title2").focus({preventScroll:!0})}function T0(){let n=Kt;n?.house!==void 0&&(kh(n),Ye.door(),Ka(1.3),dt.enter(n.house),fe="room",mi=0,pi=.3,je=Bn=Xa(),os=null,Ls=null,Xf=null,xr("room"),Gh())}var Xa=()=>Zf(ai()?3.55:3.3,ai()?58:42);function Kf(){let n=Kt;Ye.door(),Kt=null,fe="x",dt.enter(-1),_r(n.id)}function Gh(){let n=Kt,t=fe==="room",e=Wa(n);Jt("title2").textContent=n.name,Jt("line").textContent=t?Rh[n.house][2]+(rn.s.includes(n.house)?"":" "+window.$t("Can you find the tiny star?")):e&&n.done?n.done:n.text,Jt("go").hidden=n.house===void 0,Jt("back").hidden=t,Jt("go").textContent=window.$t(t?"Go outside":"Go inside"),Jt("hint").textContent=window.$t(t?"Drag to turn. Tap something to get closer.":n.gaze?"Drag to look around. Pinch or scroll to zoom.":"Drag to turn it. Pinch or scroll to zoom.")}function A0(n){let t=Oh,e=t.indexOf(Kt.id),i=e<0?n>0?0:t.length-1:(e+n+t.length)%t.length;_r(t[i],{quiet:!0})}function kh(n){if(!n.key||n.key==="tree"||Wa(n))return;dt.wake(n.key,ls),rn.w.push(n.key),hl();let t=n.at();dt.burst(le(ie.x,ie.y,ie.z),50,3),n.r<6&&dt.burst(t,40,n.r),Ye.lit(),n.id==="tower"&&Ye.bell(),n.id==="train"&&Ye.whistle(),navigator.vibrate?.(12),y0=$e;let e=Ns();ul(),Kt===n&&Gh(),Ye.level(In(e/Is)),rn.tree?e===Ya.length&&Ds("Every light in the village is on. Thank you.",7):e===Is?Ds("The great tree is ready. Fly to it!",6):e===1?Ds("That\u2019s it. Tap anything to look at it closely.",6):e===12&&Ds("Halfway. The village is waking up.",4)}function ul(){let n=Ns(),t=Ya.length;Jt("num").textContent=window.$t("{0} of {1} lights",...rn.tree?[n,t]:[Math.min(n,Is),Is]),Jt("meter").style.setProperty("--p",rn.tree?n/t:Math.min(1,n/Is)),Jt("goal").textContent=window.$t(rn.tree?"awake":n>=Is?"Fly to the tree!":"to wake the tree"),Jt("stars").hidden=!rn.s.length,Jt("stars").textContent=window.$t("{0} of 10 tiny stars",rn.s.length)}var Jf=()=>{Nh=0,Jt("toast").classList.remove("on")},Nh=0;function Ds(n,t=4){Jt("toast").textContent=window.$t.has(n)?window.$t(n):n,Jt("toast").classList.add("on"),Nh=$e+t}function E0(){$n={q:-.8,from:ie.clone(),shot:0,n:0},rn.tree=1,hl(),dt.wake("tree",ls+.8),Ka(1.6),Kt=null,xr("finale"),Jf(),Ye.swell(),ul()}function $f(n){Jt("merry").classList.toggle("on",n),Jt("merry").inert=!n,n&&Jt("stay").focus({preventScroll:!0})}var ll=new Oo,h0=new yt;var Qf=(n,t)=>(h0.set(n/innerWidth*2-1,1-t/innerHeight*2),ll.setFromCamera(h0,dt.cam),ll.ray),C0=(n,t,e)=>{let i=le(t.x-n.origin.x,t.y-n.origin.y,t.z-n.origin.z),s=i.dot(n.direction);if(s<.2)return 1/0;let r=i.lengthSq()-s*s,a=e+s*.012;return r<a*a?s:1/0};function IM(n,t){let e=n.origin,i=n.direction,[s,r]=dt.toLocal(t,e.x,e.z),a=t.c*i.x-t.s*i.z,l=t.s*i.x+t.c*i.z,o=0,c=1e9;for(let[h,f,u,d]of[[s,a,-t.w/2-.3,t.w/2+.3],[r,l,-t.d/2-.4,t.d/2+.4],[e.y,i.y,t.y,t.y+t.h+t.rh*.75]]){if(Math.abs(f)<1e-6){if(h<u||h>d)return 1/0;continue}let x=(u-h)/f,y=(d-h)/f;x>y&&([x,y]=[y,x]),o=Math.max(o,x),c=Math.min(c,y)}return c>o&&o>.2?o:1/0}var PM=n=>{for(let t=1;t<90;t+=.35){let e=n.origin.x+n.direction.x*t,i=n.origin.y+n.direction.y*t,s=n.origin.z+n.direction.z*t;if(i>1.4&&i<26&&Math.hypot(e,s)<7.7*Math.pow(In(1-(i-1.6)/23.8),.86)+.1)return t}return 1/0},LM=n=>{for(let t=.5;t<130;t+=.4){let e=n.origin.x+n.direction.x*t,i=n.origin.z+n.direction.z*t;if(Math.hypot(e,i)>58)return 1/0;if(n.origin.y+n.direction.y*t<dt.ground(e,i))return t}return 1/0};function R0(n,t){let e=Qf(n,t),i=null,s=1/0,r=LM(e);for(let c of Ki.values()){if(c.out||c.gaze||c.shown&&!c.shown())continue;let h=1/0;if(c.hit)for(let[f,u]of c.hit)h=Math.min(h,C0(e,f(),u));else c.box?h=IM(e,c.box):c.id==="tree"&&(h=PM(e));(c.folk||c.id==="star"||c.id==="gifts")&&(h-=.8),h<s&&(s=h,i=c)}if(i&&s<r+1.2)return{q:i,d:s};if(r<1/0){let c=e.at(r,le(0,0,0));return Math.hypot(c.x-dt.POND[0],c.z-dt.POND[1])<dt.POND[2]?{q:Ki.get("pond")}:Math.abs(Math.hypot(c.x,c.z)-37.5)<1.1&&r>12?{q:Ki.get("train")}:{p:c}}let a=e.direction,l=Math.atan2(a.x,-a.z),o=Math.asin(a.y);return Math.hypot((l+13.5*Math.PI/180)*Math.cos(o),o-17*Math.PI/180)<.09?{q:Ki.get("moon")}:{sky:e}}function DM(n,t){Qf(n,t);let e=fe==="room"?dt.rooms[Kt.house].o.children.filter(s=>s.visible):null;if(!e)return null;let i=ll.intersectObjects(e,!0)[0];return i?i.point:null}function I0(n,t){if(Bh=0,fe==="finale"||fe==="title")return;if(fe==="room"){let i=dt.rooms[Kt.house];if(i.st.visible){let r=i.star.clone().project(dt.cam),a=(r.x+1)/2*innerWidth,l=(1-r.y)/2*innerHeight;if(Math.hypot(a-n,l-t)<40)return UM(Kt.house,i)}let s=DM(n,t);if(s){if(Xf=s.clone().lerp(Yn.pos,.16),Ls&&s.distanceTo(Ls)<.8&&je<4.4)Ls=null,je=Xa();else{let r=dt.houses[Kt.house],[a,l]=dt.toLocal(r,s.x,s.z);Math.abs(a)<r.w/2&&l>-r.d/2&&(Ls=s,je=Math.min(je,ai()?4:3.6))}Ye.tap()}return}let e=R0(n,t);if(e.sky){if(rn.tree&&!Kt?.out)return FM(e.sky);if(fe==="view")return;gi=null,fe==="fly"&&e.sky.direction.y>.2&&_r("aurora");return}if(Kt?.out){if(Kt.id!=="globe")return;C0((e.p,ll.ray),le(0,14,0),58)<1/0&&ol();return}if(e.q){if(e.q.id==="deer"&&NM())return;e.q===Kt?(je=In(je*.72,Kt.near+Kt.r*.25,40),Ye.tap()):_r(e.q.id);return}e.p&&(fe==="view"&&ol(),gi=le(e.p.x,e.p.y+2,e.p.z),dt.push(gi),gi.t=$e,dt.burst(e.p,10,1,[1.4,1,.5]),Ye.tap())}var Gf=0,u0=-9;function NM(){if(Gf=$e-u0<5?Gf+1:1,u0=$e,Gf<3||dt.nose.visible)return!1;dt.nose.visible=!0,je=Wf,rn.nose=1,hl();let n=dt.nose.getWorldPosition(le(0,0,0));dt.burst(n,40,.9,[3,.4,.2]),Ye.star();let t=window.Festive,e="";try{t&&(t.found("little-light","",!0),t.on&&(e=" "+window.$t("Christmas secret {0} of {1}.",t.list().length,t.games.length)))}catch{}return Ds(window.$t("What a bright nose! Now nobody gets lost in the snow.")+e,7),!0}function FM(n){let t=n.at(46,le(0,0,0));t.y=In(t.y,26,52);let e=Math.hypot(t.x,t.z);e>34&&(t.x*=34/e,t.z*=34/e),dt.firework(ls,t,Math.random()*5|0),Ye.rise(),setTimeout(()=>Ye.bang(.4),760)}function UM(n,t){if(rn.s.includes(n))return;rn.s.push(n),hl(),t.st.visible=!1,dt.burst(t.star,70,1.3,[2.6,2,.9]),Ye.star(),ul(),Gh();let e=rn.s.length;Ds(e===10?window.$t("All ten tiny stars. Your trail is a rainbow now."):window.$t("A tiny star! {0} more to find.",10-e),5)}var mr=new Map,Fh=0,P0=0,sl=0,kf=!1;Ji.addEventListener("pointerdown",n=>{n.button>0||(Ji.setPointerCapture?.(n.pointerId),mr.set(n.pointerId,[n.clientX,n.clientY]),mr.size===1?(Fh=0,P0=performance.now(),kf=!1):(kf=!0,sl=0))});Ji.addEventListener("pointermove",n=>{let t=mr.get(n.pointerId);if(!t)return;let e=n.clientX-t[0],i=n.clientY-t[1];if(t[0]=n.clientX,t[1]=n.clientY,Bh=0,mr.size===1)Fh+=Math.hypot(e,i),Fh>7&&D0(e,i);else if(mr.size===2){let[s,r]=[...mr.values()],a=Math.hypot(s[0]-r[0],s[1]-r[1]);sl&&N0(sl/a),sl=a}});var L0=n=>{mr.delete(n.pointerId)&&(n.type==="pointerup"&&!mr.size&&!kf&&Fh<9&&performance.now()-P0<450&&I0(n.clientX,n.clientY),sl=0)};Ji.addEventListener("pointerup",L0);Ji.addEventListener("pointercancel",L0);Ji.addEventListener("wheel",n=>{n.preventDefault(),N0(Math.exp(In(n.deltaY,-120,120)*.0016))},{passive:!1});Ji.addEventListener("contextmenu",n=>n.preventDefault());function D0(n,t){let e=3.4/Math.min(innerWidth,innerHeight,700);if(fe==="fly"){bi+=n*e*-.9,gr=In(gr+t*e*.7,-1.25,.95);return}if(fe==="room"){mi=In(mi-n*e,-.72,.72),pi=In(pi+t*e*.8,.02,.95);return}if(fe==="view"){if(Kt.gaze){let i=je/46;mi-=n*e*i*.9,pi=In(pi+t*e*i*.8,-.35,1.4);return}mi-=n*e,pi=In(pi+t*e*.8,-.35,1.35),Kt.lim&&(mi=In(mi,Kt.lim[0],Kt.lim[1]),pi=In(pi,Kt.lim[2],Kt.lim[3]))}}function N0(n){Bh=0,fe==="fly"?qr=In(qr*n,1.6,16):fe==="room"?(je=In(je*n,1.5,Xa()*1.15),je>Xa()*.82&&(Ls=null)):fe==="view"&&(Kt.gaze?je=In(je*n,Kt.fmin,Kt.fmax):je=In(je*n,Kt.lim?Kt.lim[4]:Math.max(Kt.near,Kt.r*.42),Kt.lim?Kt.lim[5]:Math.max(30,Kt.r*5)))}var qa=Jt("stick"),F0=Jt("nub"),cl=null,U0=n=>{let t=qa.getBoundingClientRect(),e=t.width/2,i=(n.clientX-t.left-e)/(e*.72),s=(n.clientY-t.top-e)/(e*.72),r=Math.hypot(i,s),a=r>1?1/r:1;Zn.x=i*a,Zn.y=s*a,F0.style.translate=`${Zn.x*e*.62}px ${Zn.y*e*.62}px`};qa.addEventListener("pointerdown",n=>{cl=n.pointerId,qa.setPointerCapture(cl),gi=null,U0(n)});qa.addEventListener("pointermove",n=>{n.pointerId===cl&&U0(n)});var O0=n=>{n.pointerId===cl&&(cl=null,Zn.x=Zn.y=0,F0.style.translate="")};qa.addEventListener("pointerup",O0);qa.addEventListener("pointercancel",O0);for(let[n,t]of[["rise",1],["sink",-1]]){let e=Jt(n),i=()=>{Zn.up===t&&(Zn.up=0)};e.addEventListener("pointerdown",s=>{e.setPointerCapture(s.pointerId),Zn.up=t,gi=null}),e.addEventListener("pointerup",i),e.addEventListener("pointercancel",i),e.addEventListener("keydown",s=>{(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),Zn.up=t)}),e.addEventListener("keyup",i),e.addEventListener("blur",i)}addEventListener("keydown",n=>{if(n.metaKey||n.ctrlKey||n.altKey)return;let t=n.key.toLowerCase();if(!Jt("album").hidden){t==="escape"&&fl(!1);return}if(fe!=="title"){if(t==="escape"){fe==="room"?Kf():fe==="view"&&ol();return}/^(arrow|[wasdeq]$|shift| )/.test(t)&&!(t===" "&&n.target.closest("button,a"))&&(Za.add(t),t!=="shift"&&(n.preventDefault(),gi=null)),t==="enter"&&fe==="fly"&&!Jt("chip").hidden&&n.target===Ji&&Jt("chip").click()}});addEventListener("keyup",n=>Za.delete(n.key.toLowerCase()));addEventListener("blur",()=>{Za.clear(),Zn.x=Zn.y=Zn.up=0});function OM(n){let t=a=>Za.has(a)?1:0,e=Zn.x+t("d")-t("a"),i=-Zn.y+t("w")+t("arrowup")-t("s")-t("arrowdown"),s=Zn.up+t("e")+t(" ")-t("q"),r=t("arrowright")-t("arrowleft");if(fe==="fly"){bi+=(r*1.9+e*.85)*n;let a=Math.hypot(e,i);return a>1&&(e/=a,i/=a),[e,i,s]}return(r||i||e||s)&&D0(-(r+e)*n*260,(i+s)*n*200),[0,0,0]}function f0(n){if(fe==="room"){let l=dt.houses[Kt.house],o=$e*.5,c=Xf||dt.toWorld(l,.9*Math.sin(o),3.15+.12*Math.sin($e*1.3),.75+.5*Math.cos(o));ie.lerp(c,1-Math.exp(-n*4));return}let t=Kt;if(t.gaze){ie.lerp(t.gaze.clone().addScaledVector(zh(mi+.5,pi-.1),9),1-Math.exp(-n*2));return}if(t.out){ie.lerp(le(Math.sin($e*.4)*9,12+5*Math.sin($e*.3),Math.cos($e*.4)*9+8),1-Math.exp(-n*1.5));return}let{c:e,y:i}=b0(t),s=i+.62+.12*Math.sin($e*.7),r=t.id==="tree"?10.5:t.r*(t.house!==void 0?1.5:t.id==="tower"?.95:.82),a=le(e.x+Math.sin(s)*r,e.y+t.r*(t.id==="tree"?-.2:t.house!==void 0?.12:.42)+.15*Math.sin($e*1.4),e.z+Math.cos(s)*r);dt.push(a,.3),ie.lerp(a,1-Math.exp(-n*2.6)),t.id!=="tree"&&dt.push(ie,.2),ie.distanceTo(a)<3.2&&Hr>.55&&(kh(t),t.id==="tree"&&!rn.tree&&Ns()>=Is&&E0())}function Vf(n,[t,e,i]){let s=le(Math.sin(bi),0,-Math.cos(bi)),r=le(Math.cos(bi),0,Math.sin(bi)),a=In((gr+.14)*1.15,-1,1),l=Za.has("shift")?19:11.5,o=le(0,0,0);if(gi){let f=gi.clone().sub(ie),u=f.length(),d=Math.hypot(f.x,f.z);if(u<.7||$e-gi.t>9)gi=null;else{o.copy(f).multiplyScalar(Math.min(12,u*2.2)/u),d>7&&(o.y+=Math.max(0,dt.ground(ie.x,ie.z)+4.4-ie.y)*1.6);let x=Math.atan2(f.x,-f.z);d>5&&(bi+=Math.atan2(Math.sin(x-bi),Math.cos(x-bi))*(1-Math.exp(-n*1.4)))}}else o.addScaledVector(s,e*l*Math.cos(a*.9)).addScaledVector(r,t*l*.62),o.y+=e*l*a+i*7.5;Ps.lerp(o,1-Math.exp(-n*4.2)),ie.addScaledVector(Ps,n);let c=ie.clone();if(dt.push(ie),gi&&c.distanceTo(ie)>.02&&(ie.y+=n*3.2),Ps.lengthSq()<.05&&!_0&&(ie.y+=Math.sin($e*1.7)*n*.12),$e>1){for(let f of Ya)if(!Wa(f)&&(f.touch?f.touch():f.at().distanceTo(ie)<(f.range||4))){kh(f);break}}let h=Math.hypot(ie.x,ie.z);if(!rn.tree&&h<15&&ie.y<27)if(Ns()>=Is)$e>y0+1.8&&E0();else{if(h>11.6)return;$e>(Vf.said||0)&&(Vf.said=$e+25,Ds(window.$t("The great tree needs {0} lights. You have {1}.",Is,Ns()),4))}}var d0=0,rl=null;function BM(){if($e<d0)return;d0=$e+.2;let n=null,t=1;for(let i of Ki.keys()){let s=Ki.get(i);if(s.out||s.gaze||s.id.startsWith("pine")||s.shown&&!s.shown())continue;let r=s.at(),a=s.id==="tree"?(Math.hypot(ie.x,ie.z)-6)/7:(r.distanceTo(ie)-s.r*.6)/(s.folk?2.6:5);a<t&&(t=a,n=s)}let e=n&&fe==="fly";e&&rl!==n.id&&(rl=n.id,Jt("chipname").textContent=n.name),Jt("chip").hidden=!e,e||(rl=null)}function Wr(n){if(!Xr)return;requestAnimationFrame(Wr);let t=Ph?n-Ph:16;Ph=n;let e=Math.min(.05,t/1e3);t<1500&&(Ih+=(t-Ih)*.05,Ih>40&&$e>l0&&Zi<g0.length-1&&(Zi++,jf(),Ih=20,l0=$e+1.6)),dt.frame(B0(e))}function B0(n){$e+=n,ls+=n,o0++;let t=OM(n),e;if(fe==="title"?(ie.set(Math.sin($e*.35)*6,4.4+Math.sin($e*.8)*.8,38+Math.cos($e*.35)*5),e=w0()):fe==="fly"?(Vf(n,t),fe==="fly"&&(e=AM(n),BM())):fe==="view"?(f0(n),fe==="view"&&(e=EM(n))):fe==="room"&&(f0(n),e=CM(n)),fe==="finale"){$n.q+=n;let s=$n.q,r=dt.K,a=r.spiralU(r.B(28)+Math.max(0,s)),l=le(...r.spiral(a));s<0?ie.lerpVectors($n.from,le(...r.spiral(0)),Dh(1+s/.8)):ie.copy(l),Va=s<dt.SPIRAL?1+In(s)*.5:0,s>dt.SPIRAL&&!$n.boom&&($n.boom=1,dt.burst(dt.star.position,420,13),Ye.star(),Ye.bang(.25),setTimeout(()=>{Ye.party(),Ye.level(1)},900),$n.shot=s+1.4),$n.boom&&s>$n.shot&&($n.shot=s+.9+Math.random()*1.1,dt.firework(ls,le((Math.random()-.5)*46,38+Math.random()*9,-14-Math.random()*18),$n.n++),Ye.rise(),setTimeout(()=>Ye.bang(.3),760)),s>dt.SPIRAL+3.6&&!$n.card&&($n.card=1,$f(!0)),e=RM()}else Va+=(1-Va)*(1-Math.exp(-n*2)),rn.tree&&fe!=="room"&&$e>(Wr.fw||0)&&(Wr.fw=$e+7+Math.random()*9,Wr.fw0&&dt.firework(ls,le((Math.random()-.5)*50,38+Math.random()*9,-16-Math.random()*16),Math.random()*5|0),Wr.fw0=1);if(Hr<1){Hr=Math.min(1,Hr+n/v0);let s=Dh(Hr),r=Vr.pos.distanceTo(e.pos),a=Vr.pos.clone().lerp(e.pos,s);r>10&&r<80&&(a.y+=Math.sin(Math.PI*s)*r*.2),Yn={pos:a,tgt:Vr.tgt.clone().lerp(e.tgt,s),fov:Ha(Vr.fov,e.fov,s),focus:Ha(Vr.focus,e.focus,s),ap:Ha(Vr.ap,e.ap,s)}}else Yn=e;{let s=fe!=="view"||Kt.out?1:Kt.house!==void 0||Kt.id==="tower"?.55:Kt.r<3?.45:.8;Bf+=(s-Bf)*(1-Math.exp(-n*3))}let i=fe==="fly"?Ps.length():fe==="finale"&&$n.q>0&&$n.q<dt.SPIRAL?26:2;for(zf+=n*(14+i*9);zf>1;){zf--;let s=rn.s.length>=10,r=$e*1.7+Math.random()*.6,a=s?[1.5+1.3*Math.sin(r),1.5+1.3*Math.sin(r+2.1),1.5+1.3*Math.sin(r+4.2)]:[2.6,1.8,.8],l=fe==="room"?.35:1;Va>.3&&dt.spark(ie.x+(Math.random()-.5)*.3*l-(fe==="fly"?Ps.x*n*Math.random():0),ie.y+(Math.random()-.5)*.3*l,ie.z+(Math.random()-.5)*.3*l-(fe==="fly"?Ps.z*n*Math.random():0),(Math.random()-.5)*.8*l,(Math.random()-.3)*.6*l,(Math.random()-.5)*.8*l,.5+Math.random()*1.3,.05+Math.random()*.1,...a,Math.random()>.86?1:0,.5*l)}fe==="fly"&&!gi&&!Ps.lengthSq()&&(Bh+=n),Nh&&$e>Nh&&Jf();{let s=fe==="room"?!!Ls||je<Xa()*.72:fe==="view"&&!Kt.gaze&&je<Wf*.72;s!==c0&&(c0=s,Jt("card").classList.toggle("small",s))}return{t:ls,dt:n,spark:ie,glow:Va,shine:Bf,sight:fe==="view"&&!Kt.gaze&&!Kt.out&&Hr>.5?{c:os||Kt.at(),r:Kt.id==="tree"?6:Kt.r,self:Kt.folk||(Kt.id.startsWith("pine")?"pine":Kt.id)}:fe==="fly"?{c:ie,r:.7}:null,cam:Yn,beat:Ye.beat(),frame:o0,fade:Math.min(1,$e/1.2)}}function z0(){let n=innerWidth/innerHeight,t=Math.min(devicePixelRatio||1,3),e=Math.min(g0[Zi],innerWidth*innerHeight*t*t);return[Math.max(2,Math.round(Math.sqrt(e*n)/2)*2),Math.max(2,Math.round(Math.sqrt(e/n)/2)*2)]}function jf(){dt&&(dt.size(...z0(),x0[Zi]),Lh.dataset.size=Zi)}var p0=0;addEventListener("resize",()=>{clearTimeout(p0),p0=setTimeout(()=>{jf(),fe==="view"&&Kt&&!Kt.gaze&&(je=Math.max(je,Math.min(Zf(Kt.r,Kt.out?Yf():Yr()),Kt.lim?Kt.lim[5]:40))),fe==="room"&&!Ls&&(je=Xa())},120)});function fl(n){let t=Jt("album");if(n){let e="",i=Jt("tiles");i.textContent="";for(let[s,r]of Oh.entries()){let a=Ki.get(r);if(a.list!==e){e=a.list;let h=document.createElement("h3");h.textContent=window.$t(e),i.append(h)}let l=document.createElement("button");l.type="button",l.className="tile"+(Wa(a)?"":" dark");let o=document.createElement("i");o.style.backgroundPosition=`${s%7/6*100}% ${(s/7|0)/3*100}%`;let c=document.createElement("span");if(c.textContent=a.name,l.append(o,c),!Wa(a)){let h=document.createElement("small");h.textContent=window.$t(a.needs?"after the tree":a.id==="lamp0"?"dark":"still dark"),l.append(h)}l.onclick=()=>{fl(!1),_r(r)},i.append(l)}}t.hidden=!n,Jt("hud").inert=n,Jt("card").inert=n,n?Jt("close").focus({preventScroll:!0}):Jt("all").focus({preventScroll:!0})}Jt("chip").onclick=()=>rl&&_r(rl);Jt("back").onclick=ol;Jt("go").onclick=()=>fe==="room"?Kf():T0();Jt("next").onclick=()=>A0(1);Jt("prev").onclick=()=>A0(-1);Jt("all").onclick=()=>fl(!0);Jt("close").onclick=()=>fl(!1);Jt("album").addEventListener("click",n=>{n.target.id==="album"&&fl(!1)});Jt("sound").onclick=()=>{Ye.set(!Ye.on),Jt("sound").setAttribute("aria-pressed",!Ye.on),Jt("sound").classList.toggle("off",!Ye.on),Uh.set("little-light-sound",Ye.on)};Uh.get("little-light-sound",!0)===!1&&(Ye.set(!1),Jt("sound").classList.add("off"),Jt("sound").setAttribute("aria-pressed",!0));Jt("stay").onclick=()=>{$f(!1),ie.set(6,20,16),dt.push(ie),$n=null,Va=.3,Ka(1.6),bi=-.35,gr=-.2,Bn=6,xr("fly"),Ds("Tap the sky to launch a firework. Santa is about to leave.",7)};Jt("leave").onclick=()=>{$f(!1),$n=null,fe="x",_r("globe")};Jt("send").onclick=async()=>{let n="https://merryshelf.com"+window.$t.href("/games/little-light/");try{if(navigator.share)return await navigator.share({title:window.$t("Little Light Village"),text:window.$t("Wake a tiny Christmas village"),url:n});await navigator.clipboard.writeText(n),Jt("send").textContent=window.$t("Link copied")}catch(t){t.name!=="AbortError"&&(Jt("send").textContent=n)}};Jt("again").onclick=()=>{if(Jt("again").dataset.sure){rn={w:[],s:[],tree:0},hl(),Xr=!1,Yi("village-go","1"),location.reload();return}Jt("again").dataset.sure=1,Jt("again").textContent=window.$t("Put out every light?"),setTimeout(()=>{delete Jt("again").dataset.sure,Jt("again").textContent=window.$t("Start again")},4e3)};function al(){if(Ye.boot(),!Hf){al.asked=1,Jt("start").textContent=window.$t("Setting the scene\u2026"),Jt("start").disabled=!0;return}fe==="title"&&(ie.set(0,4.2,49),Ps.set(0,0,0),bi=0,gr=-.13,qr=ai()?7:6.5,Bn=qr,Ka(2.2),xr("fly"),ul(),Ji.focus({preventScroll:!0}),Ye.level(In(Ns()/Is)),rn.tree?(Ye.setLively(!0),Ye.party()):Ns()?Ds("Welcome back.",3):setTimeout(()=>fe==="fly"&&!Ns()&&Ds(matchMedia("(pointer:coarse)").matches?"Push the stick to fly. Get close to a lamp to light it.":"Fly with W A S D and drag to look. Get close to a lamp to light it.",8),1800))}Jt("start").onclick=al;document.addEventListener("visibilitychange",()=>{document.hidden?(Xr=!1,Ye.pause(),Yi("village-live",null)):Hf&&!Xr&&(Xr=!0,Ph=0,Ye.resume(),Yi("village-live","1"),requestAnimationFrame(Wr))});addEventListener("pagehide",()=>Yi("village-live",null));function zM(n){Jt("start").hidden=!0,Jt("sorry").hidden=!1,n&&console.warn(n)}async function m0(){try{Zi=Yi("village-live")||Yi("village-soft")?4:innerWidth*devicePixelRatio>1700&&!matchMedia("(pointer:coarse)").matches?0:1,Yi("village-live","1"),await a0(60);let[t,e]=z0();dt=Of({canvas:Ji,w:t,h:e,msaa:x0[Zi]}),le=dt.V3,ie=le(0,4,40),Ps=le(0,0,0),rn.nose&&(dt.nose.visible=!0),TM(),Ji.addEventListener("webglcontextlost",r=>{r.preventDefault(),Yi("village-soft","1"),Yi("village-go","1"),setTimeout(()=>location.reload(),400)});for(let r of rn.w)Ki.get(r)?.key&&dt.wake(r,ls-60);rn.tree&&dt.wake("tree",ls-120);for(let r of rn.s)dt.houses[r]&&(dt.room(r).st.visible=!1,dt.room(r).o.visible=!1);let i=async()=>{let r=w0(),a={t:ls,dt:.01,spark:ie,glow:1,cam:r,beat:0,frame:0,fade:1};dt.frame(a),dt.finish(),await a0(0);let l=performance.now();return dt.frame(a),dt.frame(a),dt.finish(),(performance.now()-l)/2},s=await i();for(;s>24&&Zi<4;)Zi=s>90?4:Zi+1,jf(),s=await i();Lh.dataset.size=Zi,Hf=!0,Xr=!document.hidden,xr("title"),ul(),Lh.classList.add("ready"),Xr&&requestAnimationFrame(Wr),Ns()&&!al.asked&&(Jt("start").textContent=window.$t("Carry on")),al.asked?al():Yi("village-go")&&Yi("village-go",null),location.hash==="#test"&&(window.village={get state(){return{mode:fe,cur:Kt?.id,S:ie.toArray().map(r=>+r.toFixed(1)),n:Ns(),tree:rn.tree,stars:rn.s.length,step:Zi,room:dt.inRoom,pos:Yn?.pos.toArray().map(r=>+r.toFixed(1)),t:ls}},w:dt,view:_r,fly:ol,goIn:T0,goOut:Kf,tap:I0,things:Ki,order:Oh,sim(r){let a;for(let l=0;l<r*30;l++)a=B0(1/30),dt.movers(a);dt.frame(a)},keys:Za,stick:Zn,pick:R0,aim:Qf,wakeAll(r){Ya.slice(0,r).forEach(kh)},put(r,a,l){ie.set(r,a,l)},look(r,a){bi=r,gr=a}})}catch(n){Yi("village-live",null),zM(n)}}document.readyState==="complete"?m0():addEventListener("load",m0);
