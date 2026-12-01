var ed=0,wh=1,nd=2;var Fo=1,id=2,xr=3,os=0,mn=1,Ue=2,ws=0,_r=1,Th=2,Ah=3,Eh=4,sd=5;var Ts=100,rd=101,od=102,ad=103,ld=104,cd=200,hd=201,ud=202,fd=203,Ch=204,Rh=205,dd=206,pd=207,md=208,gd=209,xd=210,_d=211,yd=212,vd=213,Md=214,Xa=0,qa=1,Ya=2,rr=3,Za=4,Ja=5,$a=6,Ka=7,Ih=0,Sd=1,bd=2,mi=0,Ph=1,Lh=2,Dh=3,Nh=4,Uh=5,Fh=6,Oh=7;var Bh=300,As=301,yr=302,Tl=303,Al=304,Qi=1e3,hi=1001,ja=1002,tn=1003,wd=1004;var Oo=1005;var Ve=1006,El=1007;var Cn=1008;var xn=1009,zh=1010,kh=1011,vr=1012,Cl=1013,jn=1014,kn=1015,Qn=1016,Rl=1017,Il=1018,Es=1020,Gh=35902,Vh=35899,Hh=1021,Wh=1022,ti=1023,Fi=1026,ki=1027,Mr=1028,Pl=1029,as=1030,Ll=1031;var Dl=1033,Bo=33776,zo=33777,ko=33778,Go=33779,Nl=35840,Ul=35841,Fl=35842,Ol=35843,Bl=36196,zl=37492,kl=37496,Gl=37488,Vl=37489,Vo=37490,Hl=37491,Wl=37808,Xl=37809,ql=37810,Yl=37811,Zl=37812,Jl=37813,$l=37814,Kl=37815,jl=37816,Ql=37817,tc=37818,ec=37819,nc=37820,ic=37821,sc=36492,rc=36494,oc=36495,ac=36283,lc=36284,Ho=36285,cc=36286;var Qr=2300,Qa=2301,Ha=2302,dh=2303,ph=2400,mh=2401,gh=2402;var Td=3200;var hc=0,Ad=1,Gi="",ke="srgb",to="srgb-linear",eo="linear",we="srgb";var Wa=7680;var Ed=519,Cd=512,Rd=513,Id=514,Xh=515,Pd=516,Ld=517,qh=518,Yh=519,Zh=35044,ei=35048;var Jh="300 es",Fn=2e3,or=2001;function M0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function S0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function no(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Dd(){let n=no("canvas");return n.style.display="block",n}var _f={},ar=null;function io(...n){let t="THREE."+n.shift();ar?ar("log",t,...n):console.log(t,...n)}function Nd(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Qt(...n){n=Nd(n);let t="THREE."+n.shift();if(ar)ar("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function ne(...n){n=Nd(n);let t="THREE."+n.shift();if(ar)ar("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Zr(...n){let t=n.join(" ");t in _f||(_f[t]=!0,Qt(...n))}function Ud(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Fd={[Xa]:Xa,[Ya]:$a,[Za]:Za,[rr]:Ja,[qa]:qa,[$a]:Ya,[Ka]:Ka,[Ja]:rr},fi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yf=1234567,Jr=Math.PI/180,lr=180/Math.PI;function Vi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function de(n,t,e){return Math.max(t,Math.min(e,n))}function $h(n,t){return(n%t+t)%t}function b0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function w0(n,t,e){return n!==t?(e-n)/(t-n):0}function $r(n,t,e){return(1-e)*n+e*t}function T0(n,t,e,i){return $r(n,t,1-Math.exp(-e*i))}function A0(n,t=1){return t-Math.abs($h(n,t*2)-t)}function E0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function C0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function R0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function I0(n,t){return n+Math.random()*(t-n)}function P0(n){return n*(.5-Math.random())}function L0(n){n!==void 0&&(yf=n);let t=yf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function D0(n){return n*Jr}function N0(n){return n*lr}function U0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function F0(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Kh(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function O0(n,t,e,i,s){let r=Math.cos,o=Math.sin,a=r(e/2),l=o(e/2),c=r((t+i)/2),h=o((t+i)/2),f=r((t-i)/2),u=o((t-i)/2),d=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,l*f,l*u,a*c);break;case"YZY":n.set(l*u,a*h,l*f,a*c);break;case"ZXZ":n.set(l*f,l*u,a*h,a*c);break;case"XZX":n.set(a*h,l*g,l*d,a*c);break;case"YXY":n.set(l*d,a*h,l*g,a*c);break;case"ZYZ":n.set(l*g,l*d,a*h,a*c);break;default:Qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function uc(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jh(n,t){if(t.constructor===Float32Array)return n;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function Qh(n,t){if(t.constructor===Float32Array)return n;let e=uc(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var ze={DEG2RAD:Jr,RAD2DEG:lr,generateUUID:Vi,clamp:de,euclideanModulo:$h,mapLinear:b0,inverseLerp:w0,lerp:$r,damp:T0,pingpong:A0,smoothstep:E0,smootherstep:C0,randInt:R0,randFloat:I0,randFloatSpread:P0,seededRandom:L0,degToRad:D0,radToDeg:N0,isPowerOfTwo:U0,ceilPowerOfTwo:F0,floorPowerOfTwo:Kh,setQuaternionFromProperEuler:O0,normalize:Qh,denormalize:jh},ru=class ru{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ru.prototype.isVector2=!0;var st=ru,hn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],h=i[s+2],f=i[s+3],u=r[o+0],d=r[o+1],g=r[o+2],v=r[o+3];if(f!==v||l!==u||c!==d||h!==g){let p=l*u+c*d+h*g+f*v;p<0&&(u=-u,d=-d,g=-g,v=-v,p=-p);let m=1-a;if(p<.9995){let x=Math.acos(p),M=Math.sin(x);m=Math.sin(m*x)/M,a=Math.sin(a*x)/M,l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+v*a}else{l=l*m+u*a,c=c*m+d*a,h=h*m+g*a,f=f*m+v*a;let x=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=x,c*=x,h*=x,f*=x}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,o){let a=i[s],l=i[s+1],c=i[s+2],h=i[s+3],f=r[o],u=r[o+1],d=r[o+2],g=r[o+3];return t[e]=a*g+h*f+l*d-c*u,t[e+1]=l*g+h*u+c*f-a*d,t[e+2]=c*g+h*d+a*u-l*f,t[e+3]=h*g-a*f-l*u-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),h=a(s/2),f=a(r/2),u=l(i/2),d=l(s/2),g=l(r/2);switch(o){case"XYZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"YXZ":this._x=u*h*f+c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"ZXY":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f-u*d*g;break;case"ZYX":this._x=u*h*f-c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f+u*d*g;break;case"YZX":this._x=u*h*f+c*d*g,this._y=c*d*f+u*h*g,this._z=c*h*g-u*d*f,this._w=c*h*f-u*d*g;break;case"XZY":this._x=u*h*f-c*d*g,this._y=c*d*f-u*h*g,this._z=c*h*g+u*d*f,this._w=c*h*f+u*d*g;break;default:Qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+a+f;if(u>0){let d=.5/Math.sqrt(u+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(o-s)*d}else if(i>a&&i>f){let d=2*Math.sqrt(1+i-a-f);this._w=(h-l)/d,this._x=.25*d,this._y=(s+o)/d,this._z=(r+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-i-f);this._w=(r-c)/d,this._x=(s+o)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+f-i-a);this._w=(o-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(de(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+o*a+s*c-r*l,this._y=s*h+o*l+r*a-i*c,this._z=r*h+o*c+i*l-s*a,this._w=o*h-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,o=t._w,a=this.dot(t);a<0&&(i=-i,s=-s,r=-r,o=-o,a=-a);let l=1-e;if(a<.9995){let c=Math.acos(a),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+o*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ou=class ou{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),h=2*(a*e-r*s),f=2*(r*i-o*e);return this.x=e+l*c+o*f-a*h,this.y=i+l*h+a*c-r*f,this.z=s+l*f+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Hc.copy(this).projectOnVector(t),this.sub(Hc)}reflect(t){return this.sub(Hc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(de(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ou.prototype.isVector3=!0;var U=ou,Hc=new U,vf=new hn,au=class au{constructor(t,e,i,s,r,o,a,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],d=i[5],g=i[8],v=s[0],p=s[3],m=s[6],x=s[1],M=s[4],y=s[7],w=s[2],A=s[5],_=s[8];return r[0]=o*v+a*x+l*w,r[3]=o*p+a*M+l*A,r[6]=o*m+a*y+l*_,r[1]=c*v+h*x+f*w,r[4]=c*p+h*M+f*A,r[7]=c*m+h*y+f*_,r[2]=u*v+d*x+g*w,r[5]=u*p+d*M+g*A,r[8]=u*m+d*y+g*_,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8];return e*o*h-e*a*c-i*r*h+i*a*l+s*r*c-s*o*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=h*o-a*c,u=a*l-h*r,d=c*r-o*l,g=e*f+i*u+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=f*v,t[1]=(s*c-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-a*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return Zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Wc.makeScale(t,e)),this}rotate(t){return Zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Wc.makeRotation(-t)),this}translate(t,e){return Zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Wc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};au.prototype.isMatrix3=!0;var re=au,Wc=new re,Mf=new re().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sf=new re().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function B0(){let n={enabled:!0,workingColorSpace:to,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===we&&(s.r=Ui(s.r),s.g=Ui(s.g),s.b=Ui(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===we&&(s.r=sr(s.r),s.g=sr(s.g),s.b=sr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Gi?eo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[o].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[to]:{primaries:t,whitePoint:i,transfer:eo,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:ke},outputColorSpaceConfig:{drawingBufferColorSpace:ke}},[ke]:{primaries:t,whitePoint:i,transfer:we,toXYZ:Mf,fromXYZ:Sf,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:ke}}}),n}var me=B0();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function sr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ks,tl=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{ks===void 0&&(ks=no("canvas")),ks.width=t.width,ks.height=t.height;let s=ks.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=ks}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=no("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Ui(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ui(e[i]/255)*255):e[i]=Ui(e[i]);return{data:e,width:t.width,height:t.height}}else return Qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},z0=0,cr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:z0++}),this.uuid=Vi(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Xc(s[o].image)):r.push(Xc(s[o]))}else r=Xc(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Xc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?tl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Qt("Texture: Unable to serialize Texture."),{})}var k0=0,qc=new U,pn=class n extends fi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=hi,s=hi,r=Ve,o=Cn,a=ti,l=xn,c=n.DEFAULT_ANISOTROPY,h=Gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:k0++}),this.uuid=Vi(),this.name="",this.source=new cr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(qc).x}get height(){return this.source.getSize(qc).y}get depth(){return this.source.getSize(qc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Bh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Qi:t.x=t.x-Math.floor(t.x);break;case hi:t.x=t.x<0?0:1;break;case ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Qi:t.y=t.y-Math.floor(t.y);break;case hi:t.y=t.y<0?0:1;break;case ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};pn.DEFAULT_IMAGE=null;pn.DEFAULT_MAPPING=Bh;pn.DEFAULT_ANISOTROPY=1;var lu=class lu{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],d=l[5],g=l[9],v=l[2],p=l[6],m=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+d+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,y=(d+1)/2,w=(m+1)/2,A=(h+u)/4,_=(f+v)/4,b=(g+p)/4;return M>y&&M>w?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=A/i,r=_/i):y>w?y<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),i=A/s,r=b/s):w<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(w),i=_/r,s=b/r),this.set(i,s,r,e),this}let x=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(u-h)*(u-h));return Math.abs(x)<.001&&(x=1),this.x=(p-g)/x,this.y=(f-v)/x,this.z=(u-h)/x,this.w=Math.acos((c+d+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=de(this.x,t.x,e.x),this.y=de(this.y,t.y,e.y),this.z=de(this.z,t.z,e.z),this.w=de(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=de(this.x,t,e),this.y=de(this.y,t,e),this.z=de(this.z,t,e),this.w=de(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(de(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};lu.prototype.isVector4=!0;var De=lu,el=class extends fi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new De(0,0,t,e),this.scissorTest=!1,this.viewport=new De(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new pn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Ve,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new cr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},wn=class extends el{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},so=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var wl=class wl{constructor(t,e,i,s,r,o,a,l,c,h,f,u,d,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,v,p)}set(t,e,i,s,r,o,a,l,c,h,f,u,d,g,v,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=h,m[10]=f,m[14]=u,m[3]=d,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new wl().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/Gs.setFromMatrixColumn(t,0).length(),r=1/Gs.setFromMatrixColumn(t,1).length(),o=1/Gs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=o*h,d=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=d+g*c,e[5]=u-v*c,e[9]=-a*l,e[2]=v-u*c,e[6]=g+d*c,e[10]=o*l}else if(t.order==="YXZ"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u+v*a,e[4]=g*a-d,e[8]=o*c,e[1]=o*f,e[5]=o*h,e[9]=-a,e[2]=d*a-g,e[6]=v+u*a,e[10]=o*l}else if(t.order==="ZXY"){let u=l*h,d=l*f,g=c*h,v=c*f;e[0]=u-v*a,e[4]=-o*f,e[8]=g+d*a,e[1]=d+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let u=o*h,d=o*f,g=a*h,v=a*f;e[0]=l*h,e[4]=g*c-d,e[8]=u*c+v,e[1]=l*f,e[5]=v*c+u,e[9]=d*c-g,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let u=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=v-u*f,e[8]=g*f+d,e[1]=f,e[5]=o*h,e[9]=-a*h,e[2]=-c*h,e[6]=d*f+g,e[10]=u-v*f}else if(t.order==="XZY"){let u=o*l,d=o*c,g=a*l,v=a*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+v,e[5]=o*h,e[9]=d*f-g,e[2]=g*f-d,e[6]=a*h,e[10]=v*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(G0,t,V0)}lookAt(t,e,i){let s=this.elements;return Mn.subVectors(t,e),Mn.lengthSq()===0&&(Mn.z=1),Mn.normalize(),Zi.crossVectors(i,Mn),Zi.lengthSq()===0&&(Math.abs(i.z)===1?Mn.x+=1e-4:Mn.z+=1e-4,Mn.normalize(),Zi.crossVectors(i,Mn)),Zi.normalize(),xa.crossVectors(Mn,Zi),s[0]=Zi.x,s[4]=xa.x,s[8]=Mn.x,s[1]=Zi.y,s[5]=xa.y,s[9]=Mn.y,s[2]=Zi.z,s[6]=xa.z,s[10]=Mn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],d=i[13],g=i[2],v=i[6],p=i[10],m=i[14],x=i[3],M=i[7],y=i[11],w=i[15],A=s[0],_=s[4],b=s[8],D=s[12],C=s[1],I=s[5],E=s[9],P=s[13],R=s[2],F=s[6],G=s[10],B=s[14],j=s[3],k=s[7],Y=s[11],$=s[15];return r[0]=o*A+a*C+l*R+c*j,r[4]=o*_+a*I+l*F+c*k,r[8]=o*b+a*E+l*G+c*Y,r[12]=o*D+a*P+l*B+c*$,r[1]=h*A+f*C+u*R+d*j,r[5]=h*_+f*I+u*F+d*k,r[9]=h*b+f*E+u*G+d*Y,r[13]=h*D+f*P+u*B+d*$,r[2]=g*A+v*C+p*R+m*j,r[6]=g*_+v*I+p*F+m*k,r[10]=g*b+v*E+p*G+m*Y,r[14]=g*D+v*P+p*B+m*$,r[3]=x*A+M*C+y*R+w*j,r[7]=x*_+M*I+y*F+w*k,r[11]=x*b+M*E+y*G+w*Y,r[15]=x*D+M*P+y*B+w*$,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],d=t[14],g=t[3],v=t[7],p=t[11],m=t[15],x=l*d-c*u,M=a*d-c*f,y=a*u-l*f,w=o*d-c*h,A=o*u-l*h,_=o*f-a*h;return e*(v*x-p*M+m*y)-i*(g*x-p*w+m*A)+s*(g*M-v*w+m*_)-r*(g*y-v*A+p*_)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],o=t[5],a=t[9],l=t[2],c=t[6],h=t[10];return e*(o*h-a*c)-i*(r*h-a*l)+s*(r*c-o*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],d=t[11],g=t[12],v=t[13],p=t[14],m=t[15],x=e*a-i*o,M=e*l-s*o,y=e*c-r*o,w=i*l-s*a,A=i*c-r*a,_=s*c-r*l,b=h*v-f*g,D=h*p-u*g,C=h*m-d*g,I=f*p-u*v,E=f*m-d*v,P=u*m-d*p,R=x*P-M*E+y*I+w*C-A*D+_*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let F=1/R;return t[0]=(a*P-l*E+c*I)*F,t[1]=(s*E-i*P-r*I)*F,t[2]=(v*_-p*A+m*w)*F,t[3]=(u*A-f*_-d*w)*F,t[4]=(l*C-o*P-c*D)*F,t[5]=(e*P-s*C+r*D)*F,t[6]=(p*y-g*_-m*M)*F,t[7]=(h*_-u*y+d*M)*F,t[8]=(o*E-a*C+c*b)*F,t[9]=(i*C-e*E-r*b)*F,t[10]=(g*A-v*y+m*x)*F,t[11]=(f*y-h*A-d*x)*F,t[12]=(a*D-o*I-l*b)*F,t[13]=(e*I-i*D+s*b)*F,t[14]=(v*M-g*w-p*x)*F,t[15]=(h*w-f*M+u*x)*F,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,h=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,h*a+i,h*l-s*o,0,c*l-s*a,h*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,h=o+o,f=a+a,u=r*c,d=r*h,g=r*f,v=o*h,p=o*f,m=a*f,x=l*c,M=l*h,y=l*f,w=i.x,A=i.y,_=i.z;return s[0]=(1-(v+m))*w,s[1]=(d+y)*w,s[2]=(g-M)*w,s[3]=0,s[4]=(d-y)*A,s[5]=(1-(u+m))*A,s[6]=(p+x)*A,s[7]=0,s[8]=(g+M)*_,s[9]=(p-x)*_,s[10]=(1-(u+v))*_,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let o=Gs.set(s[0],s[1],s[2]).length(),a=Gs.set(s[4],s[5],s[6]).length(),l=Gs.set(s[8],s[9],s[10]).length();r<0&&(o=-o),Xn.copy(this);let c=1/o,h=1/a,f=1/l;return Xn.elements[0]*=c,Xn.elements[1]*=c,Xn.elements[2]*=c,Xn.elements[4]*=h,Xn.elements[5]*=h,Xn.elements[6]*=h,Xn.elements[8]*=f,Xn.elements[9]*=f,Xn.elements[10]*=f,e.setFromRotationMatrix(Xn),i.x=o,i.y=a,i.z=l,this}makePerspective(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2*r/(e-t),f=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),g,v;if(l)g=r/(o-r),v=o*r/(o-r);else if(a===Fn)g=-(o+r)/(o-r),v=-2*o*r/(o-r);else if(a===or)g=-o/(o-r),v=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=Fn,l=!1){let c=this.elements,h=2/(e-t),f=2/(i-s),u=-(e+t)/(e-t),d=-(i+s)/(i-s),g,v;if(l)g=1/(o-r),v=o/(o-r);else if(a===Fn)g=-2/(o-r),v=-(o+r)/(o-r);else if(a===or)g=-1/(o-r),v=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};wl.prototype.isMatrix4=!0;var ge=wl,Gs=new U,Xn=new ge,G0=new U(0,0,0),V0=new U(1,1,1),Zi=new U,xa=new U,Mn=new U,bf=new ge,wf=new hn,Jn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],h=s[9],f=s[2],u=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(de(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-de(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(de(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-de(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(de(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-de(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:Qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return bf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return wf.setFromEuler(this),this.setFromQuaternion(wf,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Jn.DEFAULT_ORDER="XYZ";var hr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},H0=0,Tf=new U,Vs=new hn,Ri=new ge,_a=new U,Br=new U,W0=new U,X0=new hn,Af=new U(1,0,0),Ef=new U(0,1,0),Cf=new U(0,0,1),Rf={type:"added"},q0={type:"removed"},Hs={type:"childadded",child:null},Yc={type:"childremoved",child:null},ve=class n extends fi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:H0++}),this.uuid=Vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new U,e=new Jn,i=new hn,s=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new re}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(t,e){return Vs.setFromAxisAngle(t,e),this.quaternion.premultiply(Vs),this}rotateX(t){return this.rotateOnAxis(Af,t)}rotateY(t){return this.rotateOnAxis(Ef,t)}rotateZ(t){return this.rotateOnAxis(Cf,t)}translateOnAxis(t,e){return Tf.copy(t).applyQuaternion(this.quaternion),this.position.add(Tf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Af,t)}translateY(t){return this.translateOnAxis(Ef,t)}translateZ(t){return this.translateOnAxis(Cf,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ri.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?_a.copy(t):_a.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Br.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ri.lookAt(Br,_a,this.up):Ri.lookAt(_a,Br,this.up),this.quaternion.setFromRotationMatrix(Ri),s&&(Ri.extractRotation(s.matrixWorld),Vs.setFromRotationMatrix(Ri),this.quaternion.premultiply(Vs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(ne("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Rf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null):ne("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(q0),Yc.child=t,this.dispatchEvent(Yc),Yc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ri.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ri.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ri),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Rf),Hs.child=t,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,t,W0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Br,X0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let o=0,a=r.length;o<a;o++)r[o].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(a=>({...a})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),h=o(t.images),f=o(t.shapes),u=o(t.skeletons),d=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){let l=[];for(let c in a){let h=a[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};ve.DEFAULT_UP=new U(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Gt=class extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}},Y0={type:"move"},ur=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Gt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Gt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Gt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let p=e.getJointPose(v,i),m=this._getHandJoint(c,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),d=.02,g=.005;c.inputState.pinching&&u>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Y0)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Gt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Od={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ji={h:0,s:0,l:0},ya={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,me.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=me.workingColorSpace){return this.r=t,this.g=e,this.b=i,me.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=me.workingColorSpace){if(t=$h(t,1),e=de(e,0,1),i=de(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Zc(o,r,t+1/3),this.g=Zc(o,r,t),this.b=Zc(o,r,t-1/3)}return me.colorSpaceToWorking(this,s),this}setStyle(t,e=ke){function i(r){r!==void 0&&parseFloat(r)<1&&Qt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Qt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);Qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ke){let i=Od[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}copyLinearToSRGB(t){return this.r=sr(t.r),this.g=sr(t.g),this.b=sr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ke){return me.workingToColorSpace(cn.copy(this),t),Math.round(de(cn.r*255,0,255))*65536+Math.round(de(cn.g*255,0,255))*256+Math.round(de(cn.b*255,0,255))}getHexString(t=ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=me.workingColorSpace){me.workingToColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,o=Math.max(i,s,r),a=Math.min(i,s,r),l,c,h=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=h<=.5?f/(o+a):f/(2-o-a),o){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=me.workingColorSpace){return me.workingToColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=ke){me.workingToColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ji),this.setHSL(Ji.h+t,Ji.s+e,Ji.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ji),t.getHSL(ya);let i=$r(Ji.h,ya.h,e),s=$r(Ji.s,ya.s,e),r=$r(Ji.l,ya.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Yt;Yt.NAMES=Od;var ro=class n{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Yt(t),this.density=e}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oo=class extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jn,this.environmentIntensity=1,this.environmentRotation=new Jn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},qn=new U,Ii=new U,Jc=new U,Pi=new U,Ws=new U,Xs=new U,If=new U,$c=new U,Kc=new U,jc=new U,Qc=new De,th=new De,eh=new De,Ni=class n{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),qn.subVectors(t,e),s.cross(qn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){qn.subVectors(s,e),Ii.subVectors(i,e),Jc.subVectors(t,e);let o=qn.dot(qn),a=qn.dot(Ii),l=qn.dot(Jc),c=Ii.dot(Ii),h=Ii.dot(Jc),f=o*c-a*a;if(f===0)return r.set(0,0,0),null;let u=1/f,d=(c*l-a*h)*u,g=(o*h-a*l)*u;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Pi)===null?!1:Pi.x>=0&&Pi.y>=0&&Pi.x+Pi.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,Pi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Pi.x),l.addScaledVector(o,Pi.y),l.addScaledVector(a,Pi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,o){return Qc.setScalar(0),th.setScalar(0),eh.setScalar(0),Qc.fromBufferAttribute(t,e),th.fromBufferAttribute(t,i),eh.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Qc,r.x),o.addScaledVector(th,r.y),o.addScaledVector(eh,r.z),o}static isFrontFacing(t,e,i,s){return qn.subVectors(i,e),Ii.subVectors(t,e),qn.cross(Ii).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return qn.subVectors(this.c,this.b),Ii.subVectors(this.a,this.b),qn.cross(Ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,o,a;Ws.subVectors(s,i),Xs.subVectors(r,i),$c.subVectors(t,i);let l=Ws.dot($c),c=Xs.dot($c);if(l<=0&&c<=0)return e.copy(i);Kc.subVectors(t,s);let h=Ws.dot(Kc),f=Xs.dot(Kc);if(h>=0&&f<=h)return e.copy(s);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return o=l/(l-h),e.copy(i).addScaledVector(Ws,o);jc.subVectors(t,r);let d=Ws.dot(jc),g=Xs.dot(jc);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),e.copy(i).addScaledVector(Xs,a);let p=h*g-d*f;if(p<=0&&f-h>=0&&d-g>=0)return If.subVectors(r,s),a=(f-h)/(f-h+(d-g)),e.copy(s).addScaledVector(If,a);let m=1/(p+v+u);return o=v*m,a=u*m,e.copy(i).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},di=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Yn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Yn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Yn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yn):Yn.fromBufferAttribute(r,o),Yn.applyMatrix4(t.matrixWorld),this.expandByPoint(Yn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),va.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),va.copy(i.boundingBox)),va.applyMatrix4(t.matrixWorld),this.union(va)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yn),Yn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zr),Ma.subVectors(this.max,zr),qs.subVectors(t.a,zr),Ys.subVectors(t.b,zr),Zs.subVectors(t.c,zr),$i.subVectors(Ys,qs),Ki.subVectors(Zs,Ys),ps.subVectors(qs,Zs);let e=[0,-$i.z,$i.y,0,-Ki.z,Ki.y,0,-ps.z,ps.y,$i.z,0,-$i.x,Ki.z,0,-Ki.x,ps.z,0,-ps.x,-$i.y,$i.x,0,-Ki.y,Ki.x,0,-ps.y,ps.x,0];return!nh(e,qs,Ys,Zs,Ma)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,qs,Ys,Zs,Ma))?!1:(Sa.crossVectors($i,Ki),e=[Sa.x,Sa.y,Sa.z],nh(e,qs,Ys,Zs,Ma))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Li[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Li[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Li[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Li[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Li[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Li[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Li[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Li[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Li),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Li=[new U,new U,new U,new U,new U,new U,new U,new U],Yn=new U,va=new di,qs=new U,Ys=new U,Zs=new U,$i=new U,Ki=new U,ps=new U,zr=new U,Ma=new U,Sa=new U,ms=new U;function nh(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ms.fromArray(n,r);let a=s.x*Math.abs(ms.x)+s.y*Math.abs(ms.y)+s.z*Math.abs(ms.z),l=t.dot(ms),c=e.dot(ms),h=i.dot(ms);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>a)return!1}return!0}var He=new U,ba=new st,Z0=0,Ge=class extends fi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Z0++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Zh,this.updateRanges=[],this.gpuType=kn,this.version=0,this._normalizationScale=t!==void 0?uc(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ba.fromBufferAttribute(this,e),ba.applyMatrix3(t),this.setXY(e,ba.x,ba.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qh(t,this.array)}};var ao=class extends Ge{constructor(t,e,i){super(new Uint8Array(t),e,i)}};var lo=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var co=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ht=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},J0=new di,kr=new U,ih=new U,ts=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):J0.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;kr.subVectors(t,this.center);let e=kr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(kr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ih.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(kr.copy(t.center).add(ih)),this.expandByPoint(kr.copy(t.center).sub(ih))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},$0=0,Un=new ge,sh=new ve,Js=new U,Sn=new di,Gr=new di,Qe=new U,xe=class n extends fi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$0++}),this.uuid=Vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M0(t)?co:lo)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Un.makeRotationFromQuaternion(t),this.applyMatrix4(Un),this}rotateX(t){return Un.makeRotationX(t),this.applyMatrix4(Un),this}rotateY(t){return Un.makeRotationY(t),this.applyMatrix4(Un),this}rotateZ(t){return Un.makeRotationZ(t),this.applyMatrix4(Un),this}translate(t,e,i){return Un.makeTranslation(t,e,i),this.applyMatrix4(Un),this}scale(t,e,i){return Un.makeScale(t,e,i),this.applyMatrix4(Un),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ht(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Sn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Sn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Sn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Sn.min),this.boundingBox.expandByPoint(Sn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&ne('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ts);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){ne("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Sn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Gr.setFromBufferAttribute(a),this.morphTargetsRelative?(Qe.addVectors(Sn.min,Gr.min),Sn.expandByPoint(Qe),Qe.addVectors(Sn.max,Gr.max),Sn.expandByPoint(Qe)):(Sn.expandByPoint(Gr.min),Sn.expandByPoint(Gr.max))}Sn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],l=this.morphTargetsRelative;for(let c=0,h=a.count;c<h;c++)Qe.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),Qe.add(Js)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&ne('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){ne("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==i.count)&&(o=new Ge(new Float32Array(4*i.count),4),this.setAttribute("tangent",o));let a=[],l=[],c=new Uint8Array(i.count);for(let D=0;D<i.count;D++)a[D]=new U,l[D]=new U;let h=new U,f=new U,u=new U,d=new st,g=new st,v=new st,p=new U,m=new U;function x(D,C,I){c[D]=c[C]=c[I]=1,h.fromBufferAttribute(i,D),f.fromBufferAttribute(i,C),u.fromBufferAttribute(i,I),d.fromBufferAttribute(r,D),g.fromBufferAttribute(r,C),v.fromBufferAttribute(r,I),f.sub(h),u.sub(h),g.sub(d),v.sub(d);let E=1/(g.x*v.y-v.x*g.y);isFinite(E)&&(p.copy(f).multiplyScalar(v.y).addScaledVector(u,-g.y).multiplyScalar(E),m.copy(u).multiplyScalar(g.x).addScaledVector(f,-v.x).multiplyScalar(E),a[D].add(p),a[C].add(p),a[I].add(p),l[D].add(m),l[C].add(m),l[I].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let D=0,C=M.length;D<C;++D){let I=M[D],E=I.start,P=I.count;for(let R=E,F=E+P;R<F;R+=3)x(t.getX(R+0),t.getX(R+1),t.getX(R+2))}let y=new U,w=new U,A=new U,_=new U;function b(D){A.fromBufferAttribute(s,D),_.copy(A);let C=a[D];y.copy(C),y.sub(A.multiplyScalar(A.dot(C))).normalize(),w.crossVectors(_,C);let E=w.dot(l[D])<0?-1:1;o.setXYZW(D,y.x,y.y,y.z,E)}for(let D=0,C=i.count;D<C;++D)c[D]&&b(D);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,d=i.count;u<d;u++)i.setXYZ(u,0,0,0);let s=new U,r=new U,o=new U,a=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,d=t.count;u<d;u+=3){let g=t.getX(u+0),v=t.getX(u+1),p=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,p),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(h),l.add(h),c.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let u=0,d=e.count;u<d;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),f.subVectors(s,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(a,l){let c=a.array,h=a.itemSize,f=a.normalized,u=new c.constructor(l.length*h),d=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?d=l[v]*a.data.stride+a.offset:d=l[v]*h;for(let m=0;m<h;m++)u[g++]=c[d++]}return new Ge(u,h,f)}if(this.index===null)return Qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let a in s){let l=s[a],c=t(l,i);e.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let h=0,f=c.length;h<f;h++){let u=c[h],d=t(u,i);l.push(d)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let d=c[f];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,d=f.length;u<d;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ho=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Zh,this.updateRanges=[],this.version=0,this.uuid=Vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Pf(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Pf(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=Vi()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var dn=new U,fr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?uc(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){io("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new Ge(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){io("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):jh(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Qh(t,this.data.array)}},rh=new U,K0=new U,j0=new re,Zn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=rh.subVectors(i,e).cross(K0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(rh),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(s,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||j0.getNormalMatrix(t),s=this.coplanarPoint(rh).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Q0=0,Oi=class extends fi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q0++}),this.uuid=Vi(),this.name="",this.type="Material",this.blending=_r,this.side=os,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ch,this.blendDst=Rh,this.blendEquation=Ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=rr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Wa,this.stencilZFail=Wa,this.stencilZPass=Wa,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Qt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Yt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Zn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new st().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new st().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},es=class extends Oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},$s,Vr=new U,Ks=new U,js=new U,Qs=new st,Hr=new st,Bd=new ge,wa=new U,Wr=new U,Ta=new U,Lf=new st,oh=new st,Df=new st,_s=class extends ve{constructor(t=new es){if(super(),this.isSprite=!0,this.type="Sprite",$s===void 0){$s=new xe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new ho(e,5);$s.setIndex([0,1,2,0,2,3]),$s.setAttribute("position",new fr(i,3,0,!1)),$s.setAttribute("uv",new fr(i,2,3,!1))}this.geometry=$s,this.material=t,this.center=new st(.5,.5),this.count=1}intersectsFrustum(t){return t.intersectsSprite(this)}raycast(t,e){t.camera===null&&ne('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Bd.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let o=this.center;Aa(wa.set(-.5,-.5,0),js,o,Ks,s,r),Aa(Wr.set(.5,-.5,0),js,o,Ks,s,r),Aa(Ta.set(.5,.5,0),js,o,Ks,s,r),Lf.set(0,0),oh.set(1,0),Df.set(1,1);let a=t.ray.intersectTriangle(wa,Wr,Ta,!1,Vr);if(a===null&&(Aa(Wr.set(-.5,.5,0),js,o,Ks,s,r),oh.set(0,1),a=t.ray.intersectTriangle(wa,Ta,Wr,!1,Vr),a===null))return;let l=t.ray.origin.distanceTo(Vr);l<t.near||l>t.far||e.push({distance:l,point:Vr.clone(),uv:Ni.getInterpolation(Vr,wa,Wr,Ta,Lf,oh,Df,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}toJSON(t){let e=super.toJSON(t);return e.object.center=this.center.toArray(),e}};function Aa(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Hr.x=r*Qs.x-s*Qs.y,Hr.y=s*Qs.x+r*Qs.y):Hr.copy(Qs),n.copy(t),n.x+=Hr.x,n.y+=Hr.y,n.applyMatrix4(Bd)}var Di=new U,ah=new U,Ea=new U,Ca=new U,uo=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Di)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Di.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Di.copy(this.origin).addScaledVector(this.direction,e),Di.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ah.copy(t).add(e).multiplyScalar(.5),Ea.copy(e).sub(t).normalize(),Ca.copy(this.origin).sub(ah);let r=t.distanceTo(e)*.5,o=-this.direction.dot(Ea),a=Ca.dot(this.direction),l=-Ca.dot(Ea),c=Ca.lengthSq(),h=Math.abs(1-o*o),f,u,d,g;if(h>0)if(f=o*l-a,u=o*a-l,g=r*h,f>=0)if(u>=-g)if(u<=g){let v=1/h;f*=v,u*=v,d=f*(f+o*u+2*a)+u*(o*f+u+2*l)+c}else u=r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;else u<=-g?(f=Math.max(0,-(-o*r+a)),u=f>0?-r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c):u<=g?(f=0,u=Math.min(Math.max(-r,-l),r),d=u*(u+2*l)+c):(f=Math.max(0,-(o*r+a)),u=f>0?r:Math.min(Math.max(-r,-l),r),d=-f*f+u*(u+2*l)+c);else u=o>0?-r:r,f=Math.max(0,-(o*u+a)),d=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(ah).addScaledVector(Ea,u),d}intersectSphere(t,e){if(t.radius<0)return null;Di.subVectors(t.center,this.origin);let i=Di.dot(this.direction),s=Di.dot(Di)-i*i,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(a=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Di)!==null}intersectTriangle(t,e,i,s,r){let o=this.origin,a=this.direction,l=a.x,c=a.y,h=a.z,f=t.x-o.x,u=t.y-o.y,d=t.z-o.z,g=e.x-o.x,v=e.y-o.y,p=e.z-o.z,m=i.x-o.x,x=i.y-o.y,M=i.z-o.z,y=Math.abs(l),w=Math.abs(c),A=Math.abs(h),_,b,D,C,I,E,P,R,F,G,B,j;if(y>=w&&y>=A?(D=l,E=f,F=g,j=m,l>=0?(_=c,b=h,C=u,I=d,P=v,R=p,G=x,B=M):(_=h,b=c,C=d,I=u,P=p,R=v,G=M,B=x)):w>=A?(D=c,E=u,F=v,j=x,c>=0?(_=h,b=l,C=d,I=f,P=p,R=g,G=M,B=m):(_=l,b=h,C=f,I=d,P=g,R=p,G=m,B=M)):(D=h,E=d,F=p,j=M,h>=0?(_=l,b=c,C=f,I=u,P=g,R=v,G=m,B=x):(_=c,b=l,C=u,I=f,P=v,R=g,G=x,B=m)),D===0)return null;let k=_/D,Y=b/D,$=1/D,ut=C-k*E,Pt=I-Y*E,J=P-k*F,mt=R-Y*F,Et=G-k*j,Vt=B-Y*j,q=Et*mt-Vt*J,Xt=ut*Vt-Pt*Et,fe=J*Pt-mt*ut;if(s){if(q<0||Xt<0||fe<0)return null}else if((q<0||Xt<0||fe<0)&&(q>0||Xt>0||fe>0))return null;let zt=q+Xt+fe;if(zt===0)return null;let Jt=$*(q*E+Xt*F+fe*j);return(zt>0?Jt<0:Jt>0)?null:this.at(Jt/zt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Re=class extends Oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.combine=Ih,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Nf=new ge,gs=new uo,Ra=new ts,Uf=new U,Ia=new U,Pa=new U,La=new U,lh=new U,Da=new U,Ff=new U,Na=new U,Kt=class extends ve{constructor(t=new xe,e=new Re){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){Da.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=a[l],f=r[l];h!==0&&(lh.fromBufferAttribute(f,t),o?Da.addScaledVector(lh,h):Da.addScaledVector(lh.sub(e),h))}e.add(Da)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(r),gs.copy(t.ray).recast(t.near),!(Ra.containsPoint(gs.origin)===!1&&(gs.intersectSphere(Ra,Uf)===null||gs.origin.distanceToSquared(Uf)>(t.far-t.near)**2))&&(Nf.copy(r).invert(),gs.copy(t.ray).applyMatrix4(Nf),!(i.boundingBox!==null&&gs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,gs)))}_computeIntersections(t,e,i){let s,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,d=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),M=Math.min(a.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=M;y<w;y+=3){let A=a.getX(y),_=a.getX(y+1),b=a.getX(y+2);s=Ua(this,m,t,i,c,h,f,A,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(a.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let x=a.getX(p),M=a.getX(p+1),y=a.getX(p+2);s=Ua(this,o,t,i,c,h,f,x,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){let p=u[g],m=o[p.materialIndex],x=Math.max(p.start,d.start),M=Math.min(l.count,Math.min(p.start+p.count,d.start+d.count));for(let y=x,w=M;y<w;y+=3){let A=y,_=y+1,b=y+2;s=Ua(this,m,t,i,c,h,f,A,_,b),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let p=g,m=v;p<m;p+=3){let x=p,M=p+1,y=p+2;s=Ua(this,o,t,i,c,h,f,x,M,y),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function tg(n,t,e,i,s,r,o,a){let l;if(t.side===mn?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===os,a),l===null)return null;Na.copy(a),Na.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Na);return c<e.near||c>e.far?null:{distance:c,point:Na.clone(),object:n}}function Ua(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Ia),n.getVertexPosition(l,Pa),n.getVertexPosition(c,La);let h=tg(n,t,e,i,Ia,Pa,La,Ff);if(h){let f=new U;Ni.getBarycoord(Ff,Ia,Pa,La,f),s&&(h.uv=Ni.getInterpolatedAttribute(s,a,l,c,f,new st)),r&&(h.uv1=Ni.getInterpolatedAttribute(r,a,l,c,f,new st)),o&&(h.normal=Ni.getInterpolatedAttribute(o,a,l,c,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a,b:l,c,normal:new U,materialIndex:0};Ni.getNormal(Ia,Pa,La,u.normal),h.face=u,h.barycoord=f}return h}var pi=class extends pn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=tn,h=tn,f,u){super(null,o,a,l,c,h,s,r,f,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dr=class extends Ge{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},tr=new ge,Of=new ge,Fa=[],Bf=new di,eg=new ge,Xr=new Kt,qr=new ts,nn=class extends Kt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new dr(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new di),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),Bf.copy(t.boundingBox).applyMatrix4(tr),this.boundingBox.union(Bf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new ts),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,tr),qr.copy(t.boundingSphere).applyMatrix4(tr),this.boundingSphere.union(qr)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(Xr.geometry=this.geometry,Xr.material=this.material,Xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qr.copy(this.boundingSphere),qr.applyMatrix4(i),t.ray.intersectsSphere(qr)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,tr),Of.multiplyMatrices(i,tr),Xr.matrixWorld=Of,Xr.raycast(t,Fa);for(let o=0,a=Fa.length;o<a;o++){let l=Fa[o];l.instanceId=r,l.object=this,e.push(l)}Fa.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new dr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new pi(new Float32Array(s*this.count),s,this.count,Mr,kn));let r=this.morphTexture.source.data.data,o=0;for(let c=0;c<i.length;c++)o+=i[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=s*t;return r[l]=a,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xs=new ts,ng=new st(.5,.5),Oa=new U,ns=class{constructor(t=new Zn,e=new Zn,i=new Zn,s=new Zn,r=new Zn,o=new Zn){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fn,i=!1){let s=this.planes,r=t.elements,o=r[0],a=r[1],l=r[2],c=r[3],h=r[4],f=r[5],u=r[6],d=r[7],g=r[8],v=r[9],p=r[10],m=r[11],x=r[12],M=r[13],y=r[14],w=r[15];if(s[0].setComponents(c-o,d-h,m-g,w-x).normalize(),s[1].setComponents(c+o,d+h,m+g,w+x).normalize(),s[2].setComponents(c+a,d+f,m+v,w+M).normalize(),s[3].setComponents(c-a,d-f,m-v,w-M).normalize(),i)s[4].setComponents(l,u,p,y).normalize(),s[5].setComponents(c-l,d-u,m-p,w-y).normalize();else if(s[4].setComponents(c-l,d-u,m-p,w-y).normalize(),e===Fn)s[5].setComponents(c+l,d+u,m+p,w+y).normalize();else if(e===or)s[5].setComponents(l,u,p,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),xs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),xs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(xs)}intersectsSprite(t){xs.center.set(0,0,0);let e=ng.distanceTo(t.center);return xs.radius=.7071067811865476+e,xs.applyMatrix4(t.matrixWorld),this.intersectsSphere(xs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Oa.x=s.normal.x>0?t.max.x:t.min.x,Oa.y=s.normal.y>0?t.max.y:t.min.y,Oa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Oa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},zf=new ge,il=class n{constructor(){this.coordinateSystem=Fn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];zf.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new ns),i[s].setFromProjectionMatrix(zf,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new ns),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var fo=class extends pn{constructor(t=[],e=As,i,s,r,o,a,l,c,h){super(t,e,i,s,r,o,a,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Bi=class extends pn{constructor(t,e,i,s,r,o,a,l,c){super(t,e,i,s,r,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var zi=class extends pn{constructor(t,e,i=jn,s,r,o,a=tn,l=tn,c,h=Fi,f=1){if(h!==Fi&&h!==ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let u={width:t,height:e,depth:f};super(u,s,r,o,a,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new cr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},po=class extends zi{constructor(t,e=jn,i=As,s,r,o=tn,a=tn,l,c=Fi){let h={width:t,height:t,depth:1},f=[h,h,h,h,h,h];super(t,t,e,i,s,r,o,a,l,c),this.image=f,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},mo=class extends pn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Be=class n extends xe{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],h=[],f=[],u=0,d=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2));function g(v,p,m,x,M,y,w,A,_,b,D){let C=y/_,I=w/b,E=y/2,P=w/2,R=A/2,F=_+1,G=b+1,B=0,j=0,k=new U;for(let Y=0;Y<G;Y++){let $=Y*I-P;for(let ut=0;ut<F;ut++){let Pt=ut*C-E;k[v]=Pt*x,k[p]=$*M,k[m]=R,c.push(k.x,k.y,k.z),k[v]=0,k[p]=0,k[m]=A>0?1:-1,h.push(k.x,k.y,k.z),f.push(ut/_),f.push(1-Y/b),B+=1}}for(let Y=0;Y<b;Y++)for(let $=0;$<_;$++){let ut=u+$+F*Y,Pt=u+$+F*(Y+1),J=u+($+1)+F*(Y+1),mt=u+($+1)+F*Y;l.push(ut,Pt,mt),l.push(Pt,J,mt),j+=6}a.addGroup(d,j,D),d+=j,u+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var go=class n extends xe{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],o=[],a=[],l=[],c=new U,h=new st;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let f=0,u=3;f<=e;f++,u+=3){let d=i+f/e*s;c.x=t*Math.cos(d),c.y=t*Math.sin(d),o.push(c.x,c.y,c.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,l.push(h.x,h.y)}for(let f=1;f<=e;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("normal",new Ht(a,3)),this.setAttribute("uv",new Ht(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ze=class n extends xe{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],f=[],u=[],d=[],g=0,v=[],p=i/2,m=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function x(){let y=new U,w=new U,A=0,_=(e-t)/i;for(let b=0;b<=r;b++){let D=[],C=b/r,I=C*(e-t)+t;for(let E=0;E<=s;E++){let P=E/s,R=P*l+a,F=Math.sin(R),G=Math.cos(R);w.x=I*F,w.y=-C*i+p,w.z=I*G,f.push(w.x,w.y,w.z),y.set(F,_,G).normalize(),u.push(y.x,y.y,y.z),d.push(P,1-C),D.push(g++)}v.push(D)}for(let b=0;b<s;b++)for(let D=0;D<r;D++){let C=v[D][b],I=v[D+1][b],E=v[D+1][b+1],P=v[D][b+1];(t>0||D!==0)&&(h.push(C,I,P),A+=3),(e>0||D!==r-1)&&(h.push(I,E,P),A+=3)}c.addGroup(m,A,0),m+=A}function M(y){let w=g,A=new st,_=new U,b=0,D=y===!0?t:e,C=y===!0?1:-1;for(let E=1;E<=s;E++)f.push(0,p*C,0),u.push(0,C,0),d.push(.5,.5),g++;let I=g;for(let E=0;E<=s;E++){let R=E/s*l+a,F=Math.cos(R),G=Math.sin(R);_.x=D*G,_.y=p*C,_.z=D*F,f.push(_.x,_.y,_.z),u.push(0,C,0),A.x=F*.5+.5,A.y=G*.5*C+.5,d.push(A.x,A.y),g++}for(let E=0;E<s;E++){let P=w+E,R=I+E;y===!0?h.push(R,R+1,P):h.push(R+1,R,P),b+=3}c.addGroup(m,b,y===!0?1:2),m+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ys=class n extends Ze{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},xo=class n extends xe{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};let r=[],o=[];a(s),c(i),h(),this.setAttribute("position",new Ht(r,3)),this.setAttribute("normal",new Ht(r.slice(),3)),this.setAttribute("uv",new Ht(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(x){let M=new U,y=new U,w=new U;for(let A=0;A<e.length;A+=3)d(e[A+0],M),d(e[A+1],y),d(e[A+2],w),l(M,y,w,x)}function l(x,M,y,w){let A=w+1,_=[];for(let b=0;b<=A;b++){_[b]=[];let D=x.clone().lerp(y,b/A),C=M.clone().lerp(y,b/A),I=A-b;for(let E=0;E<=I;E++)E===0&&b===A?_[b][E]=D:_[b][E]=D.clone().lerp(C,E/I)}for(let b=0;b<A;b++)for(let D=0;D<2*(A-b)-1;D++){let C=Math.floor(D/2);D%2===0?(u(_[b][C+1]),u(_[b+1][C]),u(_[b][C])):(u(_[b][C+1]),u(_[b+1][C+1]),u(_[b+1][C]))}}function c(x){let M=new U;for(let y=0;y<r.length;y+=3)M.x=r[y+0],M.y=r[y+1],M.z=r[y+2],M.normalize().multiplyScalar(x),r[y+0]=M.x,r[y+1]=M.y,r[y+2]=M.z}function h(){let x=new U;for(let M=0;M<r.length;M+=3){x.x=r[M+0],x.y=r[M+1],x.z=r[M+2];let y=p(x)/2/Math.PI+.5,w=m(x)/Math.PI+.5;o.push(y,1-w)}g(),f()}function f(){for(let x=0;x<o.length;x+=6){let M=o[x+0],y=o[x+2],w=o[x+4],A=Math.max(M,y,w),_=Math.min(M,y,w);A>.9&&_<.1&&(M<.2&&(o[x+0]+=1),y<.2&&(o[x+2]+=1),w<.2&&(o[x+4]+=1))}}function u(x){r.push(x.x,x.y,x.z)}function d(x,M){let y=x*3;M.x=t[y+0],M.y=t[y+1],M.z=t[y+2]}function g(){let x=new U,M=new U,y=new U,w=new U,A=new st,_=new st,b=new st;for(let D=0,C=0;D<r.length;D+=9,C+=6){x.set(r[D+0],r[D+1],r[D+2]),M.set(r[D+3],r[D+4],r[D+5]),y.set(r[D+6],r[D+7],r[D+8]),A.set(o[C+0],o[C+1]),_.set(o[C+2],o[C+3]),b.set(o[C+4],o[C+5]),w.copy(x).add(M).add(y).divideScalar(3);let I=p(w);v(A,C+0,x,I),v(_,C+2,M,I),v(b,C+4,y,I)}}function v(x,M,y,w){w<0&&x.x===1&&(o[M]=x.x-1),y.x===0&&y.z===0&&(o[M]=w/2/Math.PI+.5)}function p(x){return Math.atan2(x.z,-x.x)}function m(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.vertices,t.indices,t.radius,t.detail)}};var Tn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,o;e?o=e:o=t*i[r-1];let a=0,l=r-1,c;for(;a<=l;)if(s=Math.floor(a+(l-a)/2),c=i[s]-o,c<0)a=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===o)return s/(r-1);let h=i[s],u=i[s+1]-h,d=(o-h)/u;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let o=this.getPoint(s),a=this.getPoint(r),l=e||(o.isVector2?new st:new U);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new U,s=[],r=[],o=[],a=new U,l=new ge;for(let d=0;d<=t;d++){let g=d/t;s[d]=this.getTangentAt(g,new U)}r[0]=new U,o[0]=new U;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),f=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),f<=c&&(c=f,i.set(0,1,0)),u<=c&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(s[d-1],s[d]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(de(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(a,g))}o[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(de(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},pr=class extends Tn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new st){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);let a=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),f=Math.sin(this.aRotation),u=l-this.aX,d=c-this.aY;l=u*h-d*f+this.aX,c=u*f+d*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},sl=class extends pr{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function tu(){let n=0,t=0,e=0,i=0;function s(r,o,a,l){n=r,t=a,e=-3*r+3*o-2*a-l,i=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){s(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,h,f){let u=(o-r)/c-(a-r)/(c+h)+(a-o)/h,d=(a-o)/h-(l-o)/(h+f)+(l-a)/f;u*=h,d*=h,s(o,a,u,d)},calc:function(r){let o=r*r,a=o*r;return n+t*r+e*o+i*a}}}var kf=new U,Gf=new U,ch=new tu,hh=new tu,uh=new tu,An=class extends Tn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new U){let i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,h;this.closed||a>0?c=s[(a-1)%r]:(Gf.subVectors(s[0],s[1]).add(s[0]),c=Gf);let f=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(kf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=kf),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(f),d),v=Math.pow(f.distanceToSquared(u),d),p=Math.pow(u.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),p<1e-4&&(p=v),ch.initNonuniformCatmullRom(c.x,f.x,u.x,h.x,g,v,p),hh.initNonuniformCatmullRom(c.y,f.y,u.y,h.y,g,v,p),uh.initNonuniformCatmullRom(c.z,f.z,u.z,h.z,g,v,p)}else this.curveType==="catmullrom"&&(ch.initCatmullRom(c.x,f.x,u.x,h.x,this.tension),hh.initCatmullRom(c.y,f.y,u.y,h.y,this.tension),uh.initCatmullRom(c.z,f.z,u.z,h.z,this.tension));return i.set(ch.calc(l),hh.calc(l),uh.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new U().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Vf(n,t,e,i,s){let r=(i-t)*.5,o=(s-e)*.5,a=n*n,l=n*a;return(2*e-2*i+r+o)*l+(-3*e+3*i-2*r-o)*a+r*n+e}function ig(n,t){let e=1-n;return e*e*t}function sg(n,t){return 2*(1-n)*n*t}function rg(n,t){return n*n*t}function Kr(n,t,e,i){return ig(n,t)+sg(n,e)+rg(n,i)}function og(n,t){let e=1-n;return e*e*e*t}function ag(n,t){let e=1-n;return 3*e*e*n*t}function lg(n,t){return 3*(1-n)*n*n*t}function cg(n,t){return n*n*n*t}function jr(n,t,e,i,s){return og(n,t)+ag(n,e)+lg(n,i)+cg(n,s)}var _o=class extends Tn{constructor(t=new st,e=new st,i=new st,s=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},rl=class extends Tn{constructor(t=new U,e=new U,i=new U,s=new U){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(jr(t,s.x,r.x,o.x,a.x),jr(t,s.y,r.y,o.y,a.y),jr(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},yo=class extends Tn{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ol=class extends Tn{constructor(t=new U,e=new U){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new U){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new U){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vo=class extends Tn{constructor(t=new st,e=new st,i=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new st){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Mo=class extends Tn{constructor(t=new U,e=new U,i=new U){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new U){let i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(Kr(t,s.x,r.x,o.x),Kr(t,s.y,r.y,o.y),Kr(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,l=s[o===0?o:o-1],c=s[o],h=s[o>s.length-2?s.length-1:o+1],f=s[o>s.length-3?s.length-1:o+2];return i.set(Vf(a,l.x,c.x,h.x,f.x),Vf(a,l.y,c.y,h.y,f.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new st().fromArray(s))}return this}},al=Object.freeze({__proto__:null,ArcCurve:sl,CatmullRomCurve3:An,CubicBezierCurve:_o,CubicBezierCurve3:rl,EllipseCurve:pr,LineCurve:yo,LineCurve3:ol,QuadraticBezierCurve:vo,QuadraticBezierCurve3:Mo,SplineCurve:So}),ll=class extends Tn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new al[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let o=s[r]-i,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,l=o.getPoints(a);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new al[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},bo=class extends ll{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new yo(this.currentPoint.clone(),new st(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new vo(this.currentPoint.clone(),new st(t,e),new st(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){let a=new _o(this.currentPoint.clone(),new st(t,e),new st(i,s),new st(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new So(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+a,e+l,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,o,a,l),this}absellipse(t,e,i,s,r,o,a,l){let c=new pr(t,e,i,s,r,o,a,l);if(this.curves.length>0){let f=c.getPoint(0);f.equals(this.currentPoint)||this.lineTo(f.x,f.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},$n=class extends bo{constructor(t){super(t),this.uuid=Vi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new bo().fromJSON(s))}return this}};function hg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=zd(n,0,s,e,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c;if(i&&(r=mg(n,t,r,e)),n.length>80*e){a=n[0],l=n[1];let h=a,f=l;for(let u=e;u<s;u+=e){let d=n[u],g=n[u+1];d<a&&(a=d),g<l&&(l=g),d>h&&(h=d),g>f&&(f=g)}c=Math.max(h-a,f-l),c=c!==0?32767/c:0}return wo(r,o,e,a,l,c,0),o}function zd(n,t,e,i,s){let r;if(s===Ag(n,t,e,i)>0)for(let o=t;o<e;o+=i)r=Hf(o/i|0,n[o],n[o+1],r);else for(let o=e-i;o>=t;o-=i)r=Hf(o/i|0,n[o],n[o+1],r);return r&&mr(r,r.next)&&(Ao(r),r=r.next),r}function vs(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(mr(e,e.next)||Oe(e.prev,e,e.next)===0)){if(Ao(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function wo(n,t,e,i,s,r,o){if(!n)return;!o&&r&&vg(n,i,s,r);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?fg(n,i,s,r):ug(n)){t.push(l.i,n.i,c.i),Ao(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=dg(vs(n),t),wo(n,t,e,i,s,r,2)):o===2&&pg(n,t,e,i,s,r):wo(vs(n),t,e,i,s,r,1);break}}}function ug(n){let t=n.prev,e=n,i=n.next;if(Oe(t,e,i)>=0)return!1;let s=t.x,r=e.x,o=i.x,a=t.y,l=e.y,c=i.y,h=Math.min(s,r,o),f=Math.min(a,l,c),u=Math.max(s,r,o),d=Math.max(a,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=f&&g.y<=d&&Yr(s,a,r,l,o,c,g.x,g.y)&&Oe(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function fg(n,t,e,i){let s=n.prev,r=n,o=n.next;if(Oe(s,r,o)>=0)return!1;let a=s.x,l=r.x,c=o.x,h=s.y,f=r.y,u=o.y,d=Math.min(a,l,c),g=Math.min(h,f,u),v=Math.max(a,l,c),p=Math.max(h,f,u),m=xh(d,g,t,e,i),x=xh(v,p,t,e,i),M=n.prevZ,y=n.nextZ;for(;M&&M.z>=m&&y&&y.z<=x;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Yr(a,h,l,f,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0||(M=M.prevZ,y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Yr(a,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;M&&M.z>=m;){if(M.x>=d&&M.x<=v&&M.y>=g&&M.y<=p&&M!==s&&M!==o&&Yr(a,h,l,f,c,u,M.x,M.y)&&Oe(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;y&&y.z<=x;){if(y.x>=d&&y.x<=v&&y.y>=g&&y.y<=p&&y!==s&&y!==o&&Yr(a,h,l,f,c,u,y.x,y.y)&&Oe(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function dg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!mr(i,s)&&Gd(i,e,e.next,s)&&To(i,s)&&To(s,i)&&(t.push(i.i,e.i,s.i),Ao(e),Ao(e.next),e=n=s),e=e.next}while(e!==n);return vs(e)}function pg(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&bg(o,a)){let l=Vd(o,a);o=vs(o,o.next),l=vs(l,l.next),wo(o,t,e,i,s,r,0),wo(l,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function mg(n,t,e,i){let s=[];for(let r=0,o=t.length;r<o;r++){let a=t[r]*i,l=r<o-1?t[r+1]*i:n.length,c=zd(n,a,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Sg(c))}s.sort(gg);for(let r=0;r<s.length;r++)e=xg(s[r],e);return e}function gg(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xg(n,t){let e=_g(n,t);if(!e)return t;let i=Vd(e,n);return vs(i,i.next),vs(e,e.next)}function _g(n,t){let e=t,i=n.x,s=n.y,r=-1/0,o;if(mr(n,e))return e;do{if(mr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let f=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(f<=i&&f>r&&(r=f,o=e.x<e.next.x?e:e.next,f===i))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,l=o.x,c=o.y,h=1/0;e=o;do{if(i>=e.x&&e.x>=l&&i!==e.x&&kd(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let f=Math.abs(s-e.y)/(i-e.x);To(e,n)&&(f<h||f===h&&(e.x>o.x||e.x===o.x&&yg(o,e)))&&(o=e,h=f)}e=e.next}while(e!==a);return o}function yg(n,t){return Oe(n.prev,n,t.prev)<0&&Oe(t.next,n,n.next)<0}function vg(n,t,e,i){let s=n;do s.z===0&&(s.z=xh(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Mg(s)}function Mg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let o=i,a=0;for(let c=0;c<e&&(a++,o=o.nextZ,!!o);c++);let l=e;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(s=i,i=i.nextZ,a--):(s=o,o=o.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=o}r.nextZ=null,e*=2}while(t>1);return n}function xh(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Sg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function kd(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function Yr(n,t,e,i,s,r,o,a){return!(n===o&&t===a)&&kd(n,t,e,i,s,r,o,a)}function bg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wg(n,t)&&(To(n,t)&&To(t,n)&&Tg(n,t)&&(Oe(n.prev,n,t.prev)||Oe(n,t.prev,t))||mr(n,t)&&Oe(n.prev,n,n.next)>0&&Oe(t.prev,t,t.next)>0)}function Oe(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function mr(n,t){return n.x===t.x&&n.y===t.y}function Gd(n,t,e,i){let s=za(Oe(n,t,e)),r=za(Oe(n,t,i)),o=za(Oe(e,i,n)),a=za(Oe(e,i,t));return!!(s!==r&&o!==a||s===0&&Ba(n,e,t)||r===0&&Ba(n,i,t)||o===0&&Ba(e,n,i)||a===0&&Ba(e,t,i))}function Ba(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function za(n){return n>0?1:n<0?-1:0}function wg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Gd(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function To(n,t){return Oe(n.prev,n,n.next)<0?Oe(n,t,n.next)>=0&&Oe(n,n.prev,t)>=0:Oe(n,t,n.prev)<0||Oe(n,n.next,t)<0}function Tg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Vd(n,t){let e=_h(n.i,n.x,n.y),i=_h(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Hf(n,t,e,i){let s=_h(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ao(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function _h(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ag(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}var yh=class{static triangulate(t,e,i=2){return hg(t,e,i)}},ui=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Wf(t),Xf(i,t);let o=t.length;e.forEach(Wf);for(let l=0;l<e.length;l++)s.push(o),o+=e[l].length,Xf(i,e[l]);let a=yh.triangulate(i,s);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Wf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Xf(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Eo=class n extends xe{constructor(t=new $n([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let a=0,l=t.length;a<l;a++){let c=t[a];o(c)}this.setAttribute("position",new Ht(s,3)),this.setAttribute("uv",new Ht(r,2)),this.computeVertexNormals();function o(a){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,f=e.depth!==void 0?e.depth:1,u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,d=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:d-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,x=e.UVGenerator!==void 0?e.UVGenerator:Eg,M,y=!1,w,A,_,b;if(m){M=m.getSpacedPoints(h),y=!0,u=!1;let K=m.isCatmullRomCurve3?m.closed:!1;w=m.computeFrenetFrames(h,K),A=new U,_=new U,b=new U}u||(p=0,d=0,g=0,v=0);let D=a.extractPoints(c),C=D.shape,I=D.holes;if(!ui.isClockWise(C)){C=C.reverse();for(let K=0,ot=I.length;K<ot;K++){let at=I[K];ui.isClockWise(at)&&(I[K]=at.reverse())}}function P(K){let at=10000000000000001e-36,Rt=K[0];for(let yt=1;yt<=K.length;yt++){let Ut=yt%K.length,Bt=K[Ut],oe=Bt.x-Rt.x,le=Bt.y-Rt.y,ie=oe*oe+le*le,z=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(Rt.x),Math.abs(Rt.y)),Pe=at*z*z;if(ie<=Pe){K.splice(Ut,1),yt--;continue}Rt=Bt}}P(C),I.forEach(P);let R=I.length,F=C;for(let K=0;K<R;K++){let ot=I[K];C=C.concat(ot)}function G(K,ot,at){return ot||ne("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ot,at)}let B=C.length;function j(K,ot,at){let Rt,yt,Ut,Bt=K.x-ot.x,oe=K.y-ot.y,le=at.x-K.x,ie=at.y-K.y,z=Bt*Bt+oe*oe,Pe=Bt*ie-oe*le;if(Math.abs(Pe)>Number.EPSILON){let se=Math.sqrt(z),Me=Math.sqrt(le*le+ie*ie),Ct=ot.x-oe/se,pe=ot.y+Bt/se,qt=at.x-ie/Me,ee=at.y+le/Me,L=((qt-Ct)*ie-(ee-pe)*le)/(Bt*ie-oe*le);Rt=Ct+Bt*L-K.x,yt=pe+oe*L-K.y;let T=Rt*Rt+yt*yt;if(T<=2)return new st(Rt,yt);Ut=Math.sqrt(T/2)}else{let se=!1;Bt>Number.EPSILON?le>Number.EPSILON&&(se=!0):Bt<-Number.EPSILON?le<-Number.EPSILON&&(se=!0):Math.sign(oe)===Math.sign(ie)&&(se=!0),se?(Rt=-oe,yt=Bt,Ut=Math.sqrt(z)):(Rt=Bt,yt=oe,Ut=Math.sqrt(z/2))}return new st(Rt/Ut,yt/Ut)}let k=[];for(let K=0,ot=F.length,at=ot-1,Rt=K+1;K<ot;K++,at++,Rt++)at===ot&&(at=0),Rt===ot&&(Rt=0),k[K]=j(F[K],F[at],F[Rt]);let Y=[],$,ut=k.concat();for(let K=0,ot=R;K<ot;K++){let at=I[K];$=[];for(let Rt=0,yt=at.length,Ut=yt-1,Bt=Rt+1;Rt<yt;Rt++,Ut++,Bt++)Ut===yt&&(Ut=0),Bt===yt&&(Bt=0),$[Rt]=j(at[Rt],at[Ut],at[Bt]);Y.push($),ut=ut.concat($)}let Pt;if(p===0)Pt=ui.triangulateShape(F,I);else{let K=[],ot=[];for(let at=0;at<p;at++){let Rt=at/p,yt=d*Math.cos(Rt*Math.PI/2),Ut=g*Math.sin(Rt*Math.PI/2)+v;for(let Bt=0,oe=F.length;Bt<oe;Bt++){let le=G(F[Bt],k[Bt],Ut);Xt(le.x,le.y,-yt),Rt===0&&K.push(le)}for(let Bt=0,oe=R;Bt<oe;Bt++){let le=I[Bt];$=Y[Bt];let ie=[];for(let z=0,Pe=le.length;z<Pe;z++){let se=G(le[z],$[z],Ut);Xt(se.x,se.y,-yt),Rt===0&&ie.push(se)}Rt===0&&ot.push(ie)}}Pt=ui.triangulateShape(K,ot)}let J=Pt.length,mt=g+v;for(let K=0;K<B;K++){let ot=u?G(C[K],ut[K],mt):C[K];y?(_.copy(w.normals[0]).multiplyScalar(ot.x),A.copy(w.binormals[0]).multiplyScalar(ot.y),b.copy(M[0]).add(_).add(A),Xt(b.x,b.y,b.z)):Xt(ot.x,ot.y,0)}for(let K=1;K<=h;K++)for(let ot=0;ot<B;ot++){let at=u?G(C[ot],ut[ot],mt):C[ot];y?(_.copy(w.normals[K]).multiplyScalar(at.x),A.copy(w.binormals[K]).multiplyScalar(at.y),b.copy(M[K]).add(_).add(A),Xt(b.x,b.y,b.z)):Xt(at.x,at.y,f/h*K)}for(let K=p-1;K>=0;K--){let ot=K/p,at=d*Math.cos(ot*Math.PI/2),Rt=g*Math.sin(ot*Math.PI/2)+v;for(let yt=0,Ut=F.length;yt<Ut;yt++){let Bt=G(F[yt],k[yt],Rt);Xt(Bt.x,Bt.y,f+at)}for(let yt=0,Ut=I.length;yt<Ut;yt++){let Bt=I[yt];$=Y[yt];for(let oe=0,le=Bt.length;oe<le;oe++){let ie=G(Bt[oe],$[oe],Rt);y?Xt(ie.x,ie.y+M[h-1].y,M[h-1].x+at):Xt(ie.x,ie.y,f+at)}}}Et(),Vt();function Et(){let K=s.length/3;if(u){let ot=0,at=B*ot;for(let Rt=0;Rt<J;Rt++){let yt=Pt[Rt];fe(yt[2]+at,yt[1]+at,yt[0]+at)}ot=h+p*2,at=B*ot;for(let Rt=0;Rt<J;Rt++){let yt=Pt[Rt];fe(yt[0]+at,yt[1]+at,yt[2]+at)}}else{for(let ot=0;ot<J;ot++){let at=Pt[ot];fe(at[2],at[1],at[0])}for(let ot=0;ot<J;ot++){let at=Pt[ot];fe(at[0]+B*h,at[1]+B*h,at[2]+B*h)}}i.addGroup(K,s.length/3-K,0)}function Vt(){let K=s.length/3,ot=0;q(F,ot),ot+=F.length;for(let at=0,Rt=I.length;at<Rt;at++){let yt=I[at];q(yt,ot),ot+=yt.length}i.addGroup(K,s.length/3-K,1)}function q(K,ot){let at=K.length;for(;--at>=0;){let Rt=at,yt=at-1;yt<0&&(yt=K.length-1);for(let Ut=0,Bt=h+p*2;Ut<Bt;Ut++){let oe=B*Ut,le=B*(Ut+1),ie=ot+Rt+oe,z=ot+yt+oe,Pe=ot+yt+le,se=ot+Rt+le;zt(ie,z,Pe,se)}}}function Xt(K,ot,at){l.push(K),l.push(ot),l.push(at)}function fe(K,ot,at){Jt(K),Jt(ot),Jt(at);let Rt=s.length/3,yt=x.generateTopUV(i,s,Rt-3,Rt-2,Rt-1);te(yt[0]),te(yt[1]),te(yt[2])}function zt(K,ot,at,Rt){Jt(K),Jt(ot),Jt(Rt),Jt(ot),Jt(at),Jt(Rt);let yt=s.length/3,Ut=x.generateSideWallUV(i,s,yt-6,yt-3,yt-2,yt-1);te(Ut[0]),te(Ut[1]),te(Ut[3]),te(Ut[1]),te(Ut[2]),te(Ut[3])}function Jt(K){s.push(l[K*3+0]),s.push(l[K*3+1]),s.push(l[K*3+2])}function te(K){r.push(K.x),r.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Cg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,o=t.shapes.length;r<o;r++){let a=e[t.shapes[r]];i.push(a)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new al[s.type]().fromJSON(s)),new n(i,t.options)}},Eg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],o=t[e*3+1],a=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new st(r,o),new st(a,l),new st(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let o=t[e*3],a=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],f=t[i*3+2],u=t[s*3],d=t[s*3+1],g=t[s*3+2],v=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(a-h)<Math.abs(o-c)?[new st(o,1-l),new st(c,1-f),new st(u,1-g),new st(v,1-m)]:[new st(a,1-l),new st(h,1-f),new st(d,1-g),new st(p,1-m)]}};function Cg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Co=class n extends xo{constructor(t=1,e=0){let i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},On=class n extends xe{constructor(t=[new st(0,-.5),new st(.5,0),new st(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=de(s,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],h=1/e,f=new U,u=new st,d=new U,g=new U,v=new U,p=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,v.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case t.length-1:v.normalize(),l.push(v.x,v.y,v.z);break;default:p=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,d.x=m*1,d.y=-p,d.z=m*0,g.copy(d),d.x+=v.x,d.y+=v.y,d.z+=v.z,d.normalize(),l.push(d.x,d.y,d.z),v.copy(g)}for(let x=0;x<=e;x++){let M=i+x*h*s,y=Math.sin(M),w=Math.cos(M);for(let A=0;A<=t.length-1;A++){f.x=t[A].x*y,f.y=t[A].y,f.z=t[A].x*w,o.push(f.x,f.y,f.z),u.x=x/e,u.y=A/(t.length-1),a.push(u.x,u.y);let _=l[3*A+0]*y,b=l[3*A+1],D=l[3*A+0]*w;c.push(_,b,D)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){let y=M+x*t.length,w=y,A=y+t.length,_=y+t.length+1,b=y+1;r.push(w,A,b),r.push(_,b,A)}this.setIndex(r),this.setAttribute("position",new Ht(o,3)),this.setAttribute("uv",new Ht(a,2)),this.setAttribute("normal",new Ht(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},Ro=class n extends xo{constructor(t=1,e=0){let i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new n(t.radius,t.detail)}},We=class n extends xe{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,h=l+1,f=t/a,u=e/l,d=[],g=[],v=[],p=[];for(let m=0;m<h;m++){let x=m*u-o;for(let M=0;M<c;M++){let y=M*f-r;g.push(y,-x,0),v.push(0,0,1),p.push(M/a),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let x=0;x<a;x++){let M=x+c*m,y=x+c*(m+1),w=x+1+c*(m+1),A=x+1+c*m;d.push(M,y,A),d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ms=class n extends xe{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);let a=[],l=[],c=[],h=[],f=t,u=(e-t)/s,d=new U,g=new st;for(let v=0;v<=s;v++){for(let p=0;p<=i;p++){let m=r+p/i*o;d.x=f*Math.cos(m),d.y=f*Math.sin(m),l.push(d.x,d.y,d.z),c.push(0,0,1),g.x=(d.x/e+1)/2,g.y=(d.y/e+1)/2,h.push(g.x,g.y)}f+=u}for(let v=0;v<s;v++){let p=v*(i+1);for(let m=0;m<i;m++){let x=m+p,M=x,y=x+i+1,w=x+i+2,A=x+1;a.push(M,y,A),a.push(y,w,A)}}this.setIndex(a),this.setAttribute("position",new Ht(l,3)),this.setAttribute("normal",new Ht(c,3)),this.setAttribute("uv",new Ht(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},Ss=class n extends xe{constructor(t=new $n([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let i=[],s=[],r=[],o=[],a=0,l=0;if(Array.isArray(t)===!1)c(t);else for(let h=0;h<t.length;h++)c(t[h]),this.addGroup(a,l,h),a+=l,l=0;this.setIndex(i),this.setAttribute("position",new Ht(s,3)),this.setAttribute("normal",new Ht(r,3)),this.setAttribute("uv",new Ht(o,2));function c(h){let f=s.length/3,u=h.extractPoints(e),d=u.shape,g=u.holes;ui.isClockWise(d)===!1&&(d=d.reverse());for(let p=0,m=g.length;p<m;p++){let x=g[p];ui.isClockWise(x)===!0&&(g[p]=x.reverse())}let v=ui.triangulateShape(d,g);for(let p=0,m=g.length;p<m;p++){let x=g[p];d=d.concat(x)}for(let p=0,m=d.length;p<m;p++){let x=d[p];s.push(x.x,x.y,0),r.push(0,0,1),o.push(x.x,x.y)}for(let p=0,m=v.length;p<m;p++){let x=v[p],M=x[0]+f,y=x[1]+f,w=x[2]+f;i.push(M,y,w),l+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Rg(e,t)}static fromJSON(t,e){let i=[];for(let s=0,r=t.shapes.length;s<r;s++){let o=e[t.shapes[s]];i.push(o)}return new n(i,t.curveSegments)}};function Rg(n,t){if(t.shapes=[],Array.isArray(n))for(let e=0,i=n.length;e<i;e++){let s=n[e];t.shapes.push(s.uuid)}else t.shapes.push(n.uuid);return t}var Ne=class n extends xe{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,h=[],f=new U,u=new U,d=[],g=[],v=[],p=[];for(let m=0;m<=i;m++){let x=[],M=m/i,y=o+M*a,w=t*Math.cos(y),A=Math.sqrt(t*t-w*w),_=0;m===0&&o===0?_=.5/e:m===i&&l===Math.PI&&(_=-.5/e);for(let b=0;b<=e;b++){let D=b/e,C=s+D*r;f.x=-A*Math.cos(C),f.y=w,f.z=A*Math.sin(C),g.push(f.x,f.y,f.z),u.copy(f).normalize(),v.push(u.x,u.y,u.z),p.push(D+_,1-M),x.push(c++)}h.push(x)}for(let m=0;m<i;m++)for(let x=0;x<e;x++){let M=h[m][x+1],y=h[m][x],w=h[m+1][x],A=h[m+1][x+1];(m!==0||o>0)&&d.push(M,y,A),(m!==i-1||l<Math.PI)&&d.push(y,w,A)}this.setIndex(d),this.setAttribute("position",new Ht(g,3)),this.setAttribute("normal",new Ht(v,3)),this.setAttribute("uv",new Ht(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Kn=class n extends xe{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,o=0,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:o,thetaLength:a},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],f=[],u=new U,d=new U,g=new U;for(let v=0;v<=i;v++){let p=o+v/i*a;for(let m=0;m<=s;m++){let x=m/s*r;d.x=(t+e*Math.cos(p))*Math.cos(x),d.y=(t+e*Math.cos(p))*Math.sin(x),d.z=e*Math.sin(p),c.push(d.x,d.y,d.z),u.x=t*Math.cos(x),u.y=t*Math.sin(x),g.subVectors(d,u).normalize(),h.push(g.x,g.y,g.z),f.push(m/s),f.push(v/i)}}for(let v=1;v<=i;v++)for(let p=1;p<=s;p++){let m=(s+1)*v+p-1,x=(s+1)*(v-1)+p-1,M=(s+1)*(v-1)+p,y=(s+1)*v+p;l.push(m,x,y),l.push(x,M,y)}this.setIndex(l),this.setAttribute("position",new Ht(c,3)),this.setAttribute("normal",new Ht(h,3)),this.setAttribute("uv",new Ht(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Bn=class n extends xe{constructor(t=new Mo(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let o=t.computeFrenetFrames(e,r);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new U,l=new U,c=new st,h=new U,f=[],u=[],d=[],g=[];v(),this.setIndex(g),this.setAttribute("position",new Ht(f,3)),this.setAttribute("normal",new Ht(u,3)),this.setAttribute("uv",new Ht(d,2));function v(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),x(),m()}function p(M){h=t.getPointAt(M/e,h);let y=o.normals[M],w=o.binormals[M];for(let A=0;A<=s;A++){let _=A/s*Math.PI*2,b=Math.sin(_),D=-Math.cos(_);l.x=D*y.x+b*w.x,l.y=D*y.y+b*w.y,l.z=D*y.z+b*w.z,l.normalize(),u.push(l.x,l.y,l.z),a.x=h.x+i*l.x,a.y=h.y+i*l.y,a.z=h.z+i*l.z,f.push(a.x,a.y,a.z)}}function m(){for(let M=1;M<=e;M++)for(let y=1;y<=s;y++){let w=(s+1)*(M-1)+(y-1),A=(s+1)*M+(y-1),_=(s+1)*M+y,b=(s+1)*(M-1)+y;g.push(w,A,b),g.push(A,_,b)}}function x(){for(let M=0;M<=e;M++)for(let y=0;y<=s;y++)c.x=M/e,c.y=y/s,d.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new al[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Cs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(qf(s))s.isRenderTargetTexture?(Qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(qf(s[0])){let r=[];for(let o=0,a=s.length;o<a;o++)r[o]=s[o].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function un(n){let t={};for(let e=0;e<n.length;e++){let i=Cs(n[e]);for(let s in i)t[s]=i[s]}return t}function qf(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Ig(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function eu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:me.workingColorSpace}var Hd={clone:Cs,merge:un},Pg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Lg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,zn=class extends Oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pg,this.fragmentShader=Lg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Cs(t.uniforms),this.uniformsGroups=Ig(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Yt().setHex(s.value);break;case"v2":this.uniforms[i].value=new st().fromArray(s.value);break;case"v3":this.uniforms[i].value=new U().fromArray(s.value);break;case"v4":this.uniforms[i].value=new De().fromArray(s.value);break;case"m3":this.uniforms[i].value=new re().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ge().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},cl=class extends zn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Te=class extends Oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=hc,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var hl=class extends Oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Td,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ul=class extends Oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ka(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var is=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(r=s,s=e[++i],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(i=2,r=a);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}o=i,i=0;break e}break n}for(;i<o;){let a=i+o>>>1;t<e[a]?o=a:i=a+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=i[r+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},fl=class extends is{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],l=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=t,a=2*e-i;break;case gh:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=t,l=2*i-e;break;case gh:o=1,l=i+s[1]-s[0];break;default:o=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,d=this._weightNext,g=(i-e)/(s-e),v=g*g,p=v*g,m=-u*p+2*u*v-u*g,x=(1+u)*p+(-1.5-2*u)*v+(-.5+u)*g+1,M=(-1-d)*p+(1.5+d)*v+.5*g,y=d*p-d*v;for(let w=0;w!==a;++w)r[w]=m*o[h+w]+x*o[c+w]+M*o[l+w]+y*o[f+w];return r}},dl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=(i-e)/(s-e),f=1-h;for(let u=0;u!==a;++u)r[u]=o[c+u]*f+o[l+u]*h;return r}},pl=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ml=class extends is{interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,h=this.inTangents,f=this.outTangents;if(!h||!f){let g=(i-e)/(s-e),v=1-g;for(let p=0;p!==a;++p)r[p]=o[c+p]*v+o[l+p]*g;return r}let u=a*2,d=t-1;for(let g=0;g!==a;++g){let v=o[c+g],p=o[l+g],m=d*u+g*2,x=f[m],M=f[m+1],y=t*u+g*2,w=h[y],A=h[y+1],_=Ng(i,e,x,w,s);r[g]=Wd(_,v,M,A,p)}return r}};function Wd(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Dg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Ng(n,t,e,i,s){let r=(n-t)/(s-t);for(let o=0;o<8;o++){let a=Wd(r,t,e,i,s)-n;if(Math.abs(a)<1e-10)break;let l=Dg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-a/l))}return r}var En=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=er(e,this.TimeBufferType),this.values=er(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:er(t.times,Array),values:er(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),ka(t.settings)&&(i.settings={inTangents:er(t.settings.inTangents,Array),outTangents:er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ml(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Qr:e=this.InterpolantFactoryMethodDiscrete;break;case Qa:e=this.InterpolantFactoryMethodLinear;break;case Ha:e=this.InterpolantFactoryMethodSmooth;break;case dh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Qt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Qr;case this.InterpolantFactoryMethodLinear:return Qa;case this.InterpolantFactoryMethodSmooth:return Ha;case this.InterpolantFactoryMethodBezier:return dh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;ka(this.settings)&&(Yf(this.settings.inTangents,t),Yf(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;ka(this.settings)&&(Zf(this.settings.inTangents,t),Zf(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,o=s-1;for(;r!==s&&i[r]<t;)++r;for(;o!==-1&&i[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=i.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(ne("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(ne("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){ne("KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){ne("KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(s!==void 0&&S0(s))for(let a=0,l=s.length;a!==l;++a){let c=s[a];if(isNaN(c)){ne("KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Ha,r=t.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=t[a],h=t[a+1];if(c!==h&&(a!==1||c!==t[0]))if(s)l=!0;else{let f=a*i,u=f-i,d=f+i;for(let g=0;g!==i;++g){let v=e[f+g];if(v!==e[u+g]||v!==e[d+g]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*i,u=o*i;for(let d=0;d!==i;++d)e[u+d]=e[f+d]}++o}}if(r>0){t[o]=t[r];for(let a=r*i,l=o*i,c=0;c!==i;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,ka(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Yf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Zf(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}En.prototype.ValueTypeName="";En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=Qa;var ss=class extends En{constructor(t,e,i){super(t,e,i)}};ss.prototype.ValueTypeName="bool";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=Qr;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var gl=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};gl.prototype.ValueTypeName="color";var xl=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};xl.prototype.ValueTypeName="number";var _l=class extends is{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-e)/(s-e),c=t*a;for(let h=c+a;c!==h;c+=4)hn.slerpFlat(r,0,o,c-a,o,c,l);return r}},Io=class extends En{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}};Io.prototype.ValueTypeName="quaternion";Io.prototype.InterpolantFactoryMethodSmooth=void 0;var rs=class extends En{constructor(t,e,i){super(t,e,i)}};rs.prototype.ValueTypeName="string";rs.prototype.ValueBufferType=Array;rs.prototype.DefaultInterpolation=Qr;rs.prototype.InterpolantFactoryMethodLinear=void 0;rs.prototype.InterpolantFactoryMethodSmooth=void 0;var yl=class extends En{constructor(t,e,i,s){super(t,e,i,s)}};yl.prototype.ValueTypeName="vector";var vl=class{constructor(t,e,i){let s=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){a++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,a),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let d=c[f],g=c[f+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Xd=new vl,Ml=class{constructor(t){this.manager=t!==void 0?t:Xd,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ml.DEFAULT_MATERIAL_NAME="__DEFAULT";var Po=class extends ve{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Lo=class extends Po{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},fh=new ge,Jf=new U,$f=new U,Sl=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.mapType=xn,this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ns,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new De(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Jf.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jf),$f.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($f),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){fh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(fh,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,o=s?s.z/r.x:1,a=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===or||t.reversedDepth?e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+l,0,.5*a,0,.5*a+c,0,0,.5,.5,0,0,0,1),e.multiply(fh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Ga=new U,Va=new hn,ci=new U,Do=class extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ga,Va,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,ci.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(Ga,Va,ci),ci.x===1&&ci.y===1&&ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ga,Va,ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},ji=new U,Kf=new st,jf=new st,bn=class extends Do{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=lr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return lr*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ji.x,ji.y).multiplyScalar(-t/ji.z),ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ji.x,ji.y).multiplyScalar(-t/ji.z)}getViewSize(t,e){return this.getViewBounds(t,Kf,jf),e.subVectors(jf,Kf)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var bs=class extends Do{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=h*this.view.offsetY,l=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},vh=class extends Sl{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},No=class extends Po{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new vh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var nr=-90,ir=1,gr=class extends ve{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(nr,ir,t,e);s.layers=this.layers,this.add(s);let r=new bn(nr,ir,t,e);r.layers=this.layers,this.add(r);let o=new bn(nr,ir,t,e);o.layers=this.layers,this.add(o);let a=new bn(nr,ir,t,e);a.layers=this.layers,this.add(a);let l=new bn(nr,ir,t,e);l.layers=this.layers,this.add(l);let c=new bn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(let c of e)this.remove(c);if(t===Fn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=v,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(f,u,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},bl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var nu="\\[\\]\\.:\\/",Ug=new RegExp("["+nu+"]","g"),iu="[^"+nu+"]",Fg="[^"+nu.replace("\\.","")+"]",Og=/((?:WC+[\/:])*)/.source.replace("WC",iu),Bg=/(WCOD+)?/.source.replace("WCOD",Fg),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",iu),kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",iu),Gg=new RegExp("^"+Og+Bg+zg+kg+"$"),Vg=["material","materials","bones","map"],Mh=class{constructor(t,e,i){let s=i||Ie.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ie=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ug,"")}static parseTrackName(t){let e=Gg.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let l=i(a.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){ne("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){ne("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){ne("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){ne("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){ne("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){ne("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;ne("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){ne("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ie.Composite=Mh;Ie.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ie.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ie.prototype.GetterByBindingType=[Ie.prototype._getValue_direct,Ie.prototype._getValue_array,Ie.prototype._getValue_arrayElement,Ie.prototype._getValue_toArray];Ie.prototype.SetterByBindingTypeAndVersioning=[[Ie.prototype._setValue_direct,Ie.prototype._setValue_direct_setNeedsUpdate,Ie.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_array,Ie.prototype._setValue_array_setNeedsUpdate,Ie.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_arrayElement,Ie.prototype._setValue_arrayElement_setNeedsUpdate,Ie.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ie.prototype._setValue_fromArray,Ie.prototype._setValue_fromArray_setNeedsUpdate,Ie.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var DS=new Float32Array(1);var Qf=new ge,Uo=class{constructor(t,e,i=0,s=1/0){this.ray=new uo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new hr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):ne("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Qf.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Qf),this}intersectObject(t,e=!0,i=[]){return Sh(t,this,i,e),i.sort(td),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Sh(t[s],this,i,e);return i.sort(td),i}};function td(n,t){return n.distance-t.distance}function Sh(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let o=0,a=r.length;o<a;o++)Sh(r[o],t,e,!0)}}var cu=class cu{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};cu.prototype.isMatrix2=!0;var bh=cu;function su(n,t,e,i){let s=Hg(i);switch(e){case Hh:return n*t;case Mr:return n*t/s.components*s.byteLength;case Pl:return n*t/s.components*s.byteLength;case as:return n*t*2/s.components*s.byteLength;case Ll:return n*t*2/s.components*s.byteLength;case Wh:return n*t*3/s.components*s.byteLength;case ti:return n*t*4/s.components*s.byteLength;case Dl:return n*t*4/s.components*s.byteLength;case Bo:case zo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case ko:case Go:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ul:case Ol:return Math.max(n,16)*Math.max(t,8)/4;case Nl:case Fl:return Math.max(n,8)*Math.max(t,8)/2;case Bl:case zl:case Gl:case Vl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kl:case Vo:case Hl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Xl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ql:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Yl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Zl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Jl:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case $l:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Kl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case jl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Ql:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case tc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case ec:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case nc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ic:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case sc:case rc:case oc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case ac:case lc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Ho:case cc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(n){switch(n){case xn:case zh:return{byteLength:1,components:1};case vr:case kh:case Qn:return{byteLength:2,components:1};case Rl:case Il:return{byteLength:2,components:4};case jn:case Cl:case kn:return{byteLength:4,components:1};case Gh:case Vh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?Qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function dp(){let n=null,t=!1,e=null,i=null;function s(r,o){i=n.requestAnimationFrame(s),e(r,o)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Zg(n){let t=new WeakMap;function e(a,l){let c=a.array,h=a.usage,f=c.byteLength,u=n.createBuffer();n.bindBuffer(l,u),n.bufferData(l,c,h),a.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let h=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,h);else{f.sort((d,g)=>d.start-g.start);let u=0;for(let d=1;d<f.length;d++){let g=f[u],v=f[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,f[u]=v)}f.length=u+1;for(let d=0,g=f.length;d<g;d++){let v=f[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(n.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:s,remove:r,update:o}}var Jg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$g=`#ifdef USE_ALPHAHASH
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
#endif`,Kg=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,jg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qg=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,tx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,ex=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,nx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ix=`#ifdef USE_BATCHING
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
#endif`,sx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ox=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ax=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,lx=`#ifdef USE_IRIDESCENCE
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
#endif`,cx=`#ifdef USE_BUMPMAP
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
#endif`,hx=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ux=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,fx=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,dx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,mx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,gx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,xx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,_x=`#define PI 3.141592653589793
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
} // validated`,yx=`vec3 transformedNormal = objectNormal;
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
#endif`,vx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Mx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Sx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,bx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wx="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ax=`#ifdef USE_ENVMAP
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
#endif`,Ex=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Cx=`#ifdef USE_ENVMAP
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
#endif`,Rx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ix=`#ifdef USE_ENVMAP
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
#endif`,Px=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Nx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ux=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Fx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ox=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,zx=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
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
#endif
#include <lightprobes_pars_fragment>`,kx=`#ifdef USE_ENVMAP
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
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Gx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Xx=`PhysicalMaterial material;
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
#endif`,qx=`uniform sampler2D dfgLUT;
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
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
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
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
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
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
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
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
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
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Yx=`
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
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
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
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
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
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Zx=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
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
#endif`,Jx=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$x=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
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
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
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
#endif`,Kx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,jx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,t1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,e1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,n1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,i1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,s1=`#if defined( USE_POINTS_UV )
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
#endif`,r1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,o1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,a1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,l1=`#if defined( USE_MORPHCOLORS )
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
#endif`,c1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,h1=`#ifdef USE_MORPHTARGETS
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
#endif`,u1=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,f1=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,d1=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,p1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,m1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,g1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,x1=`#ifdef USE_NORMALMAP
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
#endif`,_1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,y1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,M1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,S1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b1=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,w1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,T1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,A1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,E1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,C1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,R1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,I1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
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
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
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
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,P1=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,L1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,D1=`float getShadowMask() {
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
}`,N1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,U1=`#ifdef USE_SKINNING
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
#endif`,F1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,O1=`#ifdef USE_SKINNING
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
#endif`,B1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,z1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,k1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,G1=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,V1=`#ifdef USE_TRANSMISSION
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
#endif`,H1=`#ifdef USE_TRANSMISSION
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
#endif`,W1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,q1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Y1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Z1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,J1=`uniform sampler2D t2D;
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
}`,$1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K1=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Q1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,t_=`#include <common>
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
}`,e_=`#if DEPTH_PACKING == 3200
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
}`,n_=`#define DISTANCE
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
}`,i_=`#define DISTANCE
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
}`,s_=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,r_=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,o_=`uniform float scale;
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
}`,a_=`uniform vec3 diffuse;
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
}`,l_=`#include <common>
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
}`,c_=`uniform vec3 diffuse;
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
}`,h_=`#define LAMBERT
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
}`,u_=`#define LAMBERT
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
}`,f_=`#define MATCAP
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
}`,d_=`#define MATCAP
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
}`,p_=`#define NORMAL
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
}`,m_=`#define NORMAL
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
}`,g_=`#define PHONG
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
}`,x_=`#define PHONG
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
}`,__=`#define STANDARD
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
}`,y_=`#define STANDARD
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
}`,v_=`#define TOON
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
}`,M_=`#define TOON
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
}`,S_=`uniform float size;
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
}`,b_=`uniform vec3 diffuse;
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
}`,w_=`#include <common>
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
}`,T_=`uniform vec3 color;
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
}`,A_=`uniform float rotation;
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
}`,E_=`uniform vec3 diffuse;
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
}`,ue={alphahash_fragment:Jg,alphahash_pars_fragment:$g,alphamap_fragment:Kg,alphamap_pars_fragment:jg,alphatest_fragment:Qg,alphatest_pars_fragment:tx,aomap_fragment:ex,aomap_pars_fragment:nx,batching_pars_vertex:ix,batching_vertex:sx,begin_vertex:rx,beginnormal_vertex:ox,bsdfs:ax,iridescence_fragment:lx,bumpmap_pars_fragment:cx,clipping_planes_fragment:hx,clipping_planes_pars_fragment:ux,clipping_planes_pars_vertex:fx,clipping_planes_vertex:dx,color_fragment:px,color_pars_fragment:mx,color_pars_vertex:gx,color_vertex:xx,common:_x,defaultnormal_vertex:yx,displacementmap_pars_vertex:vx,displacementmap_vertex:Mx,emissivemap_fragment:Sx,emissivemap_pars_fragment:bx,colorspace_fragment:wx,colorspace_pars_fragment:Tx,envmap_fragment:Ax,envmap_common_pars_fragment:Ex,envmap_pars_fragment:Cx,envmap_pars_vertex:Rx,envmap_physical_pars_fragment:kx,envmap_vertex:Ix,fog_vertex:Px,fog_pars_vertex:Lx,fog_fragment:Dx,fog_pars_fragment:Nx,gradientmap_pars_fragment:Ux,lightmap_pars_fragment:Fx,lights_lambert_fragment:Ox,lights_lambert_pars_fragment:Bx,lights_pars_begin:zx,lights_toon_fragment:Gx,lights_toon_pars_fragment:Vx,lights_phong_fragment:Hx,lights_phong_pars_fragment:Wx,lights_physical_fragment:Xx,lights_physical_pars_fragment:qx,lights_fragment_begin:Yx,lights_fragment_maps:Zx,lights_fragment_end:Jx,lightprobes_pars_fragment:$x,logdepthbuf_fragment:Kx,logdepthbuf_pars_fragment:jx,logdepthbuf_pars_vertex:Qx,logdepthbuf_vertex:t1,map_fragment:e1,map_pars_fragment:n1,map_particle_fragment:i1,map_particle_pars_fragment:s1,metalnessmap_fragment:r1,metalnessmap_pars_fragment:o1,morphinstance_vertex:a1,morphcolor_vertex:l1,morphnormal_vertex:c1,morphtarget_pars_vertex:h1,morphtarget_vertex:u1,normal_fragment_begin:f1,normal_fragment_maps:d1,normal_pars_fragment:p1,normal_pars_vertex:m1,normal_vertex:g1,normalmap_pars_fragment:x1,clearcoat_normal_fragment_begin:_1,clearcoat_normal_fragment_maps:y1,clearcoat_pars_fragment:v1,iridescence_pars_fragment:M1,opaque_fragment:S1,packing:b1,premultiplied_alpha_fragment:w1,project_vertex:T1,dithering_fragment:A1,dithering_pars_fragment:E1,roughnessmap_fragment:C1,roughnessmap_pars_fragment:R1,shadowmap_pars_fragment:I1,shadowmap_pars_vertex:P1,shadowmap_vertex:L1,shadowmask_pars_fragment:D1,skinbase_vertex:N1,skinning_pars_vertex:U1,skinning_vertex:F1,skinnormal_vertex:O1,specularmap_fragment:B1,specularmap_pars_fragment:z1,tonemapping_fragment:k1,tonemapping_pars_fragment:G1,transmission_fragment:V1,transmission_pars_fragment:H1,uv_pars_fragment:W1,uv_pars_vertex:X1,uv_vertex:q1,worldpos_vertex:Y1,background_vert:Z1,background_frag:J1,backgroundCube_vert:$1,backgroundCube_frag:K1,cube_vert:j1,cube_frag:Q1,depth_vert:t_,depth_frag:e_,distance_vert:n_,distance_frag:i_,equirect_vert:s_,equirect_frag:r_,linedashed_vert:o_,linedashed_frag:a_,meshbasic_vert:l_,meshbasic_frag:c_,meshlambert_vert:h_,meshlambert_frag:u_,meshmatcap_vert:f_,meshmatcap_frag:d_,meshnormal_vert:p_,meshnormal_frag:m_,meshphong_vert:g_,meshphong_frag:x_,meshphysical_vert:__,meshphysical_frag:y_,meshtoon_vert:v_,meshtoon_frag:M_,points_vert:S_,points_frag:b_,shadow_vert:w_,shadow_frag:T_,sprite_vert:A_,sprite_frag:E_},Ft={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},xi={basic:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.fog]),vertexShader:ue.meshbasic_vert,fragmentShader:ue.meshbasic_frag},lambert:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Yt(0)},envMapIntensity:{value:1}}]),vertexShader:ue.meshlambert_vert,fragmentShader:ue.meshlambert_frag},phong:{uniforms:un([Ft.common,Ft.specularmap,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,Ft.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ue.meshphong_vert,fragmentShader:ue.meshphong_frag},standard:{uniforms:un([Ft.common,Ft.envmap,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.roughnessmap,Ft.metalnessmap,Ft.fog,Ft.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag},toon:{uniforms:un([Ft.common,Ft.aomap,Ft.lightmap,Ft.emissivemap,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.gradientmap,Ft.fog,Ft.lights,{emissive:{value:new Yt(0)}}]),vertexShader:ue.meshtoon_vert,fragmentShader:ue.meshtoon_frag},matcap:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,Ft.fog,{matcap:{value:null}}]),vertexShader:ue.meshmatcap_vert,fragmentShader:ue.meshmatcap_frag},points:{uniforms:un([Ft.points,Ft.fog]),vertexShader:ue.points_vert,fragmentShader:ue.points_frag},dashed:{uniforms:un([Ft.common,Ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ue.linedashed_vert,fragmentShader:ue.linedashed_frag},depth:{uniforms:un([Ft.common,Ft.displacementmap]),vertexShader:ue.depth_vert,fragmentShader:ue.depth_frag},normal:{uniforms:un([Ft.common,Ft.bumpmap,Ft.normalmap,Ft.displacementmap,{opacity:{value:1}}]),vertexShader:ue.meshnormal_vert,fragmentShader:ue.meshnormal_frag},sprite:{uniforms:un([Ft.sprite,Ft.fog]),vertexShader:ue.sprite_vert,fragmentShader:ue.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ue.background_vert,fragmentShader:ue.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:ue.backgroundCube_vert,fragmentShader:ue.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ue.cube_vert,fragmentShader:ue.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ue.equirect_vert,fragmentShader:ue.equirect_frag},distance:{uniforms:un([Ft.common,Ft.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ue.distance_vert,fragmentShader:ue.distance_frag},shadow:{uniforms:un([Ft.lights,Ft.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:ue.shadow_vert,fragmentShader:ue.shadow_frag}};xi.physical={uniforms:un([xi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new re},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:ue.meshphysical_vert,fragmentShader:ue.meshphysical_frag};var fc={r:0,b:0,g:0},C_=new ge,pp=new re;pp.set(-1,0,0,0,1,0,0,0,1);function R_(n,t,e,i,s,r){let o=new Yt(0),a=s===!0?0:1,l,c,h=null,f=0,u=null;function d(x){let M=x.isScene===!0?x.background:null;if(M&&M.isTexture){let y=x.backgroundBlurriness>0;M=t.get(M,y)}return M}function g(x){let M=!1,y=d(x);y===null?p(o,a):y&&y.isColor&&(p(y,1),M=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(x,M){let y=d(M);y&&y.isCubeTexture?(c===void 0&&(c=new Kt(new Be(1,1,1),new zn({name:"BackgroundCubeMaterial",uniforms:Cs(xi.backgroundCube.uniforms),vertexShader:xi.backgroundCube.vertexShader,fragmentShader:xi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,A,_){this.matrixWorld.copyPosition(_.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(C_.makeRotationFromEuler(M.backgroundRotation)).transpose(),y.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(pp),c.material.toneMapped=me.getTransfer(y.colorSpace)!==we,(h!==y||f!==y.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Kt(new We(2,2),new zn({name:"BackgroundMaterial",uniforms:Cs(xi.background.uniforms),vertexShader:xi.background.vertexShader,fragmentShader:xi.background.fragmentShader,side:os,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=me.getTransfer(y.colorSpace)!==we,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=y,f=y.version,u=n.toneMapping),l.layers.enableAll(),x.unshift(l,l.geometry,l.material,0,0,null))}function p(x,M){x.getRGB(fc,eu(n)),e.buffers.color.setClear(fc.r,fc.g,fc.b,M,r)}function m(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(x,M=1){o.set(x),a=M,p(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(x){a=x,p(o,a)},render:g,addToRenderList:v,dispose:m}}function I_(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null),r=s,o=!1;function a(I,E,P,R,F){let G=!1,B=f(I,R,P,E);r!==B&&(r=B,c(r.object)),G=d(I,R,P,F),G&&g(I,R,P,F),F!==null&&t.update(F,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,y(I,E,P,R),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(F).buffer))}function l(){return n.createVertexArray()}function c(I){return n.bindVertexArray(I)}function h(I){return n.deleteVertexArray(I)}function f(I,E,P,R){let F=R.wireframe===!0,G=i[E.id];G===void 0&&(G={},i[E.id]=G);let B=I.isInstancedMesh===!0?I.id:0,j=G[B];j===void 0&&(j={},G[B]=j);let k=j[P.id];k===void 0&&(k={},j[P.id]=k);let Y=k[F];return Y===void 0&&(Y=u(l()),k[F]=Y),Y}function u(I){let E=[],P=[],R=[];for(let F=0;F<e;F++)E[F]=0,P[F]=0,R[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:P,attributeDivisors:R,object:I,attributes:{},index:null}}function d(I,E,P,R){let F=r.attributes,G=E.attributes,B=0,j=P.getAttributes();for(let k in j)if(j[k].location>=0){let $=F[k],ut=G[k];if(ut===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&(ut=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&(ut=I.instanceColor)),$===void 0||$.attribute!==ut||ut&&$.data!==ut.data)return!0;B++}return r.attributesNum!==B||r.index!==R}function g(I,E,P,R){let F={},G=E.attributes,B=0,j=P.getAttributes();for(let k in j)if(j[k].location>=0){let $=G[k];$===void 0&&(k==="instanceMatrix"&&I.instanceMatrix&&($=I.instanceMatrix),k==="instanceColor"&&I.instanceColor&&($=I.instanceColor));let ut={};ut.attribute=$,$&&$.data&&(ut.data=$.data),F[k]=ut,B++}r.attributes=F,r.attributesNum=B,r.index=R}function v(){let I=r.newAttributes;for(let E=0,P=I.length;E<P;E++)I[E]=0}function p(I){m(I,0)}function m(I,E){let P=r.newAttributes,R=r.enabledAttributes,F=r.attributeDivisors;P[I]=1,R[I]===0&&(n.enableVertexAttribArray(I),R[I]=1),F[I]!==E&&(n.vertexAttribDivisor(I,E),F[I]=E)}function x(){let I=r.newAttributes,E=r.enabledAttributes;for(let P=0,R=E.length;P<R;P++)E[P]!==I[P]&&(n.disableVertexAttribArray(P),E[P]=0)}function M(I,E,P,R,F,G,B){B===!0?n.vertexAttribIPointer(I,E,P,F,G):n.vertexAttribPointer(I,E,P,R,F,G)}function y(I,E,P,R){v();let F=R.attributes,G=P.getAttributes(),B=E.defaultAttributeValues;for(let j in G){let k=G[j];if(k.location>=0){let Y=F[j];if(Y===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(Y=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(Y=I.instanceColor)),Y!==void 0){let $=Y.normalized,ut=Y.itemSize,Pt=t.get(Y);if(Pt===void 0)continue;let J=Pt.buffer,mt=Pt.type,Et=Pt.bytesPerElement,Vt=mt===n.INT||mt===n.UNSIGNED_INT||Y.gpuType===Cl;if(Y.isInterleavedBufferAttribute){let q=Y.data,Xt=q.isInterleavedBuffer===!0?q.stride:q.itemSize,fe=Y.offset;if(q.isInstancedInterleavedBuffer||q.isInstancedBufferAttribute){for(let zt=0;zt<k.locationSize;zt++)m(k.location+zt,q.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let zt=0;zt<k.locationSize;zt++)p(k.location+zt);n.bindBuffer(n.ARRAY_BUFFER,J);for(let zt=0;zt<k.locationSize;zt++)M(k.location+zt,ut/k.locationSize,mt,$,Xt*Et,(fe+ut/k.locationSize*zt)*Et,Vt)}else{if(Y.isInstancedBufferAttribute){for(let q=0;q<k.locationSize;q++)m(k.location+q,Y.meshPerAttribute);I.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=Y.meshPerAttribute*Y.count)}else for(let q=0;q<k.locationSize;q++)p(k.location+q);n.bindBuffer(n.ARRAY_BUFFER,J);for(let q=0;q<k.locationSize;q++)M(k.location+q,ut/k.locationSize,mt,$,ut*Et,ut/k.locationSize*q*Et,Vt)}}else if(B!==void 0){let $=B[j];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(k.location,$);break;case 3:n.vertexAttrib3fv(k.location,$);break;case 4:n.vertexAttrib4fv(k.location,$);break;default:n.vertexAttrib1fv(k.location,$)}}}}x()}function w(){D();for(let I in i){let E=i[I];for(let P in E){let R=E[P];for(let F in R){let G=R[F];for(let B in G)h(G[B].object),delete G[B];delete R[F]}}delete i[I]}}function A(I){if(i[I.id]===void 0)return;let E=i[I.id];for(let P in E){let R=E[P];for(let F in R){let G=R[F];for(let B in G)h(G[B].object),delete G[B];delete R[F]}}delete i[I.id]}function _(I){for(let E in i){let P=i[E];for(let R in P){let F=P[R];if(F[I.id]===void 0)continue;let G=F[I.id];for(let B in G)h(G[B].object),delete G[B];delete F[I.id]}}}function b(I){for(let E in i){let P=i[E],R=I.isInstancedMesh===!0?I.id:0,F=P[R];if(F!==void 0){for(let G in F){let B=F[G];for(let j in B)h(B[j].object),delete B[j];delete F[G]}delete P[R],Object.keys(P).length===0&&delete i[E]}}}function D(){C(),o=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:D,resetDefaultState:C,dispose:w,releaseStatesOfGeometry:A,releaseStatesOfObject:b,releaseStatesOfProgram:_,initAttributes:v,enableAttribute:p,disableUnusedAttributes:x}}function P_(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function o(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function a(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let d=0;d<h;d++)u+=c[d];e.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a}function L_(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let _=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(_.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(_){return!(_!==ti&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(_){let b=_===Qn&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(_!==xn&&_!==kn&&!b&&i.convert(_)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(_){if(_==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";_="mediump"}return _==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Qt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),u=e.logarithmicDepthBuffer===!0&&f===!1;e.reversedDepthBuffer===!0&&f===!1&&Qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&f===!0&&Qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=n.getParameter(n.MAX_SAMPLES),A=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:y,maxSamples:w,samples:A}}function D_(n){let t=this,e=null,i=0,s=!1,r=!1,o=new Zn,a=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let d=f.length!==0||u||i!==0||s;return s=u,i=f.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,d){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,m=n.get(f);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let x=r?0:i,M=x*4,y=m.clippingState||null;l.value=y,y=h(g,u,M,d);for(let w=0;w!==M;++w)y[w]=e[w];m.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,d,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let m=d+v*4,x=u.matrixWorldInverse;a.getNormalMatrix(x),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,y=d;M!==v;++M,y+=4)o.copy(f[M]).applyMatrix4(x,a),o.normal.toArray(p,y),p[y+3]=o.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,p}}var qo=class extends wn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new fo(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Be(5,5,5),r=new zn({name:"CubemapFromEquirect",uniforms:Cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:mn,blending:ws});r.uniforms.tEquirect.value=e;let o=new Kt(s,r),a=e.minFilter;return e.minFilter===Cn&&(e.minFilter=Ve),new gr(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}},qd=256,N_=3,U_=20,mp=256,gp=16,F_=3,O_=new U,B_=new Yt,pc=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gr(1,10,null),this._boxMesh=new Kt(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:o=256,position:a=O_}=r,l=this._renderer;this._setSize(o);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let f=l.autoClear,u=l.autoClearColor,d=l.autoClearDepth,g=l.autoClearStencil,v=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,v===null&&(t.background=l.getClearColor(B_));let p=new gr(i,s,h);return p.position.copy(a),p.update(l,t),l.autoClear=f,l.autoClearColor=u,l.autoClearDepth=d,l.autoClearStencil=g,t.background=v,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(qd,Kh(t))}_fromTexture(t,e){t.mapping===As||t.mapping===yr?this._setSize(t.image.length===0?qd:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yd(t,!1,!1),i=Math.log2(t)-N_;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yd(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===As||t.mapping===yr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jd()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Zd()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=z_(),this._integrationMaterial=k_());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/gp);for(let o=0;o<=i;o++){let a=n.lodToRoughness(o,i);if(o>i-F_)r.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let l=a>0?Math.log2(e)+.5*Math.log2(6/(mp*Math.pow(a,4)))+.5:0;s.roughness.value=a,s.lodBias.value=l,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=G_());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(t,0,i),s.envMap.value=t.texture,this._renderCube(r,0,i)}};function Yd(n,t,e){return new qo(n,{minFilter:Cn,generateMipmaps:t,type:Qn,colorSpace:to,depthBuffer:e})}function Yo(n,t,e){return new zn({name:n,uniforms:t,vertexShader:ue.cube_vert,fragmentShader:e,side:mn,blending:ws,depthTest:!1,depthWrite:!1})}function z_(){return Yo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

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
	`)}function k_(){return Yo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:gp}},`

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
	`)}function G_(){return Yo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${U_}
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
	`)}function Zd(){return Yo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Jd(){return Yo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function V_(n){let t=new WeakMap,e=new WeakMap,i=null;function s(u,d=!1){return u==null?null:d?o(u):r(u)}function r(u){if(u&&u.isTexture){let d=u.mapping;if(d===Tl||d===Al)if(t.has(u)){let g=t.get(u).texture;return a(g,u.mapping)}else{let g=u.image;if(g&&g.height>0){let v=new qo(g.height);return v.fromEquirectangularTexture(n,u),t.set(u,v),u.addEventListener("dispose",c),a(v.texture,u.mapping)}else return null}}return u}function o(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){let d=u.mapping,g=d===Tl||d===Al,v=d===As||d===yr;if(g||v){let p=e.get(u),m=p!==void 0?p.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new pc(n)),p=g?i.fromEquirectangular(u,p):i.fromCubemap(u,p),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),p.texture;if(p!==void 0)return p.texture;{let x=u.image;return g&&x&&x.height>0||v&&x&&l(x)?(i===null&&(i=new pc(n)),p=g?i.fromEquirectangular(u):i.fromCubemap(u),p.texture.pmremVersion=u.pmremVersion,e.set(u,p),u.addEventListener("dispose",h),p.texture):null}}}return u}function a(u,d){return d===Tl?u.mapping=As:d===Al&&(u.mapping=yr),u}function l(u){let d=0,g=6;for(let v=0;v<g;v++)u[v]!==void 0&&d++;return d===g}function c(u){let d=u.target;d.removeEventListener("dispose",c);let g=t.get(d);g!==void 0&&(t.delete(d),g.dispose())}function h(u){let d=u.target;d.removeEventListener("dispose",h);let g=e.get(d);g!==void 0&&(e.delete(d),g.dispose())}function f(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:f}}function H_(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Zr("WebGLRenderer: "+i+" extension not supported."),s}}}function W_(n,t,e,i){let s={},r=new WeakMap,o=new FinalizationRegistry(g=>delete s[g]);function a(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",a),delete s[g.id],o.unregister(g);let v=r.get(g);v&&(t.remove(v),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,v){return s[v.id]!==void 0||(v.addEventListener("dispose",a),s[v.id]=new WeakRef(v),o.register(v,v.id,v),e.memory.geometries++),v}function h(g){let v=g.attributes;for(let p in v)t.update(v[p],n.ARRAY_BUFFER)}function f(g){let v=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let x=v!==null?v.array.length:p.array.length/3-1,M=p.count>=65535?co:lo,y=new M(Math.ceil(x/3)*6,1),w=y.array;if(v!==null){let _=v.array;m=v.version;for(let b=0,D=0;b<x;b+=3){let C=_[b+0],I=_[b+1],E=_[b+2];w[D++]=C,w[D++]=I,w[D++]=I,w[D++]=E,w[D++]=E,w[D++]=C}}else{m=p.version;for(let _=0,b=0;_<x;_+=3){let D=_+0,C=_+1,I=_+2;w[b++]=D,w[b++]=C,w[b++]=C,w[b++]=I,w[b++]=I,w[b++]=D}}y.version=m;let A=r.get(g);A&&t.remove(A),r.set(g,y)}function u(g){let v=r.get(g);if(v){let p=g.index;p!==null&&v.version<p.version&&f(g)}else f(g);return r.get(g)}function d(){for(let g in s){let v=s[g].deref();v!==void 0&&l(v)}}return{get:c,update:h,getWireframeAttribute:u,dispose:d}}function X_(n,t,e){let i;function s(f){i=f}let r,o;function a(f){r=f.type,o=f.bytesPerElement}function l(f,u){n.drawElements(i,u,r,f*o),e.update(u,i,1)}function c(f,u,d){d!==0&&(n.drawElementsInstanced(i,u,r,f*o,d),e.update(u,i,d))}function h(f,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,f,0,d);let v=0;for(let p=0;p<d;p++)v+=u[p];e.update(v,i,1)}this.setMode=s,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function q_(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:ne("WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Y_(n,t,e){let i=new WeakMap,s=new De;function r(o,a,l){let c=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(a);if(u===void 0||u.count!==f){let D=function(){_.dispose(),i.delete(a),a.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();let d=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],m=a.morphAttributes.normal||[],x=a.morphAttributes.color||[],M=0;d===!0&&(M=1),g===!0&&(M=2),v===!0&&(M=3);let y=a.attributes.position.count*M,w=1;y>t.maxTextureSize&&(w=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let A=new Float32Array(y*w*4*f),_=new so(A,y,w,f);_.type=kn,_.needsUpdate=!0;let b=M*4;for(let C=0;C<f;C++){let I=p[C],E=m[C],P=x[C],R=y*w*4*C;for(let F=0;F<I.count;F++){let G=F*b;d===!0&&(s.fromBufferAttribute(I,F),A[R+G+0]=s.x,A[R+G+1]=s.y,A[R+G+2]=s.z,A[R+G+3]=0),g===!0&&(s.fromBufferAttribute(E,F),A[R+G+4]=s.x,A[R+G+5]=s.y,A[R+G+6]=s.z,A[R+G+7]=0),v===!0&&(s.fromBufferAttribute(P,F),A[R+G+8]=s.x,A[R+G+9]=s.y,A[R+G+10]=s.z,A[R+G+11]=P.itemSize===4?s.w:1)}}u={count:f,texture:_,size:new st(y,w)},i.set(a,u),a.addEventListener("dispose",D)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Z_(n,t,e,i,s){let r=new WeakMap;function o(c){let h=s.render.frame,f=c.geometry,u=t.get(c,f);if(r.get(u)!==h&&(t.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let d=c.skeleton;r.get(d)!==h&&(d.update(),r.set(d,h))}return u}function a(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var J_={[Ph]:"LINEAR_TONE_MAPPING",[Lh]:"REINHARD_TONE_MAPPING",[Dh]:"CINEON_TONE_MAPPING",[Nh]:"ACES_FILMIC_TONE_MAPPING",[Fh]:"AGX_TONE_MAPPING",[Oh]:"NEUTRAL_TONE_MAPPING",[Uh]:"CUSTOM_TONE_MAPPING"};function $_(n,t,e,i,s,r){let o=new wn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,l=null,c=null,h=new xe;h.setAttribute("position",new Ht([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ht([0,2,0,0,2,0],2));let f=new cl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Kt(h,f),d=new bs(-1,1,1,-1,0,1),g=null,v=null,p=!1,m,x=null,M=[],y=!1;this.setSize=function(w,A){o.setSize(w,A),a!==null&&a.setSize(w,A),l!==null&&l.setSize(w,A);for(let _=0;_<M.length;_++){let b=M[_];b.setSize&&b.setSize(w,A)}},this.setEffects=function(w){M=w,y=M.length>0&&M[0].isRenderPass===!0;let A=o.width,_=o.height;M.length>0&&a===null&&(a=new wn(A,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}),l=new wn(A,_,{type:Qn,depthBuffer:!1,stencilBuffer:!1}));let b=s===!0&&M.some(D=>D.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&c===null&&(c=new zi(A,_),r===!0&&(c.format=ki,c.type=Es)),o.dispose(),o.depthTexture=b?c:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let D=0;D<M.length;D++){let C=M[D];C.setSize&&C.setSize(A,_),b&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(w,A){if(p||w.toneMapping===mi&&M.length===0)return!1;if(x=A,A!==null){let _=A.width,b=A.height;(o.width!==_||o.height!==b)&&this.setSize(_,b)}return y===!1&&w.setRenderTarget(o),m=w.toneMapping,w.toneMapping=mi,!0},this.hasRenderPass=function(){return y},this.end=function(w,A){w.toneMapping=m,p=!0;let _=o,b=a;for(let D=0;D<M.length;D++){let C=M[D];C.enabled!==!1&&(C.render(w,b,_,A),C.needsSwap!==!1&&(_=b,b=b===a?l:a))}if(g!==w.outputColorSpace||v!==w.toneMapping){g=w.outputColorSpace,v=w.toneMapping,f.defines={},me.getTransfer(g)===we&&(f.defines.SRGB_TRANSFER="");let D=J_[v];D&&(f.defines[D]=""),f.needsUpdate=!0}f.uniforms.tDiffuse.value=_.texture,w.setRenderTarget(x),w.render(u,d),x=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),l!==null&&l.dispose(),h.dispose(),f.dispose()}}var xp=new pn,_p=new zi(1,1),yp=new po(1),vp=new so,Mp=new nl,Sp=new fo,$d=[],Kd=[],jd=new Float32Array(16),Qd=new Float32Array(9),tp=new Float32Array(4);function br(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$d[s];if(r===void 0&&(r=new Float32Array(s),$d[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function $e(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function gc(n,t){let e=Kd[t];e===void 0&&(e=new Int32Array(t),Kd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function K_(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function j_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),$e(e,t)}}function Q_(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),$e(e,t)}}function ty(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),$e(e,t)}}function ey(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;tp.set(i),n.uniformMatrix2fv(this.addr,!1,tp),$e(e,i)}}function ny(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;Qd.set(i),n.uniformMatrix3fv(this.addr,!1,Qd),$e(e,i)}}function iy(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),$e(e,t)}else{if(Je(e,i))return;jd.set(i),n.uniformMatrix4fv(this.addr,!1,jd),$e(e,i)}}function sy(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function ry(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),$e(e,t)}}function oy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),$e(e,t)}}function ay(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),$e(e,t)}}function ly(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function cy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),$e(e,t)}}function hy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),$e(e,t)}}function uy(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),$e(e,t)}}function xc(n){return n.version===0&&(n.compareFunction=Yh,n.needsUpdate=!0),n}function fy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=xc(_p):r=xp,e.setTexture2D(t||r,s)}function dy(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Mp,s)}function py(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=xc(yp):r=Sp,e.setTextureCube(t||r,s)}function my(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||vp,s)}function gy(n){switch(n){case 5126:return K_;case 35664:return j_;case 35665:return Q_;case 35666:return ty;case 35674:return ey;case 35675:return ny;case 35676:return iy;case 5124:case 35670:return sy;case 35667:case 35671:return ry;case 35668:case 35672:return oy;case 35669:case 35673:return ay;case 5125:return ly;case 36294:return cy;case 36295:return hy;case 36296:return uy;case 35678:case 36198:case 36298:case 36306:case 35682:return fy;case 35679:case 36299:case 36307:return dy;case 35680:case 36300:case 36308:case 36293:return py;case 36289:case 36303:case 36311:case 36292:return my}}function xy(n,t){n.uniform1fv(this.addr,t)}function _y(n,t){let e=br(t,this.size,2);n.uniform2fv(this.addr,e)}function yy(n,t){let e=br(t,this.size,3);n.uniform3fv(this.addr,e)}function vy(n,t){let e=br(t,this.size,4);n.uniform4fv(this.addr,e)}function My(n,t){let e=br(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Sy(n,t){let e=br(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function by(n,t){let e=br(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function wy(n,t){n.uniform1iv(this.addr,t)}function Ty(n,t){n.uniform2iv(this.addr,t)}function Ay(n,t){n.uniform3iv(this.addr,t)}function Ey(n,t){n.uniform4iv(this.addr,t)}function Cy(n,t){n.uniform1uiv(this.addr,t)}function Ry(n,t){n.uniform2uiv(this.addr,t)}function Iy(n,t){n.uniform3uiv(this.addr,t)}function Py(n,t){n.uniform4uiv(this.addr,t)}function Ly(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let o;this.type===n.SAMPLER_2D_SHADOW?o=xc(_p):o=xp;for(let a=0;a!==s;++a)e.setTexture2D(t[a]||o,r[a])}function Dy(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Mp,r[o])}function Ny(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));let o;this.type===n.SAMPLER_CUBE_SHADOW?o=xc(yp):o=Sp;for(let a=0;a!==s;++a)e.setTextureCube(t[a]||o,r[a])}function Uy(n,t,e){let i=this.cache,s=t.length,r=gc(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),$e(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||vp,r[o])}function Fy(n){switch(n){case 5126:return xy;case 35664:return _y;case 35665:return yy;case 35666:return vy;case 35674:return My;case 35675:return Sy;case 35676:return by;case 5124:case 35670:return wy;case 35667:case 35671:return Ty;case 35668:case 35672:return Ay;case 35669:case 35673:return Ey;case 5125:return Cy;case 36294:return Ry;case 36295:return Iy;case 36296:return Py;case 35678:case 36198:case 36298:case 36306:case 35682:return Ly;case 35679:case 36299:case 36307:return Dy;case 35680:case 36300:case 36308:case 36293:return Ny;case 36289:case 36303:case 36311:case 36292:return Uy}}var fu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=gy(e.type)}},du=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Fy(e.type)}},pu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],i)}}},hu=/(\w+)(\])?(\[|\.)?/g;function ep(n,t){n.seq.push(t),n.map[t.id]=t}function Oy(n,t,e){let i=n.name,s=i.length;for(hu.lastIndex=0;;){let r=hu.exec(i),o=hu.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ep(e,c===void 0?new fu(a,n,t):new du(a,n,t));break}else{let f=e.map[a];f===void 0&&(f=new pu(a),ep(e,f)),e=f}}}var Sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<i;++o){let a=t.getActiveUniform(e,o),l=t.getUniformLocation(e,a.name);Oy(a,l,this)}let s=[],r=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(o):r.push(o);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&i.push(o)}return i}};function np(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var By=37297,zy=0;function ky(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}var ip=new re;function Gy(n){me._getMatrix(ip,me.workingColorSpace,n);let t=`mat3( ${ip.elements.map(e=>e.toFixed(4))} )`;switch(me.getTransfer(n)){case eo:return[t,"LinearTransferOETF"];case we:return[t,"sRGBTransferOETF"];default:return Qt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function sp(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+ky(n.getShaderSource(t),a)}else return r}function Vy(n,t){let e=Gy(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hy={[Ph]:"Linear",[Lh]:"Reinhard",[Dh]:"Cineon",[Nh]:"ACESFilmic",[Fh]:"AgX",[Oh]:"Neutral",[Uh]:"Custom"};function Wy(n,t){let e=Hy[t];return e===void 0?(Qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var dc=new U;function Xy(){me.getLuminanceCoefficients(dc);let n=dc.x.toFixed(4),t=dc.y.toFixed(4),e=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qy(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xo).join(`
`)}function Yy(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Zy(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),o=r.name,a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function Xo(n){return n!==""}function rp(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function op(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Jy=/^[ \t]*#include +<([\w\d./]+)>/gm;function mu(n){return n.replace(Jy,$y)}function $y(n,t){let e=ue[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return mu(e)}var Ky=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ap(n){return n.replace(Ky,jy)}function jy(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function lp(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Qy={[Fo]:"SHADOWMAP_TYPE_PCF",[xr]:"SHADOWMAP_TYPE_VSM"};function tv(n){return Qy[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var ev={[yr]:"ENVMAP_MODE_REFRACTION"};function nv(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":ev[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var iv={[Ih]:"ENVMAP_BLENDING_MULTIPLY",[Sd]:"ENVMAP_BLENDING_MIX",[bd]:"ENVMAP_BLENDING_ADD"};function sv(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":iv[n.combine]||"ENVMAP_BLENDING_NONE"}function rv(n,t,e,i){let s=n.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,l=tv(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nv(e),f=sv(e),u=qy(e),d=Yy(r),g=s.createProgram(),v,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(v=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),v.length>0&&(v+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Xo).join(`
`),p.length>0&&(p+=`
`)):(v=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xo).join(`
`),p=[lp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mi?"#define TONE_MAPPING":"",e.toneMapping!==mi?ue.tonemapping_pars_fragment:"",e.toneMapping!==mi?Wy("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ue.colorspace_pars_fragment,Vy("linearToOutputTexel",e.outputColorSpace),Xy(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xo).join(`
`)),o=mu(o),o=rp(o,e),o=op(o,e),a=mu(a),a=rp(a,e),a=op(a,e),o=ap(o),a=ap(a),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let x=m+v+o,M=m+p+a,y=np(s,s.VERTEX_SHADER,x),w=np(s,s.FRAGMENT_SHADER,M);s.attachShader(g,y),s.attachShader(g,w),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function A(C){if(n.debug.checkShaderErrors){let I=s.getProgramInfoLog(g)||"",E=s.getShaderInfoLog(y)||"",P=s.getShaderInfoLog(w)||"",R=I.trim(),F=E.trim(),G=P.trim(),B=!0,j=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,y,w);else{let k=sp(s,y,"vertex"),Y=sp(s,w,"fragment");ne("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+R+`
`+k+`
`+Y)}else R!==""?Qt("WebGLProgram: Program Info Log:",R):(F===""||G==="")&&(j=!1);j&&(C.diagnostics={runnable:B,programLog:R,vertexShader:{log:F,prefix:v},fragmentShader:{log:G,prefix:p}})}s.deleteShader(y),s.deleteShader(w),_=new Sr(s,g),b=Zy(s,g)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,By)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=zy++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=y,this.fragmentShader=w,this}var ov=0,gu=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new xu(t),e.set(t,i)),i}},xu=class{constructor(t){this.id=ov++,this.code=t,this.usedTimes=0}};function av(n){return n===as||n===Vo||n===Ho}function lv(n,t,e,i,s,r){let o=new hr,a=new gu,l=new Set,c=[],h=new Map,f=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(_){return l.add(_),_===0?"uv":`uv${_}`}function g(_,b,D,C,I,E){let P=C.fog,R=I.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,G=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,B=t.get(_.envMap||F,G),j=u[_.type],k=i.precision;_.precision!==null&&(k=i.getMaxPrecision(_.precision),k!==_.precision&&Qt("WebGLProgram.getParameters:",_.precision,"not supported, using",k,"instead."));let Y=R.morphAttributes.position||R.morphAttributes.normal||R.morphAttributes.color,$=Y!==void 0?Y.length:0,ut=0;R.morphAttributes.position!==void 0&&(ut=1),R.morphAttributes.normal!==void 0&&(ut=2),R.morphAttributes.color!==void 0&&(ut=3);let Pt,J,mt,Et;if(j){let Lt=xi[j];Pt=Lt.vertexShader,J=Lt.fragmentShader}else{Pt=_.vertexShader,J=_.fragmentShader;let Lt=a.getVertexShaderStage(_),he=a.getFragmentShaderStage(_);a.update(_,Lt,he),mt=Lt.id,Et=he.id}let Vt=n.getRenderTarget(),q=n.state.buffers.depth.getReversed(),Xt=I.isInstancedMesh===!0,fe=I.isBatchedMesh===!0,zt=!!_.map,Jt=!!_.matcap,te=!!B,K=te&&B.isPMREMTexture===!0,ot=!!_.aoMap,at=!!_.lightMap,Rt=!!_.bumpMap&&_.wireframe===!1,yt=!!_.normalMap,Ut=!!_.displacementMap,Bt=!!_.emissiveMap,oe=!!_.metalnessMap,le=!!_.roughnessMap,ie=_.anisotropy>0,z=_.clearcoat>0,Pe=_.diffuseRoughness>0,se=_.dispersion>0,Me=_.retroreflectivity>0,Ct=_.iridescence>0,pe=_.sheen>0,qt=_.transmission>0,ee=ie&&!!_.anisotropyMap,L=z&&!!_.clearcoatMap,T=z&&!!_.clearcoatNormalMap,Z=z&&!!_.clearcoatRoughnessMap,ct=Pe&&!!_.diffuseRoughnessMap,nt=Ct&&!!_.iridescenceMap,wt=Ct&&!!_.iridescenceThicknessMap,dt=pe&&!!_.sheenColorMap,tt=pe&&!!_.sheenRoughnessMap,et=!!_.specularMap,xt=!!_.specularColorMap,O=!!_.specularIntensityMap,it=qt&&!!_.transmissionMap,Q=qt&&!!_.thicknessMap,vt=!!_.gradientMap,gt=!!_.alphaMap,Mt=_.alphaTest>0,Wt=!!_.alphaHash,ce=!!_.extensions,ft=mi;_.toneMapped&&(Vt===null||Vt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let $t=K?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,jt={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Pt,fragmentShader:J,defines:_.defines,customVertexShaderID:mt,customFragmentShaderID:Et,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:k,batching:fe,batchingColor:fe&&I._colorsTexture!==null,instancing:Xt,instancingColor:Xt&&I.instanceColor!==null,instancingMorph:Xt&&I.morphTexture!==null,outputColorSpace:Vt===null?n.outputColorSpace:Vt.isXRRenderTarget===!0?Vt.texture.colorSpace:me.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:zt,matcap:Jt,envMap:te,envMapMode:te&&B.mapping,envMapPMREM:K,envMapMaxLod:K?$t.length-1:null,envMapSize:K?$t[0].width:null,aoMap:ot,lightMap:at,bumpMap:Rt,normalMap:yt,displacementMap:Ut,emissiveMap:Bt,normalMapObjectSpace:yt&&_.normalMapType===Ad,normalMapTangentSpace:yt&&_.normalMapType===hc,packedNormalMap:yt&&_.normalMapType===hc&&av(_.normalMap.format),metalnessMap:oe,roughnessMap:le,anisotropy:ie,anisotropyMap:ee,clearcoat:z,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:Z,diffuseRoughness:Pe,diffuseRoughnessMap:ct,dispersion:se,retroreflection:Me,iridescence:Ct,iridescenceMap:nt,iridescenceThicknessMap:wt,sheen:pe,sheenColorMap:dt,sheenRoughnessMap:tt,specularMap:et,specularColorMap:xt,specularIntensityMap:O,transmission:qt,transmissionMap:it,thicknessMap:Q,gradientMap:vt,opaque:_.transparent===!1&&_.blending===_r&&_.alphaToCoverage===!1,alphaMap:gt,alphaTest:Mt,alphaHash:Wt,combine:_.combine,mapUv:zt&&d(_.map.channel),aoMapUv:ot&&d(_.aoMap.channel),lightMapUv:at&&d(_.lightMap.channel),bumpMapUv:Rt&&d(_.bumpMap.channel),normalMapUv:yt&&d(_.normalMap.channel),displacementMapUv:Ut&&d(_.displacementMap.channel),emissiveMapUv:Bt&&d(_.emissiveMap.channel),metalnessMapUv:oe&&d(_.metalnessMap.channel),roughnessMapUv:le&&d(_.roughnessMap.channel),anisotropyMapUv:ee&&d(_.anisotropyMap.channel),clearcoatMapUv:L&&d(_.clearcoatMap.channel),clearcoatNormalMapUv:T&&d(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Z&&d(_.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ct&&d(_.diffuseRoughnessMap.channel),iridescenceMapUv:nt&&d(_.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&d(_.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&d(_.sheenColorMap.channel),sheenRoughnessMapUv:tt&&d(_.sheenRoughnessMap.channel),specularMapUv:et&&d(_.specularMap.channel),specularColorMapUv:xt&&d(_.specularColorMap.channel),specularIntensityMapUv:O&&d(_.specularIntensityMap.channel),transmissionMapUv:it&&d(_.transmissionMap.channel),thicknessMapUv:Q&&d(_.thicknessMap.channel),alphaMapUv:gt&&d(_.alphaMap.channel),vertexTangents:!!R.attributes.tangent&&(yt||ie),vertexNormals:!!R.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!R.attributes.color&&R.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!R.attributes.uv&&(zt||gt),fog:!!P,useFog:_.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||R.attributes.normal===void 0&&yt===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:q,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:R.attributes.position!==void 0,morphTargets:R.morphAttributes.position!==void 0,morphNormals:R.morphAttributes.normal!==void 0,morphColors:R.morphAttributes.color!==void 0,morphTargetsCount:$,morphTextureStride:ut,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:E.filter(Lt=>Lt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,decodeVideoTexture:zt&&_.map.isVideoTexture===!0&&me.getTransfer(_.map.colorSpace)===we,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&me.getTransfer(_.emissiveMap.colorSpace)===we,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ue,flipSided:_.side===mn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:ce&&_.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&_.extensions.multiDraw===!0||fe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return jt.vertexUv1s=l.has(1),jt.vertexUv2s=l.has(2),jt.vertexUv3s=l.has(3),l.clear(),jt}function v(_){let b=[];if(_.shaderID?b.push(_.shaderID):(b.push(_.customVertexShaderID),b.push(_.customFragmentShaderID)),_.defines!==void 0)for(let D in _.defines)b.push(D),b.push(_.defines[D]);return _.isRawShaderMaterial===!1&&(p(b,_),m(b,_),b.push(n.outputColorSpace)),b.push(_.customProgramCacheKey),b.join()}function p(_,b){_.push(b.precision),_.push(b.outputColorSpace),_.push(b.envMapMode),_.push(b.envMapPMREM),_.push(b.envMapMaxLod),_.push(b.envMapSize),_.push(b.mapUv),_.push(b.alphaMapUv),_.push(b.lightMapUv),_.push(b.aoMapUv),_.push(b.bumpMapUv),_.push(b.normalMapUv),_.push(b.displacementMapUv),_.push(b.emissiveMapUv),_.push(b.metalnessMapUv),_.push(b.roughnessMapUv),_.push(b.anisotropyMapUv),_.push(b.clearcoatMapUv),_.push(b.clearcoatNormalMapUv),_.push(b.clearcoatRoughnessMapUv),_.push(b.diffuseRoughnessMapUv),_.push(b.iridescenceMapUv),_.push(b.iridescenceThicknessMapUv),_.push(b.sheenColorMapUv),_.push(b.sheenRoughnessMapUv),_.push(b.specularMapUv),_.push(b.specularColorMapUv),_.push(b.specularIntensityMapUv),_.push(b.transmissionMapUv),_.push(b.thicknessMapUv),_.push(b.combine),_.push(b.fogExp2),_.push(b.sizeAttenuation),_.push(b.morphTargetsCount),_.push(b.numSunLights),_.push(b.numDirLights),_.push(b.numPointLights),_.push(b.numSpotLights),_.push(b.numSpotLightMaps),_.push(b.numHemiLights),_.push(b.numRectAreaLights),_.push(b.numSunLightShadows),_.push(b.numDirLightShadows),_.push(b.numPointLightShadows),_.push(b.numSpotLightShadows),_.push(b.numSpotLightShadowsWithMaps),_.push(b.numLightProbes),_.push(b.numLightProbeGrids),_.push(b.shadowMapType),_.push(b.toneMapping),_.push(b.numClippingPlanes),_.push(b.numClipIntersection),_.push(b.depthPacking)}function m(_,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),_.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),_.push(o.mask)}function x(_){let b=u[_.type],D;if(b){let C=xi[b];D=Hd.clone(C.uniforms)}else D=_.uniforms;return D}function M(_,b){let D=h.get(b);return D!==void 0?++D.usedTimes:(D=new rv(n,b,_,s),c.push(D),h.set(b,D)),D}function y(_){if(--_.usedTimes===0){let b=c.indexOf(_);c[b]=c[c.length-1],c.pop(),h.delete(_.cacheKey),_.destroy()}}function w(_){a.remove(_)}function A(){a.dispose()}return{getParameters:g,getProgramCacheKey:v,getUniforms:x,acquireProgram:M,releaseProgram:y,releaseShaderCache:w,programs:c,dispose:A}}function cv(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,l){n.get(o)[a]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function hv(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function cp(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(u){let d=0;return u.isInstancedMesh&&(d+=2),u.isSkinnedMesh&&(d+=1),d}function a(u,d,g,v,p,m){let x=n[t];return x===void 0?(x={id:u.id,object:u,geometry:d,material:g,materialVariant:o(u),groupOrder:v,renderOrder:u.renderOrder,z:p,group:m},n[t]=x):(x.id=u.id,x.object=u,x.geometry=d,x.material=g,x.materialVariant=o(u),x.groupOrder=v,x.renderOrder=u.renderOrder,x.z=p,x.group=m),t++,x}function l(u,d,g,v,p,m,x){x.reversedDepth===!0&&(p=-p);let M=a(u,d,g,v,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(u,d,g,v,p,m){let x=a(u,d,g,v,p,m);g.transmission>0?i.unshift(x):g.transparent===!0?s.unshift(x):e.unshift(x)}function h(u,d){e.length>1&&e.sort(u||hv),i.length>1&&i.sort(d||cp),s.length>1&&s.sort(d||cp)}function f(){for(let u=t,d=n.length;u<d;u++){let g=n[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:f,sort:h}}function uv(){let n=new WeakMap;function t(i,s){let r=n.get(i),o;return r===void 0?(o=new hp,n.set(i,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function fv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new U,color:new Yt};break;case"SpotLight":e={position:new U,direction:new U,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new U,halfWidth:new U,halfHeight:new U};break}return n[t.id]=e,e}}}function dv(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var pv=0;function mv(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function gv(n){let t=new fv,e=dv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let s=new U,r=new ge,o=new ge;function a(c){let h=0,f=0,u=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let d=0,g=0,v=0,p=0,m=0,x=0,M=0,y=0,w=0,A=0,_=0,b=0,D=0,C=0;c.sort(mv);for(let E=0,P=c.length;E<P;E++){let R=c[E],F=R.color,G=R.intensity,B=R.distance,j=null;if(R.shadow&&R.shadow.map&&(R.shadow.map.texture.format===as?j=R.shadow.map.texture:j=R.shadow.map.depthTexture||R.shadow.map.texture),R.isAmbientLight)h+=F.r*G,f+=F.g*G,u+=F.b*G;else if(R.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(R.sh.coefficients[k],G);C++}else if(R.isSunLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize.copy(Y.mapSize).multiply(Y.getFrameExtents()),i.sunShadow[g]=$,i.sunShadowMap[g]=j;let ut=Y.getViewportCount();for(let Pt=0;Pt<ut;Pt++)i.sunShadowMatrix[v+Pt]=Y.getMatrix(Pt),i.sunShadowCascade[v+Pt]=Y._cascadeData[Pt];v+=ut,g++}i.sun[d]=k,d++}else if(R.isDirectionalLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.directionalShadow[p]=$,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=R.shadow.matrix,w++}i.directional[p]=k,p++}else if(R.isSpotLight){let k=t.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(F).multiplyScalar(G),k.distance=B,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,i.spot[x]=k;let Y=R.shadow;if(R.map&&(i.spotLightMap[b]=R.map,b++,Y.updateMatrices(R),R.castShadow&&D++),i.spotLightMatrix[x]=Y.matrix,R.castShadow){let $=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,i.spotShadow[x]=$,i.spotShadowMap[x]=j,_++}x++}else if(R.isRectAreaLight){let k=t.get(R);k.color.copy(F).multiplyScalar(G),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),i.rectArea[M]=k,M++}else if(R.isPointLight){let k=t.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Y=R.shadow,$=e.get(R);$.shadowIntensity=Y.intensity,$.shadowBias=Y.bias,$.shadowNormalBias=Y.normalBias,$.shadowRadius=Y.radius,$.shadowMapSize=Y.mapSize,$.shadowCameraNear=Y.camera.near,$.shadowCameraFar=Y.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=R.shadow.matrix,A++}i.point[m]=k,m++}else if(R.isHemisphereLight){let k=t.get(R);k.skyColor.copy(R.color).multiplyScalar(G),k.groundColor.copy(R.groundColor).multiplyScalar(G),i.hemi[y]=k,y++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ft.LTC_FLOAT_1,i.rectAreaLTC2=Ft.LTC_FLOAT_2):(i.rectAreaLTC1=Ft.LTC_HALF_1,i.rectAreaLTC2=Ft.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let I=i.hash;(I.sunLength!==d||I.directionalLength!==p||I.pointLength!==m||I.spotLength!==x||I.rectAreaLength!==M||I.hemiLength!==y||I.numSunShadows!==g||I.numDirectionalShadows!==w||I.numPointShadows!==A||I.numSpotShadows!==_||I.numSpotMaps!==b||I.numLightProbes!==C)&&(i.sun.length=d,i.directional.length=p,i.spot.length=x,i.rectArea.length=M,i.point.length=m,i.hemi.length=y,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=w,i.directionalShadowMap.length=w,i.directionalShadowMatrix.length=w,i.pointShadow.length=A,i.pointShadowMap.length=A,i.pointShadowMatrix.length=A,i.spotShadow.length=_,i.spotShadowMap.length=_,i.spotLightMatrix.length=_+b-D,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=C,I.sunLength=d,I.directionalLength=p,I.pointLength=m,I.spotLength=x,I.rectAreaLength=M,I.hemiLength=y,I.numSunShadows=g,I.numDirectionalShadows=w,I.numPointShadows=A,I.numSpotShadows=_,I.numSpotMaps=b,I.numLightProbes=C,i.version=pv++)}function l(c,h){let f=0,u=0,d=0,g=0,v=0,p=0,m=h.matrixWorldInverse;for(let x=0,M=c.length;x<M;x++){let y=c[x];if(y.isSunLight){let w=i.sun[f];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),f++}else if(y.isDirectionalLight){let w=i.directional[u];w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),u++}else if(y.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),w.direction.setFromMatrixPosition(y.matrixWorld),s.setFromMatrixPosition(y.target.matrixWorld),w.direction.sub(s),w.direction.transformDirection(m),g++}else if(y.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),o.identity(),r.copy(y.matrixWorld),r.premultiply(m),o.extractRotation(r),w.halfWidth.set(y.width*.5,0,0),w.halfHeight.set(0,y.height*.5,0),w.halfWidth.applyMatrix4(o),w.halfHeight.applyMatrix4(o),v++}else if(y.isPointLight){let w=i.point[d];w.position.setFromMatrixPosition(y.matrixWorld),w.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){let w=i.hemi[p];w.direction.setFromMatrixPosition(y.matrixWorld),w.direction.transformDirection(m),p++}}}return{setup:a,setupView:l,state:i}}function up(n){let t=new gv(n),e=[],i=[],s=[];function r(f){h.camera=f,e.length=0,i.length=0,s.length=0}function o(f){f.isLightProbeGrid?s.push(f):e.push(f)}function a(f){i.push(f)}function l(){t.setup(e),s.sort((f,u)=>f.priority-u.priority||f.id-u.id)}function c(f){t.setupView(e,f)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function xv(n){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new up(n),t.set(s,[a])):r>=o.length?(a=new up(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}var _v=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yv=`uniform sampler2D shadow_pass;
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
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],Mv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],fp=new ge,Wo=new U,uu=new U;function Sv(n,t,e){let i=new ns,s=new st,r=new st,o=new De,a=new hl,l=new ul,c={},h=e.maxTextureSize,f={[os]:mn,[mn]:os,[Ue]:Ue},u=new zn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:_v,fragmentShader:yv}),d=u.clone();d.defines.HORIZONTAL_PASS=1;let g=new xe;g.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Kt(g,u),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fo;let m=this.type;this.render=function(A,_,b){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||A.length===0)return;this.type===id&&(Qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Fo);let D=n.getRenderTarget(),C=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),E=n.state;E.setBlending(ws),E.buffers.depth.getReversed()===!0?E.buffers.color.setClear(0,0,0,0):E.buffers.color.setClear(1,1,1,1),E.buffers.depth.setTest(!0),E.setScissorTest(!1);let P=m!==this.type;P&&_.traverse(function(R){R.material&&(Array.isArray(R.material)?R.material.forEach(F=>F.needsUpdate=!0):R.material.needsUpdate=!0)});for(let R=0,F=A.length;R<F;R++){let G=A[R],B=G.shadow;if(B===void 0){Qt("WebGLShadowMap:",G,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let j=B.getFrameExtents();s.multiply(j),r.copy(B.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/j.x),s.x=r.x*j.x,B.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/j.y),s.y=r.y*j.y,B.mapSize.y=r.y));let k=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=k,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===xr){if(G.isPointLight){Qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new wn(s.x,s.y,{format:as,type:Qn,minFilter:Ve,magFilter:Ve,generateMipmaps:!1}),B.map.texture.name=G.name+".shadowMap",B.map.depthTexture=new zi(s.x,s.y,kn),B.map.depthTexture.name=G.name+".shadowMapDepth",B.map.depthTexture.format=Fi,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn}else G.isPointLight?(B.map=new qo(s.x),B.map.depthTexture=new po(s.x,jn)):(B.map=new wn(s.x,s.y),B.map.depthTexture=new zi(s.x,s.y,jn)),B.map.depthTexture.name=G.name+".shadowMap",B.map.depthTexture.format=Fi,this.type===Fo?(B.map.depthTexture.compareFunction=k?qh:Xh,B.map.depthTexture.minFilter=Ve,B.map.depthTexture.magFilter=Ve):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=tn,B.map.depthTexture.magFilter=tn);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let Y=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();G.isPointLight!==!0&&B.updateMatrices(G,b);let $=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:b.layers;for(let ut=0;ut<Y;ut++){let Pt=B.getCamera(ut);if(G.isPointLight){let J=B.camera,mt=B.matrix,Et=G.distance||J.far;Et!==J.far&&(J.far=Et,J.updateProjectionMatrix()),Wo.setFromMatrixPosition(G.matrixWorld),J.position.copy(Wo),uu.copy(J.position),uu.add(vv[ut]),J.up.copy(Mv[ut]),J.lookAt(uu),J.updateMatrixWorld(),mt.makeTranslation(-Wo.x,-Wo.y,-Wo.z),fp.multiplyMatrices(J.projectionMatrix,J.matrixWorldInverse),B._frustum.setFromProjectionMatrix(fp,J.coordinateSystem,J.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ut),n.clear();else{ut===0&&(n.setRenderTarget(B.map),n.clear());let J=B.getViewport(ut);o.set(r.x*J.x,r.y*J.y,r.x*J.z,r.y*J.w),E.viewport(o)}i=B.getFrustum(ut),y(_,b,Pt,G,$,this.type)}B.isPointLightShadow!==!0&&this.type===xr&&x(B,b),B.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(D,C,I)};function x(A,_){let b=t.update(v);u.defines.VSM_SAMPLES!==A.blurSamples&&(u.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,u.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null?A.mapPass=new wn(s.x,s.y,{format:as,type:Qn}):(A.mapPass.width!==A.map.width||A.mapPass.height!==A.map.height)&&A.mapPass.setSize(A.map.width,A.map.height),u.uniforms.shadow_pass.value=A.map.depthTexture,u.uniforms.resolution.value.set(A.map.width,A.map.height),u.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(_,null,b,u,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value.set(A.map.width,A.map.height),d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(_,null,b,d,v,null)}function M(A,_,b,D){let C=null,I=b.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(I!==void 0)C=I;else if(C=b.isPointLight===!0?l:a,n.localClippingEnabled&&_.clipShadows===!0&&Array.isArray(_.clippingPlanes)&&_.clippingPlanes.length!==0||_.displacementMap&&_.displacementScale!==0||_.alphaMap&&_.alphaTest>0||_.map&&_.alphaTest>0||_.alphaToCoverage===!0){let E=C.uuid,P=_.uuid,R=c[E];R===void 0&&(R={},c[E]=R);let F=R[P];F===void 0&&(F=C.clone(),R[P]=F,_.addEventListener("dispose",w)),C=F}if(C.visible=_.visible,C.wireframe=_.wireframe,D===xr?C.side=_.shadowSide!==null?_.shadowSide:_.side:C.side=_.shadowSide!==null?_.shadowSide:f[_.side],C.alphaMap=_.alphaMap,C.alphaTest=_.alphaToCoverage===!0?.5:_.alphaTest,C.map=_.map,C.clipShadows=_.clipShadows,C.clippingPlanes=_.clippingPlanes,C.clipIntersection=_.clipIntersection,C.displacementMap=_.displacementMap,C.displacementScale=_.displacementScale,C.displacementBias=_.displacementBias,C.wireframeLinewidth=_.wireframeLinewidth,C.linewidth=_.linewidth,b.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let E=n.properties.get(C);E.light=b}return C}function y(A,_,b,D,C,I){if(A.visible===!1)return;if(A.layers.test(C)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&I===xr)&&(!A.frustumCulled||A.intersectsFrustum(i))){A.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,A.matrixWorld);let R=t.update(A),F=A.material;if(Array.isArray(F)){let G=R.groups;for(let B=0,j=G.length;B<j;B++){let k=G[B],Y=F[k.materialIndex];if(Y&&Y.visible){let $=M(A,Y,D,I);A.onBeforeShadow(n,A,_,b,R,$,k),n.renderBufferDirect(b,null,R,$,A,k),A.onAfterShadow(n,A,_,b,R,$,k)}}}else if(F.visible){let G=M(A,F,D,I);A.onBeforeShadow(n,A,_,b,R,G,null),n.renderBufferDirect(b,null,R,G,A,null),A.onAfterShadow(n,A,_,b,R,G,null)}}let P=A.children;for(let R=0,F=P.length;R<F;R++)y(P[R],_,b,D,C,I)}function w(A){A.target.removeEventListener("dispose",w);for(let b in c){let D=c[b],C=A.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}function bv(n,t){function e(){let O=!1,it=new De,Q=null,vt=new De(0,0,0,0);return{setMask:function(gt){Q!==gt&&!O&&(n.colorMask(gt,gt,gt,gt),Q=gt)},setLocked:function(gt){O=gt},setClear:function(gt,Mt,Wt,ce,ft){ft===!0&&(gt*=ce,Mt*=ce,Wt*=ce),it.set(gt,Mt,Wt,ce),vt.equals(it)===!1&&(n.clearColor(gt,Mt,Wt,ce),vt.copy(it))},reset:function(){O=!1,Q=null,vt.set(-1,0,0,0)}}}function i(){let O=!1,it=!1,Q=null,vt=null,gt=null;return{setReversed:function(Mt){if(it!==Mt){let Wt=t.get("EXT_clip_control");Mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT),it=Mt;let ce=gt;gt=null,this.setClear(ce)}},getReversed:function(){return it},setTest:function(Mt){Mt?q(n.DEPTH_TEST):Xt(n.DEPTH_TEST)},setMask:function(Mt){Q!==Mt&&!O&&(n.depthMask(Mt),Q=Mt)},setFunc:function(Mt){if(it&&(Mt=Fd[Mt]),vt!==Mt){switch(Mt){case Xa:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case Ya:n.depthFunc(n.LESS);break;case rr:n.depthFunc(n.LEQUAL);break;case Za:n.depthFunc(n.EQUAL);break;case Ja:n.depthFunc(n.GEQUAL);break;case $a:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}vt=Mt}},setLocked:function(Mt){O=Mt},setClear:function(Mt){gt!==Mt&&(gt=Mt,it&&(Mt=1-Mt),n.clearDepth(Mt))},reset:function(){O=!1,Q=null,vt=null,gt=null,it=!1}}}function s(){let O=!1,it=null,Q=null,vt=null,gt=null,Mt=null,Wt=null,ce=null,ft=null;return{setTest:function($t){O||($t?q(n.STENCIL_TEST):Xt(n.STENCIL_TEST))},setMask:function($t){it!==$t&&!O&&(n.stencilMask($t),it=$t)},setFunc:function($t,jt,Lt){(Q!==$t||vt!==jt||gt!==Lt)&&(n.stencilFunc($t,jt,Lt),Q=$t,vt=jt,gt=Lt)},setOp:function($t,jt,Lt){(Mt!==$t||Wt!==jt||ce!==Lt)&&(n.stencilOp($t,jt,Lt),Mt=$t,Wt=jt,ce=Lt)},setLocked:function($t){O=$t},setClear:function($t){ft!==$t&&(n.clearStencil($t),ft=$t)},reset:function(){O=!1,it=null,Q=null,vt=null,gt=null,Mt=null,Wt=null,ce=null,ft=null}}}let r=new e,o=new i,a=new s,l={},c=new WeakMap,h={},f={},u={},d=new WeakMap,g=[],v=null,p=!1,m=null,x=null,M=null,y=null,w=null,A=null,_=null,b=new Yt(0,0,0),D=0,C=!1,I=null,E=null,P=null,R=null,F=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,j=0,k=n.getParameter(n.VERSION);k.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(k)[1]),B=j>=1):k.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),B=j>=2);let Y=null,$={},ut=n.getParameter(n.SCISSOR_BOX),Pt=n.getParameter(n.VIEWPORT),J=new De().fromArray(ut),mt=new De().fromArray(Pt);function Et(O,it,Q,vt){let gt=new Uint8Array(4),Mt=n.createTexture();n.bindTexture(O,Mt),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Wt=0;Wt<Q;Wt++)O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY?n.texImage3D(it,0,n.RGBA,1,1,vt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(it+Wt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return Mt}let Vt={};Vt[n.TEXTURE_2D]=Et(n.TEXTURE_2D,n.TEXTURE_2D,1),Vt[n.TEXTURE_CUBE_MAP]=Et(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[n.TEXTURE_2D_ARRAY]=Et(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Vt[n.TEXTURE_3D]=Et(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),q(n.DEPTH_TEST),o.setFunc(rr),Rt(!1),yt(wh),q(n.CULL_FACE),ot(ws);function q(O){h[O]!==!0&&(n.enable(O),h[O]=!0)}function Xt(O){h[O]!==!1&&(n.disable(O),h[O]=!1)}function fe(O,it){return u[O]!==it?(n.bindFramebuffer(O,it),u[O]=it,O===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=it),O===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=it),!0):!1}function zt(O,it){let Q=g,vt=!1;if(O){Q=d.get(it),Q===void 0&&(Q=[],d.set(it,Q));let gt=O.textures;if(Q.length!==gt.length||Q[0]!==n.COLOR_ATTACHMENT0){for(let Mt=0,Wt=gt.length;Mt<Wt;Mt++)Q[Mt]=n.COLOR_ATTACHMENT0+Mt;Q.length=gt.length,vt=!0}}else Q[0]!==n.BACK&&(Q[0]=n.BACK,vt=!0);vt&&n.drawBuffers(Q)}function Jt(O){return v!==O?(n.useProgram(O),v=O,!0):!1}let te={[Ts]:n.FUNC_ADD,[rd]:n.FUNC_SUBTRACT,[od]:n.FUNC_REVERSE_SUBTRACT};te[ad]=n.MIN,te[ld]=n.MAX;let K={[cd]:n.ZERO,[hd]:n.ONE,[ud]:n.SRC_COLOR,[Ch]:n.SRC_ALPHA,[xd]:n.SRC_ALPHA_SATURATE,[md]:n.DST_COLOR,[dd]:n.DST_ALPHA,[fd]:n.ONE_MINUS_SRC_COLOR,[Rh]:n.ONE_MINUS_SRC_ALPHA,[gd]:n.ONE_MINUS_DST_COLOR,[pd]:n.ONE_MINUS_DST_ALPHA,[_d]:n.CONSTANT_COLOR,[yd]:n.ONE_MINUS_CONSTANT_COLOR,[vd]:n.CONSTANT_ALPHA,[Md]:n.ONE_MINUS_CONSTANT_ALPHA};function ot(O,it,Q,vt,gt,Mt,Wt,ce,ft,$t){if(O===ws){p===!0&&(Xt(n.BLEND),p=!1);return}if(p===!1&&(q(n.BLEND),p=!0),O!==sd){if(O!==m||$t!==C){if((x!==Ts||w!==Ts)&&(n.blendEquation(n.FUNC_ADD),x=Ts,w=Ts),$t)switch(O){case _r:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFunc(n.ONE,n.ONE);break;case Ah:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Eh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:ne("WebGLState: Invalid blending: ",O);break}else switch(O){case _r:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Th:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Ah:ne("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Eh:ne("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:ne("WebGLState: Invalid blending: ",O);break}M=null,y=null,A=null,_=null,b.set(0,0,0),D=0,m=O,C=$t}return}gt=gt||it,Mt=Mt||Q,Wt=Wt||vt,(it!==x||gt!==w)&&(n.blendEquationSeparate(te[it],te[gt]),x=it,w=gt),(Q!==M||vt!==y||Mt!==A||Wt!==_)&&(n.blendFuncSeparate(K[Q],K[vt],K[Mt],K[Wt]),M=Q,y=vt,A=Mt,_=Wt),(ce.equals(b)===!1||ft!==D)&&(n.blendColor(ce.r,ce.g,ce.b,ft),b.copy(ce),D=ft),m=O,C=!1}function at(O,it){O.side===Ue?Xt(n.CULL_FACE):q(n.CULL_FACE);let Q=O.side===mn;it&&(Q=!Q),Rt(Q),O.blending===_r&&O.transparent===!1?ot(ws):ot(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),r.setMask(O.colorWrite);let vt=O.stencilWrite;a.setTest(vt),vt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),Bt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?q(n.SAMPLE_ALPHA_TO_COVERAGE):Xt(n.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(O){I!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),I=O)}function yt(O){O!==ed?(q(n.CULL_FACE),O!==E&&(O===wh?n.cullFace(n.BACK):O===nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Xt(n.CULL_FACE),E=O}function Ut(O){O!==P&&(B&&n.lineWidth(O),P=O)}function Bt(O,it,Q){O?(q(n.POLYGON_OFFSET_FILL),(R!==it||F!==Q)&&(R=it,F=Q,o.getReversed()&&(it=-it,Q=-Q),n.polygonOffset(it,Q))):Xt(n.POLYGON_OFFSET_FILL)}function oe(O){O?q(n.SCISSOR_TEST):Xt(n.SCISSOR_TEST)}function le(O){O===void 0&&(O=n.TEXTURE0+G-1),Y!==O&&(n.activeTexture(O),Y=O)}function ie(O,it,Q){Q===void 0&&(Y===null?Q=n.TEXTURE0+G-1:Q=Y);let vt=$[Q];vt===void 0&&(vt={type:void 0,texture:void 0},$[Q]=vt),(vt.type!==O||vt.texture!==it)&&(Y!==Q&&(n.activeTexture(Q),Y=Q),n.bindTexture(O,it||Vt[O]),vt.type=O,vt.texture=it)}function z(){let O=$[Y];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Pe(){try{n.compressedTexImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function se(){try{n.compressedTexImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function Me(){try{n.texSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Ct(){try{n.texSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function pe(){try{n.compressedTexSubImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function qt(){try{n.compressedTexSubImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function ee(){try{n.texStorage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function L(){try{n.texStorage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function T(){try{n.texImage2D(...arguments)}catch(O){ne("WebGLState:",O)}}function Z(){try{n.texImage3D(...arguments)}catch(O){ne("WebGLState:",O)}}function ct(O){return f[O]!==void 0?f[O]:n.getParameter(O)}function nt(O,it){f[O]!==it&&(n.pixelStorei(O,it),f[O]=it)}function wt(O){J.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),J.copy(O))}function dt(O){mt.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),mt.copy(O))}function tt(O,it){let Q=c.get(it);Q===void 0&&(Q=new WeakMap,c.set(it,Q));let vt=Q.get(O);vt===void 0&&(vt=n.getUniformBlockIndex(it,O.name),n.uniformBlockBinding(it,vt,vt),Q.set(O,vt))}function et(O,it,Q){let gt=c.get(it).get(O);l[gt]!==Q&&(n.bindBufferBase(n.UNIFORM_BUFFER,gt,Q),l[gt]=Q)}function xt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},f={},Y=null,$={},u={},l={},d=new WeakMap,g=[],v=null,p=!1,m=null,x=null,M=null,y=null,w=null,A=null,_=null,b=new Yt(0,0,0),D=0,C=!1,I=null,E=null,P=null,R=null,F=null,J.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:q,disable:Xt,bindFramebuffer:fe,drawBuffers:zt,useProgram:Jt,setBlending:ot,setMaterial:at,setFlipSided:Rt,setCullFace:yt,setLineWidth:Ut,setPolygonOffset:Bt,setScissorTest:oe,activeTexture:le,bindTexture:ie,unbindTexture:z,compressedTexImage2D:Pe,compressedTexImage3D:se,texImage2D:T,texImage3D:Z,pixelStorei:nt,getParameter:ct,updateUBOMapping:tt,uniformBlockBinding:et,texStorage2D:ee,texStorage3D:L,texSubImage2D:Me,texSubImage3D:Ct,compressedTexSubImage2D:pe,compressedTexSubImage3D:qt,scissor:wt,viewport:dt,reset:xt}}function wv(n,t,e,i,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new st,h=new WeakMap,f=new Set,u,d=new WeakMap,g=new Set,v=new FinalizationRegistry(L=>g.delete(L)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(L,T){return p?new OffscreenCanvas(L,T):no("canvas")}function x(L,T,Z){let ct=1,nt=ee(L);if((nt.width>Z||nt.height>Z)&&(ct=Z/Math.max(nt.width,nt.height)),ct<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let wt=Math.floor(ct*nt.width),dt=Math.floor(ct*nt.height);u===void 0&&(u=m(wt,dt));let tt=T?m(wt,dt):u;return tt.width=wt,tt.height=dt,tt.getContext("2d").drawImage(L,0,0,wt,dt),Qt("WebGLRenderer: Texture has been resized from ("+nt.width+"x"+nt.height+") to ("+wt+"x"+dt+")."),tt}else return"data"in L&&Qt("WebGLRenderer: Image in DataTexture is too big ("+nt.width+"x"+nt.height+")."),L;return L}function M(L){return L.generateMipmaps}function y(L){n.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?n.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function A(L,T,Z,ct,nt,wt=!1){if(L!==null){if(n[L]!==void 0)return n[L];Qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let dt;ct&&(dt=t.get("EXT_texture_norm16"),dt||Qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let tt=T;if(T===n.RED&&(Z===n.FLOAT&&(tt=n.R32F),Z===n.HALF_FLOAT&&(tt=n.R16F),Z===n.UNSIGNED_BYTE&&(tt=n.R8),Z===n.UNSIGNED_SHORT&&dt&&(tt=dt.R16_EXT),Z===n.SHORT&&dt&&(tt=dt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.R8UI),Z===n.UNSIGNED_SHORT&&(tt=n.R16UI),Z===n.UNSIGNED_INT&&(tt=n.R32UI),Z===n.BYTE&&(tt=n.R8I),Z===n.SHORT&&(tt=n.R16I),Z===n.INT&&(tt=n.R32I)),T===n.RG&&(Z===n.FLOAT&&(tt=n.RG32F),Z===n.HALF_FLOAT&&(tt=n.RG16F),Z===n.UNSIGNED_BYTE&&(tt=n.RG8),Z===n.UNSIGNED_SHORT&&dt&&(tt=dt.RG16_EXT),Z===n.SHORT&&dt&&(tt=dt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RG8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RG16UI),Z===n.UNSIGNED_INT&&(tt=n.RG32UI),Z===n.BYTE&&(tt=n.RG8I),Z===n.SHORT&&(tt=n.RG16I),Z===n.INT&&(tt=n.RG32I)),T===n.RGB_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RGB8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RGB16UI),Z===n.UNSIGNED_INT&&(tt=n.RGB32UI),Z===n.BYTE&&(tt=n.RGB8I),Z===n.SHORT&&(tt=n.RGB16I),Z===n.INT&&(tt=n.RGB32I)),T===n.RGBA_INTEGER&&(Z===n.UNSIGNED_BYTE&&(tt=n.RGBA8UI),Z===n.UNSIGNED_SHORT&&(tt=n.RGBA16UI),Z===n.UNSIGNED_INT&&(tt=n.RGBA32UI),Z===n.BYTE&&(tt=n.RGBA8I),Z===n.SHORT&&(tt=n.RGBA16I),Z===n.INT&&(tt=n.RGBA32I)),T===n.RGB&&(Z===n.UNSIGNED_SHORT&&dt&&(tt=dt.RGB16_EXT),Z===n.SHORT&&dt&&(tt=dt.RGB16_SNORM_EXT),Z===n.UNSIGNED_INT_5_9_9_9_REV&&(tt=n.RGB9_E5),Z===n.UNSIGNED_INT_10F_11F_11F_REV&&(tt=n.R11F_G11F_B10F)),T===n.RGBA){let et=wt?eo:me.getTransfer(nt);Z===n.FLOAT&&(tt=n.RGBA32F),Z===n.HALF_FLOAT&&(tt=n.RGBA16F),Z===n.UNSIGNED_BYTE&&(tt=et===we?n.SRGB8_ALPHA8:n.RGBA8),Z===n.UNSIGNED_SHORT&&dt&&(tt=dt.RGBA16_EXT),Z===n.SHORT&&dt&&(tt=dt.RGBA16_SNORM_EXT),Z===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),Z===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function _(L,T){let Z;return L?T===null||T===jn||T===Es?Z=n.DEPTH24_STENCIL8:T===kn?Z=n.DEPTH32F_STENCIL8:T===vr&&(Z=n.DEPTH24_STENCIL8,Qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===jn||T===Es?Z=n.DEPTH_COMPONENT24:T===kn?Z=n.DEPTH_COMPONENT32F:T===vr&&(Z=n.DEPTH_COMPONENT16),Z}function b(L,T){return M(L)===!0||L.isFramebufferTexture&&L.minFilter!==tn&&L.minFilter!==Ve?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function D(L){let T=new WeakRef(L);i.get(L).__ref=T,g.add(T),v.register(L,T,T)}function C(L){let T=i.get(L).__ref;T!==void 0&&(g.delete(T),v.unregister(T))}function I(L){P(L.target)}function E(L){R(L.target)}function P(L){L.removeEventListener("dispose",I),C(L),G(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&f.delete(L)}function R(L){L.removeEventListener("dispose",E),C(L),j(L)}function F(){for(let L of g){let T=L.deref();T!==void 0&&(T.isRenderTarget===!0?R(T):P(T))}g.clear(),f.clear()}function G(L){let T=i.get(L);if(T.__webglInit===void 0)return;let Z=L.source,ct=d.get(Z);if(ct){let nt=ct[T.__cacheKey];nt.usedTimes--,nt.usedTimes===0&&B(L),Object.keys(ct).length===0&&d.delete(Z)}i.remove(L)}function B(L){let T=i.get(L);n.deleteTexture(T.__webglTexture);let Z=L.source,ct=d.get(Z);delete ct[T.__cacheKey],o.memory.textures--}function j(L){let T=i.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();let Z=L.depthTexture;if(Z&&Z.renderTarget===L&&P(Z),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(T.__webglFramebuffer[nt]))for(let wt=0;wt<T.__webglFramebuffer[nt].length;wt++)n.deleteFramebuffer(T.__webglFramebuffer[nt][wt]);else n.deleteFramebuffer(T.__webglFramebuffer[nt]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[nt])}else{if(Array.isArray(T.__webglFramebuffer))for(let nt=0;nt<T.__webglFramebuffer.length;nt++)n.deleteFramebuffer(T.__webglFramebuffer[nt]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let nt=0;nt<T.__webglColorRenderbuffer.length;nt++)T.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[nt]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let ct=L.textures;for(let nt=0,wt=ct.length;nt<wt;nt++){let dt=i.get(ct[nt]);dt.__webglTexture&&(n.deleteTexture(dt.__webglTexture),o.memory.textures--),i.remove(ct[nt])}i.remove(L)}let k=0;function Y(){k=0}function $(){return k}function ut(L){k=L}function Pt(){let L=k;return L>=s.maxTextures&&Qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+s.maxTextures),k+=1,L}function J(L){let T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function mt(L,T){let Z=i.get(L);if(L.isVideoTexture&&pe(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Z.__version!==L.version){let ct=L.image;if(ct===null)Qt("WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)Qt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(Z,L,T);return}}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,Z.__webglTexture,n.TEXTURE0+T)}function Et(L,T){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){at(Z,L,T);return}else L.isExternalTexture&&(Z.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,Z.__webglTexture,n.TEXTURE0+T)}function Vt(L,T){let Z=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Z.__version!==L.version){at(Z,L,T);return}e.bindTexture(n.TEXTURE_3D,Z.__webglTexture,n.TEXTURE0+T)}function q(L,T){let Z=i.get(L);if(L.version>0&&Z.__version!==L.version){Rt(Z,L,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture,n.TEXTURE0+T)}let Xt={[Qi]:n.REPEAT,[hi]:n.CLAMP_TO_EDGE,[ja]:n.MIRRORED_REPEAT},fe={[tn]:n.NEAREST,[wd]:n.NEAREST_MIPMAP_NEAREST,[Oo]:n.NEAREST_MIPMAP_LINEAR,[Ve]:n.LINEAR,[El]:n.LINEAR_MIPMAP_NEAREST,[Cn]:n.LINEAR_MIPMAP_LINEAR},zt={[Cd]:n.NEVER,[Yh]:n.ALWAYS,[Rd]:n.LESS,[Xh]:n.LEQUAL,[Id]:n.EQUAL,[qh]:n.GEQUAL,[Pd]:n.GREATER,[Ld]:n.NOTEQUAL};function Jt(L,T){if(T.type===kn&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Ve||T.magFilter===El||T.magFilter===Oo||T.magFilter===Cn||T.minFilter===Ve||T.minFilter===El||T.minFilter===Oo||T.minFilter===Cn)&&Qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(L,n.TEXTURE_WRAP_S,Xt[T.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,Xt[T.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,Xt[T.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,fe[T.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,fe[T.minFilter]),T.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,zt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===tn||T.minFilter!==Oo&&T.minFilter!==Cn||T.type===kn&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let Z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function te(L,T){let Z=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",I),D(T));let ct=T.source,nt=d.get(ct);nt===void 0&&(nt={},d.set(ct,nt));let wt=J(T);if(wt!==L.__cacheKey){nt[wt]===void 0&&(nt[wt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,Z=!0),nt[wt].usedTimes++;let dt=nt[L.__cacheKey];dt!==void 0&&(nt[L.__cacheKey].usedTimes--,dt.usedTimes===0&&B(T)),L.__cacheKey=wt,L.__webglTexture=nt[wt].texture}return Z}function K(L,T,Z){return Math.floor(Math.floor(L/Z)/T)}function ot(L,T,Z,ct){let wt=L.updateRanges;if(wt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,Z,ct,T.data);else{wt.sort((O,it)=>O.start-it.start);let dt=0;for(let O=1;O<wt.length;O++){let it=wt[dt],Q=wt[O],vt=it.start+it.count,gt=K(Q.start,T.width,4),Mt=K(it.start,T.width,4);Q.start<=vt+1&&gt===Mt&&K(Q.start+Q.count-1,T.width,4)===gt?it.count=Math.max(it.count,Q.start+Q.count-it.start):(++dt,wt[dt]=Q)}wt.length=dt+1;let tt=e.getParameter(n.UNPACK_ROW_LENGTH),et=e.getParameter(n.UNPACK_SKIP_PIXELS),xt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let O=0,it=wt.length;O<it;O++){let Q=wt[O],vt=Math.floor(Q.start/4),gt=Math.ceil(Q.count/4),Mt=vt%T.width,Wt=Math.floor(vt/T.width),ce=gt,ft=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Wt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Wt,ce,ft,Z,ct,T.data)}L.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,tt),e.pixelStorei(n.UNPACK_SKIP_PIXELS,et),e.pixelStorei(n.UNPACK_SKIP_ROWS,xt)}}function at(L,T,Z){let ct=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=n.TEXTURE_3D);let nt=te(L,T),wt=T.source;e.bindTexture(ct,L.__webglTexture,n.TEXTURE0+Z);let dt=i.get(wt);if(wt.version!==dt.__version||nt===!0){if(e.activeTexture(n.TEXTURE0+Z),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let ft=me.getPrimaries(me.workingColorSpace),$t=T.colorSpace===Gi?null:me.getPrimaries(T.colorSpace),jt=T.colorSpace===Gi||ft===$t?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let et=x(T.image,!1,s.maxTextureSize);et=qt(T,et);let xt=r.convert(T.format,T.colorSpace),O=r.convert(T.type),it=A(T.internalFormat,xt,O,T.normalized,T.colorSpace,T.isVideoTexture);Jt(ct,T);let Q,vt=T.mipmaps,gt=T.isVideoTexture!==!0,Mt=dt.__version===void 0||nt===!0,Wt=wt.dataReady,ce=b(T,et);if(T.isDepthTexture)it=_(T.format===ki,T.type),Mt&&(gt?e.texStorage2D(n.TEXTURE_2D,1,it,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,xt,O,null));else if(T.isDataTexture)if(vt.length>0){gt&&Mt&&e.texStorage2D(n.TEXTURE_2D,ce,it,vt[0].width,vt[0].height);for(let ft=0,$t=vt.length;ft<$t;ft++)Q=vt[ft],gt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,xt,O,Q.data):e.texImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,xt,O,Q.data);T.generateMipmaps=!1}else gt?(Mt&&e.texStorage2D(n.TEXTURE_2D,ce,it,et.width,et.height),Wt&&ot(T,et,xt,O)):e.texImage2D(n.TEXTURE_2D,0,it,et.width,et.height,0,xt,O,et.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){gt&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,it,vt[0].width,vt[0].height,et.depth);for(let ft=0,$t=vt.length;ft<$t;ft++)if(Q=vt[ft],T.format!==ti)if(xt!==null)if(gt){if(Wt)if(T.layerUpdates.size>0){let jt=su(Q.width,Q.height,T.format,T.type);for(let Lt of T.layerUpdates){let he=Q.data.subarray(Lt*jt/Q.data.BYTES_PER_ELEMENT,(Lt+1)*jt/Q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,Lt,Q.width,Q.height,1,xt,he)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,et.depth,xt,Q.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ft,it,Q.width,Q.height,et.depth,0,Q.data,0,0);else Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else gt?Wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ft,0,0,0,Q.width,Q.height,et.depth,xt,O,Q.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ft,it,Q.width,Q.height,et.depth,0,xt,O,Q.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{gt&&Mt&&e.texStorage2D(n.TEXTURE_2D,ce,it,vt[0].width,vt[0].height);for(let ft=0,$t=vt.length;ft<$t;ft++)Q=vt[ft],T.format!==ti?xt!==null?gt?Wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,xt,Q.data):e.compressedTexImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,Q.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):gt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,Q.width,Q.height,xt,O,Q.data):e.texImage2D(n.TEXTURE_2D,ft,it,Q.width,Q.height,0,xt,O,Q.data)}else if(T.isDataArrayTexture)if(gt){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ce,it,et.width,et.height,et.depth),Wt)if(T.layerUpdates.size>0){let ft=su(et.width,et.height,T.format,T.type);for(let $t of T.layerUpdates){let jt=et.data.subarray($t*ft/et.data.BYTES_PER_ELEMENT,($t+1)*ft/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$t,et.width,et.height,1,xt,O,jt)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,O,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,it,et.width,et.height,et.depth,0,xt,O,et.data);else if(T.isData3DTexture)gt?(Mt&&e.texStorage3D(n.TEXTURE_3D,ce,it,et.width,et.height,et.depth),Wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,O,et.data)):e.texImage3D(n.TEXTURE_3D,0,it,et.width,et.height,et.depth,0,xt,O,et.data);else if(T.isFramebufferTexture){if(Mt)if(gt)e.texStorage2D(n.TEXTURE_2D,ce,it,et.width,et.height);else{let ft=et.width,$t=et.height;for(let jt=0;jt<ce;jt++)e.texImage2D(n.TEXTURE_2D,jt,it,ft,$t,0,xt,O,null),ft>>=1,$t>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in n){let ft=n.canvas;if(ft.hasAttribute("layoutsubtree")||ft.setAttribute("layoutsubtree","true"),et.parentNode!==ft){ft.appendChild(et),f.add(T),ft.onpaint=$t=>{let jt=$t.changedElements;for(let Lt of f)jt.includes(Lt.image)&&(Lt.needsUpdate=!0)},ft.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,et);else{let jt=n.RGBA,Lt=n.RGBA,he=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,jt,Lt,he,et)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(vt.length>0){if(gt&&Mt){let ft=ee(vt[0]);e.texStorage2D(n.TEXTURE_2D,ce,it,ft.width,ft.height)}for(let ft=0,$t=vt.length;ft<$t;ft++)Q=vt[ft],gt?Wt&&e.texSubImage2D(n.TEXTURE_2D,ft,0,0,xt,O,Q):e.texImage2D(n.TEXTURE_2D,ft,it,xt,O,Q);T.generateMipmaps=!1}else if(gt){if(Mt){let ft=ee(et);e.texStorage2D(n.TEXTURE_2D,ce,it,ft.width,ft.height)}Wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,xt,O,et)}else e.texImage2D(n.TEXTURE_2D,0,it,xt,O,et);M(T)&&T.mipmapsAutoUpdate===!0&&y(ct),dt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Rt(L,T,Z){if(T.image.length!==6)return;let ct=te(L,T),nt=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Z);let wt=i.get(nt);if(nt.version!==wt.__version||ct===!0){e.activeTexture(n.TEXTURE0+Z);let dt=me.getPrimaries(me.workingColorSpace),tt=T.colorSpace===Gi?null:me.getPrimaries(T.colorSpace),et=T.colorSpace===Gi||dt===tt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,et);let xt=T.isCompressedTexture||T.image[0].isCompressedTexture,O=T.image[0]&&T.image[0].isDataTexture,it=[];for(let Lt=0;Lt<6;Lt++)!xt&&!O?it[Lt]=x(T.image[Lt],!0,s.maxCubemapSize):it[Lt]=O?T.image[Lt].image:T.image[Lt],it[Lt]=qt(T,it[Lt]);let Q=it[0],vt=r.convert(T.format,T.colorSpace),gt=r.convert(T.type),Mt=A(T.internalFormat,vt,gt,T.normalized,T.colorSpace),Wt=T.isVideoTexture!==!0,ce=wt.__version===void 0||ct===!0,ft=nt.dataReady,$t=b(T,Q);Jt(n.TEXTURE_CUBE_MAP,T);let jt;if(T.isDepthTexture){if(Mt=_(T.format===ki,T.type),ce)if(Wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,Q.width,Q.height);else for(let Lt=0;Lt<6;Lt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,Q.width,Q.height,0,vt,gt,null)}else if(xt){Wt&&ce&&e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,Mt,Q.width,Q.height);for(let Lt=0;Lt<6;Lt++){jt=it[Lt].mipmaps;for(let he=0;he<jt.length;he++){let Le=jt[he];T.format!==ti?vt!==null?Wt?ft&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Le.width,Le.height,vt,Le.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Mt,Le.width,Le.height,0,Le.data):Qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Wt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,0,0,Le.width,Le.height,vt,gt,Le.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he,Mt,Le.width,Le.height,0,vt,gt,Le.data)}}}else{if(jt=T.mipmaps,Wt&&ce){jt.length>0&&$t++;let Lt=ee(it[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,$t,Mt,Lt.width,Lt.height)}for(let Lt=0;Lt<6;Lt++)if(O){Wt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,it[Lt].width,it[Lt].height,vt,gt,it[Lt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,it[Lt].width,it[Lt].height,0,vt,gt,it[Lt].data);for(let he=0;he<jt.length;he++){let Nn=jt[he].image[Lt].image;Wt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,Nn.width,Nn.height,vt,gt,Nn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Mt,Nn.width,Nn.height,0,vt,gt,Nn.data)}}else{Wt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,0,0,vt,gt,it[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0,Mt,vt,gt,it[Lt]);for(let he=0;he<jt.length;he++){let Le=jt[he];Wt?ft&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,0,0,vt,gt,Le.image[Lt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,he+1,Mt,vt,gt,Le.image[Lt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&y(n.TEXTURE_CUBE_MAP),wt.__version=nt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function yt(L,T,Z,ct,nt,wt){let dt=r.convert(Z.format,Z.colorSpace),tt=r.convert(Z.type),et=A(Z.internalFormat,dt,tt,Z.normalized,Z.colorSpace),xt=i.get(T),O=i.get(Z);if(O.__renderTarget=T,!xt.__hasExternalTextures){let it=Math.max(1,T.width>>wt),Q=Math.max(1,T.height>>wt);nt===n.TEXTURE_3D||nt===n.TEXTURE_2D_ARRAY?e.texImage3D(nt,wt,et,it,Q,T.depth,0,dt,tt,null):e.texImage2D(nt,wt,et,it,Q,0,dt,tt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ct,nt,O.__webglTexture,0,Me(T)):(nt===n.TEXTURE_2D||nt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&nt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ct,nt,O.__webglTexture,wt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ut(L,T,Z){if(n.bindRenderbuffer(n.RENDERBUFFER,L),T.depthBuffer){let ct=T.depthTexture,nt=ct&&ct.isDepthTexture?ct.type:null,wt=_(T.stencilBuffer,nt),dt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Ct(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),wt,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),wt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,wt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,dt,n.RENDERBUFFER,L)}else{let ct=T.textures;for(let nt=0;nt<ct.length;nt++){let wt=ct[nt],dt=r.convert(wt.format,wt.colorSpace),tt=r.convert(wt.type),et=A(wt.internalFormat,dt,tt,wt.normalized,wt.colorSpace);Ct(T)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Me(T),et,T.width,T.height):Z?n.renderbufferStorageMultisample(n.RENDERBUFFER,Me(T),et,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,et,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(L,T,Z){let ct=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let nt=i.get(T.depthTexture);nt.__renderTarget=T;let wt=ct?T.depthTexture.image[0]:T.depthTexture.image;(!nt.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),ct?q(T.depthTexture,0):mt(T.depthTexture,0);let dt=nt.__webglTexture,tt=Me(T),et=ct?n.TEXTURE_CUBE_MAP_POSITIVE_X+Z:n.TEXTURE_2D,xt=T.depthTexture.format===ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Fi)Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,et,dt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,et,dt,0);else if(T.depthTexture.format===ki)Ct(T)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,xt,et,dt,0,tt):n.framebufferTexture2D(n.FRAMEBUFFER,xt,et,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function oe(L){let T=i.get(L),Z=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){let ct=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){let nt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",nt)};ct.addEventListener("dispose",nt),T.__depthDisposeCallback=nt}T.__boundDepthTexture=ct}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(Z)for(let ct=0;ct<6;ct++)Bt(T.__webglFramebuffer[ct],L,ct);else L.texture.mipmaps.length>0?Bt(T.__webglFramebuffer[0],L,0):Bt(T.__webglFramebuffer,L,0);else if(Z){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=n.createRenderbuffer(),Ut(T.__webglDepthbuffer[ct],L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[ct];n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,wt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),Ut(T.__webglDepthbuffer,L,!1);else{let nt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,wt),n.framebufferRenderbuffer(n.FRAMEBUFFER,nt,n.RENDERBUFFER,wt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function le(L,T,Z){let ct=i.get(L);T!==void 0&&yt(ct.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Z!==void 0&&oe(L)}function ie(L){let T=L.texture,Z=i.get(L),ct=i.get(T);L.addEventListener("dispose",E),D(L);let nt=L.textures,wt=L.isWebGLCubeRenderTarget===!0,dt=nt.length>1;if(dt||(ct.__webglTexture===void 0&&(ct.__webglTexture=n.createTexture()),ct.__version=T.version,o.memory.textures++),wt){Z.__webglFramebuffer=[];for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0){Z.__webglFramebuffer[tt]=[];for(let et=0;et<T.mipmaps.length;et++)Z.__webglFramebuffer[tt][et]=n.createFramebuffer()}else Z.__webglFramebuffer[tt]=n.createFramebuffer()}else{if(T.mipmaps.length>0){Z.__webglFramebuffer=[];for(let tt=0;tt<T.mipmaps.length;tt++)Z.__webglFramebuffer[tt]=n.createFramebuffer()}else Z.__webglFramebuffer=n.createFramebuffer();if(dt)for(let tt=0,et=nt.length;tt<et;tt++){let xt=i.get(nt[tt]);xt.__webglTexture===void 0&&(xt.__webglTexture=n.createTexture(),o.memory.textures++)}if(L.samples>0&&Ct(L)===!1){Z.__webglMultisampledFramebuffer=n.createFramebuffer(),Z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let tt=0;tt<nt.length;tt++){let et=nt[tt];Z.__webglColorRenderbuffer[tt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Z.__webglColorRenderbuffer[tt]);let xt=r.convert(et.format,et.colorSpace),O=r.convert(et.type),it=A(et.internalFormat,xt,O,et.normalized,et.colorSpace,L.isXRRenderTarget===!0),Q=Me(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,Q,it,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+tt,n.RENDERBUFFER,Z.__webglColorRenderbuffer[tt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Z.__webglDepthRenderbuffer=n.createRenderbuffer(),Ut(Z.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(wt){e.bindTexture(n.TEXTURE_CUBE_MAP,ct.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,T);for(let tt=0;tt<6;tt++)if(T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)yt(Z.__webglFramebuffer[tt][et],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,et);else yt(Z.__webglFramebuffer[tt],L,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0);M(T)?y(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let tt=0,et=nt.length;tt<et;tt++){let xt=nt[tt],O=i.get(xt),it=n.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(it=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(it,O.__webglTexture),Jt(it,xt),yt(Z.__webglFramebuffer,L,xt,n.COLOR_ATTACHMENT0+tt,it,0),M(xt)&&y(it)}e.unbindTexture()}else{let tt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(tt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(tt,ct.__webglTexture),Jt(tt,T),T.mipmaps.length>0)for(let et=0;et<T.mipmaps.length;et++)yt(Z.__webglFramebuffer[et],L,T,n.COLOR_ATTACHMENT0,tt,et);else yt(Z.__webglFramebuffer,L,T,n.COLOR_ATTACHMENT0,tt,0);M(T)?y(tt):T.mipmaps.length>0&&n.texParameteri(tt,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&oe(L)}function z(L){let T=L.textures;for(let Z=0,ct=T.length;Z<ct;Z++){let nt=T[Z];if(M(nt)&&nt.mipmapsAutoUpdate===!0){let wt=w(L),dt=i.get(nt).__webglTexture;e.bindTexture(wt,dt),y(wt),e.unbindTexture()}}}let Pe=[];function se(L){if(L.samples>0){if(Ct(L)===!1){let T=L.textures,Z=L.width,ct=L.height,nt=n.COLOR_BUFFER_BIT,wt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=i.get(L),tt=T.length>1;if(tt)for(let xt=0;xt<T.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let xt=0;xt<T.length;xt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(nt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(nt|=n.STENCIL_BUFFER_BIT)),tt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);let O=i.get(T[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,O,0)}n.blitFramebuffer(0,0,Z,ct,0,0,Z,ct,nt,n.NEAREST),l===!0&&(Pe.length=0,Pe.push(n.COLOR_ATTACHMENT0+xt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Pe.push(wt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),tt)for(let xt=0;xt<T.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,dt.__webglColorRenderbuffer[xt]);let O=i.get(T[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,dt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,O,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){let T=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Me(L){return Math.min(s.maxSamples,L.samples)}function Ct(L){let T=i.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function pe(L){let T=o.render.frame;h.get(L)!==T&&(h.set(L,T),L.update())}function qt(L,T){let Z=L.colorSpace,ct=L.format,nt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Z!==to&&Z!==Gi&&(me.getTransfer(Z)===we?(ct!==ti||nt!==xn)&&Qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):ne("WebGLTextures: Unsupported texture color space:",Z)),T}function ee(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=Pt,this.resetTextureUnits=Y,this.getTextureUnits=$,this.setTextureUnits=ut,this.setTexture2D=mt,this.setTexture2DArray=Et,this.setTexture3D=Vt,this.setTextureCube=q,this.rebindTextures=le,this.setupRenderTarget=ie,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=yt,this.useMultisampledRTT=Ct,this.dispose=F}function Tv(n,t){function e(i,s=Gi){let r,o=me.getTransfer(s);if(i===xn)return n.UNSIGNED_BYTE;if(i===Rl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Gh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zh)return n.BYTE;if(i===kh)return n.SHORT;if(i===vr)return n.UNSIGNED_SHORT;if(i===Cl)return n.INT;if(i===jn)return n.UNSIGNED_INT;if(i===kn)return n.FLOAT;if(i===Qn)return n.HALF_FLOAT;if(i===Hh)return n.ALPHA;if(i===Wh)return n.RGB;if(i===ti)return n.RGBA;if(i===Fi)return n.DEPTH_COMPONENT;if(i===ki)return n.DEPTH_STENCIL;if(i===Mr)return n.RED;if(i===Pl)return n.RED_INTEGER;if(i===as)return n.RG;if(i===Ll)return n.RG_INTEGER;if(i===Dl)return n.RGBA_INTEGER;if(i===Bo||i===zo||i===ko||i===Go)if(o===we)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Bo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Bo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===ko)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Go)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Nl||i===Ul||i===Fl||i===Ol)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Nl)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ul)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fl)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ol)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Bl||i===zl||i===kl||i===Gl||i===Vl||i===Vo||i===Hl)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Bl||i===zl)return o===we?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===kl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Gl)return r.COMPRESSED_R11_EAC;if(i===Vl)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vo)return r.COMPRESSED_RG11_EAC;if(i===Hl)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Wl||i===Xl||i===ql||i===Yl||i===Zl||i===Jl||i===$l||i===Kl||i===jl||i===Ql||i===tc||i===ec||i===nc||i===ic)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Wl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Xl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ql)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Yl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Zl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Jl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$l)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Kl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===jl)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ql)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===tc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ec)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===nc)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ic)return o===we?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===sc||i===rc||i===oc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===sc)return o===we?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===rc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===oc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ac||i===lc||i===Ho||i===cc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===ac)return r.COMPRESSED_RED_RGTC1_EXT;if(i===lc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ho)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===cc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var Av=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ev=`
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

}`,_u=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new mo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new zn({vertexShader:Av,fragmentShader:Ev,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Kt(new We(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yu=class extends fi{constructor(t,e){super();let i=this,s=null,r=1,o=null,a="local-floor",l=1,c=null,h=null,f=null,u=null,d=null,g=null,v=typeof XRWebGLBinding<"u",p=new _u,m={},x=e.getContextAttributes(),M=null,y=null,w=[],A=[],_=new st,b=null,D=null,C=new bn;C.viewport=new De;let I=new bn;I.viewport=new De;let E=[C,I],P=new bl,R=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let mt=w[J];return mt===void 0&&(mt=new ur,w[J]=mt),mt.getTargetRaySpace()},this.getControllerGrip=function(J){let mt=w[J];return mt===void 0&&(mt=new ur,w[J]=mt),mt.getGripSpace()},this.getHand=function(J){let mt=w[J];return mt===void 0&&(mt=new ur,w[J]=mt),mt.getHandSpace()};function G(J){let mt=A.indexOf(J.inputSource);if(mt===-1)return;let Et=w[mt];Et!==void 0&&(Et.update(J.inputSource,J.frame,c||o),Et.dispatchEvent({type:J.type,data:J.inputSource}))}function B(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let J=0;J<w.length;J++){let mt=A[J];mt!==null&&(A[J]=null,w[J].disconnect(mt))}R=null,F=null,p.reset();for(let J in m)delete m[J];if(t.setRenderTarget(M),d=null,u=null,f=null,s=null,y=null,Pt.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(_.width,_.height,!1),D!==null){let J=D.camera;J.fov=D.fov,J.zoom=D.zoom,J.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&Qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return u!==null?u:d},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(s,e)),f},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),x.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(_),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Et=null,Vt=null,q=null;x.depth&&(q=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Et=x.stencil?ki:Fi,Vt=x.stencil?Es:jn);let Xt={colorFormat:e.RGBA8,depthFormat:q,scaleFactor:r};f=this.getBinding(),u=f.createProjectionLayer(Xt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new wn(u.textureWidth,u.textureHeight,{format:ti,type:xn,depthTexture:new zi(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,Et),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{let Et={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,Et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),y=new wn(d.framebufferWidth,d.framebufferHeight,{format:ti,type:xn,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Pt.setContext(s),Pt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function j(J){for(let mt=0;mt<J.removed.length;mt++){let Et=J.removed[mt],Vt=A.indexOf(Et);Vt>=0&&(A[Vt]=null,w[Vt].disconnect(Et))}for(let mt=0;mt<J.added.length;mt++){let Et=J.added[mt],Vt=A.indexOf(Et);if(Vt===-1){for(let Xt=0;Xt<w.length;Xt++)if(Xt>=A.length){A.push(Et),Vt=Xt;break}else if(A[Xt]===null){A[Xt]=Et,Vt=Xt;break}if(Vt===-1)break}let q=w[Vt];q&&q.connect(Et)}}function k(J,mt){mt===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(mt.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;let mt=J.near,Et=J.far;p.texture!==null&&(p.depthNear>0&&(mt=p.depthNear),p.depthFar>0&&(Et=p.depthFar)),P.near=I.near=C.near=mt,P.far=I.far=C.far=Et,(R!==P.near||F!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),R=P.near,F=P.far),P.layers.mask=J.layers.mask|6,C.layers.mask=P.layers.mask&-5,I.layers.mask=P.layers.mask&-3;let Vt=J.parent,q=P.cameras;k(P,Vt);for(let Xt=0;Xt<q.length;Xt++)k(q[Xt],Vt);P.projectionMatrix.copy(C.projectionMatrix),P.projectionMatrixInverse.copy(C.projectionMatrixInverse),D===null&&J.isPerspectiveCamera&&(D={camera:J,fov:J.fov,zoom:J.zoom}),Y(J,P,Vt)};function Y(J,mt,Et){Et===null?J.matrix.copy(mt.matrixWorld):(J.matrix.copy(Et.matrixWorld),J.matrix.invert(),J.matrix.multiply(mt.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(mt.projectionMatrix),J.projectionMatrixInverse.copy(mt.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=lr*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(u===null&&d===null))return l},this.setFoveation=function(J){l=J,u!==null&&(u.fixedFoveation=J),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=J)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(P)},this.getCameraTexture=function(J){return m[J]};let $=null;function ut(J,mt){if(h=mt.getViewerPose(c||o),g=mt,h!==null){let Et=h.views;d!==null&&(t.setRenderTargetFramebuffer(y,d.framebuffer),t.setRenderTarget(y));let Vt=!1;Et.length!==P.cameras.length&&(P.cameras.length=0,Vt=!0);for(let zt=0;zt<Et.length;zt++){let Jt=Et[zt],te=null;if(d!==null)te=d.getViewport(Jt);else{let ot=f.getViewSubImage(u,Jt);te=ot.viewport,zt===0&&(t.setRenderTargetTextures(y,ot.colorTexture,ot.depthStencilTexture),t.setRenderTarget(y))}let K=E[zt];K===void 0&&(K=new bn,K.layers.enable(zt),K.viewport=new De,E[zt]=K),K.matrix.fromArray(Jt.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Jt.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(te.x,te.y,te.width,te.height),zt===0&&(P.matrix.copy(K.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),Vt===!0&&P.cameras.push(K)}let q=s.enabledFeatures;if(q&&q.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let zt=f.getDepthInformation(Et[0]);zt&&zt.isValid&&zt.texture&&p.init(zt,s.renderState)}if(q&&q.includes("camera-access")&&v){t.state.unbindTexture(),f=i.getBinding();for(let zt=0;zt<Et.length;zt++){let Jt=Et[zt].camera;if(Jt){let te=m[Jt];te||(te=new mo,m[Jt]=te);let K=f.getCameraImage(Jt);te.sourceTexture=K}}}}for(let Et=0;Et<w.length;Et++){let Vt=A[Et],q=w[Et];Vt!==null&&q!==void 0&&q.update(Vt,mt,c||o)}$&&$(J,mt),mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:mt}),g=null}let Pt=new dp;Pt.setAnimationLoop(ut),this.setAnimationLoop=function(J){$=J},this.dispose=function(){}}},Cv=new ge,bp=new re;bp.set(-1,0,0,0,1,0,0,0,1);function Rv(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,eu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,x,M,y){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),f(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),u(p,m),m.isMeshPhysicalMaterial&&d(p,m,y)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),v(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(o(p,m),m.isLineDashedMaterial&&a(p,m)):m.isPointsMaterial?l(p,m,x,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===mn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===mn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let x=t.get(m),M=x.envMap,y=x.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(Cv.makeRotationFromEuler(y)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(bp),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function o(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function a(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,x,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*x,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function f(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function u(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function d(p,m,x){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===mn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=x.texture,p.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){let x=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(x.matrixWorld),p.nearDistance.value=x.shadow.camera.near,p.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Iv(n,t,e,i){let s={},r={};function o(x,M){let y=M.program;i.uniformBlockBinding(x,y,s[x.id])}function a(x,M){let y=s[x.id];y===void 0&&(g(x),y=l(x),s[x.id]=y,x.addEventListener("dispose",p));let w=M.program;i.updateUBOMapping(x,w);let A=t.render.frame;r[x.id]!==A&&(c(x),r[x.id]=A)}function l(x){let M=n.createBuffer(),y=x.__size,w=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,w),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(x){let M=s[x.id],y=x.uniforms,w=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let A=0,_=y.length;A<_;A++){let b=y[A];if(Array.isArray(b))for(let D=0,C=b.length;D<C;D++)h(b[D],A,D,w);else h(b,A,0,w)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(x,M,y,w){if(u(x,M,y,w)===!0){let A=x.__offset,_=x.value;if(Array.isArray(_)){let b=0;for(let D=0;D<_.length;D++){let C=_[D],I=v(C,!0);f(C,x.__data,b),b+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else f(_,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,A,x.__data)}}function f(x,M,y){typeof x=="number"||typeof x=="boolean"?M[y]=x:x.isMatrix3?(M[y]=x.elements[0],M[y+1]=x.elements[1],M[y+2]=x.elements[2],M[y+3]=0,M[y+4]=x.elements[3],M[y+5]=x.elements[4],M[y+6]=x.elements[5],M[y+7]=0,M[y+8]=x.elements[6],M[y+9]=x.elements[7],M[y+10]=x.elements[8],M[y+11]=0):ArrayBuffer.isView(x)?M.set(x.subarray(0,M.length-y),y):x.toArray(M,y)}function u(x,M,y,w){let A=x.value,_=M+"_"+y;if(Array.isArray(A)){w[_]===void 0&&(w[_]=[]);let b=w[_],D=!1;for(let C=0;C<A.length;C++)d(A[C],b,C)===!0&&(D=!0);return D}return d(A,w,_)}function d(x,M,y){if(M[y]===void 0)return typeof x=="number"||typeof x=="boolean"?M[y]=x:ArrayBuffer.isView(x)?M[y]=x.slice():M[y]=x.clone(),!0;{let w=M[y];if(typeof x=="number"||typeof x=="boolean"){if(w!==x)return M[y]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(w.equals(x)===!1)return w.copy(x),!0}}return!1}function g(x){let M=x.uniforms,y=0,w=16;for(let _=0,b=M.length;_<b;_++){let D=Array.isArray(M[_])?M[_]:[M[_]];for(let C=0,I=D.length;C<I;C++){let E=D[C],P=Array.isArray(E.value)?E.value:[E.value],R=Array.isArray(M[_])||Array.isArray(E.value),F=y;for(let B=0,j=P.length;B<j;B++){let k=P[B],Y=v(k,R),$=y%w,ut=$%Y.boundary,Pt=$+ut;y+=ut,Pt!==0&&w-Pt<Y.storage&&(y+=w-Pt),B===0&&(F=y),y+=Y.storage}let G=E.type==="int"?Int32Array:E.type==="uint"?Uint32Array:Float32Array;E.__data=new G((y-F)/Float32Array.BYTES_PER_ELEMENT),E.__offset=F}}let A=y%w;return A>0&&(y+=w-A),x.__size=y,x.__cache={},this}function v(x,M){let y={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(y.boundary=4,y.storage=4):x.isVector2?(y.boundary=8,y.storage=8):x.isVector3||x.isColor?(y.boundary=16,y.storage=12):x.isVector4?(y.boundary=16,y.storage=16):x.isMatrix3?(y.boundary=16,y.storage=48):x.isMatrix4?(y.boundary=16,y.storage=64):x.isTexture?Qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(y.boundary=16,y.storage=x.byteLength):Qt("WebGLRenderer: Unsupported uniform value type.",x),M===!0&&(y.boundary=16,y.storage=Math.ceil(y.storage/16)*16),y}function p(x){let M=x.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let x in s)n.deleteBuffer(s[x]);s={},r={}}return{bind:o,update:a,dispose:m}}var Pv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),gi=null;function Lv(){return gi===null&&(gi=new pi(Pv,16,16,as,Qn),gi.name="DFG_LUT",gi.minFilter=Ve,gi.magFilter=Ve,gi.wrapS=hi,gi.wrapT=hi,gi.generateMipmaps=!1,gi.needsUpdate=!0),gi}var mc=class{constructor(t={}){let{canvas:e=Dd(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:u=!1,outputBufferType:d=xn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=o;let v=d,p=new Set([Dl,Ll,Pl]),m=new Set([xn,jn,vr,Es,Rl,Il]),x=new Uint32Array(4),M=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},w=null,A=null,_=[],b=[],D=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,E=null,P=null,R=null,F=null;this._outputColorSpace=ke;let G=0,B=0,j=null,k=-1,Y=null,$=new De,ut=new De,Pt=null,J=new Yt(0),mt=0,Et=e.width,Vt=e.height,q=1,Xt=null,fe=null,zt=new De(0,0,Et,Vt),Jt=new De(0,0,Et,Vt),te=!1,K=new ns,ot=new il,at=!1,Rt=!1,yt=new ge,Ut=new U,Bt=new De,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},le=!1;function ie(){return j===null?q:1}let z=i;function Pe(S,N){return e.getContext(S,N)}let se,Me,Ct,pe,qt,ee,L,T,Z,ct,nt,wt,dt,tt,et,xt,O,it,Q,vt,gt,Mt,Wt;try{let S={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",$t,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",Lt,!1),z===null){let N="webgl2";if(z=Pe(N,S),z===null)throw Pe(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ce()}catch(S){throw e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),ne("WebGLRenderer: "+S.message),S}function ce(){se=new H_(z),se.init(),gt=new Tv(z,se),Me=new L_(z,se,t,gt),Ct=new bv(z,se),Me.reversedDepthBuffer&&u&&Ct.buffers.depth.setReversed(!0),P=z.createFramebuffer(),R=z.createFramebuffer(),F=z.createFramebuffer(),pe=new q_(z),qt=new cv,ee=new wv(z,se,Ct,qt,Me,gt,pe),L=new V_(C),T=new Zg(z),Mt=new I_(z,T),Z=new W_(z,T,pe,Mt),ct=new Z_(z,Z,T,Mt,pe),it=new Y_(z,Me,ee),et=new D_(qt),nt=new lv(C,L,se,Me,Mt,et),wt=new Rv(C,qt),dt=new uv,tt=new xv(se),O=new R_(C,L,Ct,ct,g,l),xt=new Sv(C,ct,Me),Wt=new Iv(z,pe,Me,Ct),Q=new P_(z,se,pe),vt=new X_(z,se,pe),pe.programs=nt.programs,C.capabilities=Me,C.extensions=se,C.properties=qt,C.renderLists=dt,C.shadowMap=xt,C.state=Ct,C.info=pe}v!==xn&&(D=new $_(v,e.width,e.height,a,s,r));let ft=new yu(C,z);this.xr=ft,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){let S=se.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=se.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(S){S!==void 0&&(q=S,this.setSize(Et,Vt,!1))},this.getSize=function(S){return S.set(Et,Vt)},this.setSize=function(S,N,W=!0){if(ft.isPresenting){Qt("WebGLRenderer: Can't change size while VR device is presenting.");return}Et=S,Vt=N,e.width=Math.floor(S*q),e.height=Math.floor(N*q),W===!0&&(e.style.width=S+"px",e.style.height=N+"px"),D!==null&&D.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(Et*q,Vt*q).floor()},this.setDrawingBufferSize=function(S,N,W){Et=S,Vt=N,q=W,e.width=Math.floor(S*W),e.height=Math.floor(N*W),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(v===xn){ne("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){Qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy($)},this.getViewport=function(S){return S.copy(zt)},this.setViewport=function(S,N,W,H){S.isVector4?zt.set(S.x,S.y,S.z,S.w):zt.set(S,N,W,H),Ct.viewport($.copy(zt).multiplyScalar(ie()).round())},this.getScissor=function(S){return S.copy(Jt)},this.setScissor=function(S,N,W,H){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,N,W,H),Ct.scissor(ut.copy(Jt).multiplyScalar(ie()).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(S){Ct.setScissorTest(te=S)},this.setOpaqueSort=function(S){Xt=S},this.setTransparentSort=function(S){fe=S},this.getClearColor=function(S){return S.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,W=!0){let H=0;if(S){let X=!1;if(j!==null){let _t=j.texture.format;X=p.has(_t)}if(X){let _t=j.texture.type,Nt=m.has(_t),St=O.getClearColor(),Tt=O.getClearAlpha(),It=St.r,ht=St.g,Ot=St.b;Nt?(x[0]=It,x[1]=ht,x[2]=Ot,x[3]=Tt,z.clearBufferuiv(z.COLOR,0,x)):(M[0]=It,M[1]=ht,M[2]=Ot,M[3]=Tt,z.clearBufferiv(z.COLOR,0,M))}else H|=z.COLOR_BUFFER_BIT}N&&(H|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),W&&(H|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&z.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),E=S},this.dispose=function(){e.removeEventListener("webglcontextlost",$t,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",Lt,!1),O.dispose(),dt.dispose(),tt.dispose(),ee.dispose(),qt.dispose(),L.dispose(),ct.dispose(),Z.dispose(),Mt.dispose(),Wt.dispose(),nt.dispose(),ft.dispose(),ft.removeEventListener("sessionstart",Ur),ft.removeEventListener("sessionend",Xi),wi.stop()};function $t(S){S.preventDefault(),io("WebGLRenderer: Context Lost."),I=!0}function jt(){io("WebGLRenderer: Context Restored."),I=!1;let S=pe.autoReset,N=xt.enabled,W=xt.autoUpdate,H=xt.needsUpdate,X=xt.type;ce(),pe.autoReset=S,xt.enabled=N,xt.autoUpdate=W,xt.needsUpdate=H,xt.type=X}function Lt(S){ne("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function he(S){let N=S.target;N.removeEventListener("dispose",he),Le(N)}function Le(S){Nn(S),qt.remove(S)}function Nn(S){let N=qt.get(S).programs;N!==void 0&&(N.forEach(function(W){nt.releaseProgram(W)}),S.isShaderMaterial&&nt.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,W,H,X,_t){N===null&&(N=oe);let Nt=X.isMesh&&X.matrixWorld.determinantAffine()<0,St=Or(S,N,W,H,X);Ct.setMaterial(H,Nt);let Tt=W.index,It=1;if(H.wireframe===!0){if(Tt=Z.getWireframeAttribute(W),Tt===void 0)return;It=2}let ht=W.drawRange,Ot=W.attributes.position,Dt=ht.start*It,ae=(ht.start+ht.count)*It;_t!==null&&(Dt=Math.max(Dt,_t.start*It),ae=Math.min(ae,(_t.start+_t.count)*It)),Tt!==null?(Dt=Math.max(Dt,0),ae=Math.min(ae,Tt.count)):Ot!=null&&(Dt=Math.max(Dt,0),ae=Math.min(ae,Ot.count));let Ce=ae-Dt;if(Ce<0||Ce===1/0)return;Mt.setup(X,H,St,W,Tt);let Ae,be=Q;if(Tt!==null&&(Ae=T.get(Tt),be=vt,be.setIndex(Ae)),X.isMesh)H.wireframe===!0?(Ct.setLineWidth(H.wireframeLinewidth*ie()),be.setMode(z.LINES)):be.setMode(z.TRIANGLES);else if(X.isLine){let Ye=H.linewidth;Ye===void 0&&(Ye=1),Ct.setLineWidth(Ye*ie()),X.isLineSegments?be.setMode(z.LINES):X.isLineLoop?be.setMode(z.LINE_LOOP):be.setMode(z.LINE_STRIP)}else X.isPoints?be.setMode(z.POINTS):X.isSprite&&be.setMode(z.TRIANGLES);if(X.isBatchedMesh)if(se.get("WEBGL_multi_draw"))be.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ye=X._multiDrawStarts,kt=X._multiDrawCounts,fn=X._multiDrawCount,Se=Tt?T.get(Tt).bytesPerElement:1,fs=qt.get(H).currentProgram.getUniforms();for(let an=0;an<fn;an++)fs.setValue(z,"_gl_DrawID",an),be.render(Ye[an]/Se,kt[an])}else if(X.isInstancedMesh)be.renderInstances(Dt,Ce,X.count);else if(W.isInstancedBufferGeometry){let Ye=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,kt=Math.min(W.instanceCount,Ye);be.renderInstances(Dt,Ce,kt)}else be.render(Dt,Ce)};function Bs(S,N,W,H){E!==null&&S.isNodeMaterial&&E.setObject(H,S),at===!0&&et.setState(S,W,!1),S.transparent===!0&&S.side===Ue&&S.forceSinglePass===!1?(S.side=mn,S.needsUpdate=!0,Ei(S,N,H),S.side=os,S.needsUpdate=!0,Ei(S,N,H),S.side=Ue):Ei(S,N,H)}this.compile=function(S,N,W=null){W===null&&(W=S),E!==null&&E.renderStart(S,N,W),A=tt.get(W),A.init(N),b.push(A),W.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),S!==W&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(A.pushLight(X),X.castShadow&&A.pushShadow(X))}),A.setupLights(),E!==null&&E.updateLights(A.state.lightsArray),Rt=this.localClippingEnabled,at=et.init(this.clippingPlanes,Rt),at===!0&&et.setGlobalState(this.clippingPlanes,N),E!==null&&xt.render(A.state.shadowsArray,W,N);let H=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let _t=X.material;if(_t)if(Array.isArray(_t))for(let Nt=0;Nt<_t.length;Nt++){let St=_t[Nt];Bs(St,W,N,X),H.add(St)}else Bs(_t,W,N,X),H.add(_t)}),A=b.pop(),E!==null&&E.renderEnd(),H},this.compileAsync=function(S,N,W=null){let H=this.compile(S,N,W);return new Promise(X=>{function _t(){if(H.forEach(function(Nt){let Tt=qt.get(Nt).currentProgram;(Tt===void 0||Tt.isReady())&&H.delete(Nt)}),H.size===0){X(S);return}setTimeout(_t,10)}se.get("KHR_parallel_shader_compile")!==null?_t():setTimeout(_t,10)})};let li=null;function bi(S){li&&li(S)}function Ur(){wi.stop()}function Xi(){wi.start()}let wi=new dp;wi.setAnimationLoop(bi),typeof self<"u"&&wi.setContext(self),this.setAnimationLoop=function(S){li=S,ft.setAnimationLoop(S),S===null?wi.stop():wi.start()},ft.addEventListener("sessionstart",Ur),ft.addEventListener("sessionend",Xi),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){ne("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;E!==null&&E.renderStart(S,N);let W=ft.enabled===!0&&ft.isPresenting===!0,H=D!==null&&(j===null||W)&&D.begin(C,j);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(N),N=ft.getCamera()),S.isScene===!0&&S.onBeforeRender(C,S,N,j),A=tt.get(S,b.length),A.init(N),A.state.textureUnits=ee.getTextureUnits(),b.push(A),yt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?ot.setFromArrayCamera(N):K.setFromProjectionMatrix(yt,Fn,N.reversedDepth),Rt=this.localClippingEnabled,at=et.init(this.clippingPlanes,Rt),w=dt.get(S,_.length),w.init(),_.push(w),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let Nt=C.xr.getDepthSensingMesh();Nt!==null&&qi(Nt,N,-1/0,C.sortObjects)}qi(S,N,0,C.sortObjects),w.finish(),E!==null&&E.updateLights(A.state.lightsArray),C.sortObjects===!0&&w.sort(Xt,fe),le=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,le&&O.addToRenderList(w,S),this.info.autoReset===!0&&this.info.reset(),at===!0&&et.beginShadows();let X=A.state.shadowsArray;if(xt.render(X,S,N),at===!0&&et.endShadows(),(H&&D.hasRenderPass())===!1){let Nt=w.opaque,St=w.transmissive;if(A.setupLights(),N.isArrayCamera){let Tt=N.cameras;if(St.length>0)for(let It=0,ht=Tt.length;It<ht;It++){let Ot=Tt[It];Ti(Nt,St,S,Ot)}le&&O.render(S);for(let It=0,ht=Tt.length;It<ht;It++){let Ot=Tt[It];on(w,S,Ot,Ot.viewport)}}else St.length>0&&Ti(Nt,St,S,N),le&&O.render(S),on(w,S,N)}j!==null&&B===0&&(ee.updateMultisampleRenderTarget(j),ee.updateRenderTargetMipmap(j)),H&&D.end(C),S.isScene===!0&&S.onAfterRender(C,S,N),Mt.resetDefaultState(),k=-1,Y=null,b.pop(),b.length>0?(A=b[b.length-1],ee.setTextureUnits(A.state.textureUnits),at===!0&&et.setGlobalState(C.clippingPlanes,A.state.camera)):A=null,_.pop(),_.length>0?w=_[_.length-1]:w=null,E!==null&&E.renderEnd()};function qi(S,N,W,H){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)W=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)A.pushLight(S),S.castShadow&&A.pushShadow(S);else if(S.isSprite){let Nt=N.isArrayCamera?ot:K;if(!S.frustumCulled||S.intersectsFrustum(Nt)){H&&Bt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let St=ct.update(S),Tt=S.material;Tt.visible&&w.push(S,St,Tt,W,Bt.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Nt=N.isArrayCamera?ot:K;if(!S.frustumCulled||S.intersectsFrustum(Nt)){let St=ct.update(S),Tt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Bt.copy(S.boundingSphere.center)):(St.boundingSphere===null&&St.computeBoundingSphere(),Bt.copy(St.boundingSphere.center)),Bt.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(Tt)){let It=St.groups;for(let ht=0,Ot=It.length;ht<Ot;ht++){let Dt=It[ht],ae=Tt[Dt.materialIndex];ae&&ae.visible&&w.push(S,St,ae,W,Bt.z,Dt,N)}}else Tt.visible&&w.push(S,St,Tt,W,Bt.z,null,N)}}}let _t=S.children;for(let Nt=0,St=_t.length;Nt<St;Nt++)qi(_t[Nt],N,W,H)}function on(S,N,W,H){let{opaque:X,transmissive:_t,transparent:Nt}=S;A.setupLightsView(W),at===!0&&et.setGlobalState(C.clippingPlanes,W),H&&Ct.viewport($.copy(H)),X.length>0&&Ai(X,N,W),_t.length>0&&Ai(_t,N,W),Nt.length>0&&Ai(Nt,N,W),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Ti(S,N,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;if(A.state.transmissionRenderTarget[H.id]===void 0){let Dt=se.has("EXT_color_buffer_half_float")||se.has("EXT_color_buffer_float");A.state.transmissionRenderTarget[H.id]=new wn(1,1,{generateMipmaps:!0,type:Dt?Qn:xn,minFilter:Cn,samples:Math.max(4,Me.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:me.workingColorSpace})}let _t=A.state.transmissionRenderTarget[H.id],Nt=H.viewport||$;_t.setSize(Nt.z*C.transmissionResolutionScale,Nt.w*C.transmissionResolutionScale);let St=C.getRenderTarget(),Tt=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(_t),C.getClearColor(J),mt=C.getClearAlpha(),mt<1&&C.setClearColor(16777215,.5),C.clear(),le&&O.render(W);let ht=C.toneMapping;C.toneMapping=mi;let Ot=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),A.setupLightsView(H),at===!0&&et.setGlobalState(C.clippingPlanes,H),Ai(S,W,H),ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t),se.has("WEBGL_multisampled_render_to_texture")===!1){let Dt=!1;for(let ae=0,Ce=N.length;ae<Ce;ae++){let Ae=N[ae],{object:be,geometry:Ye,material:kt,group:fn}=Ae;if(kt.side===Ue&&be.layers.test(H.layers)){let Se=kt.side;kt.side=mn,kt.needsUpdate=!0,Fr(be,W,H,Ye,kt,fn),kt.side=Se,kt.needsUpdate=!0,Dt=!0}}Dt===!0&&(ee.updateMultisampleRenderTarget(_t),ee.updateRenderTargetMipmap(_t))}C.setRenderTarget(St,Tt,It),C.setClearColor(J,mt),Ot!==void 0&&(H.viewport=Ot),C.toneMapping=ht}function Ai(S,N,W){let H=N.isScene===!0?N.overrideMaterial:null;for(let X=0,_t=S.length;X<_t;X++){let Nt=S[X],{object:St,geometry:Tt,group:It}=Nt,ht=Nt.material;ht.allowOverride===!0&&H!==null&&(ht=H),St.layers.test(W.layers)&&Fr(St,N,W,Tt,ht,It)}}function Fr(S,N,W,H,X,_t){E!==null&&X.isNodeMaterial&&E.setObject(S,X),S.onBeforeRender(C,N,W,H,X,_t),S.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(C,N,W,H,S,_t),X.transparent===!0&&X.side===Ue&&X.forceSinglePass===!1?(X.side=mn,X.needsUpdate=!0,C.renderBufferDirect(W,N,H,X,S,_t),X.side=os,X.needsUpdate=!0,C.renderBufferDirect(W,N,H,X,S,_t),X.side=Ue):C.renderBufferDirect(W,N,H,X,S,_t),S.onAfterRender(C,N,W,H,X,_t)}function Hn(S){let N=0;for(let W of S)W.texture!==null&&N++;return N}function Ei(S,N,W){N.isScene!==!0&&(N=oe);let H=qt.get(S),X=A.state.lights,_t=A.state.shadowsArray,Nt=X.state.version,St=nt.getParameters(S,X.state,_t,N,W,A.state.lightProbeGridArray),Tt=nt.getProgramCacheKey(St),It=H.programs;H.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,H.fog=N.fog;let ht=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;H.envMap=L.get(S.envMap||H.environment,ht),H.envMapRotation=H.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,It===void 0&&(S.addEventListener("dispose",he),It=new Map,H.programs=It,H.programVariants=new Map);let Ot=It.get(Tt);if(Ot!==void 0){if(H.currentProgram===Ot&&H.lightsStateVersion===Nt)return zs(S,St),Ot}else St.uniforms=nt.getUniforms(S),E!==null&&S.isNodeMaterial&&E.build(S,W,St),S.onBeforeCompile(St,C),Ot=nt.acquireProgram(St,Tt),It.set(Tt,Ot),H.uniforms=St.uniforms;let Dt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Dt.clippingPlanes=et.uniform),zs(S,St),H.needsLights=rt(S),H.lightsStateVersion=Nt,H.needsLights&&(Dt.ambientLightColor.value=X.state.ambient,Dt.lightProbe.value=X.state.probe,Dt.sunLights.value=X.state.sun,Dt.sunLightShadows.value=X.state.sunShadow,Dt.directionalLights.value=X.state.directional,Dt.directionalLightShadows.value=X.state.directionalShadow,Dt.spotLights.value=X.state.spot,Dt.spotLightShadows.value=X.state.spotShadow,Dt.rectAreaLights.value=X.state.rectArea,Dt.ltc_1.value=X.state.rectAreaLTC1,Dt.ltc_2.value=X.state.rectAreaLTC2,Dt.pointLights.value=X.state.point,Dt.pointLightShadows.value=X.state.pointShadow,Dt.hemisphereLights.value=X.state.hemi,Dt.sunShadowMatrix.value=X.state.sunShadowMatrix,Dt.sunShadowCascade.value=X.state.sunShadowCascade,Dt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Dt.spotLightMatrix.value=X.state.spotLightMatrix,Dt.spotLightMap.value=X.state.spotLightMap,Dt.pointShadowMatrix.value=X.state.pointShadowMatrix),H.numLightProbeGrids=Hn(A.state.lightProbeGridArray),H.currentProgram=Ot,H.uniformsList=null,Ot}function pa(S,N,W,H,X){let _t=qt.get(S),Nt=_t.currentProgram.id+","+H+","+X,St=_t.programVariants.get(Nt);return St===void 0?(St=Ei(S,N,W),_t.programVariants.set(Nt,St)):(_t.currentProgram=St,_t.uniformsList=null,_t.outputColorSpace=H,_t.toneMapping=X),St}function ma(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Sr.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function zs(S,N){let W=qt.get(S);W.outputColorSpace=N.outputColorSpace,W.batching=N.batching,W.batchingColor=N.batchingColor,W.instancing=N.instancing,W.instancingColor=N.instancingColor,W.instancingMorph=N.instancingMorph,W.skinning=N.skinning,W.morphTargets=N.morphTargets,W.morphNormals=N.morphNormals,W.morphColors=N.morphColors,W.morphTargetsCount=N.morphTargetsCount,W.numClippingPlanes=N.numClippingPlanes,W.numIntersection=N.numClipIntersection,W.vertexAlphas=N.vertexAlphas,W.vertexTangents=N.vertexTangents,W.toneMapping=N.toneMapping}function Or(S,N,W,H,X){N.isScene!==!0&&(N=oe),ee.resetTextureUnits();let _t=N.fog,Nt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?N.environment:null,St=j===null?C.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:me.workingColorSpace,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=L.get(H.envMap||Nt,Tt),ht=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Ot=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Dt=!!W.morphAttributes.position,ae=!!W.morphAttributes.normal,Ce=!!W.morphAttributes.color,Ae=mi;H.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(Ae=C.toneMapping);let be=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,Ye=be!==void 0?be.length:0,kt=qt.get(H),fn=A.state.lights;if(at===!0&&(Rt===!0||S!==Y)){let Fe=S===Y&&H.id===k;et.setState(H,S,Fe)}let Se=!1,fs=!1;H.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==fn.state.version||X.isBatchedMesh&&kt.batching===!1||!X.isBatchedMesh&&kt.batching===!0||X.isBatchedMesh&&kt.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&kt.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&kt.instancing===!1||!X.isInstancedMesh&&kt.instancing===!0||X.isSkinnedMesh&&kt.skinning===!1||!X.isSkinnedMesh&&kt.skinning===!0||X.isInstancedMesh&&kt.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&kt.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&kt.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&kt.instancingMorph===!1&&X.morphTexture!==null||kt.envMap!==It||H.fog===!0&&kt.fog!==_t||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==et.numPlanes||kt.numIntersection!==et.numIntersection)||kt.vertexAlphas!==ht||kt.vertexTangents!==Ot||kt.morphTargets!==Dt||kt.morphNormals!==ae||kt.morphColors!==Ce||kt.morphTargetsCount!==Ye||kt.numLightProbeGrids!==Hn(A.state.lightProbeGridArray)?Se=!0:(kt.outputColorSpace!==St||kt.toneMapping!==Ae)&&(fs=!0):(Se=!0,kt.__version=H.version);let an=kt.currentProgram;(Se===!0||fs===!0)&&(an=fs===!0?pa(H,N,X,St,Ae):Ei(H,N,X),E&&H.isNodeMaterial&&E.onUpdateProgram(H,an,kt));let ga=!1,Yi=!1,ds=!1,ye=an.getUniforms(),en=kt.uniforms;if(Ct.useProgram(an.program)&&(ga=!0,Yi=!0,ds=!0),H.id!==k&&(k=H.id,Yi=!0),ga||Y!==S){Ct.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),ye.setValue(z,"projectionMatrix",S.projectionMatrix),ye.setValue(z,"viewMatrix",S.matrixWorldInverse);let je=ye.map.cameraPosition;je!==void 0&&je.setValue(z,Ut.setFromMatrixPosition(S.matrixWorld)),Me.logarithmicDepthBuffer&&ye.setValue(z,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&ye.setValue(z,"isOrthographic",S.isOrthographicCamera===!0),Y!==S&&(Y=S,Yi=!0,ds=!0)}if(kt.needsLights&&(fn.state.sunShadowMap.length>0&&ye.setValue(z,"sunShadowMap",fn.state.sunShadowMap,ee),fn.state.directionalShadowMap.length>0&&ye.setValue(z,"directionalShadowMap",fn.state.directionalShadowMap,ee),fn.state.spotShadowMap.length>0&&ye.setValue(z,"spotShadowMap",fn.state.spotShadowMap,ee),fn.state.pointShadowMap.length>0&&ye.setValue(z,"pointShadowMap",fn.state.pointShadowMap,ee)),X.isSkinnedMesh){ye.setOptional(z,X,"bindMatrix"),ye.setOptional(z,X,"bindMatrixInverse");let Fe=X.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),ye.setValue(z,"boneTexture",Fe.boneTexture,ee))}X.isBatchedMesh&&(ye.setOptional(z,X,"batchingTexture"),ye.setValue(z,"batchingTexture",X._matricesTexture,ee),ye.setOptional(z,X,"batchingIdTexture"),ye.setValue(z,"batchingIdTexture",X._indirectTexture,ee),ye.setOptional(z,X,"batchingColorTexture"),X._colorsTexture!==null&&ye.setValue(z,"batchingColorTexture",X._colorsTexture,ee));let Wn=W.morphAttributes;if((Wn.position!==void 0||Wn.normal!==void 0||Wn.color!==void 0)&&it.update(X,W,an),(Yi||kt.receiveShadow!==X.receiveShadow)&&(kt.receiveShadow=X.receiveShadow,ye.setValue(z,"receiveShadow",X.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=Lv()),Yi){if(ye.setValue(z,"toneMappingExposure",C.toneMappingExposure),kt.needsLights&&V(en,ds),_t&&H.fog===!0&&wt.refreshFogUniforms(en,_t),wt.refreshMaterialUniforms(en,H,q,Vt,A.state.transmissionRenderTarget[S.id]),kt.needsLights&&kt.numLightProbeGrids>0){let Fe=y,je=0;for(let Ci of A.state.lightProbeGridArray)Ci.texture!==null&&(Fe.textures[je]=Ci.texture,Fe.min[je]=Ci.boundingBox.min,Fe.max[je]=Ci.boundingBox.max,Fe.resolution[je]=Ci.resolution,je++);for(let Ci in Fe)Fe[Ci].length=je;en.probesSH.value=Fe.textures,en.probesMin.value=Fe.min,en.probesMax.value=Fe.max,en.probesResolution.value=Fe.resolution}Sr.upload(z,ma(kt),en,ee)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(Sr.upload(z,ma(kt),en,ee),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&ye.setValue(z,"center",X.center),ye.setValue(z,"modelViewMatrix",X.modelViewMatrix),ye.setValue(z,"normalMatrix",X.normalMatrix),ye.setValue(z,"modelMatrix",X.matrixWorld),H.uniformsGroups!==void 0){let Fe=H.uniformsGroups;for(let je=0,Ci=Fe.length;je<Ci;je++){let xf=Fe[je];Wt.update(xf,an),Wt.bind(xf,an)}}return an}function V(S,N){S.ambientLightColor.needsUpdate=N,S.lightProbe.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function rt(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return j},this.setRenderTargetTextures=function(S,N,W){let H=qt.get(S);H.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),qt.get(S.texture).__webglTexture=N,qt.get(S.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:W,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let W=qt.get(S);W.__webglFramebuffer=N,W.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,W=0){j=S,G=N,B=W;let H=null,X=!1,_t=!1;if(S){let St=qt.get(S);if(St.__useDefaultFramebuffer!==void 0){Ct.bindFramebuffer(z.FRAMEBUFFER,St.__webglFramebuffer),$.copy(S.viewport),ut.copy(S.scissor),Pt=S.scissorTest,Ct.viewport($),Ct.scissor(ut),Ct.setScissorTest(Pt),k=-1;return}else if(St.__webglFramebuffer===void 0)ee.setupRenderTarget(S);else if(St.__hasExternalTextures)ee.rebindTextures(S,qt.get(S.texture).__webglTexture,qt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let ht=S.depthTexture;if(St.__boundDepthTexture!==ht){if(ht!==null&&qt.has(ht)&&(S.width!==ht.image.width||S.height!==ht.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ee.setupDepthRenderbuffer(S)}}let Tt=S.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(_t=!0);let It=qt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(It[N])?H=It[N][W]:H=It[N],X=!0):S.samples>0&&ee.useMultisampledRTT(S)===!1?H=qt.get(S).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[W]:H=It,$.copy(S.viewport),ut.copy(S.scissor),Pt=S.scissorTest}else $.copy(zt).multiplyScalar(q).floor(),ut.copy(Jt).multiplyScalar(q).floor(),Pt=te;if(W!==0&&(H=P),Ct.bindFramebuffer(z.FRAMEBUFFER,H)&&Ct.drawBuffers(S,H),Ct.viewport($),Ct.scissor(ut),Ct.setScissorTest(Pt),X){let St=qt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+N,St.__webglTexture,W)}else if(_t){let St=N;for(let Tt=0;Tt<S.textures.length;Tt++){let It=qt.get(S.textures[Tt]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+Tt,It.__webglTexture,W,St)}}else if(S!==null&&W!==0){let St=qt.get(S.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,St.__webglTexture,W)}k=-1};function lt(S){let N=qt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Me.textureFormatReadable(S.format),N.__typeReadable=Me.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,W,H,X,_t,Nt,St=0){if(!(S&&S.isWebGLRenderTarget)){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Tt=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt){Ct.bindFramebuffer(z.FRAMEBUFFER,Tt);try{let It=S.textures[St],ht=It.format,Ot=It.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Dt=lt(It);if(Dt.__formatReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Dt.__typeReadable===!1){ne("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-H&&W>=0&&W<=S.height-X&&z.readPixels(N,W,H,X,gt.convert(ht),gt.convert(Ot),_t)}finally{let It=j!==null?qt.get(j).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(S,N,W,H,X,_t,Nt,St=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Tt=qt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Nt!==void 0&&(Tt=Tt[Nt],Array.isArray(Tt)&&(Tt=Tt[0])),Tt)if(N>=0&&N<=S.width-H&&W>=0&&W<=S.height-X){Ct.bindFramebuffer(z.FRAMEBUFFER,Tt);let It=S.textures[St],ht=It.format,Ot=It.type;S.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+St);let Dt=lt(It);if(Dt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Dt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let ae=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.bufferData(z.PIXEL_PACK_BUFFER,_t.byteLength,z.STREAM_READ),z.readPixels(N,W,H,X,gt.convert(ht),gt.convert(Ot),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);let Ce=j!==null?qt.get(j).__webglFramebuffer:null;Ct.bindFramebuffer(z.FRAMEBUFFER,Ce);let Ae=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await Ud(z,Ae,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,ae),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,_t),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(ae),z.deleteSync(Ae),_t}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,W=0){let H=Math.pow(2,-W),X=Math.floor(S.image.width*H),_t=Math.floor(S.image.height*H),Nt=N!==null?N.x:0,St=N!==null?N.y:0;ee.setTexture2D(S,0),z.copyTexSubImage2D(z.TEXTURE_2D,W,0,0,Nt,St,X,_t),Ct.unbindTexture()},this.copyTextureToTexture=function(S,N,W=null,H=null,X=0,_t=0){let Nt,St,Tt,It,ht,Ot,Dt,ae,Ce,Ae=S.isCompressedTexture?S.mipmaps[_t]:S.image;if(W!==null)Nt=W.max.x-W.min.x,St=W.max.y-W.min.y,Tt=W.isBox3?W.max.z-W.min.z:1,It=W.min.x,ht=W.min.y,Ot=W.isBox3?W.min.z:0;else{let ye=Math.pow(2,-X);Nt=Math.floor(Ae.width*ye),St=Math.floor(Ae.height*ye),S.isDataArrayTexture?Tt=Ae.depth:S.isData3DTexture?Tt=Math.floor(Ae.depth*ye):Tt=1,It=0,ht=0,Ot=0}H!==null?(Dt=H.x,ae=H.y,Ce=H.z):(Dt=0,ae=0,Ce=0);let be=gt.convert(N.format),Ye=gt.convert(N.type),kt;N.isData3DTexture?(ee.setTexture3D(N,0),kt=z.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(ee.setTexture2DArray(N,0),kt=z.TEXTURE_2D_ARRAY):(ee.setTexture2D(N,0),kt=z.TEXTURE_2D),Ct.activeTexture(z.TEXTURE0),Ct.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,N.flipY),Ct.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),Ct.pixelStorei(z.UNPACK_ALIGNMENT,N.unpackAlignment);let fn=Ct.getParameter(z.UNPACK_ROW_LENGTH),Se=Ct.getParameter(z.UNPACK_IMAGE_HEIGHT),fs=Ct.getParameter(z.UNPACK_SKIP_PIXELS),an=Ct.getParameter(z.UNPACK_SKIP_ROWS),ga=Ct.getParameter(z.UNPACK_SKIP_IMAGES);Ct.pixelStorei(z.UNPACK_ROW_LENGTH,Ae.width),Ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Ae.height),Ct.pixelStorei(z.UNPACK_SKIP_PIXELS,It),Ct.pixelStorei(z.UNPACK_SKIP_ROWS,ht),Ct.pixelStorei(z.UNPACK_SKIP_IMAGES,Ot);let Yi=S.isDataArrayTexture||S.isData3DTexture,ds=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let ye=qt.get(S),en=qt.get(N),Wn=qt.get(ye.__renderTarget),Fe=qt.get(en.__renderTarget);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,Wn.__webglFramebuffer),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,Fe.__webglFramebuffer);for(let je=0;je<Tt;je++)Yi&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(S).__webglTexture,X,Ot+je),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,qt.get(N).__webglTexture,_t,Ce+je)),z.blitFramebuffer(It,ht,It+Nt,ht+St,Dt,ae,Dt+Nt,ae+St,z.DEPTH_BUFFER_BIT,z.NEAREST);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||qt.has(S)){let ye=qt.get(S),en=qt.get(N);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,R),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,F);for(let Wn=0;Wn<Tt;Wn++)Yi?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,ye.__webglTexture,X,Ot+Wn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,ye.__webglTexture,X),ds?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,en.__webglTexture,_t,Ce+Wn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,en.__webglTexture,_t),X!==0?z.blitFramebuffer(It,ht,It+Nt,ht+St,Dt,ae,Dt+Nt,ae+St,z.COLOR_BUFFER_BIT,z.NEAREST):ds?z.copyTexSubImage3D(kt,_t,Dt,ae,Ce+Wn,It,ht,Nt,St):z.copyTexSubImage2D(kt,_t,Dt,ae,It,ht,Nt,St);Ct.bindFramebuffer(z.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else ds?S.isDataTexture||S.isData3DTexture?z.texSubImage3D(kt,_t,Dt,ae,Ce,Nt,St,Tt,be,Ye,Ae.data):N.isCompressedArrayTexture?z.compressedTexSubImage3D(kt,_t,Dt,ae,Ce,Nt,St,Tt,be,Ae.data):z.texSubImage3D(kt,_t,Dt,ae,Ce,Nt,St,Tt,be,Ye,Ae):S.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Nt,St,be,Ye,Ae.data):S.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Ae.width,Ae.height,be,Ae.data):z.texSubImage2D(z.TEXTURE_2D,_t,Dt,ae,Nt,St,be,Ye,Ae);Ct.pixelStorei(z.UNPACK_ROW_LENGTH,fn),Ct.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Se),Ct.pixelStorei(z.UNPACK_SKIP_PIXELS,fs),Ct.pixelStorei(z.UNPACK_SKIP_ROWS,an),Ct.pixelStorei(z.UNPACK_SKIP_IMAGES,ga),_t===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&z.generateMipmap(kt),Ct.unbindTexture()},this.initRenderTarget=function(S){qt.get(S).__webglFramebuffer===void 0&&ee.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?ee.setTextureCube(S,0):S.isData3DTexture?ee.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?ee.setTexture2DArray(S,0):ee.setTexture2D(S,0),Ct.unbindTexture()},this.resetState=function(){G=0,B=0,j=null,Ct.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=me._getDrawingBufferColorSpace(t),e.unpackColorSpace=me._getUnpackColorSpace()}};var Zo=Object.freeze([{slot:0,x:-3.82,z:7.18},{slot:1,x:-2.55,z:8.57},{slot:2,x:-3.96,z:9.84}].map(Object.freeze));function _c(n,t,e){let i=n^Math.imul(t,2654435761)^e;return i=Math.imul(i^i>>>16,569420461),i=Math.imul(i^i>>>15,1935289751),((i^i>>>15)>>>0)/4294967296}function vu(n){return n.turn===0?3e4+Math.floor(_c(n.seed,0,1)*60001):35e3+Math.floor(_c(n.seed,n.turn,2)*25001)}function Dv(n){let t=Zo.filter(i=>!n.laid.some(s=>s.slot===i.slot)),e=t[Math.floor(_c(n.seed,n.turn,3)*t.length)];n.laid.push({slot:e.slot,turn:n.turn,laidAt:n.nextAt}),n.misses=0}function Mu(n,t=Date.now(),e=Math.random){n.henhouse||(n.henhouse={seed:Math.floor(e()*4294967296)>>>0,turn:0,nextAt:null,misses:0,laid:[],saleVersion:0},n.henhouse.nextAt=t+vu(n.henhouse)),n.eggs??(n.eggs=0);let i=n.henhouse;for(;i.nextAt!==null&&i.nextAt<=t;)i.turn++,i.turn===1||i.misses===3||_c(i.seed,i.turn,4)<.55?Dv(i):i.misses++,i.nextAt=i.laid.length===Zo.length?null:i.nextAt+vu(i)}var wp=(n,t)=>"egg."+n.seed+"."+t.turn;function Tp(n){let t=n.henhouse;return t?t.laid.map(e=>({...Zo[e.slot],token:wp(t,e),laidAt:e.laidAt})):[]}function Ap(n,t,e,i=Date.now()){let s=n.henhouse;if(t==="collectEgg"){let r=s?.laid.findIndex(o=>wp(s,o)===e)??-1;return r<0?"\u8FD9\u679A\u86CB\u5DF2\u7ECF\u6536\u8D70\u4E86\uFF0C\u770B\u770B\u65C1\u8FB9\u7684\u8349\u7A9D\u5427\u3002":(s.laid.splice(r,1),n.eggs++,s.saleVersion++,s.nextAt===null&&(s.nextAt=i+vu(s)),"\u8F7B\u8F7B\u6536\u8D77\u4E00\u679A\u9E21\u86CB\uFF0C\u653E\u8FDB\u4E86\u80CC\u5305\u3002")}if(t==="sellEggs"){if(!n.eggs)return"\u80CC\u5305\u91CC\u8FD8\u6CA1\u6709\u9E21\u86CB\u3002";if(!s||!Number.isSafeInteger(e)||e!==s.saleVersion)return"\u86CB\u7BEE\u91CC\u7684\u6570\u91CF\u53D8\u4E86\uFF0C\u8BF7\u518D\u770B\u4E00\u773C\u518D\u51FA\u552E\u3002";let r=n.eggs,o=r*3;return n.eggs=0,n.coin+=o,s.saleVersion++,"\u552E\u51FA "+r+" \u679A\u9E21\u86CB\uFF0C\u91D1\u5E01 +"+o+"\u3002"}return""}var Nv=new Ne(1,12,8),Uv=new Be(1,1,1),Fv=new Ne(1,8,5),Iw=new ys(1,1,6),Su=new Map;function wu(n){return Su.has(n)||Su.set(n,new Te({color:n,roughness:.88})),Su.get(n)}function Jo(n,t,e,i,s,r,o,a,l){let c=new Kt(t,wu(e));return c.position.set(i,s,r),c.scale.set(o,a,l),n.add(c),c}var _e=(n,t,e,i,s,r,o,a)=>Jo(n,Fv,t,e,i,s,r,o,a),Ee=(n,t,e,i,s,r,o,a)=>Jo(n,Nv,t,e,i,s,r,o,a),pt=(n,t,e,i,s,r,o,a)=>Jo(n,Uv,t,e,i,s,r,o,a);function Tu(n,t=0,e=0,i=0){let s=new Gt;return s.position.set(t,e,i),n.add(s),s}function Ep(n,t,e,i,s){let r=Tu(n,t,e,i);return r.scale.setScalar(s),Ee(r,16026156,0,0,0,1,.91,.96),_e(r,9659195,0,.89,0,.085,.13,.08),_e(r,5474112,.24,.94,0,.32,.055,.13).rotation.z=.24,_e(r,16763243,-.37,.36,.8,.105,.065,.04),r}function Au(n,t,e,i,s,r=.11){let o=Tu(n,t,e,i);for(let a=0;a<5;a++){let l=a*1.257;_e(o,s,Math.cos(l)*r,.021,Math.sin(l)*r,r*.8,.046,r*.8)}return _e(o,16301891,0,.065,0,r*.57,.037,r*.57),o}var wr;function vc(n,t,e,i,s){if(!wr){let o=new Uint8Array(4096);for(let a=0;a<32;a++)for(let l=0;l<32;l++){let c=(a*32+l)*4;o[c]=o[c+1]=o[c+2]=255,o[c+3]=Math.round(255*Math.pow(Math.max(0,1-Math.hypot(l-15.5,a-15.5)/15.5),.7))}wr=new pi(o,32,32),wr.magFilter=Ve,wr.minFilter=Ve,wr.needsUpdate=!0}let r=new Kt(new We(i*2.8,s*2.8),new Re({map:wr,color:4478770,transparent:!0,opacity:.34,depthWrite:!1}));return r.rotation.x=-Math.PI/2,r.position.set(t,.039,e),n.add(r),r}function _n(n){n.updateWorldMatrix(!0,!0);let t=n.matrixWorld.clone().invert(),e=new Map;n.traverse(i=>{!i.isMesh||i.isInstancedMesh||i.material.transparent||i.material.map||(e.has(i.geometry)||e.set(i.geometry,[]),e.get(i.geometry).push(i))});for(let[i,s]of e){if(s.length<3)continue;let r=new nn(i,wu(16777215),s.length);s.forEach((o,a)=>{r.setMatrixAt(a,new ge().multiplyMatrices(t,o.matrixWorld)),r.setColorAt(a,o.material.color),o.removeFromParent()}),r.computeBoundingSphere(),n.add(r)}}function Ov(){let n=[],t=[],e=[[0,.016,0],[.18,.2,.055],[.48,.29,.095],[.74,.22,.048],[1,.012,-.04]];for(let[s,r,o]of e)n.push(s,o+r*.3,0,s,o-.02,r,s,o-r*.19,0,s,o-.02,-r);for(let s=0;s<e.length-1;s++)for(let r=0;r<4;r++){let o=s*4+r,a=s*4+(r+1)%4;t.push(o,a,o+4,a,a+4,o+4)}let i=new xe;return i.setAttribute("position",new Ht(n,3)),i.setIndex(t),i.computeVertexNormals(),i.name="\u67D1\u6A58\u53F6",i}var Cp=Ov(),Bv=new Ze(.65,1,1,9),zv=new U(0,1,0),bu=new U;function yc(n,t,e,i,s){bu.set(e[0]-t[0],e[1]-t[1],e[2]-t[2]),Jo(n,Bv,s,(e[0]+t[0])/2,(e[1]+t[1])/2,(e[2]+t[2])/2,i,bu.length(),i).quaternion.setFromUnitVectors(zv,bu.normalize())}var Rp=new On([[0,-.87],[.12,-.92],[.31,-.88],[.55,-.76],[.77,-.58],[.93,-.31],[1,-.06],[.99,.18],[.87,.45],[.68,.66],[.44,.8],[.22,.83],[.1,.79],[0,.76]].map(([n,t])=>new st(n,t)),20);Rp.name="\u7EA2\u7F8E\u4EBA\u679C\u5B9E";function kv(){let t=new Uint8Array(4096),e=1427;for(let s=0;s<t.length;s++)e=Math.imul(1664525,e)+1013904223>>>0,t[s]=162-(e%17===0?79:0)+e%21;let i=new pi(t,64,64,Mr);return i.wrapS=i.wrapT=Qi,i.repeat.set(2,1),i.generateMipmaps=!0,i.minFilter=Cn,i.magFilter=Ve,i.needsUpdate=!0,new Te({color:16777215,bumpMap:i,bumpScale:.0028,roughness:.64})}var Gv=kv(),Vv=[[[0,.21,0],[-.042,.69,-.05],.082],[[-.042,.69,-.05],[.034,1.1,-.16],.065],[[.034,1.1,-.16],[-.089,1.51,-.23],.049],[[-.089,1.51,-.23],[-.031,1.76,-.3],.028],[[-.035,.68,-.05],[-.23,.92,-.06],.046],[[-.23,.92,-.06],[-.46,1.16,-.15],.031],[[-.23,.92,-.06],[-.32,1.28,-.03],.022],[[.005,.92,-.1],[.25,1.15,-.13],.043],[[.25,1.15,-.13],[.43,1.46,-.21],.029],[[.25,1.15,-.13],[.47,1.26,-.02],.02],[[-.016,1.31,-.19],[-.28,1.49,-.27],.027],[[-.28,1.49,-.27],[-.41,1.68,-.26],.017],[[.03,1.1,-.16],[.12,1.44,-.48],.03],[[.12,1.44,-.48],[.23,1.66,-.42],.021]],Hv=[[-.42,1.18,-.15],[-.32,1.34,-.06],[.43,1.48,-.21],[.42,1.27,-.04],[-.38,1.64,-.26],[-.04,1.75,-.3],[.23,1.63,-.42],[.02,1.5,-.2]],Wv=[[-.32,1.46,.27],[.3,1.39,.27],[-.33,1.04,.59],[.31,.95,.57]],Xv=[[8760647,11782495,7381074],[2649157,5474627,7645009],[5340483,7969606,10793813]];function qv(n,t,e,i,s,r){let o=Xv[i],a=i===0?3:5,[l,c,h]=t,f=i===0?.19+.07*s:.25;for(let u=0;u<a;u++){let d=e*2.39+u*2.28,g=r&&u===1?10789971:o[(e+u)%3],v=Jo(n,Cp,g,l,c+u*.013,h,f*(.88+u%3*.12),.42,f);v.rotation.order="YXZ",v.rotation.y=d,v.rotation.z=.18+.18*Math.sin(d),v.rotation.x=.17*Math.cos(d)}}function Yv(n,t,e,i){if(!t)return;let s=new nn(Rp,Gv,t),r=new nn(Cp,wu(6848572),t*5);r.name="\u679C\u8482\u843C\u7247";let o=new ve;s.name="\u679D\u5934\u7EA2\u7F8E\u4EBA";let a=new ve,l=new Yt(i);for(let c=0;c<t;c++){let[h,f,u]=Wv[c],d=f+e*.8;yc(n,[h*.7,d+.065,-.14],[h*.72,d+.1,u-.28],.021,8546368),yc(n,[h*.72,d+.1,u-.28],[h,d+.06,u-.035],.018,8287038),yc(n,[h,d+.06,u-.035],[h,d,u],.013,7439173),a.position.set(h,f,u),a.scale.setScalar(e),a.rotation.y=c*.91,a.updateMatrix(),s.setMatrixAt(c,a.matrix),s.setColorAt(c,l);for(let g=0;g<5;g++){let v=g*2*Math.PI/5;o.position.set(h,d-.004,u),o.scale.set(e*.44,e*.4,e*.49),o.rotation.set(0,v,-.19),o.updateMatrix(),r.setMatrixAt(c*5+g,o.matrix)}}s.computeBoundingSphere(),r.computeBoundingSphere(),n.add(s,r)}function Ip(n,t,e,i){if(!t)return;let s=ze.clamp(i?.progress??.5,0,1),r=ze.clamp(Math.trunc(i?.count??(e===2&&t.ripe?t.yield??4:0)),0,4),o=ze.clamp(i?.size??.17,.055,.24),a=Tu(n),l=e===0?.72+s*.24:e===1?.96+s*.04:1;a.scale.setScalar(l),a.position.y=.21*(1-l);for(let[c,h,f]of Vv)yc(a,c,h,f,e===3?9792080:8806468);if(e!==3){if(Hv.forEach((c,h)=>{qv(a,c,h,e,s,t.bug),e===0&&(s<.72&&h%2===0&&Au(a,c[0],c[1]+.057,c[2]+.02,16774612,.048),h%3===1&&_e(a,13162378,c[0],c[1]+.08,c[2],.039,.065,.035))}),t.bug)for(let c=0;c<2;c++)_e(a,9789770,.4+c*.07,1.46+c*.03,-.12,.041,.034,.052);Yv(a,r,o/l,i?.tint??(e===2?16092209:9614936))}_n(a)}var Zv={hen:{west:-4.5,east:-.4,north:6.9,south:10.3},duck:{west:-8.25,east:-2.05,north:-9.45,south:-7.65}};function $o(n,t,e,i,s){let r=t==="duck",o=new Gt,a=new Gt,l=new Gt;n.add(o),o.add(a),a.add(l),o.position.set(i,0,s);let c=r?e%2?12821118:14997429:[15785910,12879440,16247759][e%3];Ee(a,c,0,.31,0,.215,.21,r?.37:.28),_e(a,r?14534563:13937781,0,.38,-.24,.115,.14,.16).rotation.x=-.45;for(let f of[-1,1])_e(a,r?10582878:12159840,f*.15,.33,-.04,.09,.125,.177).rotation.x=.28;l.position.set(0,.47,.14),Ee(l,r&&e%2===0?5537392:c,0,.09,.062,.146,.17,.14);for(let f of[-1,1])_e(l,4470576,f*.109,.115,.147,.027,.027,.026);_e(l,15706951,0,.03,.218,.088,r?.034:.052,r?.106:.066);if(r)pt(a,c,0,.33,-.26,.055,.016,.085),pt(l,15706951,0,.018,.292,.042,.012,.04);else{for(let f=0;f<3;f++)_e(l,11949123,0,.231+Math.sin(f*1.35)*.038,.02+f*.041,.051,.062,.047);_e(l,13330512,.018,-.017,.167,.042,.055,.037)}_n(l);let h=[-1,1].map(f=>{let u=new Gt;return o.add(u),u.position.set(f*.084,.16,0),pt(u,12420670,0,-.044,0,.03,.118,.028),_e(u,13932610,0,-.11,.021,.054,.024,.08),u});return vc(o,0,0,.28,.22),{root:o,body:a,head:l,legs:h,pen:Zv[t],phase:e*2.17,angle:e*2.41,wait:.45+e*.32,speed:0,scared:0,near:!1,target:null}}function Eu(n,t,e){let i=n.pen;return{x:ze.clamp(t,i.west,i.east),z:ze.clamp(e,i.north,i.south)}}function Jv(n,t,e,i){let{x:s,z:r}=n.root.position,o=s-i.x,a=r-i.z,l=Math.hypot(o,a),c=l<1.85;if(c&&!n.near){let u=Eu(n,s+o/Math.max(.01,l)*2.9,r+a/Math.max(.01,l)*2.9);if(Math.hypot(u.x-s,u.z-r)<.65){let g=[[n.pen.west,n.pen.north],[n.pen.east,n.pen.south],[n.pen.west,n.pen.south],[n.pen.east,n.pen.north]].sort((v,p)=>Math.hypot(p[0]-i.x,p[1]-i.z)-Math.hypot(v[0]-i.x,v[1]-i.z))[0];n.target=Eu(n,...g)}else n.target=u;n.scared=1.4,n.wait=0}if(n.near=c,n.scared=Math.max(0,n.scared-e),n.wait-=e,!n.target&&n.wait<=0){let u=n.pen;n.target=Eu(n,u.west+Math.random()*(u.east-u.west),u.north+Math.random()*(u.south-u.north))}let h=0;if(n.target){let u=n.target.x-s,d=n.target.z-r,g=Math.hypot(u,d);if(g<.075)n.target=null,n.wait=1.1+Math.random()*2.3;else{h=n.scared?2.05:.43;let v=Math.min(g,h*e);n.root.position.x+=u/g*v,n.root.position.z+=d/g*v,n.root.position.y=walkH(n.root.position.x,n.root.position.z);let p=Math.atan2(u,d),m=Math.atan2(Math.sin(p-n.angle),Math.cos(p-n.angle));n.angle+=m*Math.min(1,e*(n.scared?15:6)),n.root.rotation.y=n.angle}}n.phase+=e*h*15;let f=Math.sin(n.phase);n.body.position.y=h?Math.abs(f)*.036:0,n.legs.forEach((u,d)=>u.rotation.x=h?(d?1:-1)*f*.63:0),n.head.rotation.x=h?f*.095:.15+.39*Math.max(0,Math.sin(t*2.55+n.phase))}function $v(){let n=document.createElement("canvas");n.width=96,n.height=112;let t=n.getContext("2d");t.fillStyle="#634e36",t.beginPath(),t.roundRect(10,3,76,80,27),t.fill(),t.fillStyle="#ffd778",t.beginPath(),t.roundRect(14,6,68,72,24),t.fill(),t.beginPath(),t.moveTo(34,71),t.lineTo(48,98),t.lineTo(60,71),t.fill(),t.fillStyle="#68452c",t.font="bold 60px sans-serif",t.textAlign="center",t.fillText("!",48,65);let e=new Bi(n);return e.colorSpace=ke,e}function Kv(n,t,e){let i=new Gt;n.add(i),i.position.set(t.x,.055,t.z),Ee(i,11900510,0,.035,0,.37,.065,.315);for(let c=0;c<22;c++){let h=c*2*Math.PI/22,f=.323*Math.cos(h),u=.273*Math.sin(h),d=_e(i,c%3===0?13937763:c%3===1?14993791:12688735,f,.09+c%2*.027,u,.127,.035,.041);d.rotation.y=-h-Math.PI*.5+(c%2?.23:-.23)}_n(i);let s=new Gt;i.add(s);let r=new Ne(1,20,15),o=r.attributes.position;for(let c=0;c<o.count;c++){let h=o.getY(c),f=1-h*.165;o.setXYZ(c,o.getX(c)*f,h,o.getZ(c)*f)}r.computeVertexNormals();let a=new Kt(r,new Te({color:16771263,roughness:.64}));a.scale.set(.163,.229,.157),a.rotation.z=-.19,s.add(a);for(let[c,h,f]of[[-.086,-.017,.135],[-.063,.014,.142],[.096,-.061,.124],[.082,-.099,.119]])_e(s,13610624,c,h,f,.013,.012,.006);s.position.y=.285,s.visible=!1;let l=new Kt(new Be(1,1,1),new Re({visible:!1}));return l.position.y=.34,l.scale.set(.84,.74,.8),l.visible=!1,i.add(l),e.push(l),{slot:t.slot,root:i,shell:s,proxy:l,token:null,laying:null,reveal:0}}function jv(n,t,e,i){let s=t.laying;if(!s)return!1;let r=t.root.position,o=r.x-n.root.position.x,a=r.z+.023-n.root.position.z,l=Math.hypot(o,a);if(s.stage==="approach"&&l>.06){let h=Math.min(l,i*1.8);return n.root.position.x+=h*o/l,n.root.position.z+=h*a/l,n.root.rotation.y=n.angle=Math.atan2(o,a),n.phase+=i*18,n.body.position.y=Math.abs(Math.sin(n.phase))*.035,n.legs.forEach((f,u)=>f.rotation.x=Math.sin(n.phase+u*Math.PI)*.58),!0}s.stage==="approach"&&(s.stage="settle",s.elapsed=0,n.legs.forEach(h=>h.rotation.x=0)),s.elapsed+=i;let c=s.elapsed;if(c<1.14){let h=Math.min(1,c/.29);n.body.position.y=-.095*h,n.body.scale.set(1+.12*h,1-.1*h,1),n.head.rotation.x=.23*h+.075*Math.sin(c*10),n.body.rotation.z=Math.sin(c*12)*.032*h}else{t.shell.visible||(t.shell.visible=!0,t.proxy.visible=!0,t.reveal=.55);let h=Math.min(1,(c-1.14)/.34);n.body.scale.set(1+.12*(1-h),.9+.1*h,1),n.body.position.y=-.095*(1-h),n.body.rotation.z=0,n.root.rotation.y=n.angle=-Math.PI*.47,n.root.position.x=r.x-Math.min(.66,(c-1.14)*.85),n.root.position.z=r.z-.14*h,n.head.rotation.x=.14*(1-h),c>1.94&&(t.laying=null,n.body.position.y=0,n.body.scale.setScalar(1),n.target=null,n.wait=.65)}return!0}
var critters=[],yardAnimals;
function spawnCritters(scene){
  let list=[];
  function sq(spots,seed){
    let root=new Gt,body=new Gt,head=new Gt,tail=new Gt;
    scene.add(root),root.add(body),body.add(head),body.add(tail);
    root.position.set(spots[0][0],0,spots[0][1]),root.scale.setScalar(2.2);
    Ee(body,10567188,0,.16,.02,.12,.1,.18),Ee(body,15978800,0,.12,.05,.08,.055,.1);
    head.position.set(0,.22,.13),Ee(head,10567188,0,0,0,.08,.072,.085),Ee(head,15978800,0,-.02,.045,.045,.032,.04);
    for(let side of[-1,1]){let ear=Ke(head,new Ze(0,.016,.12,5),10567188,side*.046,.07,-.006);ear.rotation.z=-side*.28,ear.rotation.x=-.12;let inn=Ke(head,new Ze(0,.008,.055,4),15255286,side*.044,.062,.006);inn.rotation.z=-side*.28,inn.rotation.x=-.12;_e(head,1840143,side*.028,.006,.062,.011,.012,.011);pt(head,15978800,side*.04,-.01,.04,.012,.006,.02)}
    _e(head,7224104,0,-.018,.082,.014,.009,.012);
    tail.position.set(0,.14,-.11);
    for(let i=0;i<5;i++){let t=i/4;Ee(tail,i<3?10567188:7224104,Math.sin(t*1.6)*.015,.03+Math.sin(t*1.2)*.15,-.02-t*.11,.078-t*.012,.042,.05-t*.006)}
    let legs=[];for(let side of[-1,1])for(let front of[1,-1]){let g=new Gt;body.add(g),g.position.set(side*.052,.075,front*.055),pt(g,7224104,0,-.038,0,.015,.05,.016),pt(g,15978800,0,-.074,.018,.034,.014,.04),legs.push(g)}
    list.push({kind:"sq",root,body,tail,legs,spots,i:0,t:0,wait:.2,phase:seed,state:"hop"});
  }
  sq([[-2.15,-12.55,0],[-1.15,-13.15,0],[-3.05,-13.35,0],[-2.35,-12.2,1.05]],.2);
  sq([[-5.35,1.15,0],[-4.55,.15,0],[-6.05,-.35,0],[-6.55,.85,1.12]],1.3);
  sq([[-8.55,-6.1,0],[-7.35,-5.35,0],[-8.15,-4.45,0]],2.2);
  function bird(perches,col,seed){
    let root=new Gt,body=new Gt,head=new Gt;
    scene.add(root),root.add(body),body.add(head),root.scale.setScalar(2.55);
    Ee(body,col.body,0,0,0,.075,.058,.12),Ee(body,col.chest,0,-.015,.035,.05,.04,.065);
    head.position.set(0,.045,.085),Ee(head,col.body,0,0,0,.048,.044,.048);let beak=Ke(head,new Ze(.004,.015,.052,5),col.beak,0,-.008,.055);beak.rotation.x=Math.PI/2;for(let side of[-1,1])_e(head,1840143,side*.02,.012,.03,.01,.011,.01);
    let wings=[-1,1].map(side=>{let w=new Gt;body.add(w),w.position.set(side*.055,.01,0);pt(w,col.wing,side*.055,0,-.008,.09,.009,.036),pt(w,col.body,side*.028,.006,.01,.042,.006,.026),pt(w,col.wing,side*.1,-.004,-.03,.032,.006,.02);return w});
    for(let k of[-1,0,1]){let f=pt(body,col.wing,k*.015,.012,-.12,.012,.005,.062);f.rotation.y=k*.28}pt(body,7224104,-.018,-.05,.015,.008,.018,.008),pt(body,7224104,.018,-.05,.015,.008,.018,.008);
    let p0=perches[0];
    root.position.set(p0.x,p0.y,p0.z);
    list.push({kind:"bird",root,body,head,wings,perches,i:0,t:0,wait:seed<.5?.05:1.6+seed,phase:seed,state:"perch",dur:1.6});
  }
  bird([{x:-4.15,y:2.28,z:-12.05},{x:.35,y:2.5,z:-13.6},{x:3.55,y:2.32,z:-12.25}],{body:6980756,chest:16382425,wing:3952992,beak:14711218},.2);
  bird([{x:-7.55,y:2.45,z:1.35},{x:-5.15,y:2.55,z:-.15},{x:-8.05,y:2.65,z:-1.35}],{body:6980756,chest:16382425,wing:3952992,beak:14711218},1.6);
  bird([{x:-9.35,y:.95,z:-6.4},{x:-8.15,y:1.45,z:-4.7},{x:-10.15,y:.62,z:-8.05}],{body:12876554,chest:16775388,wing:5674892,beak:14711218},2.5);
  function flutter(x,z,col,seed){
    let root=new Gt;scene.add(root);
    pt(root,1840143,0,0,0,.012,.012,.055);
    let wings=[-1,1].map(side=>pt(root,col,side*.055,0,0,.07,.008,.045));
    list.push({kind:"flutter",root,wings,x,z,seed});
  }
  flutter(-3.2,-11.6,15925454,.6),flutter(-9.1,-5.4,8304852,1.9);
  let drag=new Gt;scene.add(drag);
  pt(drag,3107663,0,0,0,.014,.012,.11);
  let dw=[-1,1].map(side=>{let w=pt(drag,15265528,side*.045,.01,.01,.055,.004,.022);return w.material=w.material.clone(),w.material.transparent=!0,w.material.opacity=.5,w});
  list.push({kind:"dragon",root:drag,wings:dw});
  return list;
}
function tickCritters(dt,time,girl){
  if(!critters.length||!girl)return;
  for(let a of critters){
    if(a.kind==="sq"){
      let spot=a.spots[a.i],tx=spot[0],tz=spot[1],ty=spot[2]||0;
      let dx=tx-a.root.position.x,dz=tz-a.root.position.z,dist=Math.hypot(dx,dz);
      let gd=Math.hypot(girl.x-a.root.position.x,girl.z-a.root.position.z);
      if(gd<1.25&&a.state!=="hop"){let best=0,far=0;a.spots.forEach((sp,i)=>{let d=Math.hypot(sp[0]-girl.x,sp[1]-girl.z);d>best&&(best=d,far=i)});a.i=far,a.state="hop"}
      if(a.state==="hop"){
        if(dist<.05){a.state="sit",a.wait=ty>.4?2.1:.9+Math.random()*.6,a.root.position.x=tx,a.root.position.z=tz}
        else{let step=Math.min(dist,(ty>.4?1.15:.95)*dt);a.root.position.x+=dx/dist*step,a.root.position.z+=dz/dist*step,a.phase+=dt*16;let hop=Math.abs(Math.sin(a.phase));a.root.position.y=walkH(a.root.position.x,a.root.position.z)+hop*.14+(ty>.2?Math.sin(Math.min(1,1-dist/1.2)*Math.PI)*ty:0);a.root.rotation.y=Math.atan2(dx,dz);a.legs.forEach((leg,i)=>leg.rotation.x=(i%2?1:-1)*Math.sin(a.phase)*.9)}
      }else{a.wait-=dt;a.root.position.y=walkH(a.root.position.x,a.root.position.z)+ty;a.body.position.y=Math.sin(time*2.2+a.phase)*.012;a.wait<=0&&(a.state="hop",a.i=(a.i+1)%a.spots.length)}
      a.tail.rotation.x=-.55+Math.sin(time*7+a.phase)*.28;
    }else if(a.kind==="bird"){
      let p=a.perches[a.i];
      if(a.state==="perch"){
        a.wait-=dt;let y=walkH(p.x,p.z)+p.y;a.root.position.set(p.x,y+Math.sin(time*2+a.phase)*.02,p.z);a.body.rotation.x=Math.sin(time*3+a.phase)*.12;a.wings.forEach(w=>w.rotation.z=Math.sign(w.position.x||1)*-.2);
        let gd=Math.hypot(girl.x-p.x,girl.z-p.z);
        if(a.wait<=0||gd<1.45){a.state="fly",a.t=0,a.from={x:p.x,y,z:p.z},a.i=(a.i+1)%a.perches.length;let q=a.perches[a.i];a.to={x:q.x,y:walkH(q.x,q.z)+q.y,z:q.z},a.dur=1.35+Math.random()*.3}
      }else{a.t+=dt;let u=Math.min(1,a.t/a.dur),x=a.from.x+(a.to.x-a.from.x)*u,z=a.from.z+(a.to.z-a.from.z)*u,y=a.from.y+(a.to.y-a.from.y)*u+Math.sin(u*Math.PI)*.9;a.root.position.set(x,y,z),a.root.rotation.y=Math.atan2(a.to.x-a.from.x,a.to.z-a.from.z),a.wings.forEach(w=>w.rotation.z=Math.sign(w.position.x||1)*Math.sin(time*32)*.95);u>=1&&(a.state="perch",a.wait=2.2+Math.random()*1.8)}
    }else if(a.kind==="flutter"){
      let ang=time*.9+a.seed;a.root.position.set(a.x+Math.cos(ang)*.55,walkH(a.x,a.z)+.75+Math.sin(time*3.2+a.seed)*.18,a.z+Math.sin(ang*1.6)*.4);a.wings.forEach(w=>w.rotation.y=Math.sign(w.position.x||1)*(.35+Math.sin(time*14+a.seed)*.9));
    }else if(a.kind==="dragon"){
      let x=-10.2+Math.sin(time*.6)*1.1,z=-6.2+Math.cos(time*.45)*1.8;a.root.position.set(x,walkH(x,z)+.55+Math.sin(time*4)*.06,z),a.root.rotation.y=time*.6,a.wings.forEach(w=>w.rotation.x=Math.sin(time*36)*.5);
    }
  }
}
function Pp(){let n=[],t=[],e=[],i,s=!1,r=-1,o=null;function a(){t.forEach((l,c)=>{let h=i?.plots[c];l.visible=r<0&&!!(h&&(i.s<2&&(!h.w||!h.f||h.bug)||i.s===2&&h.ripe))})}return{mount({scene:l,slots:c,hits:h}){e=Zo.map(u=>Kv(l,u,h)),s=matchMedia("(prefers-reduced-motion: reduce)").matches,n=[$o(l,"hen",0,-1.6,7.75),$o(l,"hen",1,-3.1,9.1),$o(l,"hen",2,-2.68,7.4),$o(l,"duck",0,-2.25,-8.4),$o(l,"duck",1,-4.2,-8.85)];yardAnimals=n;let f=new es({map:$v(),depthWrite:!1,toneMapped:!1});t=c.map((u,d)=>{let g=new _s(f);return g.position.set(u.x,2.18,u.z),g.scale.set(.48,.56,1),g.renderOrder=3,g.userData.hit={a:"plot",i:d},l.add(g),h.push(g),g}),a()},tick({time:l,dt:c,girl:h,camera:f,canvas:u,phase:d,action:g,working:v}){for(let p=0;p<n.length;p++)(p>=e.length||!jv(n[p],e[p],l,c))&&Jv(n[p],l,c,h.position);tickCritters(c,l,h.position);for(let p of e){if(!p.shell.visible)continue;p.reveal=Math.max(0,p.reveal-c);let m=v&&g==="collectEgg"&&o===p.token?d:0;p.shell.position.set(0,.285+.62*m,0),p.shell.rotation.z=s?0:.25*Math.sin(p.reveal*24)*p.reveal,p.shell.scale.setScalar(1-.45*m);let x=Math.max(.84,(f.right-f.left)*44/Math.max(1,u.clientWidth));p.proxy.scale.set(x,x*.88,x)}s||t.forEach((p,m)=>{p.visible&&(p.position.y=2.18+.07*Math.sin(l*3+m*.71))})},update(l){let c=Tp(l);i=l;for(let h of e){let f=c.find(v=>v.slot===h.slot),u=f?.token??null;if(u===h.token)continue;let d=n[h.slot];d.body.scale.setScalar(1),d.body.rotation.z=0,d.body.position.y=0,h.token=u,h.proxy.userData.hit=u?{a:"collectEgg",i:u}:null;let g=u&&Math.abs(Date.now()-f.laidAt)<22e3;h.laying=g?{stage:"approach",elapsed:0}:null,h.shell.visible=h.proxy.visible=!!(u&&!g),h.reveal=0,h.shell.position.set(0,.285,0),h.shell.scale.setScalar(1)}a()},eggAt(l){return e.find(c=>c.token===l&&c.proxy.visible)?.root.position},pickEgg(l){o=l},film(l){r=l,a()}}}function Tr(n,t){return"fengguo:"+new URL(".",import.meta.url).pathname+":"+n}var Ar=Object.freeze([{id:0,x:-.65,z:-10.4,castleX:-.45,castleZ:-12.7},{id:1,x:-3.85,z:2,castleX:-3.9,castleZ:-.25},{id:2,x:-.6,z:12.15,castleX:-.85,castleZ:9.75}].map(Object.freeze)),Lp=[[-.85,.02],[.12,.7],[.87,-.18]],Cu=["castIce","collectSnow","sellSnow"];function Ko(n,t=Date.now()){n.magic??(n.magic={sequence:0,show:null,drops:[],flakes:0,saleVersion:0});let e=n.magic,i=e.show;if(!i||t<i.endsAt)return e;for(let s=0;s<Lp.length;s++){let r=i.token+"."+s,o=e.drops.find(a=>a.site===i.site&&a.slot===s);o?(o.quantity++,o.token=r):e.drops.push({site:i.site,slot:s,token:r,quantity:1})}return e.show=null,e}function Dp(n){return(n.magic?.drops||[]).map(t=>{let e=Ar[t.site],i=Lp[t.slot];return{token:t.token,quantity:t.quantity,x:e.x+i[0],z:e.z+i[1]}})}function Np(n,t,e,i=Date.now(),s=Math.random){let r=Ko(n,i);if(t==="castIce"){if(n.costume!=="ice"||!n.ownedCostumes?.includes("ice"))return"\u7A7F\u4E0A\u8863\u67DC\u91CC\u7684\u51B0\u96EA\u5947\u7F18\u53D8\u88C5\uFF0C\u5C31\u53EF\u4EE5\u4F7F\u7528\u51B0\u96EA\u9B54\u6CD5\u3002";if(n.fishing?.cast)return"\u5148\u6536\u597D\u9C7C\u7AFF\uFF0C\u518D\u627E\u5757\u7A7A\u5730\u8D77\u821E\u5427\u3002";if(r.show)return"\u8FD9\u652F\u51B0\u96EA\u821E\u8FD8\u5728\u7EE7\u7EED\u3002";if(!e||!Ar.some(a=>a.id===e.site))return"\u53BB\u5BA4\u5916\u7684\u7A7A\u5730\u4E0A\u65BD\u5C55\u51B0\u96EA\u9B54\u6CD5\u5427\u3002";if(e.sequence!==r.sequence)return"\u4E0A\u4E00\u652F\u821E\u5DF2\u7ECF\u7ED3\u675F\uFF0C\u70B9\u96EA\u82B1\u53EF\u4EE5\u518D\u8DF3\u4E00\u652F\u3002";r.sequence++;let o=["ice",r.sequence,i.toString(36),Math.floor(s()*4294967296).toString(36)].join(".");return r.show={site:e.site,token:o,startedAt:i,endsAt:i+4500},"\u5706\u5B9D\u8F7B\u8F7B\u8F6C\u8EAB\uFF0C\u51B0\u6676\u4ECE\u811A\u8FB9\u957F\u8D77\u6765\u4E86\u3002"}if(r.show)return"\u7B49\u6700\u540E\u4E00\u4E2A\u821E\u6B65\u843D\u4E0B\uFF0C\u518D\u6765\u62FE\u96EA\u5427\u3002";if(t==="collectSnow"){let o=r.drops.findIndex(l=>l.token===e);if(o<0)return"\u8FD9\u91CC\u7684\u96EA\u82B1\u5DF2\u7ECF\u6536\u8D70\u6216\u843D\u4E0B\u4E86\u65B0\u96EA\uFF0C\u518D\u770B\u4E00\u773C\u5427\u3002";let[a]=r.drops.splice(o,1);return r.flakes+=a.quantity,r.saleVersion++,"\u6536\u8D77 "+a.quantity+" \u7247\u51B0\u6676\u96EA\u82B1\uFF0C\u53EF\u4EE5\u5E26\u53BB\u5317\u53E3\u4EA4\u6613\u623F\u3002"}if(t==="sellSnow"){if(!r.flakes)return"\u80CC\u5305\u91CC\u8FD8\u6CA1\u6709\u51B0\u6676\u96EA\u82B1\u3002";if(e!==r.saleVersion)return"\u80CC\u5305\u91CC\u7684\u96EA\u82B1\u6570\u91CF\u53D8\u4E86\uFF0C\u8BF7\u518D\u770B\u4E00\u773C\u3002";let o=r.flakes;return n.coin+=o*4,r.flakes=0,r.saleVersion++,"\u5356\u51FA "+o+" \u7247\u51B0\u6676\u96EA\u82B1\uFF0C\u91D1\u5E01 +"+o*4+"\u3002"}return""}var Mc="\u9493\u5230\u4E00\u6761\u6CB3\u9C7C\uFF01\u5706\u5B9D\u628A\u5B83\u6536\u8FDB\u4E86\u80CC\u5305\u3002",ni=Object.freeze({x:-6.25,z:.5,label:"\u592A\u516C"}),Sc=Object.freeze([-15.9,-5.2,.6,5.15,16.05].map((n,t)=>Object.freeze({id:t,x:-8.58,z:n,waterX:-10.52,waterZ:n-.32}))),Ru=["learnFishing","castFish","reelFish","leaveFishing"];function bc(n,t=Date.now()){n.fishing??(n.fishing={learned:!1,fish:0,sequence:0,cast:null});let e=n.fishing;return e.cast&&t>=e.cast.endsAt&&(e.cast=null),e}function Up(n,t,e,i=Date.now(),s=Math.random){let r=bc(n,i);if(t==="learnFishing")return r.learned?"\u592A\u516C\u7B11\u4E86\uFF1A\u201C\u9C7C\u7AFF\u6536\u597D\u5566\uFF0C\u53BB\u6CB3\u8FB9\u8BD5\u8BD5\u5427\u3002\u201D":n.fruit<5?"\u62DC\u5E08\u8981\u5E26 5 \u9897\u91C7\u4E0B\u7684\u7EA2\u7F8E\u4EBA\uFF0C\u8FD8\u5DEE "+(5-n.fruit)+" \u9897\u3002":(n.fruit-=5,r.learned=!0,"\u592A\u516C\u6536\u4E0B\u7EA2\u7F8E\u4EBA\uFF0C\u628A\u7AF9\u9C7C\u7AFF\u4EA4\u7ED9\u4E86\u5706\u5B9D\u3002\u5B66\u4F1A\u9493\u9C7C\u5566\uFF01");if(!r.learned)return"\u5148\u5E26 5 \u9897\u7EA2\u7F8E\u4EBA\u53BB\u897F\u8FB9\u6CB3\u5CB8\u627E\u592A\u516C\u5B66\u9493\u9C7C\u5427\u3002";if(t==="castFish"){if(r.cast)return"\u9C7C\u6F02\u5DF2\u7ECF\u5728\u6C34\u91CC\u4E86\uFF0C\u770B\u770B\u5B83\u4EC0\u4E48\u65F6\u5019\u6C89\u4E0B\u53BB\u3002";if(!e||!Sc.some(a=>a.id===e.spot))return"\u5230\u6CB3\u5CB8\u8FB9\uFF0C\u70B9\u4E00\u4E0B\u60F3\u4E0B\u7AFF\u7684\u6C34\u9762\u5427\u3002";if(e.sequence!==r.sequence)return"\u521A\u624D\u90A3\u4E00\u7AFF\u5DF2\u7ECF\u7ED3\u675F\u4E86\uFF0C\u8BF7\u518D\u70B9\u4E00\u6B21\u6C34\u9762\u3002";r.sequence++;let o=i+3e3+Math.floor(s()*2500);return r.cast={token:["rod",r.sequence,i.toString(36),Math.floor(s()*4294967296).toString(36)].join("."),spot:e.spot,startedAt:i,biteAt:o,endsAt:o+1e4},"\u7AF9\u7AFF\u8F7B\u8F7B\u4E00\u7529\uFF0C\u9C7C\u6F02\u843D\u6C34\u4E86\u3002"}return!r.cast||e!==r.cast.token?"\u8FD9\u4E00\u7AFF\u5DF2\u7ECF\u7ED3\u675F\u4E86\uFF0C\u518D\u70B9\u6CB3\u9762\u5C31\u80FD\u91CD\u65B0\u629B\u7AFF\u3002":t==="leaveFishing"?(r.cast=null,"\u5706\u5B9D\u6536\u597D\u4E86\u9C7C\u7AFF\u3002"):t!=="reelFish"?"\u70B9\u6C34\u9762\u7684\u6D6E\u6F02\u6536\u7EBF\u5427\u3002":i<r.cast.biteAt?"\u9C7C\u8FD8\u6CA1\u54AC\u94A9\uFF0C\u7B49\u9C7C\u6F02\u4E0B\u6C89\u518D\u70B9\u5B83\u3002":(r.cast=null,r.fish++,Mc)}function Iu(n,t){let e=n.springCare||{};if(!e.watered&&!n.w)return{count:0,quality:0};let i=2*(+!!e.watered+ +!!n.w)+ +!!e.fed+ +!!n.f+ +!n.bug+ +!!t;return{count:Math.min(4,Math.ceil(i/2)),quality:i/8}}function wc(n,t,e){let i=0;for(let s of[16,8,0]){let r=n>>s&255,o=t>>s&255;i|=Math.round(r+(o-r)*e)<<s}return i}var outfitLook="season";function dressTint(n){if(!n)return 0;let look=outfitLook;if(look==="season")look=At&&At.s===3?"warm":"mild";return look==="warm"?wc(n,14870226,.68):look==="fresh"?wc(n,16744448,.76):wc(n,16744448,.16)}function Fp(n,t,e,i){let s=Math.max(0,Math.min(1,i));if(!n||t===3)return{count:0,size:0,tint:0,progress:s};if(t===0)return{count:n.w?1+ +(!!n.f&&s>=.45):0,size:.061+.033*s+(n.f?.009:0),tint:dressTint(wc(7121492,9615433,s)),progress:s};if(t===1){let{count:a,quality:l}=Iu(n,e),c=s<.65?wc(8760392,11845448,s/.65):wc(11845448,15116867,(s-.65)/.35);return{count:a,size:.101+.034*l+s*(.018+.045*l),tint:dressTint(c),progress:s}}let r=n.ripe?n.yield??4:0,o=n.harvestQuality??r/4;return{count:r,size:.145+.083*o,tint:dressTint(wc(15964725,15296550,.4+.6*s)),progress:s}}var Qv={find:[{x:-3.15,z:-10.76,label:"\u53D6\u6C34\u623F\u95E8\u524D\u7684\u652F\u8DEF"},{x:-.48,z:-5.1,label:"1 \u53F7\u68DA\u897F\u95E8\u5916"},{x:-1.7,z:.12,label:"\u4E24\u5EA7\u5927\u68DA\u4E4B\u95F4\u7684\u7EA2\u8272\u6B65\u9053"},{x:-1.65,z:11.1,label:"\u4ED3\u5E93\u652F\u8DEF\u4E0E\u7EA2\u8272\u6B65\u9053\u7684\u4EA4\u53E3"}],pig:[{x:-2.28,z:-15.7,label:"\u5317\u53E3\u6B65\u9053\u897F\u4FA7"},{x:-2.15,z:-10.25,label:"\u53D6\u6C34\u623F\u5357\u4FA7\u7684\u8DEF\u8FB9"},{x:-.1,z:.52,label:"\u4E24\u5EA7\u5927\u68DA\u4E4B\u95F4\u7684\u6B65\u9053\u4E1C\u4FA7"},{x:-.24,z:4.5,label:"2 \u53F7\u68DA\u897F\u95E8\u5916"}]};function Pu(n=Math.random){return{status:"searching",seed:Math.floor(n()*4294967296)>>>0,reward:null}}function Lu(n,t){if(n.glassesQuest)return;let e=Pu(t);n.cap>4||n.double||n.glasses&&!n.pig?(e.status="completed",e.reward=n.double?"double":n.cap>4?"capacity":null):n.glasses&&(e.status="carrying"),n.glassesQuest=e,delete n.pig,delete n.glasses}function tM(n,t,e){let i=[...Qv[n]],s=t^(n==="pig"?564518711:1935426203);for(let r=i.length-1;r>0;r--){s=Math.imul(1664525,s)+1013904223>>>0;let o=Math.floor(s/4294967296*(r+1));[i[r],i[o]]=[i[o],i[r]]}return i[e%i.length]}function Er(n){let t=n.glassesQuest;if(!t||t.status==="completed")return null;let e=n.s%2===0?"find":"pig";if(e==="find"&&t.status!=="searching")return null;let i=(n.year-1)*2+Math.floor(n.s/2);return{action:e,...tM(e,t.seed,i),token:[t.seed,n.year,n.s,e].join(".")}}function Op(n,t,e,i){let s=n.glassesQuest;if(s.status==="completed")return"\u773C\u955C\u5DF2\u7ECF\u7269\u5F52\u539F\u4E3B\uFF0C\u8C22\u793C\u4E5F\u6536\u5230\u4E86\u3002";if(t==="find"&&s.status==="carrying")return"\u773C\u955C\u5DF2\u7ECF\u88C5\u8FDB\u80CC\u5305\uFF0C\u590F\u5929\u6216\u51AC\u5929\u53EF\u4EE5\u4EA4\u8FD8\u7ED9\u732A\u7238\u7238\u3002";let r=Er(n);return r?.action!==t||e!==r.token?"\u8FD9\u91CC\u5DF2\u7ECF\u6CA1\u6709\u8FD9\u6B21\u76F8\u9047\u4E86\uFF0C\u6253\u5F00\u519C\u573A\u624B\u8BB0\u770B\u770B\u65B0\u7684\u7EBF\u7D22\u5427\u3002":t==="find"?(s.status="carrying","\u6361\u5230\u4E86\u4E00\u526F\u5706\u773C\u955C\uFF01\u5148\u6536\u8FDB\u80CC\u5305\uFF0C\u7B49\u732A\u7238\u7238\u590F\u5929\u6216\u51AC\u5929\u6765\u65F6\u8FD8\u7ED9\u4ED6\u3002"):s.status!=="carrying"?"\u732A\u7238\u7238\u6478\u4E86\u6478\u53E3\u888B\uFF1A\u201C\u6211\u7684\u5706\u773C\u955C\u4E22\u4E86\uFF0C\u6625\u5929\u6216\u79CB\u5929\u80FD\u5E2E\u6211\u6CBF\u7740\u6B65\u9053\u627E\u627E\u5417\uFF1F\u201D":(s.status="completed",i()<.5?(s.reward="double",s.doubleYear=n.year+ +(n.s===3),n.double=!0,"\u732A\u7238\u7238\u6234\u4E0A\u4E86\u773C\u955C\uFF1A\u201C\u8C22\u8C22\u4F60\uFF0C\u5706\u5B9D\uFF01\u201D\u4ED6\u8054\u7CFB\u4E86\u679C\u5546\uFF0C\u4E0B\u6B21\u79CB\u6536\u65F6\u7EA2\u7F8E\u4EBA\u5356\u53CC\u500D\u4EF7\u3002"):(s.reward="capacity",n.cap+=3,n.water=n.cap,"\u732A\u7238\u7238\u6234\u4E0A\u4E86\u773C\u955C\uFF1A\u201C\u8C22\u8C22\u4F60\uFF0C\u5706\u5B9D\uFF01\u201D\u4ED6\u9001\u6765\u4E00\u53EA\u5927\u6C34\u58F6\uFF0C\u6E05\u6C34\u5BB9\u91CF\u6C38\u4E45\u589E\u52A0\u4E86 3\u3002"))}var In=60*1e3,Bp=In,Du=[{id:"seasonal",name:"\u56DB\u5B63\u519C\u88C5",price:0},{id:"fresh",name:"\u6625\u590F\u9C9C\u88C5",price:0},{id:"warm",name:"\u51AC\u65E5\u6696\u88C5",price:0},{id:"ocean",name:"\u6D77\u6D0B\u5947\u7F18",price:50},{id:"ice",name:"\u51B0\u96EA\u5947\u7F18",price:100}],Xw=["stock","buy","sell","fill","repair","find","pig","plant","pick","water","feed","spray","buyCostume","equipCostume","collectEgg","sellEggs",...Ru,...Cu];function eM(n,t,e){let i=Du.find(r=>r.id===e);if(!i)return"\u8FD9\u5957\u65F6\u88C5\u6CA1\u6709\u4E0A\u67B6\u3002";let s=i.price===0||n.ownedCostumes.includes(e);return t==="buyCostume"?s?"\u8FD9\u5957\u5DF2\u7ECF\u5728\u8863\u67DC\u91CC\u4E86\uFF0C\u53EF\u4EE5\u76F4\u63A5\u6362\u4E0A\u3002":n.coin<i.price?"\u6362\u8D2D"+i.name+"\u8FD8\u5DEE "+(i.price-n.coin)+" \u91D1\u5E01\u3002":(n.coin-=i.price,n.ownedCostumes.push(e),n.costume=e,"\u5706\u5B9D\u6362\u4E0A\u4E86"+i.name+"\u53D8\u88C5\uFF0C\u5DF2\u6536\u5165\u8863\u67DC\u3002"):s?(n.costume=e,e==="fresh"?"\u6362\u4E0A\u6625\u590F\u9C9C\u88C5\u3002\u754C\u9762\u66F4\u4EAE\uFF0C\u7EA2\u7F8E\u4EBA\u66F4\u6C34\u7075\uFF0C\u53EF\u4EE5\u559D\u9C9C\u6A59\u6C41\u3002":e==="warm"?"\u6362\u4E0A\u51AC\u65E5\u6696\u88C5\u3002\u754C\u9762\u6696\u548C\u4E86\uFF0C\u679C\u5B50\u7ED3\u4E86\u971C\uFF0C\u80CC\u5305\u91CC\u6709\u70ED\u6A59\u6C64\u3002":e==="seasonal"?"\u6362\u4E0A\u56DB\u5B63\u519C\u88C5\u5566\uFF0C\u4F1A\u968F\u5B63\u8282\u6362\u8863\u3002":"\u5706\u5B9D\u6362\u4E0A\u4E86"+i.name+"\u53D8\u88C5\u3002"):"\u5148\u5230\u4EA4\u6613\u623F\u6362\u8D2D\u8FD9\u5957\u65F6\u88C5\u5427\u3002"}var jo=()=>({paid:!1,sold:0,packed:!1,filled:!1});function Nu(n=Date.now()){let t={dayAt:n,seasonMs:In,year:1,s:0,coin:32,seeds:3,water:4,carryingWater:!1,cap:4,fertilizer:3,medicine:2,fruit:0,roof:!0,plots:Array(12).fill(null),ownedCostumes:[],costume:"seasonal",glassesQuest:Pu(),double:!1,earned:!1,errand:jo()};return Ko(t,n),bc(t,n),Mu(t,n),t}var nM=[{title:"\u8BA9\u4E09\u682A\u6811\u82D7\u5B89\u5BB6",detail:"\u7ED9\u4E09\u682A\u7EA2\u7F8E\u4EBA\u5404\u6D47\u4E00\u6B21\u6C34\u3001\u65BD\u4E00\u6B21\u80A5\u3002",target:3,unit:"\u682A",prize:"\u6811\u82D7 \xD71"},{title:"\u7ED9\u5927\u68DA\u505A\u6B21\u5DE1\u68C0",detail:"\u4FEE\u597D\u68DA\u67B6\uFF0C\u8BA9\u81F3\u5C11\u4E00\u682A\u679C\u6811\u559D\u8DB3\u6C34\u3001\u65BD\u597D\u80A5\uFF0C\u6E05\u9664\u5B83\u7684\u866B\u5BB3\u3002",target:2,unit:"\u9879",prize:"\u91D1\u5E01 +8"},{title:"\u9001\u4E00\u7BEE\u9C9C\u6A58\u5230\u4EA4\u6613\u623F",detail:"\u91C7\u6458\u6210\u719F\u7684\u7EA2\u7F8E\u4EBA\uFF0C\u5728\u4EA4\u6613\u623F\u7D2F\u8BA1\u552E\u51FA\u56DB\u9897\u9C9C\u679C\u3002",target:4,unit:"\u9897",prize:"\u91D1\u5E01 +8"},{title:"\u5907\u597D\u6765\u6625\u7684\u519C\u5177",detail:"\u5230\u6C34\u7AD9\u88C5\u6C34\uFF0C\u518D\u5230\u4ED3\u5E93\u5907\u80A5\uFF0C\u4E24\u4EF6\u4E8B\u5148\u505A\u54EA\u4E00\u4EF6\u90FD\u53EF\u4EE5\u3002",target:2,unit:"\u9879",prize:"\u6811\u82D7 \xD71"}];function Uu(n){let t=nM[n.s],e=n.errand||jo(),i=[()=>n.plots.filter(s=>s?.w&&s.f).length,()=>Number(n.roof)+Number(n.plots.some(s=>s?.w&&s.f&&!s.bug)),()=>e.sold,()=>Number(e.filled)+Number(e.packed)][n.s]();return{...t,done:e.paid?t.target:Math.min(i,t.target),paid:e.paid}}function iM(n,t){if(n.s=(n.s+1)%4,n.errand=jo(),n.s===0&&(n.year++,n.double=n.glassesQuest?.doubleYear===n.year),n.s===1){n.roof=!1;for(let e of n.plots)e&&(e.springCare={watered:e.w,fed:e.f},e.w=!1,e.f=!1,e.bug=t()<.4)}if(n.s===2){for(let e of n.plots)if(e){let i=Iu(e,n.roof);e.yield=i.count,e.harvestQuality=i.quality,e.ripe=e.yield>0}}if(n.s===3){n.fruit=0;for(let e of n.plots)e&&Object.assign(e,{ripe:!1,yield:0,harvestQuality:0,springCare:null,w:!1,f:!1,bug:!1})}}function zp(n,t=Date.now(),e=Math.random){if((n.seasonMs!==In||!Number.isFinite(n.dayAt))&&(n.dayAt=t,n.seasonMs=In),Ko(n,t),bc(n,t),Mu(n,t,e),n.s===1)for(let o of n.plots)o&&!o.springCare&&(o.springCare={watered:o.w,fed:o.f});Lu(n,e),n.ownedCostumes??(n.ownedCostumes=[]),n.costume??(n.costume="seasonal"),n.tracks??(n.tracks=[]),n.fertilizer??(n.fertilizer=3),n.medicine??(n.medicine=2),n.errand??(n.errand=jo());let i=Math.floor((t-n.dayAt)/In);if(i<1)return;n.dayAt+=i*In;let s=Math.max(0,Math.floor(i/4)-1);n.year+=s;let r=i-4*s;for(let o=0;o<r;o++)iM(n,e)}function sM(n,t,e){if(t==="stock")return n.fertilizer=12,n.medicine=12,n.s===3&&(n.errand.packed=!0),"\u80A5\u6599\u548C\u690D\u4FDD\u55B7\u5242\u90FD\u5DF2\u8865\u8DB3\uFF0C\u5404 12 \u4EFD\u3002";if(t==="buy")return n.coin<8?"\u4E00\u682A\u6811\u82D7\u8981 8 \u91D1\u5E01\uFF0C\u79CB\u5929\u5356\u6A58\u5B50\u5C31\u80FD\u6512\u5230\u3002":(n.coin-=8,n.seeds++,"\u6811\u82D7 +1\uFF0C\u6625\u5929\u53EF\u4EE5\u683D\u8FDB\u7A7A\u7530\u3002");if(t==="sell"){if(n.s!==2)return"\u5E97\u4E3B\u53EA\u5728\u79CB\u5929\u6536\u8D2D\u7EA2\u7F8E\u4EBA\u3002";if(!n.fruit)return"\u7BEE\u5B50\u8FD8\u662F\u7A7A\u7684\uFF0C\u5148\u56DE\u5927\u68DA\u91C7\u6458\u5427\u3002";let s=n.fruit,r=s*6*(n.double?2:1);return n.coin+=r,n.errand.sold+=s,n.fruit=0,"\u552E\u51FA "+s+" \u9897\u7EA2\u7F8E\u4EBA\uFF0C\u91D1\u5E01 +"+r+"\u3002"}if(t==="fill")return n.water=n.cap,n.carryingWater=!0,n.s===3&&(n.errand.filled=!0),"\u6C34\u76C6\u88C5\u6EE1\u4E86\uFF0C\u6162\u6162\u7AEF\u7A33\uFF0C\u53EF\u4EE5\u6D47 "+n.cap+" \u682A\u6811\u3002";if(t==="repair")return n.roof?"\u68DA\u67B6\u5F88\u7262\u56FA\uFF0C\u96E8\u5B63\u518D\u6765\u68C0\u67E5\u5427\u3002":(n.roof=!0,"\u68DA\u67B6\u4FEE\u597D\u4E86\uFF0C\u6574\u68DA\u7684\u6A58\u6811\u90FD\u6709\u4E86\u906E\u62A4\u3002");if(!Number.isInteger(e)||e<0||e>=n.plots.length)return"\u8BF7\u70B9\u4E00\u5757\u7530\u5784\u3002";let i=n.plots[e];if(t==="plant")return i?n.s<2&&!i.w?"\u8FD9\u682A\u6811\u5DF2\u624E\u6839\uFF0C\u518D\u8F7B\u70B9\u5C0F\u6811\u6D47\u6C34\u5427\u3002":n.s<2&&!i.f?"\u8FD9\u682A\u6811\u5DF2\u6D47\u6C34\uFF0C\u6492\u70B9\u80A5\u6599\u5427\u3002":"\u8FD9\u91CC\u5DF2\u7ECF\u6709\u6811\u4E86\uFF0C\u770B\u770B\u65C1\u8FB9\u7684\u7A7A\u7530\u3002":n.s!==0?"\u7EA2\u7F8E\u4EBA\u53EA\u5728\u6625\u5B63\u5B9A\u690D\u3002":n.seeds?(n.seeds--,n.plots[e]={w:!1,f:!1,bug:!1,ripe:!1},n.plots.every(Boolean)&&(n.earned=!0),"\u65B0\u82D7\u624E\u6839\u5566\uFF01\u518D\u8F7B\u70B9\u5C0F\u6811\uFF0C\u6D47\u900F\u6839\u8FB9\u7684\u571F\u3002"):"\u80CC\u5305\u91CC\u6CA1\u6709\u6811\u82D7\u4E86\uFF0C\u4EA4\u6613\u623F\u6BCF\u682A 8 \u91D1\u5E01\u3002";if(!i)return"\u8FD9\u662F\u4E00\u5757\u7A7A\u7530\uFF0C\u6625\u5929\u9009\u6811\u82D7\u8F7B\u70B9\u683D\u79CD\u3002";if(t==="pick"){if(n.s!==2)return"\u7B49\u5230\u79CB\u5B63\uFF0C\u679D\u5934\u7684\u7EA2\u7F8E\u4EBA\u6210\u719F\u5C31\u80FD\u91C7\u6458\u3002";if(!i.ripe)return"\u8FD9\u682A\u6811\u5DF2\u7ECF\u6CA1\u6709\u719F\u679C\u4E86\u3002";let s=i.yield??4;return i.ripe=!1,i.yield=0,n.fruit+=s,outfitLook==="warm"?"\u971C\u6A59 +"+s+"\uFF01\u716E\u4E00\u7897\u70ED\u6A59\u6C64\u6B63\u597D\u3002":outfitLook==="fresh"?"\u6C34\u7075\u7684\u7EA2\u7F8E\u4EBA +"+s+"\uFF01\u69A8\u4E00\u676F\u9C9C\u6A59\u6C41\u5427\u3002":"\u7EA2\u7F8E\u4EBA +"+s+"\uFF01\u5165\u51AC\u524D\u8BB0\u5F97\u53BB\u4EA4\u6613\u623F\u51FA\u552E\u3002"}return n.s>1?"\u6625\u590F\u662F\u7167\u6599\u679C\u6811\u7684\u65F6\u8282\u3002":t==="water"?i.w?"\u6839\u8FB9\u7684\u571F\u8FD8\u662F\u6E7F\u7684\uFF0C\u7559\u70B9\u6C34\u7ED9\u522B\u7684\u6811\u5427\u3002":n.water?(n.water--,n.water||(n.carryingWater=!1),i.w=!0,i.f?"\u6839\u90E8\u559D\u9971\u4E86\u6C34\uFF0C\u8FD9\u682A\u6811\u7684\u6C34\u80A5\u5DF2\u9F50\u3002":"\u571F\u58E4\u6DA6\u900F\u4E86\uFF0C\u63A5\u4E0B\u6765\u53EF\u4EE5\u65BD\u80A5\u3002"):"\u6C34\u7528\u5B8C\u4E86\uFF0C\u53BB\u5317\u7AEF\u53D6\u6C34\u623F\u88C5\u6C34\u3002":t==="feed"?i.f?"\u80A5\u6599\u8DB3\u591F\u4E86\uFF0C\u770B\u770B\u4E0B\u4E00\u682A\u5427\u3002":n.fertilizer?(n.fertilizer--,i.f=!0,i.w?"\u6C34\u80A5\u90FD\u5230\u4F4D\u4E86\uFF0C\u5C0F\u6811\u8212\u5C55\u5F00\u65B0\u53F6\u3002":"\u80A5\u6599\u5DF2\u6492\u597D\uFF0C\u518D\u6D47\u70B9\u6C34\u5427\u3002"):"\u80A5\u6599\u7528\u5B8C\u4E86\uFF0C\u53BB\u519C\u8D44\u4ED3\u5E93\u8865\u7ED9\u3002":t==="spray"?i.bug?n.medicine?(n.medicine--,i.bug=!1,"\u866B\u5BB3\u5DF2\u6E05\u9664\uFF0C\u8FD9\u682A\u6811\u7684\u53F6\u7247\u6062\u590D\u4E86\u3002"):"\u55B7\u5242\u7528\u5B8C\u4E86\uFF0C\u53BB\u519C\u8D44\u4ED3\u5E93\u8865\u7ED9\u3002":"\u53F6\u7247\u5065\u5EB7\uFF0C\u8FD9\u682A\u6811\u65E0\u9700\u7528\u836F\u3002":"\u8BF7\u5148\u9009\u62E9\u519C\u5177\u3002"}function Fu(n,t,e,i=Math.random,s=Date.now()){if(t==="setSeason"){let target=e|0;if(target<0||target>3||target===n.s)return"";n.s=target,n.dayAt=s;if(n.s===1)for(let plot of n.plots||[])plot&&!plot.springCare&&(plot.springCare={watered:!!plot.w,fed:!!plot.f});if(n.s===2)for(let plot of n.plots||[])if(plot){let y=Iu(plot,n.roof);plot.yield=y.count,plot.harvestQuality=y.quality,plot.ripe=y.count>0}return""}let r=Ko(n,s);if(Cu.includes(t))return Np(n,t,e,s,i);if(r.show)return"\u51B0\u96EA\u821E\u5F88\u5FEB\u5C31\u7ED3\u675F\uFF0C\u7B49\u5706\u5B9D\u7AD9\u7A33\u518D\u884C\u52A8\u5427\u3002";if(Ru.includes(t))return Up(n,t,e,s,i);if(t==="collectEgg"||t==="sellEggs")return Ap(n,t,e);if(t==="find"||t==="pig")return Lu(n,i),Op(n,t,e,i);if(t==="buyCostume"||t==="equipCostume")return n.ownedCostumes??(n.ownedCostumes=[]),n.costume??(n.costume="seasonal"),eM(n,t,e);n.errand??(n.errand=jo());let o=sM(n,t,e),a=Uu(n);return a.paid||a.done<a.target?o:(n.errand.paid=!0,n.s===0||n.s===3?n.seeds++:n.coin+=8,o+" \u519C\u4E8B\u5B8C\u6210\uFF0C"+a.prize+"\u3002")}function Tc(n,t=Date.now()){let e=Uu(n),i=Math.max(0,Math.min(In/1e3,Math.ceil((n.dayAt+In-t)/1e3))),s=Math.floor(i/60)+" \u5206 "+i%60+" \u79D2";return'<section id="seasonOrder"><h3>'+e.title+"</h3><p>"+e.detail+"</p><p><strong>"+(e.paid?"\u5DF2\u5B8C\u6210":e.done+" / "+e.target+" "+e.unit)+"</strong>\u3000"+(e.paid?"\u5DF2\u6536\u5230":"\u916C\u8C22")+" \xB7 "+e.prize+'</p><small>\u8DDD\u79BB\u6362\u5B63 <span class="journal-remaining" data-start="'+n.dayAt+'">'+s+"</span></small></section>"}var kp=["\u6625","\u590F","\u79CB","\u51AC"];function Gp(n,t=Date.now){let e=document.getElementById("seasonClock"),i=e.querySelector(".season-hand"),s=e.querySelector(".season-remaining"),r=e.querySelectorAll(".season-quadrants text"),o;function a(){if(document.hidden||seasonDragging)return;let c=n(),h=Math.max(0,Math.min(In,t()-c.dayAt)),f=Math.ceil((In-h)/1e3),u=-45+(c.s+h/In)*90;i.setAttribute("transform","rotate("+u+" 50 50)"),r.forEach((v,p)=>v.classList.toggle("current",p===c.s));let d=Math.floor(f/60)+":"+String(f%60).padStart(2,"0");s.textContent=d,e.setAttribute("aria-label",kp[c.s]+"\u5B63\uFF0C\u8DDD\u79BB"+kp[(c.s+1)%4]+"\u5B63\u8FD8\u6709"+d+"\uFF0C\u62D6\u52A8\u6307\u9488\u6216\u70B9\u5B63\u8282\u6362\u5B63"),e.setAttribute("aria-valuenow",String(c.s));let g=document.querySelector("#seasonOrder .journal-remaining");g&&(Number(g.dataset.start)===c.dayAt?g.textContent=Math.floor(f/60)+" \u5206 "+f%60+" \u79D2":document.getElementById("seasonOrder").outerHTML=Tc(c,t())),o=setTimeout(a,500)}function l(){clearTimeout(o),a()}return document.addEventListener("visibilitychange",l),l(),()=>{clearTimeout(o),document.removeEventListener("visibilitychange",l)}}var Ac=(n,t)=>[(n+13)*10,(t+18)*10],Vp=["\u53CC\u68DA\u6A58\u56ED","\u6C34\u623F","\u519C\u8D44\u4ED3\u5E93","\u4EA4\u6613\u623F"],rM=[2,1,1,2],Bu,qp,zu,Hp=0,Qo=[118,180];function Wp(n,t,e,i){let[s,r]=Ac(t,e),o=rM.map((a,l)=>{let c=l%2*21-20,h=Math.floor(l/2)*20-20,f=Array.from({length:a},(u,d)=>'<circle class="planting-site" cx="'+(c+(a===1?9:5+d*8))+'" cy="'+(h+8)+'" r="2.4" fill="#e3b675" stroke="#b58457" stroke-width=".7"/>').join("");return'<g class="farm-bed"><rect x="'+c+'" y="'+h+'" width="18" height="16" rx="2.4" fill="#cbb18a" stroke="#a79271" stroke-width=".8"/>'+f+"</g>"}).join("");return'<g transform="translate('+s+" "+r+')"><path fill="#d8e8d1" stroke="#79a194" stroke-width="2" d="M-26 4v21q0 2 3 2h47q3 0 3-3v-48q0-3-3-3h-47q-3 0-3 3v20"/>'+o+'<path d="M-24-23h48M-24 23h48m-24-47v48" fill="none" stroke="#aec6af" stroke-width="2"/><path d="M-36 0h13" stroke="#d09b6b" stroke-width="4"/><text y="39" text-anchor="middle">'+(i?n+"\u53F7\u68DA":n+"\u68DA")+"</text></g>"}function Ou(n,t,e,i,s,r){let[o,a]=Ac(n,t),c=s!=="store"?"M-5 13h10v4H-5Z":"M-5-18h10v4H-5Z",h=s==="water"?'<path d="M0-10q-4 5-4 7a4 4 0 0 0 8 0q0-2-4-7Z" fill="#d8e7d7"/>':s==="shop"?'<circle r="4" fill="#f6b356"/><path d="M1-4q1-5 5-4 0 3-5 4" fill="#83aa73"/>':'<path d="M-5-5H5v9H-5Zm0 0L5 4m0-9L-5 4" fill="#d5bc82"/>';return'<g transform="translate('+o+" "+a+')" stroke="#897c5f" stroke-linejoin="round"><path d="M-17-10h34v23h-34Z" fill="#e3c89a"/><path d="M-20-7l6-11h30l5 11-3 13h-36Z" fill="'+i+'"/><path d="M-15-8h30m-28 12h24" fill="none" stroke="#f2e0ba" opacity=".7"/>'+h+'<path d="'+c+'" fill="#c19267"/><text text-anchor="middle" y="'+(r?31:30)+'">'+e+"</text></g>"}function oM(){let n=(e,i,s)=>'<g transform="translate('+e+" "+i+") scale("+s+' 1)" fill="#66968a"><ellipse rx="4" ry="1.9"/><path d="m-3 0-3-2v4Z"/></g>',t=(e,i)=>'<path transform="translate('+e+" "+i+')" d="M0 0q-4-4-3-9m3 9q2-4 2-12M0 0q5-3 5-6" fill="none" stroke="#729e7c" stroke-width="1.5"/>';return'<path d="M23-12c7 48-7 80 0 122s-4 73-1 120 5 89-1 145" fill="none" stroke="#b5cda8" stroke-width="36"/><path d="M23-12c7 48-7 80 0 122s-4 73-1 120 5 89-1 145" fill="none" stroke="#93bfb9" stroke-width="29"/><path d="M16 7q3 23-2 42m10 73q1 11-2 24m-8 86q1 8 0 16m11 49q3 11 0 21" fill="none" stroke="#cee2cd" stroke-width="2" stroke-linecap="round"/>'+t(33,66)+t(8,133)+t(31,190)+t(12,295)+n(18,98,1)+n(23,252,-1)}function aM(){return Array.from({length:8},(n,t)=>{let e=50+t%2*22,i=108+Math.floor(t/2)*39,s=Array.from({length:5},(r,o)=>'<path transform="translate('+(e+8)+" "+(i+o*5+3)+')" d="M0 2Q-6 0-4-3q3 0 4 3 2-4 5-3 0 4-5 5Z" fill="'+(o%2?"#789c61":"#85a970")+'"/>').join("");return'<g><rect x="'+e+'" y="'+i+'" width="18" height="29" rx="3" fill="#c9ad7c"/>'+s+"</g>"}).join("")}function lM(n){return'<g transform="translate(180 310)"><rect x="-22" y="-18" width="44" height="33" rx="4" fill="#dac699" stroke="#b89e70" stroke-width="2" stroke-dasharray="4 2"/><path fill="#bd935e" d="m-14-4 20-5 2 3-20 6Zm1 6 20-5 2 3-20 6Z"/><path fill="#db9666" stroke="#9b7754" d="m13-4 4 13h-8Z"/><path d="m11 3 4 .4" stroke="#ffe5ae" stroke-width="2"/><text y="31" text-anchor="middle">'+(n?"\u65BD\u5DE5\u533A":"\u65BD\u5DE5")+"</text></g>"}function cM(n){let[t,e]=Ac(ni.x,ni.z),i=n?'<text x="15" y="4" text-anchor="start">'+ni.label+"</text>":"";return'<g data-map-fisher="" transform="translate('+t+" "+e+')" aria-label="'+ni.label+'"><title>'+ni.label+'</title><g stroke-linecap="round" stroke-linejoin="round"><circle r="10.5" fill="#fff4cc" stroke="#947b59" stroke-width="1.5"/><path d="M-7 1q4-2 6-7 4 4 8 6-4 3-14 1Z" fill="#d7aa62" stroke="#886b48" stroke-width="1.25"/><path d="M-5 2q4 2 10 0" fill="none" stroke="#ac8551"/><path d="M4 3v3a2 2 0 0 1-4 0l1-1" fill="none" stroke="#527e76" stroke-width="1.6"/></g>'+i+"</g>"}function Xp(n){return'<svg class="atlas '+(n?"large":"compact")+'" viewBox="0 0 240 360" role="img" aria-label="\u5317\u5411\u519C\u573A\u5E73\u9762\u56FE\uFF0C\u897F\u4FA7\u4E3A\u6CB3\u6D41\u548C\u83DC\u56ED\uFF0C\u592A\u516C\u5728\u83DC\u56ED\u6CB3\u5CB8\u65C1\uFF0C\u4E2D\u95F4\u662F\u7EA2\u6B65\u9053\uFF0C\u4E1C\u4FA7\u4E3A\u4E24\u5EA7\u6A58\u68DA\u3002"><rect width="240" height="360" rx="8" fill="#e4e7c6"/><path d="M31 0h56L38 76ZM240 87v70l-31 32q11-62 31-102ZM44 338q17-15 62 22H39Z" fill="#d1deba"/>'+oM()+aM()+'<g stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M118-4V364M80 75h94M80 286h100M118 129h32m-32 102h32" stroke="#c3896a" stroke-width="9"/><path d="M118-4V364M80 75h94M80 286h100M118 129h32m-32 102h32" stroke="#d69a7d" stroke-width="6"/><path d="M80 75V63m94 12V63M80 286v12" stroke="#c2a582" stroke-width="4"/></g>'+Ou(-5,-13,"\u6C34\u623F","#93b6a6","water",n)+Ou(4.4,-13,n?"\u4EA4\u6613\u623F":"\u4EA4\u6613","#d39d71","shop",n)+Wp("\u4E00",4.5,-5.1,n)+Wp("\u4E8C",4.5,5.1,n)+Ou(-5,13.4,n?"\u519C\u8D44\u4ED3\u5E93":"\u4ED3\u5E93","#b69b72","store",n)+lM(n)+'<g transform="translate(219 24)"><path fill="#647e65" d="m0-11-4 11 4-2 4 2Z"/><text y="12" text-anchor="middle">\u5317</text></g>'+(n?'<text x="70" y="139" text-anchor="middle">\u83DC\u56ED</text>':"")+cM(n)+'<g data-player-pin="" transform="translate('+Qo.join(" ")+')"><circle r="'+(n?6:10)+'" fill="#fdf4d9" stroke="#956e50" stroke-width="1.2"/><circle r="'+(n?3.8:6.4)+'" fill="#cc623e"/></g></svg>'}function Yp(){Bu=document.getElementById("minimap");let n=document.getElementById("mini"),t=document.querySelector("dialog");n.innerHTML=Xp(!1),qp=n.querySelector("[data-player-pin]"),Bu.onclick=()=>{document.getElementById("title").textContent="\u519C\u573A\u5730\u56FE";let e=document.getElementById("body");e.innerHTML='<div class="atlas-sheet">'+Xp(!0)+'</div><div class="atlas-legend"><span><i class="your-pin"></i>\u5706\u5B9D</span><span><i class="road-key"></i>\u7EA2\u6B65\u9053</span><span><i class="bed-key"></i>\u79CD\u690D\u7566</span></div><p>\u4E24\u5EA7\u68DA\u7684\u5165\u53E3\u90FD\u5728\u897F\u4FA7\u3002\u6BCF\u5EA7\u68DA\u6709\u56DB\u7566\u3001\u516D\u4E2A\u79CD\u690D\u4F4D\uFF0C\u4E24\u68DA\u5171\u5341\u4E8C\u682A\u3002</p>',zu=e.querySelector("[data-player-pin]"),t.open||t.showModal()},t.addEventListener("close",()=>{zu=null}),Ec(0)}function Ec(n){Hp=Vp[n]?n:0,Bu?.setAttribute("aria-label","\u653E\u5927\u519C\u573A\u5730\u56FE\uFF0C\u5706\u5B9D\u6240\u5728\u533A\u57DF\uFF1A"+Vp[Hp])}function ku(n,t){if(!Number.isFinite(n)||!Number.isFinite(t))return;let[e,i]=Ac(Math.max(-13,Math.min(11,n)),Math.max(-18,Math.min(18,t))),s=Math.round(e*2)/2,r=Math.round(i*2)/2;if(s===Qo[0]&&r===Qo[1])return;Qo[0]=s,Qo[1]=r;let o="translate("+s+" "+r+")";qp?.setAttribute("transform",o),zu?.setAttribute("transform",o)}var Zp={rod:'<path fill="none" stroke="#c49b63" stroke-width="2.7" d="M4 29Q10 6 24 5"/><path stroke="#685d47" fill="none" d="M24 5q-1 8 1 13"/><path fill="#ed986f" d="M25 16c-4 2-4 6 0 8 4-2 4-6 0-8Z"/><path stroke="#805630" stroke-width="3.5" d="m4 28 3-7"/>',fish:'<path fill="#81b8ac" d="M4 16C8 7 19 6 23 13l6-4v14l-6-4C15 27 7 23 4 16Z"/><path fill="#bfd7bb" d="M12 12q-4 5 1 8m1-6 4 2-3 3"/><circle fill="#384b45" cx="8.5" cy="15" r="1.1"/>',egg:'<path fill="#ecd7ae" d="M16 3c-5 0-11 11-11 17s4 10 11 10 11-4 11-10S21 3 16 3Z"/><path fill="none" stroke="#fff5df" stroke-width="2.4" d="M10 15q1-5 4-7"/><g fill="#c6a47a" stroke="none"><circle cx="20" cy="21" r="1"/><circle cx="17" cy="24" r=".7"/><circle cx="22" cy="18" r=".6"/></g>',glasses:'<path fill="none" stroke="#80694c" stroke-width="2.5" d="m3 17 2-8 4-1m20 9-2-8-4-1M13 17q3-3 6 0"/><circle fill="#c7dfd8" stroke="#66583e" stroke-width="2" cx="8.3" cy="18" r="5.5"/><circle fill="#c7dfd8" stroke="#66583e" stroke-width="2" cx="23.7" cy="18" r="5.5"/><path fill="none" stroke="#fff5dc" d="m5.5 17.2 2-2m13.7 2 2-2"/>',orange:'<path fill="#62935e" d="M15 10C9 10 6 7 5 3c6-.8 11 1.6 11 6"/><path fill="#87ad65" d="M16 9c.3-5 5.5-7 10-6-1 4-4.8 7-10 6"/><path fill="#f4a23e" d="M16 10c6-3 12 1 12 8 0 7-5 11-12 11S4 25 4 18c0-7 6-11 12-8Z"/><path fill="none" stroke="#ffe2a2" stroke-width="2.3" d="M8 18q.2-4.7 4.1-5.3"/><path fill="none" stroke="#db8436" d="M19 25q3.5-.6 5-3"/>',plant:'<path fill="#c8a071" d="M4 26c2-3 5-3 7-3 1-3 7-3 10 0 4 0 6 1 7 3l-1 2H5Z"/><path fill="#7ca366" d="M16 21C9 21 5 17 5 11c7 0 12 4 11 10Z"/><path fill="#a1bf77" d="M16 14c0-6 5-10 12-10-1 7-5 10-12 10Z"/><path fill="none" d="M15 24c1-6 .4-10 6-15"/>',water:'<path fill="none" stroke="#75988a" stroke-width="3.6" d="M22 12c8-5 10 6 3 7"/><path fill="#89b7a7" d="m10 14-6-5-2 3 7 10 1 3c4 3 11 3 15-1l-2-11Z"/><ellipse fill="#c5d8b7" cx="16.6" cy="13.5" rx="6.5" ry="2.2"/><path fill="#85ac9c" d="m3 8 3.6 3-2.7 3-3.5-3.2Z"/><path fill="none" stroke="#c7e1cf" d="M13 18v5"/>',feed:'<path fill="#c89a68" d="m11 7-3-4 5 1 4-.6 4-.4-2 5"/><path fill="#e4c797" d="M11 9c-2 5-6 8-6 14 0 4 3 6 11 6s11-2 11-6c0-6-6-11-8-14Z"/><path fill="#87a374" d="M12 21c-1-5 5-7 9-6 .1 5-4 9-9 6Z"/><path fill="none" d="m11 24 6-7M10 8h10"/>',spray:'<path fill="#83a295" d="M11 5h11l4 2-1 3h-5l-3 4h-6l1-5H9V6Z"/><path fill="#a8c4ac" d="M11 13h7c0 3 1 4 3 6l1 7c.2 2-1 3-3 3H9c-2 0-3-1-3-3l1-6c.5-4 3-4 4-7Z"/><path fill="#f6e7bb" d="M7 20h14l.5 5h-15Z"/><path fill="none" stroke="#83b2b5" d="m27 12 2 1m-3 1 1 1"/>',repair:'<path fill="#bb8b58" d="m7 25 13-17 4 3-12 17c-2 2-6 0-5-3Z"/><path fill="#829a94" d="m16 4 7 1 6 6-4 4-6-5-4-1-3 1 1-4Z"/><path fill="none" stroke="#e1b981" d="m10 24 5-7"/>',pick:'<path fill="none" stroke="#a57e4d" stroke-width="2.8" d="M7 17C8 2 23 2 25 17"/><circle fill="#e89a3d" cx="12" cy="16" r="4.5"/><circle fill="#efac4b" cx="20" cy="15" r="4"/><path fill="#d8ad76" d="M3.5 16h25l-3.5 11H7Z"/><path fill="none" stroke="#b18858" d="M8 20h16M10 24h13m-11-6 1 8m6-8-1 8"/>',coin:'<ellipse fill="#e1a344" cx="16" cy="17" rx="11" ry="12"/><ellipse fill="#f7ce71" cx="15" cy="15" rx="10.5" ry="11"/><path fill="none" stroke="#bc913e" d="m15 9 4 6-4 6-4-6Z"/>',drop:'<path fill="#95bfc4" d="M16 3C13 9 6 16 6 21a10 10 0 0 0 20 0c0-6-7-13-10-18Z"/><path fill="none" stroke="#e5f1de" stroke-width="2.3" d="M10.5 20c0 2.8 1.3 4.4 3.6 5"/>',bag:'<path fill="none" stroke-width="2.3" d="M13 7c0-6 7-6 7 0"/><path fill="#dfa45c" d="M7 12c0-4 3-6 9-6s10 2 10 7l1 12c0 2-2 4-4 4H9c-3 0-5-2-4-5Z"/><path fill="#ebbd78" d="M7 12c0-4 4-6 9-6 5 0 9 1 10 6l-2 4H9Z"/><path fill="#c78d51" d="M10 21h12v5H10Z"/><path fill="#fbdda1" d="M14 14h4v5h-4Z"/>',audio:'<path fill="#85a482" d="M14 7 26 4v17h-2V10l-8 2v12h-2Z"/><ellipse fill="#91ae8d" cx="11" cy="24" rx="5" ry="3.4" transform="rotate(-18 11 24)"/><ellipse fill="#91ae8d" cx="21" cy="21" rx="5" ry="3.4" transform="rotate(-18 21 21)"/>',journal:'<path fill="#a8b999" d="M6 4h18c2 0 3 1 3 3v20H8c-2 0-3-1-3-3V7Z"/><path fill="#f7ebcb" d="M7 23h18v5H8c-2 0-3-4-1-5Z"/><path fill="#d1bd89" d="M8 4h3v19H8Z"/><path fill="none" stroke="#607e62" d="M14 10h9m-9 4h7"/>',location:'<path fill="#edc494" d="M16 29c-3-4-9-11-9-16a9 9 0 1 1 18 0c0 5-6 12-9 16Z"/><circle fill="#feeed1" cx="16" cy="13" r="3"/>',sun:'<circle fill="#efbb58" cx="16" cy="16" r="6"/><path fill="none" stroke="#c89139" stroke-width="2" d="M16 2v4m0 20v4M2 16h4m20 0h4M6 6l3 3m14 14 3 3M26 6l-3 3M9 23l-3 3"/>',rain:'<path fill="#b5c8bc" d="M6 19a5 5 0 0 1 2-9 7 7 0 0 1 14-1 5 5 0 1 1 3 10Z"/><path fill="none" stroke="#7ea7b1" stroke-width="2" d="m11 23-2 4m8-4-2 4m8-4-2 4"/>',snow:'<path fill="none" stroke="#739ba4" stroke-width="1.8" d="M16 2v28M4 9l24 14M4 23 28 9M13 5l3 3 3-3m-6 22 3-3 3 3M6 12l4 .1-1-4m14 16-1-4 4 .1M6 20h4l-1 4m14-16-1 4h4"/>',barn:'<path fill="#e7c290" d="M5 14 16 5l11 9v14H5Z"/><path fill="#a97653" d="M2 14 16 3l14 11-2 3L16 7 4 17Z"/><path fill="#ae835f" d="M10 17h12v11H10Z"/>'};function _i(n){return'<svg class="sign-icon" viewBox="0 0 32 32" aria-hidden="true" focusable="false" stroke="#665f43" stroke-width="1.3" stroke-linejoin="round" stroke-linecap="round">'+(Zp[n]||Zp.orange)+"</svg>"}function hM(n){return[["coin","\u91D1\u5E01",n.coin],["plant","\u6811\u82D7",n.seeds],["drop","\u6E05\u6C34",n.water+"/"+n.cap]].map(([t,e,i])=>'<span class="supply" title="'+e+'" aria-label="'+e+" "+i+'">'+_i(t)+"<b>"+i+"</b></span>").join("")}function Jp(){document.querySelectorAll("[data-sign]").forEach(n=>{n.innerHTML=_i(n.dataset.sign)}),document.getElementById("retryScene").onclick=()=>location.reload(),Yp()}var uM=["\u6625 \xB7 \u82B1\u95F4\u6674\u65E5","\u590F \xB7 \u5348\u540E\u7EC6\u96E8","\u79CB \xB7 \u91D1\u98CE\u6674\u6717","\u51AC \xB7 \u521D\u96EA\u9759\u843D"];function $p(n){let t=n.plots.filter(Boolean).length;document.getElementById("count").textContent=t+" / "+n.plots.length,document.getElementById("treeCountBar").value=t,document.getElementById("stock").innerHTML=hM(n),document.getElementById("season").innerHTML=_i(["sun","rain","sun","snow"][n.s])+"<span>"+uM[n.s]+"</span>"}function Kp(n,t){let e=n.plots[t];return e?n.s===3?{note:"\u6A58\u6811\u6B63\u5728\u8D8A\u51AC\uFF0C\u6839\u7CFB\u4F1A\u7559\u5230\u660E\u5E74\u3002"}:n.s===2?e.ripe?{action:"pick"}:{note:"\u8FD9\u682A\u6811\u4E0A\u6CA1\u6709\u719F\u679C\u4E86\u3002\u7BEE\u4E2D\u7684\u9C9C\u6A58\u53EF\u4EE5\u5E26\u53BB\u4EA4\u6613\u623F\u3002"}:e.bug&&n.medicine?{action:"spray"}:!e.w&&n.water?{action:"water"}:!e.f&&n.fertilizer?{action:"feed"}:e.w?!e.f||e.bug?{note:"\u80CC\u5305\u91CC\u7684\u7269\u8D44\u4E0D\u591F\u4E86\uFF0C\u53BB\u519C\u8D44\u4ED3\u5E93\u8865\u7ED9\u5427\u3002"}:{note:n.roof?"\u53F6\u7247\u8212\u5C55\uFF0C\u6839\u8FB9\u6E7F\u6DA6\u3002\u8FD9\u682A\u6A58\u6811\u4ECA\u5929\u7167\u6599\u597D\u4E86\u3002":"\u8FD9\u682A\u6811\u7167\u6599\u597D\u4E86\uFF0C\u70B9\u51FB\u7834\u635F\u68DA\u67B6\u4FEE\u8865\u5927\u68DA\u3002"}:{note:"\u6CE5\u571F\u6709\u4E9B\u5E72\uFF0C\u6CBF\u6B65\u9053\u5F80\u5317\uFF0C\u5230\u5DE6\u624B\u8FB9\u7684\u53D6\u6C34\u623F\u63A5\u6C34\u5427\u3002"}:n.s===0?{action:"plant"}:{note:"\u8FD9\u5757\u7530\u7559\u7ED9\u6625\u5929\uFF0C\u5230\u65F6\u518D\u79CD\u4E0B\u7EA2\u7F8E\u4EBA\u3002"}}var jp={fill:1850,plant:1e3,water:1350,feed:1050,spray:1050,pick:1600,collectEgg:650,collectSnow:750,repair:1450,stock:850,find:650},Qp={fill:"\u6B63\u5728\u6C34\u69FD\u63A5\u6C34",plant:"\u6B63\u8F7B\u8F7B\u538B\u5B9E\u6839\u8FB9\u7684\u571F",water:"\u6B63\u6CBF\u6839\u90E8\u6D47\u6C34",feed:"\u6B63\u6492\u4E0B\u80A5\u6599",spray:"\u6B63\u7167\u6599\u6709\u866B\u7684\u53F6\u7247",pick:"\u6B63\u628A\u7EA2\u7F8E\u4EBA\u6536\u8FDB\u80CC\u7BD3",collectEgg:"\u8F7B\u8F7B\u62FE\u8D77\u9E21\u86CB",collectSnow:"\u6B63\u6367\u8D77\u5730\u4E0A\u7684\u96EA\u82B1",repair:"\u6B63\u56FA\u5B9A\u68DA\u67B6",stock:"\u6B63\u628A\u7269\u8D44\u88C5\u8FDB\u80CC\u5305",find:"\u6B63\u62FE\u8D77\u773C\u955C"};var tm={seasonal:{detail:"\u7A7F\u56DE\u519C\u573A\u8863\u88F3\uFF0C\u6A58\u56ED\u7684\u56DB\u5B63\u98CE\u666F\u4E0E\u914D\u4E50\u4E5F\u968F\u4E4B\u56DE\u6765\u3002",picture:'<path fill="#b4a17b" d="m21 41 9-6h12l9 6 5 14-8 4-3-7 2 17H25l2-17-3 7-8-4Z"/><path fill="#fff5df" d="m20 40 11-6q5 5 10 0l11 6 4 12-9 4-2-6 1 15H26l1-15-3 6-8-4Z"/><path fill="#f3d8a5" d="m28 36 8 4 8-4-3 8-5-3-5 3Z"/><ellipse fill="#d0a05e" cx="35" cy="29" rx="27" ry="7"/><path fill="#e9bd73" d="M18 29c3-16 5-21 17-21 10 0 15 8 17 21Z"/><path fill="#9a654e" d="M19 23q16 4 31 0l2 5q-15 4-34 0Z"/>'},ocean:{detail:"\u73CA\u745A\u7EA2\u4E0A\u8863\u914D\u7F16\u7EC7\u88D9\u3002\u7A7F\u4E0A\u540E\uFF0C\u519C\u573A\u6362\u4E0A\u6D77\u5C9B\u98CE\u666F\uFF0C\u54CD\u8D77\u300A\u6F6E\u6C50\u62E8\u5F26\u300B\u3002",picture:'<path fill="#d28450" d="m26 33-7 28 17 6 17-6-8-28Z"/><path fill="#f3cf85" d="m26 35-9 26 6-2 2 6 5-3 4 5 5-4 4 2 4-6 7 1-9-25Z"/><path fill="none" stroke="#c38c55" d="m29 40-5 16m9-14-2 16m6-16v18m4-19 3 15"/><path fill="#c75548" d="m25 15 4-3 2 5 12 1 3-6 4 3-5 20H28Z"/><path fill="#f09362" d="m25 19 6 2 6-3 6 3 5-2-1 5-4 2-6-3-6 3-5-2Z"/><path fill="#dd7855" d="m26 33 20-2 2 8-22 2Z"/><path fill="#72b8ad" d="M35 16q1-5 3 0l-1 5Z"/><g fill="#f9f2d3" transform="translate(56 13)"><ellipse rx="3" ry="5" cy="-3"/><ellipse rx="3" ry="5" cy="-3" transform="rotate(72)"/><ellipse rx="3" ry="5" cy="-3" transform="rotate(144)"/><ellipse rx="3" ry="5" cy="-3" transform="rotate(216)"/><ellipse rx="3" ry="5" cy="-3" transform="rotate(288)"/><circle r="2" fill="#e7ab58"/></g>'},ice:{detail:"\u51B0\u84DD\u62AB\u98CE\u5E26\u6765\u96EA\u56FD\u98CE\u666F\u548C\u300A\u971C\u82B1\u661F\u94C3\u300B\u3002\u5728\u5BA4\u5916\u8DF3\u4E00\u652F\u96EA\u82B1\u821E\uFF0C\u843D\u4E0B\u4E09\u7247\u96EA\u82B1\uFF0C\u53EF\u5E26\u5230\u4EA4\u6613\u623F\u3002",picture:'<path fill="#c5e5ee" d="m27 19-9 10-8 32 11-3 4 4 11-22 10 24 5-4 12 4-10-36-9-9Z"/><path fill="#77b5cc" d="m28 18 8 4 8-4 2 5-6 14 14 24q-16 9-36 0l14-24-6-14Z"/><path fill="#9ed8dd" d="m28 18 8 4 8-4 2 5-5 11H30l-4-11Z"/><path fill="#bee7e8" d="M34 37c-2 9-4 17-6 26l8 2 3-1-1-27Z"/><path fill="none" stroke="#f4fbfa" stroke-width="1.7" d="M46 46v9m-4-7 8 5m-8 0 8-5m-23 6v5m-2-4 4 3m-4 0 4-3"/><path fill="#cba65e" d="m29 9-2-7 6 4 3-6 4 6 5-4-2 7Z"/><path fill="#8bd6e7" d="m36 2 2 4-2 3-2-3Z"/>'}};function fM(n){return'<span class="outfit-art '+n+'"><svg viewBox="0 -4 72 76" aria-hidden="true" focusable="false">'+tm[n].picture+"</svg></span>"}function dM(n,t,e){let i=n.id===(t.costume||"seasonal"),s=n.id==="seasonal"||t.ownedCostumes?.includes(n.id),r=Math.max(0,n.price-t.coin),o=s?"equipCostume":"buyCostume",a=i?"\u7A7F\u6234\u4E2D":s?"\u6362\u4E0A":"\u6362\u8D2D\u5E76\u7A7F\u4E0A";return'<article class="outfit-row">'+fM(n.id)+'<div class="outfit-info"><h3>'+n.name+(n.id==="seasonal"?"":"\u53D8\u88C5")+"</h3><p>"+tm[n.id].detail+'</p><div class="outfit-controls">'+(s?"":'<span class="outfit-price">'+_i("coin")+n.price+" \u91D1\u5E01</span>")+'<button type="button" data-action="'+o+'" data-costume="'+n.id+'" '+(i||e||!s&&r?"disabled":"")+">"+(!s&&r?"\u8FD8\u5DEE "+r+" \u91D1\u5E01":a)+"</button></div></div></article>"}function em(n,t,e){let i=t==="shop",s=Du.filter(r=>i?r.id!=="seasonal":r.id==="seasonal"||n.ownedCostumes?.includes(r.id));return'<div class="wardrobe-meta"><button type="button" id="outfitBack">\u8FD4\u56DE'+(i?"\u67DC\u53F0":"\u80CC\u5305")+"</button><span>"+_i("coin")+"\u4F59\u989D <strong>"+n.coin+'</strong> \u91D1\u5E01</span></div><div class="outfit-list">'+s.map(r=>dM(r,n,e)).join("")+"</div>"+(!i&&s.length===1?'<p class="wardrobe-note">\u5317\u53E3\u4EA4\u6613\u623F\u6709\u6D77\u6D0B\u5947\u7F18\u548C\u51B0\u96EA\u5947\u7F18\u4E24\u5957\u65F6\u88C5\u53EF\u6362\u8D2D\u3002</p>':"")+'<p id="outfitNotice" role="status" aria-live="polite"></p>'}var Gu=[{src:"./photos/01-greenhouse-trees.jpg",caption:"\u5927\u68da\u91cc\u7684\u7ea2\u7f8e\u4eba",alt:"\u5927\u68da\u91cc\u7684\u7ea2\u7f8e\u4eba"},{src:"./photos/02-fruit-tree.jpg",caption:"\u6302\u6ee1\u679c\u5b9e\u7684\u7ea2\u7f8e\u4eba",alt:"\u6302\u6ee1\u679c\u5b9e\u7684\u7ea2\u7f8e\u4eba"},{src:"./photos/03-harvest-basket.jpg",caption:"\u521a\u6458\u4e0b\u7684\u7ea2\u7f8e\u4eba",alt:"\u521a\u6458\u4e0b\u7684\u7ea2\u7f8e\u4eba"},{src:"./photos/04-cut-orange.jpg",caption:"\u5207\u5f00\u7684\u7ea2\u7f8e\u4eba",alt:"\u5207\u5f00\u7684\u7ea2\u7f8e\u4eba"},{src:"./photos/05-packing-boxes.jpg",caption:"\u88c5\u7bb1\u5f85\u53d1\u7684\u7ea2\u7f8e\u4eba",alt:"\u88c5\u7bb1\u5f85\u53d1\u7684\u7ea2\u7f8e\u4eba"}];var nm="\u5357\u6D54\u7EC3\u5E02\u4E30\u679C\u5BB6\u5EAD\u519C\u573A",pM="\u6D59\u6C5F\u7701\u6E56\u5DDE\u5E02\u5357\u6D54\u533A\u7EC3\u5E02\u9547\u7EA2\u7F8E\u4EBA\u67D1\u6A58\u53EF\u6301\u7EED\u53D1\u5C55\u793A\u8303\u56ED\u533A\u4E1C50\u7C73",Vu="13706722001",im=new URL("https://uri.amap.com/search");im.search=new URLSearchParams({keyword:nm,city:"\u6E56\u5DDE\u5E02",view:"map"}).toString();function sm(n){n(nm,`<section class="farm-visit">
    <address>
      <strong>\u519C\u573A\u5730\u5740</strong>
      <p>${pM}</p>
      <div class="farm-visit-actions">
        <a class="farm-map-link" href="${im.href}" target="_blank" rel="noopener noreferrer">\u6253\u5F00\u9AD8\u5FB7\u5730\u56FE</a>
        <a href="tel:${Vu}" aria-label="\u62E8\u6253\u519C\u573A\u7535\u8BDD ${Vu}">\u7535\u8BDD ${Vu}</a>
      </div>
    </address>
  </section>`);let t=document.querySelector(".farm-visit");if(Gu.length){let s=document.createElement("section");s.className="farm-photo-gallery",s.innerHTML='<h3>\u519C\u573A\u5B9E\u62CD</h3><div class="farm-photo-grid"></div>';let r=s.lastElementChild;for(let{src:o,caption:a,alt:l}of Gu){let c=document.createElement("figure"),h=document.createElement("a");h.href=o,h.target="_blank",h.rel="noopener noreferrer",h.setAttribute("aria-label","\u67E5\u770B\u5927\u56FE\uFF1A"+a);let f=document.createElement("img");f.alt=l||a,f.loading="lazy",f.decoding="async",f.src=o;let u=document.createElement("figcaption");u.textContent=a,h.append(f),c.append(h,u),r.append(c)}t.append(s)}let e=t.closest("dialog");e.scrollTop=0;let i=e.querySelector("h2");i.tabIndex=-1,i.focus({preventScroll:!0})}var rm=Math.PI*2,mM=new Te({vertexColors:!0,roughness:.92,side:Ue}),gM=new Te({vertexColors:!0,roughness:.79,side:Ue}),Hu,Wu;function om(n){let t=[],e=[],i=[],s=new Map;function r(a,l,c){let h=t.length/3;s.has(c)||s.set(c,new Yt(c).toArray().map(u=>Math.round(u*255)));let f=s.get(c);for(let u=0;u<=a;u++){let d=u/a;for(let g of[-1,1])t.push(...l(d,g)),e.push(...f);if(u){let g=h+u*2;i.push(g-2,g-1,g,g,g-1,g+1)}}}n(r);let o=new xe;return o.setIndex(i),o.setAttribute("position",new Ht(t,3)),o.setAttribute("color",new ao(e,3,!0)),o.computeVertexNormals(),o.computeBoundingSphere(),o}var xM=[[.5,.14],[.44,.251],[.33,.317],[.16,.345],[0,.348]],_M=[[.42,.05],[.58,.048],[.72,.052],[.828,.089],[.847,.083]],yM=[[.42,.012],[.56,.014],[.73,.022],[.842,.055]];function vM(n,t){for(let e=1;e<n.length;e++){let[i,s]=n[e-1],[r,o]=n[e];if(t>=Math.min(i,r)&&t<=Math.max(i,r))return s+(o-s)*(t-i)/(r-i)}return n.at(-1)[1]}function MM(n){let t=[...[.085,.145,.207,.268,.331,.387,.438].map((s,r)=>({r:s,span:.048,count:Math.round(13+s*52),surface:xM,dy:.003,ring:r})),...[.53,.58,.631,.684,.735,.783,.823].map((s,r)=>({r:s,span:r===6?.028:.042,count:Math.round(58+s*14),surface:_M,dy:.003,ring:r})),...[.568,.632,.696,.763,.816].map((s,r)=>({r:s,span:.044,count:Math.round(52+s*14),surface:yM,dy:-.003,ring:r}))],e=[15319690,15583634,15121536],i=[13211741,12882262,13343844];for(let{r:s,span:r,count:o,surface:a,dy:l,ring:c}of t)for(let h=0;h<o;h++){let f=rm*(h+.35*(c%2))/o,u=c%2?1:-1,g=((h*3+c*7)%8<5?e:i)[(h+c)%3];n(2,(v,p)=>{let m=(.0035+.0041*Math.sin(Math.PI*v))*p,x=s+(v-.5)*r*u+m,M=f+(v-.5)*rm/o*.85;return[Math.cos(M)*x,vM(a,x)+l,Math.sin(M)*x*.94]},g)}}var SM=[[-.329,.26,-.49,.112,.19],[-.223,.302,-.42,.101,.184],[-.122,.329,-.36,.101,.158],[-.027,.342,-.2,.102,.141],[.073,.344,.04,.108,.132],[.179,.321,.28,.113,.146],[.29,.279,.53,.112,.181]],Cc=(n,t)=>.073+.439*Math.sqrt(Math.max(.01,1-(n/.509)**2-((t+.015)/.456)**2));function bM(n){for(let[t,[e,i,s,r,o]]of SM.entries()){let a=new ge().makeRotationFromEuler(new Jn(0,e*.75,s));for(let l of[-.43,.07,.46])n(7,(c,h)=>{let f=.25+.75*Math.sin(c*Math.PI),u=r*(l+.13*Math.sin(c*Math.PI)-.047*c)+h*.0038*f,d=o*(.6-1.29*c),g=.063*Math.sqrt(Math.max(.002,1-(u/r)**2-(d/o)**2))+.0027,v=new U(u,d,g).applyMatrix4(a);return[e+v.x,i+v.y,Cc(e,i)-.025+v.z]},l<0?4929329:t%2?5849145:5257780)}for(let t of[-1,1])n(7,(e,i)=>{let s=t*(.123+.025*e),r=-.147+.018*e-.004*Math.sin(e*Math.PI);return[s,r+i*.0025*Math.sin(Math.PI*(.04+.92*e)),Cc(s,r)+.0035]},13142903),n(7,(e,i)=>{let s=t*(.164+.082*e),r=-.058+.014*Math.sin(e*Math.PI*.92+.12)*-1+.009*e;return[s,r+i*.0024*(.15+.85*Math.sin(e*Math.PI)),Cc(s,r)+.003]},15051409),n(4,(e,i)=>{let s=t*(.025+.013*e),r=-.074-.007*Math.sin(e*Math.PI)+i*.002,o=Cc(0,-.057)+.044*Math.sqrt(Math.max(.02,1-(s/.056)**2-((r+.057)/.041)**2));return[s,r,o+.0019]},13145211)}function am(n,t){if(t.getObjectByName("Straw_braid"))return;Hu??(Hu=om(MM)),Wu??(Wu=om(bM));let e=new Kt(Hu,mM),i=new Kt(Wu,gM);e.name="Straw_braid",i.name="Fringe_and_expression",t.add(e),n.add(i)}function Cr(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,l=new xe;l.morphTargetsRelative=a;let c=0;for(let h=0;h<n.length;++h){let f=n[h],u=0,d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let g in f.attributes){if(!i.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.'),null;r[g]===void 0&&(r[g]=[]),r[g].push(f.attributes[g]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let g in f.morphAttributes){if(!s.has(g))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(f.morphAttributes[g].length!==n[0].morphAttributes[g].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+g+'" morph attribute.'),null;o[g]===void 0&&(o[g]=[]),o[g].push(f.morphAttributes[g]),d++}if(d!==s.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let g;if(e)g=f.index.count;else if(f.attributes.position!==void 0)g=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,g,h),c+=g}}if(e){let h=0,f=[];for(let u=0;u<n.length;++u){let d=n[u].index;for(let g=0;g<d.count;++g)f.push(d.getX(g)+h);h+=n[u].attributes.position.count}l.setIndex(f)}for(let h in r){let f=lm(r[h]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,f)}for(let h in o){let f=o[h][0].length;if(f!==0){l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<f;++u){let d=[];for(let v=0;v<o[h].length;++v)d.push(o[h][v][u]);let g=lm(d);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(g)}}}return l}function lm(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let o=new t(r),a=new Ge(o,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let f=l/e;for(let u=0,d=h.count;u<d;u++)for(let g=0;g<e;g++){let v=h.getComponent(u,g);a.setComponent(u+f,g,v)}}else o.set(h.array,l);l+=h.count*e}return s!==void 0&&(a.gpuType=s),a}var cm=9353390,ta=5865335,Rc=12158546;function ea(n,t,e,i,s,r,o){let a=Ke(n,new Kn(e,i,6,24),t,s,r,o);return a.rotation.x=Math.PI/2,a}function wM(n){let e=[[0,-.142],[.194,-.138],[.242,-.103],[.277,-.031],[.306,.078],[.306,.105],[.289,.105],[.27,.018],[.228,-.078],[.173,-.11],[0,-.11]];Ke(n,new On(e.map(([o,a])=>new st(o,a)),36),cm,0,0,0),ea(n,16772040,.306,.017,0,.1,0),ea(n,ta,.21,.013,0,-.123,0);for(let o of[-1,1])Xe(n,ta,[[o*.262,.048,-.103],[o*.348,.069,-.084],[o*.361,.072,.043],[o*.274,.051,.098]],.02);let i=bt(n,15842656,0,-.003,.279,.042,.039,.009);i.rotation.x=-.25,bt(n,7440466,.021,.038,.287,.024,.011,.009),sn(n);let s=new Gt;s.name="Water_surface",n.add(s);let r=Ke(s,new Ze(1,1,.009,36),7911870,0,0,0);r.material.roughness=.38,bt(s,12967896,-.26,.005,.42,.28,.005,.026),bt(s,11851472,.19,.006,.54,.091,.004,.021),sn(s),n.userData.level=(o,a,l)=>{let c=Math.max(0,Math.min(1,o));s.visible=c>.004;let h=.143*c,f=.192+.094*c;s.position.y=-.089+h,s.scale.set(f,1,f),s.rotation.set(Math.sin(a)*.018,0,Math.min(.17,l*.16))},n.userData.level(1,0,0)}function TM(n){bt(n,15321499,0,-.04,0,.153,.202,.129),Ke(n,new Ze(.064,.08,.078,16),ta,0,.148,0),Ic(n,cm,.029,.215,0,.188,.079,.081),Ic(n,ta,.143,.222,0,.063,.062,.075),Xe(n,ta,[[.051,.189,0],[.093,.136,0],[.082,.089,0]],.019),bt(n,16773838,0,-.047,.123,.086,.093,.014),bt(n,7442781,.009,-.047,.139,.035,.042,.008).rotation.z=-.55}function AM(n){Ke(n,new Ze(.245,.172,.241,18),Rc,0,-.024,0);for(let t=0;t<3;t++)ea(n,t===2?10053954:13082217,.19+t*.026,.014,0,-.1+t*.094,0);Xe(n,Rc,[[-.224,.08,0],[-.164,.271,0],[0,.32,0],[.168,.27,0],[.23,.08,0]],.026);for(let t=0;t<3;t++){let e=Math.sin(t*2.1)*.126,i=Math.cos(t*2.1)*.116;bt(n,15768382,e,.119,i,.096,.09,.095),bt(n,6850901,e+.022,.2,i,.04,.015,.02)}}function na(n){let t=new Gt;if(t.name="Tool_"+n,n==="water")return wM(t),t;if(n==="rod"){let e=[0,-.039,-.158],i=[.035,.703,1.115];Xe(t,11437649,[e,[.002,.137,.15],[.013,.376,.55],[.024,.6,.9],i],.019),Xe(t,8608832,[e,[0,.033,-.04],[.002,.102,.091]],.038);for(let[r,o]of[[.112,.109],[.405,.59],[.657,1.007]])Xe(t,15255167,[[.011,r-.008,o-.014],[.013,r+.008,o+.014]],.023);bt(t,6325882,.01,-.01,.077,.049,.052,.031),sn(t);let s=new ve;return s.name="Rod_eye",s.position.set(...i),t.add(s),t}else n==="spray"?TM(t):n==="pick"?AM(t):n==="feed"?(bt(t,12558718,0,-.028,0,.183,.226,.135),bt(t,6916180,0,.117,0,.122,.024,.089),bt(t,13216383,0,.169,0,.123,.082,.088),bt(t,16246462,0,-.034,.125,.087,.084,.012),bt(t,8293973,0,-.032,.141,.024,.05,.009).rotation.z=.42):n==="repair"?(Ke(t,new Ze(.032,.042,.37,10),Rc,0,.033,0),bt(t,8755082,0,.211,0,.152,.079,.072),Ic(t,6387566,.116,.209,0,.088,.125,.131)):(Xe(t,Rc,[[0,.158,0],[0,.01,0],[0,-.123,0]],.037),bt(t,7837834,0,-.206,.004,.121,.158,.034),Xe(t,12044723,[[0,-.107,.027],[0,-.207,.041],[0,-.298,.018]],.009),ea(t,9990216,.045,.014,0,.135,0));return sn(t),t}function hm(){let n=new Gt;n.name="Bamboo_back_basket";let t=new Gt;n.add(t);let e=13080155,i=9199932,s=Ke(t,new On([[.02,-.23],[.17,-.23],[.23,-.18],[.3,.13],[.3,.19],[.272,.19],[.26,.13],[.19,-.15],[.03,-.17]].map(([l,c])=>new st(l,c)),24),e,0,0,0);s.scale.z=.79;for(let l=0;l<5;l++){let c=-.18+l*.085,h=.22+.02*l,f=ea(t,l===4?i:14464889,h,l===4?.02:.012,0,c,0);f.scale.y=.79}for(let l=0;l<14;l++){let c=l*Math.PI/7,h=[];for(let f=0;f<=4;f++){let u=.21+f*.023,d=c+f*.052;h.push([Math.sin(d)*u,-.18+f*.087,Math.cos(d)*u*.79])}Xe(t,l%2?14134122:10778956,h,.009)}for(let l of[-1,1])Xe(t,8937790,[[l*.2,.13,.08],[l*.25,.33,.18],[l*.22,.38,.37],[l*.2,.24,.46],[l*.27,-.05,.35],[l*.21,-.14,.11]],.021);sn(t);let r=new Gt;n.add(r);let a=[[-.1,.07,-.06],[.1,.07,-.04],[0,.1,.075],[-.14,.16,.035],[.12,.18,.03],[0,.21,-.065]].map(([l,c,h],f)=>{let u=new Gt;return r.add(u),u.position.set(l,c,h),bt(u,f%2?15964729:15894065,0,0,0,.098,.09,.095),bt(u,6523463,.031,.087,.004,.048,.012,.023).rotation.z=.18,sn(u),u.visible=!1,u});return n.userData.fill=l=>a.forEach((c,h)=>c.visible=h<l),n}var EM=new Ne(1,24,16),CM=new Ne(1,16,12),RM=new Ne(1,32,22),pm=new Te({vertexColors:!0,roughness:.88}),Rs=Math.PI*2;function Ke(n,t,e,i,s,r){let o=new Kt(t,new Te({color:e,roughness:.92}));return o.position.set(i,s,r),n.add(o),o}function Hi(n,t,e,i,s,r,o,a){let l=Ke(n,EM,t,e,i,s);return l.scale.set(r,o,a),l}function Ic(n,t,e,i,s,r,o,a){return Ke(n,new Be(r,o,a),t,e,i,s)}function Xe(n,t,e,i){let s=new An(e.map(r=>new U(...r)));return Ke(n,new Bn(s,Math.min(20,e.length*4),i,6,!1),t,0,0,0)}function bt(n,t,e,i,s,r,o,a){let l=Ke(n,Math.max(r,o,a)>.145?RM:CM,t,e,i,s);return l.scale.set(r,o,a),l}function ia(n,t,e,i,s){let r=new Gt;return r.name=t,r.position.set(e,i,s),n.add(r),r}function sn(n){let t=n.children.filter(r=>r.isMesh);if(!t.length)return;let e=t.map(r=>{r.updateMatrix();let o=r.geometry.clone().applyMatrix4(r.matrix);o.deleteAttribute("uv"),o.index||o.setIndex(Array.from({length:o.attributes.position.count},(h,f)=>f));let a=r.material.color,l=new Uint8Array(o.attributes.position.count*3),c=a.toArray().map(h=>Math.round(h*255));for(let h=0;h<l.length;h+=3)l.set(c,h);return o.setAttribute("color",new Ge(l,3,!0)),o.normalizeNormals(),r.material.dispose(),n.remove(r),o}),i=Cr(e);i.computeBoundingSphere();let s=new Kt(i,pm);n.add(s),e.forEach(r=>r.dispose())}function yi(n,t,e,i,s=0){let r=new On(e.map(a=>new st(...a)),48),o=r.attributes.position;for(let a=0;a<o.count;a++){let l=o.getX(a),c=o.getZ(a),h=o.getY(a),f=Math.atan2(l,c),u=1+s*Math.cos(10*f)*(1-ze.smoothstep(h,0,.42));o.setXYZ(a,l*u,h,c*u*i)}return r.computeVertexNormals(),Ke(n,r,t,0,0,0)}var ii=16104344,Xu=3418149,qu=4337963,mm=16379606,Rr=16775138;function IM(n,t,e,i,s,r){for(let o of[-1,1])bt(n,r,t+o*s*.53,e,i,s*.62,s*.31,s*.23).rotation.z=o*.35;bt(n,r,t,e,i+.012,s*.25,s*.27,s*.22)}function addShell(parent,y0,y1,rings,segs,radFn,colHex,mask){let pos=[],col=[],idx=[],tint=new Yt(colHex),out=new Yt,skin=new Yt(16373672),warm=new Yt(15904930);for(let i=0;i<=rings;i++){let v=i/rings,y=y0+(y1-y0)*v;for(let j=0;j<=segs;j++){let th=j/segs*Rs,r=radFn(y,th),front=Math.cos(th),side=Math.abs(Math.sin(th));pos.push(Math.sin(th)*r,y,front*r*.9+.03);if(colHex)out.copy(tint);else{let cheek=y>-.02&&y<.1?Math.exp(-(((y-.04)/.07)**2))*Math.pow(side,1.4)*Math.max(0,front):0;out.copy(skin).lerp(warm,Math.min(.38,cheek*.5))}col.push(out.r,out.g,out.b)}}for(let i=0;i<rings;i++)for(let j=0;j<segs;j++){let th=j/segs*Rs,y=y0+(y1-y0)*(i/rings);if(mask&&!mask(y,th))continue;let a=i*(segs+1)+j;idx.push(a,a+1,a+segs+1,a+1,a+segs+2,a+segs+1)}let g=new xe;g.setAttribute("position",new Ht(pos,3)),g.setAttribute("color",new Ht(col,3)),g.setIndex(idx),g.computeVertexNormals();let m=new Kt(g,pm);return m.receiveShadow=!1,parent.add(m),m}function skinR(y,th){let cy=y+.02,ny=(cy+.5)/.96,s=Math.sin(Math.PI*Math.min(1,Math.max(0,ny))),r=.07+.4*Math.pow(Math.max(0,s),.62);ny<.24&&(r*=.58+.42*(ny/.24));let side=Math.abs(Math.sin(th)),cheek=Math.exp(-(((cy+.01)/.13)**2));r+=.05*Math.pow(side,1.1)*cheek;let nose=Math.exp(-(((cy+.012)/.055)**2))*Math.pow(Math.max(0,Math.cos(th)),7),bridge=Math.exp(-(((cy-.02)/.075)**2))*Math.pow(Math.max(0,Math.cos(th)),10);return r+.135*nose+.055*bridge}function PM(n){let t=ia(n,"Face",0,1.64,.02);let e=(o,a)=>.073+.439*Math.sqrt(Math.max(.01,1-(o/.509)**2-((a+.015)/.5)**2));for(let o of[-1,1]){bt(t,ii,o*.482,-.07,.09,.07,.09,.07),bt(t,15245699,o*.5,-.06,.16,.034,.048,.024);let a=o*.19,l=.09,c=e(a,l),h=bt(t,5124908,a,l,c,.12,.15,.055);h.rotation.y=o*.28,bt(t,7751475,a+o*.006,l-.04,c+.03,.052,.05,.02),bt(t,16775134,a-.02,l+.04,c+.04,.03,.03,.012),bt(t,16174498,a+.028,l-.05,c+.038,.014,.014,.008),Xe(t,Xu,[[a-o*.07,l+.08,c-.02],[a,l+.11,c-.01],[a+o*.08,l+.05,c-.04]],.011),Xe(t,qu,[[o*.12,.16,e(.12,.16)],[o*.2,.18,e(.2,.17)],[o*.28,.15,e(.28,.14)]],.012);let f=bt(t,15770002,o*.3,-.07,e(.3,-.07)*.92,.07,.032,.012);f.rotation.y=o*.5;bt(t,ii,o*.5,-.06,0,.055,.09,.035).rotation.z=o*.15,bt(t,15238948,o*.52,-.06,.02,.03,.05,.02)}sn(t);addShell(t,-.5,.46,28,36,skinR,0,null);addShell(t,-.4,.5,24,36,(y,th)=>skinR(y,th)+.06+(Math.cos(th)<.3?.04:0)+(y>.18?.02:0),3418149,(y,th)=>Math.cos(th)<.4||y>.3);addShell(t,.11,.34,10,48,(y,th)=>{let a=Math.atan2(Math.sin(th),Math.cos(th)),lock=Math.cos(a*5.2);return skinR(y,th)+.026+(lock>.25?.01:0)},3418149,(y,th)=>{if(Math.cos(th)<.52||y<.14||y>.33)return!1;let a=Math.atan2(Math.sin(th),Math.cos(th)),lock=Math.cos(a*5.2);return lock>-.08&&y>.33-(.16+.05*Math.max(0,lock))});for(let o of[-1,1])Xe(t,Xu,[[o*.2,.2,.28],[o*.3,.16,.12],[o*.27,.12,-.02]],.012);Xe(t,13593170,[[-.07,-.15,.46],[0,-.175,.48],[.07,-.15,.46]],.011);return t}function LM(n){let t=ia(n,"Straw_hat",0,.3,-.02);t.rotation.set(-.2,0,-.04),yi(t,14462577,[[0,.06],[.28,.07],[.55,.085],[.74,.1],[.86,.13],[.9,.145],[.9,.07],[.74,.05],[.5,.04],[.22,.045],[0,.05]],.96),yi(t,14724713,[[.5,.052],[.5,.14],[.44,.251],[.33,.317],[.16,.345],[0,.348]],.94);for(let[e,i]of[[.589,.049],[.666,.047],[.749,.059],[.831,.087]]){let s=Ke(t,new Kn(e,.009,5,60),13146461,0,i,0);s.rotation.x=Math.PI/2,s.scale.y=.94}yi(t,10315081,[[.505,.076],[.506,.086],[.493,.148],[.486,.155]],.94);for(let e=0;e<32;e++){let i=e*Rs/32,s=bt(t,15648394,Math.cos(i)*.789,.074,Math.sin(i)*.745,.033,.005,.008);s.rotation.y=-i-.36}for(let e of[-1,1])bt(t,8098388,.37+e*.087,.122,.314,.085,.027,.036).rotation.z=e*.53;for(let e=0;e<5;e++){let i=e*Rs/5;bt(t,Rr,.37+Math.cos(i)*.045,.15+Math.sin(i)*.045,.327,.044,.041,.022)}return bt(t,15380825,.37,.15,.349,.034,.033,.022),sn(t),t}function um(n,t){let e=ia(n,"Leg_"+(t>0?"R":"L"),t*.174,.62,0);bt(e,4933969,0,-.221,0,.192,.301,.192);for(let i=0;i<12;i++){let s=i*2.39996,r=-.09-i%4*.079,o=.188*Math.sqrt(1-((r+.22)/.304)**2);bt(e,10984854,Math.sin(s)*o,r,Math.cos(s)*o,.014,.012,.014)}bt(e,Rr,0,-.46,0,.1,.08,.11);let shoe=yi(e,9057302,[[.012,0],[.06,.02],[.078,.05],[.055,.09],[.016,.1]],1.25);shoe.rotation.x=1.2,shoe.position.set(0,-.56,.04),shoe.scale.set(1.15,.72,1.45);let sole=yi(e,6708308,[[.02,0],[.07,.01],[.075,.025],[.02,.032]],1.4);return sole.rotation.x=1.25,sole.position.set(0,-.605,.05),sole.scale.set(1.25,.45,1.55),sn(e),e}function fm(n,t){let e=new Gt,i=t===1?-.2:-.301,s=t===3?.161:.145;bt(e,t===3?12019525:mm,n*.052,t===1?-.096:-.163,0,s,t===1?.14:.208,s),!t&&bt(e,mm,n*.05,-.08,.012,.185,.048,.185),!t&&bt(e,15258288,n*.052,-.25,.02,.142,.024,.142),bt(e,t===3?13601126:Rr,n*.054,i,0,.123,.055,.121),t===1&&bt(e,ii,n*.055,-.292,.012,.081,.104,.08),bt(e,ii,n*.055,-.386,.025,.096,.12,.095),bt(e,ii,n*.006,-.37,.088,.053,.072,.045);let cuff=Ke(e,new Kn(.1,.018,6,22),13615336,n*.05,t===1?-.2:-.28,0);return cuff.rotation.x=Math.PI/2,sn(e),e}function DM(n){let t=yi(n,mm,[[.36,.006],[.42,.04],[.4,.12],[.37,.2],[.34,.3],[.3,.42],[.23,.52]],.82,.12);t.position.y=.64;let collar=yi(n,15127476,[[.12,0],[.2,.02],[.24,.07],[.18,.11],[.14,.06],[.13,0]],.9);collar.position.set(0,1.16,.03);for(let e=0;e<18;e++){let i=e*Rs/18;bt(n,Rr,Math.sin(i)*.272,1.13+.04*(1-Math.cos(i)),Math.cos(i)*.226,.073,.082,.074)}for(let e of[-1,1])bt(n,Rr,e*.127,1.119,.2,.138,.077,.082).rotation.z=e*.26}function NM(n){let t=new Gt;if(n!==3&&DM(t),n===0||n===1){for(let e=0;e<2;e++)bt(t,13414275,0,1.008-e*.091,.268,.017,.016,.009);if(n===0){bt(t,15258288,0,.96,.34,.038,.42,.016);for(let s of[-1,1])Xe(t,15258288,[[s*.11,.72,.3],[s*.08,.98,.34],[s*.06,1.15,.28]],.009);let hem=yi(t,15127476,[[.4,0],[.43,.016],[.38,.036]],.88,.04);hem.position.y=.63}if(n===1){for(let e of[-1,1]){let i=bt(t,8563099,e*.105,1.153,.203,.154,.054,.083);i.rotation.z=e*.29}bt(t,7444874,.124,1.084,.276,.06,.071,.04).rotation.z=-.28,bt(t,10798255,.163,1.028,.267,.05,.095,.025).rotation.z=.41}}if(n===2){let e=yi(t,13276772,[[.355,.02],[.374,.055],[.359,.2],[.345,.328],[.265,.42]],.845,.025);e.position.y=.732;for(let i of[-1,1])Xe(t,15716001,[[i*.25,1.129,.157],[i*.147,1.057,.243],[i*.023,.964,.282],[i*.019,.765,.301]],.012),bt(t,11895635,i*.217,.847,.238,.082,.061,.021).rotation.y=i*.45;for(let i=0;i<2;i++)bt(t,8478274,.035,.918-i*.092,.295,.022,.021,.012)}if(n===3){let e=yi(t,12152656,[[.37,0],[.417,.078],[.405,.27],[.371,.43],[.28,.56],[.226,.58]],.85,.015);e.position.y=.634;for(let s of[-1,1])bt(t,10968901,s*.216,.811,.275,.093,.066,.018).rotation.y=s*.44,Xe(t,13933173,[[s*.153,.854,.319],[s*.212,.861,.297],[s*.27,.866,.256]],.011);for(let s=0;s<3;s++)bt(t,15254687,0,1.044-s*.108,.317+s*.009,.023,.022,.014);bt(t,7767919,0,1.169,.012,.333,.095,.266),bt(t,9083774,0,1.204,.018,.307,.072,.259);let i=bt(t,8228981,.185,1.042,.251,.076,.179,.045);i.rotation.z=.22,Xe(t,12831402,[[.144,.963,.291],[.195,.97,.296],[.251,.986,.277]],.012),Xe(t,12831402,[[.151,.938,.287],[.201,.945,.29],[.25,.961,.274]],.008)}return sn(t),t}function Yu(n,t,e,i,s,r,o,a){let c=[],h=[],f=[],u=(m,x,M,y)=>{c.push(Math.sin(m)*M,x,Math.cos(m)*M*i),h.push(y.r,y.g,y.b)},d=new Yt(r),g=new Yt(o),v=new Yt(a);for(let m=0;m<28;m++){let x=m*Rs/28,M=(m+1)*Rs/28,y=(x+M)*.5,w=c.length/3;u(x,t,e,d),u(M,t,e,d),u(M,t+s,e*.958,g),u(x,t+s,e*.958,g),u(y,t+s*(m%2?.28:.72),e*.99,v),f.push(w,w+1,w+4,w+1,w+2,w+4,w+2,w+3,w+4,w+3,w,w+4)}let p=new xe;p.setAttribute("position",new Ht(c,3)),p.setAttribute("color",new Ht(h,3)),p.setIndex(f),p.computeVertexNormals(),n.add(new Kt(p,pm))}function dm(n,t,e,i,s){for(let r=0;r<6;r++){let o=r*Math.PI/3,a=Math.sin(o),l=Math.cos(o),c=bt(n,15007736,t+a*s*.48,e+l*s*.48,i,.008,s*.55,.006);c.rotation.z=-o;for(let h of[-1,1]){let f=bt(n,14152687,t+a*s*.63+h*l*s*.11,e+l*s*.63-h*a*s*.11,i,.006,s*.2,.004);f.rotation.z=-o-h*.69}}}function Pc(n,t,e=!1){let i=new Gt,s=t==="ocean";if(e){bt(i,s?ii:13361131,0,-.286,0,.102,.246,.103),bt(i,s?11565899:8436432,0,-.557,.052,.139,.069,.192),bt(i,s?ii:13233134,0,-.526,.048,.123,.062,.161);let r=bt(i,s?12021584:9029846,0,-.519,.151,.122,.029,.054);r.rotation.z=n*.13}else bt(i,ii,n*.051,-.177,0,.096,.212,.101),bt(i,ii,n*.056,-.37,.018,.094,.122,.096),bt(i,ii,n*.006,-.351,.082,.047,.069,.04),s?(bt(i,15243127,n*.044,-.102,0,.119,.048,.111),bt(i,16499333,n*.052,-.268,.003,.098,.022,.103)):(bt(i,10214618,n*.042,-.13,0,.117,.168,.114),bt(i,9949140,n*.049,-.27,.005,.094,.118,.096),bt(i,14808816,n*.056,-.318,.006,.1,.024,.102));return sn(i),i}function UM(){let n=new Gt,t=new Gt,e=yi(n,13871989,[[.422,0],[.455,.054],[.423,.151],[.367,.281],[.292,.392]],.82,.044);e.position.y=.397;let i=yi(n,13725525,[[.359,0],[.351,.087],[.316,.232],[.299,.32],[.226,.401]],.86,.025);i.position.y=.762;for(let s of[-1,1]){let r=bt(n,14252129,s*.218,1.13,.088,.066,.079,.155);r.rotation.z=s*.15}for(let s=0;s<22;s++){let r=s*Rs/22,o=Math.sin(r),a=Math.cos(r);Xe(n,s%2?14992276:12884327,[[o*.315,.755,a*.258],[o*.388,.62,a*.319],[o*.449,.467,a*.369]],.009)}for(let s=0;s<9;s++){let r=(s/8-.5)*1.7,o=Math.sin(r)*.26,a=bt(n,16771006,o,1.09+.081*Math.abs(r),Math.cos(r)*.252,.03,.028,.014);a.rotation.z=r*.76}bt(n,3771523,0,1.042,.275,.038,.053,.015);for(let s=0;s<3;s++){let r=bt(t,6520148,.37+s*.043,.34+Math.sin(s)*.044,.174,.047,.11,.033);r.rotation.z=.33+s*.41}for(let s=0;s<5;s++){let r=s*Rs/5,o=bt(t,16771260,.363+Math.sin(r)*.071,.349+Math.cos(r)*.068,.251,.046,.07,.026);o.rotation.z=-r}return bt(t,15837523,.363,.349,.278,.04,.04,.02),sn(n),sn(t),Yu(n,.422,.459,.82,.074,13078114,16769190,10318924),Yu(n,.746,.367,.86,.075,5603188,14340760,4357239),{body:n,headdress:t}}function FM(){let n=new Gt;n.position.set(0,1.152,-.045);let t=24,e=9,i=[],s=[],r=[],o=new Yt(12645357),a=new Yt(10407909),l=new Yt;for(let f=0;f<=e;f++){let u=f/e;for(let d=0;d<=t;d++){let g=d/t,v=Math.PI*(.39+g*1.22),p=.274+.3*u+.02*Math.cos(g*Math.PI*12)*u,m=-u*(.76+.1*Math.sin(Math.PI*g))+.036*Math.cos(8*Math.PI*g)*u*u;if(i.push(Math.sin(v)*p,m,Math.cos(v)*p*.95-.099*u),l.copy(o).lerp(a,u),s.push(l.r,l.g,l.b),d<t&&f<e){let x=f*(t+1)+d;r.push(x,x+t+1,x+1,x+1,x+t+1,x+t+2)}}}let c=new xe;c.setAttribute("position",new Ht(i,3)),c.setAttribute("color",new Ht(s,3)),c.setIndex(r),c.computeVertexNormals();let h=new Kt(c,new Te({vertexColors:!0,side:Ue,transparent:!0,opacity:.61,depthWrite:!1,roughness:.55}));return n.add(h),n}function OM(){let n=new Gt,t=new Gt,e=yi(n,6666177,[[.421,0],[.469,.048],[.462,.14],[.392,.315],[.317,.567],[.29,.634]],.84,.051);e.position.y=.187;let i=yi(n,6600637,[[.315,0],[.315,.094],[.297,.233],[.271,.338],[.231,.389]],.865);i.position.y=.795;for(let o of[-1,1])bt(n,12972010,o*.18,1.133,.15,.16,.049,.107).rotation.z=o*.29,Xe(n,12312284,[[o*.248,1.09,.152],[o*.17,.994,.214],[o*.032,.865,.268]],.012);dm(n,0,.622,.308,.072);for(let o of[-1,1])dm(n,o*.16,.353,.368,.048);bt(n,11069668,0,1.102,.259,.041,.055,.014);let s=[];for(let o=0;o<9;o++){let a=(o/8-.5)*2.04;s.push([Math.sin(a)*.465,.356+.043*Math.cos(a),Math.cos(a)*.376])}Xe(t,12969181,s,.021);for(let o=-2;o<=2;o++){let a=o*.31,l=Ke(t,new Ro(1),o%2?10607582:12709871,Math.sin(a)*.445,.406+(2-Math.abs(o))*.023,Math.cos(a)*.373);l.scale.set(.041+(2-Math.abs(o))*.01,.07+(2-Math.abs(o))*.021,.037),l.rotation.z=-o*.17}sn(n),sn(t),Yu(n,.22,.477,.84,.045,10737372,14940397,9226451);let r=FM();return n.add(r),{body:n,headdress:t,cape:r}}function gm(){let n=new Gt;n.name="\u5706\u5B9D";let t=[um(n,-1),um(n,1)],e=[ia(n,"Sleeve_L",-.291,1.12,0),ia(n,"Sleeve_R",.291,1.12,0)],i=PM(n),s=LM(i),r=new Map,o=new Map;am(i,s);let a=t.map(x=>x.children.slice()),l=null,c=0,h="seasonal";function f(){let x=h==="seasonal"?c:h;if(!o.has(x))if(h==="fresh")o.set(x,{body:NM(1),arms:[fm(-1,1),fm(1,1)]});else if(h==="warm")o.set(x,{body:NM(3),arms:[fm(-1,3),fm(1,3)]});else if(h==="seasonal")o.set(x,{body:NM(c),arms:[fm(-1,c),fm(1,c)]});else{let y=h==="ocean"?UM():OM();y.arms=[Pc(-1,h),Pc(1,h)],y.feet=[Pc(-1,h,!0),Pc(1,h,!0)],o.set(x,y)}let M=o.get(x);M!==l&&(l&&(l.body.removeFromParent(),l.headdress?.removeFromParent(),l.arms.forEach(y=>y.removeFromParent()),l.feet?.forEach(y=>y.removeFromParent())),l=M,n.add(l.body),e.forEach((y,w)=>y.add(l.arms[w])),s.visible=h==="seasonal",a.forEach(y=>y.forEach(w=>w.visible=h==="seasonal")),l.headdress&&i.add(l.headdress),l.feet&&t.forEach((y,w)=>y.add(l.feet[w])))}n.userData.setSeason=x=>{!Number.isInteger(x)||x<0||x>3||(x!==c&&(c=x,h==="seasonal"&&f()),applyOutfitChrome(h,c))},n.setCostume=n.userData.setCostume=x=>{!["seasonal","ice","ocean","fresh","warm"].includes(x)||(x!==h&&(h=x,f()),applyOutfitChrome(h,c))},f();let u=null,d="",g=1,v=1,p=null;n.userData.setWater=(x,M)=>{g=Math.max(0,Math.min(1,x/Math.max(M,1)))};let m=null;return n.userData.setBasket=(x,M=!1)=>{!m&&x<=0&&!M||(m||(m=hm(),m.position.set(0,.88,-.375),n.add(m)),m.visible=x>0||M,m.userData.fill(Math.max(0,Math.min(6,x))))},n.userData.basketMouth=x=>n.localToWorld(x.set(0,1.085,-.41)),n.userData.pickHand=x=>e[1].localToWorld(x.set(.058,-.38,.055)),n.userData.equip=x=>{if(x!==d){if(u&&u.removeFromParent(),x==="none"||x==="pick"){u=null,d=x;return}r.has(x)||r.set(x,na(x)),u=r.get(x),d=x,d==="water"?(u.position.set(0,.91,.363),n.add(u)):d==="rod"?(u.position.set(.18,.9,.31),n.add(u)):(u.position.set(.105,-.384,.132),e[1].add(u))}},n.userData.rodTip=x=>d==="rod"?u.getObjectByName("Rod_eye").getWorldPosition(x):null,n.userData.pose=(x,M,y=0,w=d,A=0)=>{let _=p===null?1:Math.max(0,Math.min(.18,x-p));p=x,v=ze.lerp(v,g,1-Math.exp(-_*7));let b=Math.sin(x*9),D=M*Math.cos(x*9),C=Math.sin(x*2.05);if(l.body.rotation.set(0,0,0),t.forEach(I=>{I.rotation.z=0}),e.forEach(I=>{I.rotation.y=0}),l.cape&&(l.cape.rotation.x=.055+M*.067*(1+b)+y*.07,l.cape.rotation.z=D*.025+C*.011),t.forEach((I,E)=>{I.rotation.x=(E?-1:1)*M*b*.44-.12*y}),e.forEach((I,E)=>{I.rotation.x=(E?1:-1)*M*b*.31,I.rotation.z=(E?1:-1)*(.16+D*.021)}),i.rotation.set(-.019+C*.013-y*.14,D*.034,.019+D*.024),s.rotation.z=-.105+D*.025,s.rotation.x=-.34+M*b*.021,n.position.y=.022+(1-Math.cos(x*18))*.02*M+(C+1)*.007*(1-M),n.rotation.x=M*.045+y*(d==="plant"?.31:.1),u&&u.rotation.set(0,0,0),u&&d==="water"){let I=w==="fill"?y:0,E=w==="water"?y:0;n.rotation.x=M*.032+I*.56+E*.17,n.position.y-=I*.065,i.rotation.x-=I*.17+E*.09,u.position.set(0,.918-v*.013-I*.147+E*.038,.363+I*.023+E*.059),u.rotation.set(E*.44-I*.13,0,-E*.27+D*.025);for(let[P,R]of[[0,-1],[1,1]])e[P].rotation.set(-.87+I*.47-E*(.18-R*.08),0,R*(-.015+D*.017)),t[P].rotation.x-=I*.28;u.userData.level(v,x*(M?8:2),E)}else if(d==="rod"&&u){let I=w==="cast"?Math.sin(Math.PI*Math.min(1,y/.5)):0,E=w==="cast"&&y>.5?Math.sin(Math.PI*(y-.5)*2):0,P=w==="reelFish"||w==="missFish"?Math.sin(Math.PI*y):0,R=w==="bite"?.048*Math.sin(x*16):0,F=I*.25-E*.15+P*.32;u.position.set(.15+.035*I,.88+I*.22+P*.18,.34+E*.11),u.rotation.set(-1.51*I+.3*E-.98*P+R,.03,-.1+I*.2),e[1].rotation.set(-.88-I*.98+E*.09-P*.76,.13,.03),e[0].rotation.set(-.68-I*.58-P*.38,.13,-.1),i.rotation.x=.055+E*.06-P*.16,n.rotation.x=-F}else if(w==="pick"&&d==="pick"){let I=Math.sin(Math.PI*Math.min(1,A/.65)),E=A>.46?Math.sin(Math.PI*(A-.46)/.54):0;e[1].rotation.set(-.2-1.68*I-.63*E,-.15*I+.48*E,.14+.18*I+.38*E),e[0].rotation.set(-.12-.9*I,-.1*I,-.15+.11*I),n.rotation.x=.18*I-.06*E,i.rotation.y=.12*I-.26*E,n.position.y+=.045*I}else if(y&&u){let I={water:1.04,plant:1.31,spray:.97,feed:.91,pick:1.48,repair:1.55}[d]??1;e[1].rotation.x=-I*y,e[0].rotation.x=-(d==="water"?.74:.28)*y,e[1].rotation.z=.16+y*.2,(d==="water"||d==="feed")&&(u.rotation.z=-y*.91),d==="repair"&&(u.rotation.x=-y*.55),d==="plant"&&(u.rotation.x=.67*y)}},n.userData.iceDance=(x,M,y=!1)=>{let w=ze.clamp(M,0,1),A=(R,F)=>ze.smoothstep(w,R,F),_=Math.sin(Math.PI*A(0,.24)),b=A(.17,.57),D=A(.17,.34)*(1-A(.62,.82)),C=A(.43,.6)*(1-A(.77,.91)),I=Math.sin(Math.PI*A(.78,1)),E=Math.sin(b*Math.PI*2),P=y?.35:1;e[0].rotation.set(-.12-_*.96-C*1.72,.08+_*.18,-.16-D*1.28),e[1].rotation.set(-.16-_*1.24-C*2.03,-.1-_*.31,.18+D*1.13),t[0].rotation.x=E*.46*P,t[1].rotation.x=-E*.35*P,t[1].rotation.z=-.19*Math.sin(b*Math.PI)*P,n.rotation.set(I*.32-C*.075,.1+b*(y?.12:Math.PI*2),.064*E*P),n.position.y=.025+(.063*(1-Math.cos(b*Math.PI*4))*.5+C*.024)*P,i.rotation.set(I*.2-C*.17,-E*.19,.071*E*P),l.body.rotation.set(C*.018,-E*.13*P,.055*E*P),l.cape&&l.cape.rotation.set(.055+D*.15,-E*.18*P,E*.12*P)},n.userData.pose(0,0),n}var Zu=new Map,rn=256,xm=2*Math.PI,_m={meadow:2.85,asphalt:2.4,gravel:1.55,soil:2.05,timber:2.8,lane:1.7,tile:.42},BM={meadow:17,asphalt:43,gravel:73,soil:109,timber:163,lane:191,tile:211};function zM(n){return()=>(n=Math.imul(1664525,n)+1013904223>>>0,n/4294967296)}function kM(n){let t=zM(BM[n]),e=new Uint8Array(rn*rn*4),i=(o,a,l,c,h,f)=>{let u=((a&255)*rn+(o&255))*4;e[u]+=f*(l-e[u]),e[u+1]+=f*(c-e[u+1]),e[u+2]+=f*(h-e[u+2])};function s(o,a,l,c,h,f,u,d,g){for(let v=Math.floor(a-c);v<=a+c+1;v++){let p=(v-a)/c,m=o+p*h;for(let x=Math.floor(m-l);x<=m+l+1;x++){let M=((x-m)/l)**2+p*p;M<1&&i(x,v,f,u,d,g*Math.min(1,(1-M)*3))}}}for(let o=0;o<rn;o++){let a=xm*o/rn;for(let l=0;l<rn;l++){let c=xm*l/rn,h=(o*rn+l)*4,f=(Math.sin(c+Math.sin(2*a))+.55*Math.sin(2*a+Math.cos(3*c))+.32*Math.sin(3*c-4*a))*.53,u=t()-.5,d,g,v;if(n==="meadow"){let p=168+f*28+u*18;d=p-26,g=p+8,v=p-38}else if(n==="asphalt"){let p=Math.sin(c*2+.18*Math.sin(a)+.06*Math.cos(3*a)),m=233+u*19+f*5+p*4;d=m+3,g=m,v=m-2}else if(n==="soil"){let p=Math.sin(5*a+.4*Math.sin(c)+.2*Math.sin(2*c-2*a)),m=Math.max(0,-p)**2.1,x=176+Math.max(0,p)*14-m*40+f*7+u*18;d=x+10,g=x-2,v=x-20}else if(n==="timber"){let plank=Math.floor((l+Math.sin(o*.07)*5)/22),seam=(l+Math.sin(o*.13)*4)%22<2,grain=Math.sin(o*.62+Math.sin(l*.03)*3),pore=Math.max(0,Math.sin(o*1.8+l*.2))**8,tone=198+Math.sin(plank*2.1)*18+grain*12-pore*34+f*3+u*5-(seam?40:0),warm=Math.sin(plank*1.7)*7;d=tone+10+warm,g=tone+warm*.2,v=tone-12}else if(n==="lane"){let grit=Math.sin(o*.85+l*.35)*7+Math.sin(o*2.4-l*1.1)*4,pack=Math.pow(Math.max(0,Math.sin(o*.17+l*.11)),2),p=132+u*11+f*5+grit-pack*26;d=p+16,g=p-8,v=p-30}else if(n==="tile"){let row=Math.floor(l/18),col=Math.floor((o+(row%2)*9)/26),lx=(o+(row%2)*9)%26,ly=l%18,seam=lx<2||ly<2,chip=lx>22&&ly>14,tone=188+((row*5+col*3)%6)*9+u*7-(seam?46:0)-(chip?28:0)+f*3,moss=(row+col)%8===0?-16:0;d=tone+8+moss,g=tone+moss*.5,v=tone-10}else{let p=210+u*18+f*12;d=p+6,g=p+2,v=p-8}e[h]=Math.max(0,Math.min(255,d)),e[h+1]=Math.min(255,g),e[h+2]=Math.min(255,v),e[h+3]=255}}if(n==="meadow")for(let o=0;o<780;o++){let a=t()*rn,l=t()*rn,c=.4+t()*1.05,ang=(t()-.5)*2.2,g=78+t()*46;s(a,l,1.35*c,1.7*c,ang,g,g+28,42+t()*18,.82),s(a+c*.6,l-c*.3,.7*c,.85*c,-ang*.4,g+30,g+48,50,.55),o%4===0&&s(a-c,l+c*.5,.45*c,.5*c,ang*.2,150,168,70,.5),o%6===0&&s(a,l,.38,.38,0,t()>.5?236:250,t()>.5?214:230,t()>.5?110:150,.75)}else if(n==="asphalt"||n==="gravel"){let o=n==="asphalt"?1800:1100;for(let a=0;a<o;a++){let l=t()*rn,c=t()*rn,h=n==="asphalt"?(.4+t()*1.4):(2.5+t()*11),f=t();h>1.6&&s(l+.4,c+.5,h,h*.7,.3,120,108,96,.5),s(l,c,h*(f>.7?1.15:.85),h*(f>.7?.55:.8),.35,f>.72?228:f<.25?88:160,f>.72?214:f<.25?80:148,f>.72?196:f<.25?70:136,.78)}}else if(n==="soil")for(let o=0;o<240;o++){let a=t()*rn,l=t()*rn,c=7+t()*16;s(a,l,c,c*.75,.4,132,96,62,.72),s(a-c*.2,l-c*.15,c*.45,c*.3,.2,78,56,36,.6),o%3===0&&s(a,l,c*.22,c*.18,0,196,176,130,.85)}else if(n==="lane")for(let o=0;o<420;o++){let a=t()*rn,l=t()*rn,c=3+t()*9;s(a,l,c,c*.55,.35,96,70,42,.8),o%2===0&&s(a,l,c*.4,c*3.2,.9,70,50,32,.6),o%3===0&&s(a,l,c*.7,c*.5,.2,176,148,102,.7)}else if(n==="tile")for(let o=0;o<380;o++){let a=t()*rn,l=t()*rn;s(a,l,1.2+t()*2.6,.7,.25,140,112,86,.6),o%5===0&&s(a,l,3.2,.5,.1,110,96,78,.45)}else for(let o=0;o<28;o++){let a=t()*rn,l=t()*rn,c=3+t()*5;s(a,l,c,c*.62,.5,120,86,58,.85),s(a,l,c*.35,c*.22,0,72,52,36,.9)}let r=new pi(e,rn,rn);return r.colorSpace=ke,r.wrapS=r.wrapT=Qi,r.generateMipmaps=!0,r.minFilter=Cn,r.magFilter=Ve,r.anisotropy=2,r.needsUpdate=!0,r.name="\u5730\u8868 \xB7 "+n,r}function GM(n){if(!_m[n])throw Error("Unknown ground material "+n);return Zu.has(n)||Zu.set(n,kM(n)),Zu.get(n)}function si(n,t,e=!1){n.updateWorldMatrix(!0,!1),e||(n.geometry=n.geometry.clone());let i=n.geometry,s=i.attributes.uv,r=i.attributes.position,o=i.attributes.normal,a=n.matrixWorld,l=new U,c=new U,h=_m[t];for(let f=0;f<s.count;f++)l.fromBufferAttribute(r,f).applyMatrix4(a),c.fromBufferAttribute(o,f).transformDirection(a),Math.abs(c.y)>.68?s.setXY(f,l.x/h,-l.z/h):Math.abs(c.x)>.5?s.setXY(f,l.z/h,l.y/h):s.setXY(f,l.x/h,l.y/h);return s.needsUpdate=!0,n.material=n.material.clone(),n.material.map=GM(t),n.material.roughness=t==="timber"?.72:t==="tile"?.78:t==="lane"?.86:t==="soil"?.94:.97,n}function lanePath(n){let rx=gn.roadX;function ribbon(y,half,amp,col,mat,trough){let seg=72,pos=[],colr=[],idx=[];for(let i=0;i<=seg;i++){let t=i/seg,z=-18+t*36.8,cx=rx+Math.sin(t*6.2)*amp+Math.sin(t*2.1+1.1)*.22,w=half+Math.sin(t*11.5)*.24+Math.abs(Math.sin(t*3.7))*.2,bite=i%3===0?.18:0,edge=y+Math.sin(t*8.4+1.2)*.016+(i%5===0?.018:0),mid=y-(trough||0)+Math.sin(t*15.5)*.01;pos.push(cx-w-bite,edge,z,cx+Math.sin(t*5.2)*.05,mid,z,cx+w+(i%4===0?.14:0),edge+(i%7===0?.012:0),z);let eg=trough?1:.98,pk=trough?.78:.94;colr.push(eg,eg,eg,pk,pk,pk,eg,eg,eg)}for(let i=0;i<seg;i++){let k=i*3;idx.push(k,k+3,k+1,k+1,k+3,k+4,k+1,k+4,k+2,k+2,k+4,k+5)}let g=new xe;g.setAttribute("position",new Ht(pos,3)),g.setAttribute("color",new Ht(new Float32Array(colr),3)),g.setAttribute("uv",new Ht(new Float32Array((seg+1)*6),2)),g.setIndex(idx),g.computeVertexNormals();let m=new Kt(g,wu(col));n.add(m),si(m,mat),m.material.vertexColors=!0,m.material.side=Ue;return m}ribbon(.03,2.15,.5,10518848,"gravel",0),ribbon(.085,1.12,.22,12625940,"lane",.05);let grass=new Ze(.12,.18,.42,5);for(let i=0;i<26;i++){let t=i/26,z=-16.2+t*33,side=i%2?1:-1,cx=rx+Math.sin(t*6.2)*.4,w=1.45+Math.sin(t*9)*.22+(i%3)*.08;si(pt(n,i%2?10066329:12037732,cx+side*(w-.05),.06,z,.46+(i%3)*.16,.02,.5+(i%4)*.12),"soil");let tu=new Kt(grass,new Te({color:7317562,roughness:1}));tu.position.set(cx+side*(w+.16),.16,z+(i%2)*.1),tu.scale.set(1.4,1.5+(i%3)*.4,1.4),n.add(tu)}for(let i=0;i<16;i++){let z=-15+i*2;si(pt(n,9070664,rx+Math.sin(i*1.4)*.18,.05,z,.72+(i%3)*.22,.012,.9),"lane")}n.userData.lane=!0}var snowTint=new Yt(16777215);function curveDrop(x,z){return -(x*x+z*z)/160}function farmH(x,z){let h=.04*Math.sin(x*.27+.8)+.028*Math.cos(z*.22+1.1),ad=Math.abs(x+10.8);if(ad<1.42)h=-.56;else if(ad<2.75){let t=(ad-1.42)/1.33,k=t*t*(3-2*t);h=-.56+k*.7}function pad(cx,cz,hx,hz,ty){let ax=Math.abs(x-cx)/hx,az=Math.abs(z-cz)/hz,t=Math.max(ax,az);if(t<1){let w=t<.78?0:(t-.78)/.22;h=h*w+(ty??.04)*(1-w)}}pad(-1.2,0,2,18.8,.03),pad(4.5,-5.1,4.5,4.4,.03),pad(4.5,5.1,4.5,4.4,.03),pad(-5,-13,3,2.6,.03),pad(4.4,-13,3,2.6,.03),pad(-5,13.4,3,2.6,.03),pad(5,13.2,2.8,2.3,.03),pad(-6.25,.5,1.4,1.4,.04),pad(-3.1,8.3,3.5,2.7,.03),pad(-3.3,-8.6,2.9,1.8,.03);if(Math.abs(z)>17.4&&Math.abs(z)<21.4&&x>-15&&x<16){let t=Math.max(0,Math.min(1,Math.min(Math.abs(z)-17.4,21.4-Math.abs(z))/.9));h=h*(1-t)+.05*t}function rim(d){return d<=0?0:1.8*Math.min(1,d/7)**2}h+=rim(Math.max(0,-z-22.5)),h+=rim(Math.max(0,z-22.5))*.8,h+=rim(Math.max(0,x-16))*.7;if(z>-.35&&z<1.55&&x>-8.28&&x<-7.05){let t=Math.max(0,Math.min(1,(-7.05-x)/1.23));let k=t*t*(3-2*t);h=h*(1-k)+.24*k}return h+curveDrop(x,z)}function walkH(x,z){if(x>=-12.5&&x<=-8.18&&z>=-.08&&z<=1.32)return .24+curveDrop(x,z);let h=farmH(x,z);for(let n of Pr){let lx=(x-n.x)*n.face,lz=(z-n.z)*n.face,az=Math.abs(lz);if(Math.abs(lx)<2.15&&az<1.95){let k=az<1.52?1:Math.abs(lx)<.92?(1.95-az)/.43:0;k=k<0?0:k>1?1:k;h+=.14*k*k*(3-2*k)}}return h}function glueCurve(root,skip){root.updateMatrixWorld(!0);let inv=new ge,v=new U,p=new U,qq=new hn,sc=new U,m4=new ge;root.traverse(obj=>{let a=obj;for(;a;){if(skip&&skip.includes(a))return;a=a.parent}if(obj.userData&&obj.userData.ground)return;if(obj.isInstancedMesh){for(let i=0;i<obj.count;i++){obj.getMatrixAt(i,m4),m4.decompose(p,qq,sc),v.copy(p).applyMatrix4(obj.matrixWorld),v.y+=curveDrop(v.x,v.z),inv.copy(obj.matrixWorld).invert(),v.applyMatrix4(inv),p.copy(v),m4.compose(p,qq,sc),obj.setMatrixAt(i,m4)}obj.instanceMatrix.needsUpdate=!0;return}if(!obj.isMesh||!obj.geometry||!obj.geometry.attributes||!obj.geometry.attributes.position)return;obj.geometry=obj.geometry.clone();let pos=obj.geometry.attributes.position;inv.copy(obj.matrixWorld).invert();for(let i=0;i<pos.count;i++){v.fromBufferAttribute(pos,i).applyMatrix4(obj.matrixWorld),v.y+=curveDrop(v.x,v.z),v.applyMatrix4(inv),pos.setXYZ(i,v.x,v.y,v.z)}obj.geometry.computeVertexNormals(),obj.geometry.computeBoundingSphere()})}function ym(n,t){let e=new We(66,72,64,68);e.rotateX(-Math.PI/2);let i=e.attributes.position,s=[];for(let o=0;o<i.count;o++){let a=i.getX(o),l=i.getZ(o),y=farmH(a,l);i.setY(o,y+.03);let nse=Math.sin(a*1.8)+Math.cos(l*1.45),tuft=.82+.1*Math.sin(a*2.4+l*.7)+.05*nse,dirt=Math.exp(-((Math.abs(a+1.2)-1.2)**2)/1.1)*.42,wet=Math.max(0,1-Math.abs(a+10.8)/2.8);wet=wet*wet;let r=tuft*(.7+dirt*.28)-wet*.25,gch=tuft*(.86-dirt*.32)-wet*.05,b=tuft*(.46+wet*.2)-dirt*.1;s.push(Math.max(0,Math.min(1.15,r)),Math.max(0,Math.min(1.15,gch)),Math.max(0,Math.min(1.15,b)))}e.setAttribute("color",new Ht(s,3)),e.computeVertexNormals();let r=new Kt(e,new Te({color:t,vertexColors:!0,roughness:.9}));return r.userData.baseColor=Float32Array.from(s),r.position.y=-.03,n.add(r),si(r,"meadow",!0),r.userData.ground=1,r}var vm=n=>n*n*(3-2*n),sa=()=>new ge;function Mm(n,t,e){let i=n?.getObjectByName("\u679D\u5934\u7EA2\u7F8E\u4EBA"),s=n?.getObjectByName("\u679C\u8482\u843C\u7247");if(!i?.isInstancedMesh||!i.count||!s)return null;let r=Array.from({length:i.count},(D,C)=>{let I=sa();return i.getMatrixAt(C,I),I}),o=Array.from({length:s.count},(D,C)=>{let I=sa();return s.getMatrixAt(C,I),I}),a=new U,l=new U,c=new U,h=new U,f=new U,u=new U,d=new U,g=new hn,v=new U,p=sa(),m=sa(),x=sa(),M=i.count,y=-1,w=!1,A=0;i.frustumCulled=s.frustumCulled=!1,t.userData.setBasket(e,!0);function _(D){let C=ze.clamp((D-.035)/.94,0,1)*M,I=Math.min(M-1,Math.floor(C));return[I,C-I]}function b(D){p.makeScale(0,0,0),i.setMatrixAt(D,p);for(let C=0;C<5;C++)s.setMatrixAt(D*5+C,p)}return{beat(D){return _(D)[1]},update(D){let[C,I]=_(D);if(y!==C){for(let R=Math.max(0,y);R<C;R++)b(R);y=C,w=!1}let E=I>=.94?C+1:C;E!==A&&(A=E,t.userData.setBasket(e+A,!0));let P=r[C];if(I>=.94)b(C);else if(I>.22){P.decompose(a,g,v),i.localToWorld(a),t.userData.pickHand(l),t.userData.basketMouth(c);let R=1;if(I<=.55)f.lerpVectors(a,l,vm(ze.clamp((I-.22)/.29,0,1)));else{w||(h.copy(l),w=!0);let F=ze.clamp((I-.55)/.39,0,1),G=Math.sin(Math.PI*F);f.lerpVectors(h,c,vm(F)),d.set(.21*G,.51*G,0).applyQuaternion(t.quaternion),f.add(d),R=1-.44*F}u.copy(f),i.worldToLocal(u),p.compose(u,g,v.multiplyScalar(R)),i.setMatrixAt(C,p),m.multiplyMatrices(p,x.copy(P).invert());for(let F=0;F<5;F++)s.setMatrixAt(C*5+F,x.multiplyMatrices(m,o[C*5+F]))}i.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0},finish(){r.forEach((D,C)=>i.setMatrixAt(C,D)),o.forEach((D,C)=>s.setMatrixAt(C,D)),i.instanceMatrix.needsUpdate=s.instanceMatrix.needsUpdate=!0,i.frustumCulled=s.frustumCulled=!0}}}var ra=new U;function Gn(n,t,e,i,s,r){let o=2*Math.PI*s/4,a=Math.max(r-2*s,0),l=Math.PI/4;ra.copy(t),ra[i]=0,ra.normalize();let c=.5*o/(o+a),h=1-ra.angleTo(n)/l;return Math.sign(ra[e])===1?h*c:a/(o+a)+c+c*(1-h)}var Lc=class n extends Be{constructor(t=1,e=1,i=1,s=2,r=.1){let o=s*2+1;if(r=Math.min(t/2,e/2,i/2,r),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:s,radius:r},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new U,c=new U,h=new U(t,e,i).divideScalar(2).subScalar(r),f=this.attributes.position.array,u=this.attributes.normal.array,d=this.attributes.uv.array,g=f.length/6,v=new U,p=.5/o;for(let m=0,x=0;m<f.length;m+=3,x+=2)switch(l.fromArray(f,m),c.copy(l),c.x-=Math.sign(c.x)*p,c.y-=Math.sign(c.y)*p,c.z-=Math.sign(c.z)*p,c.normalize(),f[m+0]=h.x*Math.sign(l.x)+c.x*r,f[m+1]=h.y*Math.sign(l.y)+c.y*r,f[m+2]=h.z*Math.sign(l.z)+c.z*r,u[m+0]=c.x,u[m+1]=c.y,u[m+2]=c.z,Math.floor(m/g)){case 0:v.set(1,0,0),d[x+0]=Gn(v,c,"z","y",r,i),d[x+1]=1-Gn(v,c,"y","z",r,e);break;case 1:v.set(-1,0,0),d[x+0]=1-Gn(v,c,"z","y",r,i),d[x+1]=1-Gn(v,c,"y","z",r,e);break;case 2:v.set(0,1,0),d[x+0]=1-Gn(v,c,"x","z",r,t),d[x+1]=Gn(v,c,"z","x",r,i);break;case 3:v.set(0,-1,0),d[x+0]=1-Gn(v,c,"x","z",r,t),d[x+1]=1-Gn(v,c,"z","x",r,i);break;case 4:v.set(0,0,1),d[x+0]=1-Gn(v,c,"x","y",r,t),d[x+1]=1-Gn(v,c,"y","x",r,e);break;case 5:v.set(0,0,-1),d[x+0]=Gn(v,c,"x","y",r,t),d[x+1]=1-Gn(v,c,"y","x",r,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Ju=ze.clamp,vi=ze.lerp;function Is(n){return n=Ju(n,0,1),n*n*(3-2*n)}var Sm=8;function bm(n){let t=new Gt;t.name="\u8FD4\u4E61 \xB7 \u66DC\u77F3\u9ED1\u7535\u52A8\u8F66",t.visible=!1,n.add(t);let e=(E,P=.5,R=.12)=>new Te({color:E,roughness:P,metalness:R}),i=e(2698548,.28,.38),s=e(3356994,.26,.32),r=e(2369577,.72),o=e(11122355,.32,.56),a=e(6714487,.44,.45),l=e(2697771,.89),c=e(4679024,.22,.38),h=e(1515299,.48),f=e(13021072,.76),u=e(12799552,.35),d=e(16379088,.25);d.emissive.setHex(7234888);let g=new Ne(1,20,12),v=new Ze(.376,.376,.205,24),p=new Ze(.255,.255,.025,18);function m(E,P,R,F=0,G=0,B=0){let j=new Kt(P,R);return E.add(j),j.position.set(F,G,B),j}function x(E,P,R,F,G,B,j,k){let Y=m(E,g,P,R,F,G);return Y.scale.set(B,j,k),Y}function M(E,P,R,F,G,B,j,k,Y=.07){return m(E,new Lc(B,j,k,2,Math.min(Y,B/2,j/2,k/2)),P,R,F,G)}function y(E,P,R,F){let G=new An(R.map(B=>new U(...B)));return m(E,new Bn(G,Math.max(6,R.length*3),F,5,!1),P)}function w(E,P,R){let F=[],G=[];for(let[k,Y,$,ut]of R)for(let Pt=0;Pt<24;Pt++){let J=Pt*Math.PI*2/24,mt=Math.sin(J),Et=Math.cos(J);F.push(Math.sign(Et)*Math.pow(Math.abs(Et),.58)*Y,($+ut)/2+Math.sign(mt)*Math.pow(Math.abs(mt),.64)*(ut-$)/2,k)}for(let k=0;k<R.length-1;k++)for(let Y=0;Y<24;Y++){let $=k*24+Y,ut=k*24+(Y+1)%24;G.push($,ut,$+24,ut,ut+24,$+24)}for(let k=1;k<23;k++){G.push(0,k+1,k);let Y=(R.length-1)*24;G.push(Y,Y+k,Y+k+1)}let j=new xe;return j.setAttribute("position",new Ht(F,3)),j.setIndex(G),j.computeVertexNormals(),m(E,j,P)}let A=x(t,e(9540731,1),0,.025,0,1.06,.018,1.98);A.material.transparent=!0,A.material.opacity=.44,A.material.depthWrite=!1;let _=new Gt;t.add(_),w(_,i,[[-1.95,.65,.43,.91],[-1.79,.89,.33,1.05],[-1.43,.99,.32,1.14],[-.8,1,.31,1.19],[.5,1.01,.31,1.15],[1.35,.95,.34,1.01],[1.84,.78,.44,.84],[1.98,.54,.5,.78]]),w(_,c,[[-1.56,.67,.99,1.05],[-1.31,.77,1.02,1.36],[-.77,.805,1.02,1.64],[-.27,.81,1.04,1.73],[.2,.79,1.02,1.69],[.65,.8,1.03,1.47],[1.08,.72,1,1.12]]),x(_,h,0,1.646,-.23,.68,.097,.71);for(let E of[-1,1])y(_,s,[[E*.72,1.08,-1.45],[E*.75,1.47,-.96],[E*.7,1.66,-.49],[E*.7,1.63,.19],[E*.76,1.42,.62],[E*.79,1.11,1]],.042),y(_,h,[[E*.8,1.12,-1.25],[E*.82,1.14,0],[E*.8,1.13,.87]],.032),y(_,h,[[E*.82,1.14,.16],[E*.75,1.61,.06]],.037),x(_,i,E*1.006,1.12,.7,.13,.073,.17),y(_,r,[[E*.94,.38,-1.2],[E*1.02,.37,-.44],[E*.99,.38,1.06]],.063),y(_,d,[[E*.89,.88,1.47],[E*.79,.847,1.69],[E*.59,.815,1.84]],.037),y(_,u,[[E*.89,.94,-1.57],[E*.82,.94,-1.79],[E*.55,.94,-1.87]],.04),M(_,a,E*.973,1.02,.19,.025,.035,.17,.012);y(_,r,[[-.65,.51,1.82],[0,.46,1.96],[.65,.51,1.82]],.045),M(_,f,0,.59,1.955,.53,.12,.035,.012),y(_,o,[[-.11,.805,1.89],[0,.824,1.904],[.11,.805,1.89]],.009),y(_,o,[[0,.82,1.906],[0,.755,1.936]],.011);let b=[];for(let E of[-.94,.94])for(let P of[-1.2,1.14]){let R=new Gt;R.position.set(E,.389,P),t.add(R),b.push(R),m(R,v,l).rotation.z=Math.PI/2;let F=Math.sign(E)*.106;m(R,p,o,F,0,0).rotation.z=Math.PI/2;for(let G=0;G<5;G++){let B=G*Math.PI*2/5,j=x(R,a,F*1.12,Math.cos(B)*.132,Math.sin(B)*.132,.012,.122,.043);j.rotation.x=B+.22}x(R,h,F*1.18,0,0,.017,.055,.055)}let D=new Gt;_.add(D),D.position.set(-.93,.55,-.02),M(D,i,0,.3,-.44,.105,.57,.88,.08),M(D,h,0,.72,-.45,.06,.34,.79,.07).rotation.z=-.17,M(D,c,-.014,.73,-.45,.069,.28,.69,.066).rotation.z=-.17,M(D,o,-.062,.48,-.68,.02,.037,.18,.015),M(D,f,.072,.35,-.45,.035,.37,.65,.055);let C=!1;function I(E){let P=Ju(E,0,Sm),R=1-Math.pow(1-Ju(P/2.5,0,1),2.25);t.visible=C,t.position.set(-1.15,0,vi(-21.2,-14.85,R));let F=P>=2.15&&P<=2.85?Math.sin((P-2.15)/.7*Math.PI)*.024:0;_.rotation.x=F,b.forEach(Pt=>Pt.rotation.x=-R*6.35/.376);let G=Is((P-2.5)/.78)*(1-Is((P-5.7)/.85));D.rotation.y=G*1.12;let B=Is((P-3.3)/1.23),j=Is((P-4.53)/.47),k=Is((P-5)/1.6),Y=t.position.x+vi(-.91,-1.73,B)-k*.12,$=t.position.z-.57+B*.1+k*1.88,ut=P>=3.31;return{x:Y,y:ut?(1-B)*.11:0,z:$,angle:vi(-Math.PI/2,.25,j),walking:ut&&(P<4.53||P>5&&P<6.6),visible:ut,lookX:vi(-1.1,-2.81,Is((P-3.1)/3.65)),lookY:vi(1,1.17,k),lookZ:t.position.z+vi(-.18,1.16,k),cameraX:vi(-2.45,-2.37,k),cameraY:vi(4.55,3.35,k),cameraZ:t.position.z+vi(6.4,7.5,k),width:vi(7.45,5.35,Is((P-3.1)/3.65)),done:P>=Sm}}return{start(){return C=!0,I(0)},sample:I,finish(){C=!1,t.visible=!1},car:t}}var $u=[7587252,6466728,8437168,8361640];function VM(n,t){let e={time:{value:0},tint:{value:new Yt($u[0])},cold:{value:0},halfWidth:{value:n/2}},i=new zn({uniforms:e,transparent:!0,depthWrite:!1,vertexShader:`varying vec2 place;
      void main(){
        place=vec2(position.x,-position.y);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);
      }`,fragmentShader:`
      varying vec2 place;
      uniform float time;
      uniform vec3 tint;
      uniform float halfWidth;
      uniform float cold;
      void main(){
        float bank=abs(place.x)/halfWidth;
        float downstream=place.y-time*.28*(1.-cold*.72);
        float wave=sin(downstream*3.2+place.x*1.6)*.5+.5;
        float rip=sin(downstream*8.4+place.x*3.2)*.5+.5;
        float silt=smoothstep(.25,.8,sin(place.y*.5+place.x*1.05+time*.1));
        float glint=smoothstep(.84,.98,sin(downstream*6.2+place.x*2.6))*smoothstep(.25,.85,wave)*smoothstep(.3,.8,rip);
        vec3 deep=mix(mix(vec3(.12,.38,.4),tint,.28),vec3(.52,.64,.74),cold);
        vec3 shall=mix(mix(vec3(.4,.66,.55),tint,.35),vec3(.8,.88,.93),cold);
        vec3 sky=mix(vec3(.93,.9,.78),vec3(.84,.9,.94),cold);
        vec3 water=mix(deep,shall,smoothstep(.15,.95,bank));
        water=mix(water,sky,.12+.14*wave*(1.-cold*.6)+.1*rip);water+=vec3(.07,.09,.05)*(rip-.5)*(1.-cold*.4);
        water=mix(water,vec3(.32,.4,.3),silt*.1*(1.-bank)*(1.-cold));
        water+=vec3(.22,.2,.12)*glint*.4*(1.-cold*.45);
        water=mix(water,vec3(.86,.93,.98),cold*.55);
        float alpha=mix(.9,.55,bank);
        gl_FragColor=vec4(water,alpha);
        #include <colorspace_fragment>
      }`}),s=new Kt(new We(n,t,2,32),i);return s.rotation.x=-Math.PI/2,s.position.y=-.07,s.renderOrder=3,s}function HM(n,t,e,i,s){for(let r=0;r<4;r++){let o=s*2.4+r*1.63,a=_e(n,r%2?7836749:9480806,t+.09*Math.cos(o),.28,e+.12*Math.sin(o),.028,.29+r%2*.1,.044);a.rotation.z=i*(-.22+r*.13),a.rotation.x=Math.sin(o)*.27}s%2===0&&(_e(n,7245143,t,.39,e,.016,.38,.016),_e(n,9661254,t,.72,e,.043,.13,.043))}function WM(n,t,e,i,s){if(i===0){Ee(n,10731374,t,.28,e,.15,.16,.16);for(let r=0;r<5;r++){let o=r*Math.PI*.4+s,a=_e(n,r%2?7578979:8828023,t+Math.cos(o)*.11,.23,e+Math.sin(o)*.11,.13,.14,.09);a.rotation.y=-o,a.rotation.z=-.28}}else if(i===1){Ee(n,15114323,t,.202,e,.094,.094,.08);for(let r=0;r<3;r++){let o=s+r*2.1,a=_e(n,7510091,t+.04*Math.cos(o),.32,e+.04*Math.sin(o),.042,.14,.042);a.rotation.x=Math.sin(o)*.45,a.rotation.z=Math.cos(o)*.45}}else if(i===2){Ee(n,15067057,t,.23,e,.073,.13,.073);for(let r=-1;r<=1;r++)_e(n,r===0?6593150:8628855,t+r*.042,.39,e,.032,.2,.043).rotation.z=-r*.23}else{pt(n,11635297,t+.07,.47,e,.035,.7,.035);for(let r=0;r<3;r++){let o=s*1.27+r*2;_e(n,6719062,t+Math.cos(o)*.084,.35+r*.07,e+Math.sin(o)*.084,.12,.088,.107),Ee(n,15304800,t+Math.cos(o+.6)*.13,.32+r*.09,e+Math.sin(o+.6)*.13,.072,.073,.074)}}}function XM(n,t,e,i){let s=t+e*.95;for(let[r,o]of[[0,-.31],[1,-.19],[2,.21],[3,.32]]){let a=o*i;si(pt(n,11240544,s,.094,a,1.04,.13,2.95),"soil");for(let l of[-1,1])pt(n,12161129,s+l*.49,.153,a,.065,.09,2.96),pt(n,12161129,s,.153,a+l*1.45,1.02,.09,.065);for(let l=0;l<2;l++)for(let c=0;c<6;c++)WM(n,s+(l-.5)*.44,a+(c-2.5)*.44,r,l+c)}}function qM(){let n=new xe;return n.setAttribute("position",new Ht([0,0,.01,-.087,0,-.144,0,.018,-.095,0,0,.01,0,.018,-.095,.087,0,-.144],3)),n.computeVertexNormals(),n}function YM(n,t,e){let s=new ve;function r(u,d,g){let v=new nn(u,new Re({color:d,side:Ue}),g);return v.instanceMatrix.setUsage(ei),v.frustumCulled=!1,n.add(v),v}let o=new Ne(1,8,6),a=r(o,4618871,15),l=r(qM(),6067088,15),c=r(o,10404524,15),h=r(o,2445136,30);function f(u,d,g,v,p,m,x,M,y){s.position.set(g,v,p),s.rotation.set(0,y,0),s.scale.set(m,x,M),s.updateMatrix(),u.setMatrixAt(d,s.matrix)}return(u,d)=>{let g=u*(d===3?.29:.43);for(let v=0;v<15;v++){let p=Math.floor(v/3),m=v%3,x=g+p*1.43+m*.32,M=v*1.51,w=(p%2===0?-.26:.26)*t+Math.sin(x)*t*.138+Math.cos(M)*.115,A=(p-2)*(e*.157)+Math.sin(x*.82+p)*1.4+(m-1)*.32,_=Math.atan2(Math.cos(x)*t*.138,Math.cos(x*.82+p)*1.148),b=Math.sin(_),D=Math.cos(_),C=.88+v%3*.12;f(a,v,w,.153,A,.074*C,.055*C,.202*C,_),f(c,v,w,.198,A,.025*C,.012,.105*C,_),f(l,v,w-b*.158*C,.151,A-D*.158*C,C,C,C,_+.49*Math.sin(u*6.1+M));for(let I=0;I<2;I++){let E=I===0?-1:1;f(h,v*2+I,w+(b*.113+E*D*.044)*C,.184,A+(D*.113-E*b*.044)*C,.014,.012,.016,_)}}for(let v of[a,c,l,h])v.instanceMatrix.needsUpdate=!0}}function wm(n,{x:t=-10.8,z:e=0,length:i=42,width:s=3.2,bankSide:r=1}={}){let o=new Gt;o.name="\u897F\u4FA7\u6C34\u9053\u4E0E\u6CBF\u5CB8\u83DC\u56ED",o.position.set(t,0,e),n.add(o);let a=new Gt;o.add(a),pt(a,3552562,0,-.5,0,s*.9,.08,i);let l=s/2,c=.69;for(let g of[-1,1]){let v=g*2.42;pt(a,8564641,v,.1,0,.55,.08,i);for(let p=0;p<Math.floor(i/c);p++){let m=-i/2+(p+.5)*c,x=Math.sin(p*1.91)*.08;_e(a,[12104851,13223586,10066329,14211288][p%4],v+g*(.12+Math.abs(Math.sin(p*1.7))*.22),.1+Math.abs(Math.cos(p))*.08,m+Math.sin(p*2.1)*.16,.1+Math.abs(Math.sin(p*1.3))*.16,.07+Math.abs(Math.cos(p*1.1))*.1,.12+Math.abs(Math.sin(p*.7))*.16),p%2===0&&_e(a,8947848,v+g*(.28+Math.sin(p)*.1),.07,m+.24,.07,.05,.09),p%4===1&&HM(a,v+g*.08,m,g,p),p%7===0&&(_e(a,8761750,v-g*.28,.259,m,.088,.012,.077),_e(a,9944985,v-g*.37,.261,m+.12,.064,.012,.057))}}for(let g=0;g<32;g++){let v=Math.sin(g*3.73)*l*.75,p=Math.cos(g*1.52)*(i*.48);_e(a,g%2?7578778:4884871,v,.091,p,.086,.026,.114)}XM(a,l*r,r,i),_n(a);let h=VM(s,i);o.add(h);let f=YM(o,s,i),u=-1;function d(g,v=0){h.material.uniforms.time.value=g,v!==u&&(h.material.uniforms.tint.value.setHex($u[v]??$u[0]),h.material.uniforms.cold.value=v===3?1:0,u=v),f(g,v)}
for(let bi=0;bi<11;bi++){let bx=-1.82+bi*.42+(bi%3)*.015,drop=bi%5===2?.025:0,shade=bi%4===0?10066329:bi%2?14329188:12625940;si(pt(a,shade,bx,.17-drop,.58,.38,.16,1.24),"timber")}
si(pt(a,7557682,.37,.05,.0,4.75,.18,.18),"timber"),si(pt(a,7557682,.37,.05,1.16,4.75,.18,.18),"timber");
for(let bx of[-1.55,.35,2.15])for(let bz of[.0,1.16])si(pt(a,6708308,bx,.08,bz,.26,.82,.26),"timber");
for(let bz of[-.3,1.48]){si(pt(a,9127187,.37,.92,bz,4.55,.15,.15),"timber"),si(pt(a,12625940,.37,.58,bz,4.45,.11,.11),"timber");for(let bx of[-1.7,.12,1.62,2.52])si(pt(a,9127187,bx,.64,bz,.2,.98,.2),"timber"),si(pt(a,12625940,bx,1.14,bz,.26,.1,.24),"timber")}
return d(0,0),{update:d}}var ZM=Math.PI*2,Ku=n=>Math.max(0,Math.min(1,n)),Tm=n=>n*n*(3-2*n),Am=new U(0,1,0),JM=new Ne(1,14,9),ju=new Ne(1,9,6),$M=new Be(1,1,1),KM=new Ze(.82,1,1,9);function oa(n,t,e){let i=new Gt;i.name=t,n.add(i);let s=[],r=new ve,o=new Yt;function a(p,m,x,M,y,w,A,_,b){r.position.set(x,M,y),r.scale.set(w,A,_),b?.isQuaternion?r.quaternion.copy(b):r.rotation.set(...b||[0,0,0]),r.updateMatrix();let D=p.clone().applyMatrix4(r.matrix);D.deleteAttribute("uv"),D.index||D.setIndex(Array.from({length:D.attributes.position.count},(I,E)=>E)),o.setHex(m);let C=new Uint8Array(D.attributes.position.count*3);for(let I=0;I<C.length;I+=3)C[I]=Math.round(o.r*255),C[I+1]=Math.round(o.g*255),C[I+2]=Math.round(o.b*255);D.setAttribute("color",new Ge(C,3,!0)),s.push(D)}let l=(p,m,x,M,y,w=1,A=1,_=1,b)=>{a(p,m,x,M,y,w,A,_,b),p.dispose()},c=(p,m,x,M,y,w,A,_)=>a(Math.max(y,w,A)<.13?ju:JM,p,m,x,M,y,w,A,_),h=(p,m,x,M,y,w,A,_)=>a($M,p,m,x,M,y,w,A,_);function f(p,m,x,M){let y=new U(x[0]-m[0],x[1]-m[1],x[2]-m[2]),w=y.length(),A=new hn().setFromUnitVectors(Am,y.normalize());a(KM,p,(m[0]+x[0])/2,(m[1]+x[1])/2,(m[2]+x[2])/2,M,w,M,A)}function u(p,m,x){let M=new An(m.map(y=>new U(...y)));l(new Bn(M,Math.min(20,m.length*4),x,6,!1),p,0,0,0)}function d(p,m,x,M,y,w,A=1,_=0){l(new Kn(y,w,6,32),p,m,x,M,1,A,1,[Math.PI/2+_,0,0])}function g(p,m,x,M,y,w=1,A){l(new On(y.map(([_,b])=>new st(_,b)),32),p,m,x,M,1,1,w,A)}function v(){let p=Cr(s);p.computeBoundingSphere(),s.forEach(x=>x.dispose()),s.length=0;let m=new Kt(p,e);return i.add(m),i}return{node:i,oval:c,block:h,rod:f,curve:u,ring:d,profile:g,finish:v}}function jM(n,t){let l=oa(n,"\u592A\u516C \xB7 \u7AF9\u51F3\u4E0E\u84DD\u5E03\u886B",t);for(let u of[-1,1])for(let d of[-.22,.22])l.rod(11173968,[u*.32,.04,d],[u*.25,.57,d*.79],.052);l.block(13214058,0,.53,0,.74,.12,.5);for(let u of[-1,1])l.oval(4415337,u*.224,.46,.14,.2,.2,.32),l.oval(4810352,u*.25,.27,.35,.148,.22,.148),l.oval(15325106,u*.25,.15,.39,.139,.07,.14),l.oval(5984838,u*.25,.082,.45,.158,.087,.24),l.oval(11903878,u*.25,.04,.47,.16,.026,.225);l.profile(5865342,0,.52,0,[[.25,0],[.34,.022],[.36,.13],[.32,.36],[.3,.49],[.22,.55]],.79),l.curve(15325106,[[-.13,1.08,.196],[-.05,1,.243],[.14,.87,.24],[.19,.68,.222]],.021);for(let u of[-1,1])l.oval(5865342,u*.31,.89,.065,.16,.235,.158,[u*.08,0,u*.17]),l.oval(15325106,u*.36,.765,.17,.143,.095,.129),l.oval(15908249,u*.36,.76,.255,.106,.107,.114);for(let u=0;u<2;u++)l.oval(10453594,.124,.857-u*.105,.259,.044,.011,.018),l.oval(13286029,.16,.857-u*.105,.255,.021,.022,.021);let c=[[-.29,.8,.21],[-.41,1.66,-.65],[-.59,2.05,-1.85],[-1.09,2,-3.17]];for(let u=1;u<c.length;u++)l.rod(u===1?10450764:13808762,c[u-1],c[u],.025-u*.003),l.oval(9664328,...c[u],.024,.024,.02);l.curve(12504763,[c.at(-1),[-1.12,1.35,-3.35],[-1.15,.73,-3.53]],.006),l.oval(13135182,-1.15,.78,-3.53,.047,.071,.045),l.profile(13212767,.57,0,-.04,[[.01,0],[.16,.01],[.23,.13],[.21,.31],[.145,.39],[.12,.39],[.11,.35]],.86);for(let u=0;u<4;u++)l.ring(u%2?10713678:14859388,.57,.095+u*.071,-.04,u<3?.216:.19,.012,.87);l.curve(9728072,[[.44,.345,-.04],[.46,.54,0],[.67,.56,.01],[.71,.345,-.04]],.017),l.finish();let h=oa(n,"\u592A\u516C \xB7 \u7B11\u773C\u767D\u987B",t);h.node.position.set(0,1.4,.026),h.oval(15908249,0,0,.01,.46,.414,.376);for(let u of[-1,1])h.oval(15908249,u*.426,-.033,.014,.075,.106,.074),h.oval(15246987,u*.272,-.047,.3,.09,.039,.033),h.curve(5325627,[[u*.275,.035,.306],[u*.203,.063,.343],[u*.139,.045,.362]],.015),h.oval(16774104,u*.216,.137,.336,.118,.041,.047,[0,0,u*.16]),h.curve(13735288,[[u*.305,-.003,.28],[u*.338,-.02,.257],[u*.356,-.018,.24]],.008),h.oval(14998726,u*.418,.092,-.018,.07,.185,.097);h.oval(15774092,0,-.004,.379,.084,.067,.057),h.oval(14275777,0,-.225,.227,.243,.2,.162),h.oval(16774104,-.048,-.264,.279,.12,.167,.112,[.13,0,-.19]),h.oval(16247246,.076,-.269,.248,.094,.148,.114,[.15,0,.22]);for(let u of[-1,1])h.oval(16774104,u*.102,-.09,.36,.132,.054,.073,[0,.1*u,-.25*u]);h.oval(8870729,0,-.129,.362,.047,.021,.018);let f=h;f.profile(13279339,-.018,.3,-.037,[[.015,.35],[.11,.35],[.28,.245],[.47,.135],[.65,.022],[.69,-.01],[.69,-.035],[.51,.042],[.36,.095]],.91,[-.12,0,-.07]);for(let u=0;u<7;u++){let d=.27+u*.061;f.ring(u%2?15386772:11898204,-.019,.3+(.68-d)*.66,-.041,d,.007,.91,-.12)}return f.ring(10910286,-.018,.3,-.037,.679,.017,.91,-.12),h.finish(),h.node}function QM(n,t){let e=oa(n,"\u9493\u9C7C\u5E08\u5085 \xB7 \u611F\u53F9\u53F7",t);return e.profile(7686454,0,.082,0,[[.01,0],[.061,.012],[.071,.061],[.106,.3],[.085,.348],[0,.355]]),e.profile(16761671,0,.105,.014,[[0,0],[.047,.01],[.053,.049],[.082,.26],[.067,.304],[0,.31]]),e.oval(8409658,0,-.017,0,.083,.077,.08),e.oval(16764757,0,-.013,.023,.067,.061,.066),e.finish(),e.node.position.set(0,2.21,0),e.node}function tS(n,t){let e=oa(n,"\u4E0A\u94A9\u7684\u5C0F\u9C7C",t);e.oval(7383192,0,0,0,.252,.116,.082),e.oval(13227946,.016,-.043,.023,.191,.064,.068),e.oval(8957600,-.254,.042,0,.082,.088,.03,[0,0,-.58]),e.oval(8957600,-.259,-.045,0,.082,.084,.029,[0,0,.54]),e.oval(6393470,-.056,.092,-.006,.095,.046,.023,[0,0,.2]),e.oval(13868912,-.026,-.064,.062,.082,.034,.031,[0,0,.32]);for(let i of[-1,1])e.oval(16181956,.151,.031,i*.061,.047,.047,.018),e.oval(3493194,.162,.033,i*.076,.024,.026,.009),e.oval(15070431,.17,.043,i*.084,.007,.007,.004);return e.oval(14787709,.246,-.01,.002,.023,.018,.034),e.finish(),e.node}function Em(n){let t=new Te({vertexColors:!0,roughness:.9}),e=new Re({vertexColors:!0}),i=new Gt;i.name="\u6CB3\u7554\u5782\u9493",n.add(i);let s=new Gt;s.name="\u592A\u516C",i.add(s);let r=jM(s,t),o=QM(s,e),a=new Gt;a.name="\u53EF\u70B9\u9C7C\u6F02",i.add(a);let l=oa(a,"\u82A6\u82C7\u6F02 \xB7 \u6731\u7802\u6F06",t);l.oval(16442545,0,.056,0,.096,.128,.091),l.oval(12737344,0,.116,0,.091,.079,.086),l.rod(16769696,[0,.16,0],[0,.371,0],.019),l.oval(14176578,0,.382,0,.027,.037,.027),l.ring(16308109,0,.097,0,.088,.01),l.finish();let c=new Be(1,1,1),h=new Re({visible:!1});function f(F,G,B,j,k,Y){let $=new Kt(c,h);return $.name=G,$.position.y=Y,$.scale.set(B,j,k),F.add($),$}let u=f(s,"\u592A\u516C\u53CA\u611F\u53F9\u53F7\u70ED\u533A",1.38,2.84,1.32,1.3),d=f(a,"\u9C7C\u6F02\u70ED\u533A",1.12,1.18,1.16,.23),g=tS(i,t),v=[],p=new Ms(.83,1,40);for(let F=0;F<2;F++){let G=new Kt(p,new Re({color:F?14216398:16246957,transparent:!0,depthWrite:!1,side:Ue}));G.rotation.x=-Math.PI/2,G.renderOrder=4,i.add(G),v.push(G)}let m=new nn(ju,new Re({color:14217693}),7);m.name="\u5165\u6C34\u6C34\u82B1",m.instanceMatrix.setUsage(ei),m.frustumCulled=!1,i.add(m);let x=8,M=new nn(new Ze(1,1,1,5),new Re({color:15985095}),x);M.name="\u9493\u7EBF",M.instanceMatrix.setUsage(ei),M.frustumCulled=!1,i.add(M);let y=new U,w=new U,A=new U,_=new U,b=new U,D=new U,C=new ve,I="idle",E=-1/0;function P({time:F=0,learned:G=!1,phase:B="idle",progress:j=0,rodTip:k,waterPoint:Y,shorePoint:$,reduced:ut=!1}={}){let Pt=Ku(j),J=ut?0:F;o.visible=!G,o.position.y=2.21+(ut?0:.046*Math.sin(F*2.6)),r.rotation.y=.038*Math.sin(J*.97),r.rotation.z=.022*Math.sin(J*1.32);let mt=B==="cast",Et=B==="bite",Vt=B==="reel",q=B==="catch",Xt=B==="miss",fe=(mt||B==="wait"||Et||Vt||q||Xt)&&!!Y;if(a.visible=fe,g.visible=fe&&(Vt||q),M.visible=fe,!fe){v.forEach(K=>K.visible=!1),m.visible=!1,I="idle",E=-1/0;return}if(w.set(Y.x,Math.max(.275,Y.y??.275),Y.z),A.set($?.x??s.position.x,Math.max(.77,$?.y??.95),$?.z??s.position.z),y.set(k?.x??A.x,k?.y??A.y+1.02,k?.z??A.z),mt){I!=="cast"&&(E=-1/0);let K=Ku(Pt/.82);a.position.lerpVectors(y,w,Tm(K)),a.position.y+=Math.sin(Math.PI*K)*(ut?.32:1.3),a.rotation.z=(1-K)*-.78,Pt>=.82&&E===-1/0&&(E=F)}else if(Vt||Xt||q){let K=Tm(Pt);a.position.lerpVectors(w,A,K),a.position.y+=Math.sin(Math.PI*K)*.89,a.rotation.z=Math.sin(Math.PI*K)*-.53,(Vt||q)&&I!==B&&(E=F),g.position.copy(a.position),g.position.y-=.11,g.rotation.set(-.22,.12+.35*Math.sin(J*10),1.08+.21*Math.sin(J*12))}else I==="cast"&&E===-1/0&&(E=F),a.position.copy(w),a.position.y+=Et?-.042-.045*Math.sin(J*12):.02+.025*Math.sin(J*2.9),a.rotation.z=Et?-.32+.19*Math.sin(J*13):.065*Math.sin(J*2.5),Et&&I!=="bite"&&(E=F);let zt=B==="wait"||Et||mt&&Pt>=.82;for(let K=0;K<v.length;K++){let ot=v[K];if(ot.visible=zt,!zt)continue;let at=ut?.4+K*.3:(F*(Et?1.76:.57)+K*.5)%1,Rt=(Et?.21:.13)+at*(Et?.55:.31);ot.position.set(w.x,w.y+.032+K*.002,w.z),ot.scale.set(Rt,Rt*.91,1),ot.material.color.setHex(Et?16767861:K?13364187:15789264),ot.material.opacity=(1-at)*(Et?.87:.65)}let Jt=Ku((F-E)/.42);if(m.visible=!ut&&Jt>0&&Jt<1,m.visible){for(let K=0;K<7;K++){let ot=K*ZM/7,at=.09+Jt*(K%2?.49:.37);C.position.set(w.x+Math.cos(ot)*at,w.y+Math.sin(Jt*Math.PI)*(.21+K%3*.079),w.z+Math.sin(ot)*at);let Rt=.022*(1-Jt*.55);C.scale.set(Rt,Rt*1.58,Rt),C.rotation.set(0,0,Math.cos(ot)*.4),C.updateMatrix(),m.setMatrixAt(K,C.matrix)}m.instanceMatrix.needsUpdate=!0}_.copy(y);let te=Vt||q||Et?.035:mt?.12:.15;for(let K=0;K<x;K++){let ot=(K+1)/x;b.lerpVectors(y,a.position,ot),b.y+=.14*ot-Math.sin(Math.PI*ot)*te,D.subVectors(b,_);let at=D.length();C.position.copy(_).addScaledVector(D,.5),C.quaternion.setFromUnitVectors(Am,D.normalize()),C.scale.set(.008,Math.max(1e-4,at),.008),C.updateMatrix(),M.setMatrixAt(K,C.matrix),_.copy(b)}M.instanceMatrix.needsUpdate=!0,I=B}function R(){i.removeFromParent();let F=new Set,G=new Set;i.traverse(B=>{B.isMesh&&(B.isInstancedMesh&&B.dispose(),B.geometry!==ju&&F.add(B.geometry),G.add(B.material))}),F.forEach(B=>B.dispose()),G.forEach(B=>B.dispose())}return P(),{teacher:s,float:a,teacherTarget:u,floatTarget:d,update:P,dispose:R}}var Ps=Math.PI*2,eS=new U(0,1,0),ef=new Co(1,0),nS=new Ne(1,12,8),iS=new Be(1,1,1),sS=new ys(1,1,6),Cm=new Ze(1,1,1,8),rS=[5223601,10868932,15004626],Im=[7843535,10410985,14087672],nf=n=>Math.max(0,Math.min(1,n)),Qu=n=>(n=nf(n),n*n*(3-2*n));function aa(n,t){let e=new Gt;return e.name=t,n.add(e),e}function Vn(n,t,e,i){let s=[],r=new ve,o=new Yt,a=new U,l=new hn;function c(M,y,w,A,_,b=1,D=1,C=1,I=null){r.position.set(w,A,_),r.scale.set(b,D,C),I?.isQuaternion?r.quaternion.copy(I):r.rotation.set(...I||[0,0,0]),r.updateMatrix();let E=M.clone().applyMatrix4(r.matrix);E.deleteAttribute("uv"),E.index||E.setIndex(Array.from({length:E.attributes.position.count},(R,F)=>F)),o.setHex(y);let P=new Uint8Array(E.attributes.position.count*3);for(let R=0;R<P.length;R+=3)P[R]=o.r*255,P[R+1]=o.g*255,P[R+2]=o.b*255;E.setAttribute("color",new Ge(P,3,!0)),s.push(E)}function h(M,y,w,A,_,b,D,C){c(iS,M,y,w,A,_,b,D,C)}function f(M,y,w,A,_,b,D,C){c(nS,M,y,w,A,_,b,D,C)}function u(M,y,w,A,_,b,D,C){c(ef,M,y,w,A,_,b,D,C)}function d(M,y,w,A,_,b,D){c(sS,M,y,w,A,_,b,_,D)}function g(M,y,w,A){a.set(w[0]-y[0],w[1]-y[1],w[2]-y[2]);let _=a.length();l.setFromUnitVectors(eS,a.normalize()),c(Cm,M,(y[0]+w[0])/2,(y[1]+w[1])/2,(y[2]+w[2])/2,A,_,A,l)}function v(M,y,w,A,_,b){c(Cm,M,y,w,A,_,b,_)}function p(M,y,w,A){let _=new xe;_.setAttribute("position",new Ht([...y,...w,...A,...A,...w,...y],3)),_.computeVertexNormals(),c(_,M,0,0,0),_.dispose()}i({box:h,ball:f,stone:u,point:d,beam:g,round:v,triangle:p});let m=Cr(s);m.computeBoundingSphere(),s.forEach(M=>M.dispose());let x=new Kt(m,e);return x.name=t,n.add(x),x}function oS(n,t,e,i,s){for(let o=0;o<9;o++){let a=s-.75+o*2*.75/8,l=i*(.78+.22*Math.sin(o*Math.PI/8)),c=Math.sin(a)*l,h=Math.cos(a)*l;n.ball(o%2?16038055:16372919,t+c*.48,.094,e+h*.48,.073*i/.32,.045,l*.58,[0,a,0]),n.beam(16507334,[t,.108,e],[t+c*.87,.114,e+h*.87],.01)}n.ball(14196626,t,.083,e,i*.22,.061,i*.15)}function aS(n,t,e,i,s){n.stone(15177835,t,.11,e,i*.43,.08,i*.43);for(let r=0;r<5;r++){let o=s+r*Ps/5,a=Math.cos(o),l=Math.sin(o);n.triangle(15769974,[t-l*i*.21,.094,e+a*i*.21],[t+a*i,.055,e+l*i],[t+l*i*.21,.094,e-a*i*.21]);for(let c=1;c<=3;c++)n.ball(16768420,t+a*i*c*.2,.128-c*.012,e+l*i*c*.2,.022,.013,.022)}}function Rm(n,t,e,i,s,r){for(let o=0;o<5;o++){let a=o*Ps/5;n.ball(r,t+Math.cos(a)*s*.56,e,i+Math.sin(a)*s*.56,s*.61,s*.26,s*.5,[0,-a,0])}n.ball(16102239,t,e+.04,i,s*.34,s*.28,s*.34)}function lS(n,t,e,i){let s=[t,.03,e],r=[t+.08*i,.81*i,e-.035*i],o=[t+.27*i,1.67*i,e-.08*i];n.beam(11239511,s,r,.11*i),n.beam(12752996,r,o,.085*i);for(let a=0;a<8;a++){let l=a/8;n.round(10387545,t+(.07*l+.19*l*l)*i,(.19+a*.18)*i,e-.075*l*i,(.103-.027*l)*i,.034*i)}for(let a=0;a<8;a++){let l=a*Ps/8+.35,c=(.78+.13*(a%3))*i,h=Math.sin(l),f=Math.cos(l),[u,d,g]=o,v=[u+h*c*.44,d+.16*i,g+f*c*.44],p=[u+h*c,d-.18*i,g+f*c];n.beam(7838310,o,v,.024*i),n.beam(6789484,v,p,.017*i);for(let m=0;m<4;m++){let x=.17+m*.17,M=[u+h*c*x,d+i*(.14*Math.sin(x*Math.PI)-.12*x),g+f*c*x];for(let y of[-1,1]){let w=(.17-.1*x)*i*y;n.triangle(a%2?6596473:8500093,M,[M[0]+f*w+h*.22*i,M[1]-.05*i,M[2]-h*w+f*.22*i],[M[0]+h*.25*i,M[1]-.035*i,M[2]+f*.25*i])}}}for(let a of[-1,1])n.ball(13212249,o[0]+a*.085*i,o[1]-.13*i,o[2]+.08*i,.09*i,.108*i,.09*i)}function cS(n,t){Vn(n,"\u6D77\u5C9B\u82B1\u5F84 \xB7 \u8D1D\u58F3\u68D5\u6988",t,s=>{for(let[r,o,a]of[[-4.06,-7.95,.89],[-4.36,2.35,.99],[-4.02,8.99,.84],[9.52,-8.6,1.2],[9.55,7.15,1.13],[-7.45,-16.4,.94]])lS(s,r,o,a);for(let r=0;r<19;r++){let o=-16.4+r*1.79,a=r%2?.35:-2.86;r%3===0?aS(s,a,o,.235,r*.9):oS(s,a,o,.25,r*.71),r%2===0&&Rm(s,a+.23,.076,o+.29,.087,r%4?15244937:15976055)}for(let r of[-5.1,5.1])for(let o=0;o<15;o++){let a=o/14,l=1.99-.26*Math.sin(a*Math.PI);Rm(s,.63,l,r-.8+1.6*a,.105,[16763527,16030600,15328943][o%3])}for(let r=0;r<20;r++){let o=-17+r*1.79,a=-3.1;for(let l=0;l<5;l++)s.stone(rS[(r+l)%3],a+.14*Math.sin(l*.62+r),.059,o+l*.09,.062,.018,.073)}});let e=Vn(n,"\u6CB3\u6C4A\u7684\u5C0F\u5E06\u8239",t,s=>{s.ball(11044183,0,.09,0,.3,.17,.62),s.ball(14926739,0,.18,0,.29,.074,.6),s.ball(10254933,0,.217,0,.2,.036,.41),s.beam(10846806,[.035,.13,-.09],[.035,1.21,-.09],.027),s.beam(11639400,[.035,.39,-.09],[-.42,.36,.15],.022);let r=[.035,1.14,-.09],o=[.035,.39,-.09],a=[-.46,.39,.15],l=[-.21,.61,.118];s.triangle(16774359,r,a,l),s.triangle(16771518,r,l,o),s.triangle(15849635,l,a,o),s.triangle(13337178,[-.19,.61,.121],[-.28,.58,.144],[-.23,.72,.099]),s.triangle(14979954,[.036,1.19,-.095],[.29,1.1,-.052],[.036,1.045,-.095]),s.beam(11111264,[-.32,.24,-.41],[-.42,.33,.42],.025)}),i=Vn(n,"\u6CB3\u9762\u6D77\u6D6A\u767D\u6CAB",t,s=>{for(let r=0;r<18;r++){let o=-19+r*2.16,a=-11.58+Math.sin(r)*.33;for(let l=0;l<5;l++){let c=l*.52;s.ball(l===2?16118482:14084300,a+l*.13,.302,o+Math.sin(c)*.13,.112,.019,.033,[0,Math.cos(c)*.3,0])}}});return{boat:e,foam:i}}function Pm(n,t,e,i,s=.067,r=16186615){for(let o=0;o<6;o++){let a=o*Ps/6,l=Math.cos(a),c=Math.sin(a);n.beam(r,[t,s,e],[t+i*l,s,e+i*c],i*.035);for(let h of[-1,1]){let f=a+h*.76;n.beam(r,[t+.56*i*l,s,e+.56*i*c],[t+i*(.56*l+.26*Math.cos(f)),s,e+i*(.56*c+.26*Math.sin(f))],i*.029)}}}function hS(n,t){return Vn(n,"\u51B0\u6676\u6811\u6797\u4E0E\u971C\u82B1\u5C0F\u5F84",t,i=>{for(let[s,r,o]of[[-4.18,-7.9,1.04],[-4.4,2.5,1.22],[-4.1,8.98,.93],[9.6,-9.1,1.24],[9.55,1.7,1.41],[9.66,8.7,1.12],[-7.55,-16.45,1]]){i.round(7969971,s,.32*o,r,.11*o,.62*o);for(let a=0;a<3;a++){let l=(.68+a*.35)*o,c=(.55-a*.103)*o;i.point(Im[a],s,l,r,c,.94*o,[0,a*.42,0]),i.point(14874098,s,l+.125*o,r,c*.77,.7*o,[0,a*.42,0])}i.stone(11594994,s+.33*o,.28*o,r+.15*o,.13*o,.33*o,.14*o,[.12,0,-.15])}for(let s=0;s<18;s++){let r=s%2?.25:-2.78,o=-16.7+s*1.93;i.ball(13231845,r,.045,o,.31,.017,.28),Pm(i,r,o,.24,.066,16251896),s%3===0&&i.stone(10540513,r+.38,.2,o+.23,.08,.21,.083,[0,0,-.22])}for(let s of[-5.1,5.1])for(let r=0;r<9;r++){let o=.13+r%3*.08;i.point(12905971,.67,2.08-o*.49,s-.7+r*.175,.05,o,[Math.PI,0,0])}}),Vn(n,"\u8584\u96EA\u4E1D\u5E26",t,i=>{for(let s=0;s<6;s++){let r=s%2?-3.55:.44,o=-14.6+s*5.45;for(let a=0;a<8;a++){let l=a*.18,c=[r+.33*Math.sin(l*3+s),.21+.28*l,o+l*.7],h=[r+.33*Math.sin((l+.18)*3+s),.21+.28*(l+.18),o+(l+.18)*.7];i.beam(a%2?12707301:14218223,c,h,.018)}}})}function Lm(n,t,e,i,s){n.box(6657715,t,e,i,.13*s,.2*s,.026),n.triangle(7777218,[t-.065*s,e+.092*s,i+.016],[t+.065*s,e+.092*s,i+.016],[t,e+.178*s,i+.016]),n.box(14284274,t,e+.03*s,i+.021,.014*s,.22*s,.021),n.box(15661036,t,e-.015*s,i+.024,.13*s,.014*s,.021)}function tf(n,t,e,i,s,r){n.round(r,t,i*.48,e,s,i*.96),n.round(14151665,t,i*.14,e,s*1.13,i*.11),n.round(11064031,t,i*.83,e,s*1.12,i*.11),n.round(14546420,t,i*.94,e,s*1.13,i*.08),n.point(8502742,t,i+s*1.42,e,s*1.37,s*3.15,[0,.16,0]),n.point(13300468,t,i+s*2.12,e,s*.77,s*1.78,[0,.16,0]),n.stone(16182719,t,i+s*3.21,e,s*.2,s*.44,s*.2),Lm(n,t,i*.59,e+s*.945,s*4.4)}function uS(n,t){let e=aa(n,"\u51B0\u96EA\u57CE\u5821");e.visible=!1;let i=Vn(e,"\u65BD\u6CD5\u51B0\u82B1",t,c=>{Pm(c,0,0,1.22,.076,10740463);for(let h=0;h<12;h++){let f=Ps*h/12;c.stone(Im[h%3],Math.sin(f)*1.05,.105,Math.cos(f)*.78,.082,.154,.086,[0,f,Math.cos(f)*.31])}}),s=Vn(e,"\u5BAB\u95E8 \xB7 \u51B0\u9636",t,c=>{c.box(10866140,0,.11,0,1.84,.19,1.16),c.box(14217710,0,.21,0,1.78,.09,1.1);for(let h=0;h<3;h++)c.box(h%2?13691632:11852261,0,.048+h*.043,.91-h*.13,.77-h*.051,.089+h*.084,.265)}),r=Vn(e,"\u6C34\u6676\u95E8\u697C\u4E0E\u82B1\u7A97",t,c=>{c.box(9815001,0,.64,.08,1.27,1,.76),c.box(13889778,0,1.13,.08,1.35,.1,.85),c.box(9551825,-.57,.58,.04,.21,.65,.97),c.box(12641003,.57,.58,.04,.21,.65,.97);for(let h of[-1,1])Lm(c,h*.43,.79,.478,1.14),c.box(14609904,h*.235,.56,.481,.062,.55,.06),c.beam(15202032,[h*.23,.81,.488],[0,1.03,.488],.042);c.box(5868200,0,.56,.475,.393,.52,.032),c.triangle(7712193,[-.2,.817,.498],[.2,.817,.498],[0,1.002,.498]);for(let h=0;h<4;h++)c.box(9551054,-.151+h*.1,.56,.499,.012,.47,.02);c.ball(16242585,.077,.59,.52,.022,.022,.015);for(let h=0;h<6;h++)c.box(14020845,-.6+h*.24,1.24,.46,.13,.15,.115)}),o=Vn(e,"\u56DB\u89D2\u5C16\u5854",t,c=>{for(let h of[-.72,.72])tf(c,h,.33,1.27,.2,11195106),tf(c,h,-.35,1.55,.19,9157327)}),a=Vn(e,"\u51B0\u6676\u4E3B\u5854",t,c=>{tf(c,0,-.18,1.88,.29,11787237);for(let h of[-1,1])c.stone(12642031,h*.28,1.36,-.17,.12,.44,.12,[0,.15,h*.13]);c.beam(12970225,[0,2.73,-.18],[0,2.91,-.18],.014),c.triangle(14071259,[0,2.91,-.18],[.27,2.84,-.15],[0,2.77,-.18])}),l=Vn(e,"\u51B0\u51A0\u661F\u5149",t,c=>{for(let h=0;h<12;h++){let f=h*Ps/12,u=h%2?.72:1.02,d=.55+h%5*.4,g=Math.cos(f)*u,v=Math.sin(f)*u*.54;c.stone(h%2?16773072:15924735,g,d,v,.027,.095,.027),c.stone(15924735,g,d,v,.075,.021,.021)}});return{castle:e,bloom:i,base:s,wall:r,towers:o,spire:a,sparks:l}}function fS(n,t){let e=aa(n,"\u53EF\u62FE\u53D6\u516D\u89D2\u96EA\u82B1"),i=Vn(e,"\u96EA\u82B1 \xB7 \u516D\u8292\u6676\u4F53",t,s=>{for(let r=0;r<6;r++){let o=r*Ps/6+Math.PI/2,a=Math.cos(o),l=Math.sin(o);s.beam(5348803,[0,0,0],[a*.34,l*.34,0],.036),s.beam(12842233,[0,0,.021],[a*.33,l*.33,.021],.022);for(let c of[-1,1]){let h=o+c*.74;s.beam(10937584,[a*.18,l*.18,0],[a*.18+Math.cos(h)*.119,l*.18+Math.sin(h)*.119,0],.025)}s.stone(15858937,a*.33,l*.33,.015,.036,.047,.023)}s.stone(3506091,0,0,0,.14,.14,.057),s.stone(14087679,0,0,.057,.099,.1,.039),s.stone(16770978,.015,.035,.091,.031,.037,.018)});return i.position.y=.53,i.rotation.x=-.55,{item:e,gem:i}}var dS=16;function Dm(n){let t=aa(n,"\u65F6\u88C5\u4E3B\u9898\u4E0E\u9B54\u6CD5"),e=new Te({vertexColors:!0,roughness:.81}),i=new Re({vertexColors:!0}),s=aa(t,"\u6D77\u5C9B\u4E3B\u9898"),r=aa(t,"\u51B0\u96EA\u4E3B\u9898"),{boat:o,foam:a}=cS(s,e),l=hS(r,e),c=uS(t,e),{castle:h,bloom:f,base:u,wall:d,towers:g,spire:v,sparks:p}=c,m=new nn(ef,new Re({color:14022655}),28);m.name="\u6D88\u6563\u7684\u51B0\u6676",m.frustumCulled=!1,m.instanceMatrix.setUsage(ei),h.add(m);let x=fS(t,e),M=new Be(1,1,1),y=new Re({visible:!1}),w=Array.from({length:dS},(D,C)=>{let I=C?x.item.clone(!0):x.item;C&&t.add(I);let E=I.children[0],P=new Kt(M,y);return P.name="\u96EA\u82B1\u62FE\u53D6\u70ED\u533A",P.position.y=.47,P.scale.set(1.12,1.05,1.1),I.add(P),I.visible=!1,{item:I,gem:E,target:P}});for(let D=1;D<w.length;D++){let{item:C,target:I}=w[D];C.children.filter(E=>E!==I&&E.name==="\u96EA\u82B1\u62FE\u53D6\u70ED\u533A").forEach(E=>E.removeFromParent())}let A=new ve;function _({time:D=0,costume:C="seasonal",progress:I=null,castPoint:E,snowPoints:P=[],reduced:R=!1}={}){s.visible=C==="ocean",r.visible=C==="ice";let F=R?0:D;if(s.visible&&(o.position.set(-11.68+.096*Math.sin(F*.49),.3+.028*Math.sin(F*1.64),-.44+1.91*Math.sin(F*.13)),o.rotation.set(.038*Math.sin(F*.97),.14*Math.sin(F*.49),.049*Math.sin(F*1.24)),a.position.z=.25*Math.sin(F*.83)),r.visible&&l.position.set(.077*Math.sin(F*.57),.045*Math.sin(F*.81),.06*Math.sin(F*.637)),h.visible=C==="ice"&&Number.isFinite(I)&&I>=0&&I<1&&!!E,h.visible){let G=nf(I),B=1-Qu((G-.81)/.18);h.position.set(E.x,E.y??0,E.z);let j=[[u,.1,.29],[d,.21,.44],[g,.33,.56],[v,.42,.65]];for(let[$,ut,Pt]of j){let J=Qu((G-ut)/(Pt-ut));$.visible=J>0&&B>.005,$.scale.set(1,J*B,1)}let k=Qu(G/.17);f.visible=k>.01&&B>.005,f.scale.set(k*B,k,k*B),p.visible=G>.57&&G<.86,p.scale.setScalar(R?1:.89+.11*Math.sin(G*122));let Y=nf((G-.79)/.21);if(m.visible=Y>0,m.visible){for(let $=0;$<m.count;$++){let ut=$*2.399,Pt=.16+$%7*.125,J=R?.3:Y;A.position.set(Math.cos(ut)*(Pt+J*.53),.32+$%9*.209+J*(.3+$%3*.1),Math.sin(ut)*(Pt*.55+J*.42));let mt=(.034+$%4*.009)*Math.sin(Math.PI*Y);A.scale.set(mt,mt*1.4,mt*.48),A.rotation.set(ut,J*3+$*.17,ut*.49),A.updateMatrix(),m.setMatrixAt($,A.matrix)}m.instanceMatrix.needsUpdate=!0}}for(let G=0;G<w.length;G++){let{item:B,gem:j,target:k}=w[G],Y=P[G];if(B.visible=!!Y,!Y){k.userData.hit=void 0;continue}B.position.set(Y.x,Y.y??0,Y.z),j.position.y=.53+.046*Math.sin(F*2.65+G*.9),j.rotation.y=.16*Math.sin(F*1.47+G),k.userData.hit={a:"collectSnow",i:Y.token}}}function b(){t.removeFromParent();let D=new Set,C=new Set([e,i]);t.traverse(I=>{I.isMesh&&(I.isInstancedMesh&&I.dispose(),I.geometry!==ef&&D.add(I.geometry),C.add(I.material))}),D.forEach(I=>I.dispose()),C.forEach(I=>I.dispose())}return _(),{update:_,castle:h,snowflakeTargets:w.map(D=>D.target),dispose:b}}var yn=10909266,Mi=14069115,la=15917503,Nm=16773589,pS={fill:{roof:7841435,rib:10141103,accent:6657671,name:"\u6EAA\u7554\u6C34\u623F"},market:{roof:13206617,rib:14656376,accent:12417366,name:"\u4E30\u679C\u4EA4\u6613\u5C4B"},stock:{roof:8623723,rib:10728331,accent:8294757,name:"\u519C\u8D44\u4ED3\u5E93"}};function Ls(n,t=0,e=0,i=0){let s=new Gt;return s.position.set(t,e,i),n.add(s),s}function Dc(n,t,e,i,s,r=s){let o=new U(...e),a=new U(...i),l=a.clone().sub(o),c=o.lerp(a,.5),h=pt(n,t,c.x,c.y,c.z,s,l.length(),r);return h.quaternion.setFromUnitVectors(new U(0,1,0),l.normalize()),h}function Fm(n,t,e,i,s,r,o,a="#f8e9cc"){if(pt(n,yn,s,r,o-.034,e+.095,i+.084,.075),typeof document>"u")return;let l=document.createElement("canvas");l.width=512,l.height=128;let c=l.getContext("2d");c.fillStyle=a,c.fillRect(0,0,512,128),c.font="bold 78px system-ui, sans-serif",c.fillStyle="#584936",c.textAlign="center",c.textBaseline="middle",c.fillText(t,256,67,480);let h=new Bi(l);h.colorSpace=ke,h.anisotropy=2;let f=new Kt(new We(e,i),new Te({map:h,roughness:1}));f.position.set(s,r,o+.017),n.add(f)}function Um(n,t,e,i,s,r,o,a){let l=new $n;l.moveTo(-r/2,0),l.lineTo(0,o),l.lineTo(r/2,0),l.closePath();let c=new Kt(new Eo(l,{depth:a,bevelEnabled:!1}),new Te({color:t}));c.position.set(e,i,s),n.add(c)}function mS(n,t,e,i,s,r){pt(n,yn,t,e,i+.01,s+.18,r+.18,.22),pt(n,2631720,t,e,i-.06,s-.02,r-.02,.1),pt(n,11850948,t,e,i-.09,s-.1,r-.1,.028),pt(n,Nm,t,e,i-.07,.05,r-.08,.04),pt(n,Nm,t,e,i-.07,s-.12,.045,.04),pt(n,Mi,t,e-r/2-.06,i+.04,s+.32,.08,.24)}function gS(n,t,e,i){Ee(n,i,t,.227,e,.234,.229,.19),Ee(n,7822148,t,.389,e,.201,.047,.167);for(let s of[-1,1]){let r=_e(n,8758121,t+s*.119,.48,e,.146,.069,.059);r.rotation.z=s*.49}Au(n,t,.515,e,16770488,.085)}function dressHouse(n,t,e,i){t.updateWorldMatrix(!0,!0),t.traverse(m=>{if(!m.isMesh||!m.geometry.attributes||!m.geometry.attributes.uv||!m.material||!m.material.color)return;if(m.material.color.getHex()!==la)return;let vol=Math.abs(m.scale.x*m.scale.y*m.scale.z);vol>.32&&si(m,"timber")}),pt(t,2631720,0,1,1.42,.92,1.55,.22),pt(t,5197640,0,.92,1.64,.7,1.36,.07),pt(t,yn,-.42,.95,1.68,.09,1.5,.09),pt(t,yn,.42,.95,1.68,.09,1.5,.09),pt(t,13290186,.2,.92,1.7,.05,.08,.04);let porch=pt(n,i.roof,0,2.22,2.12,1.85,.1,1.05);porch.rotation.x=.22,si(porch,"tile"),pt(n,yn,-1.35,1.12,2.28,.13,1.85,.13),pt(n,yn,1.35,1.12,2.28,.13,1.85,.13),si(pt(n,12099964,0,.05,2.2,1.35,.09,.55),"gravel"),si(pt(n,12625940,1.72,.24,1.72,.44,.36,.4),"timber"),pt(n,9127187,1.72,.44,1.72,.48,.05,.44),si(pt(n,14329188,-1.62,.18,1.78,.36,.26,.34),"timber"),Ee(n,12417366,-1.15,.2,1.7,.15,.13,.15),t!=="stock"&&(pt(n,8940635,-1.35,2.95,-.35,.28,.6,.28),pt(n,10519657,-1.35,3.28,-.35,.38,.1,.38))}
function xS(n,t,e){Um(n,la,0,2.24,1.56,4.6,1.02,.12),Um(n,la,0,2.24,-1.65,4.6,1.02,.12);let ang=Math.atan(.84/2.17);for(let s of[-1,1]){let r=pt(n,e.roof,s*1.28,2.62,0,3.05,.2,4.4);r.rotation.z=-s*ang,si(r,"tile");let th=-s*ang,co=Math.cos(th),sn=Math.sin(th);for(let step=0;step<6;step++){let lx=-1.15+step*.46,ly=.16,x=s*1.28+lx*co-ly*sn,y=2.62+lx*sn+ly*co,tile=pt(n,step%2?e.rib:e.roof,x,y,step%3===1?.16:step%3===2?-.14:0,.5-(step%4===0?.14:0),.05,3.5-(step%2)*.5);tile.rotation.z=th,si(tile,"tile")}si(pt(n,e.rib,s*2.66,2.08,0,.18,.22,4.5),"timber");for(let a=0;a<7;a++){let l=-1.75+a*.58;Dc(n,e.rib,[0,3.32,l],[s*2.64,2.06,l],.05,.05)}}pt(n,e.rib,0,3.32,0,.26,.24,4.45),t==="stock"&&(pt(n,8940635,-1.13,2.96,-.87,.3,.73,.33),pt(n,10519657,-1.13,3.34,-.87,.4,.12,.42))}
function boardHouse(t){pt(t,2631720,0,.95,1.22,1.5,1.78,.08),si(pt(t,12037732,0,.9,1.34,1.34,1.58,.07),"timber"),si(pt(t,9127187,0,1.18,1.39,.12,.14,.03),"timber"),si(pt(t,14329188,-.4,.86,1.385,.06,1.22,.028),"timber"),si(pt(t,14329188,.4,.86,1.385,.06,1.22,.028),"timber"),si(pt(t,9127187,-.42,.62,1.41,.08,.08,.04),"timber");for(let side of[-1,1]){for(let row=0;row<5;row++){let y=.4+row*.3,len=2.1+(row%3)*.45;si(pt(t,row%2?14329188:12625940,side*2.26,y,(row%2)?.2:-.16,.04,.09,len),"timber")}for(let row=0;row<4;row++)si(pt(t,row%2?12037732:14329188,side*1.52,.4+row*.34,1.66,.82,.07,.04),"timber")}}function _S(n,t,e,i){pt(n,12099964,0,.072,0,4.4,.144,3.3),si(pt(n,14993566,0,.16,0,4.36,.06,3.2),"timber").userData.floor=1;for(let s of[-1,1]){pt(n,yn,s*2.14,.34,0,.16,.34,3.3),pt(t,la,s*2.13,1.36,0,.2,1.94,3.28),pt(t,i.accent,s*2.2,.84,0,.16,.1,3.34),pt(t,la,s*1.5,1.24,1.52,1.26,2.06,.2),pt(t,yn,s*.84,1.2,1.6,.16,2.22,.2);for(let r of[-1.57,1.57])pt(t,yn,s*2.16,1.3,r,.18,2.18,.2);mS(t,s*1.5,1.42,1.66,.75,.69)}if(pt(n,yn,0,.32,-1.57,4.23,.3,.14),pt(t,la,0,1.4,-1.58,4.22,1.85,.145),pt(t,yn,0,2.22,1.58,4.35,.16,.19),pt(n,Mi,0,.108,1.69,1.55,.09,.4),Fm(t,i.name,1.92,.45,0,2.48,1.72),gS(n,-1.65,1.69,e==="market"?12287066:11900787),e==="market")for(let s=0;s<9;s++){let r=-1.78+s*.445,o=s%2?16377533:14390121;pt(t,o,r,2.09,1.82,.447,.08,.52).rotation.x=.11,Ee(t,o,r,2.025,2.07,.223,.111,.048)}else if(e==="fill")pt(t,i.accent,1.95,1.04,1.779,.102,1.53,.12),Ee(t,12241844,1.95,.34,1.77,.081,.1,.08);else{let s=Ls(n,1.7,.17,1.66);pt(s,yn,0,.2,0,.64,.4,.43);for(let r=0;r<3;r++)pt(s,Mi,0,.08+r*.126,.231,.66,.096,.049)}xS(t,e,i),boardHouse(t),dressHouse(n,t,e,i)}function yS(n){for(let t of[-1,1])pt(n,yn,t*.73,.43,0,.16,.6,.48);pt(n,12110007,0,.71,0,1.82,.34,.8),pt(n,8431263,0,.889,0,1.62,.036,.59),pt(n,11258814,0,.912,0,1.46,.027,.47);for(let t of[-1,1])pt(n,14147531,t*.85,.915,0,.12,.11,.81);for(let t of[-.345,.345])pt(n,14147531,0,.915,t,1.78,.11,.108);pt(n,7837067,-.22,1.26,-.29,.108,.69,.105),pt(n,7969421,-.22,1.57,-.13,.115,.115,.4),pt(n,6520691,-.22,1.505,.048,.126,.155,.115),pt(n,13210470,-.22,1.65,-.29,.31,.052,.065),pt(n,15979164,-.22,1.59,-.29,.071,.124,.081);for(let t=0;t<3;t++)Ee(n,14018517,-.34+t*.18,.931,-.042+t*.071,.108,.009,.023)}function vS(n){let t=Ls(n,0,0,-.54);t.name="\u4EA4\u6613\u5C4B \xB7 \u56DB\u5B63\u670D\u88C5\u67B6";for(let r of[-1,1])pt(t,yn,r*1.08,1.64,-.09,.077,1.05,.105),Dc(t,Mi,[r*1.08,2,-.1],[r*1.08,2.14,.14],.064);pt(t,Mi,0,2.13,.14,2.33,.081,.079);function e(r){let o=Ls(t,r,2.1,.14);pt(o,11174740,0,-.041,0,.031,.12,.029);for(let a of[-1,1])Dc(o,13082731,[0,-.09,0],[a*.235,-.176,0],.039);return o}let i=e(-.55);Ee(i,15707262,0,-.23,.015,.221,.155,.07);for(let r of[-1,1])_e(i,15570044,r*.207,-.225,0,.1,.155,.073).rotation.z=r*.48,_e(i,16768683,r*.065,-.152,.064,.093,.042,.025).rotation.z=r*.38;pt(i,13730913,0,-.358,.007,.35,.09,.126);for(let r=-3;r<=3;r++){let o=Ee(i,r%2?14333562:15517581,r*.063,-.477,.022,.076,.179,.081);o.rotation.z=r*.105}pt(i,7903877,0,-.344,.023,.37,.044,.13),Ee(i,15251301,.075,-.346,.102,.045,.042,.017);let s=e(.55);Ee(s,12639458,0,-.366,0,.232,.25,.082);for(let r of[-1,1]){let o=Ee(s,r<0?9551561:10800854,r*.135,-.303,.014,.146,.247,.084);o.rotation.z=r*.42;let a=_e(s,16118495,r*.098,-.153,.077,.126,.049,.041);a.rotation.z=r*.24;for(let l=0;l<3;l++)Ee(s,15133923,r*(.11+l*.063),-.507+l*.019,.024,.055,.036,.054)}Ee(s,14595700,0,-.222,.106,.034,.034,.02);for(let r of[-1,1])Dc(s,16052961,[r*.015,-.25,.091],[r*.06,-.337,.091],.018);for(let[r,o]of[[-.155,-.338],[.147,-.289],[.209,-.424]])for(let a=0;a<3;a++)pt(s,15855584,r,o,.096,.082,.016,.011).rotation.z=a*Math.PI/3}function MS(n){vS(n),pt(n,yn,0,.64,0,2.68,.88,.67),pt(n,Mi,0,1.1,0,2.87,.11,.84);for(let t=0;t<9;t++)pt(n,t%3?13080166:13870712,-1.19+t*.296,.65,.346,.275,.85,.046);for(let t of[-1,1])pt(n,12025934,t*.68,1.2,0,1.1,.13,.64),pt(n,14661767,t*.68,1.29,.285,1.12,.14,.067);for(let t=0;t<6;t++)Ep(n,-1+t%3*.3,1.36,-.137+Math.floor(t/3)*.257,.15);for(let t=0;t<3;t++){let e=.4+t*.28;Ee(n,12093532,e,1.34,.012,.123,.149,.11),pt(n,8415815,e,1.53,.012,.033,.29,.034);for(let i of[-1,1])_e(n,i>0?10467430:7640916,e+i*.068,1.61,.018,.1,.037,.055).rotation.z=i*.49}}function SS(n){for(let t of[-1,1])pt(n,yn,t*1.22,1.07,0,.118,1.8,.6);for(let t=0;t<3;t++)pt(n,Mi,0,.28+t*.62,0,2.59,.105,.68);for(let t=0;t<4;t++){let e=na(t%2?"spray":"feed");e.position.set(-.86+t*.56,.61,.047),e.scale.setScalar(1.12),n.add(e)}for(let t=0;t<3;t++){let e=na(t%2?"plant":"repair");e.position.set(-.7+t*.63,1.22,.047),e.rotation.z=.22,n.add(e)}for(let t of[-1,1])pt(n,13677958,t*.58,1.73,0,.66,.3,.43),pt(n,15655098,t*.58,1.74,.218,.29,.145,.02)}function Om(n,t){let e=pS[t];if(!e)throw new Error("Unknown farm facility "+t);let i=Ls(n),s=Ls(n),r=Ls(n,0,0,-.8);return _S(i,s,t,e),t==="fill"&&yS(r),t==="market"&&MS(r),t==="stock"&&SS(r),_n(i),_n(s),_n(r),{service:r,setInside(o){s.visible=!o}}}function Bm(n){let t=Ls(n);si(pt(t,14073750,0,.033,0,4.36,.062,3.19),"gravel");let e=12945494;for(let[i,s]of[[-2,-1.44],[2,-1.44],[-2,1.44],[2,1.44],[0,-1.44],[0,1.44]])pt(t,yn,i,.56,s,.15,1.09,.15),Ee(t,15121014,i,1.12,s,.111,.075,.111);for(let i of[-1.44,1.44])for(let s of[.42,.8]){pt(t,Mi,0,s,i,4.15,.126,.095);for(let r=0;r<9;r++)pt(t,e,-1.73+r*.43,s,i+.051,.104,.127,.014).rotation.z=-.23}for(let i of[-2,2])for(let s of[.42,.8])pt(t,Mi,i,s,0,.095,.126,2.94);for(let i=0;i<5;i++)pt(t,i%2?Mi:yn,-.55+i%2*.24,.13+Math.floor(i/2)*.14,-.29,.195,.125,1.57);return Fm(t,"\u65BD\u5DE5\u4E2D",1.28,.4,0,1.18,1.51),_n(t),t}var gn={west:-8.94,east:10.4,north:-17.95,south:17.95,roadX:-1.2},ls=[-5.1,5.1].map((n,t)=>({id:t,x:4.5,z:n,left:.7,right:8.3,top:n-3.75,bottom:n+3.75,door:{x:.7,z:n}})),Pr=[{kind:"fill",region:1,name:"\u53D6\u6C34\u623F",x:-5,z:-13,face:1},{kind:"market",region:3,name:"\u4EA4\u6613\u623F",x:4.4,z:-13,face:1},{kind:"stock",region:2,name:"\u519C\u8D44\u4ED3\u5E93",x:-5,z:13.4,face:-1}],vn={x:5,z:13.2,halfX:2.2,halfZ:1.6},Ir=[],Ds=[];for(let n of ls)for(let t=0;t<4;t++){let e=t%2===1,i=t>=2,s=n.x+(e?1.73:-1.73),r=n.z+(i?1.71:-1.71),o={id:Ir.length,house:n.id,quadrant:t,x:s,z:r,slots:[]};for(let a of t===0||t===3?[-.68,.68]:[0]){let l={id:Ds.length,house:n.id,bed:o.id,x:s+a,z:r};Ds.push(l),o.slots.push(l.id)}Ir.push(o)}var zm=[],ri=(n,t,e,i)=>zm.push([n,t,e,i]);for(let n of Ir)ri(n.x-1.3,n.x+1.3,n.z-1.22,n.z+1.22);for(let n of ls){let{left:t,right:e,top:i,bottom:s,z:r}=n;ri(t-.055,e+.055,i-.055,i+.055),ri(t-.055,e+.055,s-.055,s+.055),ri(e-.055,e+.055,i,s),ri(t-.055,t+.055,i,r-.83),ri(t-.055,t+.055,r+.83,s)}for(let n of ls)ri(n.x-4.03,n.x-3.87,n.z-.08,n.z+.08);for(let n of Pr){let t=n.x-2.2,e=n.x+2.2,i=n.z-n.face*1.65,s=n.z+n.face*1.65;ri(t-.08,t+.08,n.z-1.65,n.z+1.65),ri(e-.08,e+.08,n.z-1.65,n.z+1.65),ri(t,e,i-.08,i+.08),ri(t,n.x-.74,s-.08,s+.08),ri(n.x+.74,e,s-.08,s+.08)}ri(-12.55,-8.12,-.52,-.24),ri(-12.55,-8.12,1.42,1.7),ri(ni.x-.95,ni.x+.95,ni.z-.18,ni.z+.22),ri(-9.3,-2.7,-18.3,-17.97),ri(.65,9.7,-18.3,-17.97),ri(-9.3,9.7,17.99,18.3),ri(-8.55,-7.95,-16.5,-.55),ri(-8.55,-7.95,1.85,17.6),ri(-5.76,-4.24,-13.25,-12.75),ri(3.21,5.59,-13.185,-12.815),ri(-6.145,-3.855,13.21,13.59),ri(-6.52,-6.18,-10.9,-10.54),ri(-3.82,-3.48,-10.9,-10.54),ri(2.88,3.22,-10.9,-10.54),ri(5.58,5.92,-10.9,-10.54),ri(-6.52,-6.18,10.96,11.3),ri(-3.82,-3.48,10.96,11.3),ri(-3.52,-3.04,-11.52,-11.04),ri(-6.84,-6.4,-11.42,-11.02),ri(5.88,6.36,-11.52,-11.04),ri(2.56,3,-11.42,-11.02),ri(-6.96,-6.48,11.46,11.9),ri(-3.6,-3.16,11.42,11.82);ri(vn.x-vn.halfX,vn.x+vn.halfX,vn.z-vn.halfZ,vn.z+vn.halfZ);function yardTrees(){let out=[];for(let e=0;e<22;e++){let edge=e<15,x=edge?11.2+Math.sin(e):-7.8+(e-15)*2.8,z=edge?-19+e*2.7:-19.1;out.push({x,z,k:"edge",s:e})}for(const [x,z,s] of [[-7.6,-15.4,3],[-7.3,-9,5],[-7.8,4.8,2],[-6.6,9.8,7],[5.2,-15.8,4],[9,-9.4,6],[9.2,4.2,1],[8.4,12.2,8],[-4.2,7.2,9],[-4.9,-6.8,2]])out.push({x,z,k:"yard",s});for(let i=0;i<16;i++){let z=-15.2+i*2;if(z>-1.3&&z<3.5)continue;out.push({x:-7.85+Math.sin(i)*.16,z,k:"bush",s:i})}for(const [x,z,s] of [[-6.2,-9.85,4],[-4.4,-1.8,6],[1.2,-15.6,2],[7.2,-12.6,5],[1.4,8.8,8],[-4,11.4,3]])out.push({x,z,k:"bush",s});return out}function scatterTufts(n){let spots=[];for(let i=0;i<96;i++){let z=-15.5+(i%32)*1,side=i<48?-1:1,x=gn.roadX+side*(1.7+((i*5)%6)*.16);if(x>.5&&x<8.5&&Math.abs(Math.abs(z)-5.1)<3.9)continue;if(Math.abs(x+5)<2.5&&(Math.abs(z+13)<2.3||Math.abs(z-13.4)<2.3))continue;if(Math.abs(x-4.4)<2.5&&Math.abs(z+13)<2.3)continue;spots.push([x,.22+((i*3)%5)*.03,z])}for(let i=0;i<28;i++){let z=-16+i*1.2;if(z>-.4&&z<1.7)continue;spots.push([-7.7+Math.sin(i)*.12,.2,z])}let geo=new Ze(.32,.58,1,6);geo.translate(0,.5,0);let mat=new Te({color:7317562,roughness:1}),a=new nn(geo,mat,spots.length),b=new nn(geo,mat,spots.length),M=new ge,q=new hn,up=new U(0,1,0);spots.forEach((p,i)=>{q.setFromAxisAngle(up,i*1.7),M.compose(new U(p[0],.02,p[2]),q,new U(.62,.2+(i%4)*.04,.55)),a.setMatrixAt(i,M),q.setFromAxisAngle(up,i*.9),M.compose(new U(p[0]+.08,.03,p[2]+.06),q,new U(.4,.16,.42)),b.setMatrixAt(i,M)}),a.name="草丛",b.name="草叶",n.add(a),n.add(b);let blooms=spots.filter((_,i)=>i%5===0),bloom=new nn(Nv,new Te({color:16765620,roughness:.55}),blooms.length);blooms.forEach((p,i)=>{M.makeScale(.07,.06,.07),M.setPosition(p[0]+.05,.34,p[2]),bloom.setMatrixAt(i,M)}),n.add(bloom);return mat}
function vegRects(){let r=[];for(const t of yardTrees()){if(t.z<-17.7||t.z>17.7||t.x<-8.35||t.x>10.55)continue;let h=t.k==="bush"?.46:.68;r.push([t.x-h,t.x+h,t.z-h,t.z+h])}return r}var Nc=.15,rf=zm.map(([n,t,e,i])=>[n-Nc,t+Nc,e-Nc,i+Nc]).concat(vegRects()),{west:km,east:Gm,north:Vm,south:Hm}=gn;function yardHit(x,z){if(!yardAnimals)return!1;for(let a of yardAnimals){let r=a.pen&&a.pen.north<0?.42:.34;if(Math.hypot(a.root.position.x-x,a.root.position.z-z)<r)return!0}return!1}function sqHit(x,z){for(let a of critters){if(a.kind!=="sq")continue;let sx=a.root.position.x,sz=a.root.position.z;if(a.root.position.y-walkH(sx,sz)>.45)continue;if(Math.hypot(sx-x,sz-z)<.3)return!0}return!1}function ca(n,t){let bridge=n>=-12.55&&n<=-8.12&&t>=-.1&&t<=1.35;if(bridge)return!rf.some(([e,i,s,r])=>n>e&&n<i&&t>s&&t<r);return n>=-8.2&&n<=Gm&&t>=Vm&&t<=Hm&&!rf.some(([e,i,s,r])=>n>e&&n<i&&t>s&&t<r)}function Uc(n,t){let e=t.x-n.x,i=t.z-n.z;return!rf.some(([s,r,o,a])=>{if(Math.max(n.x,t.x)<s||Math.min(n.x,t.x)>r||Math.max(n.z,t.z)<o||Math.min(n.z,t.z)>a)return!1;let l=0,c=1;if(e){let h=(s-n.x)/e,f=(r-n.x)/e;l=Math.max(l,Math.min(h,f)),c=Math.min(c,Math.max(h,f))}if(i){let h=(o-n.z)/i,f=(a-n.z)/i;l=Math.max(l,Math.min(h,f)),c=Math.min(c,Math.max(h,f))}return l<=c})}var Pn=[];for(let[n,t,e,i]of rf)for(let s of[n-.105,t+.105])for(let r of[e-.105,i+.105])ca(s,r)&&Pn.push(new U(s,0,r));var sf=Pn.map(()=>[]);for(let n=0;n<Pn.length;n++)for(let t=0;t<n;t++)if(Uc(Pn[n],Pn[t])){let e=Pn[n].distanceTo(Pn[t]);sf[n].push([t,e]),sf[t].push([n,e])}function Wm(n,t){let e=new U(Math.max(t.z>-.15&&t.z<1.4?-12.6:km,Math.min(Gm,t.x)),0,Math.max(Vm,Math.min(Hm,t.z)));if(ca(e.x,e.z)||e.copy(Pn.reduce((c,h)=>c.distanceToSquared(e)<h.distanceToSquared(e)?c:h)),Uc(n,e))return[e];let i=Pn.map(c=>Uc(n,c)?Math.hypot(c.x-n.x,c.z-n.z):1/0),s=new Set,r=Pn.map(()=>-1),o=1/0,a=-1;for(;;){let c=-1;for(let f=0;f<i.length;f++)!s.has(f)&&(c<0||i[f]<i[c])&&(c=f);if(c<0||i[c]>=o||!Number.isFinite(i[c]))break;s.add(c);let h=i[c]+Pn[c].distanceTo(e);h<o&&Uc(Pn[c],e)&&(o=h,a=c);for(let[f,u]of sf[c])i[c]+u<i[f]&&(i[f]=i[c]+u,r[f]=c)}if(a<0)return[new U(n.x,0,n.z)];let l=[e];for(let c=a;c>=0;c=r[c])l.unshift(Pn[c].clone());return l}function Fc(n,t){return Pr.find(e=>Math.abs(n-e.x)<2.13&&Math.abs(t-e.z)<1.64)}function Xm(n,t){let e=Fc(n,t);if(e)return[e.region,e.name];let i=ls.find(s=>n>s.left&&n<s.right&&t>s.top&&t<s.bottom);return i?[0,i.id+1+"\u53F7\u5927\u68DA"]:n>2&&t>10.5?[0,"\u5357\u7AEF\u65BD\u5DE5\u533A"]:[0,"\u4E30\u679C\u519C\u573A\u6B65\u9053"]}var qm=[10272610,11575370,12886106,14015956],Oc=[15983812,15200466,16175790,15134451],skyTop=[8304356,6925024,15246698,13227750],skyGround=[13018478,12034394,12880466,14015960],sunHex=[16769968,16773320,16763274,15199990],sunLevel=[3.15,3.45,2.85,1.85],hemiLevel=[.28,.3,.3,.38],bS={fill:"water",stock:"feed",find:"none",collectEgg:"none",collectSnow:"none",reelFish:"rod",missFish:"rod"},Ns=ze.clamp,Ym=(n,t,e=0)=>new U(n,e,t);function Zm(n,t,e,i,s,r=2.3){let o=document.createElement("canvas");o.width=448,o.height=94;let a=o.getContext("2d");a.beginPath(),a.roundRect(4,4,440,85,25),a.fillStyle="#fff6e1",a.fill(),a.lineWidth=4,a.strokeStyle="#aaa779",a.stroke(),a.fillStyle="#415239",a.font="bold 43px system-ui,sans-serif",a.textAlign="center",a.fillText(t,224,63);let l=new Bi(o);l.colorSpace=ke;let c=new _s(new es({map:l,toneMapped:!1,depthWrite:!1}));return c.position.set(e,i,s),c.scale.set(r,r*94/448,1),n.add(c),c}function wS(n,t){let e=new Gt;n.add(e),e.position.set(t.x,0,t.z);let i=t.id===0?7970440:10915176,s=3.75,r=1.7,o=1.68;for(let p of[-3.8,-1.31,1.31,3.8]){let m=[];for(let x=0;x<=20;x++){let M=x*Math.PI/20;m.push(new U(p,r+o*Math.sin(M),s*Math.cos(M)))}{let hoop=Ke(e,new Bn(new An(m),20,.075,6,!1),12767413,0,0,0);hoop.userData.hoop=1,hoop.material.transparent=!0};for(let x of[-1,1])pt(e,i,p,r/2,x*s,.13,r,.13),pt(e,11902329,p,.2,x*s,.24,.36,.22)}for(let p of[-1,1])pt(e,10268569,0,r,p*s,7.6,.075,.08),pt(e,11377014,0,.2,p*s,7.6,.095,.095);pt(e,13686712,0,r+o,0,7.6,.1,.1);let a=new Te({color:13167068,transparent:!0,opacity:.24,side:Ue,depthWrite:!1}),l=a.clone();l.opacity=.1;for(let p=0;p<16;p++){let m=(p+.5)*Math.PI/16,x=r+o*Math.sin(m),M=s*Math.cos(m),y=Math.hypot(o*Math.cos(m),s*Math.sin(m))*Math.PI/16,w=new Kt(new We(7.56,y+.025),p<8?l:a);w.userData.film=1,w.position.set(0,x,M),w.rotation.x=-Math.PI/2+Math.atan2(o*Math.cos(m),s*Math.sin(m)),e.add(w)}let c=new Kt(new We(7.5,1.66),l);c.userData.film=1,c.position.set(0,.86,s),e.add(c);let h=new Kt(new We(7.43,1.66),l);h.userData.film=1,h.rotation.y=Math.PI/2,h.position.set(3.8,.86,0),e.add(h);for(let p of[-2.3,2.3]){let m=new Kt(new We(2.84,1.66),l);m.userData.film=1,m.rotation.y=Math.PI/2,m.position.set(-3.8,.86,p),e.add(m)}let f=[],u=[];for(let p=0;p<=20;p++){let m=p*Math.PI/20;if(f.push(0,r,Math.cos(m)*s,0,r+Math.sin(m)*o,Math.cos(m)*s),p<20){let x=p*2;u.push(x,x+1,x+2,x+1,x+3,x+2)}}let d=new xe;d.setAttribute("position",new Ht(f,3)),d.setIndex(u),d.computeVertexNormals();let g=new Kt(d,l);g.userData.film=1,g.position.x=3.8,e.add(g);let v=new Kt(new We(7.5,1.65),a);v.userData.film=1,v.position.set(0,.87,-s),e.add(v);for(let p of[-1,1])pt(e,i,-3.8,1.04,p*.86,.1,2.09,.12),pt(e,11188641,-3.8,.89,p*2.3,.07,.08,2.85);pt(e,11902329,0,.2,s,7.75,.28,.2),pt(e,11902329,0,.2,-s,7.75,.28,.2),pt(e,9127187,-3.8,.04,0,1.35,.06,1.95),pt(e,i,-3.95,1.15,0,.16,2.15,.16);return e.userData.shed={x0:t.x-4.35,x1:t.x+4.35,y0:.05,y1:3.75,z0:t.z-4.05,z1:t.z+4.05,mats:[[a,.24],[l,.1]]},pt(e,i,-3.8,2.09,0,.16,.14,1.95),Zm(e,t.id+1+"\u53F7\u5927\u68DA",-3.95,1.9,-1.85,1.15),e}function TS(n){let t=new Gt;n.add(t),t.position.set(.01,0,8.86),Hi(t,15309210,0,.45,0,.54,.46,.42),Hi(t,16168879,0,.97,.06,.53,.46,.45),Hi(t,15047585,0,.92,.46,.235,.13,.1);for(let e of[-1,1])Hi(t,15902888,e*.29,1.35,.01,.13,.2,.12),Hi(t,5323833,e*.18,1.02,.472,.032,.045,.032),Hi(t,10447472,e*.09,.93,.55,.03,.035,.02),Hi(t,15112859,e*.4,.15,.34,.28,.17,.29);return t}function AS(n){let t=new Gt;n.add(t),t.name="\u732A\u7238\u7238\u7684\u773C\u955C";let e=new Gt;t.add(e),e.position.y=.12,e.rotation.set(-1.02,.05,-.18);let i=6505265,s=14461538;for(let a of[-1,1]){Ke(e,new Kn(.183,.032,8,28),i,a*.209,0,0);let l=new Kt(new go(.166,24),new Te({color:11984341,transparent:!0,opacity:.57,roughness:.32,side:Ue,depthWrite:!1}));l.position.set(a*.209,0,-.003),e.add(l);let c=pt(e,16777189,a*.209-.057,.068,.011,.094,.021,.01);c.rotation.z=.59;let h=pt(e,i,a*.32,.17,-.056,.034,.39,.032);h.rotation.z=a*.17,h.rotation.x=-.3,Hi(e,s,a*.391,.012,0,.039,.032,.033)}pt(e,s,0,.027,0,.091,.033,.035);let r=new $n;r.moveTo(0,.16),r.lineTo(.032,.037),r.lineTo(.123,0),r.lineTo(.031,-.03),r.lineTo(0,-.14),r.lineTo(-.027,-.031),r.lineTo(-.116,0),r.lineTo(-.034,.037),r.closePath();let o=new Kt(new Ss(r),new Re({color:16771222,side:Ue,depthWrite:!1}));return o.position.set(.36,.38,.02),t.add(o),t.visible=!1,{object:t,glint:o}}var snowSpots=[],tuftMat,leafGeo=Nv.clone(),trunkGeo=new Ze(.5,.62,1,7),coneGeo=new Ze(.1,.58,1,6);coneGeo.translate(0,.45,0);{let pos=leafGeo.attributes.position;for(let i=0;i<pos.count;i++){let x=pos.getX(i),y=pos.getY(i),z=pos.getZ(i),r=Math.hypot(x,y,z)||1,nx=x/r,ny=y/r,nz=z/r,lobe=Math.abs(Math.sin(nx*3.4+1.7)*Math.sin(nz*2.8+ny*2.1)),sc=.55+.7*lobe;pos.setXYZ(i,nx*sc*(.75+.45*Math.abs(nx)),ny*sc*(ny>0?.42:.22),nz*sc*(.8+.35*Math.abs(nz)))}leafGeo.computeVertexNormals()}var treeParts=[];
function makeLeafAlpha(wide){let c=document.createElement("canvas");c.width=c.height=128;let g=c.getContext("2d");g.fillStyle="#000",g.fillRect(0,0,128,128);function leaf(w,al){g.save(),g.globalAlpha=al,g.fillStyle="#fff",g.filter="blur(2.8px)",g.beginPath(),g.moveTo(64,112),g.quadraticCurveTo(64-w,78,64-w*.35,36),g.quadraticCurveTo(64,16,64+w*.35,36),g.quadraticCurveTo(64+w,78,64,112),g.fill(),g.restore()}leaf(wide?30:8,.4),leaf(wide?22:5,.75),leaf(wide?14:3,1);let t=new Bi(c);return t.colorSpace=ke,t.wrapS=t.wrapT=hi,t.minFilter=Cn,t.magFilter=Ve,t.needsUpdate=!0,t}function makeLeafGeo(){let raw=[[0,0],[-.2,.14],[-.4,.4],[-.28,.7],[-.06,.9],[0,.98],[.06,.9],[.28,.7],[.4,.4],[.2,.14]],pos=[0,.46,.05],uv=[.5,.46],idx=[];for(let i=0;i<raw.length;i++){let x=raw[i][0],y=raw[i][1];pos.push(x,y,(i%2?.02:-.01)),uv.push(.5+x/1.02,y/1.02)}for(let i=0;i<raw.length;i++)idx.push(0,1+i,1+(i+1)%raw.length);let g=new xe;return g.setAttribute("position",new Ht(pos,3)),g.setAttribute("uv",new Ht(new Float32Array(uv),2)),g.setIndex(idx),g.computeVertexNormals(),g}function makeNeedleGeo(){let raw=[[0,0],[-.05,.22],[-.06,.58],[0,1],[.06,.58],[.05,.22]],pos=[0,.42,.02],uv=[.5,.42],idx=[];for(let i=0;i<raw.length;i++){pos.push(raw[i][0],raw[i][1],0),uv.push(.5+raw[i][0]/.2,raw[i][1])}for(let i=0;i<raw.length;i++)idx.push(0,1+i,1+(i+1)%raw.length);let g=new xe;return g.setAttribute("position",new Ht(pos,3)),g.setAttribute("uv",new Ht(new Float32Array(uv),2)),g.setIndex(idx),g.computeVertexNormals(),g}
function makeBloomGeo(){let pos=[],idx=[];for(let i=0;i<5;i++){let a=i/5*6.2832,b=pos.length/3,c=Math.cos(a),d=Math.sin(a),e=Math.cos(a+1.256),f=Math.sin(a+1.256);pos.push(0,0,.03,c*.22,d*.22,0,(c+e)*.55,(d+f)*.55,.05,e*.22,f*.22,0),idx.push(b,b+1,b+2,b,b+2,b+3)}let g=new xe;return g.setAttribute("position",new Ht(pos,3)),g.setIndex(idx),g.computeVertexNormals(),g}
var leafAlpha=makeLeafAlpha(!0),needleAlpha=makeLeafAlpha(!1),leafGeo=makeLeafGeo(),bloomGeo=makeBloomGeo(),needleGeo=makeNeedleGeo(),twigGeo=new Ze(.045,.016,1,5),litterGeo=leafGeo;
twigGeo.translate(0,.5,0);
function seasonMat(hex,rough,glow){return new Te({color:hex,roughness:rough==null?.86:rough,emissive:glow||0,emissiveIntensity:glow?.26:0,side:Ue})}function foliage(hex,rough,glow,tex){let m=seasonMat(hex,rough,glow);return m.alphaMap=tex,m.alphaTest=.1,m.alphaToCoverage=!0,m}var springCols=[13691002,12048474,14938800,11064330].map(h=>foliage(h,.9,0,leafAlpha)),bloomCols=[16774888,16239060,16764086].map(h=>seasonMat(h,.7)),summerCols=[1332013,1793568,998684,1993522].map(h=>foliage(h,.78,0x143018,leafAlpha)),autumnCols=[14715436,13924394,12865834,15118938].map(h=>foliage(h,.84,0,leafAlpha)),pineCols=[1787440,2578490,1987124].map(h=>foliage(h,.82,0,needleAlpha)),snowMat=seasonMat(15987963,.6);
function trackPart(m,role,kind,v,sx,sy,sz){return m.userData.seasonal=1,treeParts.push({m,role,kind,v,sx,sy,sz}),m}
function putMesh(g,geo,mat,x,y,z,sx,sy,sz,rx,ry,rz){let m=new Kt(geo,mat);return m.position.set(x,y,z),m.scale.set(sx,sy,sz),m.rotation.set(rx||0,ry||0,rz||0),g.add(m),m}
function applyTreeSeason(season){for(let p of treeParts){let m=p.m;if(p.role==="branch")continue;if(p.role==="leaf"||p.role==="dense"){let pine=p.kind==="pine",bare=season===3&&!pine,dense=p.role==="dense";m.visible=!bare&&(!dense||season===1||season===2);if(!m.visible)continue;let pal=pine?pineCols:season===0?springCols:season===1?summerCols:autumnCols;m.material=pal[p.v%pal.length];let sc=pine?(season===1?1.15:1):dense?(season===1?1.2:1):season===0?.78:season===1?1.32:1.05;m.scale.set(p.sx*sc,p.sy*sc,p.sz*sc)}else if(p.role==="bloom")m.visible=season===0;else if(p.role==="litter")m.visible=season===2&&p.kind!=="pine";else if(p.role==="snow")m.visible=season===3&&p.kind==="pine";else if(p.role==="mass"){let pine=p.kind==="pine";m.visible=season!==3||pine;let pal=pine?pineCols:season===1?summerCols:season===2?autumnCols:springCols;m.material=pal[p.v%pal.length]}}}
function addLeaf(g,geo,mat,x,y,z,sc,rx,ry,rz,role,kind,v){let m=putMesh(g,geo,mat,x,y,z,sc,sc*1.15,sc*.85,rx,ry,rz);return trackPart(m,role,kind,v,sc,sc*1.15,sc*.85),m}
function puff(g,x,y,z,s,seed,role,kind,cols,geo,n){let k=role==="mass"?.5:1;function ring(rad,sc,count,turn){for(let i=0;i<count;i++){let a=i/count*6.2832+seed+turn,lx=x+Math.cos(a)*rad*s,ly=y+((i%3)-1)*.06*s,lz=z+Math.sin(a)*rad*s;addLeaf(g,geo,cols[i%cols.length],lx,ly,lz,sc*s*k,.4,a,.12,role,kind,i+turn*3);addLeaf(g,geo,cols[(i+1)%cols.length],lx,ly+.03*s,lz,sc*s*k*.88,.4,a+1.4,-.1,role,kind,i+turn*3+20)}}ring(.18,.7,n+2,0),ring(.36,.86,n+1,1),ring(.52,.55,Math.max(4,n-1),2);for(let i=0;i<4;i++)addLeaf(g,geo,cols[i%cols.length],x+Math.cos(seed+i)*.04*s,y+.03*s,z+Math.sin(seed+i)*.04*s,.48*s*k,.2,seed+i,.2,role,kind,i+11)}
function growTree(g,x,z,seed,pine){let s=.94+(seed%5)*.12,lean=((seed%7)-3)*.04,kind=pine?"pine":"leaf";let trunk=new Kt(trunkGeo,wu(10056781));trunk.position.set(x+lean*.25,.78*s,z),trunk.scale.set(.22*s,1.9*s,.22*s),trunk.rotation.z=lean*.5,g.add(trunk),pt(g,6708308,x,.04,z,.4*s,.07,.36*s);for(let i=0;i<7;i++){let a=i/7*6.2832+seed*.5,h=.7+(i%3)*.32;let tw=putMesh(g,twigGeo,wu(6964784),x+Math.cos(a)*.04*s,h*s,z+Math.sin(a)*.04*s,.45,.7*s+(i%3)*.15,.45,Math.cos(a)*1.05,a,Math.sin(a)*.3);trackPart(tw,"branch",kind,i,tw.scale.x,tw.scale.y,tw.scale.z)}if(pine){for(let tier=0;tier<4;tier++){let y=(1.15+tier*.42)*s,rad=(.55-tier*.1)*s;puff(g,x,y,z,s*.85,seed+tier,"leaf","pine",pineCols,needleGeo,6);for(let k=0;k<5;k++){let a=k*1.256+tier;addLeaf(g,needleGeo,pineCols[(k+tier)%3],x+Math.cos(a)*rad,y,z+Math.sin(a)*rad,.4*s,1.15,a,.2,"leaf","pine",tier*5+k)}}let cap=putMesh(g,leafGeo,snowMat,x,2.55*s,z,.28*s,.1*s,.24*s,1.25,seed,0);cap.visible=!1,trackPart(cap,"snow","pine",0,.28*s,.1*s,.24*s);return}let spots=[[0,1.85,0],[.42,1.45,.1],[-.38,1.5,-.16],[.12,1.35,-.42],[-.1,2.15,.28]];spots.forEach((p,i)=>{let role=i<3?"leaf":"dense";puff(g,x+p[0]*s+lean,p[1]*s,z+p[2]*s,s*(role==="dense"?1.05:1.2),seed+i,role,kind,role==="dense"?summerCols:springCols,leafGeo,i===0?7:5)});if(spots){}for(let i=0;i<6;i++){let a=i*1.047+seed,fl=putMesh(g,bloomGeo,bloomCols[i%3],x+Math.cos(a)*.55*s,(1.55+i%3*.16)*s,z+Math.sin(a)*.48*s,.34*s,.34*s,.34*s,.55,a,.15);trackPart(fl,"bloom",kind,i,.34*s,.34*s,.34*s)}for(let i=0;i<10;i++){let a=i*.63+seed*.7,m=putMesh(g,leafGeo,autumnCols[i%autumnCols.length],x+Math.cos(a)*(0.7+i%3*.28)*s,.07,z+Math.sin(a)*(0.65+i%2*.3)*s,.42,.48,.36,1.25,a,.15);m.visible=!1,trackPart(m,"litter",kind,i,.42,.48,.36)}}
function growBush(g,x,z,seed){let kind="leaf";for(let i=0;i<3;i++){let a=i*2.1+seed;let tw=putMesh(g,twigGeo,wu(6964784),x,.02,z,.3,.28,.3,Math.cos(a)*.7,a,Math.sin(a)*.35);trackPart(tw,"branch",kind,i,.3,.28,.3)}puff(g,x,.42,z,.72,seed,"leaf",kind,springCols,leafGeo,7);for(let i=0;i<3;i++){let a=i*2.1+seed,fl=putMesh(g,bloomGeo,bloomCols[i%3],x+Math.cos(a)*.2,.5,z+Math.sin(a)*.18,.2,.2,.2,.4,a,0);trackPart(fl,"bloom",kind,i,.2,.2,.2)}for(let i=0;i<5;i++){let a=i*1.26+seed,m=putMesh(g,leafGeo,autumnCols[i%autumnCols.length],x+Math.cos(a)*.45,.06,z+Math.sin(a)*.4,.32,.36,.26,1.25,a,0);m.visible=!1,trackPart(m,"litter",kind,i,.32,.36,.26)}}
var weatherMist,weatherSnow;function addWeatherDress(scene){let mist=new Gt;mist.name="薄雾",scene.add(mist);let mm=new Te({color:15132370,transparent:!0,opacity:.16,depthWrite:!1,roughness:1,side:Ue});let canal=new Kt(new We(4.6,32),mm);canal.rotation.x=-Math.PI/2,canal.position.set(-10.7,.7,0),mist.add(canal);for(let z of[-21,20]){let h=new Kt(new We(50,8),mm.clone());h.material.opacity=.2,h.rotation.x=-Math.PI/2,h.position.set(0,2.2,z),mist.add(h)}weatherMist=mist;let snow=new Gt;snow.name="积雪堆",snow.visible=!1,scene.add(snow);let sm=new Te({color:16119292,roughness:.95});function mound(x,y,z,sx,sy,sz){let m=new Kt(new Ne(1,8,5),sm);return m.scale.set(sx,sy,sz),m.position.set(x,y,z),snow.add(m),m}for(let i=0;i<12;i++){let z=-15+i*2.5;mound(-3.15,.04,z,.72,.11,.46),mound(.9,.04,z,.55,.09,.36)}mound(-10.35,.32,.45,1.45,.14,.52),mound(-9.65,.28,.1,.8,.1,.42),weatherSnow=snow}function tickAtmosphere(time,scene,girl){let t=time*.001;weatherMist&&(weatherMist.position.x=Math.sin(t*.4)*.4);girl&&(girl.rotation.z=Math.sin(t*1.25)*.016);for(let p of treeParts){if(p.role!=="leaf"&&p.role!=="dense"&&p.role!=="bloom")continue;p.baseZ==null&&(p.baseZ=p.m.rotation.z),p.m.rotation.z=p.baseZ+Math.sin(t*1.45+p.m.position.x*.55+p.m.position.z*.35)*.055}let grass=scene.getObjectByName("草丛");if(!grass)return;if(!grass.userData.windBase){grass.userData.windBase=[];let src=new ge;for(let i=0;i<grass.count;i++)grass.getMatrixAt(i,src),grass.userData.windBase.push(src.clone())}let m4=new ge,pos=new U,quat=new hn,scl=new U,swing=new hn,axis=new U(1,0,0);for(let i=0;i<grass.count;i++){grass.userData.windBase[i].decompose(pos,quat,scl),swing.setFromAxisAngle(axis,Math.sin(t*1.7+i*.45)*.16),quat.multiply(swing),m4.compose(pos,quat,scl),grass.setMatrixAt(i,m4)}grass.instanceMatrix.needsUpdate=!0}function ES(n){let t=new Gt;t.name="林缘",n.add(t);for(const spot of yardTrees())spot.k==="bush"?growBush(t,spot.x,spot.z,spot.s):growTree(t,spot.x,spot.z,spot.s,spot.k==="edge"&&spot.s%3===0);for(let e=0;e<44;e++){let i=-8.8+e%22*.86,s=e<22?-17.92:17.94;if(e<22&&i>gn.roadX-2.25&&i<gn.roadX+1.55)continue;let h=1.08+(e%3)*.07;si(pt(t,9127187,i,h*.5,s,.2,h,.2),"timber").rotation.z=(e%5-2)*.02,si(pt(t,12625940,i,h+.05,s,.28,.1,.26),"timber"),si(pt(t,14329188,i+.44,.84,s,.92,.14,.12),"timber"),si(pt(t,12625940,i+.44,.5,s,.88,.1,.1),"timber"),e%4&&si(pt(t,e%3?12037732:14329188,i+.44,.86,s+(e<22?-.08:.08),.55,.04,.045),"timber")}for(let i=0;i<18;i++){let z=-16.2+i*1.95;if(z>-.45&&z<1.75)continue;let h=1.04+(i%3)*.06;si(pt(t,9127187,-8.38,h*.5,z,.2,h,.2),"timber").rotation.x=(i%4-1)*.02,si(pt(t,12625940,-8.38,h+.04,z,.28,.1,.26),"timber");if(!(z+1.9>-.45&&z+1.9<1.75)&&z+1.95<17.5)si(pt(t,14329188,-8.38,.8,z+.95,.13,.13,1.9),"timber"),si(pt(t,12625940,-8.38,.48,z+.95,.1,.1,1.85),"timber"),i%3&&si(pt(t,12037732,-8.26,.82,z+.95,.04,.05,1.15),"timber")}for(let e=0;e<8;e++){let i=-16+e*4.8,zz=-24-e%3,pine=e%3===0;puff(t,i,1.7,zz,pine?1.3:1.6,e,"mass",pine?"pine":"leaf",pine?pineCols:springCols,pine?needleGeo:leafGeo,7)}let caps=new nn(Nv,new Te({color:16777215,roughness:.72}),snowSpots.length),capM=new ge();snowSpots.forEach((p,i)=>{capM.makeScale(p[3],p[4],p[5]),capM.setPosition(p[0],p[1],p[2]),caps.setMatrixAt(i,capM)}),caps.name="树冠积雪",caps.visible=!1,t.add(caps);let roofs=new Gt;roofs.name="屋顶积雪",roofs.visible=!1,n.add(roofs);let ang=Math.atan(.84/2.17);function snowSlab(x,y,z,sx,sy,sz,rot){let m=pt(roofs,16777215,x,y,z,sx,sy,sz);return rot&&(m.rotation.z=rot),m.material.transparent=!0,m.material.opacity=.96,m.material.depthWrite=!1,m}for(const [x,z] of [[-5,-13],[4.4,-13],[-5,13.4]])for(const side of[-1,1])snowSlab(x+side*1.15,2.9,z,2.6,.22,3.85,-side*ang);for(const z of[-5.1,5.1])snowSlab(4.6,3.42,z,7.3,.2,.85),snowSlab(4.6,2.55,z,6.6,.12,2.4);snowSlab(-10.43,.3,.58,4.25,.1,1.22);snowSlab(-1.2,.86,-17.92,14,.12,.22),snowSlab(-1.2,.86,17.94,16,.12,.22);snowSlab(-8.38,.86,-8, .16,.12,14),snowSlab(-8.38,.86,8,.16,.12,12);tuftMat=scatterTufts(n),_n(t)}function Jm(n,t,e,i,s,r={}){let o=new oo,a=new bn(42,1,.16,190),l=new mc({canvas:n,antialias:!0}),c=matchMedia("(prefers-reduced-motion: reduce)").matches,h=matchMedia("(pointer:coarse)").matches,skyFill,sunFill;o.background=new Yt(Oc[0]),o.fog=new ro(Oc[0],.016),skyFill=new Lo(skyTop[0],skyGround[0],hemiLevel[0]),o.add(skyFill);let f=new No(sunHex[0],sunLevel[0]);f.position.set(-14,22,10),f.castShadow=!0,f.shadow.mapSize.set(h?1024:1536,h?1024:1536),f.shadow.camera.near=1.2,f.shadow.camera.far=52,f.shadow.camera.left=f.shadow.camera.bottom=-11,f.shadow.camera.right=f.shadow.camera.top=11,f.shadow.bias=-1.2e-4,f.shadow.normalBias=.016,f.shadow.radius=h?2.1:2.6,f.shadow.intensity=.5,o.add(f),o.add(f.target),sunFill=new No(16769968,.1),sunFill.position.set(12,8,-6),o.add(sunFill);let skyMat=new zn({side:mn,depthWrite:!1,fog:!1,uniforms:{top:{value:new Yt(skyTop[0])},mid:{value:new Yt(Oc[0])}},vertexShader:"varying float h;void main(){vec3 w=(modelMatrix*vec4(position,1.0)).xyz;h=normalize(w-cameraPosition).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:"varying float h;uniform vec3 top;uniform vec3 mid;void main(){float t=smoothstep(-.06,.55,h);gl_FragColor=vec4(mix(mid,top,t),1.0);\n"+"#include <colorspace_fragment>\n}"}),skyDome=new Kt(new Ne(96,18,10),skyMat);skyDome.frustumCulled=!1,skyDome.renderOrder=-1,o.add(skyDome),l.shadowMap.enabled=!0,l.shadowMap.type=Fo,l.toneMapping=Nh,l.toneMappingExposure=1.08;let u=ym(o,qm[0]),d=new Gt;o.add(d),lanePath(d);for(let V of ls)si(pt(d,14136714,-.17,.02,V.z,2.2,.04,1.5),"gravel"),si(pt(d,12625940,-.17,.048,V.z,1.05,.016,.7),"lane");for(let V of Pr){let rt=V.z+V.face*2.23,lt=Math.abs(V.x-gn.roadX);si(pt(d,13743758,(V.x+gn.roadX)/2,.02,rt,lt+.9,.032,1.28),"gravel"),si(pt(d,12625940,(V.x+gn.roadX)/2,.042,rt,Math.max(.62,lt*.42),.014,.6),"lane")}_n(d),ES(o);let g={x:-10.8,z:0,length:42,width:3.2,bankSide:1},v=wm(o,g),p=Em(o);p.teacher.position.set(ni.x,0,ni.z),p.teacher.rotation.y=.81;let m=new U,x=new U,M=new U,y=[],w=new Re({visible:!1}),A=new Be(1,1,1);function _(V,rt,lt){V.traverse(S=>{S.isMesh&&(S.userData.hit={a:rt,i:lt},y.push(S))})}function b(V,rt,lt,S,N,W,H,X,_t){let Nt=new Kt(A,w);return Nt.position.set(S,N,W),Nt.scale.set(H,X,_t),Nt.userData.hit={a:rt,i:lt},V.add(Nt),y.push(Nt),Nt}let D=Dm(o);y.push(...D.snowflakeTargets),p.teacherTarget.userData.hit={a:"teacher"},y.push(p.teacherTarget);let C=new Kt(new We(g.width,g.length),w);C.rotation.x=-Math.PI/2,C.position.set(g.x,.255,g.z),o.add(C);let I=ls.map(V=>{let rt=wS(o,V);return _(rt,"repair",V.id),rt}),E=Ir.map(V=>{let rt=new Gt;o.add(rt),rt.position.set(V.x,0,V.z),pt(rt,13083256,0,.09,0,2.95,.18,2.81);let lt=new Kt(new Be(2.81,.19,2.69),new Te({color:11962460,roughness:1}));rt.add(lt),lt.position.y=.15,si(lt,"soil",!0);for(let S of[-1,1])pt(rt,13873285,S*1.45,.18,0,.075,.18,2.83),pt(rt,13873285,0,.18,S*1.37,2.95,.18,.075);return lt}),P=Ds.map(V=>Ym(V.x,V.z)),R=Ds.map(V=>{let rt=new Gt;rt.position.set(V.x,0,V.z),o.add(rt);let lt=Ir[V.bed],S=lt.slots.length===1?2.81:1.37;return b(o,"plot",V.id,V.x,.27,V.z,S,.32,2.68),rt}),F=Pr.map(V=>{let rt=new Gt;o.add(rt),rt.position.set(V.x,0,V.z),rt.rotation.y=V.face<0?Math.PI:0,rt.userData.occlude={x0:V.x-2.55,x1:V.x+2.55,y0:-2.6,y1:4.2,z0:V.z-2.2,z1:V.z+2.2};let lt=Om(rt,V.kind);return _(lt.service,V.kind),b(rt,V.kind,void 0,0,.95,1.66,1.47,1.93,.15),Zm(rt,V.name,0,2.32,1.72,1.45),{...V,...lt,root:rt,inside:!1}}),G=new Gt;o.add(G),G.position.set(vn.x,0,vn.z),Bm(G),b(G,"construction",void 0,0,.71,0,4.4,1.48,3.2);let B=TS(o);B.name="\u627E\u773C\u955C\u7684\u732A\u7238\u7238",B.visible=!1;let j=b(B,"pig",null,0,.72,0,1.31,1.56,1.11),{object:k,glint:Y}=AS(o),$=b(k,"find",null,0,.23,0,1.02,.66,1),ut=[];for(let V of[...I,...F.map(rt=>rt.root),G])V.traverse(rt=>{rt.isMesh&&rt.material.visible!==!1&&!rt.material.transparent&&ut.push(rt)});let Pt=null,J=null;function mt(V){return!!Pt&&V?.a===Pt.action&&V.i===Pt.token}function Et(V){return V?.a==="find"||V?.a==="pig"}function Vt(V){Pt=Er(V),Et(oe)&&!mt(oe)&&jt();let rt=Pt?.action==="find",lt=Pt?.action==="pig";if(B.visible=!!lt,k.visible=!!rt,!Pt)return;let S=rt?k:B,N=rt?$:j;S.position.set(Pt.x,rt?walkH(Pt.x,Pt.z)+.05:0,Pt.z),rt&&k.scale.setScalar(1.8),N.userData.hit={a:Pt.action,i:Pt.token},S.updateWorldMatrix(!0,!0)}let q=gm();o.add(q),q.scale.setScalar(1.08),q.position.set(gn.roadX,0,-11.05);let Xt=vc(o,0,0,.95,.62),fe=new Kt(new Ms(.24,.31,32),new Re({color:16771748,transparent:!0,opacity:.9,depthWrite:!1}));fe.rotation.x=-Math.PI/2,fe.visible=!1,o.add(fe);let zt=new nn(new Ne(1,6,4),new Re({color:16769484}),54);zt.frustumCulled=!1,zt.instanceMatrix.setUsage(ei),o.add(zt);let Jt=new nn(new Ne(1,6,4),new Re({color:8900569}),12);Jt.instanceMatrix.setUsage(ei),Jt.frustumCulled=!1,o.add(Jt);let te=new ve,K=new st,ot=new Uo,at=new Set,Rt=new st,yt=null,Ut=null,Bt=null,oe=null,le=[],ie=!1,z=!1,Pe=-1,se=!1,Me=0,Ct=1150,pe="",qt=0,ee=-1,L="",T=0,Z=[],ct=performance.now(),nt=0,wt=0,dt=null,tt=bm(o);tt.finish();let et=new st(q.position.x,q.position.z),xt=new st;r.mount?.({scene:o,girl:q,crops:R,beds:P,slots:Ds,hits:y});let lookPt=new U,wantCam=new U,camDir=new U,camRay=new Uo,camTmp=new U,camHold=8.5,camBlock=[],frameExtra=0;function addBlock(m){if(!m.isMesh||!m.material||m.material.visible===!1||m===skyDome||m===u)return;if(m.material.transparent&&m.material.opacity<.45||m.isInstancedMesh&&m.count>90)return;let p=m;for(;p;p=p.parent)if(p===q||p===d)return;m.geometry.boundingSphere||m.geometry.computeBoundingSphere();let sx=Math.abs(m.scale.x),sy=Math.abs(m.scale.y),sz=Math.abs(m.scale.z);for(p=m.parent;p;p=p.parent)sx*=Math.abs(p.scale.x),sy*=Math.abs(p.scale.y),sz*=Math.abs(p.scale.z);let rad=m.geometry.boundingSphere.radius*Math.max(sx,sy,sz);rad>=.25&&rad<=16&&camBlock.push(m)}function O(){let V=Math.max(1,n.clientWidth),rt=Math.max(1,n.clientHeight);l.setPixelRatio(Math.min(devicePixelRatio,h?1.65:2,Math.sqrt(145e4/(V*rt)))),l.setSize(V,rt,!1),a.aspect=V/rt,a.near=.16,a.far=190,a.updateProjectionMatrix()}new ResizeObserver(O).observe(n);let camYaw=0,camPitch=.5,camDist=8.4,camReady=!1,camHoops=[],camSheds=[],camHouses=[];function shedHit(b,x0,y0,z0,x1,y1,z1){let dx=x1-x0,dy=y1-y0,dz=z1-z0,t0=0,t1=1;for(let [p,d,mn,mx]of[[x0,dx,b.x0,b.x1],[y0,dy,b.y0,b.y1],[z0,dz,b.z0,b.z1]]){if(Math.abs(d)<1e-6){if(p<mn||p>mx)return!1;continue}let a1=(mn-p)/d,a2=(mx-p)/d;if(a1>a2){let t=a1;a1=a2;a2=t}if(a1>t0)t0=a1;if(a2<t1)t1=a2;if(t0>t1)return!1}return t0<=1&&t1>=0}function hoopOn(h,x0,y0,z0,x1,y1,z1){let pos=h.geometry.attributes.position,n=pos.count,step=Math.max(1,n/16|0),dx=x1-x0,dy=y1-y0,dz=z1-z0,den=dx*dx+dy*dy+dz*dz||1;h.updateWorldMatrix(!0,!1);for(let i=0;i<n;i+=step){camTmp.set(pos.getX(i),pos.getY(i),pos.getZ(i)).applyMatrix4(h.matrixWorld);let px=camTmp.x-x0,py=camTmp.y-y0,pz=camTmp.z-z0,t=(px*dx+py*dy+pz*dz)/den;if(t<.05||t>.96)continue;if(Math.hypot(camTmp.x-(x0+dx*t),camTmp.y-(y0+dy*t),camTmp.z-(z0+dz*t))<1.45)return!0}return!1}function it(V){camDist=Math.min(13,Math.max(6.15,camDist)),camPitch=Math.min(.68,Math.max(.34,camPitch));let aspect=n.clientWidth/Math.max(1,n.clientHeight);let lt=q.position.x,S=q.position.z,feet=q.position.y||0;let horiz=Math.cos(camPitch)*camDist,lift=Math.sin(camPitch)*camDist;lookPt.set(lt,feet+2.35,S);wantCam.set(lt+Math.sin(camYaw)*horiz,feet+1.2+lift,S+Math.cos(camYaw)*horiz);if(!camReady){a.position.copy(wantCam);camReady=!0}else{let k=1-Math.exp(-Math.max(.016,V)*5);a.position.lerp(wantCam,k)}a.lookAt(lookPt);a.fov=48;a.aspect=aspect;a.updateProjectionMatrix();a.updateMatrixWorld();let ease=Math.min(1,Math.max(.016,V)*6);for(let g of camSheds){let b=g.userData.shed,px=a.position.x,py=a.position.y,pz=a.position.z,pin=(x,y,z)=>x>=b.x0&&x<=b.x1&&y>=b.y0&&y<=b.y1&&z>=b.z0&&z<=b.z1,cover=pin(lt,feet+.9,S)||pin(px,py,pz)||shedHit(b,lt,feet+.12,S,px,py,pz)||shedHit(b,lt,feet+1.15,S,px,py,pz);g.traverse(m=>{if(!m.isMesh||!m.userData.film)return;if(!m.userData.ownMat){let src=m.material;m.material=src.clone(),m.material.transparent=!0,m.material.depthWrite=!1,m.userData.ownMat=1,m.userData.restOp=src.opacity}if(cover)m.material.opacity=0,m.material.depthWrite=!1;else m.material.opacity+=(m.userData.restOp-m.material.opacity)*Math.min(1,ease*3)})}for(let g of camHouses){let b=g.userData.occlude,px=a.position.x,py=a.position.y,pz=a.position.z,house=shedHit(b,lt,feet+.35,S,px,py,pz)||shedHit(b,lt,feet+1.25,S,px,py,pz);g.traverse(m=>{if(!(m.isMesh||m.isSprite)||!m.geometry||m.userData.floor)return;if(m.userData.keepVis==null){let mat=m.material;m.userData.keepVis=m.visible!==!1&&(!mat||mat.visible!==!1)}if(!m.userData.keepVis)return;m.visible=!0;let hit=!1;if(house){if(!m.userData.wb){let geo=m.geometry;geo.boundingBox||geo.computeBoundingBox();let bb=geo.boundingBox,minx=1e9,miny=1e9,minz=1e9,maxx=-1e9,maxy=-1e9,maxz=-1e9;m.updateWorldMatrix(!0,!1);for(let x of[bb.min.x,bb.max.x])for(let y of[bb.min.y,bb.max.y])for(let z of[bb.min.z,bb.max.z]){camTmp.set(x,y,z).applyMatrix4(m.matrixWorld);if(camTmp.x<minx)minx=camTmp.x;if(camTmp.x>maxx)maxx=camTmp.x;if(camTmp.y<miny)miny=camTmp.y;if(camTmp.y>maxy)maxy=camTmp.y;if(camTmp.z<minz)minz=camTmp.z;if(camTmp.z>maxz)maxz=camTmp.z}let pad=.14;m.userData.wb={x0:minx-pad,x1:maxx+pad,y0:miny-pad,y1:maxy+pad,z0:minz-pad,z1:maxz+pad}}let wb=m.userData.wb;hit=shedHit(wb,lt,feet+.35,S,px,py,pz)||shedHit(wb,lt,feet+1.25,S,px,py,pz)}if(!m.userData.ownMat){if(!hit)return;let src=m.material;if(!src||!src.clone)return;m.material=src.clone(),m.material.transparent=!0,m.material.opacity=src.opacity??1,m.material.needsUpdate=!0,m.userData.ownMat=1,m.userData.restOp=src.opacity??1}let goal=hit?0:m.userData.restOp;m.material.opacity+=(goal-m.material.opacity)*Math.min(1,ease*3),m.material.depthWrite=m.material.opacity>.55})}f.target.position.set(lt,feet+.35,S);f.position.set(lt-18,feet+11,S+7)}function bindPlayGestures(){let pointers=new Map,moved=!1,sx=0,sy=0,pinch=0;n.style.touchAction="none";let stage=n.parentElement;stage&&(stage.style.touchAction="none");let swallow=ev=>{ev.cancelable&&ev.preventDefault()};n.addEventListener("touchmove",swallow,{passive:!1});stage&&stage.addEventListener("touchmove",swallow,{passive:!1});n.addEventListener("contextmenu",ev=>ev.preventDefault());n.addEventListener("wheel",ev=>{ev.preventDefault();camDist=Math.min(13,Math.max(6.15,camDist+Math.sign(ev.deltaY)*.42))},{passive:!1});n.addEventListener("pointerdown",ev=>{if(ev.button!=null&&ev.button!==0&&ev.button!==2)return;n.setPointerCapture?.(ev.pointerId);pointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY,b:ev.button});if(pointers.size===1){moved=!1;sx=ev.clientX;sy=ev.clientY}else if(pointers.size>=2){moved=!0;let p=[...pointers.values()];pinch=Math.hypot(p[0].x-p[1].x,p[0].y-p[1].y)||1}});n.addEventListener("pointermove",ev=>{let p=pointers.get(ev.pointerId);if(!p)return;let dx=ev.clientX-p.x,dy=ev.clientY-p.y;p.x=ev.clientX;p.y=ev.clientY;if(Math.hypot(ev.clientX-sx,ev.clientY-sy)>14)moved=!0;if(pointers.size>=2){let ps=[...pointers.values()],d=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)||1,scale=d/(pinch||d);pinch=d;camDist=Math.min(13,Math.max(6.15,camDist/scale));return}if(pointers.size===1&&moved){camYaw-=dx*.0055;camPitch=Math.min(.68,Math.max(.34,camPitch-dy*.004))}});let up=ev=>{if(!pointers.has(ev.pointerId))return;let was=pointers.size;pointers.delete(ev.pointerId);if(was===1&&!moved&&ev.button!==2)tryInteract(ev)};n.addEventListener("pointerup",up);n.addEventListener("pointercancel",up)}function Q(V){for(;V;){if(!V.visible)return!1;V=V.parent}return!0}let vt=0,gt=R.length,Mt=0,Wt=0;function ce(V,rt){return Math.min(12,Math.max(0,Math.floor(12*(rt-V.dayAt)/V.seasonMs)))}function ft(V){let rt=Ut.plots[V],lt=R[V],S=Ut.s===3?0:vt,N=rt?JSON.stringify([Ut.s,Ut.roof,rt,S]):"empty";if(Z[V]===N)return;Z[V]=N,lt.traverse(H=>{H.isInstancedMesh&&H.dispose()});for(let H=y.length-1;H>=0;H--)(y[H].parent===lt||y[H].userData.cropIndex===V)&&y.splice(H,1);if(lt.clear(),!rt)return;Ip(lt,rt,Ut.s,Fp(rt,Ut.s,Ut.roof,S/12)),lt.traverse(H=>{H.isMesh&&H.material&&H.material.visible!==!1&&(H.castShadow=H.receiveShadow=!0)});let W=lt.getObjectByName("\u679D\u5934\u7EA2\u7F8E\u4EBA");W&&(W.userData.hit={a:"plot",i:V},W.userData.cropIndex=V,y.push(W)),b(lt,"plot",V,0,.88,0,.95,1.39,.92)}function $t(V){if(!(!Ut||ie)){if(V>=Wt){Wt=V+1e3;let rt=ce(Ut,Date.now()+Mt);rt!==vt&&(vt=rt,gt=0)}gt<R.length&&ft(gt++)}}function jt(){Bt=oe=null,le=[],fe.visible=!1}let Lt=null,he=null,Le=null,Nn=!1,Bs=V=>Sc.find(rt=>rt.id===V),li=()=>Date.now()+Mt;function bi(){let V=Ut?.fishing?.cast;return V&&V.endsAt>li()?V:null}function Ur(V){jt(),q.position.x=V.x,q.position.z=V.z,q.rotation.y=Math.atan2(V.waterX-V.x,V.waterZ-V.z)}function Xi(V=!1){let rt=bi(),lt=rt&&Bs(rt.spot);lt?((V||rt.token!==Lt)&&(Ur(lt),et.set(lt.x,lt.z-.4)),Lt=rt.token,he=lt):(Lt=null,he=null,Nn=!1),!ie&&!z&&q.userData.equip(he?"rod":Ut?.carryingWater&&Ut.water?"water":"none")}function wi(V,rt){let lt=bi(),S=ie&&(pe==="reelFish"||pe==="missFish");Lt&&!lt&&!S&&Xi();let N=S?Le:he,W="idle",H=0;if(N&&!z){if(S)W=pe==="missFish"?"miss":rt<.9?"reel":"catch",H=W==="reel"?rt/.9:rt;else if(lt){let X=li()-lt.startedAt;X<850?(W="cast",H=Ns(X/850,0,1)):li()>=lt.biteAt?(W="bite",H=Ns((li()-lt.biteAt)/(lt.endsAt-lt.biteAt),0,1)):(W="wait",H=Ns(X/(lt.biteAt-lt.startedAt),0,1))}M.set(N.x,.95,N.z),x.set(N.waterX,.26,N.waterZ)}W!=="idle"&&(q.userData.pose(V*.001,0,H,S?pe:W),q.updateWorldMatrix(!0,!0)),p.update({time:V*.001,learned:!!Ut?.fishing?.learned,phase:W,progress:H,rodTip:q.userData.rodTip(m),waterPoint:x,shorePoint:M,reduced:c})}let qi=null,on=null,Ti=[],Ai=null,Fr=new U;function Hn(){let V=Ut?.magic?.show;return V&&V.endsAt>li()?V:null}function Ei(){if(!Ut||Ut.costume!=="ice"||z||se||ie||bi()||Hn())return null;let{x:V,z:rt}=q.position;if(Fc(V,rt)||ls.some(S=>V>=S.left&&V<=S.right&&rt>=S.top&&rt<=S.bottom))return null;let lt=S=>Math.hypot(S.x-V,S.z-rt);return Ar.reduce((S,N)=>lt(N)<lt(S)?N:S)}function pa(V=!1){let rt=Hn(),lt=rt&&Ar.find(S=>S.id===rt.site);if(oe?.a==="collectSnow"&&!Ti.some(S=>S.token===oe.i)&&jt(),!lt||z){on=null,qi=null;return}(rt.token!==qi||V)&&(jt(),at.clear(),Rt.set(0,0),se=!1,O(),q.position.set(lt.x,0,lt.z),q.rotation.y=.1,q.userData.equip("none"),et.set(lt.x,lt.z-.4)),qi=rt.token,on=lt}function ma(V,rt){let lt=Hn();on&&!lt&&(on=null,qi=null,Xi());let S=null;lt&&on&&!z&&(S=Ns((li()-lt.startedAt)/4500,0,1),q.userData.iceDance(V*.001,S,c),Fr.set(on.castleX,0,on.castleZ));let N=ie&&pe==="collectSnow"&&Ai?Ti.map(W=>W.token===Ai?{...W,y:.72*rt}:W):Ti;D.update({time:V*.001,costume:Ut?.costume??"seasonal",progress:S,castPoint:Fr,snowPoints:N,reduced:c})}function zs(V,rt){let lt=rt.clone();if(lt.y=0,V?.a==="magicSite"){let N=Ar.find(W=>W.id===V.i);if(!N)return;lt.set(N.x,0,N.z)}else if(V?.a==="collectSnow"){let N=Ti.find(W=>W.token===V.i);if(!N)return;lt.set(N.x,0,N.z+.47)}else if(V?.a==="teacher")lt.set(ni.x+.28,0,ni.z+.85);else if(V?.a==="fishingSpot"){let N=Bs(V.i);if(!N)return;lt.set(N.x,0,N.z)}else if(V?.a==="plot"){let N=Ds[V.i];lt.set(N.x,0,N.z+.87)}else if(V?.a==="repair"){let N=ls[V.i??0];lt.set(N.left-.35,0,N.z+.77)}else if(V?.a==="pig")lt.set(B.position.x,0,B.position.z+.62);else if(V?.a==="collectEgg"){let N=r.eggAt?.(V.i);if(!N)return;lt.set(N.x,0,N.z+.53)}else if(V?.a==="find")lt.set(k.position.x,0,k.position.z+.23);else if(V?.a==="construction")lt.set(vn.x,0,vn.z-vn.halfZ-.46);else if(V){let N=Pr.find(W=>W.kind===V.a);N&&lt.set(N.x,0,N.z+.13*N.face)}oe=V?{...V}:null,le=Wm(q.position,lt),Bt=le.shift();let S=le.at(-1)??Bt;fe.position.set(S.x,.065,S.z),fe.visible=!0}function interactNow(hit,point){if(!hit||ie)return;let px=point?.x??q.position.x,pz=point?.z??q.position.z;if(Math.hypot(px-q.position.x,pz-q.position.z)>4.8){let el=document.getElementById("nearPrompt");el&&(el.hidden=!1,el.textContent="走近一点，再轻点");return}jt(),Et(hit)?mt(hit)&&!J&&(J=hit,Promise.resolve(t(hit)).finally(()=>{J===hit&&(J=null)})):hit.a==="collectEgg"?r.eggAt?.(hit.i)&&(r.pickEgg?.(hit.i),t(hit)):hit.a==="collectSnow"?Ti.some(Ot=>Ot.token===hit.i)&&(Ai=hit.i,t(hit)):hit.a==="magicSite"?Ei()?.id===hit.i&&t(hit):t(hit)}function nearHint(){let el=document.getElementById("nearPrompt");if(!el)return;if(ie){el.hidden=!0;return}let best=null,bd=1e9;for(let m of y){if(!Q(m)||!m.userData.hit)continue;let a=m.userData.hit.a;if(a==="repair")continue;let limit=a==="fill"||a==="market"||a==="stock"?3.4:a==="find"?1.9:a==="plot"?1.85:1.45;m.getWorldPosition(camTmp);let d=Math.hypot(camTmp.x-q.position.x,camTmp.z-q.position.z);d<limit&&d<bd&&(bd=d,best=m.userData.hit)}for(let n of ls){let d=Math.hypot(n.left+.2-q.position.x,n.z-q.position.z);d<1.7&&d<bd&&(bd=d,best={a:"repair",i:n.id})}let td=Math.hypot(p.teacher.position.x-q.position.x,p.teacher.position.z-q.position.z);td<2.2&&td<bd&&(best={a:"teacher"},bd=td);if(yardAnimals)for(let an of yardAnimals){let d=Math.hypot(an.root.position.x-q.position.x,an.root.position.z-q.position.z);d<1.55&&d<bd&&(bd=d,best={a:an.pen&&an.pen.north<0?"duck":"hen"})}for(let an of critters){if(!an.root)continue;let d=Math.hypot(an.root.position.x-q.position.x,an.root.position.z-q.position.z);an.kind==="sq"&&d<1.7&&d<bd?(bd=d,best={a:"squirrel"}):an.kind==="bird"&&d<1.55&&an.root.position.y>1.15&&d<bd&&(camTmp.copy(an.root.position).project(a),camTmp.z<1&&Math.abs(camTmp.x)<.9&&Math.abs(camTmp.y)<.88)&&(bd=d,best={a:"bird"})}if(!best){el.hidden=!0;return}el.hidden=!1,el.textContent=best.a==="teacher"?"轻点太公，和他说话":best.a==="plot"?(At.plots[best.i]?"轻点这棵红美人":"轻点，种下树苗"):best.a==="pig"?"轻点鸭子":best.a==="find"?"轻点，捡起眼镜":best.a==="collectEgg"?"轻点，收鸡蛋":best.a==="repair"?"轻点棚门":best.a==="fill"||best.a==="market"||best.a==="stock"?(Fc(q.position.x,q.position.z)?(best.a==="fill"?"轻点水槽":best.a==="market"?"轻点柜台":"轻点货架"):"轻点门口"):best.a==="squirrel"?"旁边有只松鼠":best.a==="bird"?"抬头能看见鸟":best.a==="duck"?"旁边有鸭子":best.a==="hen"?"旁边有母鸡":(el.hidden=!0,"")}function tryInteract(V){if(z||ie||Hn())return;if(se){se=!1,O();return}let rt=n.getBoundingClientRect();K.set((V.clientX-rt.left)/rt.width*2-1,1-(V.clientY-rt.top)/rt.height*2),ot.setFromCamera(K,a);let lt=bi();if(lt&&he){let It=Q(p.floatTarget)&&ot.intersectObject(p.floatTarget,!1)[0];t({a:It?"reelSpot":"fishingStatus",i:lt.token});return}let S=ot.intersectObjects(y.filter(Q),!1),N=ot.intersectObject(C,!1)[0];if(N&&(!S[0]||N.distance<S[0].distance)){let It=ot.intersectObjects(ut.filter(Q),!1)[0];if(!It||It.distance>=N.distance-.04){let ht=Sc.reduce((Ot,Dt)=>Math.abs(Dt.waterZ-N.point.z)<Math.abs(Ot.waterZ-N.point.z)?Dt:Ot);interactNow({a:"fishingSpot",i:ht.id},N.point);return}}let W=S.find(It=>mt(It.object.userData.hit)),H;if(W&&!J){let ht=W.object.getWorldPosition(new U).sub(ot.ray.origin).dot(ot.ray.direction),Ot=ot.intersectObjects(ut.filter(Q),!1)[0];(!Ot||Ot.distance>=ht-.04)&&(H=W)}let X=S.filter(It=>["collectEgg","collectSnow"].includes(It.object.userData.hit?.a)),_t=H;if(X.length){let It=ot.intersectObjects(ut.filter(Q),!1)[0],ht=X.filter(ae=>!It||It.distance>=ae.distance-.04);H&&ht.push(H);let Ot=new U,Dt=1/0;for(let ae of ht){ae.object.getWorldPosition(Ot).project(a);let Ce=Math.hypot((Ot.x-K.x)*rt.width,(Ot.y-K.y)*rt.height);Ce<Dt&&(Dt=Ce,_t=ae)}}let Nt=S.filter(It=>!Et(It.object.userData.hit)&&!["collectEgg","collectSnow"].includes(It.object.userData.hit?.a)),St=_t??Nt.find(It=>It.object.userData.hit?.a==="plot")??Nt[0],Tt=ot.intersectObject(u)[0]?.point;St?.object.userData.hit&&interactNow(St.object.userData.hit,St.point)}bindPlayGestures();window.addEventListener("keydown",V=>{let k=V.key.toLowerCase();(k.startsWith("arrow")||k===" ")&&V.preventDefault(),document.querySelector("dialog")?.open||at.add(k)}),window.addEventListener("keyup",V=>at.delete(V.key.toLowerCase())),window.addEventListener("blur",()=>{at.clear(),Rt.set(0,0)});function Or(V){if(document.hidden){nt=0;return}let rt=Math.min(.05,(V-ct)/1e3);ct=V;let ix=Rt.x+Number(at.has("d")||at.has("arrowright"))-Number(at.has("a")||at.has("arrowleft")),iy=Rt.y+Number(at.has("s")||at.has("arrowdown"))-Number(at.has("w")||at.has("arrowup")),N=0,W=bi();let fwdX=-Math.sin(camYaw),fwdZ=-Math.cos(camYaw),rightX=Math.cos(camYaw),rightZ=-Math.sin(camYaw),lt=rightX*ix+fwdX*(-iy),S=rightZ*ix+fwdZ*(-iy);if(W&&he&&!ie&&(ix||iy))t({a:"fishingStatus",i:W.token}),Nn=!!(ix||iy);if(ie)lt=S=0;else if(ix||iy)jt();let H=Math.hypot(lt,S);if(!ie&&!document.querySelector("dialog")?.open){if(H>.05){let ht=Ut?.carryingWater?Ut.water/Ut.cap:0,Ot=5.6*(1-.35*ht),Dt=Math.min(H,rt*Ot),ae=Ns(q.position.x+lt/H*Dt,q.position.z>-.25&&q.position.z<1.5?-12.6:gn.west,gn.east),Ce=Ns(q.position.z+S/H*Dt,gn.north,gn.south),Ae=q.position.x,be=q.position.z;ca(ae,be)&&!sqHit(ae,be)&&!yardHit(ae,be)&&(q.position.x=ae),ca(q.position.x,Ce)&&!sqHit(q.position.x,Ce)&&!yardHit(q.position.x,Ce)&&(q.position.z=Ce);let Ye=Math.hypot(q.position.x-Ae,q.position.z-be);Ye>4e-4&&(N=1,qt+=Ye/5,q.rotation.y=Math.atan2(lt,S))}else if(Bt)if(le.length)Bt=le.shift();else{let ht=oe;jt(),Et(ht)?mt(ht)&&!J&&(J=ht,Promise.resolve(t(ht)).finally(()=>{J===ht&&(J=null)})):ht?.a==="collectEgg"?r.eggAt?.(ht.i)&&(r.pickEgg?.(ht.i),t(ht)):ht?.a==="collectSnow"?Ti.some(Ot=>Ot.token===ht.i)&&(Ai=ht.i,t(ht)):ht?.a==="magicSite"?Ei()?.id===ht.i&&t(ht):ht&&t(ht)}}let X=Fc(q.position.x,q.position.z);for(let ht of F){let Ot=X?.kind===ht.kind;ht.inside!==Ot&&(ht.inside=Ot,ht.setInside(Ot))}let[_t,Nt]=Xm(q.position.x,q.position.z);T=_t,Nt!==L&&(L=Nt,e(_t,Nt));let St=Math.floor(qt*9/Math.PI);N&&St!==ee&&(s(T),ee=St);let Tt=Ns(1-(Me-V)/Ct,0,1),It=Tt<1?Math.sin(Tt*Math.PI):0;if(pe==="fill"&&ie&&q.userData.setWater(Math.min(1,Tt*1.65),1),q.userData.pose(N?qt:V*.001,N,It,pe,yt?.beat(Tt)??0),yt&&yt.update(Tt),wi(V,Tt),ma(V,Tt),q.position.y=walkH(q.position.x,q.position.z)+(N?(1-Math.cos(qt*2.2))*.035:0),p.teacher.position.y=walkH(p.teacher.position.x,p.teacher.position.z),nearHint(),ie&&["collectEgg","collectSnow"].includes(pe)&&(q.rotation.x+=It*.33,q.position.y-=It*.11),dt&&(q.position.y+=dt.y),Xt.visible=q.visible,Xt.position.set(q.position.x,q.position.y+.03,q.position.z),Jt.visible=It>.23&&["water","feed","spray"].includes(pe),Jt.visible){Jt.position.copy(q.position),Jt.rotation.y=q.rotation.y;for(let ht=0;ht<12;ht++){let Ot=(Tt*2+ht/12)%1;te.position.set(.1+Math.sin(ht)*.065,.91-Ot*Ot*.85,.63+Ot*.48),te.scale.set(.031,.059,.031),te.rotation.set(0,0,0),te.updateMatrix(),Jt.setMatrixAt(ht,te.matrix)}Jt.instanceMatrix.needsUpdate=!0}if(Ut&&!c){for(let ht=0;ht<zt.count;ht++){let Ot=V*45e-5+ht*.71,Dt=Ut.s;te.position.set(q.position.x+Math.sin(ht*32.1)*8+Math.sin(Ot)*.55,5.3-Ot*(Dt===1?5:.88)%5.2,q.position.z+Math.cos(ht*4.7)*6),te.rotation.set(Dt===1?0:Ot*.8,0,Dt===1?-.16:Ot),te.scale.set(Dt===1?.01:.047,Dt===1?.24:Dt===3?.038:.023,.027),te.updateMatrix(),zt.setMatrixAt(ht,te.matrix)}zt.instanceMatrix.needsUpdate=!0}tickAtmosphere(V,o,q);if(k.visible){let ht=ie&&pe==="find"?Tt:0;k.position.y=walkH(k.position.x,k.position.z)+.04+ht*(.55+.1*Math.sin(Math.PI*ht)),k.rotation.y=ht*.54,k.scale.setScalar(1-.38*ht)}if(B.visible&&!c&&(B.rotation.z=Math.sin(V*.0018)*.021,B.rotation.y=Math.sin(V*.00125)*.076),Pt){let Ot=(a.right-a.left)/Math.max(1,n.clientWidth)*(h?48:34);$.scale.set(Math.max(1.02,Ot),Math.max(.66,Ot*.9),Math.max(1,Ot)),j.scale.set(Math.max(1.31,Ot),Math.max(1.56,Ot),Math.max(1.11,Ot)),k.visible&&(Y.quaternion.copy(a.quaternion),Y.scale.setScalar(c?.77:.79+.3*Math.sin(V*.0039)))}$t(V),v.update(c?0:V*.001,Ut?.s??0),fe.visible&&!c&&fe.scale.setScalar(1+.07*Math.sin(V*.009)),r.tick?.({time:V*.001,dt:rt,scene:o,girl:q,shot:Pe,cinema:z,state:Ut,camera:a,canvas:n,phase:Tt,action:pe,working:ie}),i(q.position.x,q.position.z),it(rt),l.render(o,a),nt=requestAnimationFrame(Or)}return document.addEventListener("visibilitychange",()=>{document.hidden?(cancelAnimationFrame(nt),nt=0,at.clear(),Rt.set(0,0)):nt||(ct=performance.now(),nt=requestAnimationFrame(Or))}),skyDome.castShadow=skyDome.receiveShadow=!1,o.traverse(m=>{if(!m.isMesh||!m.material||m===skyDome)return;let mat=m.material;if(mat.visible===!1||mat.isShaderMaterial||mat.transparent&&(mat.opacity??1)<.55)return;m.receiveShadow=!0;if(m===u){m.castShadow=!1;return}if(m.isInstancedMesh&&m.count>28)return;m.geometry.boundingSphere||m.geometry.computeBoundingSphere();let rad=m.geometry.boundingSphere.radius,sx=Math.abs(m.scale.x),sy=Math.abs(m.scale.y),sz=Math.abs(m.scale.z);for(let p=m.parent;p;p=p.parent)sx*=Math.abs(p.scale.x),sy*=Math.abs(p.scale.y),sz*=Math.abs(p.scale.z);rad*Math.max(sx,sy,sz)>=(h?.62:.28)&&(m.castShadow=!0)}),d.traverse(m=>{m.isMesh&&(m.castShadow=!1,m.receiveShadow=!0)}),E.forEach(m=>{m.castShadow=!1,m.receiveShadow=!0}),[q,p.teacher].forEach(root=>root.traverse(m=>{if(!m.isMesh||!m.material||m.material.visible===!1||m.material.transparent)return;m.geometry.boundingSphere||m.geometry.computeBoundingSphere();let sx=Math.abs(m.scale.x),sy=Math.abs(m.scale.y),sz=Math.abs(m.scale.z);for(let p=m.parent;p;p=p.parent)sx*=Math.abs(p.scale.x),sy*=Math.abs(p.scale.y),sz*=Math.abs(p.scale.z);m.geometry.boundingSphere.radius*Math.max(sx,sy,sz)>=.11&&(m.castShadow=!0)})),addWeatherDress(o),glueCurve(o,[q,skyDome,p.teacher]),critters=spawnCritters(o),o.traverse(addBlock),o.traverse(m=>{m.userData&&m.userData.hoop&&camHoops.push(m),m.userData&&m.userData.shed&&camSheds.push(m),m.userData&&m.userData.occlude&&camHouses.push(m)}),p.teacher.traverse(m=>{m.isMesh&&m.material&&m.material.visible!==!1&&camBlock.push(m)}),O(),nt=requestAnimationFrame(Or),{magicSite(){return Ei()?.id??null},approachMagic(){let V=Ei();return V?(zs({a:"magicSite",i:V.id},Ym(V.x,V.z)),!0):!1},stick(V,rt){Rt.set(V,rt)},film(V){Pe=V,z=!1,se=!1,dt=null,q.visible=!0,tt.finish?.(),V<0&&bi()&&Xi(!0),r.film?.(V),O()},equip(V){q.userData.equip(V)},work(V,rt=1150,lt){if(jt(),ie=!0,pe=V,Ct=rt,Me=performance.now()+rt,Rt.set(0,0),at.clear(),q.userData.equip(bS[V]??V),V==="fill"&&q.userData.setWater(0,1),Jt.material.color.setHex(V==="feed"?10780754:9295841),V==="reelFish"||V==="missFish")Le=Bs(lt)??he,Le&&Ur(Le);else if(V==="pick"&&R[lt]){let S=R[lt];q.rotation.y=Math.atan2(S.position.x-q.position.x,S.position.z-q.position.z),yt=Mm(S,q,Ut?.fruit??0)}else q.rotation.y=V==="stock"?0:Math.PI},rest(){Le=null,Ai=null,yt&&(yt.finish(),yt=null),q.userData.setBasket(Ut?.fruit??0),ie=!1,Me=0,pe="",q.userData.equip(Ut?.carryingWater&&Ut.water?"water":"none"),Ut&&q.userData.setWater(Ut.water,Ut.cap),Xi(),Hn()&&q.userData.equip("none")},portrait(){},update(V,rt=Date.now()){Ut=V,q.userData.setSeason(V.s),yt||q.userData.setBasket(V.fruit),q.setCostume(V.costume||"seasonal"),q.userData.setWater(V.water,V.cap),!ie&&!z&&q.userData.equip(V.carryingWater&&V.water?"water":"none"),o.background.setHex(Oc[V.s]),o.fog.color.setHex(Oc[V.s]),o.fog.density=[.007,.006,.008,.01][V.s],u.material.color.setHex(qm[V.s]),(function(){let base=u.userData.baseColor,attr=u.geometry.getAttribute("color");if(!base||!attr)return;let snow=V.s===3,rain=V.s===1;for(let i=0;i<base.length;i+=3){let k=snow?i/3%6===0?.1:.2:rain?.22:0,wr=rain?.3:.96,wg=rain?.32:.98,wb=rain?.28:.99;attr.setXYZ(i/3,base[i]*(1-k)+k*wr,base[i+1]*(1-k)+k*wg,base[i+2]*(1-k)+k*wb)}attr.needsUpdate=!0,u.material.emissive.setHex(snow?14869218:0),u.material.emissiveIntensity=snow?.12:0,u.material.roughness=rain?.45:.92;let woods=o.getObjectByName("\u6797\u7f18");woods&&woods.traverse(m=>{if(m.isInstancedMesh&&(m.geometry===Nv||m.geometry===leafGeo)&&m.instanceColor){m.userData.baseCols||(m.userData.baseCols=Float32Array.from(m.instanceColor.array));let baseC=m.userData.baseCols,arr=m.instanceColor.array,k=snow?.58:0;for(let i=0;i<arr.length;i++)arr[i]=baseC[i]*(1-k)+(i%3===2?.95:1)*k;m.instanceColor.needsUpdate=!0}else if(m.isMesh&&!m.isInstancedMesh&&(m.geometry===Nv||m.geometry===leafGeo)&&m.material&&m.material.color){m.userData.baseHex??(m.userData.baseHex=m.material.color.getHex()),m.material.color.setHex(m.userData.baseHex),snow&&m.material.color.lerp(snowTint,.55)}}),applyTreeSeason(V.s);for(let wm of summerCols)wm.roughness=V.s===1?.32:.78;for(let wm of springCols)wm.roughness=V.s===1?.42:.9;for(let wm of autumnCols)wm.roughness=V.s===1?.4:.84;let cap=o.getObjectByName("\u6811\u51a0\u79ef\u96ea"),roof=o.getObjectByName("\u5c4b\u9876\u79ef\u96ea");cap&&(cap.visible=snow),roof&&(roof.visible=snow),weatherSnow&&(weatherSnow.visible=snow),tuftMat&&(tuftMat.color.setHex(7317562),snow&&tuftMat.color.lerp(snowTint,.22),tuftMat.roughness=V.s===1?.4:1);d.traverse(m=>{if(!m.isMesh||!m.material||!m.material.color||m.material.map&&m.material.map.name&&m.material.map.name.indexOf("lane")<0&&m.material.map.name.indexOf("gravel")<0)return;m.userData.baseHex??(m.userData.baseHex=m.material.color.getHex()),m.material.color.setHex(m.userData.baseHex),V.s===1&&m.material.color.multiplyScalar(.74),m.material.roughness=V.s===1?.3:.92,snow&&m.material.color.lerp(snowTint,.12)})})(),f.color.setHex(sunHex[V.s]),f.intensity=sunLevel[V.s],skyFill.color.setHex(skyTop[V.s]),skyFill.groundColor.setHex(skyGround[V.s]),skyFill.intensity=hemiLevel[V.s],sunFill.color.setHex(V.s===3?15133940:16773580),skyMat.uniforms.top.value.setHex(skyTop[V.s]),skyMat.uniforms.mid.value.setHex(Oc[V.s]),zt.visible=!c,zt.count=[14,54,18,38][V.s],zt.material.color.setHex([16761782,10799566,15775577,16776439][V.s]),I.forEach(lt=>lt.rotation.z=V.roof?0:.012),Vt(V),Ir.forEach((lt,S)=>{let N=lt.slots.some(H=>V.plots[H]?.w),W=E[S].material;W.color.setHex(N?9661262:12555111),W.roughness=N?.72:.98}),Mt=rt-Date.now(),Xi(),Ti=Dp(V),pa(),on&&q.userData.equip("none"),vt=ce(V,rt),V.plots.forEach((lt,S)=>ft(S)),gt=R.length,r.update?.(V)}}}var $m=["\u71D5\u5B50\u8FC7\u9752\u7566","\u8377\u58F0\u6162\u6162","\u6A58\u7B50\u5C0F\u8C03","\u96EA\u843D\u7EC3\u5E02"],af=[{bpm:86,meter:6,lead:"mandolin",chordVoice:"harp",chords:[[50,62,66,69],[47,59,62,66],[43,59,62,67],[45,57,61,64],[50,62,66,69],[54,57,61,66],[43,59,62,67],[50,57,62,66]],phrases:[[74,0,78,81,78,0],[76,0,74,0,71,0],[74,78,79,0,78,74],[73,0,76,0,0,0],[78,0,81,83,81,0],[78,0,76,73,0,0],[74,71,67,0,69,71],[74,0,0,0,0,0]],bassBeats:[0],pattern:[[2,1],[4,3]]},{bpm:70,meter:6,lead:"reed",chordVoice:"harp",chords:[[53,60,65,69],[46,58,62,65],[48,60,64,67],[50,57,62,65],[46,58,62,65],[53,60,65,69],[48,55,60,64],[53,57,60,65]],phrases:[[69,0,0,72,0,0],[74,0,72,70,0,0],[67,0,0,0,69,67],[65,0,0,0,0,0],[70,0,0,74,0,77],[76,0,72,69,0,0],[67,0,64,67,0,0],[65,0,0,0,0,0]],bassBeats:[0,3],pattern:[[1,1],[2,2],[4,3],[5,2]]},{bpm:88,meter:8,swing:.13,chordLevel:.062,chordLength:.29,bassLength:.51,lead:"wood",chordVoice:"pluck",chords:[[48,55,60,64],[45,57,60,64],[41,53,57,60],[43,55,59,62],[48,55,60,64],[40,55,59,64],[41,53,57,60],[48,55,60,64]],phrases:[[67,0,72,0,76,74,72,0],[69,72,0,0,67,0,64,0],[65,0,69,72,0,69,65,0],[67,0,0,71,69,0,67,0],[72,0,76,0,79,76,74,0],[71,0,67,0,64,0,0,0],[65,69,0,72,69,67,65,0],[64,0,60,0,0,0,0,0]],bassBeats:[0,4],pattern:[[2,1],[2,3],[6,2],[6,3]]},{bpm:54,meter:8,leadLevel:.13,bassVoice:"felt",lead:"bell",chordVoice:"felt",chords:[[52,59,64,67],[48,55,60,64],[43,55,59,62],[47,54,59,66],[52,59,64,67],[48,55,60,64],[47,54,59,62],[52,59,64,67]],phrases:[[79,0,0,0,0,78,0,0],[76,0,0,0,72,0,0,0],[74,0,0,0,71,0,0,0],[66,0,0,0,0,0,0,0],[76,0,0,0,79,0,0,0],[72,0,0,0,0,71,0,0],[74,0,0,0,66,0,0,0],[64,0,0,0,0,0,0,0]],bassBeats:[0],pattern:[[0,2],[3,3]]}],Km={name:"\u6F6E\u6C50\u62E8\u5F26",bpm:96,meter:8,swing:.06,lead:"shorePipe",chordVoice:"ukulele",chords:[[48,60,64,67],[45,57,60,64],[41,57,60,65],[43,55,59,62],[48,60,64,67],[50,57,62,65],[43,59,62,67],[48,55,60,64]],phrases:[[0,76,79,0,81,79,0,76],[72,0,69,72,0,76,0,0],[0,77,81,79,77,0,72,0],[74,0,71,0,67,69,71,0],[72,76,0,79,0,84,81,79],[77,0,74,77,81,0,0,0],[79,0,74,71,0,74,0,67],[72,0,0,0,0,0,0,0]],bassBeats:[0,4],pattern:[[1,1],[1,2],[1,3],[3,2],[5,1],[5,2],[5,3],[7,3]],chordLevel:.097,chordLength:.28,bassLength:.56,strum:.027},jm={name:"\u971C\u82B1\u661F\u94C3",bpm:62,meter:6,lead:"celesta",chordVoice:"strings",chords:[[50,57,62,65],[46,58,62,65],[53,57,60,65],[48,55,60,64],[50,57,62,65],[43,55,58,62],[45,57,61,64],[50,57,62,65]],phrases:[[86,0,81,0,77,0],[82,0,77,74,0,0],[81,84,0,77,0,0],[79,0,76,0,72,0],[81,0,86,89,0,0],[86,0,82,79,0,0],[85,0,81,0,76,0],[86,0,0,0,0,0]],bassBeats:[0],pattern:[[0,1],[0,2],[3,3]],leadLevel:.13,chordLevel:.052,chordLength:2.58,bassVoice:"felt"};function Qm(n,t){return t==="ocean"?Km:t==="ice"?jm:af[n]??af[0]}function t0(n,t="seasonal"){return Qm(n,t).name??$m[n]??$m[0]}var Bc={shorePipe:{partials:[1,.2,.09,.034,.016],attack:.073,tail:.67},ukulele:{partials:[1,.52,.26,.11,.075,.034],attack:.009,tail:.43},celesta:{partials:[1,.037,.31,.052,.012,.083],attack:.008,tail:1.64},strings:{partials:[1,.28,.21,.12,.061,.036],attack:.31,tail:2.58},mandolin:{partials:[1,.45,.15,.12,.04],attack:.014,tail:.86},harp:{partials:[1,.19,.07,.03],attack:.028,tail:1.1},felt:{partials:[1,.25,.045,.011],attack:.056,tail:2.18},pluck:{partials:[1,.35,.14,.04],attack:.016,tail:.71},reed:{partials:[1,.08,.14,.025],attack:.09,tail:1.2},wood:{partials:[1,.055,.23,.04],attack:.012,tail:.59},bell:{partials:[1,.19,0,.08],attack:.023,tail:1.45},bass:{partials:[1,.28,.07],attack:.09,tail:1.55}};function e0(){let n,t,e,i,s=!1,r=af[0],o=0,a=0,l=-1,c=!1,h=Tr("volume","farmVolume"),f=Tr("muted","farmMuted"),u=Number(localStorage.getItem(h)??.45);Number.isFinite(u)||(u=.45),u=Math.max(0,Math.min(1,u));let d=localStorage.getItem(f)==="1",g=new Map,v;function p(E){let P=n.currentTime,R=v;if(R){let G=P+(E?.16:0);R.retired=!0;let B=R.node.gain,j=Math.max(0,P-R.opened),k=R.fadeIn?Math.min(1,j/.45):1;B.cancelScheduledValues(P),B.setValueAtTime(k,P),E?B.linearRampToValueAtTime(0,G):B.setValueAtTime(0,P);for(let[Y,$]of R.voices)Y.stop($>=P?P:G);(!R.voices.size||!E)&&R.node.disconnect()}let F=n.createGain();F.gain.setValueAtTime(E?0:1,P),E&&F.gain.linearRampToValueAtTime(1,P+.45),F.connect(t),v={node:F,voices:new Map,opened:P,fadeIn:E,retired:!1}}function m(){return s&&!document.hidden&&!d&&u>0}function x(E,...P){E.onended=()=>{E.disconnect();for(let R of P)R.disconnect()}}function M(E,P,R){if(!P)return;P.voices.set(E,R);let F=E.onended;E.onended=()=>{F(),P.voices.delete(E),P.retired&&!P.voices.size&&P.node.disconnect()}}function y(E,P,R,F,G=Bc[R].tail,B=null){let{attack:j}=Bc[R],k=n.createOscillator(),Y=n.createGain();k.setPeriodicWave(g.get(R)),k.frequency.value=440*2**((E-69)/12),Y.gain.setValueAtTime(1e-4,P),Y.gain.exponentialRampToValueAtTime(F,P+j),Y.gain.exponentialRampToValueAtTime(1e-4,P+G),k.connect(Y).connect(B?B.node:t),x(k,Y),M(k,B,P),k.start(P),k.stop(P+G+.01)}function w(E,P,R,F,G="lowpass",B=null,j=.009){let k=n.createBufferSource(),Y=n.createBiquadFilter(),$=n.createGain();k.buffer=e,k.loop=P>e.duration,Y.type=G,Y.frequency.value=R,Y.Q.value=.8,$.gain.setValueAtTime(1e-4,E),$.gain.exponentialRampToValueAtTime(F,E+j),$.gain.exponentialRampToValueAtTime(1e-4,E+P),k.connect(Y).connect($).connect(B?B.node:t),x(k,Y,$),M(k,B,E),k.start(E,Math.random()*Math.max(0,e.duration-P)),k.stop(E+P)}function A(E){let P=Math.floor(o/r.meter)%r.phrases.length,R=o%r.meter,F=r.phrases[P][R],G=r.chords[P];if(F){let j=Bc[r.lead].tail;if(r.lead==="reed"){let k=1;for(;R+k<r.meter&&!r.phrases[P][R+k];)k++;j=Math.min(2.25,.13+k*30/r.bpm)}y(F,E,r.lead,r.leadLevel??.17,j,v)}if(r.bassBeats.includes(R)){let j=G[0]+(R>0?7:0);y(j,E,r.bassVoice??"bass",.16,r.bassLength??1.55,v)}for(let[j,k]of r.pattern)R===j&&y(G[k],E+(k-1)*(r.strum??0),r.chordVoice,r.chordLevel??.087,r.chordLength,v);r===Km&&R===0&&P%2===0&&w(E,1.8,1060+P*52,.047,"bandpass",v,.52),r===jm&&R===0&&P%2===0&&F&&y(F+12.06,E+.065,"bell",.032,1.2,v),o++;let B=r.swing??0;return 30/r.bpm*(R%2?1-B:1+B)}function _(){if(n.state!=="running"||!m())return;let E=n.currentTime;for(a<E&&(a=E+.04);a<E+.32;)a+=A(a)}function b(){clearInterval(i),i=null}function D(){n&&n.state==="running"&&m()?(audioRan=!0,i||(a=n.currentTime+.04,_(),i=setInterval(_,150))):b()}let libraryHold=!1;function C(){if(!n)return;let E=m();if(E)try{let B=n.createBuffer(1,1,n.sampleRate||22050),S=n.createBufferSource();S.buffer=B,S.connect(n.destination),S.start(0)}catch{}t.gain.setTargetAtTime(E&&!libraryHold?u*.7:0,n.currentTime,.02);if(E){if(n.state!=="running"){let P=n.resume();P&&P.then(()=>{D(),syncMusicToggle()}).catch(()=>{})}n.state==="running"&&D()}else b(),n.state==="running"&&n.suspend().catch(()=>{})}let audioWired=!1;function setupGraph(){t=n.createGain(),t.gain.value=0,t.connect(n.destination),p(!1),g.clear();for(let[R,{partials:F}]of Object.entries(Bc)){let G=Float32Array.from([0,...F]);g.set(R,n.createPeriodicWave(new Float32Array(G.length),G))}e=n.createBuffer(1,Math.ceil(n.sampleRate*.55),n.sampleRate);let P=e.getChannelData(0);for(let R=0;R<P.length;R++)P[R]=Math.random()*2-1;n.addEventListener("statechange",()=>{D(),syncMusicToggle()})}function wirePageAudio(){if(audioWired)return;audioWired=!0,document.addEventListener("visibilitychange",C),document.addEventListener("pointerup",()=>{n&&n.state!=="running"&&m()&&C()},{passive:!0})}function discardGraph(){b();let old=n;n=null,t=null,v=null,e=null,g.clear();try{old&&old.close()}catch{}}let audioRan=!1,dropTimer=0;function I(fromGesture){s=!0;let E=window.AudioContext||window.webkitAudioContext;if(!E)return;if(!m()){n&&C();try{syncMusicToggle()}catch{}return}let gesture=!!fromGesture||!!(navigator.userActivation&&navigator.userActivation.isActive);if(!n||n.state==="closed"||gesture&&n.state!=="running"){n&&n.state!=="running"&&discardGraph(),n=new E,setupGraph(),wirePageAudio()}C();if(n&&n.state==="running"){audioRan=!0,clearTimeout(dropTimer);try{syncMusicToggle()}catch{}return}if(!gesture&&!audioRan){let doomed=n;clearTimeout(dropTimer),dropTimer=setTimeout(()=>{n===doomed&&n&&n.state!=="running"&&!audioRan&&discardGraph(),syncMusicToggle()},800)}try{syncMusicToggle()}catch{}}return{start:I,hold(v){libraryHold=!!v,n&&C()},season(E,P="seasonal"){let R=Qm(E,P);if(R!==r&&(r=R,o=0,n)){let F=m()&&n.state==="running";p(F),a=n.currentTime+.045,F&&_()}},step(E){if(!m()||n?.state!=="running")return;let P=n.currentTime;if(P-l<.17)return;l=P,c=!c;let R=[800,1250,510,920][E]??800;w(P,.089,R*(c?.9:1.07),.38),(E===2||E===3)&&y(c?40:42,P,"wood",.09,.08)},action(E){if(!m()||n?.state!=="running")return;let P=n.currentTime+.04;switch(E){case"plant":case"feed":w(P,.17,890,.39),w(P+.18,.1,1400,.24);break;case"water":case"fill":w(P,.5,1900,.12,"bandpass"),[77,72,81,76].forEach((R,F)=>y(R,P+.09+F*.1,"bell",.066,.11));break;case"spray":for(let R=0;R<2;R++)w(P+R*.19,.14,3400,.33,"highpass");break;case"repair":[48,52].forEach((R,F)=>{y(R,P+F*.24,"wood",.24,.14),w(P+F*.24,.036,1800,.3)});break;case"pick":w(P,.08,1350,.25),y(76,P+.09,"pluck",.12,.24);break;case"castIce":w(P,.4,2450,.09,"highpass"),[74,81,86,89].forEach((R,F)=>y(R,P+F*.065,"celesta",.105-F*.014,.48));break;case"collectSnow":y(88,P,"celesta",.078,.24),y(93,P+.085,"bell",.055,.3);break;case"sellSnow":y(69,P,"wood",.12,.11),y(81,P+.1,"bell",.105,.21),y(86,P+.2,"celesta",.082,.4);break;case"castFish":w(P+.12,.115,1150,.15,"bandpass"),y(67,P+.135,"wood",.08,.15);break;case"reelFish":w(P,.19,1680,.22,"bandpass"),y(74,P+.2,"pluck",.1,.24),y(79,P+.34,"bell",.074,.32);break;case"collectEgg":w(P,.12,740,.22),y(77,P+.08,"wood",.12,.13),y(81,P+.19,"felt",.088,.27);break;case"sellEggs":y(72,P,"wood",.13,.14),y(79,P+.12,"bell",.12,.23),y(84,P+.24,"bell",.085,.31);break;case"buy":case"sell":case"find":case"pig":y(76,P,"bell",.13,.21),y(E==="sell"||E==="pig"?83:79,P+.12,"bell",.12,.35);break;case"stock":w(P,.15,610,.33);break}},set(E,P){Number.isFinite(E)&&(u=Math.max(0,Math.min(1,E))),d=!!P,localStorage.setItem(h,String(u)),localStorage.setItem(f,d?"1":"0"),I(!0)},get(){return{volume:u,silent:d}},audible(){return!!(n&&n.state==="running"&&m())}}}var Zt=n=>document.querySelector(n),Fs=e0(),At=Nu(),oi,CS=0,Dn=!1,Us=!1,ua=-1,i0,vT=location.protocol==="file:",zc=Tr("farm","farmSave"),a0=Tr("intro","yuanbaoStory"),fa=null,ha=!1,kc="",Ln=null,uf=null;function qe(n){let el=Zt("#say");el.hidden=!n,el.textContent=n||"",clearTimeout(qe.t),n&&(qe.t=setTimeout(()=>{el.hidden=!0},4200))}function Wi(n,t){Ln=null,uf=null,fa=null,Zt("#title").textContent=n,Zt("#body").innerHTML=t,Zt("dialog").open||Zt("dialog").showModal()}Zt("#close").onclick=()=>Zt("dialog").close();function l0(){Wi("\u6EE1\u68DA\u6210\u5C31 \xB7 \u53CC\u68DA\u6A58\u56ED","<p>\u5341\u4E8C\u682A\u7EA2\u7F8E\u4EBA\u5728\u4E24\u5EA7\u5927\u68DA\u91CC\u624E\u4E0B\u4E86\u6839\u3002\u5706\u5B9D\u8E72\u5728\u6700\u540E\u4E00\u682A\u6811\u82D7\u65C1\uFF0C\u7B11\u7740\u8BF4\uFF1A\u201C\u4EE5\u540E\u79CB\u5929\uFF0C\u8FD9\u91CC\u5C31\u6709\u4E00\u6574\u7247\u6A58\u5B50\u5566\uFF01\u201D</p>")}function ff(){oi?.update(At,Date.now()+Dr),Fs.season(At.s,At.costume),$p(At),Vc(),us(),m0()}var s0,Dr=0,Lr,seasonDragging=!1;Gp(()=>At,()=>Date.now()+Dr);var c0=null;function hf(){if(clearTimeout(s0),document.hidden)return;let t=Math.min(At.dayAt+Bp,At.henhouse?.nextAt??1/0,At.fishing?.cast?.endsAt??1/0,At.magic?.show?At.magic.show.endsAt??At.magic.show.startedAt+4500:1/0)-Date.now()-Dr;s0=setTimeout(hs,Us?Math.max(1e3,t+200):12e3)}async function h0(n,t){let e=()=>{let i=JSON.parse(localStorage.getItem(zc)||"null")||Nu();zp(i);let s=n?Fu(i,n,t):"";return localStorage.setItem(zc,JSON.stringify(i)),At=i,s};return navigator.locks?navigator.locks.request(zc,e):e()}function hs(){if(Lr)return Lr;if(Dn){hf();return}return Lr=(async()=>{try{await h0(),Us=!0,ff()}catch{Us=!1,qe("\u6D4F\u89C8\u5668\u6682\u65F6\u65E0\u6CD5\u8BFB\u5199\u5B58\u6863\uFF0C\u8BF7\u5141\u8BB8\u6B64\u7AD9\u70B9\u4FDD\u5B58\u672C\u673A\u6570\u636E\u3002")}finally{hf()}})().finally(()=>{Lr=void 0}),Lr}async function ai(n,t){if((!Us||Lr)&&await hs(),!Us||Dn)return;Dn=!0,Vc(),us();let e=At.fishing?.cast,i=At.fishing?.fish||0,s=JSON.stringify(At),r=At.earned,o=JSON.parse(s);Fu(o,n,t,()=>.5);let a=JSON.stringify(o)!==s,l=a||["fill","stock"].includes(n)?jp[n]:0;if(n==="pick"&&a&&(l=220+670*(At.plots[t].yield??4)),l){qe(""),oi.work(n,l,t),document.documentElement.style.setProperty("--work-time",l+"ms");let c=Zt("#workHud"),h=Zt("#workbar");c.hidden=!1,h.value=0,Zt("#worklabel").textContent=Qp[n];let f=performance.now(),u=setInterval(()=>{h.value=Math.min(1,(performance.now()-f)/l)},65);await new Promise(d=>setTimeout(d,l)),clearInterval(u),h.value=1}try{let c;return c=await h0(n,t),s!==JSON.stringify(At)&&((n!=="reelFish"||c===Mc)&&Fs.action(n),c0?.postMessage("updated")),ff(),qe(c),n==="reelFish"&&c===Mc&&e?.token===t&&!At.fishing?.cast&&At.fishing?.fish>i&&(oi.work("reelFish",900,e.spot),await new Promise(h=>setTimeout(h,900))),!r&&At.earned&&l0(),c}catch{Us=!1,qe("\u672A\u80FD\u4FDD\u5B58\u672C\u6B21\u64CD\u4F5C\uFF0C\u8BF7\u68C0\u67E5\u6D4F\u89C8\u5668\u662F\u5426\u5141\u8BB8\u6B64\u7AD9\u70B9\u4FDD\u5B58\u672C\u673A\u6570\u636E\u3002")}finally{Zt("#workHud").hidden=!0,oi.rest?.(),Dn=!1,Vc(),us(),Us?hf():hs()}}c0?.addEventListener("message",()=>{document.hidden||hs()});window.addEventListener("storage",n=>{n.key===zc&&!document.hidden&&hs()});function df(){let n=At.eggs||0,t=At.magic?.flakes||0,e=t?"<p>\u9B54\u6CD5\u96EA\u82B1\u56DB\u5B63\u6536\u8D2D\uFF0C\u6BCF\u7247 "+4+' \u91D1\u5E01\u3002</p><p><button id="sellSnow">\u5356\u51FA '+t+" \u7247\u96EA\u82B1 \xB7 "+t*4+" \u91D1\u5E01</button></p>":"";Wi("\u4E30\u679C\u4EA4\u6613\u623F","<p>\u7EA2\u7F8E\u4EBA\u6811\u82D7\u6BCF\u682A 8 \u91D1\u5E01\uFF0C\u79CB\u5B63\u6536\u8D2D\u9C9C\u679C\uFF0C\u6BCF\u9897 "+(At.double?12:6)+' \u91D1\u5E01\u3002</p><p><button id="buy">\u8D2D\u4E70\u6811\u82D7</button> <button id="sell" '+(At.s===2&&At.fruit?"":"disabled")+">"+(At.s===2?"\u51FA\u552E\u9C9C\u679C":"\u79CB\u5B63\u6536\u8D2D")+"</button></p><p>\u9E21\u86CB\u56DB\u5B63\u6536\u8D2D\uFF0C\u6BCF\u679A "+3+' \u91D1\u5E01\u3002</p><p><button id="sellEggs" '+(n?"":"disabled")+">"+(n?"\u5356\u51FA "+n+" \u679A\u9E21\u86CB \xB7 "+n*3+" \u91D1\u5E01":"\u6682\u65E0\u9E21\u86CB")+"</button></p>"+e+'<button id="openClothes" class="wardrobe-entry">\u901B\u65F6\u88C5\u67DC</button>'),Ln="market";let i=At.henhouse?.saleVersion;if(t){let s=At.magic.saleVersion;Zt("#sellSnow").onclick=()=>{Zt("dialog").close(),ai("sellSnow",s)}}for(let s of["buy","sell","sellEggs"])Zt("#"+s).onclick=()=>{Zt("dialog").close(),ai(s,s==="sellEggs"?i:void 0)};Zt("#openClothes").onclick=()=>u0("shop")}function u0(n){Wi(n==="shop"?"\u4E30\u679C\u65F6\u88C5\u67DC":"\u5706\u5B9D\u7684\u8863\u67DC",""),fa=n,kc="",pf()}function pf(){let n=fa,t=Zt("#body"),e=t.contains(document.activeElement)?document.activeElement.dataset.costume:null;t.innerHTML=em(At,n,ha||!!At.magic?.show),Zt("#outfitNotice").textContent=At.magic?.show?"\u7B49\u8FD9\u652F\u96EA\u82B1\u821E\u8DF3\u5B8C\uFF0C\u5C31\u53EF\u4EE5\u6362\u88C5\u4E86\u3002":kc,Zt("#outfitBack").onclick=n==="shop"?df:mf;for(let i of t.querySelectorAll("[data-costume]"))i.onclick=async()=>{if(!(ha||Dn||At.magic?.show)){ha=!0,kc="",pf();try{let s=await ai(i.dataset.action,i.dataset.costume);fa===n&&(kc=s||"\u4EA4\u6613\u623F\u6B63\u5728\u6838\u5BF9\u5B58\u6863\uFF0C\u8BF7\u7A0D\u540E\u518D\u8BD5\u3002")}finally{ha=!1,m0()}}},i.dataset.costume===e&&!i.disabled&&i.focus({preventScroll:!0})}function Gc(n,t){let e=Er(At);return!!(e&&e.action===n&&e.token===t)}function f0(n){if(!Gc("pig",n)){qe("\u732A\u7238\u7238\u5DF2\u7ECF\u79BB\u5F00\u4E86\uFF0C\u624B\u8BB0\u91CC\u6709\u8FD9\u4E00\u5B63\u7684\u7EBF\u7D22\u3002");return}let t=At.glassesQuest?.status==="carrying",e=At.s===1?"\u5165\u79CB\u540E\u7559\u610F\u5730\u4E0A\u7684\u53CD\u5149\u3002":"\u6765\u5E74\u6625\u5929\u7559\u610F\u5730\u4E0A\u7684\u53CD\u5149\u3002",i=t?'<p>\u201C\u5706\u5B9D\uFF0C\u4F60\u624B\u91CC\u90A3\u526F\u5706\u6846\u773C\u955C\uFF0C\u597D\u50CF\u662F\u6211\u7684\uFF01\u53EF\u4EE5\u8BA9\u6211\u6234\u6234\u770B\u5417\uFF1F\u201D</p><p><button id="giveGlasses" class="primary">\u5F52\u8FD8\u773C\u955C</button> <button id="keepGlasses">\u7A0D\u540E\u518D\u6765</button></p>':"<p>\u201C\u54CE\u5440\uFF0C\u6211\u53C8\u6478\u4E0D\u5230\u773C\u955C\u4E86\u2026\u2026"+e+"\u7B49\u6211\u590F\u5929\u6216\u51AC\u5929\u518D\u6765\uFF0C\u5E2E\u6211\u5E26\u8FC7\u6765\u597D\u5417\uFF1F\u201D</p>";Wi("\u732A\u7238\u7238\u7684\u773C\u955C",i),Ln="pig",uf=n,t&&(Zt("#keepGlasses").onclick=()=>{Zt("dialog").close()},Zt("#giveGlasses").onclick=async()=>{if(!Dn){if(!Gc("pig",n)||At.glassesQuest?.status!=="carrying"){Zt("dialog").close(),qe("\u624B\u8BB0\u91CC\u7684\u5BFB\u955C\u8FDB\u5EA6\u5DF2\u66F4\u65B0\u3002");return}Zt("dialog").close(),await ai("pig",n)}})}function RS(){let n=At.glassesQuest;if(!n)return"";let t="\u732A\u7238\u7238\u7684\u773C\u955C",e,i;if(n.status==="completed")e="\u5DF2\u5F52\u8FD8",i=n.reward==="capacity"?"\u8C22\u793C\u5DF2\u9886\u53D6\uFF0C\u6E05\u6C34\u5BB9\u91CF\u6C38\u4E45\u589E\u52A0\u4E86 3\u3002":n.reward==="double"?"\u8C22\u793C\u5DF2\u9886\u53D6\uFF0C\u732A\u7238\u7238\u4E3A\u4E00\u6B21\u79CB\u6536\u4E89\u53D6\u4E86\u53CC\u500D\u552E\u4EF7\u3002":"\u732A\u7238\u7238\u6234\u4E0A\u4E86\u773C\u955C\uFF0C\u8C22\u793C\u5DF2\u9886\u53D6\u3002";else{let s=n.status==="carrying";e=s?"\u5F85\u5F52\u8FD8":"\u5BFB\u627E\u4E2D";let r=Er(At);s?i=r?.action==="pig"?"\u773C\u955C\u5728\u80CC\u5305\u91CC\u3002\u53BB"+r.label+"\u548C\u732A\u7238\u7238\u8BF4\u8BDD\uFF0C\u5C31\u80FD\u628A\u773C\u955C\u4EA4\u8FD8\u7ED9\u4ED6\u3002":"\u773C\u955C\u5728\u80CC\u5305\u91CC\u3002"+(At.s===0?"\u4ECA\u5E74\u590F\u5929":At.s===2?"\u4ECA\u5E74\u51AC\u5929":"\u590F\u5929\u6216\u51AC\u5929")+"\u732A\u7238\u7238\u4F1A\u56DE\u6765\u3002":i=r?.action==="find"?"\u5706\u5B9D\u8BB0\u4E0B\u4E86\u8FD9\u5B63\u7684\u7EBF\u7D22\u3002\u53BB"+r.label+"\u770B\u770B\uFF0C\u5730\u4E0A\u6216\u8BB8\u6709\u5706\u6846\u955C\u7247\u7684\u53CD\u5149\u3002":"\u732A\u7238\u7238\u4E22\u4E86\u4E00\u526F\u5706\u6846\u773C\u955C\u3002"+(At.s===1?"\u5165\u79CB":At.s===3?"\u6765\u5E74\u5F00\u6625":"\u6625\u5929\u6216\u79CB\u5929")+"\u518D\u6CBF\u519C\u573A\u6B65\u9053\u627E\u627E\u3002"}return"<section><h3>"+_i("glasses")+" "+t+" \xB7 "+e+"</h3><p>"+i+"</p></section>"}var Si=document.createElement("button");Si.type="button";Si.id="castIce";Si.hidden=!0;Si.style.cssText="position:absolute;right:12px;bottom:58px;z-index:3;min-width:54px;padding:6px 10px;color:#31596a;border-color:#a7c7ce;background:#edf8f9f5;box-shadow:0 2px 5px #405c662e";Zt("#stage").append(Si);function Vc(){if(Si.hidden=At.costume!=="ice"||ua>=0,Si.hidden)return;Si.disabled=Dn||!!At.magic?.show;let n=At.magic?.show?"\u96EA\u82B1\u8D77\u821E":"\u51B0\u96EA\u9B54\u6CD5";Si.innerHTML=_i("snow")+" "+n}Si.onclick=()=>{if(!(Dn||At.costume!=="ice"||At.magic?.show)){if(At.fishing?.cast){qe("\u5148\u6536\u8D77\u9C7C\u7AFF\uFF0C\u518D\u8DF3\u4E00\u652F\u96EA\u82B1\u821E\u5427\u3002");return}oi?.approachMagic?.()||qe("\u8D70\u5230\u5BA4\u5916\u7A7A\u5730\uFF0C\u5C31\u53EF\u4EE5\u65BD\u5C55\u51B0\u96EA\u9B54\u6CD5\u3002")}};function d0(){let n=At.fishing?.learned,t=At.fruit||0,e=n?"\u201C\u7AFF\u5B50\u8FD8\u8D81\u624B\u5427\uFF1F\u7AD9\u5728\u6CB3\u5CB8\u70B9\u4E00\u4E0B\u6C34\u9762\uFF0C\u5C31\u80FD\u629B\u7AFF\u3002\u7B49\u6F02\u5C16\u6C89\u8FDB\u6C34\u91CC\uFF0C\u518D\u8F7B\u8F7B\u63D0\u7AFF\u3002\u201D":"\u201C\u5C0F\u5706\u5B9D\uFF0C\u79CB\u6536\u7684\u7EA2\u7F8E\u4EBA\u53EF\u751C\u5566\uFF01\u5E26 "+5+" \u9897\u6765\uFF0C\u966A\u6211\u5750\u4E00\u4F1A\u513F\u3002\u6211\u6559\u4F60\u770B\u6F02\uFF0C\u518D\u9001\u4F60\u4E00\u6839\u7AF9\u7AFF\u3002\u201D",i=n?"":"<p>\u80CC\u5305\u91CC\u6709 <b>"+t+"</b> \u9897\u7EA2\u7F8E\u4EBA"+(t<5?"\uFF0C\u8FD8\u5DEE "+(5-t)+" \u9897\u3002":"\u3002")+'</p><button id="learnFishing" class="primary" '+(t<5?"disabled":"")+">\u7528 "+5+" \u9897\u7EA2\u7F8E\u4EBA\u5B66\u9493\u9C7C</button>";Wi("\u6CB3\u7554\u7684\u592A\u516C","<p>"+e+"</p>"+i),Ln="teacher";let s=Zt("#learnFishing");s&&(s.onclick=()=>{Dn||At.fishing?.learned||At.fruit<5||(Zt("dialog").close(),ai("learnFishing"))})}var Nr=document.createElement("section");Nr.setAttribute("aria-label","\u9493\u9C7C\u64CD\u4F5C");Nr.style.cssText="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:6px 4px;color:var(--pine)";Nr.innerHTML='<strong id="fishingHint" role="status"></strong><div><button type="button" id="reelNow" class="primary">\u63D0\u7AFF</button> <button type="button" id="leaveNow">\u6536\u7AFF\u79BB\u5F00</button></div>';Nr.hidden=!0;Zt("#stage").after(Nr);var r0;function us(){clearTimeout(r0);let n=At.fishing?.cast,t=Date.now()+Dr,e=!!n&&!document.hidden&&ua<0;if(Nr.hidden=!e,!e)return;let i=t<n.biteAt,s=t>=n.endsAt;Zt("#fishingHint").textContent=s?"\u6D6E\u6F02\u9759\u4E86\u3002":i?"\u7B49\u6F02\u5C16\u6C89\u4E0B\u53BB\u2026\u2026":"\u9C7C\u54AC\u94A9\u4E86\uFF01";let r=Zt("#reelNow"),o=Zt("#leaveNow");r.hidden=i||s,r.disabled=Dn,o.disabled=Dn||s,r.onclick=()=>p0(n.token),o.onclick=()=>{At.fishing?.cast?.token===n.token&&!Dn&&ai("leaveFishing",n.token)};let a=i?n.biteAt:n.endsAt;s||(r0=setTimeout(us,Math.max(10,a-t+8)))}function p0(n){let t=At.fishing?.cast;if(!t||t.token!==n)return qe("\u8FD9\u6B21\u5782\u9493\u5DF2\u7ECF\u7ED3\u675F\uFF0C\u53EF\u4EE5\u5728\u5CB8\u8FB9\u518D\u629B\u4E00\u7AFF\u3002");let e=Date.now()+Dr;return e<t.biteAt?qe("\u592A\u516C\u8BF4\uFF0C\u6F02\u5C16\u6C89\u4E0B\u53BB\u624D\u63D0\u7AFF\u3002\u518D\u7B49\u4E00\u4F1A\u513F\u3002"):e>=t.endsAt?(hs(),qe("\u9C7C\u513F\u6E38\u8D70\u4E86\uFF0C\u53EF\u4EE5\u518D\u629B\u4E00\u7AFF\u3002")):ai("reelFish",n)}function IS(n){if(!At.fishing?.learned)return qe("\u53BB\u519C\u573A\u897F\u4FA7\u6CB3\u8FB9\u627E\u592A\u516C\uFF0C\u5E26 "+5+" \u9897\u7EA2\u7F8E\u4EBA\u5411\u4ED6\u5B66\u9493\u9C7C\u3002");if(At.fishing.cast){us();return}return ai("castFish",{spot:n,sequence:At.fishing.sequence})}function m0(){if(Zt("dialog").open){if(fa){pf();return}if(Ln==="teacher"){d0();return}if(Ln==="bag"){mf();return}if(Ln==="market"){df();return}if(Ln==="music"){Zt("#currentTrack").textContent=_0();return}if(Ln==="journal"){y0();return}if(Ln==="pig"){let n=uf;Gc("pig",n)?f0(n):(Zt("dialog").close(),qe("\u76F8\u9047\u7684\u65F6\u8282\u5DF2\u53D8\uFF0C\u53EF\u4EE5\u6253\u5F00\u624B\u8BB0\u67E5\u770B\u7EBF\u7D22\u3002"))}}}function PS({a:n,i:t}){if(!Dn){if(n==="magicSite")return At.costume!=="ice"?qe("\u7A7F\u4E0A\u51B0\u96EA\u65F6\u88C5\u624D\u80FD\u65BD\u6CD5\u3002"):At.magic?.show||ha?void 0:At.fishing?.cast?qe("\u5148\u6536\u8D77\u9C7C\u7AFF\uFF0C\u518D\u8DF3\u4E00\u652F\u96EA\u82B1\u821E\u5427\u3002"):ai("castIce",{site:t,sequence:At.magic?.sequence??0});if(n==="teacher")return d0();if(n==="fishingSpot")return IS(t);if(n==="reelSpot")return p0(t);if(n==="fishingStatus"){us();return}if(n==="pig")return f0(t);if(n==="find"&&!Gc("find",t))return qe("\u773C\u955C\u7684\u4F4D\u7F6E\u5DF2\u7ECF\u53D8\u4E86\uFF0C\u6253\u5F00\u624B\u8BB0\u770B\u770B\u5427\u3002");if(n==="market")return df();if(n==="construction")return qe("\u524D\u65B9\u5EFA\u8BBE\u4E2D\u3002\u4ED3\u5E93\u5728\u6B65\u9053\u5357\u7AEF\u5DE6\u624B\u8FB9\u3002");if(n==="plot"){let e=Kp(At,t);return e.note?qe(e.note):ai(e.action,t)}return ai(n,t)}}Jp();var g0=!1;try{oi=Jm(Zt("canvas"),PS,(n,t)=>{CS=n,Zt("#region").textContent=t,Ec(n),Zt("#regionHint").textContent={\u53D6\u6C34\u623F:"\u70B9\u6C34\u69FD\u63A5\u4E00\u76C6\u6E05\u6C34",\u4EA4\u6613\u623F:"\u70B9\u67DC\u53F0\u5356\u9E21\u86CB\u3001\u4E70\u6811\u82D7\u6216\u65F6\u88C5\uFF0C\u79CB\u5B63\u8FD8\u53EF\u51FA\u552E\u9C9C\u679C",\u519C\u8D44\u4ED3\u5E93:"\u70B9\u8D27\u67B6\u9886\u53D6\u80A5\u6599\u548C\u690D\u4FDD\u55B7\u5242",\u5357\u7AEF\u65BD\u5DE5\u533A:"\u524D\u65B9\u5EFA\u8BBE\u4E2D\uFF0C\u8BF7\u6CBF\u539F\u8DEF\u8FD4\u56DE"}[t]||(t.includes("\u5927\u68DA")?"\u8F7B\u70B9\u7A7A\u4F4D\u79CD\u82D7\uFF0C\u6709\u53F9\u53F7\u7684\u679C\u6811\u9700\u8981\u7167\u6599":"\u53F3\u624B\u8FB9\u662F\u4E24\u5EA7\u5927\u68DA")},ku,n=>Fs.step(n),Pp()),g0=!0}catch(n){console.error(n),oi={update(){},equip(){},stick(){},film(){},portrait(){},work(){},rest(){}},Zt("#stageError").hidden=!1}var x0="north-gate-arrival",LS,o0,lf=[["\u5317\u53E3 \xB7 \u62B5\u8FBE\u4E30\u679C\u519C\u573A","\u7EC8\u4E8E\u5230\u519C\u573A\u4E86\uFF01\u8FD9\u6B21\u6211\u8981\u5927\u663E\u8EAB\u624B\u4E86\uFF01"],["\u5706\u5B9D\u7684\u7B2C\u4E00\u5EA7\u6A58\u56ED","\u6CBF\u7EA2\u8272\u6B65\u9053\u5F80\u5357\u8D70\uFF0C\u4E24\u5EA7\u5927\u68DA\u90FD\u5728\u53F3\u8FB9\u3002\u6211\u8981\u5148\u79CD\u4E00\u682A\u7EA2\u7F8E\u4EBA\uFF0C\u7B49\u679D\u5934\u6302\u6EE1\u6A58\u5B50\uFF0C\u518D\u9001\u5230\u5317\u53E3\u7684\u4EA4\u6613\u623F\u3002"],["\u5706\u5B9D\u7684\u6EE1\u68DA\u5FC3\u613F","\u4E24\u5EA7\u5927\u68DA\uFF0C\u4E00\u5171\u5341\u4E8C\u4E2A\u79CD\u690D\u4F4D\u3002\u6211\u8981\u8BA9\u6BCF\u4E00\u5784\u90FD\u957F\u51FA\u7EA2\u7F8E\u4EBA\uFF01\u770B\u5230\u6811\u68A2\u4E0A\u7684\u5C0F\u53F9\u53F7\uFF0C\u5C31\u8FC7\u53BB\u7167\u6599\u5B83\u5427\u3002"]];function da(n){if(clearTimeout(i0),clearTimeout(o0),ua=n,Zt("#story").hidden=n<0,Vc(),us(),oi.film(n),n<0){LS?.stopChapter(),localStorage.setItem(a0,x0),oi.rest?.(),qe("\u5706\u5B9D\uFF1A\u6CBF\u6B65\u9053\u5F80\u5357\u8D70\uFF0C\u4ECE\u53F3\u4FA7 1 \u53F7\u68DA\u7684\u95E8\u8FDB\u53BB\u79CD\u7B2C\u4E00\u682A\u5427\u3002");return}let t=Zt("#caption"),e=n===0?[lf[0][0],"\u4E00\u8F86\u9ED1\u8272\u7279\u65AF\u62C9\u9A76\u5165\u5317\u53E3\uFF0C\u505C\u5728\u7EA2\u8272\u6B65\u9053\u8FB9\u3002"]:lf[n],i=e;function s(r,o){i=r;{let a=document.createElement("b"),l=document.createElement("div");a.textContent=r[0],l.textContent=r[1],t.replaceChildren(a,l),matchMedia("(prefers-reduced-motion: reduce)").matches||t.animate?.([{opacity:0},{opacity:1}],{duration:330})}}s(e,n),n===0&&(o0=setTimeout(()=>s(["\u5706\u5B9D",lf[0][1]],"arrival-dialogue"),4900)),Zt("#skip").hidden=n===2,Zt("#storyNext").textContent=n===2?"\u5F00\u59CB\u7ECF\u8425":"\u7EE7\u7EED \u2192",n<2&&(i0=setTimeout(()=>da(n+1),n===0?10600:8500))}Zt("#storyNext").onclick=()=>da(ua===2?-1:ua+1);Zt("#skip").onclick=()=>da(-1);function mf(){let food=outfitLook==="warm"?["orange","\u70ED\u6A59\u6C64","\u6696"]:outfitLook==="fresh"?["orange","\u9C9C\u6A59\u6C41","\u51B0"]:["orange","\u7530\u5934\u5C0F\u98DF","\u968F\u5B63"],fruitName=outfitLook==="warm"?"\u971C\u6A59":outfitLook==="fresh"?"\u6C34\u7075\u679C":"\u9C9C\u679C",n=[food,["coin","\u91D1\u5E01",At.coin],["plant","\u6811\u82D7",At.seeds],["drop","\u6E05\u6C34",At.water+"/"+At.cap],["feed","\u80A5\u6599",At.fertilizer],["spray","\u55B7\u5242",At.medicine],["pick",fruitName,At.fruit],["egg","\u9E21\u86CB",At.eggs||0]];(At.magic?.flakes||At.costume==="ice")&&n.push(["snow","\u9B54\u6CD5\u96EA\u82B1",At.magic?.flakes||0]),At.fishing?.learned&&n.push(["rod","\u7AF9\u9C7C\u7AFF",1],["fish","\u6CB3\u9C7C",At.fishing.fish||0]),At.glassesQuest?.status==="carrying"&&n.push(["glasses","\u732A\u7238\u7238\u7684\u773C\u955C",1]);let t=n.map(([e,i,s])=>'<span class="item">'+_i(e)+i+"<strong>"+s+"</strong></span>").join("");Wi("\u5706\u5B9D\u7684\u80CC\u5305",'<div id="baglist">'+t+'</div><p>\u80A5\u6599\u548C\u55B7\u5242\u53EF\u5230\u519C\u8D44\u4ED3\u5E93\u8865\u7ED9\u3002</p><button id="openClothes" class="wardrobe-entry">\u6253\u5F00\u8863\u67DC</button>'+(At.earned?' <button id="fullOrchard">\u67E5\u770B\u6EE1\u68DA\u6210\u5C31</button>':"")),Ln="bag",Zt("#openClothes").onclick=()=>u0("bag"),At.earned&&(Zt("#fullOrchard").onclick=l0)}Zt("#bag").onclick=mf;function _0(){return"\u6625\u590F\u79CB\u51AC"[At.s]+" \xB7 \u300A"+t0(At.s,At.costume)+"\u300B"}function openFarmVolume(){Fs.start(!0);let{volume:n,silent:t}=Fs.get();Wi("\u56DB\u5B63\u914D\u4E50",'<p id="currentTrack">'+_0()+'</p><p class="sound"><label>\u97F3\u91CF\u3000<input id="vol" type="range" min="0" max="100" value="'+Math.round(n*100)+'"></label></p><p><label><input type="checkbox" id="mute" '+(t?"checked":"")+"> \u9759\u97F3</label></p>"),Ln="music",Zt("#vol").oninput=Zt("#mute").onchange=()=>{Fs.set(Number(Zt("#vol").value)/100,Zt("#mute").checked),syncMusicToggle()},syncMusicToggle()}let audioBtn=Zt("#audio");audioBtn&&(audioBtn.onclick=openFarmVolume);function y0(){let n="<p>\u4E24\u5EA7\u5927\u68DA\u4E4B\u95F4\uFF0C\u6CBF\u5C0F\u8DEF\u5F80\u897F\u5C31\u662F\u592A\u516C\u5782\u9493\u7684\u6CB3\u5CB8\u3002"+(At.fishing?.learned?"\u70B9\u6CB3\u9762\u629B\u7AFF\uFF0C\u6F02\u5C16\u6C89\u4E0B\u65F6\u63D0\u7AFF\u3002":"\u5E26 "+5+" \u9897\u7EA2\u7F8E\u4EBA\u5411\u4ED6\u5B66\u9493\u9C7C\u3002")+"</p>";Wi("\u5706\u5B9D\u7684\u519C\u573A\u624B\u8BB0",RS()+Tc(At,Date.now()+Dr)+n+"<p>\u6BCF\u5B63 1 \u5206\u949F\uFF0C\u56DB\u5B63\u4E00\u8F6E\u5171 4 \u5206\u949F\u3002\u79BB\u5F00\u540E\u5B63\u8282\u4E5F\u4F1A\u6D41\u8F6C\uFF0C\u53F3\u4E0A\u89D2\u7684\u65F6\u949F\u4F1A\u544A\u8BC9\u4F60\u8FD8\u5269\u591A\u4E45\u3002\u6625\u5929\u79CD\u82D7\u3001\u6D47\u6C34\u65BD\u80A5\uFF0C\u82B1\u4E0B\u4F1A\u7ED3\u51FA\u5C0F\u9752\u679C\u3002\u590F\u5929\u518D\u6D47\u4E00\u6B21\u6C34\u3001\u65BD\u4E00\u6B21\u80A5\uFF0C\u7559\u610F\u866B\u5BB3\u548C\u68DA\u67B6\u3002\u4E24\u5B63\u7167\u6599\u8D8A\u5468\u5230\uFF0C\u79CB\u5929\u7684\u7EA2\u7F8E\u4EBA\u8D8A\u5927\uFF0C\u6BCF\u682A\u6700\u591A\u56DB\u9897\u3002\u70B9\u719F\u679C\uFF0C\u5706\u5B9D\u4F1A\u80CC\u4E0A\u7AF9\u7BD3\u91C7\u6458\u3002\u5165\u51AC\u540E\u9C9C\u679C\u843D\u5C3D\uFF0C\u5149\u79C3\u7684\u679D\u6761\u6765\u6625\u4F1A\u91CD\u65B0\u53D1\u82BD\u3002</p><p>2 \u53F7\u68DA\u897F\u8FB9\u7684\u9E21\u7FA4\u65C1\u6709\u4E09\u5904\u8349\u7A9D\u3002\u770B\u5230\u9E21\u86CB\u5C31\u70B9\u4E00\u4E0B\uFF0C\u6361\u8FDB\u80CC\u5305\u540E\u53EF\u4EE5\u5E26\u5230\u5317\u53E3\u4EA4\u6613\u623F\uFF0C\u6BCF\u679A\u5356 "+3+' \u91D1\u5E01\uFF0C\u56DB\u5B63\u90FD\u6536\u3002</p><p>\u62D6\u52A8\u6447\u6746\u6216\u8F7B\u70B9\u5730\u9762\u79FB\u52A8\uFF0C\u6CBF\u7EA2\u8272\u6B65\u9053\u5F80\u5317\u662F\u53D6\u6C34\u623F\u548C\u4EA4\u6613\u623F\uFF0C\u5357\u7AEF\u5DE6\u4FA7\u662F\u4ED3\u5E93\u3002\u4E24\u5EA7\u5927\u68DA\u7684\u95E8\u90FD\u671D\u5411\u6B65\u9053\u3002\u8F7B\u70B9\u7530\u5784\uFF0C\u5706\u5B9D\u4F1A\u6309\u6811\u51B5\u79CD\u690D\u3001\u6D47\u6C34\u3001\u65BD\u80A5\u6216\u91C7\u6458\uFF1B\u6C34\u76C6\u8D8A\u6EE1\uFF0C\u56DE\u7A0B\u8D8A\u6162\u3002</p><p><button id="replay">\u91CD\u770B\u8FD4\u4E61\u6545\u4E8B</button> <button id="farmVisit" class="farm-visit-entry">\u7EBF\u4E0B\u519C\u573A</button></p>'),Ln="journal",Zt("#replay").onclick=()=>{Zt("dialog").close(),da(0)},Zt("#farmVisit").onclick=()=>sm(Wi)}Zt("#journal").onclick=y0;var gf=null,Os=Zt("#joy");function v0(n){let t=Os.getBoundingClientRect(),e=(n.clientX-t.left-t.width/2)/28,i=(n.clientY-t.top-t.height/2)/28,s=Math.max(1,Math.hypot(e,i));oi.stick(e/s,i/s),Zt("#nub").style.transform="translate("+e/s*19+"px,"+i/s*19+"px)"}Os.onpointerdown=n=>{Os.setPointerCapture(n.pointerId),gf=n.pointerId,v0(n)};Os.onpointermove=n=>{gf===n.pointerId&&v0(n)};Os.onpointerup=Os.onpointercancel=Os.onlostpointercapture=()=>{gf=null,oi.stick(0,0),Zt("#nub").style.transform=""};function inMusicToggle(ev){let node=ev&&ev.target;for(;node&&node!==window;){if(node.id==="musicToggle")return!0;node=node.parentNode}return!1}let farmMusicUnlocks=["pointerdown","pointerup","touchstart","touchend","click","keydown"],farmMusicListening=!1;function unbindFarmMusicUnlock(){if(!farmMusicListening)return;farmMusicListening=!1;for(let ev of farmMusicUnlocks)window.removeEventListener(ev,tryStartFarmMusic)}function bindFarmMusicUnlock(){if(farmMusicListening)return;farmMusicListening=!0;for(let ev of farmMusicUnlocks)window.addEventListener(ev,tryStartFarmMusic)}function syncMusicToggle(){let btn=document.querySelector("#musicToggle");if(!btn)return;let label=document.querySelector("#musicToggleLabel"),info=Fs.get(),muted=!!info.silent,vol=+info.volume||0,live=!!(Fs.audible&&Fs.audible()),pending=!muted&&vol>0&&!live;btn.classList.toggle("is-off",muted||vol<=0),btn.classList.toggle("is-pending",pending),btn.setAttribute("aria-pressed",muted||vol<=0?"false":"true");let narrow=matchMedia("(max-width:540px)").matches,text,tip;muted||vol<=0?(text=narrow?"\u5173":"\u97f3\u4e50\u5173",tip="\u6253\u5f00\u97f3\u4e50\uff0c\u6309\u4f4f\u8c03\u8282\u97f3\u91cf"):pending?(text=narrow?"\u51fa\u58f0":"\u70b9\u51fb\u51fa\u58f0",tip="\u70b9\u6309\u64ad\u653e\u97f3\u4e50\uff0c\u6309\u4f4f\u8c03\u8282\u97f3\u91cf"):(text=narrow?"\u5f00":"\u97f3\u4e50\u5f00",tip="\u5173\u95ed\u97f3\u4e50\uff0c\u6309\u4f4f\u8c03\u8282\u97f3\u91cf");label&&(label.textContent=text),btn.setAttribute("aria-label",tip),btn.title=tip;let box=document.querySelector("#mute");box&&box.checked!==muted&&(box.checked=muted),window.dispatchEvent(new Event("fengguo-music"))}function tryStartFarmMusic(ev){if(inMusicToggle(ev))return;let fromGesture=!!(ev&&farmMusicUnlocks.includes(ev.type));try{Fs.start(fromGesture)}catch{}syncMusicToggle();let info=Fs.get();(Fs.audible()||info.silent||!(+info.volume>0))&&unbindFarmMusicUnlock()}function onMusicToggle(){let info=Fs.get(),vol=+info.volume||0,muted=!!info.silent,live=!!Fs.audible();try{if(!muted&&vol>0&&!live)Fs.start(!0);else if(muted||vol<=0)Fs.set(vol>0?vol:.45,!1);else Fs.set(vol,!0)}catch{}syncMusicToggle();Fs.audible()&&unbindFarmMusicUnlock()}function unlockWeChatMusic(){let bridge=window.WeixinJSBridge;if(!bridge||typeof bridge.invoke!="function"){tryStartFarmMusic();return}try{bridge.invoke("getNetworkType",{},()=>{try{Fs.start(!0)}catch{}syncMusicToggle(),Fs.audible()&&unbindFarmMusicUnlock()})}catch{tryStartFarmMusic()}}let musicBtn=document.querySelector("#musicToggle"),musicDownAt=0,musicSuppressClick=!1;if(musicBtn){musicBtn.addEventListener("pointerdown",ev=>{if(ev.button!=null&&ev.button!==0)return;musicDownAt=performance.now(),musicSuppressClick=!1,musicBtn.setPointerCapture?.(ev.pointerId)}),musicBtn.addEventListener("pointerup",()=>{let held=musicDownAt&&performance.now()-musicDownAt>520;musicDownAt=0,held&&(musicSuppressClick=!0,openFarmVolume())}),musicBtn.addEventListener("pointercancel",()=>{musicDownAt=0}),musicBtn.addEventListener("contextmenu",ev=>ev.preventDefault()),musicBtn.onclick=()=>{if(musicSuppressClick){musicSuppressClick=!1;return}onMusicToggle()}}matchMedia("(max-width:540px)").addEventListener?.("change",syncMusicToggle);function syncSeasonHand(){if(seasonDragging||!At)return;let h=Math.max(0,Math.min(In,Date.now()+Dr-At.dayAt)),u=-45+(At.s+h/In)*90,hand=document.querySelector("#seasonClock .season-hand");hand&&hand.setAttribute("transform","rotate("+u+" 50 50)"),document.querySelectorAll("#seasonClock .season-quadrants text").forEach((el,ix)=>el.classList.toggle("current",ix===At.s))}function seasonFromPointer(ev,svg){let r=svg.getBoundingClientRect(),x=(ev.clientX-r.left)/r.width*100-50,y=(ev.clientY-r.top)/r.height*100-50,deg=Math.atan2(x,-y)*180/Math.PI;return{deg,season:Math.floor((deg+45+360)%360/90)%4}}let seasonTicket=0,seasonDragId=null;async function applyFarmSeason(target){target=(target%4+4)%4;if(!At||Dn)return;if(At.s===target){syncSeasonHand();return}if((!Us||Lr)&&await hs(),!Us||Dn||!At||At.s===target){syncSeasonHand();return}let ticket=++seasonTicket;try{await h0("setSeason",target)}catch{syncSeasonHand();return}if(ticket!==seasonTicket)return;ff(),syncSeasonHand(),qe(["\u73b0\u5728\u662f\u6625\u5b63\u3002","\u73b0\u5728\u662f\u590f\u5b63\u3002","\u73b0\u5728\u662f\u79cb\u5b63\u3002","\u73b0\u5728\u662f\u51ac\u5b63\u3002"][At.s]||"")}function bindSeasonDial(){let svg=document.querySelector("#seasonClock svg"),clock=document.getElementById("seasonClock");if(!svg||!clock)return;let paint=ev=>{let hit=seasonFromPointer(ev,svg),hand=document.querySelector("#seasonClock .season-hand");return hand&&hand.setAttribute("transform","rotate("+hit.deg+" 50 50)"),document.querySelectorAll("#seasonClock .season-quadrants text").forEach((el,ix)=>el.classList.toggle("current",ix===hit.season)),hit};svg.addEventListener("pointerdown",ev=>{if(ev.button!=null&&ev.button!==0)return;ev.preventDefault(),svg.setPointerCapture?.(ev.pointerId),seasonDragId=ev.pointerId,seasonDragging=!0,paint(ev)}),svg.addEventListener("pointermove",ev=>{seasonDragId===ev.pointerId&&paint(ev)});let finish=ev=>{if(seasonDragId!==ev.pointerId)return;let hit=paint(ev);seasonDragId=null,seasonDragging=!1,applyFarmSeason(hit.season)};svg.addEventListener("pointerup",finish),svg.addEventListener("pointercancel",ev=>{if(seasonDragId!==ev.pointerId)return;seasonDragId=null,seasonDragging=!1,syncSeasonHand()}),clock.addEventListener("keydown",ev=>{let dir=ev.key==="ArrowRight"||ev.key==="ArrowDown"?1:ev.key==="ArrowLeft"||ev.key==="ArrowUp"?-1:0;dir&&(ev.preventDefault(),applyFarmSeason(((At&&At.s)||0)+dir))})}function applyOutfitChrome(kind,season){outfitLook=kind==="fresh"?"fresh":kind==="warm"?"warm":"season";let warm=outfitLook==="warm"||outfitLook==="season"&&season===3,juicy=outfitLook==="fresh",bright=juicy||outfitLook==="season"&&season<2;document.body.classList.toggle("look-warm",warm);document.body.classList.toggle("look-fresh",bright&&!warm);document.body.classList.toggle("look-juicy",juicy);let bite=document.getElementById("biteName"),note=document.getElementById("biteNote"),wear=document.getElementById("wear");bite&&(bite.textContent=warm?"\u70ED\u6A59\u6C64":juicy?"\u9C9C\u6A59\u6C41":bright?"\u7530\u5934\u9C9C\u679C":"\u7EA2\u7F8E\u4EBA");note&&(note.textContent=warm?"\u971C\u679C\u53EF\u4EE5\u716E":juicy?"\u679C\u8089\u5F88\u6C34":bright?"\u6E05\u751C":"\u968F\u5B63\u91C7\u6458");wear&&(wear.textContent=kind==="fresh"?"\u9C9C\u88C5":kind==="warm"?"\u6696\u88C5":"\u6362\u88C5")}function bindWear(){let btn=document.getElementById("wear"),list=document.getElementById("wearlist");if(!btn||!list)return;btn.onclick=()=>{list.hidden=!list.hidden,btn.setAttribute("aria-expanded",String(!list.hidden))};list.querySelectorAll("[data-wear]").forEach(b=>b.onclick=async()=>{list.hidden=!0,btn.setAttribute("aria-expanded","false");try{qe(await ai("equipCostume",b.dataset.wear)||"")}catch{qe("\u8863\u67DC\u8FD9\u4F1A\u513F\u6CA1\u6362\u6210")}})}bindWear();bindSeasonDial();bindFarmMusicUnlock();document.addEventListener("WeixinJSBridgeReady",unlockWeChatMusic,{once:!0});window.WeixinJSBridge&&unlockWeChatMusic();window.addEventListener("pageshow",()=>tryStartFarmMusic());ff();hs();document.addEventListener("visibilitychange",()=>{us(),document.hidden||(hs(),tryStartFarmMusic())});tryStartFarmMusic();g0&&localStorage.getItem(a0)!==x0&&da(0);window.fengguoFarm={coins(){return At?.coin|0},tracks(){return Array.isArray(At?.tracks)?At.tracks.slice():[]},spend(amount,id){amount|=0;if(!At||amount<0||At.coin<amount)return!1;At.tracks=Array.isArray(At.tracks)?At.tracks:[];id&&!At.tracks.includes(id)&&At.tracks.push(id),At.coin-=amount;try{localStorage.setItem(zc,JSON.stringify(At))}catch{}try{$p(At)}catch{}return!0},hold(v){try{Fs.hold(!!v)}catch{}},music(){let i=Fs.get();return{silent:!!i.silent,volume:+i.volume||0,live:!!(Fs.audible&&Fs.audible())}}};
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
