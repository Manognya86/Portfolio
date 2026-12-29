/* Source in src/. three.js is MIT licensed, https://threejs.org/license */
(()=>{var Ph=0,bl=1,Lh=2;var Vs=1,Ih=2,cs=3,ai=0,ke=1,Pe=2,Ti=0,hs=1,Gs=2,wl=3,Tl=4,Ui=5;var Un=100,Dh=101,Nh=102,Fh=103,Uh=104,ba=200,gn=201,Oh=202,Bh=203,Hs=204,Qi=205,kh=206,zh=207,Vh=208,Gh=209,Hh=210,Wh=211,qh=212,Xh=213,Yh=214,Xr=0,Yr=1,$r=2,es=3,Zr=4,Kr=5,Jr=6,jr=7,Al=0,$h=1,Zh=2,Oi=0,El=1,Cl=2,Rl=3,Pl=4,Ll=5,Il=6,Dl=7;var Nl=300,tn=301,vn=302,Ws=303,qs=304,fi=1e3,Ze=1001,Qr=1002,ie=1003,wa=1004;var Fl=1005;var xe=1006,Kh=1007;var Ke=1008;var ze=1009,Ul=1010,Ol=1011,us=1012,Ta=1013,Ai=1014,ei=1015,Qe=1016,Aa=1017,Ea=1018,On=1020,Bl=35902,kl=35899,zl=1021,Vl=1022,Ve=1023,Ii=1026,Bi=1027,Gl=1028,Ca=1029,xn=1030,Ra=1031;var Pa=1033,Xs=33776,Ys=33777,$s=33778,Zs=33779,La=35840,Ia=35841,Da=35842,Na=35843,Fa=36196,Ua=37492,Oa=37496,Ba=37488,ka=37489,Ks=37490,za=37491,Va=37808,Ga=37809,Ha=37810,Wa=37811,qa=37812,Xa=37813,Ya=37814,$a=37815,Za=37816,Ka=37817,Ja=37818,ja=37819,Qa=37820,to=37821,eo=36492,io=36494,no=36495,so=36283,ro=36284,Js=36285,ao=36286;var Es=2300,ta=2301,Wr=2302,gl=2303,vl=2400,xl=2401,yl=2402;var Jh=3200;var Hl=0,jh=1,en="",si="srgb",Ji="srgb-linear",Cs="linear",ce="srgb";var qr=7680;var Qh=519,tu=512,eu=513,iu=514,Wl=515,nu=516,su=517,ql=518,Xl=519,ru=35044,Yl=35048;var $l="300 es",ui=2e3,Rs=2001;function jd(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}var Qd={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Qd.Float16Array=Float16Array);function tf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ps(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function au(){let s=Ps("canvas");return s.style.display="block",s}var sh={},is=null;function Zl(...s){let t="THREE."+s.shift();is?is("log",t,...s):console.log(t,...s)}function ou(s){let t=s[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=s[1];e&&e.isStackTrace?s[0]+=" "+e.getLocation():s[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return s}function kt(...s){s=ou(s);let t="THREE."+s.shift();if(is)is("warn",t,...s);else{let e=s[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...s)}}function Ot(...s){s=ou(s);let t="THREE."+s.shift();if(is)is("error",t,...s);else{let e=s[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...s)}}function Li(...s){let t=s.join(" ");t in sh||(sh[t]=!0,kt(...s))}function lu(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var cu={[Xr]:Xr,[$r]:Jr,[Zr]:Zr,[es]:Kr,[Yr]:Yr,[Jr]:$r,[jr]:jr,[Kr]:es},Di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let n=i[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},Ye=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Yo=Math.PI/180,ea=180/Math.PI;function js(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ye[s&255]+Ye[s>>8&255]+Ye[s>>16&255]+Ye[s>>24&255]+"-"+Ye[t&255]+Ye[t>>8&255]+"-"+Ye[t>>16&15|64]+Ye[t>>24&255]+"-"+Ye[e&63|128]+Ye[e>>8&255]+"-"+Ye[e>>16&255]+Ye[e>>24&255]+Ye[i&255]+Ye[i>>8&255]+Ye[i>>16&255]+Ye[i>>24&255]).toLowerCase()}function Jt(s,t,e){return Math.max(t,Math.min(e,s))}function ef(s,t){return(s%t+t)%t}function $o(s,t,e){return(1-e)*s+e*t}function oo(s){return Math.pow(2,Math.floor(Math.log2(s)))}function Kl(s){switch(s.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function nf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(s/e,-1)}function sf(s,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return s;let e=Kl(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(s*e)}var ec=class ec{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};ec.prototype.isVector2=!0;var gt=ec,Ni=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],d=i[n+3],f=r[a+0],g=r[a+1],u=r[a+2],x=r[a+3];if(d!==x||l!==f||c!==g||h!==u){let p=l*f+c*g+h*u+d*x;p<0&&(f=-f,g=-g,u=-u,x=-x,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),T=Math.sin(y);m=Math.sin(m*y)/T,o=Math.sin(o*y)/T,l=l*m+f*o,c=c*m+g*o,h=h*m+u*o,d=d*m+x*o}else{l=l*m+f*o,c=c*m+g*o,h=h*m+u*o,d=d*m+x*o;let y=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=y,c*=y,h*=y,d*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],d=r[a],f=r[a+1],g=r[a+2],u=r[a+3];return t[e]=o*u+h*d+l*g-c*f,t[e+1]=l*u+h*f+c*d-o*g,t[e+2]=c*u+h*g+o*f-l*d,t[e+3]=h*u-o*d-l*f-c*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),d=o(r/2),f=l(i/2),g=l(n/2),u=l(r/2);switch(a){case"XYZ":this._x=f*h*d+c*g*u,this._y=c*g*d-f*h*u,this._z=c*h*u+f*g*d,this._w=c*h*d-f*g*u;break;case"YXZ":this._x=f*h*d+c*g*u,this._y=c*g*d-f*h*u,this._z=c*h*u-f*g*d,this._w=c*h*d+f*g*u;break;case"ZXY":this._x=f*h*d-c*g*u,this._y=c*g*d+f*h*u,this._z=c*h*u+f*g*d,this._w=c*h*d-f*g*u;break;case"ZYX":this._x=f*h*d-c*g*u,this._y=c*g*d+f*h*u,this._z=c*h*u-f*g*d,this._w=c*h*d+f*g*u;break;case"YZX":this._x=f*h*d+c*g*u,this._y=c*g*d+f*h*u,this._z=c*h*u-f*g*d,this._w=c*h*d-f*g*u;break;case"XZY":this._x=f*h*d-c*g*u,this._y=c*g*d-f*h*u,this._z=c*h*u+f*g*d,this._w=c*h*d+f*g*u;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],f=i+o+d;if(f>0){let g=.5/Math.sqrt(f+1);this._w=.25/g,this._x=(h-l)*g,this._y=(r-c)*g,this._z=(a-n)*g}else if(i>o&&i>d){let g=2*Math.sqrt(1+i-o-d);this._w=(h-l)/g,this._x=.25*g,this._y=(n+a)/g,this._z=(r+c)/g}else if(o>d){let g=2*Math.sqrt(1+o-i-d);this._w=(r-c)/g,this._x=(n+a)/g,this._y=.25*g,this._z=(l+h)/g}else{let g=2*Math.sqrt(1+d-i-o);this._w=(a-n)/g,this._x=(r+c)/g,this._y=(l+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Jt(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,n=-n,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+n*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},ic=class ic{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(rh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(rh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=n+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Jt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ic.prototype.isVector3=!0;var V=ic,Zo=new V,rh=new Ni,nc=class nc{constructor(t,e,i,n,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],f=i[2],g=i[5],u=i[8],x=n[0],p=n[3],m=n[6],y=n[1],T=n[4],w=n[7],A=n[2],b=n[5],v=n[8];return r[0]=a*x+o*y+l*A,r[3]=a*p+o*T+l*b,r[6]=a*m+o*w+l*v,r[1]=c*x+h*y+d*A,r[4]=c*p+h*T+d*b,r[7]=c*m+h*w+d*v,r[2]=f*x+g*y+u*A,r[5]=f*p+g*T+u*b,r[8]=f*m+g*w+u*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,f=o*l-h*r,g=c*r-a*l,u=e*d+i*f+n*g;if(u===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/u;return t[0]=d*x,t[1]=(n*c-h*i)*x,t[2]=(o*i-n*a)*x,t[3]=f*x,t[4]=(h*e-n*l)*x,t[5]=(n*r-o*e)*x,t[6]=g*x,t[7]=(i*l-c*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Li("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ko.makeScale(t,e)),this}rotate(t){return Li("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ko.makeRotation(-t)),this}translate(t,e){return Li("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ko.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};nc.prototype.isMatrix3=!0;var Ft=nc,Ko=new Ft,ah=new Ft().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oh=new Ft().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rf(){let s={enabled:!0,workingColorSpace:Ji,spaces:{},convert:function(n,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ce&&(n.r=Ki(n.r),n.g=Ki(n.g),n.b=Ki(n.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(n.applyMatrix3(this.spaces[r].toXYZ),n.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ce&&(n.r=ts(n.r),n.g=ts(n.g),n.b=ts(n.b))),n},workingToColorSpace:function(n,r){return this.convert(n,this.workingColorSpace,r)},colorSpaceToWorking:function(n,r){return this.convert(n,r,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===en?Cs:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,r=this.workingColorSpace){return n.fromArray(this.spaces[r].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,r,a){return n.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[Ji]:{primaries:t,whitePoint:i,transfer:Cs,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:si},outputColorSpaceConfig:{drawingBufferColorSpace:si}},[si]:{primaries:t,whitePoint:i,transfer:ce,toXYZ:ah,fromXYZ:oh,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:si}}}),s}var Wt=rf();function Ki(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ts(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Vn,ia=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Vn===void 0&&(Vn=Ps("canvas")),Vn.width=t.width,Vn.height=t.height;let n=Vn.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=Vn}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ps("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Ki(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ki(e[i]/255)*255):e[i]=Ki(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},af=0,ns=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:af++}),this.uuid=js(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Jo(n[a].image)):r.push(Jo(n[a]))}else r=Jo(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Jo(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?ia.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var of=0,jo=new V,Be=class s extends Di{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=Ze,n=Ze,r=xe,a=Ke,o=Ve,l=ze,c=s.DEFAULT_ANISOTROPY,h=en){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=js(),this.name="",this.source=new ns(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new gt(0,0),this.repeat=new gt(1,1),this.center=new gt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ft,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(jo).x}get height(){return this.source.getSize(jo).y}get depth(){return this.source.getSize(jo).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Nl)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fi:t.x=t.x-Math.floor(t.x);break;case Ze:t.x=t.x<0?0:1;break;case Qr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fi:t.y=t.y-Math.floor(t.y);break;case Ze:t.y=t.y<0?0:1;break;case Qr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Nl;Be.DEFAULT_ANISOTROPY=1;var sc=class sc{constructor(t=0,e=0,i=0,n=1){this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=Jt(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],d=l[8],f=l[1],g=l[5],u=l[9],x=l[2],p=l[6],m=l[10];if(Math.abs(h-f)<.01&&Math.abs(d-x)<.01&&Math.abs(u-p)<.01){if(Math.abs(h+f)<.1&&Math.abs(d+x)<.1&&Math.abs(u+p)<.1&&Math.abs(c+g+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let T=(c+1)/2,w=(g+1)/2,A=(m+1)/2,b=(h+f)/4,v=(d+x)/4,S=(u+p)/4;return T>w&&T>A?T<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(T),n=b/i,r=v/i):w>A?w<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(w),i=b/n,r=S/n):A<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(A),i=v/r,n=S/r),this.set(i,n,r,e),this}let y=Math.sqrt((p-u)*(p-u)+(d-x)*(d-x)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(p-u)/y,this.y=(d-x)/y,this.z=(f-h)/y,this.w=Math.acos((c+g+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Jt(this.x,t.x,e.x),this.y=Jt(this.y,t.y,e.y),this.z=Jt(this.z,t.z,e.z),this.w=Jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Jt(this.x,t,e),this.y=Jt(this.y,t,e),this.z=Jt(this.z,t,e),this.w=Jt(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Jt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};sc.prototype.isVector4=!0;var Lt=sc,na=class extends Di{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xe,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Lt(0,0,t,e),this.scissorTest=!1,this.viewport=new Lt(0,0,t,e),this.textures=[];let n=i.count;for(let r=0;r<n;r++)this.textures[r]=new Be({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:xe,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let n=this._depthTexture;this.textures.length===0&&n!==null&&n.renderTarget===this&&(n.image.width=t,n.image.height=e,n.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let n=Object.assign({},t.textures[e].image);this.textures[e].source=new ns(n)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends na{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ls=class extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ie,this.minFilter=ie,this.wrapR=Ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var sa=class extends Be{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=ie,this.minFilter=ie,this.wrapR=Ze,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Sa=class Sa{constructor(t,e,i,n,r,a,o,l,c,h,d,f,g,u,x,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,d,f,g,u,x,p)}set(t,e,i,n,r,a,o,l,c,h,d,f,g,u,x,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=n,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=d,m[14]=f,m[3]=g,m[7]=u,m[11]=x,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Sa().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,n=1/Gn.setFromMatrixColumn(t,0).length(),r=1/Gn.setFromMatrixColumn(t,1).length(),a=1/Gn.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*h,g=a*d,u=o*h,x=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=g+u*c,e[5]=f-x*c,e[9]=-o*l,e[2]=x-f*c,e[6]=u+g*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,g=l*d,u=c*h,x=c*d;e[0]=f+x*o,e[4]=u*o-g,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=g*o-u,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,g=l*d,u=c*h,x=c*d;e[0]=f-x*o,e[4]=-a*d,e[8]=u+g*o,e[1]=g+u*o,e[5]=a*h,e[9]=x-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,g=a*d,u=o*h,x=o*d;e[0]=l*h,e[4]=u*c-g,e[8]=f*c+x,e[1]=l*d,e[5]=x*c+f,e[9]=g*c-u,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,g=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=x-f*d,e[8]=u*d+g,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=g*d+u,e[10]=f-x*d}else if(t.order==="XZY"){let f=a*l,g=a*c,u=o*l,x=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=f*d+x,e[5]=a*h,e[9]=g*d-u,e[2]=u*d-g,e[6]=o*h,e[10]=x*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(lf,t,cf)}lookAt(t,e,i){let n=this.elements;return ii.subVectors(t,e),ii.lengthSq()===0&&(ii.z=1),ii.normalize(),an.crossVectors(i,ii),an.lengthSq()===0&&(Math.abs(i.z)===1?ii.x+=1e-4:ii.z+=1e-4,ii.normalize(),an.crossVectors(i,ii)),an.normalize(),vr.crossVectors(ii,an),n[0]=an.x,n[4]=vr.x,n[8]=ii.x,n[1]=an.y,n[5]=vr.y,n[9]=ii.y,n[2]=an.z,n[6]=vr.z,n[10]=ii.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],f=i[9],g=i[13],u=i[2],x=i[6],p=i[10],m=i[14],y=i[3],T=i[7],w=i[11],A=i[15],b=n[0],v=n[4],S=n[8],P=n[12],C=n[1],I=n[5],z=n[9],N=n[13],k=n[2],q=n[6],O=n[10],R=n[14],U=n[3],B=n[7],X=n[11],Q=n[15];return r[0]=a*b+o*C+l*k+c*U,r[4]=a*v+o*I+l*q+c*B,r[8]=a*S+o*z+l*O+c*X,r[12]=a*P+o*N+l*R+c*Q,r[1]=h*b+d*C+f*k+g*U,r[5]=h*v+d*I+f*q+g*B,r[9]=h*S+d*z+f*O+g*X,r[13]=h*P+d*N+f*R+g*Q,r[2]=u*b+x*C+p*k+m*U,r[6]=u*v+x*I+p*q+m*B,r[10]=u*S+x*z+p*O+m*X,r[14]=u*P+x*N+p*R+m*Q,r[3]=y*b+T*C+w*k+A*U,r[7]=y*v+T*I+w*q+A*B,r[11]=y*S+T*z+w*O+A*X,r[15]=y*P+T*N+w*R+A*Q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],f=t[10],g=t[14],u=t[3],x=t[7],p=t[11],m=t[15],y=l*g-c*f,T=o*g-c*d,w=o*f-l*d,A=a*g-c*h,b=a*f-l*h,v=a*d-o*h;return e*(x*y-p*T+m*w)-i*(u*y-p*A+m*b)+n*(u*T-x*A+m*v)-r*(u*w-x*b+p*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+n*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],f=t[10],g=t[11],u=t[12],x=t[13],p=t[14],m=t[15],y=e*o-i*a,T=e*l-n*a,w=e*c-r*a,A=i*l-n*o,b=i*c-r*o,v=n*c-r*l,S=h*x-d*u,P=h*p-f*u,C=h*m-g*u,I=d*p-f*x,z=d*m-g*x,N=f*m-g*p,k=y*N-T*z+w*I+A*C-b*P+v*S;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let q=1/k;return t[0]=(o*N-l*z+c*I)*q,t[1]=(n*z-i*N-r*I)*q,t[2]=(x*v-p*b+m*A)*q,t[3]=(f*b-d*v-g*A)*q,t[4]=(l*C-a*N-c*P)*q,t[5]=(e*N-n*C+r*P)*q,t[6]=(p*w-u*v-m*T)*q,t[7]=(h*v-f*w+g*T)*q,t[8]=(a*z-o*C+c*S)*q,t[9]=(i*C-e*z-r*S)*q,t[10]=(u*b-x*w+m*y)*q,t[11]=(d*w-h*b-g*y)*q,t[12]=(o*P-a*I-l*S)*q,t[13]=(e*I-i*P+n*S)*q,t[14]=(x*T-u*A-p*y)*q,t[15]=(h*A-d*T+f*y)*q,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,f=r*c,g=r*h,u=r*d,x=a*h,p=a*d,m=o*d,y=l*c,T=l*h,w=l*d,A=i.x,b=i.y,v=i.z;return n[0]=(1-(x+m))*A,n[1]=(g+w)*A,n[2]=(u-T)*A,n[3]=0,n[4]=(g-w)*b,n[5]=(1-(f+m))*b,n[6]=(p+y)*b,n[7]=0,n[8]=(u+T)*v,n[9]=(p-y)*v,n[10]=(1-(f+x))*v,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements;t.x=n[12],t.y=n[13],t.z=n[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=Gn.set(n[0],n[1],n[2]).length(),o=Gn.set(n[4],n[5],n[6]).length(),l=Gn.set(n[8],n[9],n[10]).length();r<0&&(a=-a),xi.copy(this);let c=1/a,h=1/o,d=1/l;return xi.elements[0]*=c,xi.elements[1]*=c,xi.elements[2]*=c,xi.elements[4]*=h,xi.elements[5]*=h,xi.elements[6]*=h,xi.elements[8]*=d,xi.elements[9]*=d,xi.elements[10]*=d,e.setFromRotationMatrix(xi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,n,r,a,o=ui,l=!1){let c=this.elements,h=2*r/(e-t),d=2*r/(i-n),f=(e+t)/(e-t),g=(i+n)/(i-n),u,x;if(l)u=r/(a-r),x=a*r/(a-r);else if(o===ui)u=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Rs)u=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=g,c[13]=0,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=ui,l=!1){let c=this.elements,h=2/(e-t),d=2/(i-n),f=-(e+t)/(e-t),g=-(i+n)/(i-n),u,x;if(l)u=1/(a-r),x=a/(a-r);else if(o===ui)u=-2/(a-r),x=-(a+r)/(a-r);else if(o===Rs)u=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=d,c[9]=0,c[13]=g,c[2]=0,c[6]=0,c[10]=u,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Sa.prototype.isMatrix4=!0;var Me=Sa,Gn=new V,xi=new Me,lf=new V(0,0,0),cf=new V(1,1,1),an=new V,vr=new V,ii=new V,lh=new Me,ch=new Ni,hn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],d=n[2],f=n[6],g=n[10];switch(e){case"XYZ":this._y=Math.asin(Jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,g),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Jt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,g),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Jt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,g));break;case"XZY":this._z=Math.asin(-Jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,g),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return ch.setFromEuler(this),this.setFromQuaternion(ch,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};hn.DEFAULT_ORDER="XYZ";var Is=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hf=0,hh=new V,Hn=new Ni,qi=new Me,xr=new V,bs=new V,uf=new V,df=new Ni,uh=new V(1,0,0),dh=new V(0,1,0),fh=new V(0,0,1),ph={type:"added"},ff={type:"removed"},Wn={type:"childadded",child:null},Qo={type:"childremoved",child:null},tl=!0,el=!0,bi=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=js(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new V,e=new hn,i=new Ni,n=new V(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Me},normalMatrix:{value:new Ft}}),this.matrix=new Me,this.matrixWorld=new Me,this.matrixAutoUpdate=tl,this.matrixWorldAutoUpdate=el,this.matrixWorldNeedsUpdate=!1,this.layers=new Is,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.multiply(Hn),this}rotateOnWorldAxis(t,e){return Hn.setFromAxisAngle(t,e),this.quaternion.premultiply(Hn),this}rotateX(t){return this.rotateOnAxis(uh,t)}rotateY(t){return this.rotateOnAxis(dh,t)}rotateZ(t){return this.rotateOnAxis(fh,t)}translateOnAxis(t,e){return hh.copy(t).applyQuaternion(this.quaternion),this.position.add(hh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uh,t)}translateY(t){return this.translateOnAxis(dh,t)}translateZ(t){return this.translateOnAxis(fh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?xr.copy(t):xr.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),bs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?qi.lookAt(bs,xr,this.up):qi.lookAt(xr,bs,this.up),this.quaternion.setFromRotationMatrix(qi),n&&(qi.extractRotation(n.matrixWorld),Hn.setFromRotationMatrix(qi),this.quaternion.premultiply(Hn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(ph),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ff),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(ph),Wn.child=t,this.dispatchEvent(Wn),Wn.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,t,uf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(bs,df,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,n=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*n,r[13]+=i-r[1]*e-r[5]*i-r[9]*n,r[14]+=n-r[2]*e-r[6]*i-r[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,n.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(n.count=this.count),this.isInstancedMesh&&(n.type="InstancedMesh",n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(n.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(t),n.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),f=a(t.skeletons),g=a(t.animations),u=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),g.length>0&&(i.animations=g),u.length>0&&(i.nodes=u)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),tl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Li('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),el=t}};bi.DEFAULT_UP=new V(0,1,0);var Pn=class extends bi{constructor(){super(),this.isGroup=!0,this.type="Group"}},pf={type:"move"},ss=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let p=e.getJointPose(x,i),m=this._getHandJoint(c,x);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=h.position.distanceTo(d.position),g=.02,u=.005;c.inputState.pinching&&f>g+u?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=g-u&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(pf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Pn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},yi={h:0,s:0,l:0},Tn={h:0,s:0,l:0};function il(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=si){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.colorSpaceToWorking(this,e),this}setRGB(t,e,i,n=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Wt.colorSpaceToWorking(this,n),this}setHSL(t,e,i,n=Wt.workingColorSpace){if(t=ef(t,1),e=Jt(e,0,1),i=Jt(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=il(a,r,t+1/3),this.g=il(a,r,t),this.b=il(a,r,t-1/3)}return Wt.colorSpaceToWorking(this,n),this}setStyle(t,e=si){function i(r){r!==void 0&&parseFloat(r)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=si){let i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ki(t.r),this.g=Ki(t.g),this.b=Ki(t.b),this}copyLinearToSRGB(t){return this.r=ts(t.r),this.g=ts(t.g),this.b=ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=si){return Wt.workingToColorSpace($e.copy(this),t),Math.round(Jt($e.r*255,0,255))*65536+Math.round(Jt($e.g*255,0,255))*256+Math.round(Jt($e.b*255,0,255))}getHexString(t=si){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.workingToColorSpace($e.copy(this),e);let i=$e.r,n=$e.g,r=$e.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(n-r)/d+(n<r?6:0);break;case n:l=(r-i)/d+2;break;case r:l=(i-n)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Wt.workingColorSpace){return Wt.workingToColorSpace($e.copy(this),e),t.r=$e.r,t.g=$e.g,t.b=$e.b,t}getStyle(t=si){Wt.workingToColorSpace($e.copy(this),t);let e=$e.r,i=$e.g,n=$e.b;return t!==si?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(yi),this.setHSL(yi.h+t,yi.s+e,yi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(yi),t.getHSL(Tn),yi.s===0&&(yi.h=Tn.h),Tn.s===0&&(Tn.h=yi.h);let i=$o(yi.h,Tn.h,e),n=$o(yi.s,Tn.s,e),r=$o(yi.l,Tn.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$e=new Qt;Qt.NAMES=hu;var Ue=class extends bi{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new hn,this.environmentIntensity=1,this.environmentRotation=new hn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},_i=new V,Xi=new V,nl=new V,Yi=new V,qn=new V,Xn=new V,mh=new V,sl=new V,rl=new V,al=new V,ol=new Lt,ll=new Lt,cl=new Lt,Ds=class s{constructor(t=new V,e=new V,i=new V){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),_i.subVectors(t,e),n.cross(_i);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){_i.subVectors(n,e),Xi.subVectors(i,e),nl.subVectors(t,e);let a=_i.dot(_i),o=_i.dot(Xi),l=_i.dot(nl),c=Xi.dot(Xi),h=Xi.dot(nl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,g=(c*l-o*h)*f,u=(a*h-o*l)*f;return r.set(1-g-u,u,g)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return ol.setScalar(0),ll.setScalar(0),cl.setScalar(0),ol.fromBufferAttribute(t,e),ll.fromBufferAttribute(t,i),cl.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(ol,r.x),a.addScaledVector(ll,r.y),a.addScaledVector(cl,r.z),a}static isFrontFacing(t,e,i,n){return _i.subVectors(i,e),Xi.subVectors(t,e),_i.cross(Xi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return _i.subVectors(this.c,this.b),Xi.subVectors(this.a,this.b),_i.cross(Xi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;qn.subVectors(n,i),Xn.subVectors(r,i),sl.subVectors(t,i);let l=qn.dot(sl),c=Xn.dot(sl);if(l<=0&&c<=0)return e.copy(i);rl.subVectors(t,n);let h=qn.dot(rl),d=Xn.dot(rl);if(h>=0&&d<=h)return e.copy(n);let f=l*d-h*c;if(f<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(qn,a);al.subVectors(t,r);let g=qn.dot(al),u=Xn.dot(al);if(u>=0&&g<=u)return e.copy(r);let x=g*c-l*u;if(x<=0&&c>=0&&u<=0)return o=c/(c-u),e.copy(i).addScaledVector(Xn,o);let p=h*u-g*d;if(p<=0&&d-h>=0&&g-u>=0)return mh.subVectors(r,n),o=(d-h)/(d-h+(g-u)),e.copy(n).addScaledVector(mh,o);let m=1/(p+x+f);return a=x*m,o=f*m,e.copy(i).addScaledVector(qn,a).addScaledVector(Xn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},un=class{constructor(t=new V(1/0,1/0,1/0),e=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Mi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Mi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Mi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Mi):Mi.fromBufferAttribute(r,a),Mi.applyMatrix4(t.matrixWorld),this.expandByPoint(Mi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),yr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yr.copy(i.boundingBox)),yr.applyMatrix4(t.matrixWorld),this.union(yr)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Mi),Mi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ws),_r.subVectors(this.max,ws),Yn.subVectors(t.a,ws),$n.subVectors(t.b,ws),Zn.subVectors(t.c,ws),!hl(mf,Yn,$n,Zn,_r)))return!1;on.subVectors($n,Yn),ln.subVectors(Zn,$n),An.subVectors(Yn,Zn);let e=[0,-on.z,on.y,0,-ln.z,ln.y,0,-An.z,An.y,on.z,0,-on.x,ln.z,0,-ln.x,An.z,0,-An.x,-on.y,on.x,0,-ln.y,ln.x,0,-An.y,An.x,0];return hl(e,Yn,$n,Zn,_r)?(Mr.crossVectors(on,ln),e=[Mr.x,Mr.y,Mr.z],hl(e,Yn,$n,Zn,_r)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Mi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Mi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints($i),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},$i=[new V,new V,new V,new V,new V,new V,new V,new V],Mi=new V,yr=new un,Yn=new V,$n=new V,Zn=new V,on=new V,ln=new V,An=new V,ws=new V,_r=new V,Mr=new V,En=new V,mf=[1,0,0,0,1,0,0,0,1];function hl(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){En.fromArray(s,r);let o=n.x*Math.abs(En.x)+n.y*Math.abs(En.y)+n.z*Math.abs(En.z),l=t.dot(En),c=e.dot(En),h=i.dot(En);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Ee=new V,Sr=new gt,gf=0,ee=class extends Di{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:gf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ru,this.updateRanges=[],this.gpuType=ei,this.version=0,this._normalizationScale=t!==void 0?Kl(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Sr.fromBufferAttribute(this,e),Sr.applyMatrix3(t),this.setXY(e,Sr.x,Sr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix3(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyMatrix4(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.applyNormalMatrix(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ee.fromBufferAttribute(this,e),Ee.transformDirection(t),this.setXYZ(e,Ee.x,Ee.y,Ee.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):nf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):sf(t,this.array)}};var Ns=class extends ee{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Fs=class extends ee{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var di=class extends ee{constructor(t,e,i){super(new Float32Array(t),e,i)}},vf=new un,Ts=new V,ul=new V,Ln=class{constructor(t=new V,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):vf.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ts.subVectors(t,this.center);let e=Ts.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ts,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ul.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ts.copy(t.center).add(ul)),this.expandByPoint(Ts.copy(t.center).sub(ul))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},xf=0,hi=new Me,dl=new bi,Kn=new V,ni=new un,As=new un,Ri=new V,br=new V,wr=new V,we=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=js(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(jd(t)?Fs:Ns)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Ft().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return hi.makeRotationFromQuaternion(t),this.applyMatrix4(hi),this}rotateX(t){return hi.makeRotationX(t),this.applyMatrix4(hi),this}rotateY(t){return hi.makeRotationY(t),this.applyMatrix4(hi),this}rotateZ(t){return hi.makeRotationZ(t),this.applyMatrix4(hi),this}translate(t,e,i){return hi.makeTranslation(t,e,i),this.applyMatrix4(hi),this}scale(t,e,i){return hi.makeScale(t,e,i),this.applyMatrix4(hi),this}lookAt(t){return dl.lookAt(t),dl.updateMatrix(),this.applyMatrix4(dl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new di(i,3))}else{let i=Math.min(t.length,e.count);for(let n=0;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new un);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];ni.setFromBufferAttribute(r),this.morphTargetsRelative?(br.addVectors(this.boundingBox.min,ni.min),wr.addVectors(this.boundingBox.max,ni.max),this.boundingBox.expandByPoint(br),this.boundingBox.expandByPoint(wr)):(this.boundingBox.expandByPoint(ni.min),this.boundingBox.expandByPoint(ni.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ln);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(t){let i=this.boundingSphere.center;if(ni.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];As.setFromBufferAttribute(o),this.morphTargetsRelative?(br.addVectors(ni.min,As.min),wr.addVectors(ni.max,As.max),ni.expandByPoint(br),ni.expandByPoint(wr)):(ni.expandByPoint(As.min),ni.expandByPoint(As.max))}ni.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ri.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ri));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ri.fromBufferAttribute(o,c),l&&(Kn.fromBufferAttribute(t,c),Ri.add(Kn)),n=Math.max(n,i.distanceToSquared(Ri))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new ee(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let P=0;P<i.count;P++)o[P]=new V,l[P]=new V;let h=new V,d=new V,f=new V,g=new gt,u=new gt,x=new gt,p=new V,m=new V;function y(P,C,I){c[P]=c[C]=c[I]=1,h.fromBufferAttribute(i,P),d.fromBufferAttribute(i,C),f.fromBufferAttribute(i,I),g.fromBufferAttribute(r,P),u.fromBufferAttribute(r,C),x.fromBufferAttribute(r,I),d.sub(h),f.sub(h),u.sub(g),x.sub(g);let z=1/(u.x*x.y-x.x*u.y);isFinite(z)&&(p.copy(d).multiplyScalar(x.y).addScaledVector(f,-u.y).multiplyScalar(z),m.copy(f).multiplyScalar(u.x).addScaledVector(d,-x.x).multiplyScalar(z),o[P].add(p),o[C].add(p),o[I].add(p),l[P].add(m),l[C].add(m),l[I].add(m))}let T=this.groups;T.length===0&&(T=[{start:0,count:t.count}]);for(let P=0,C=T.length;P<C;++P){let I=T[P],z=I.start,N=I.count;for(let k=z,q=Math.min(t.count,z+N);k<q;k+=3)y(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let w=new V,A=new V,b=new V,v=new V;function S(P){b.fromBufferAttribute(n,P),v.copy(b);let C=o[P];w.copy(C),w.sub(b.multiplyScalar(b.dot(C))).normalize(),w.lengthSq()===0&&(Math.abs(v.x)<.9?w.set(1,0,0):w.set(0,1,0),w.crossVectors(v,w).normalize()),A.crossVectors(v,C);let z=A.dot(l[P])<0?-1:1;a.setXYZW(P,w.x,w.y,w.z,z)}for(let P=0,C=i.count;P<C;++P)c[P]&&S(P);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new ee(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,g=i.count;f<g;f++)i.setXYZ(f,0,0,0);let n=new V,r=new V,a=new V,o=new V,l=new V,c=new V,h=new V,d=new V;if(t)for(let f=0,g=t.count;f<g;f+=3){let u=t.getX(f+0),x=t.getX(f+1),p=t.getX(f+2);n.fromBufferAttribute(e,u),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,p),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),o.fromBufferAttribute(i,u),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(u,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let f=0,g=e.count;f<g;f+=3)n.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),d.subVectors(n,r),h.cross(d),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ri.fromBufferAttribute(t,e),Ri.normalize(),t.setXYZ(e,Ri.x,Ri.y,Ri.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,f=new c.constructor(l.length*h),g=0,u=0;for(let x=0,p=l.length;x<p;x++){o.isInterleavedBufferAttribute?g=l[x]*o.data.stride+o.offset:g=l[x]*h;for(let m=0;m<h;m++)f[u++]=c[g++]}return new ee(f,h,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let f=c[h],g=t(f,i);l.push(g)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,f=c.length;d<f;d++){let g=c[d];h.push(g.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let f=0,g=d.length;f<g;f++)h.push(d[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var fl=new V,yf=new V,_f=new Ft,Si=class{constructor(t=new V(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=fl.subVectors(i,e).cross(yf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let n=t.delta(fl),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_f.getNormalMatrix(t),n=this.coplanarPoint(fl).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Mf=0,dn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Mf++}),this.uuid=js(),this.name="",this.type="Material",this.blending=hs,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hs,this.blendDst=Qi,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Qt(0,0,0),this.blendAlpha=0,this.depthFunc=es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Qh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=qr,this.stencilZFail=qr,this.stencilZPass=qr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Qt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Si().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new gt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new gt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Zi=new V,pl=new V,Tr=new V,Ar=new V,Us=class{constructor(t=new V,e=new V(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Zi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Zi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Zi.copy(this.origin).addScaledVector(this.direction,e),Zi.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){pl.copy(t).add(e).multiplyScalar(.5),Tr.copy(e).sub(t).normalize(),Ar.copy(this.origin).sub(pl);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Tr),o=Ar.dot(this.direction),l=-Ar.dot(Tr),c=Ar.lengthSq(),h=Math.abs(1-a*a),d,f,g,u;if(h>0)if(d=a*l-o,f=a*o-l,u=r*h,d>=0)if(f>=-u)if(f<=u){let x=1/h;d*=x,f*=x,g=d*(d+a*f+2*o)+f*(a*d+f+2*l)+c}else f=r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f=-r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;else f<=-u?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c):f<=u?(d=0,f=Math.min(Math.max(-r,-l),r),g=f*(f+2*l)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-l),r),g=-d*d+f*(f+2*l)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),g=-d*d+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),n&&n.copy(pl).addScaledVector(Tr,f),g}intersectSphere(t,e){if(t.radius<0)return null;Zi.subVectors(t.center,this.origin);let i=Zi.dot(this.direction),n=Zi.dot(Zi)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,n=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,n=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),d>=0?(o=(t.min.z-f.z)*d,l=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,l=(t.min.z-f.z)*d),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Zi)!==null}intersectTriangle(t,e,i,n,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=t.x-a.x,f=t.y-a.y,g=t.z-a.z,u=e.x-a.x,x=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,T=i.z-a.z,w=Math.abs(l),A=Math.abs(c),b=Math.abs(h),v,S,P,C,I,z,N,k,q,O,R,U;if(w>=A&&w>=b?(P=l,z=d,q=u,U=m,l>=0?(v=c,S=h,C=f,I=g,N=x,k=p,O=y,R=T):(v=h,S=c,C=g,I=f,N=p,k=x,O=T,R=y)):A>=b?(P=c,z=f,q=x,U=y,c>=0?(v=h,S=l,C=g,I=d,N=p,k=u,O=T,R=m):(v=l,S=h,C=d,I=g,N=u,k=p,O=m,R=T)):(P=h,z=g,q=p,U=T,h>=0?(v=l,S=c,C=d,I=f,N=u,k=x,O=m,R=y):(v=c,S=l,C=f,I=d,N=x,k=u,O=y,R=m)),P===0)return null;let B=v/P,X=S/P,Q=1/P,at=C-B*z,wt=I-X*z,$=N-B*q,nt=k-X*q,st=O-B*U,ut=R-X*U,ot=st*nt-ut*$,Dt=at*ut-wt*st,he=$*wt-nt*at;if(n){if(ot<0||Dt<0||he<0)return null}else if((ot<0||Dt<0||he<0)&&(ot>0||Dt>0||he>0))return null;let Pt=ot+Dt+he;if(Pt===0)return null;let Mt=Q*(ot*z+Dt*q+he*U);return(Pt>0?Mt<0:Mt>0)?null:this.at(Mt/Pt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ra=class extends dn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new hn,this.combine=Al,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},gh=new Me,Cn=new Us,Er=new Ln,vh=new V,Cr=new V,Rr=new V,Pr=new V,xh=new V,yh=new V,_h=new V,Lr=new gt,Ir=new gt,Dr=new gt,ml=new Lt,Nr=new Lt,Mh=new V,Fr=new V,ye=class extends bi{constructor(t=new we,e=new ra){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let n=this.geometry,r=n.attributes[t],a=n.morphAttributes[t],o=n.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Nr.setScalar(0);for(let c=0,h=a.length;c<h;c++){let d=l[c];d!==0&&(ml.fromBufferAttribute(a[c],e),o?Nr.addScaledVector(ml,d):Nr.addScaledVector(ml.sub(i),d))}i.add(Nr)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Er.copy(i.boundingSphere),Er.applyMatrix4(r),Cn.copy(t.ray).recast(t.near),!(Er.containsPoint(Cn.origin)===!1&&(Cn.intersectSphere(Er,vh)===null||Cn.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(gh.copy(r).invert(),Cn.copy(t.ray).applyMatrix4(gh),!(i.boundingBox!==null&&Cn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Cn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,f=r.groups,g=r.drawRange;if(o!==null)if(Array.isArray(a))for(let u=0,x=f.length;u<x;u++){let p=f[u],m=a[p.materialIndex],y=Math.max(p.start,g.start),T=Math.min(o.count,Math.min(p.start+p.count,g.start+g.count));for(let w=y,A=T;w<A;w+=3){let b=o.getX(w),v=o.getX(w+1),S=o.getX(w+2);n=Ur(this,m,t,i,c,h,d,b,v,S),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let u=Math.max(0,g.start),x=Math.min(o.count,g.start+g.count);for(let p=u,m=x;p<m;p+=3){let y=o.getX(p),T=o.getX(p+1),w=o.getX(p+2);n=Ur(this,a,t,i,c,h,d,y,T,w),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let u=0,x=f.length;u<x;u++){let p=f[u],m=a[p.materialIndex],y=Math.max(p.start,g.start),T=Math.min(l.count,Math.min(p.start+p.count,g.start+g.count));for(let w=y,A=T;w<A;w+=3){let b=w,v=w+1,S=w+2;n=Ur(this,m,t,i,c,h,d,b,v,S),n&&(n.faceIndex=Math.floor(w/3),n.face.materialIndex=p.materialIndex,e.push(n))}}else{let u=Math.max(0,g.start),x=Math.min(l.count,g.start+g.count);for(let p=u,m=x;p<m;p+=3){let y=p,T=p+1,w=p+2;n=Ur(this,a,t,i,c,h,d,y,T,w),n&&(n.faceIndex=Math.floor(p/3),e.push(n))}}}};function Sf(s,t,e,i,n,r,a,o){let l;if(t.side===ke?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===ai,o),l===null)return null;Fr.copy(o),Fr.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Fr);return c<e.near||c>e.far?null:{distance:c,point:Fr.clone(),object:s}}function Ur(s,t,e,i,n,r,a,o,l,c){s.getVertexAttribute("position",o,Cr),s.getVertexAttribute("position",l,Rr),s.getVertexAttribute("position",c,Pr);let h=Sf(s,t,e,i,Cr,Rr,Pr,Mh);if(h){let d=new V;Ds.getBarycoord(Mh,Cr,Rr,Pr,d),n&&(s.getVertexAttribute("uv",o,Lr),s.getVertexAttribute("uv",l,Ir),s.getVertexAttribute("uv",c,Dr),h.uv=new gt().addScaledVector(Lr,d.x).addScaledVector(Ir,d.y).addScaledVector(Dr,d.z)),r&&(s.getVertexAttribute("uv1",o,Lr),s.getVertexAttribute("uv1",l,Ir),s.getVertexAttribute("uv1",c,Dr),h.uv1=new gt().addScaledVector(Lr,d.x).addScaledVector(Ir,d.y).addScaledVector(Dr,d.z)),a&&(s.getVertexAttribute("normal",o,xh),s.getVertexAttribute("normal",l,yh),s.getVertexAttribute("normal",c,_h),h.normal=new V().addScaledVector(xh,d.x).addScaledVector(yh,d.y).addScaledVector(_h,d.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new V,materialIndex:0};Ds.getNormal(Cr,Rr,Pr,f.normal),h.face=f,h.barycoord=d}return h}var rs=class extends Be{constructor(t=null,e=1,i=1,n,r,a,o,l,c=ie,h=ie,d,f){super(null,a,o,l,c,h,n,r,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var wi=class extends ee{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Rn=new Ln,bf=new gt(.5,.5),Or=new V,In=class{constructor(t=new Si,e=new Si,i=new Si,n=new Si,r=new Si,a=new Si){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ui,i=!1){let n=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],f=r[6],g=r[7],u=r[8],x=r[9],p=r[10],m=r[11],y=r[12],T=r[13],w=r[14],A=r[15];if(n[0].setComponents(c-a,g-h,m-u,A-y).normalize(),n[1].setComponents(c+a,g+h,m+u,A+y).normalize(),n[2].setComponents(c+o,g+d,m+x,A+T).normalize(),n[3].setComponents(c-o,g-d,m-x,A-T).normalize(),i)n[4].setComponents(l,f,p,w).normalize(),n[5].setComponents(c-l,g-f,m-p,A-w).normalize();else if(n[4].setComponents(c-l,g-f,m-p,A-w).normalize(),e===ui)n[5].setComponents(c+l,g+f,m+p,A+w).normalize();else if(e===Rs)n[5].setComponents(l,f,p,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Rn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Rn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Rn)}intersectsSprite(t){Rn.center.set(0,0,0);let e=bf.distanceTo(t.center);return Rn.radius=.7071067811865476+e,Rn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Rn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Or.x=n.normal.x>0?t.max.x:t.min.x,Or.y=n.normal.y>0?t.max.y:t.min.y,Or.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Or)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Sh=new Me,aa=class s{constructor(){this.coordinateSystem=ui,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let n=0;n<e.length;n++){let r=e[n];Sh.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[n]===void 0&&(i[n]=new In),i[n].setFromProjectionMatrix(Sh,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let n=0;n<t._count;n++)e[n]===void 0&&(e[n]=new In),e[n].copy(i[n]);return this._count=t._count,this}clone(){return new s().copy(this)}};var oa=class extends dn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Qt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bh=new Me,_l=new Us,Br=new Ln,kr=new V,as=class extends bi{constructor(t=new we,e=new oa){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Br.copy(i.boundingSphere),Br.applyMatrix4(n),Br.radius+=r,t.ray.intersectsSphere(Br)===!1)return;bh.copy(n).invert(),_l.copy(t.ray).applyMatrix4(bh);let o=r/n.getMaxScaleOnAxis(),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){let f=Math.max(0,a.start),g=Math.min(c.count,a.start+a.count);for(let u=f,x=g;u<x;u++){let p=c.getX(u);kr.fromBufferAttribute(d,p),wh(kr,p,l,n,t,e,this)}}else{let f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let u=f,x=g;u<x;u++)kr.fromBufferAttribute(d,u),wh(kr,u,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function wh(s,t,e,i,n,r,a){let o=_l.distanceSqToPoint(s);if(o<e){let l=new V;_l.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Os=class extends Be{constructor(t=[],e=tn,i,n,r,a,o,l,c,h){super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fi=class extends Be{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var ji=class extends Be{constructor(t,e,i=Ai,n,r,a,o=ie,l=ie,c,h=Ii,d=1){if(h!==Ii&&h!==Bi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ns(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Bs=class extends ji{constructor(t,e=Ai,i=tn,n,r,a=ie,o=ie,l,c=Ii){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,i,n,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},ks=class extends Be{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},os=class s extends we{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],f=0,g=0;u("z","y","x",-1,-1,i,e,t,a,r,0),u("z","y","x",1,-1,i,e,-t,a,r,1),u("x","z","y",1,1,t,i,e,n,a,2),u("x","z","y",1,-1,t,i,-e,n,a,3),u("x","y","z",1,-1,t,e,i,n,r,4),u("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new di(c,3)),this.setAttribute("normal",new di(h,3)),this.setAttribute("uv",new di(d,2));function u(x,p,m,y,T,w,A,b,v,S,P){let C=w/v,I=A/S,z=w/2,N=A/2,k=b/2,q=v+1,O=S+1,R=0,U=0,B=new V;for(let X=0;X<O;X++){let Q=X*I-N;for(let at=0;at<q;at++){let wt=at*C-z;B[x]=wt*y,B[p]=Q*T,B[m]=k,c.push(B.x,B.y,B.z),B[x]=0,B[p]=0,B[m]=b>0?1:-1,h.push(B.x,B.y,B.z),d.push(at/v),d.push(1-X/S),R+=1}}for(let X=0;X<S;X++)for(let Q=0;Q<v;Q++){let at=f+Q+q*X,wt=f+Q+q*(X+1),$=f+(Q+1)+q*(X+1),nt=f+(Q+1)+q*X;l.push(at,wt,nt),l.push(wt,$,nt),U+=6}o.addGroup(g,U,P),g+=U,f+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Dn=class s extends we{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,d=t/o,f=e/l,g=[],u=[],x=[],p=[];for(let m=0;m<h;m++){let y=m*f-a;for(let T=0;T<c;T++){let w=T*d-r;u.push(w,-y,0),x.push(0,0,1),p.push(T/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let T=y+c*m,w=y+c*(m+1),A=y+1+c*(m+1),b=y+1+c*m;g.push(T,w,b),g.push(w,A,b)}this.setIndex(g),this.setAttribute("position",new di(u,3)),this.setAttribute("normal",new di(x,3)),this.setAttribute("uv",new di(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}};function Bn(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];if(Th(n))n.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone();else if(Array.isArray(n))if(Th(n[0])){let r=[];for(let a=0,o=n.length;a<o;a++)r[a]=n[a].clone();t[e][i]=r}else t[e][i]=n.slice();else t[e][i]=n}}return t}function Je(s){let t={};for(let e=0;e<s.length;e++){let i=Bn(s[e]);for(let n in i)t[n]=i[n]}return t}function Th(s){return s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)}function wf(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Jl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}var uu={clone:Bn,merge:Je},Tf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pe=class extends dn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tf,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Bn(t.uniforms),this.uniformsGroups=wf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let n=t.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=e[n.value]||null;break;case"c":this.uniforms[i].value=new Qt().setHex(n.value);break;case"v2":this.uniforms[i].value=new gt().fromArray(n.value);break;case"v3":this.uniforms[i].value=new V().fromArray(n.value);break;case"v4":this.uniforms[i].value=new Lt().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ft().fromArray(n.value);break;case"m4":this.uniforms[i].value=new Me().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},la=class extends pe{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var ca=class extends dn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Jh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ha=class extends dn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Jn(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function zr(s){return s!==void 0&&s.inTangents!==void 0&&s.outTangents!==void 0}var fn=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];i:{t:{let a;e:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break i}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ua=class extends fn{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vl,endingEnd:vl}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case xl:r=t,o=2*e-i;break;case yl:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xl:a=t,l=2*i-e;break;case yl:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,g=this._weightNext,u=(i-e)/(n-e),x=u*u,p=x*u,m=-f*p+2*f*x-f*u,y=(1+f)*p+(-1.5-2*f)*x+(-.5+f)*u+1,T=(-1-g)*p+(1.5+g)*x+.5*u,w=g*p-g*x;for(let A=0;A!==o;++A)r[A]=m*a[h+A]+y*a[c+A]+T*a[l+A]+w*a[d+A];return r}},da=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),d=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[l+f]*h;return r}},fa=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},pa=class extends fn{interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,d=this.outTangents;if(!h||!d){let u=(i-e)/(n-e),x=1-u;for(let p=0;p!==o;++p)r[p]=a[c+p]*x+a[l+p]*u;return r}let f=o*2,g=t-1;for(let u=0;u!==o;++u){let x=a[c+u],p=a[l+u],m=g*f+u*2,y=d[m],T=d[m+1],w=t*f+u*2,A=h[w],b=h[w+1],v=Cf(i,e,y,A,n);r[u]=du(v,x,T,b,p)}return r}};function du(s,t,e,i,n){let r=1-s;return r*r*r*t+3*r*r*s*e+3*r*s*s*i+s*s*s*n}function Ef(s,t,e,i,n){let r=1-s;return 3*r*r*(e-t)+6*r*s*(i-e)+3*s*s*(n-i)}function Cf(s,t,e,i,n){let r=(s-t)/(n-t);for(let a=0;a<8;a++){let o=du(r,t,e,i,n)-s;if(Math.abs(o)<1e-10)break;let l=Ef(r,t,e,i,n);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ri=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Jn(e,this.TimeBufferType),this.values=Jn(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Jn(t.times,Array),values:Jn(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n),zr(t.settings)&&(i.settings={inTangents:Jn(t.settings.inTangents,Array),outTangents:Jn(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new fa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new da(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ua(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new pa(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Es:e=this.InterpolantFactoryMethodDiscrete;break;case ta:e=this.InterpolantFactoryMethodLinear;break;case Wr:e=this.InterpolantFactoryMethodSmooth;break;case gl:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Es;case this.InterpolantFactoryMethodLinear:return ta;case this.InterpolantFactoryMethodSmooth:return Wr;case this.InterpolantFactoryMethodBezier:return gl}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t;zr(this.settings)&&(Ah(this.settings.inTangents,t),Ah(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t;zr(this.settings)&&(Eh(this.settings.inTangents,t),Eh(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&tf(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Wr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let d=o*i,f=d-i,g=d+i;for(let u=0;u!==i;++u){let x=e[d+u];if(x!==e[f+u]||x!==e[g+u]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let g=0;g!==i;++g)e[f+g]=e[d+g]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,zr(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Ah(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]+=t}function Eh(s,t){for(let e=0,i=s.length;e!==i;e+=2)s[e]*=t}ri.prototype.ValueTypeName="";ri.prototype.TimeBufferType=Float32Array;ri.prototype.ValueBufferType=Float32Array;ri.prototype.DefaultInterpolation=ta;var pn=class extends ri{constructor(t,e,i){super(t,e,i)}};pn.prototype.ValueTypeName="bool";pn.prototype.ValueBufferType=Array;pn.prototype.DefaultInterpolation=Es;pn.prototype.InterpolantFactoryMethodLinear=void 0;pn.prototype.InterpolantFactoryMethodSmooth=void 0;var ma=class extends ri{constructor(t,e,i,n){super(t,e,i,n)}};ma.prototype.ValueTypeName="color";var ga=class extends ri{constructor(t,e,i,n){super(t,e,i,n)}};ga.prototype.ValueTypeName="number";var va=class extends fn{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Ni.slerpFlat(r,0,a,c-o,a,c,l);return r}},zs=class extends ri{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new va(this.times,this.values,this.getValueSize(),t)}};zs.prototype.ValueTypeName="quaternion";zs.prototype.InterpolantFactoryMethodSmooth=void 0;var mn=class extends ri{constructor(t,e,i){super(t,e,i)}};mn.prototype.ValueTypeName="string";mn.prototype.ValueBufferType=Array;mn.prototype.DefaultInterpolation=Es;mn.prototype.InterpolantFactoryMethodLinear=void 0;mn.prototype.InterpolantFactoryMethodSmooth=void 0;var xa=class extends ri{constructor(t,e,i,n){super(t,e,i,n)}};xa.prototype.ValueTypeName="vector";var ya=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,f=c.length;d<f;d+=2){let g=c[d],u=c[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return u}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},fu=new ya,_a=class{constructor(t){this.manager=t!==void 0?t:fu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};_a.DEFAULT_MATERIAL_NAME="__DEFAULT";var Vr=new V,Gr=new Ni,Pi=new V,Nn=class extends bi{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Me,this.projectionMatrix=new Me,this.projectionMatrixInverse=new Me,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Vr,Gr,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let n=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Vr,Gr,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vr,Gr,Pi.set(1,1,1)).invert(),n}clone(){return new this.constructor().copy(this)}},cn=new V,Ch=new gt,Rh=new gt,Oe=class extends Nn{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ea*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Yo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ea*2*Math.atan(Math.tan(Yo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){cn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(cn.x,cn.y).multiplyScalar(-t/cn.z),cn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(cn.x,cn.y).multiplyScalar(-t/cn.z)}getViewSize(t,e){return this.getViewBounds(t,Ch,Rh),e.subVectors(Rh,Ch)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Yo*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var pi=class extends Nn{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Fn=class extends we{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var jn=-90,Qn=1,ls=class extends bi{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Oe(jn,Qn,t,e);n.layers=this.layers,this.add(n);let r=new Oe(jn,Qn,t,e);r.layers=this.layers,this.add(r);let a=new Oe(jn,Qn,t,e);a.layers=this.layers,this.add(a);let o=new Oe(jn,Qn,t,e);o.layers=this.layers,this.add(o);let l=new Oe(jn,Qn,t,e);l.layers=this.layers,this.add(l);let c=new Oe(jn,Qn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),u=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,n),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,f,g),t.xr.enabled=u,i.texture.needsPMREMUpdate=!0}},Ma=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var jl="\\[\\]\\.:\\/",Rf=new RegExp("["+jl+"]","g"),Ql="[^"+jl+"]",Pf="[^"+jl.replace("\\.","")+"]",Lf=/((?:WC+[\/:])*)/.source.replace("WC",Ql),If=/(WCOD+)?/.source.replace("WCOD",Pf),Df=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ql),Nf=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ql),Ff=new RegExp("^"+Lf+If+Df+Nf+"$"),Uf=["material","materials","bones","map"],Hr=["__proto__","constructor","prototype"],Ml=class{constructor(t,e,i){let n=i||ge.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ge=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rf,"")}static parseTrackName(t){let e=Ff.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Uf.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Hr.includes(i)||Hr.includes(e.objectIndex)||Hr.includes(n)||Hr.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ge.Composite=Ml;ge.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ge.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ge.prototype.GetterByBindingType=[ge.prototype._getValue_direct,ge.prototype._getValue_array,ge.prototype._getValue_arrayElement,ge.prototype._getValue_toArray];ge.prototype.SetterByBindingTypeAndVersioning=[[ge.prototype._setValue_direct,ge.prototype._setValue_direct_setNeedsUpdate,ge.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_array,ge.prototype._setValue_array_setNeedsUpdate,ge.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_arrayElement,ge.prototype._setValue_arrayElement_setNeedsUpdate,ge.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ge.prototype._setValue_fromArray,ge.prototype._setValue_fromArray_setNeedsUpdate,ge.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var My=new Float32Array(1);var rc=class rc{constructor(t,e,i,n){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,n){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=n,this}};rc.prototype.isMatrix2=!0;var Sl=rc;function tc(s,t,e,i){let n=Of(i);switch(e){case zl:return s*t;case Gl:return s*t/n.components*n.byteLength;case Ca:return s*t/n.components*n.byteLength;case xn:return s*t*2/n.components*n.byteLength;case Ra:return s*t*2/n.components*n.byteLength;case Vl:return s*t*3/n.components*n.byteLength;case Ve:return s*t*4/n.components*n.byteLength;case Pa:return s*t*4/n.components*n.byteLength;case Xs:case Ys:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case $s:case Zs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Na:return Math.max(s,16)*Math.max(t,8)/4;case La:case Da:return Math.max(s,8)*Math.max(t,8)/2;case Fa:case Ua:case Ba:case ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Oa:case Ks:case za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ga:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ha:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Wa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case qa:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Xa:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Ya:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $a:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Za:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ka:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ja:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case ja:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Qa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case to:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case eo:case io:case no:return Math.ceil(s/4)*Math.ceil(t/4)*16;case so:case ro:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Js:case ao:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Of(s){switch(s){case ze:case Ul:return{byteLength:1,components:1};case us:case Ol:case Qe:return{byteLength:2,components:1};case Aa:case Ea:return{byteLength:2,components:4};case Ai:case Ta:case ei:return{byteLength:4,components:1};case Bl:case kl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Fu(){let s=null,t=!1,e=null,i=null;function n(r,a){i=s.requestAnimationFrame(n),e(r,a)}return{start:function(){t!==!0&&e!==null&&s!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s!==null&&s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function kf(s){let t=new WeakMap;function e(l,c){let h=l.array,d=l.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(c,g),s.bufferData(c,h,d),l.onUploadCallback();let u;if(h instanceof Float32Array)u=s.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)u=s.HALF_FLOAT;else if(h instanceof Uint16Array)u=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)u=s.SHORT;else if(h instanceof Uint32Array)u=s.UNSIGNED_INT;else if(h instanceof Int32Array)u=s.INT;else if(h instanceof Int8Array)u=s.BYTE;else if(h instanceof Uint8Array)u=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)u=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:u,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:f}}function i(l,c,h){let d=c.array,f=c.updateRanges;if(s.bindBuffer(h,l),f.length===0)s.bufferSubData(h,0,d);else{f.sort(n);let g=0;for(let u=1;u<f.length;u++){let x=f[g],p=f[u];p.start<=x.start+x.count+1?x.count=Math.max(x.count,p.start+p.count-x.start):(++g,f[g]=p)}f.length=g+1;for(let u=0,x=f.length;u<x;u++){let p=f[u];s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(s.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var zf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vf=`#ifdef USE_ALPHAHASH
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
#endif`,Gf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,qf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Xf=`#ifdef USE_AOMAP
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
#endif`,Yf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,$f=`#ifdef USE_BATCHING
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
#endif`,Zf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Kf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Jf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,jf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Qf=`#ifdef USE_IRIDESCENCE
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
#endif`,tp=`#ifdef USE_BUMPMAP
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
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ip=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,np=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,op=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,lp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,cp=`#define PI 3.141592653589793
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
} // validated`,hp=`vec3 transformedNormal = objectNormal;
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
#endif`,up=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,pp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mp="gl_FragColor = linearToOutputTexel( gl_FragColor );",gp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vp=`#ifdef USE_ENVMAP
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
#endif`,xp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Mp=`#ifdef USE_ENVMAP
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
#endif`,Sp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ap=`#ifdef USE_GRADIENTMAP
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
}`,Ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Rp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Lp=`#ifdef USE_ANISOTROPY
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
#endif`,Ip=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Np=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Up=`PhysicalMaterial material;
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
#endif`,Op=`uniform sampler2D dfgLUT;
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
}`,Bp=`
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
#endif`,kp=`#if defined( RE_IndirectDiffuse )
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
#endif`,zp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vp=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Gp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Xp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$p=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Zp=`#if defined( USE_POINTS_UV )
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
#endif`,Kp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Jp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qp=`#if defined( USE_MORPHCOLORS )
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
#endif`,tm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,em=`#ifdef USE_MORPHTARGETS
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
#endif`,im=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,rm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,om=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,lm=`#ifdef USE_NORMALMAP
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
#endif`,cm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,hm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,um=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,dm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,fm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,pm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,vm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ym=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wm=`float getShadowMask() {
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
}`,Tm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Em=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cm=`#ifdef USE_SKINNING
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
#endif`,Rm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Im=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Dm=`#ifdef USE_TRANSMISSION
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
#endif`,Nm=`#ifdef USE_TRANSMISSION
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
#endif`,Fm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Um=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Om=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,km=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zm=`uniform sampler2D t2D;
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
}`,Vm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Gm=`uniform float backgroundBlurriness;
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qm=`#include <common>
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
}`,Xm=`#if DEPTH_PACKING == 3200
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
}`,Ym=`#define DISTANCE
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
}`,$m=`#define DISTANCE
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
}`,Zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Km=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jm=`uniform float scale;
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#include <common>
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
}`,t0=`uniform vec3 diffuse;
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
}`,e0=`#define LAMBERT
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
}`,i0=`#define LAMBERT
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
}`,n0=`#define MATCAP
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
}`,s0=`#define MATCAP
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
}`,r0=`#define NORMAL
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
}`,a0=`#define NORMAL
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
}`,o0=`#define PHONG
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
}`,l0=`#define PHONG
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
}`,c0=`#define STANDARD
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
}`,h0=`#define STANDARD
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
}`,u0=`#define TOON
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
}`,d0=`#define TOON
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
}`,f0=`uniform float size;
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
}`,p0=`uniform vec3 diffuse;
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
}`,m0=`#include <common>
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
}`,g0=`uniform vec3 color;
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
}`,v0=`uniform float rotation;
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
}`,x0=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:zf,alphahash_pars_fragment:Vf,alphamap_fragment:Gf,alphamap_pars_fragment:Hf,alphatest_fragment:Wf,alphatest_pars_fragment:qf,aomap_fragment:Xf,aomap_pars_fragment:Yf,batching_pars_vertex:$f,batching_vertex:Zf,begin_vertex:Kf,beginnormal_vertex:Jf,bsdfs:jf,iridescence_fragment:Qf,bumpmap_pars_fragment:tp,clipping_planes_fragment:ep,clipping_planes_pars_fragment:ip,clipping_planes_pars_vertex:np,clipping_planes_vertex:sp,color_fragment:rp,color_pars_fragment:ap,color_pars_vertex:op,color_vertex:lp,common:cp,defaultnormal_vertex:hp,displacementmap_pars_vertex:up,displacementmap_vertex:dp,emissivemap_fragment:fp,emissivemap_pars_fragment:pp,colorspace_fragment:mp,colorspace_pars_fragment:gp,envmap_fragment:vp,envmap_common_pars_fragment:xp,envmap_pars_fragment:yp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Lp,envmap_vertex:Mp,fog_vertex:Sp,fog_pars_vertex:bp,fog_fragment:wp,fog_pars_fragment:Tp,gradientmap_pars_fragment:Ap,lightmap_pars_fragment:Ep,lights_lambert_fragment:Cp,lights_lambert_pars_fragment:Rp,lights_pars_begin:Pp,lights_toon_fragment:Ip,lights_toon_pars_fragment:Dp,lights_phong_fragment:Np,lights_phong_pars_fragment:Fp,lights_physical_fragment:Up,lights_physical_pars_fragment:Op,lights_fragment_begin:Bp,lights_fragment_maps:kp,lights_fragment_end:zp,lightprobes_pars_fragment:Vp,logdepthbuf_fragment:Gp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Wp,logdepthbuf_vertex:qp,map_fragment:Xp,map_pars_fragment:Yp,map_particle_fragment:$p,map_particle_pars_fragment:Zp,metalnessmap_fragment:Kp,metalnessmap_pars_fragment:Jp,morphinstance_vertex:jp,morphcolor_vertex:Qp,morphnormal_vertex:tm,morphtarget_pars_vertex:em,morphtarget_vertex:im,normal_fragment_begin:nm,normal_fragment_maps:sm,normal_pars_fragment:rm,normal_pars_vertex:am,normal_vertex:om,normalmap_pars_fragment:lm,clearcoat_normal_fragment_begin:cm,clearcoat_normal_fragment_maps:hm,clearcoat_pars_fragment:um,iridescence_pars_fragment:dm,opaque_fragment:fm,packing:pm,premultiplied_alpha_fragment:mm,project_vertex:gm,dithering_fragment:vm,dithering_pars_fragment:xm,roughnessmap_fragment:ym,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:Mm,shadowmap_pars_vertex:Sm,shadowmap_vertex:bm,shadowmask_pars_fragment:wm,skinbase_vertex:Tm,skinning_pars_vertex:Am,skinning_vertex:Em,skinnormal_vertex:Cm,specularmap_fragment:Rm,specularmap_pars_fragment:Pm,tonemapping_fragment:Lm,tonemapping_pars_fragment:Im,transmission_fragment:Dm,transmission_pars_fragment:Nm,uv_pars_fragment:Fm,uv_pars_vertex:Um,uv_vertex:Om,worldpos_vertex:Bm,background_vert:km,background_frag:zm,backgroundCube_vert:Vm,backgroundCube_frag:Gm,cube_vert:Hm,cube_frag:Wm,depth_vert:qm,depth_frag:Xm,distance_vert:Ym,distance_frag:$m,equirect_vert:Zm,equirect_frag:Km,linedashed_vert:Jm,linedashed_frag:jm,meshbasic_vert:Qm,meshbasic_frag:t0,meshlambert_vert:e0,meshlambert_frag:i0,meshmatcap_vert:n0,meshmatcap_frag:s0,meshnormal_vert:r0,meshnormal_frag:a0,meshphong_vert:o0,meshphong_frag:l0,meshphysical_vert:c0,meshphysical_frag:h0,meshtoon_vert:u0,meshtoon_frag:d0,points_vert:f0,points_frag:p0,shadow_vert:m0,shadow_frag:g0,sprite_vert:v0,sprite_frag:x0},er=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new Os(n),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new os(5,5,5),r=new pe({name:"CubemapFromEquirect",uniforms:Bn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ke,blending:Ti});r.uniforms.tEquirect.value=e;let a=new ye(n,r),o=e.minFilter;return e.minFilter===Ke&&(e.minFilter=xe),new ls(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},ho=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new ls(1,10,null),this._boxMesh=new ye(new os(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===tn||t.mapping===vn?(this._cubemapMaterial===null&&(this._cubemapMaterial=mu(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pu(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let n=this._boxMesh,r=this._cubeCamera;n.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,n),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mu(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pu(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function uo(s,t,e){return new er(s,{minFilter:Ke,generateMipmaps:t,type:Qe,colorSpace:Ji,depthBuffer:e})}function ps(s,t,e){return new pe({name:s,uniforms:t,vertexShader:qt.cube_vert,fragmentShader:e,side:ke,blending:Ti,depthTest:!1,depthWrite:!1})}function pu(s){return ps(s+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function mu(s){return ps(s+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var y0=256,gu=256,_0=512,lc=class{constructor(t){this._cubeMapGenerator=new ho(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let n=e*9-1,r=(n<0?Math.max(n+1,0):Math.pow(2,n))/64,a=Math.min(Math.max(oo(6/r),16),y0),o=Math.min(2*a,gu),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=uo(a,!1,!1),i.texture.minFilter=xe);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=M0());let f=this._blurMaterial.uniforms;return f.envMap.value=d.texture,f.falloff.value=-.5/(h*h),f.level.value=Math.log2(d.width/o),f.sourceSize.value=o,f.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,n=t.mapping===tn||t.mapping===vn?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(oo(n),gu),_0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=uo(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function M0(){return ps("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var yt={common:{diffuse:{value:new Qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ft}},envmap:{envMap:{value:null},envMapRotation:{value:new Ft},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ft}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ft}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ft},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ft},normalScale:{value:new gt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ft},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ft}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ft}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ft}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Qt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0},uvTransform:{value:new Ft}},sprite:{diffuse:{value:new Qt(16777215)},opacity:{value:1},center:{value:new gt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ft},alphaMap:{value:null},alphaMapTransform:{value:new Ft},alphaTest:{value:0}}},zi={basic:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},envMapIntensity:{value:1}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Je([yt.common,yt.specularmap,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},specular:{value:new Qt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Je([yt.common,yt.envmap,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.roughnessmap,yt.metalnessmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Je([yt.common,yt.aomap,yt.lightmap,yt.emissivemap,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.gradientmap,yt.fog,yt.lights,{emissive:{value:new Qt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,yt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Je([yt.points,yt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Je([yt.common,yt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Je([yt.common,yt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Je([yt.common,yt.bumpmap,yt.normalmap,yt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Je([yt.sprite,yt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ft},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ft}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distance:{uniforms:Je([yt.common,yt.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distance_vert,fragmentShader:qt.distance_frag},shadow:{uniforms:Je([yt.lights,yt.fog,{color:{value:new Qt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};zi.physical={uniforms:Je([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ft},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ft},clearcoatNormalScale:{value:new gt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ft},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ft},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ft},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ft},sheen:{value:0},sheenColor:{value:new Qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ft},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ft},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ft},transmissionSamplerSize:{value:new gt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ft},attenuationDistance:{value:0},attenuationColor:{value:new Qt(0)},specularColor:{value:new Qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ft},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ft},anisotropyVector:{value:new gt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ft}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var lo={r:0,b:0,g:0},S0=new Me,Uu=new Ft;Uu.set(-1,0,0,0,1,0,0,0,1);function b0(s,t,e,i,n,r){let a=new Qt(0),o=n===!0?0:1,l,c,h=null,d=0,f=null,g=new WeakMap,u=null;function x(A){let b=A.isScene===!0?A.background:null;if(b&&b.isTexture){let v=b.mapping;(v===tn||v===vn||v===Ws||v===qs)&&A.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(A):b=t.get(b)}return b}function p(A){let b=A.background,v=g.get(A);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},g.set(A,v));let S=A.backgroundBlurriness;if(v.texture!==b||v.version!==b.pmremVersion||v.blurriness!==S){let P=b.image;if(!(P&&(b.isCubeTexture===!0?P.length===6&&P.includes(void 0)===!1:P.height>0)))return null;u===null&&(u=new lc(s)),v.renderTarget=u.fromTexture(b,S,v.renderTarget),v.texture!==b&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),b.addEventListener("dispose",v.onTextureDispose),v.texture=b),v.version=b.pmremVersion,v.blurriness=S}return v.renderTarget.texture}function m(A){let b=!1,v=x(A);v===null?T(a,o):v&&v.isColor&&(T(v,1),b=!0);let S=s.xr.getEnvironmentBlendMode();S==="additive"?e.buffers.color.setClear(0,0,0,1,r):S==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(s.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function y(A,b){let v=x(b);v&&v.isCubeTexture?(c===void 0&&(c=new ye(new os(1,1,1),new pe({name:"BackgroundCubeMaterial",uniforms:Bn(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:ke,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,P,C){this.matrixWorld.copyPosition(C.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(S0.makeRotationFromEuler(b.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uu),c.material.toneMapped=Wt.getTransfer(v.colorSpace)!==ce,(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),A.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ye(new Dn(2,2),new pe({name:"BackgroundMaterial",uniforms:Bn(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Wt.getTransfer(v.colorSpace)!==ce,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(l.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),l.layers.enableAll(),A.unshift(l,l.geometry,l.material,0,0,null))}function T(A,b){A.getRGB(lo,Jl(s)),e.buffers.color.setClear(lo.r,lo.g,lo.b,b,r)}function w(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),g=new WeakMap,u!==null&&(u.dispose(),u=null)}return{getClearColor:function(){return a},setClearColor:function(A,b=1){a.set(A),o=b,T(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(A){o=A,T(a,o)},render:m,addToRenderList:y,dispose:w}}function w0(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=f(null),r=n,a=!1;function o(I,z,N,k,q){let O=!1,R=d(I,k,N,z);r!==R&&(r=R,c(r.object)),O=g(I,k,N,q),O&&u(I,k,N,q),q!==null&&t.update(q,s.ELEMENT_ARRAY_BUFFER),(O||a)&&(a=!1,w(I,z,N,k),q!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(q).buffer))}function l(){return s.createVertexArray()}function c(I){return s.bindVertexArray(I)}function h(I){return s.deleteVertexArray(I)}function d(I,z,N,k){let q=k.wireframe===!0,O=i[z.id];O===void 0&&(O={},i[z.id]=O);let R=I.isInstancedMesh===!0?I.id:0,U=O[R];U===void 0&&(U={},O[R]=U);let B=U[N.id];B===void 0&&(B={},U[N.id]=B);let X=B[q];return X===void 0&&(X=f(l()),B[q]=X),X}function f(I){let z=[],N=[],k=[];for(let q=0;q<e;q++)z[q]=0,N[q]=0,k[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:z,enabledAttributes:N,attributeDivisors:k,object:I,attributes:{},index:null}}function g(I,z,N,k){let q=r.attributes,O=z.attributes,R=0,U=N.getAttributes();for(let B in U)if(U[B].location>=0){let Q=q[B],at=O[B];if(at===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(at=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(at=I.instanceColor)),Q===void 0||Q.attribute!==at||at&&Q.data!==at.data)return!0;R++}return r.attributesNum!==R||r.index!==k}function u(I,z,N,k){let q={},O=z.attributes,R=0,U=N.getAttributes();for(let B in U)if(U[B].location>=0){let Q=O[B];Q===void 0&&(B==="instanceMatrix"&&I.instanceMatrix&&(Q=I.instanceMatrix),B==="instanceColor"&&I.instanceColor&&(Q=I.instanceColor));let at={};at.attribute=Q,Q&&Q.data&&(at.data=Q.data),q[B]=at,R++}r.attributes=q,r.attributesNum=R,r.index=k}function x(){let I=r.newAttributes;for(let z=0,N=I.length;z<N;z++)I[z]=0}function p(I){m(I,0)}function m(I,z){let N=r.newAttributes,k=r.enabledAttributes,q=r.attributeDivisors;N[I]=1,k[I]===0&&(s.enableVertexAttribArray(I),k[I]=1),q[I]!==z&&(s.vertexAttribDivisor(I,z),q[I]=z)}function y(){let I=r.newAttributes,z=r.enabledAttributes;for(let N=0,k=z.length;N<k;N++)z[N]!==I[N]&&(s.disableVertexAttribArray(N),z[N]=0)}function T(I,z,N,k,q,O,R){R===!0?s.vertexAttribIPointer(I,z,N,q,O):s.vertexAttribPointer(I,z,N,k,q,O)}function w(I,z,N,k){x();let q=k.attributes,O=N.getAttributes(),R=z.defaultAttributeValues;for(let U in O){let B=O[U];if(B.location>=0){let X=q[U];if(X===void 0&&(U==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),U==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let Q=X.normalized,at=X.itemSize,wt=t.get(X);if(wt===void 0)continue;let $=wt.buffer,nt=wt.type,st=wt.bytesPerElement,ut=nt===s.INT||nt===s.UNSIGNED_INT||X.gpuType===Ta;if(X.isInterleavedBufferAttribute){let ot=X.data,Dt=ot.isInterleavedBuffer===!0?ot.stride:ot.itemSize,he=X.offset;if(ot.isInstancedInterleavedBuffer||ot.isInstancedBufferAttribute){for(let Pt=0;Pt<B.locationSize;Pt++)m(B.location+Pt,ot.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let Pt=0;Pt<B.locationSize;Pt++)p(B.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,$);for(let Pt=0;Pt<B.locationSize;Pt++)T(B.location+Pt,at/B.locationSize,nt,Q,Dt*st,(he+at/B.locationSize*Pt)*st,ut)}else{if(X.isInstancedBufferAttribute){for(let ot=0;ot<B.locationSize;ot++)m(B.location+ot,X.meshPerAttribute);I.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let ot=0;ot<B.locationSize;ot++)p(B.location+ot);s.bindBuffer(s.ARRAY_BUFFER,$);for(let ot=0;ot<B.locationSize;ot++)T(B.location+ot,at/B.locationSize,nt,Q,at*st,at/B.locationSize*ot*st,ut)}}else if(R!==void 0){let Q=R[U];if(Q!==void 0)switch(Q.length){case 2:s.vertexAttrib2fv(B.location,Q);break;case 3:s.vertexAttrib3fv(B.location,Q);break;case 4:s.vertexAttrib4fv(B.location,Q);break;default:s.vertexAttrib1fv(B.location,Q)}}}}y()}function A(){P();for(let I in i){let z=i[I];for(let N in z){let k=z[N];for(let q in k){let O=k[q];for(let R in O)h(O[R].object),delete O[R];delete k[q]}}delete i[I]}}function b(I){if(i[I.id]===void 0)return;let z=i[I.id];for(let N in z){let k=z[N];for(let q in k){let O=k[q];for(let R in O)h(O[R].object),delete O[R];delete k[q]}}delete i[I.id]}function v(I){for(let z in i){let N=i[z];for(let k in N){let q=N[k];if(q[I.id]===void 0)continue;let O=q[I.id];for(let R in O)h(O[R].object),delete O[R];delete q[I.id]}}}function S(I){for(let z in i){let N=i[z],k=I.isInstancedMesh===!0?I.id:0,q=N[k];if(q!==void 0){for(let O in q){let R=q[O];for(let U in R)h(R[U].object),delete R[U];delete q[O]}delete N[k],Object.keys(N).length===0&&delete i[z]}}}function P(){C(),a=!0,r!==n&&(r=n,c(r.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:P,resetDefaultState:C,dispose:A,releaseStatesOfGeometry:b,releaseStatesOfObject:S,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:p,disableUnusedAttributes:y}}function T0(s,t,e){let i;function n(l){i=l}function r(l,c){s.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(s.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let f=0;for(let g=0;g<h;g++)f+=c[g];e.update(f,i,1)}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function A0(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(v){return!(v!==Ve&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let S=v===Qe&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==ze&&v!==ei&&!S&&i.convert(v)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(kt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),u=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=s.getParameter(s.MAX_TEXTURE_SIZE),p=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),m=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),T=s.getParameter(s.MAX_VARYING_VECTORS),w=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),A=s.getParameter(s.MAX_SAMPLES),b=s.getParameter(s.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:u,maxTextureSize:x,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:T,maxFragmentUniforms:w,maxSamples:A,samples:b}}function E0(s){let t=this,e=null,i=0,n=!1,r=!1,a=new Si,o=new Ft,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let g=d.length!==0||f||i!==0||n;return n=f,i=d.length,g},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=h(d,f,0)},this.setState=function(d,f,g){let u=d.clippingPlanes,x=d.clipIntersection,p=d.clipShadows,m=s.get(d);if(!n||u===null||u.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,T=y*4,w=m.clippingState||null;l.value=w,w=h(u,f,T,g);for(let A=0;A!==T;++A)w[A]=e[A];m.clippingState=w,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,f,g,u){let x=d!==null?d.length:0,p=null;if(x!==0){if(p=l.value,u!==!0||p===null){let m=g+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,w=g;T!==x;++T,w+=4)a.copy(d[T]).applyMatrix4(y,o),a.normal.toArray(p,w),p[w+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,p}}var vu=256,C0=3,R0=20,Ou=256,Bu=16,P0=3,L0=new V,I0=new Qt,fo=class s{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new ho(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,n=100,r={}){let{size:a=256,position:o=L0}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,f=l.autoClearColor,g=l.autoClearDepth,u=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(I0));let p=new ls(i,n,h);return p.position.copy(o),p.update(l,t),l.autoClear=d,l.autoClearColor=f,l.autoClearDepth=g,l.autoClearStencil=u,t.background=x,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(vu,oo(t))}_fromTexture(t,e){t.mapping===tn||t.mapping===vn?this._setSize(t.image.length===0?vu:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=uo(t,!1,!1),i=Math.log2(t)-C0;for(let n=0;n<=i;n++)e.texture.mipmaps.push({width:t>>n,height:t>>n});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=uo(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=D0(),this._integrationMaterial=N0());let e=this._cubeSize,i=t.texture.mipmaps.length-1,n=this._ggxMaterial.uniforms;n.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Bu);for(let a=0;a<=i;a++){let o=s.lodToRoughness(a,i);if(a>i-P0)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Ou*Math.pow(o,4)))+.5:0;n.roughness.value=o,n.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=F0());let i=this._blurMaterial,n=i.uniforms,r=this._sourceTarget;n.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,n.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),n.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function D0(){return ps("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ou}u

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
	`)}function N0(){return ps("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Bu}},`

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
	`)}function F0(){return ps("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${R0}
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
	`)}function U0(s){let t=new WeakMap,e=new WeakMap,i=null;function n(f,g=!1){return f==null?null:g?a(f):r(f)}function r(f){if(f&&f.isTexture){let g=f.mapping;if(g===Ws||g===qs)if(t.has(f)){let u=t.get(f).texture;return o(u,f.mapping)}else{let u=f.image;if(u&&u.height>0){let x=new er(u.height);return x.fromEquirectangularTexture(s,f),t.set(f,x),f.addEventListener("dispose",c),o(x.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let g=f.mapping,u=g===Ws||g===qs,x=g===tn||g===vn;if(u||x){let p=e.get(f),m=p!==void 0?p.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new fo(s)),p=u?i.fromEquirectangular(f,p):i.fromCubemap(f,p),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),p.texture;if(p!==void 0)return p.texture;{let y=f.image;return u&&y&&y.height>0||x&&y&&l(y)?(i===null&&(i=new fo(s)),p=u?i.fromEquirectangular(f):i.fromCubemap(f),p.texture.pmremVersion=f.pmremVersion,e.set(f,p),f.addEventListener("dispose",h),p.texture):null}}}return f}function o(f,g){return g===Ws?f.mapping=tn:g===qs&&(f.mapping=vn),f}function l(f){let g=0,u=6;for(let x=0;x<u;x++)f[x]!==void 0&&g++;return g===u}function c(f){let g=f.target;g.removeEventListener("dispose",c);let u=t.get(g);u!==void 0&&(t.delete(g),u.dispose())}function h(f){let g=f.target;g.removeEventListener("dispose",h);let u=e.get(g);u!==void 0&&(e.delete(g),u.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:d}}function O0(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n=s.getExtension(i);return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&Li("WebGLRenderer: "+i+" extension not supported."),n}}}function B0(s,t,e,i){let n={},r=new WeakMap,a=new FinalizationRegistry(u=>delete n[u]);function o(u){l(u.target)}function l(u){u.index!==null&&t.remove(u.index);for(let p in u.attributes)t.remove(u.attributes[p]);u.removeEventListener("dispose",o),delete n[u.id],a.unregister(u);let x=r.get(u);x&&(t.remove(x),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function c(u,x){return n[x.id]!==void 0||(x.addEventListener("dispose",o),n[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function h(u){let x=u.attributes;for(let p in x)t.update(x[p],s.ARRAY_BUFFER)}function d(u){let x=u.index,p=u.attributes.position,m=0;if(p===void 0)return;let y=x!==null?x.count:p.count-1,T=p.count>=65535?Fs:Ns,w=new T(Math.ceil(y/3)*6,1),A=w.array;if(x!==null){let v=x.array;m=x.version;for(let S=0,P=0;S<y;S+=3){let C=v[S+0],I=v[S+1],z=v[S+2];A[P++]=C,A[P++]=I,A[P++]=I,A[P++]=z,A[P++]=z,A[P++]=C}}else{m=p.version;for(let v=0,S=0;v<y;v+=3){let P=v+0,C=v+1,I=v+2;A[S++]=P,A[S++]=C,A[S++]=C,A[S++]=I,A[S++]=I,A[S++]=P}}w.version=m;let b=r.get(u);b&&t.remove(b),r.set(u,w)}function f(u){let x=r.get(u);if(x){let p=u.index;p!==null&&x.version<p.version&&d(u)}else d(u);return r.get(u)}function g(){for(let u in n){let x=n[u].deref();x!==void 0&&l(x)}}return{get:c,update:h,getWireframeAttribute:f,dispose:g}}function k0(s,t,e){let i;function n(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){s.drawElements(i,f,r,d*a),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,r,d*a,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,g);let x=0;for(let p=0;p<g;p++)x+=f[p];e.update(x,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function z0(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function V0(s,t,e){let i=new WeakMap,n=new Lt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0,f=i.get(o);if(f===void 0||f.count!==d){let P=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",P)};f!==void 0&&f.texture.dispose();let g=o.morphAttributes.position!==void 0,u=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],T=0;g===!0&&(T=1),u===!0&&(T=2),x===!0&&(T=3);let w=o.attributes.position.count*T,A=1;w>t.maxTextureSize&&(A=Math.ceil(w/t.maxTextureSize),w=t.maxTextureSize);let b=new Float32Array(w*A*4*d),v=new Ls(b,w,A,d);v.type=ei,v.needsUpdate=!0;let S=T*4;for(let C=0;C<d;C++){let I=p[C],z=m[C],N=y[C],k=w*A*4*C;for(let q=0;q<I.count;q++){let O=q*S;g===!0&&(n.fromBufferAttribute(I,q),b[k+O+0]=n.x,b[k+O+1]=n.y,b[k+O+2]=n.z,b[k+O+3]=0),u===!0&&(n.fromBufferAttribute(z,q),b[k+O+4]=n.x,b[k+O+5]=n.y,b[k+O+6]=n.z,b[k+O+7]=0),x===!0&&(n.fromBufferAttribute(N,q),b[k+O+8]=n.x,b[k+O+9]=n.y,b[k+O+10]=n.z,b[k+O+11]=N.itemSize===4?n.w:1)}}f={count:d,texture:v,size:new gt(w,A)},i.set(o,f),o.addEventListener("dispose",P)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let g=0;for(let x=0;x<c.length;x++)g+=c[x];let u=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",u),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",f.size)}return{update:r}}function G0(s,t,e,i,n){let r=new WeakMap;function a(c){let h=n.render.frame,d=c.geometry,f=t.get(c,d);if(r.get(f)!==h&&(t.update(f),r.set(f,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let g=c.skeleton;r.get(g)!==h&&(g.update(),r.set(g,h))}return f}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var H0={[El]:"LINEAR_TONE_MAPPING",[Cl]:"REINHARD_TONE_MAPPING",[Rl]:"CINEON_TONE_MAPPING",[Pl]:"ACES_FILMIC_TONE_MAPPING",[Il]:"AGX_TONE_MAPPING",[Dl]:"NEUTRAL_TONE_MAPPING",[Ll]:"CUSTOM_TONE_MAPPING"};function W0(s,t,e,i,n,r){let a=new Re(t,e,{type:s,depthBuffer:n,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new we;h.setAttribute("position",new di([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new di([0,2,0,0,2,0],2));let d=new la({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new ye(h,d),g=new pi(-1,1,1,-1,0,1),u=null,x=null,p=!1,m,y=null,T=[],w=!1,A=performance.now();this.setSize=function(b,v){a.setSize(b,v),o!==null&&o.setSize(b,v),l!==null&&l.setSize(b,v);for(let S=0;S<T.length;S++){let P=T[S];P.setSize&&P.setSize(b,v)}},this.setEffects=function(b){T=b,w=T.length>0&&T[0].isRenderPass===!0;let v=a.width,S=a.height;T.length>0&&o===null&&(o=new Re(v,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}),l=new Re(v,S,{type:Qe,depthBuffer:!1,stencilBuffer:!1}));let P=n===!0&&T.some(C=>C.needsDepthTexture===!0);P!==(a.depthTexture!==null)&&(P===!0&&c===null&&(c=new ji(v,S),r===!0&&(c.format=Bi,c.type=On)),a.dispose(),a.depthTexture=P?c:null,a.resolveDepthBuffer=P,a.storeMultisampledDepthBuffer=P);for(let C=0;C<T.length;C++){let I=T[C];I.setSize&&I.setSize(v,S),P&&I.needsDepthTexture===!0&&I.setDepthTexture&&I.setDepthTexture(c)}},this.begin=function(b,v){if(p||b.toneMapping===Oi&&T.length===0)return!1;if(y=v,v!==null){let S=v.width,P=v.height;(a.width!==S||a.height!==P)&&this.setSize(S,P)}return w===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Oi,!0},this.hasRenderPass=function(){return w},this.end=function(b){b.toneMapping=m,p=!0;let v=performance.now(),S=(v-A)/1e3;A=v;let P=a,C=o;for(let I=0;I<T.length;I++){let z=T[I];z.enabled!==!1&&(z.render(b,C,P,S),z.needsSwap!==!1&&(P=C,C=C===o?l:o))}if(u!==b.outputColorSpace||x!==b.toneMapping){u=b.outputColorSpace,x=b.toneMapping,d.defines={},Wt.getTransfer(u)===ce&&(d.defines.SRGB_TRANSFER="");let I=H0[x];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=P.texture,b.setRenderTarget(y),b.render(f,g),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var ku=new Be,zu=new ji(1,1),Vu=new Bs(1),Gu=new Ls,Hu=new sa,Wu=new Os,xu=[],yu=[],_u=new Float32Array(16),Mu=new Float32Array(9),Su=new Float32Array(4);function ms(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=xu[n];if(r===void 0&&(r=new Float32Array(n),xu[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function Le(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Ie(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function po(s,t){let e=yu[t];e===void 0&&(e=new Int32Array(t),yu[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function q0(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function X0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2fv(this.addr,t),Ie(e,t)}}function Y0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;s.uniform3fv(this.addr,t),Ie(e,t)}}function $0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4fv(this.addr,t),Ie(e,t)}}function Z0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Su.set(i),s.uniformMatrix2fv(this.addr,!1,Su),Ie(e,i)}}function K0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;Mu.set(i),s.uniformMatrix3fv(this.addr,!1,Mu),Ie(e,i)}}function J0(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(Le(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Le(e,i))return;_u.set(i),s.uniformMatrix4fv(this.addr,!1,_u),Ie(e,i)}}function j0(s,t){let e=this.cache;t=Number(t),e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Q0(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2iv(this.addr,t),Ie(e,t)}}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3iv(this.addr,t),Ie(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4iv(this.addr,t),Ie(e,t)}}function ig(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;s.uniform2uiv(this.addr,t),Ie(e,t)}}function sg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;s.uniform3uiv(this.addr,t),Ie(e,t)}}function rg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;s.uniform4uiv(this.addr,t),Ie(e,t)}}function mo(s){return s.version===0&&(s.compareFunction=Xl,s.needsUpdate=!0),s}function ag(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?r=mo(zu):r=ku,e.setTexture2D(t||r,n)}function og(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Hu,n)}function lg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_CUBE_SHADOW?r=mo(Vu):r=Wu,e.setTextureCube(t||r,n)}function cg(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Gu,n)}function hg(s){switch(s){case 5126:return q0;case 35664:return X0;case 35665:return Y0;case 35666:return $0;case 35674:return Z0;case 35675:return K0;case 35676:return J0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ig;case 36294:return ng;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return ag;case 35679:case 36299:case 36307:return og;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}function ug(s,t){s.uniform1fv(this.addr,t)}function dg(s,t){let e=ms(t,this.size,2);s.uniform2fv(this.addr,e)}function fg(s,t){let e=ms(t,this.size,3);s.uniform3fv(this.addr,e)}function pg(s,t){let e=ms(t,this.size,4);s.uniform4fv(this.addr,e)}function mg(s,t){let e=ms(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function gg(s,t){let e=ms(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function vg(s,t){let e=ms(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function xg(s,t){s.uniform1iv(this.addr,t)}function yg(s,t){s.uniform2iv(this.addr,t)}function _g(s,t){s.uniform3iv(this.addr,t)}function Mg(s,t){s.uniform4iv(this.addr,t)}function Sg(s,t){s.uniform1uiv(this.addr,t)}function bg(s,t){s.uniform2uiv(this.addr,t)}function wg(s,t){s.uniform3uiv(this.addr,t)}function Tg(s,t){s.uniform4uiv(this.addr,t)}function Ag(s,t,e){let i=this.cache,n=t.length,r=po(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));let a;this.type===s.SAMPLER_2D_SHADOW?a=mo(zu):a=ku;for(let o=0;o!==n;++o)e.setTexture2D(t[o]||a,r[o])}function Eg(s,t,e){let i=this.cache,n=t.length,r=po(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||Hu,r[a])}function Cg(s,t,e){let i=this.cache,n=t.length,r=po(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));let a;this.type===s.SAMPLER_CUBE_SHADOW?a=mo(Vu):a=Wu;for(let o=0;o!==n;++o)e.setTextureCube(t[o]||a,r[o])}function Rg(s,t,e){let i=this.cache,n=t.length,r=po(e,n);Le(i,r)||(s.uniform1iv(this.addr,r),Ie(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Gu,r[a])}function Pg(s){switch(s){case 5126:return ug;case 35664:return dg;case 35665:return fg;case 35666:return pg;case 35674:return mg;case 35675:return gg;case 35676:return vg;case 5124:case 35670:return xg;case 35667:case 35671:return yg;case 35668:case 35672:return _g;case 35669:case 35673:return Mg;case 5125:return Sg;case 36294:return bg;case 36295:return wg;case 36296:return Tg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ag;case 35679:case 36299:case 36307:return Eg;case 35680:case 36300:case 36308:case 36293:return Cg;case 36289:case 36303:case 36311:case 36292:return Rg}}var cc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=hg(e.type)}},hc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Pg(e.type)}},uc=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},ac=/(\w+)(\])?(\[|\.)?/g;function bu(s,t){s.seq.push(t),s.map[t.id]=t}function Lg(s,t,e){let i=s.name,n=i.length;for(ac.lastIndex=0;;){let r=ac.exec(i),a=ac.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){bu(e,c===void 0?new cc(o,s,t):new hc(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new uc(o),bu(e,d)),e=d}}}var ds=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Lg(o,l,this)}let n=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?n.push(a):r.push(a);n.length>0&&(this.seq=n.concat(r))}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function wu(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Ig=37297,Dg=0;function Ng(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Tu=new Ft;function Fg(s){Wt._getMatrix(Tu,Wt.workingColorSpace,s);let t=`mat3( ${Tu.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(s)){case Cs:return[t,"LinearTransferOETF"];case ce:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Au(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),r=(s.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Ng(s.getShaderSource(t),o)}else return r}function Ug(s,t){let e=Fg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Og={[El]:"Linear",[Cl]:"Reinhard",[Rl]:"Cineon",[Pl]:"ACESFilmic",[Il]:"AgX",[Dl]:"Neutral",[Ll]:"Custom"};function Bg(s,t){let e=Og[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+s+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var co=new V;function kg(){Wt.getLuminanceCoefficients(co);let s=co.x.toFixed(4),t=co.y.toFixed(4),e=co.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(tr).join(`
`)}function Vg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Gg(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function tr(s){return s!==""}function Eu(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Cu(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dc(s){return s.replace(Hg,Wg)}function Wg(s,t){let e=qt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return dc(e)}var qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ru(s){return s.replace(qg,Xg)}function Xg(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Pu(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}var Yg={[Vs]:"SHADOWMAP_TYPE_PCF",[cs]:"SHADOWMAP_TYPE_VSM"};function $g(s){return Yg[s.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zg={[vn]:"ENVMAP_MODE_REFRACTION"};function Kg(s){return s.envMap===!1?"ENVMAP_MODE_REFLECTION":Zg[s.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jg={[Al]:"ENVMAP_BLENDING_MULTIPLY",[$h]:"ENVMAP_BLENDING_MIX",[Zh]:"ENVMAP_BLENDING_ADD"};function jg(s){return s.envMap===!1?"ENVMAP_BLENDING_NONE":Jg[s.combine]||"ENVMAP_BLENDING_NONE"}function Qg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=$g(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Kg(e),d=jg(e),f=zg(e),g=Vg(r),u=n.createProgram(),x,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(tr).join(`
`),p.length>0&&(p+=`
`)):(x=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(tr).join(`
`),p=[Pu(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Oi?"#define TONE_MAPPING":"",e.toneMapping!==Oi?qt.tonemapping_pars_fragment:"",e.toneMapping!==Oi?Bg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),kg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(tr).join(`
`)),a=dc(a),a=Eu(a,e),a=Cu(a,e),o=dc(o),o=Eu(o,e),o=Cu(o,e),a=Ru(a),o=Ru(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===$l?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===$l?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+x+a,T=m+p+o,w=wu(n,n.VERTEX_SHADER,y),A=wu(n,n.FRAGMENT_SHADER,T);n.attachShader(u,w),n.attachShader(u,A),e.index0AttributeName!==void 0?n.bindAttribLocation(u,0,e.index0AttributeName):e.hasPositionAttribute===!0&&n.bindAttribLocation(u,0,"position"),n.linkProgram(u);function b(C){if(s.debug.checkShaderErrors){let I=n.getProgramInfoLog(u)||"",z=n.getShaderInfoLog(w)||"",N=n.getShaderInfoLog(A)||"",k=I.trim(),q=z.trim(),O=N.trim(),R=!0,U=!0;if(n.getProgramParameter(u,n.LINK_STATUS)===!1)if(R=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,u,w,A);else{let B=Au(n,w,"vertex"),X=Au(n,A,"fragment");Ot("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(u,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+k+`
`+B+`
`+X)}else k!==""?kt("WebGLProgram: Program Info Log:",k):(q===""||O==="")&&(U=!1);U&&(C.diagnostics={runnable:R,programLog:k,vertexShader:{log:q,prefix:x},fragmentShader:{log:O,prefix:p}})}n.deleteShader(w),n.deleteShader(A),v=new ds(n,u),S=Gg(n,u)}let v;this.getUniforms=function(){return v===void 0&&b(this),v};let S;this.getAttributes=function(){return S===void 0&&b(this),S};let P=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=n.getProgramParameter(u,Ig)),P},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(u),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Dg++,this.cacheKey=t,this.usedTimes=1,this.program=u,this.vertexShader=w,this.fragmentShader=A,this}var tv=0,fc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let n=this._getShaderCacheForMaterial(t);return n.has(e)===!1&&(n.add(e),e.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new pc(t),e.set(t,i)),i}},pc=class{constructor(t){this.id=tv++,this.code=t,this.usedTimes=0}};function ev(s){return s===xn||s===Ks||s===Js}function iv(s,t,e,i,n,r){let a=new Is,o=new fc,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(v){return l.add(v),v===0?"uv":`uv${v}`}function u(v,S,P,C,I,z){let N=C.fog,k=I.geometry,q=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?C.environment:null,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,R=t.get(v.envMap||q,O),U=f[v.type],B=i.precision;v.precision!==null&&(B=i.getMaxPrecision(v.precision),B!==v.precision&&kt("WebGLProgram.getParameters:",v.precision,"not supported, using",B,"instead."));let X=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Q=X!==void 0?X.length:0,at=0;k.morphAttributes.position!==void 0&&(at=1),k.morphAttributes.normal!==void 0&&(at=2),k.morphAttributes.color!==void 0&&(at=3);let wt,$,nt,st;if(U){let xt=zi[U];wt=xt.vertexShader,$=xt.fragmentShader}else{wt=v.vertexShader,$=v.fragmentShader;let xt=o.getVertexShaderStage(v),Ht=o.getFragmentShaderStage(v);o.update(v,xt,Ht),nt=xt.id,st=Ht.id}let ut=s.getRenderTarget(),ot=s.state.buffers.depth.getReversed(),Dt=I.isInstancedMesh===!0,he=I.isBatchedMesh===!0,Pt=!!v.map,Mt=!!v.matcap,Vt=!!R,Et=Vt&&R.isPMREMTexture===!0,de=!!v.aoMap,$t=!!v.lightMap,oe=!!v.bumpMap&&v.wireframe===!1,Zt=!!v.normalMap,_e=!!v.displacementMap,ve=!!v.emissiveMap,De=!!v.metalnessMap,Ne=!!v.roughnessMap,He=v.anisotropy>0,F=v.clearcoat>0,We=v.diffuseRoughness>0,le=v.dispersion>0,se=v.retroreflectivity>0,lt=v.iridescence>0,Se=v.sheen>0,Nt=v.transmission>0,zt=He&&!!v.anisotropyMap,E=F&&!!v.clearcoatMap,_=F&&!!v.clearcoatNormalMap,G=F&&!!v.clearcoatRoughnessMap,tt=We&&!!v.diffuseRoughnessMap,j=lt&&!!v.iridescenceMap,ct=lt&&!!v.iridescenceThicknessMap,dt=Se&&!!v.sheenColorMap,K=Se&&!!v.sheenRoughnessMap,J=!!v.specularMap,ht=!!v.specularColorMap,bt=!!v.specularIntensityMap,L=Nt&&!!v.transmissionMap,Z=Nt&&!!v.thicknessMap,et=!!v.gradientMap,rt=!!v.alphaMap,mt=v.alphaTest>0,vt=!!v.alphaHash,Ut=!!v.extensions,it=Oi;v.toneMapped&&(ut===null||ut.isXRRenderTarget===!0)&&(it=s.toneMapping);let Gt=Et?R.isCompressedCubeTexture?R.image[0].mipmaps:R.mipmaps:null,Rt={shaderID:U,shaderType:v.type,shaderName:v.name,vertexShader:wt,fragmentShader:$,defines:v.defines,customVertexShaderID:nt,customFragmentShaderID:st,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:B,batching:he,batchingColor:he&&I._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&I.instanceColor!==null,instancingMorph:Dt&&I.morphTexture!==null,outputColorSpace:ut===null?s.outputColorSpace:ut.isXRRenderTarget===!0?ut.texture.colorSpace:Wt.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Pt,matcap:Mt,envMap:Vt,envMapMode:Vt&&R.mapping,envMapPMREM:Et,envMapMaxLod:Et?Gt.length-1:null,envMapSize:Et?Gt[0].width:null,aoMap:de,lightMap:$t,bumpMap:oe,normalMap:Zt,displacementMap:_e,emissiveMap:ve,normalMapObjectSpace:Zt&&v.normalMapType===jh,normalMapTangentSpace:Zt&&v.normalMapType===Hl,packedNormalMap:Zt&&v.normalMapType===Hl&&ev(v.normalMap.format),metalnessMap:De,roughnessMap:Ne,anisotropy:He,anisotropyMap:zt,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:_,clearcoatRoughnessMap:G,diffuseRoughness:We,diffuseRoughnessMap:tt,dispersion:le,retroreflection:se,iridescence:lt,iridescenceMap:j,iridescenceThicknessMap:ct,sheen:Se,sheenColorMap:dt,sheenRoughnessMap:K,specularMap:J,specularColorMap:ht,specularIntensityMap:bt,transmission:Nt,transmissionMap:L,thicknessMap:Z,gradientMap:et,opaque:v.transparent===!1&&v.blending===hs&&v.alphaToCoverage===!1,alphaMap:rt,alphaTest:mt,alphaHash:vt,combine:v.combine,mapUv:Pt&&g(v.map.channel),aoMapUv:de&&g(v.aoMap.channel),lightMapUv:$t&&g(v.lightMap.channel),bumpMapUv:oe&&g(v.bumpMap.channel),normalMapUv:Zt&&g(v.normalMap.channel),displacementMapUv:_e&&g(v.displacementMap.channel),emissiveMapUv:ve&&g(v.emissiveMap.channel),metalnessMapUv:De&&g(v.metalnessMap.channel),roughnessMapUv:Ne&&g(v.roughnessMap.channel),anisotropyMapUv:zt&&g(v.anisotropyMap.channel),clearcoatMapUv:E&&g(v.clearcoatMap.channel),clearcoatNormalMapUv:_&&g(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:G&&g(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&g(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&g(v.iridescenceMap.channel),iridescenceThicknessMapUv:ct&&g(v.iridescenceThicknessMap.channel),sheenColorMapUv:dt&&g(v.sheenColorMap.channel),sheenRoughnessMapUv:K&&g(v.sheenRoughnessMap.channel),specularMapUv:J&&g(v.specularMap.channel),specularColorMapUv:ht&&g(v.specularColorMap.channel),specularIntensityMapUv:bt&&g(v.specularIntensityMap.channel),transmissionMapUv:L&&g(v.transmissionMap.channel),thicknessMapUv:Z&&g(v.thicknessMap.channel),alphaMapUv:rt&&g(v.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(Zt||He),vertexNormals:!!k.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!k.attributes.uv&&(Pt||rt),fog:!!N,useFog:v.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||k.attributes.normal===void 0&&Zt===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ot,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:k.attributes.position!==void 0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:Q,morphTextureStride:at,numSunLights:S.sun.length,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numSunLightShadows:S.sunShadowMap.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbeGrids:z.filter(xt=>xt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:s.shadowMap.enabled&&P.length>0,shadowMapType:s.shadowMap.type,toneMapping:it,decodeVideoTexture:Pt&&v.map.isVideoTexture===!0&&Wt.getTransfer(v.map.colorSpace)===ce,decodeVideoTextureEmissive:ve&&v.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(v.emissiveMap.colorSpace)===ce,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===Pe,flipSided:v.side===ke,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Ut&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ut&&v.extensions.multiDraw===!0||he)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Rt.vertexUv1s=l.has(1),Rt.vertexUv2s=l.has(2),Rt.vertexUv3s=l.has(3),l.clear(),Rt}function x(v){let S=[];if(v.shaderID?S.push(v.shaderID):(S.push(v.customVertexShaderID),S.push(v.customFragmentShaderID)),v.defines!==void 0)for(let P in v.defines)S.push(P),S.push(v.defines[P]);return v.isRawShaderMaterial===!1&&(p(S,v),m(S,v)),S.push(v.customProgramCacheKey),S.join()}function p(v,S){v.push(S.precision),v.push(S.outputColorSpace),v.push(S.envMapMode),v.push(S.envMapPMREM),v.push(S.envMapMaxLod),v.push(S.envMapSize),v.push(S.mapUv),v.push(S.alphaMapUv),v.push(S.lightMapUv),v.push(S.aoMapUv),v.push(S.bumpMapUv),v.push(S.normalMapUv),v.push(S.displacementMapUv),v.push(S.emissiveMapUv),v.push(S.metalnessMapUv),v.push(S.roughnessMapUv),v.push(S.anisotropyMapUv),v.push(S.clearcoatMapUv),v.push(S.clearcoatNormalMapUv),v.push(S.clearcoatRoughnessMapUv),v.push(S.diffuseRoughnessMapUv),v.push(S.iridescenceMapUv),v.push(S.iridescenceThicknessMapUv),v.push(S.sheenColorMapUv),v.push(S.sheenRoughnessMapUv),v.push(S.specularMapUv),v.push(S.specularColorMapUv),v.push(S.specularIntensityMapUv),v.push(S.transmissionMapUv),v.push(S.thicknessMapUv),v.push(S.combine),v.push(S.fogExp2),v.push(S.sizeAttenuation),v.push(S.morphTargetsCount),v.push(S.numSunLights),v.push(S.numDirLights),v.push(S.numPointLights),v.push(S.numSpotLights),v.push(S.numSpotLightMaps),v.push(S.numHemiLights),v.push(S.numRectAreaLights),v.push(S.numSunLightShadows),v.push(S.numDirLightShadows),v.push(S.numPointLightShadows),v.push(S.numSpotLightShadows),v.push(S.numSpotLightShadowsWithMaps),v.push(S.numLightProbeGrids),v.push(S.shadowMapType),v.push(S.toneMapping),v.push(S.numClippingPlanes),v.push(S.numClipIntersection),v.push(S.depthPacking)}function m(v,S){a.disableAll(),S.instancing&&a.enable(0),S.instancingColor&&a.enable(1),S.instancingMorph&&a.enable(2),S.matcap&&a.enable(3),S.envMap&&a.enable(4),S.normalMapObjectSpace&&a.enable(5),S.normalMapTangentSpace&&a.enable(6),S.clearcoat&&a.enable(7),S.iridescence&&a.enable(8),S.alphaTest&&a.enable(9),S.vertexColors&&a.enable(10),S.vertexAlphas&&a.enable(11),S.vertexUv1s&&a.enable(12),S.vertexUv2s&&a.enable(13),S.vertexUv3s&&a.enable(14),S.vertexTangents&&a.enable(15),S.anisotropy&&a.enable(16),S.alphaHash&&a.enable(17),S.batching&&a.enable(18),S.dispersion&&a.enable(19),S.retroreflection&&a.enable(24),S.diffuseRoughness&&a.enable(25),S.batchingColor&&a.enable(20),S.gradientMap&&a.enable(21),S.packedNormalMap&&a.enable(22),S.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),S.numLightProbeGrids>0&&a.enable(22),S.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function y(v){let S=f[v.type],P;if(S){let C=zi[S];P=uu.clone(C.uniforms)}else P=v.uniforms;return P}function T(v,S){let P=h.get(S);return P!==void 0?++P.usedTimes:(P=new Qg(s,S,v,n),c.push(P),h.set(S,P)),P}function w(v){if(--v.usedTimes===0){let S=c.indexOf(v);c[S]=c[c.length-1],c.pop(),h.delete(v.cacheKey),v.destroy()}}function A(v){o.remove(v)}function b(){o.dispose()}return{getParameters:u,getProgramCacheKey:x,getUniforms:y,acquireProgram:T,releaseProgram:w,releaseShaderCache:A,programs:c,dispose:b}}function nv(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function sv(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.materialVariant!==t.materialVariant?s.materialVariant-t.materialVariant:s.z!==t.z?s.z-t.z:s.id-t.id}function Lu(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Iu(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f){let g=0;return f.isInstancedMesh&&(g+=2),f.isSkinnedMesh&&(g+=1),g}function o(f,g,u,x,p,m){let y=s[t];return y===void 0?(y={id:f.id,object:f,geometry:g,material:u,materialVariant:a(f),groupOrder:x,renderOrder:f.renderOrder,z:p,group:m},s[t]=y):(y.id=f.id,y.object=f,y.geometry=g,y.material=u,y.materialVariant=a(f),y.groupOrder=x,y.renderOrder=f.renderOrder,y.z=p,y.group=m),t++,y}function l(f,g,u,x,p,m,y){y.reversedDepth===!0&&(p=-p);let T=o(f,g,u,x,p,m);u.transmission>0?i.push(T):u.transparent===!0?n.push(T):e.push(T)}function c(f,g,u,x,p,m){let y=o(f,g,u,x,p,m);u.transmission>0?i.unshift(y):u.transparent===!0?n.unshift(y):e.unshift(y)}function h(f,g){e.length>1&&e.sort(f||sv),i.length>1&&i.sort(g||Lu),n.length>1&&n.sort(g||Lu)}function d(){for(let f=t,g=s.length;f<g;f++){let u=s[f];if(u.id===null)break;u.id=null,u.object=null,u.geometry=null,u.material=null,u.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:l,unshift:c,finish:d,sort:h}}function rv(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Iu,s.set(i,[a])):n>=r.length?(a=new Iu,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function av(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new V,color:new Qt};break;case"SpotLight":e={position:new V,direction:new V,color:new Qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new V,color:new Qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new V,skyColor:new Qt,groundColor:new Qt};break;case"RectAreaLight":e={color:new Qt,position:new V,halfWidth:new V,halfHeight:new V};break}return s[t.id]=e,e}}}function ov(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new gt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var lv=0;function cv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function hv(s){let t=new av,e=ov(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},n=new V,r=new Me,a=new Me;function o(c){let h=0,d=0,f=0,g=0,u=0,x=0,p=0,m=0,y=0,T=0,w=0,A=0,b=0,v=0,S=0,P=0;c.sort(cv);for(let I=0,z=c.length;I<z;I++){let N=c[I],k=N.color,q=N.intensity,O=N.distance,R=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===xn?R=N.shadow.map.texture:R=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=k.r*q,d+=k.g*q,f+=k.b*q;else if(N.isSunLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,X=e.get(N);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize.copy(B.mapSize).multiply(B.getFrameExtents()),i.sunShadow[u]=X,i.sunShadowMap[u]=R;let Q=B.getViewportCount();for(let at=0;at<Q;at++)i.sunShadowMatrix[x+at]=B.getMatrix(at),i.sunShadowCascade[x+at]=B._cascadeData[at];x+=Q,u++}i.sun[g]=U,g++}else if(N.isDirectionalLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let B=N.shadow,X=e.get(N);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.directionalShadow[p]=X,i.directionalShadowMap[p]=R,i.directionalShadowMatrix[p]=N.shadow.matrix,A++}i.directional[p]=U,p++}else if(N.isSpotLight){let U=t.get(N);U.position.setFromMatrixPosition(N.matrixWorld),U.color.copy(k).multiplyScalar(q),U.distance=O,U.coneCos=Math.cos(N.angle),U.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),U.decay=N.decay,i.spot[y]=U;let B=N.shadow;if(N.map&&(i.spotLightMap[S]=N.map,S++,B.updateMatrices(N),N.castShadow&&P++),i.spotLightMatrix[y]=B.matrix,N.castShadow){let X=e.get(N);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=R,v++}y++}else if(N.isRectAreaLight){let U=t.get(N);U.color.copy(k).multiplyScalar(q),U.halfWidth.set(N.width*.5,0,0),U.halfHeight.set(0,N.height*.5,0),i.rectArea[T]=U,T++}else if(N.isPointLight){let U=t.get(N);if(U.color.copy(N.color).multiplyScalar(N.intensity),U.distance=N.distance,U.decay=N.decay,N.castShadow){let B=N.shadow,X=e.get(N);X.shadowIntensity=B.intensity,X.shadowBias=B.bias,X.shadowNormalBias=B.normalBias,X.shadowRadius=B.radius,X.shadowMapSize=B.mapSize,X.shadowCameraNear=B.camera.near,X.shadowCameraFar=B.camera.far,i.pointShadow[m]=X,i.pointShadowMap[m]=R,i.pointShadowMatrix[m]=N.shadow.matrix,b++}i.point[m]=U,m++}else if(N.isHemisphereLight){let U=t.get(N);U.skyColor.copy(N.color).multiplyScalar(q),U.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[w]=U,w++}}T>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=yt.LTC_FLOAT_1,i.rectAreaLTC2=yt.LTC_FLOAT_2):(i.rectAreaLTC1=yt.LTC_HALF_1,i.rectAreaLTC2=yt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=f;let C=i.hash;(C.sunLength!==g||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==y||C.rectAreaLength!==T||C.hemiLength!==w||C.numSunShadows!==u||C.numDirectionalShadows!==A||C.numPointShadows!==b||C.numSpotShadows!==v||C.numSpotMaps!==S)&&(i.sun.length=g,i.directional.length=p,i.spot.length=y,i.rectArea.length=T,i.point.length=m,i.hemi.length=w,i.sunShadow.length=u,i.sunShadowMap.length=u,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+S-P,i.spotLightMap.length=S,i.numSpotLightShadowsWithMaps=P,C.sunLength=g,C.directionalLength=p,C.pointLength=m,C.spotLength=y,C.rectAreaLength=T,C.hemiLength=w,C.numSunShadows=u,C.numDirectionalShadows=A,C.numPointShadows=b,C.numSpotShadows=v,C.numSpotMaps=S,i.version=lv++)}function l(c,h){let d=0,f=0,g=0,u=0,x=0,p=0,m=h.matrixWorldInverse;for(let y=0,T=c.length;y<T;y++){let w=c[y];if(w.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),d++}else if(w.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),f++}else if(w.isSpotLight){let A=i.spot[u];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(w.matrixWorld),n.setFromMatrixPosition(w.target.matrixWorld),A.direction.sub(n),A.direction.transformDirection(m),u++}else if(w.isRectAreaLight){let A=i.rectArea[x];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),a.identity(),r.copy(w.matrixWorld),r.premultiply(m),a.extractRotation(r),A.halfWidth.set(w.width*.5,0,0),A.halfHeight.set(0,w.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),x++}else if(w.isPointLight){let A=i.point[g];A.position.setFromMatrixPosition(w.matrixWorld),A.position.applyMatrix4(m),g++}else if(w.isHemisphereLight){let A=i.hemi[p];A.direction.setFromMatrixPosition(w.matrixWorld),A.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Du(s){let t=new hv(s),e=[],i=[],n=[];function r(d){h.camera=d,e.length=0,i.length=0,n.length=0}function a(d){d.isLightProbeGrid?n.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),n.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function c(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function uv(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Du(s),t.set(n,[o])):r>=a.length?(o=new Du(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var dv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fv=`uniform sampler2D shadow_pass;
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
}`,pv=[new V(1,0,0),new V(-1,0,0),new V(0,1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1)],mv=[new V(0,-1,0),new V(0,-1,0),new V(0,0,1),new V(0,0,-1),new V(0,-1,0),new V(0,-1,0)],Nu=new Me,Qs=new V,oc=new V;function gv(s,t,e){let i=new In,n=new gt,r=new gt,a=new Lt,o=new ca,l=new ha,c={},h=e.maxTextureSize,d={[ai]:ke,[ke]:ai,[Pe]:Pe},f=new pe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new gt},radius:{value:4}},vertexShader:dv,fragmentShader:fv}),g=f.clone();g.defines.HORIZONTAL_PASS=1;let u=new we;u.setAttribute("position",new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new ye(u,f),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vs;let m=this.type;this.render=function(b,v,S){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===Ih&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Vs);let P=s.getRenderTarget(),C=s.getActiveCubeFace(),I=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Ti),z.buffers.depth.getReversed()===!0?z.buffers.color.setClear(0,0,0,0):z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let N=m!==this.type;N&&v.traverse(function(k){k.material&&(Array.isArray(k.material)?k.material.forEach(q=>q.needsUpdate=!0):k.material.needsUpdate=!0)});for(let k=0,q=b.length;k<q;k++){let O=b[k],R=O.shadow;if(R===void 0){kt("WebGLShadowMap:",O,"has no shadow.");continue}if(R.autoUpdate===!1&&R.needsUpdate===!1)continue;n.copy(R.mapSize);let U=R.getFrameExtents();n.multiply(U),r.copy(R.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/U.x),n.x=r.x*U.x,R.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/U.y),n.y=r.y*U.y,R.mapSize.y=r.y));let B=s.state.buffers.depth.getReversed();if(R.camera._reversedDepth=B,R.map===null||N===!0){if(R.map!==null&&(R.map.depthTexture!==null&&(R.map.depthTexture.dispose(),R.map.depthTexture=null),R.map.dispose()),this.type===cs){if(O.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}R.map=new Re(n.x,n.y,{format:xn,type:Qe,minFilter:xe,magFilter:xe,generateMipmaps:!1}),R.map.texture.name=O.name+".shadowMap",R.map.depthTexture=new ji(n.x,n.y,ei),R.map.depthTexture.name=O.name+".shadowMapDepth",R.map.depthTexture.format=Ii,R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=ie,R.map.depthTexture.magFilter=ie}else O.isPointLight?(R.map=new er(n.x),R.map.depthTexture=new Bs(n.x,Ai)):(R.map=new Re(n.x,n.y),R.map.depthTexture=new ji(n.x,n.y,Ai)),R.map.depthTexture.name=O.name+".shadowMap",R.map.depthTexture.format=Ii,this.type===Vs?(R.map.depthTexture.compareFunction=B?ql:Wl,R.map.depthTexture.minFilter=xe,R.map.depthTexture.magFilter=xe):(R.map.depthTexture.compareFunction=null,R.map.depthTexture.minFilter=ie,R.map.depthTexture.magFilter=ie);R.camera.updateProjectionMatrix()}R.map.isWebGLCubeRenderTarget!==!0&&(R.map.width!==n.x||R.map.height!==n.y)&&R.map.setSize(n.x,n.y);let X=R.map.isWebGLCubeRenderTarget?6:R.getViewportCount();O.isPointLight!==!0&&R.updateMatrices(O,S);let Q=(R.camera.layers.mask&4294967294)!==0?R.camera.layers:S.layers;for(let at=0;at<X;at++){let wt=R.getCamera(at);if(O.isPointLight){let $=R.camera,nt=R.matrix,st=O.distance||$.far;st!==$.far&&($.far=st,$.updateProjectionMatrix()),Qs.setFromMatrixPosition(O.matrixWorld),$.position.copy(Qs),oc.copy($.position),oc.add(pv[at]),$.up.copy(mv[at]),$.lookAt(oc),$.updateMatrixWorld(),nt.makeTranslation(-Qs.x,-Qs.y,-Qs.z),Nu.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),R._frustum.setFromProjectionMatrix(Nu,$.coordinateSystem,$.reversedDepth)}if(R.map.isWebGLCubeRenderTarget)s.setRenderTarget(R.map,at),s.clear();else{at===0&&(s.setRenderTarget(R.map),s.clear());let $=R.getViewport(at);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),z.viewport(a)}i=R.getFrustum(at),w(v,S,wt,O,Q,this.type)}R.isPointLightShadow!==!0&&this.type===cs&&y(R,S),R.needsUpdate=!1}m=this.type,p.needsUpdate=!1,s.setRenderTarget(P,C,I)};function y(b,v){let S=t.update(x);f.defines.VSM_SAMPLES!==b.blurSamples&&(f.defines.VSM_SAMPLES=b.blurSamples,g.defines.VSM_SAMPLES=b.blurSamples,f.needsUpdate=!0,g.needsUpdate=!0),b.mapPass===null?b.mapPass=new Re(n.x,n.y,{format:xn,type:Qe}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),f.uniforms.shadow_pass.value=b.map.depthTexture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(v,null,S,f,x,null),g.uniforms.shadow_pass.value=b.mapPass.texture,g.uniforms.resolution.value.set(b.map.width,b.map.height),g.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(v,null,S,g,x,null)}function T(b,v,S,P){let C=null,I=S.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)C=I;else if(C=S.isPointLight===!0?l:o,s.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let z=C.uuid,N=v.uuid,k=c[z];k===void 0&&(k={},c[z]=k);let q=k[N];q===void 0&&(q=C.clone(),k[N]=q,v.addEventListener("dispose",A)),C=q}if(C.visible=v.visible,C.wireframe=v.wireframe,P===cs?C.side=v.shadowSide!==null?v.shadowSide:v.side:C.side=v.shadowSide!==null?v.shadowSide:d[v.side],C.alphaMap=v.alphaMap,C.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,C.map=v.map,C.clipShadows=v.clipShadows,C.clippingPlanes=v.clippingPlanes,C.clipIntersection=v.clipIntersection,C.displacementMap=v.displacementMap,C.displacementScale=v.displacementScale,C.displacementBias=v.displacementBias,C.wireframeLinewidth=v.wireframeLinewidth,C.linewidth=v.linewidth,S.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let z=s.properties.get(C);z.light=S}return C}function w(b,v,S,P,C,I){if(b.visible===!1)return;if(b.layers.test(C)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&I===cs)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,b.matrixWorld);let k=t.update(b),q=b.material;if(Array.isArray(q)){let O=k.groups;for(let R=0,U=O.length;R<U;R++){let B=O[R],X=q[B.materialIndex];if(X&&X.visible){let Q=T(b,X,P,I);b.onBeforeShadow(s,b,v,S,k,Q,B),s.renderBufferDirect(S,null,k,Q,b,B),b.onAfterShadow(s,b,v,S,k,Q,B)}}}else if(q.visible){let O=T(b,q,P,I);b.onBeforeShadow(s,b,v,S,k,O,null),s.renderBufferDirect(S,null,k,O,b,null),b.onAfterShadow(s,b,v,S,k,O,null)}}let N=b.children;for(let k=0,q=N.length;k<q;k++)w(N[k],v,S,P,C,I)}function A(b){b.target.removeEventListener("dispose",A);for(let S in c){let P=c[S],C=b.target.uuid;C in P&&(P[C].dispose(),delete P[C])}}}function vv(s,t){function e(){let L=!1,Z=new Lt,et=null,rt=new Lt(0,0,0,0);return{setMask:function(mt){et!==mt&&!L&&(s.colorMask(mt,mt,mt,mt),et=mt)},setLocked:function(mt){L=mt},setClear:function(mt,vt,Ut,it,Gt){Gt===!0&&(mt*=it,vt*=it,Ut*=it),Z.set(mt,vt,Ut,it),rt.equals(Z)===!1&&(s.clearColor(mt,vt,Ut,it),rt.copy(Z))},reset:function(){L=!1,et=null,rt.set(-1,0,0,0)}}}function i(){let L=!1,Z=!1,et=null,rt=null,mt=null;return{setReversed:function(vt){if(Z!==vt){let Ut=t.get("EXT_clip_control");vt?Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.ZERO_TO_ONE_EXT):Ut.clipControlEXT(Ut.LOWER_LEFT_EXT,Ut.NEGATIVE_ONE_TO_ONE_EXT),Z=vt;let it=mt;mt=null,this.setClear(it)}},getReversed:function(){return Z},setTest:function(vt){vt?ot(s.DEPTH_TEST):Dt(s.DEPTH_TEST)},setMask:function(vt){et!==vt&&!L&&(s.depthMask(vt),et=vt)},setFunc:function(vt){if(Z&&(vt=cu[vt]),rt!==vt){switch(vt){case Xr:s.depthFunc(s.NEVER);break;case Yr:s.depthFunc(s.ALWAYS);break;case $r:s.depthFunc(s.LESS);break;case es:s.depthFunc(s.LEQUAL);break;case Zr:s.depthFunc(s.EQUAL);break;case Kr:s.depthFunc(s.GEQUAL);break;case Jr:s.depthFunc(s.GREATER);break;case jr:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}rt=vt}},setLocked:function(vt){L=vt},setClear:function(vt){mt!==vt&&(mt=vt,Z&&(vt=1-vt),s.clearDepth(vt))},reset:function(){L=!1,et=null,rt=null,mt=null,Z=!1}}}function n(){let L=!1,Z=null,et=null,rt=null,mt=null,vt=null,Ut=null,it=null,Gt=null;return{setTest:function(Rt){L||(Rt?ot(s.STENCIL_TEST):Dt(s.STENCIL_TEST))},setMask:function(Rt){Z!==Rt&&!L&&(s.stencilMask(Rt),Z=Rt)},setFunc:function(Rt,xt,Ht){(et!==Rt||rt!==xt||mt!==Ht)&&(s.stencilFunc(Rt,xt,Ht),et=Rt,rt=xt,mt=Ht)},setOp:function(Rt,xt,Ht){(vt!==Rt||Ut!==xt||it!==Ht)&&(s.stencilOp(Rt,xt,Ht),vt=Rt,Ut=xt,it=Ht)},setLocked:function(Rt){L=Rt},setClear:function(Rt){Gt!==Rt&&(s.clearStencil(Rt),Gt=Rt)},reset:function(){L=!1,Z=null,et=null,rt=null,mt=null,vt=null,Ut=null,it=null,Gt=null}}}let r=new e,a=new i,o=new n,l={},c=new WeakMap,h={},d={},f={},g=new WeakMap,u=[],x=null,p=!1,m=null,y=null,T=null,w=null,A=null,b=null,v=null,S=new Qt(0,0,0),P=0,C=!1,I=null,z=null,N=null,k=null,q=null,O=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),R=!1,U=0,B=s.getParameter(s.VERSION);B.indexOf("WebGL")!==-1?(U=parseFloat(/^WebGL (\d)/.exec(B)[1]),R=U>=1):B.indexOf("OpenGL ES")!==-1&&(U=parseFloat(/^OpenGL ES (\d)/.exec(B)[1]),R=U>=2);let X=null,Q={},at=s.getParameter(s.SCISSOR_BOX),wt=s.getParameter(s.VIEWPORT),$=new Lt().fromArray(at),nt=new Lt().fromArray(wt);function st(L,Z,et,rt){let mt=new Uint8Array(4),vt=s.createTexture();s.bindTexture(L,vt),s.texParameteri(L,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(L,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Ut=0;Ut<et;Ut++)L===s.TEXTURE_3D||L===s.TEXTURE_2D_ARRAY?s.texImage3D(Z,0,s.RGBA,1,1,rt,0,s.RGBA,s.UNSIGNED_BYTE,mt):s.texImage2D(Z+Ut,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,mt);return vt}let ut={};ut[s.TEXTURE_2D]=st(s.TEXTURE_2D,s.TEXTURE_2D,1),ut[s.TEXTURE_CUBE_MAP]=st(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[s.TEXTURE_2D_ARRAY]=st(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),ut[s.TEXTURE_3D]=st(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),a.setFunc(es),Zt(!1),_e(bl),ot(s.CULL_FACE),$t(Ti);function ot(L){h[L]!==!0&&(s.enable(L),h[L]=!0)}function Dt(L){h[L]!==!1&&(s.disable(L),h[L]=!1)}function he(L,Z){return L===s.FRAMEBUFFER?f[s.DRAW_FRAMEBUFFER]===Z&&f[s.READ_FRAMEBUFFER]===Z?!1:(s.bindFramebuffer(s.FRAMEBUFFER,Z),f[s.DRAW_FRAMEBUFFER]=Z,f[s.READ_FRAMEBUFFER]=Z,!0):f[L]===Z?!1:(s.bindFramebuffer(L,Z),f[L]=Z,!0)}function Pt(L){return L===s.FRAMEBUFFER&&(L=s.DRAW_FRAMEBUFFER),f[L]||null}function Mt(L,Z){let et=u,rt=!1;if(L){et=g.get(Z),et===void 0&&(et=[],g.set(Z,et));let mt=L.textures;if(et.length!==mt.length||et[0]!==s.COLOR_ATTACHMENT0){for(let vt=0,Ut=mt.length;vt<Ut;vt++)et[vt]=s.COLOR_ATTACHMENT0+vt;et.length=mt.length,rt=!0}}else et[0]!==s.BACK&&(et[0]=s.BACK,rt=!0);rt&&s.drawBuffers(et)}function Vt(L){return x!==L?(s.useProgram(L),x=L,!0):!1}let Et={[Un]:s.FUNC_ADD,[Dh]:s.FUNC_SUBTRACT,[Nh]:s.FUNC_REVERSE_SUBTRACT};Et[Fh]=s.MIN,Et[Uh]=s.MAX;let de={[ba]:s.ZERO,[gn]:s.ONE,[Oh]:s.SRC_COLOR,[Hs]:s.SRC_ALPHA,[Hh]:s.SRC_ALPHA_SATURATE,[Vh]:s.DST_COLOR,[kh]:s.DST_ALPHA,[Bh]:s.ONE_MINUS_SRC_COLOR,[Qi]:s.ONE_MINUS_SRC_ALPHA,[Gh]:s.ONE_MINUS_DST_COLOR,[zh]:s.ONE_MINUS_DST_ALPHA,[Wh]:s.CONSTANT_COLOR,[qh]:s.ONE_MINUS_CONSTANT_COLOR,[Xh]:s.CONSTANT_ALPHA,[Yh]:s.ONE_MINUS_CONSTANT_ALPHA};function $t(L,Z,et,rt,mt,vt,Ut,it,Gt,Rt){if(L===Ti){p===!0&&(Dt(s.BLEND),p=!1);return}if(p===!1&&(ot(s.BLEND),p=!0),L!==Ui){if(L!==m||Rt!==C){if((y!==Un||A!==Un)&&(s.blendEquation(s.FUNC_ADD),y=Un,A=Un),Rt)switch(L){case hs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFunc(s.ONE,s.ONE);break;case wl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Tl:s.blendFuncSeparate(s.DST_COLOR,s.ONE_MINUS_SRC_ALPHA,s.ZERO,s.ONE);break;default:Ot("WebGLState: Invalid blending: ",L);break}else switch(L){case hs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE,s.ONE,s.ONE);break;case wl:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tl:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",L);break}T=null,w=null,b=null,v=null,S.set(0,0,0),P=0,m=L,C=Rt}return}mt=mt||Z,vt=vt||et,Ut=Ut||rt,(Z!==y||mt!==A)&&(s.blendEquationSeparate(Et[Z],Et[mt]),y=Z,A=mt),(et!==T||rt!==w||vt!==b||Ut!==v)&&(s.blendFuncSeparate(de[et],de[rt],de[vt],de[Ut]),T=et,w=rt,b=vt,v=Ut),(it.equals(S)===!1||Gt!==P)&&(s.blendColor(it.r,it.g,it.b,Gt),S.copy(it),P=Gt),m=L,C=!1}function oe(L,Z){L.side===Pe?Dt(s.CULL_FACE):ot(s.CULL_FACE);let et=L.side===ke;Z&&(et=!et),Zt(et),L.blending===hs&&L.transparent===!1?$t(Ti):$t(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),r.setMask(L.colorWrite);let rt=L.stencilWrite;o.setTest(rt),rt&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),De(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Dt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Zt(L){I!==L&&(L?s.frontFace(s.CW):s.frontFace(s.CCW),I=L)}function _e(L){L!==Ph?(ot(s.CULL_FACE),L!==z&&(L===bl?s.cullFace(s.BACK):L===Lh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Dt(s.CULL_FACE),z=L}function ve(L){L!==N&&(R&&s.lineWidth(L),N=L)}function De(L,Z,et){L?(ot(s.POLYGON_OFFSET_FILL),(k!==Z||q!==et)&&(k=Z,q=et,a.getReversed()&&(Z=-Z,et=-et),s.polygonOffset(Z,et))):Dt(s.POLYGON_OFFSET_FILL)}function Ne(L){L?ot(s.SCISSOR_TEST):Dt(s.SCISSOR_TEST)}function He(L){L===void 0&&(L=s.TEXTURE0+O-1),X!==L&&(s.activeTexture(L),X=L)}function F(L,Z,et){et===void 0&&(X===null?et=s.TEXTURE0+O-1:et=X);let rt=Q[et];rt===void 0&&(rt={type:void 0,texture:void 0},Q[et]=rt),(rt.type!==L||rt.texture!==Z)&&(X!==et&&(s.activeTexture(et),X=et),s.bindTexture(L,Z||ut[L]),rt.type=L,rt.texture=Z)}function We(){let L=Q[X];L!==void 0&&L.type!==void 0&&(s.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function le(){try{s.compressedTexImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function se(){try{s.compressedTexImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function lt(){try{s.texSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Se(){try{s.texSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function Nt(){try{s.compressedTexSubImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function zt(){try{s.compressedTexSubImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function E(){try{s.texStorage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function _(){try{s.texStorage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function G(){try{s.texImage2D(...arguments)}catch(L){Ot("WebGLState:",L)}}function tt(){try{s.texImage3D(...arguments)}catch(L){Ot("WebGLState:",L)}}function j(L){return d[L]!==void 0?d[L]:s.getParameter(L)}function ct(L,Z){d[L]!==Z&&(s.pixelStorei(L,Z),d[L]=Z)}function dt(L){$.equals(L)===!1&&(s.scissor(L.x,L.y,L.z,L.w),$.copy(L))}function K(L){nt.equals(L)===!1&&(s.viewport(L.x,L.y,L.z,L.w),nt.copy(L))}function J(L,Z){let et=c.get(Z);et===void 0&&(et=new WeakMap,c.set(Z,et));let rt=et.get(L);rt===void 0&&(rt=s.getUniformBlockIndex(Z,L.name),s.uniformBlockBinding(Z,rt,rt),et.set(L,rt))}function ht(L,Z,et){let mt=c.get(Z).get(L);l[mt]!==et&&(s.bindBufferBase(s.UNIFORM_BUFFER,mt,et),l[mt]=et)}function bt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),s.pixelStorei(s.PACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_ALIGNMENT,4),s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,!1),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,s.BROWSER_DEFAULT_WEBGL),s.pixelStorei(s.PACK_ROW_LENGTH,0),s.pixelStorei(s.PACK_SKIP_PIXELS,0),s.pixelStorei(s.PACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_ROW_LENGTH,0),s.pixelStorei(s.UNPACK_IMAGE_HEIGHT,0),s.pixelStorei(s.UNPACK_SKIP_PIXELS,0),s.pixelStorei(s.UNPACK_SKIP_ROWS,0),s.pixelStorei(s.UNPACK_SKIP_IMAGES,0),h={},d={},X=null,Q={},f={},l={},g=new WeakMap,u=[],x=null,p=!1,m=null,y=null,T=null,w=null,A=null,b=null,v=null,S=new Qt(0,0,0),P=0,C=!1,I=null,z=null,N=null,k=null,q=null,$.set(0,0,s.canvas.width,s.canvas.height),nt.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ot,disable:Dt,bindFramebuffer:he,getBoundFramebuffer:Pt,drawBuffers:Mt,useProgram:Vt,setBlending:$t,setMaterial:oe,setFlipSided:Zt,setCullFace:_e,setLineWidth:ve,setPolygonOffset:De,setScissorTest:Ne,activeTexture:He,bindTexture:F,unbindTexture:We,compressedTexImage2D:le,compressedTexImage3D:se,texImage2D:G,texImage3D:tt,pixelStorei:ct,getParameter:j,updateUBOMapping:J,uniformBlockBinding:ht,texStorage2D:E,texStorage3D:_,texSubImage2D:lt,texSubImage3D:Se,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:dt,viewport:K,reset:bt}}function xv(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new gt,h=new WeakMap,d=new Set,f,g=new WeakMap,u=new Set,x=new FinalizationRegistry(E=>u.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,_){return p?new OffscreenCanvas(E,_):Ps("canvas")}function y(E,_,G){let tt=1,j=zt(E);if((j.width>G||j.height>G)&&(tt=G/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let ct=Math.floor(tt*j.width),dt=Math.floor(tt*j.height);f===void 0&&(f=m(ct,dt));let K=_?m(ct,dt):f;return K.width=ct,K.height=dt,K.getContext("2d").drawImage(E,0,0,ct,dt),kt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ct+"x"+dt+")."),K}else return"data"in E&&kt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function T(E){return E.type===ei&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function w(E){s.generateMipmap(E)}function A(E){return E.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?s.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function b(E,_,G,tt,j,ct=!1){if(E!==null){if(s[E]!==void 0)return s[E];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let dt;tt&&(dt=t.get("EXT_texture_norm16"),dt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let K=_;if(_===s.RED&&(G===s.FLOAT&&(K=s.R32F),G===s.HALF_FLOAT&&(K=s.R16F),G===s.UNSIGNED_BYTE&&(K=s.R8),G===s.UNSIGNED_SHORT&&dt&&(K=dt.R16_EXT),G===s.SHORT&&dt&&(K=dt.R16_SNORM_EXT)),_===s.RED_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.R8UI),G===s.UNSIGNED_SHORT&&(K=s.R16UI),G===s.UNSIGNED_INT&&(K=s.R32UI),G===s.BYTE&&(K=s.R8I),G===s.SHORT&&(K=s.R16I),G===s.INT&&(K=s.R32I)),_===s.RG&&(G===s.FLOAT&&(K=s.RG32F),G===s.HALF_FLOAT&&(K=s.RG16F),G===s.UNSIGNED_BYTE&&(K=s.RG8),G===s.UNSIGNED_SHORT&&dt&&(K=dt.RG16_EXT),G===s.SHORT&&dt&&(K=dt.RG16_SNORM_EXT)),_===s.RG_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RG8UI),G===s.UNSIGNED_SHORT&&(K=s.RG16UI),G===s.UNSIGNED_INT&&(K=s.RG32UI),G===s.BYTE&&(K=s.RG8I),G===s.SHORT&&(K=s.RG16I),G===s.INT&&(K=s.RG32I)),_===s.RGB_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGB8UI),G===s.UNSIGNED_SHORT&&(K=s.RGB16UI),G===s.UNSIGNED_INT&&(K=s.RGB32UI),G===s.BYTE&&(K=s.RGB8I),G===s.SHORT&&(K=s.RGB16I),G===s.INT&&(K=s.RGB32I)),_===s.RGBA_INTEGER&&(G===s.UNSIGNED_BYTE&&(K=s.RGBA8UI),G===s.UNSIGNED_SHORT&&(K=s.RGBA16UI),G===s.UNSIGNED_INT&&(K=s.RGBA32UI),G===s.BYTE&&(K=s.RGBA8I),G===s.SHORT&&(K=s.RGBA16I),G===s.INT&&(K=s.RGBA32I)),_===s.RGB&&(G===s.UNSIGNED_SHORT&&dt&&(K=dt.RGB16_EXT),G===s.SHORT&&dt&&(K=dt.RGB16_SNORM_EXT),G===s.UNSIGNED_INT_5_9_9_9_REV&&(K=s.RGB9_E5),G===s.UNSIGNED_INT_10F_11F_11F_REV&&(K=s.R11F_G11F_B10F)),_===s.RGBA){let J=ct?Cs:Wt.getTransfer(j);G===s.FLOAT&&(K=s.RGBA32F),G===s.HALF_FLOAT&&(K=s.RGBA16F),G===s.UNSIGNED_BYTE&&(K=J===ce?s.SRGB8_ALPHA8:s.RGBA8),G===s.UNSIGNED_SHORT&&dt&&(K=dt.RGBA16_EXT),G===s.SHORT&&dt&&(K=dt.RGBA16_SNORM_EXT),G===s.UNSIGNED_SHORT_4_4_4_4&&(K=s.RGBA4),G===s.UNSIGNED_SHORT_5_5_5_1&&(K=s.RGB5_A1)}return(K===s.R16F||K===s.R32F||K===s.RG16F||K===s.RG32F||K===s.RGBA16F||K===s.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function v(E,_){let G;return E?_===null||_===Ai||_===On?G=s.DEPTH24_STENCIL8:_===ei?G=s.DEPTH32F_STENCIL8:_===us&&(G=s.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===Ai||_===On?G=s.DEPTH_COMPONENT24:_===ei?G=s.DEPTH_COMPONENT32F:_===us&&(G=s.DEPTH_COMPONENT16),G}function S(E,_){return T(E)===!0||E.isFramebufferTexture&&E.minFilter!==ie&&E.minFilter!==xe?Math.log2(Math.max(_.width,_.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?_.mipmaps.length:1}function P(E){let _=new WeakRef(E);i.get(E).__ref=_,u.add(_),x.register(E,_,_)}function C(E){let _=i.get(E).__ref;_!==void 0&&(u.delete(_),x.unregister(_))}function I(E){N(E.target)}function z(E){k(E.target)}function N(E){E.removeEventListener("dispose",I),C(E),O(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&d.delete(E)}function k(E){E.removeEventListener("dispose",z),C(E),U(E)}function q(){for(let E of u){let _=E.deref();_!==void 0&&(_.isRenderTarget===!0?k(_):N(_))}u.clear(),d.clear()}function O(E){let _=i.get(E);if(_.__webglInit===void 0)return;let G=E.source,tt=g.get(G);if(tt){let j=tt[_.__cacheKey];j.usedTimes--,j.usedTimes===0&&R(E),Object.keys(tt).length===0&&g.delete(G)}i.remove(E)}function R(E){let _=i.get(E);s.deleteTexture(_.__webglTexture);let G=E.source,tt=g.get(G);delete tt[_.__cacheKey],a.memory.textures--}function U(E){let _=i.get(E);_.__depthDisposeCallback&&_.__depthDisposeCallback();let G=E.depthTexture;if(G&&G.renderTarget===E&&N(G),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(_.__webglFramebuffer[j]))for(let ct=0;ct<_.__webglFramebuffer[j].length;ct++)s.deleteFramebuffer(_.__webglFramebuffer[j][ct]);else s.deleteFramebuffer(_.__webglFramebuffer[j]);_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer[j])}else{if(Array.isArray(_.__webglFramebuffer))for(let j=0;j<_.__webglFramebuffer.length;j++)s.deleteFramebuffer(_.__webglFramebuffer[j]);else s.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&s.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&s.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let j=0;j<_.__webglColorRenderbuffer.length;j++)_.__webglColorRenderbuffer[j]&&s.deleteRenderbuffer(_.__webglColorRenderbuffer[j]);_.__webglDepthRenderbuffer&&s.deleteRenderbuffer(_.__webglDepthRenderbuffer)}let tt=E.textures;for(let j=0,ct=tt.length;j<ct;j++){let dt=i.get(tt[j]);dt.__webglTexture&&(s.deleteTexture(dt.__webglTexture),a.memory.textures--),i.remove(tt[j])}i.remove(E)}let B=0;function X(){B=0}function Q(){return B}function at(E){B=E}function wt(){let E=B;return E>=n.maxTextures&&kt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+n.maxTextures),B+=1,E}function $(E){let _=[];return _.push(E.wrapS),_.push(E.wrapT),_.push(E.wrapR||0),_.push(E.magFilter),_.push(E.minFilter),_.push(E.anisotropy),_.push(E.internalFormat),_.push(E.format),_.push(E.type),_.push(E.generateMipmaps),_.push(E.mipmapsAutoUpdate),_.push(E.premultiplyAlpha),_.push(E.flipY),_.push(E.unpackAlignment),_.push(E.colorSpace),_.join()}function nt(E,_){let G=i.get(E);if(E.isVideoTexture&&Se(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&G.__version!==E.version){let tt=E.image;if(tt===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{$t(G,E,_);return}}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D,G.__webglTexture,s.TEXTURE0+_)}function st(E,_){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){$t(G,E,_);return}else E.isExternalTexture&&(G.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(s.TEXTURE_2D_ARRAY,G.__webglTexture,s.TEXTURE0+_)}function ut(E,_){let G=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&G.__version!==E.version){$t(G,E,_);return}e.bindTexture(s.TEXTURE_3D,G.__webglTexture,s.TEXTURE0+_)}function ot(E,_){let G=i.get(E);if(E.version>0&&G.__version!==E.version){oe(G,E,_);return}e.bindTexture(s.TEXTURE_CUBE_MAP,G.__webglTexture,s.TEXTURE0+_)}let Dt={[fi]:s.REPEAT,[Ze]:s.CLAMP_TO_EDGE,[Qr]:s.MIRRORED_REPEAT},he={[ie]:s.NEAREST,[wa]:s.NEAREST_MIPMAP_NEAREST,[Fl]:s.NEAREST_MIPMAP_LINEAR,[xe]:s.LINEAR,[Kh]:s.LINEAR_MIPMAP_NEAREST,[Ke]:s.LINEAR_MIPMAP_LINEAR},Pt={[tu]:s.NEVER,[Xl]:s.ALWAYS,[eu]:s.LESS,[Wl]:s.LEQUAL,[iu]:s.EQUAL,[ql]:s.GEQUAL,[nu]:s.GREATER,[su]:s.NOTEQUAL};function Mt(E,_){let G=_.magFilter,tt=_.minFilter;if(_.type===ei&&_.format!==Ii&&_.format!==Bi&&t.has("OES_texture_float_linear")===!1&&((G!==ie||tt!==ie&&tt!==wa)&&Li("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),G=ie,tt=tt!==ie&&tt!==xe&&_.mipmaps.length>0?wa:ie),s.texParameteri(E,s.TEXTURE_WRAP_S,Dt[_.wrapS]),s.texParameteri(E,s.TEXTURE_WRAP_T,Dt[_.wrapT]),(E===s.TEXTURE_3D||E===s.TEXTURE_2D_ARRAY)&&s.texParameteri(E,s.TEXTURE_WRAP_R,Dt[_.wrapR]),s.texParameteri(E,s.TEXTURE_MAG_FILTER,he[G]),s.texParameteri(E,s.TEXTURE_MIN_FILTER,he[tt]),_.compareFunction&&(s.texParameteri(E,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(E,s.TEXTURE_COMPARE_FUNC,Pt[_.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===ie||_.minFilter!==Fl&&_.minFilter!==Ke||_.type===ei&&t.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");s.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,n.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function Vt(E,_){let G=!1;E.__webglInit===void 0&&(E.__webglInit=!0,_.addEventListener("dispose",I),P(_));let tt=_.source,j=g.get(tt);j===void 0&&(j={},g.set(tt,j));let ct=$(_);if(ct!==E.__cacheKey){j[ct]===void 0&&(j[ct]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,G=!0),j[ct].usedTimes++;let dt=j[E.__cacheKey];dt!==void 0&&(j[E.__cacheKey].usedTimes--,dt.usedTimes===0&&R(_)),E.__cacheKey=ct,E.__webglTexture=j[ct].texture}return G}function Et(E,_,G){return Math.floor(Math.floor(E/G)/_)}function de(E,_,G,tt){let ct=E.updateRanges;if(ct.length===0)e.texSubImage2D(s.TEXTURE_2D,0,0,0,_.width,_.height,G,tt,_.data);else{ct.sort((bt,L)=>bt.start-L.start);let dt=0;for(let bt=1;bt<ct.length;bt++){let L=ct[dt],Z=ct[bt],et=L.start+L.count,rt=Et(Z.start,_.width,4),mt=Et(L.start,_.width,4);Z.start<=et+1&&rt===mt&&Et(Z.start+Z.count-1,_.width,4)===rt?L.count=Math.max(L.count,Z.start+Z.count-L.start):(++dt,ct[dt]=Z)}ct.length=dt+1;let K=e.getParameter(s.UNPACK_ROW_LENGTH),J=e.getParameter(s.UNPACK_SKIP_PIXELS),ht=e.getParameter(s.UNPACK_SKIP_ROWS);e.pixelStorei(s.UNPACK_ROW_LENGTH,_.width);for(let bt=0,L=ct.length;bt<L;bt++){let Z=ct[bt],et=Math.floor(Z.start/4),rt=Math.ceil(Z.count/4),mt=et%_.width,vt=Math.floor(et/_.width),Ut=rt,it=1;e.pixelStorei(s.UNPACK_SKIP_PIXELS,mt),e.pixelStorei(s.UNPACK_SKIP_ROWS,vt),e.texSubImage2D(s.TEXTURE_2D,0,mt,vt,Ut,it,G,tt,_.data)}E.clearUpdateRanges(),e.pixelStorei(s.UNPACK_ROW_LENGTH,K),e.pixelStorei(s.UNPACK_SKIP_PIXELS,J),e.pixelStorei(s.UNPACK_SKIP_ROWS,ht)}}function $t(E,_,G){let tt=s.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(tt=s.TEXTURE_2D_ARRAY),_.isData3DTexture&&(tt=s.TEXTURE_3D);let j=Vt(E,_),ct=_.source;e.bindTexture(tt,E.__webglTexture,s.TEXTURE0+G);let dt=i.get(ct);if(ct.version!==dt.__version||j===!0){if(e.activeTexture(s.TEXTURE0+G),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){let it=Wt.getPrimaries(Wt.workingColorSpace),Gt=_.colorSpace===en?null:Wt.getPrimaries(_.colorSpace),Rt=_.colorSpace===en||it===Gt?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt)}e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment);let J=y(_.image,!1,n.maxTextureSize);J=Nt(_,J);let ht=r.convert(_.format,_.colorSpace),bt=r.convert(_.type),L=b(_.internalFormat,ht,bt,_.normalized,_.colorSpace,_.isVideoTexture);Mt(tt,_);let Z,et=_.mipmaps,rt=_.isVideoTexture!==!0,mt=dt.__version===void 0||j===!0,vt=ct.dataReady,Ut=S(_,J);if(_.isDepthTexture)L=v(_.format===Bi,_.type),mt&&(rt?e.texStorage2D(s.TEXTURE_2D,1,L,J.width,J.height):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ht,bt,null));else if(_.isDataTexture)if(et.length>0){rt&&mt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,et[0].width,et[0].height);for(let it=0,Gt=et.length;it<Gt;it++)Z=et[it],rt?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,bt,Z.data):e.texImage2D(s.TEXTURE_2D,it,L,Z.width,Z.height,0,ht,bt,Z.data);_.generateMipmaps=!1}else rt?(mt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,J.width,J.height),vt&&de(_,J,ht,bt)):e.texImage2D(s.TEXTURE_2D,0,L,J.width,J.height,0,ht,bt,J.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){rt&&mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,L,et[0].width,et[0].height,J.depth);for(let it=0,Gt=et.length;it<Gt;it++)if(Z=et[it],_.format!==Ve)if(ht!==null)if(rt){if(vt)if(_.layerUpdates.size>0){let Rt=tc(Z.width,Z.height,_.format,_.type);for(let xt of _.layerUpdates){let Ht=Z.data.subarray(xt*Rt/Z.data.BYTES_PER_ELEMENT,(xt+1)*Rt/Z.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,xt,Z.width,Z.height,1,ht,Ht)}}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ht,Z.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,it,L,Z.width,Z.height,J.depth,0,Z.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else rt?vt&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,it,0,0,0,Z.width,Z.height,J.depth,ht,bt,Z.data):e.texImage3D(s.TEXTURE_2D_ARRAY,it,L,Z.width,Z.height,J.depth,0,ht,bt,Z.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{rt&&mt&&e.texStorage2D(s.TEXTURE_2D,Ut,L,et[0].width,et[0].height);for(let it=0,Gt=et.length;it<Gt;it++)Z=et[it],_.format!==Ve?ht!==null?rt?vt&&e.compressedTexSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,Z.data):e.compressedTexImage2D(s.TEXTURE_2D,it,L,Z.width,Z.height,0,Z.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):rt?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,Z.width,Z.height,ht,bt,Z.data):e.texImage2D(s.TEXTURE_2D,it,L,Z.width,Z.height,0,ht,bt,Z.data)}else if(_.isDataArrayTexture)if(rt){if(mt&&e.texStorage3D(s.TEXTURE_2D_ARRAY,Ut,L,J.width,J.height,J.depth),vt)if(_.layerUpdates.size>0){let it=tc(J.width,J.height,_.format,_.type);for(let Gt of _.layerUpdates){let Rt=J.data.subarray(Gt*it/J.data.BYTES_PER_ELEMENT,(Gt+1)*it/J.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Gt,J.width,J.height,1,ht,bt,Rt)}_.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,J.width,J.height,J.depth,ht,bt,J.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,L,J.width,J.height,J.depth,0,ht,bt,J.data);else if(_.isData3DTexture)rt?(mt&&e.texStorage3D(s.TEXTURE_3D,Ut,L,J.width,J.height,J.depth),vt&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,J.width,J.height,J.depth,ht,bt,J.data)):e.texImage3D(s.TEXTURE_3D,0,L,J.width,J.height,J.depth,0,ht,bt,J.data);else if(_.isFramebufferTexture){if(mt)if(rt)e.texStorage2D(s.TEXTURE_2D,Ut,L,J.width,J.height);else{let it=J.width,Gt=J.height;for(let Rt=0;Rt<Ut;Rt++)e.texImage2D(s.TEXTURE_2D,Rt,L,it,Gt,0,ht,bt,null),it>>=1,Gt>>=1}}else if(_.isHTMLTexture){if(typeof s.texElementSubImage2D=="function"){let it=s.canvas;if(it.getAttribute("content")!=="drawable"&&it.setAttribute("content","drawable"),J.hasAttribute("drawable")||J.setAttribute("drawable",""),J.parentNode!==it){it.appendChild(J),d.add(_),it.onpaint=Ht=>{let Ae=Ht.changedElements;for(let gi of d)Ae.includes(gi.image)&&(gi.needsUpdate=!0)},it.requestPaint();return}let Gt;try{Gt=it.getElementImageDefaultSize(J)}catch(Ht){if(Ht.name!=="InvalidStateError")throw Ht;it.requestPaint();return}let Rt=Math.ceil(Gt.width),xt=Math.ceil(Gt.height);if(Rt===0||xt===0)return;(mt||E.__width!==Rt||E.__height!==xt)&&(e.texImage2D(s.TEXTURE_2D,0,s.RGBA8,Rt,xt,0,s.RGBA,s.UNSIGNED_BYTE,null),E.__width=Rt,E.__height=xt),s.texElementSubImage2D(s.TEXTURE_2D,0,0,0,J,{width:Rt,height:xt}),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_MIN_FILTER,s.LINEAR),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(s.TEXTURE_2D,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE)}}else if(et.length>0){if(rt&&mt){let it=zt(et[0]);e.texStorage2D(s.TEXTURE_2D,Ut,L,it.width,it.height)}for(let it=0,Gt=et.length;it<Gt;it++)Z=et[it],rt?vt&&e.texSubImage2D(s.TEXTURE_2D,it,0,0,ht,bt,Z):e.texImage2D(s.TEXTURE_2D,it,L,ht,bt,Z);_.generateMipmaps=!1}else if(rt){if(mt){let it=zt(J);e.texStorage2D(s.TEXTURE_2D,Ut,L,it.width,it.height)}vt&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ht,bt,J)}else e.texImage2D(s.TEXTURE_2D,0,L,ht,bt,J);T(_)&&_.mipmapsAutoUpdate===!0&&w(tt),dt.__version=ct.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function oe(E,_,G){if(_.image.length!==6)return;let tt=Vt(E,_),j=_.source;e.bindTexture(s.TEXTURE_CUBE_MAP,E.__webglTexture,s.TEXTURE0+G);let ct=i.get(j);if(j.version!==ct.__version||tt===!0){e.activeTexture(s.TEXTURE0+G);let dt=Wt.getPrimaries(Wt.workingColorSpace),K=_.colorSpace===en?null:Wt.getPrimaries(_.colorSpace),J=_.colorSpace===en||dt===K?s.NONE:s.BROWSER_DEFAULT_WEBGL;e.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,_.flipY),e.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),e.pixelStorei(s.UNPACK_ALIGNMENT,_.unpackAlignment),e.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let ht=_.isCompressedTexture||_.image[0].isCompressedTexture,bt=_.image[0]&&_.image[0].isDataTexture,L=[];for(let xt=0;xt<6;xt++)!ht&&!bt?L[xt]=y(_.image[xt],!0,n.maxCubemapSize):L[xt]=bt?_.image[xt].image:_.image[xt],L[xt]=Nt(_,L[xt]);let Z=L[0],et=r.convert(_.format,_.colorSpace),rt=r.convert(_.type),mt=b(_.internalFormat,et,rt,_.normalized,_.colorSpace),vt=_.isVideoTexture!==!0,Ut=ct.__version===void 0||tt===!0,it=j.dataReady,Gt=S(_,Z);Mt(s.TEXTURE_CUBE_MAP,_);let Rt;if(_.isDepthTexture){if(mt=v(_.format===Bi,_.type),Ut)if(vt)e.texStorage2D(s.TEXTURE_CUBE_MAP,1,mt,Z.width,Z.height);else for(let xt=0;xt<6;xt++)e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,Z.width,Z.height,0,et,rt,null)}else if(ht){vt&&Ut&&e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,mt,Z.width,Z.height);for(let xt=0;xt<6;xt++){Rt=L[xt].mipmaps;for(let Ht=0;Ht<Rt.length;Ht++){let Ae=Rt[Ht];_.format!==Ve?et!==null?vt?it&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,0,0,Ae.width,Ae.height,et,Ae.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,mt,Ae.width,Ae.height,0,Ae.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,0,0,Ae.width,Ae.height,et,rt,Ae.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht,mt,Ae.width,Ae.height,0,et,rt,Ae.data)}}}else{if(Rt=_.mipmaps,vt&&Ut){Rt.length>0&&Gt++;let xt=zt(L[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,Gt,mt,xt.width,xt.height)}for(let xt=0;xt<6;xt++)if(bt){vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,L[xt].width,L[xt].height,et,rt,L[xt].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,L[xt].width,L[xt].height,0,et,rt,L[xt].data);for(let Ht=0;Ht<Rt.length;Ht++){let gi=Rt[Ht].image[xt].image;vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,0,0,gi.width,gi.height,et,rt,gi.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,mt,gi.width,gi.height,0,et,rt,gi.data)}}else{vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,0,0,et,rt,L[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,0,mt,et,rt,L[xt]);for(let Ht=0;Ht<Rt.length;Ht++){let Ae=Rt[Ht];vt?it&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,0,0,et,rt,Ae.image[xt]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+xt,Ht+1,mt,et,rt,Ae.image[xt])}}}T(_)&&_.mipmapsAutoUpdate===!0&&w(s.TEXTURE_CUBE_MAP),ct.__version=j.version,_.onUpdate&&_.onUpdate(_)}E.__version=_.version}function Zt(E,_,G,tt,j,ct){let dt=r.convert(G.format,G.colorSpace),K=r.convert(G.type),J=b(G.internalFormat,dt,K,G.normalized,G.colorSpace),ht=i.get(_),bt=i.get(G);if(bt.__renderTarget=_,!ht.__hasExternalTextures){let L=Math.max(1,_.width>>ct),Z=Math.max(1,_.height>>ct);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,ct,J,L,Z,_.depth,0,dt,K,null):e.texImage2D(j,ct,J,L,Z,0,dt,K,null)}e.bindFramebuffer(s.FRAMEBUFFER,E),lt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,tt,j,bt.__webglTexture,0,se(_)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,tt,j,bt.__webglTexture,ct),e.bindFramebuffer(s.FRAMEBUFFER,null)}function _e(E,_,G){if(s.bindRenderbuffer(s.RENDERBUFFER,E),_.depthBuffer){let tt=_.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,ct=v(_.stencilBuffer,j),dt=_.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;lt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se(_),ct,_.width,_.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,se(_),ct,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,ct,_.width,_.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,dt,s.RENDERBUFFER,E)}else{let tt=_.textures;for(let j=0;j<tt.length;j++){let ct=tt[j],dt=r.convert(ct.format,ct.colorSpace),K=r.convert(ct.type),J=b(ct.internalFormat,dt,K,ct.normalized,ct.colorSpace);lt(_)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,se(_),J,_.width,_.height):G?s.renderbufferStorageMultisample(s.RENDERBUFFER,se(_),J,_.width,_.height):s.renderbufferStorage(s.RENDERBUFFER,J,_.width,_.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ve(E,_,G){let tt=_.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(s.FRAMEBUFFER,E),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(_.depthTexture);j.__renderTarget=_;let ct=tt?_.depthTexture.image[0]:_.depthTexture.image;(!j.__webglTexture||ct.width!==_.width||ct.height!==_.height)&&(ct.width=_.width,ct.height=_.height,_.depthTexture.needsUpdate=!0),tt?ot(_.depthTexture,0):nt(_.depthTexture,0);let dt=j.__webglTexture,K=se(_),J=tt?s.TEXTURE_CUBE_MAP_POSITIVE_X+G:s.TEXTURE_2D,ht=_.depthTexture.format===Bi?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;if(_.depthTexture.format===Ii)lt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,dt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,dt,0);else if(_.depthTexture.format===Bi)lt(_)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,ht,J,dt,0,K):s.framebufferTexture2D(s.FRAMEBUFFER,ht,J,dt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(E){let _=i.get(E),G=E.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==E.depthTexture){let tt=E.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),tt){let j=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),_.__depthDisposeCallback=j}_.__boundDepthTexture=tt}if(E.depthTexture&&!_.__autoAllocateDepthBuffer)if(G)for(let tt=0;tt<6;tt++)ve(_.__webglFramebuffer[tt],E,tt);else E.texture.mipmaps.length>0?ve(_.__webglFramebuffer[0],E,0):ve(_.__webglFramebuffer,E,0);else if(G){_.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[tt]),_.__webglDepthbuffer[tt]===void 0)_.__webglDepthbuffer[tt]=s.createRenderbuffer(),_e(_.__webglDepthbuffer[tt],E,!1);else{let j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=_.__webglDepthbuffer[tt];s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer[0]):e.bindFramebuffer(s.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=s.createRenderbuffer(),_e(_.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ct=_.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ct),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,ct)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ne(E,_,G){let tt=i.get(E);_!==void 0&&Zt(tt.__webglFramebuffer,E,E.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),G!==void 0&&De(E)}function He(E){let _=E.texture,G=i.get(E),tt=i.get(_);E.addEventListener("dispose",z),P(E);let j=E.textures,ct=E.isWebGLCubeRenderTarget===!0,dt=j.length>1;if(dt||(tt.__webglTexture===void 0&&(tt.__webglTexture=s.createTexture()),tt.__version=_.version,a.memory.textures++),ct){G.__webglFramebuffer=[];for(let K=0;K<6;K++)if(_.mipmaps.length>0){G.__webglFramebuffer[K]=[];for(let J=0;J<_.mipmaps.length;J++)G.__webglFramebuffer[K][J]=s.createFramebuffer()}else G.__webglFramebuffer[K]=s.createFramebuffer()}else{if(_.mipmaps.length>0){G.__webglFramebuffer=[];for(let K=0;K<_.mipmaps.length;K++)G.__webglFramebuffer[K]=s.createFramebuffer()}else G.__webglFramebuffer=s.createFramebuffer();if(dt)for(let K=0,J=j.length;K<J;K++){let ht=i.get(j[K]);ht.__webglTexture===void 0&&(ht.__webglTexture=s.createTexture(),a.memory.textures++)}if(E.samples>0&&lt(E)===!1){G.__webglMultisampledFramebuffer=s.createFramebuffer(),G.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let K=0;K<j.length;K++){let J=j[K];G.__webglColorRenderbuffer[K]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,G.__webglColorRenderbuffer[K]);let ht=r.convert(J.format,J.colorSpace),bt=r.convert(J.type),L=b(J.internalFormat,ht,bt,J.normalized,J.colorSpace,E.isXRRenderTarget===!0),Z=se(E);s.renderbufferStorageMultisample(s.RENDERBUFFER,Z,L,E.width,E.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+K,s.RENDERBUFFER,G.__webglColorRenderbuffer[K])}s.bindRenderbuffer(s.RENDERBUFFER,null),E.depthBuffer&&(G.__webglDepthRenderbuffer=s.createRenderbuffer(),_e(G.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ct){e.bindTexture(s.TEXTURE_CUBE_MAP,tt.__webglTexture),Mt(s.TEXTURE_CUBE_MAP,_);for(let K=0;K<6;K++)if(_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Zt(G.__webglFramebuffer[K][J],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,J);else Zt(G.__webglFramebuffer[K],E,_,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0);T(_)?w(s.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&s.texParameteri(s.TEXTURE_CUBE_MAP,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}else if(dt){for(let K=0,J=j.length;K<J;K++){let ht=j[K],bt=i.get(ht),L=s.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(L=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(L,bt.__webglTexture),Mt(L,ht),Zt(G.__webglFramebuffer,E,ht,s.COLOR_ATTACHMENT0+K,L,0),T(ht)&&w(L)}e.unbindTexture()}else{let K=s.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(K=E.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(K,tt.__webglTexture),Mt(K,_),_.mipmaps.length>0)for(let J=0;J<_.mipmaps.length;J++)Zt(G.__webglFramebuffer[J],E,_,s.COLOR_ATTACHMENT0,K,J);else Zt(G.__webglFramebuffer,E,_,s.COLOR_ATTACHMENT0,K,0);T(_)?w(K):_.mipmaps.length>0&&s.texParameteri(K,s.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&De(E)}function F(E){let _=E.textures;for(let G=0,tt=_.length;G<tt;G++){let j=_[G];if(T(j)&&j.mipmapsAutoUpdate===!0){let ct=A(E),dt=i.get(j).__webglTexture;e.bindTexture(ct,dt),w(ct),e.unbindTexture()}}}let We=[];function le(E){if(E.samples>0){if(lt(E)===!1){let _=E.textures,G=E.width,tt=E.height,j=s.COLOR_BUFFER_BIT,ct=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,dt=i.get(E),K=_.length>1;if(K)for(let ht=0;ht<_.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,dt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer[0]):e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglFramebuffer);for(let ht=0;ht<_.length;ht++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),K){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let bt=i.get(_[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,bt,0)}s.blitFramebuffer(0,0,G,tt,0,0,G,tt,j,s.NEAREST),l===!0&&(We.length=0,We.push(s.COLOR_ATTACHMENT0+ht),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&We.push(ct),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,We))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),K)for(let ht=0;ht<_.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,dt.__webglColorRenderbuffer[ht]);let bt=i.get(_[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,dt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,bt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,dt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let _=E.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[_])}}}function se(E){return Math.min(n.maxSamples,E.samples)}function lt(E){let _=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function Se(E){let _=a.render.frame;h.get(E)!==_&&(h.set(E,_),E.update())}function Nt(E,_){let G=E.colorSpace,tt=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||G!==Ji&&G!==en&&(Wt.getTransfer(G)===ce?(tt!==Ve||j!==ze)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",G)),_}function zt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=wt,this.resetTextureUnits=X,this.getTextureUnits=Q,this.setTextureUnits=at,this.setTexture2D=nt,this.setTexture2DArray=st,this.setTexture3D=ut,this.setTextureCube=ot,this.rebindTextures=Ne,this.setupRenderTarget=He,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=le,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=Zt,this.useMultisampledRTT=lt,this.dispose=q}function yv(s,t){function e(i,n=en){let r,a=Wt.getTransfer(n);if(i===ze)return s.UNSIGNED_BYTE;if(i===Aa)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Ea)return s.UNSIGNED_SHORT_5_5_5_1;if(i===Bl)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===kl)return s.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ul)return s.BYTE;if(i===Ol)return s.SHORT;if(i===us)return s.UNSIGNED_SHORT;if(i===Ta)return s.INT;if(i===Ai)return s.UNSIGNED_INT;if(i===ei)return s.FLOAT;if(i===Qe)return s.HALF_FLOAT;if(i===zl)return s.ALPHA;if(i===Vl)return s.RGB;if(i===Ve)return s.RGBA;if(i===Ii)return s.DEPTH_COMPONENT;if(i===Bi)return s.DEPTH_STENCIL;if(i===Gl)return s.RED;if(i===Ca)return s.RED_INTEGER;if(i===xn)return s.RG;if(i===Ra)return s.RG_INTEGER;if(i===Pa)return s.RGBA_INTEGER;if(i===Xs||i===Ys||i===$s||i===Zs)if(a===ce)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Xs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===$s)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Xs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ys)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===$s)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Zs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===La||i===Ia||i===Da||i===Na)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===La)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Da)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Na)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fa||i===Ua||i===Oa||i===Ba||i===ka||i===Ks||i===za)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Fa||i===Ua)return a===ce?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Oa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ba)return r.COMPRESSED_R11_EAC;if(i===ka)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Ks)return r.COMPRESSED_RG11_EAC;if(i===za)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Va||i===Ga||i===Ha||i===Wa||i===qa||i===Xa||i===Ya||i===$a||i===Za||i===Ka||i===Ja||i===ja||i===Qa||i===to)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Va)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ga)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ha)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Wa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Xa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ya)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$a)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Za)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ka)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===ja)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Qa)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return a===ce?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===eo||i===io||i===no)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===eo)return a===ce?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===io)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===no)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===so||i===ro||i===Js||i===ao)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===so)return r.COMPRESSED_RED_RGTC1_EXT;if(i===ro)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Js)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ao)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===On?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var _v=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Mv=`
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

}`,mc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new ks(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new pe({vertexShader:_v,fragmentShader:Mv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ye(new Dn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gc=class extends Di{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,f=null,g=null,u=null,x=typeof XRWebGLBinding<"u",p=new mc,m={},y=e.getContextAttributes(),T=null,w=null,A=[],b=[],v=new gt,S=null,P=null,C=new Oe;C.viewport=new Lt;let I=new Oe;I.viewport=new Lt;let z=[C,I],N=new Ma,k=null,q=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let nt=A[$];return nt===void 0&&(nt=new ss,A[$]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function($){let nt=A[$];return nt===void 0&&(nt=new ss,A[$]=nt),nt.getGripSpace()},this.getHand=function($){let nt=A[$];return nt===void 0&&(nt=new ss,A[$]=nt),nt.getHandSpace()};function O($){let nt=b.indexOf($.inputSource);if(nt===-1)return;let st=A[nt];st!==void 0&&(st.update($.inputSource,$.frame,c||a),st.dispatchEvent({type:$.type,data:$.inputSource}))}function R(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",R),n.removeEventListener("inputsourceschange",U);for(let $=0;$<A.length;$++){let nt=b[$];nt!==null&&(b[$]=null,A[$].disconnect(nt))}k=null,q=null,p.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(T),g=null,f=null,d=null,n=null,w=null,wt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(v.width,v.height,!1),P!==null){let $=P.camera;$.fov=P.fov,$.zoom=P.zoom,$.updateProjectionMatrix(),P=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return f!==null?f:g},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(n,e)),d},this.getFrame=function(){return u},this.getSession=function(){return n},this.setSession=async function($){if(n=$,n!==null){if(T=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",R),n.addEventListener("inputsourceschange",U),y.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let st=null,ut=null,ot=null;y.depth&&(ot=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=y.stencil?Bi:Ii,ut=y.stencil?On:Ai);let Dt={colorFormat:e.RGBA8,depthFormat:ot,scaleFactor:r};d=this.getBinding(),f=d.createProjectionLayer(Dt),n.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),w=new Re(f.textureWidth,f.textureHeight,{format:Ve,type:ze,depthTexture:new ji(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let st={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};g=new XRWebGLLayer(n,e,st),n.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),w=new Re(g.framebufferWidth,g.framebufferHeight,{format:Ve,type:ze,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),wt.setContext(n),wt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function U($){for(let nt=0;nt<$.removed.length;nt++){let st=$.removed[nt],ut=b.indexOf(st);ut>=0&&(b[ut]=null,A[ut].disconnect(st))}for(let nt=0;nt<$.added.length;nt++){let st=$.added[nt],ut=b.indexOf(st);if(ut===-1){for(let Dt=0;Dt<A.length;Dt++)if(Dt>=b.length){b.push(st),ut=Dt;break}else if(b[Dt]===null){b[Dt]=st,ut=Dt;break}if(ut===-1)break}let ot=A[ut];ot&&ot.connect(st)}}function B($,nt){nt===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(nt.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(n===null)return;let nt=$.near,st=$.far;p.texture!==null&&(p.depthNear>0&&(nt=p.depthNear),p.depthFar>0&&(st=p.depthFar)),N.near=I.near=C.near=nt,N.far=I.far=C.far=st,(k!==N.near||q!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),k=N.near,q=N.far),N.layers.mask=$.layers.mask|6,C.layers.mask=N.layers.mask&-5,I.layers.mask=N.layers.mask&-3;let ut=$.parent,ot=N.cameras;B(N,ut);for(let Dt=0;Dt<ot.length;Dt++)B(ot[Dt],ut);N.projectionMatrix.copy(C.projectionMatrix),N.projectionMatrixInverse.copy(C.projectionMatrixInverse),P===null&&$.isPerspectiveCamera&&(P={camera:$,fov:$.fov,zoom:$.zoom}),X($,N,ut)};function X($,nt,st){st===null?$.matrix.copy(nt.matrixWorld):($.matrix.copy(st.matrixWorld),$.matrix.invert(),$.matrix.multiply(nt.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(nt.projectionMatrix),$.projectionMatrixInverse.copy(nt.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=ea*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(f===null&&g===null))return l},this.setFoveation=function($){l=$,f!==null&&(f.fixedFoveation=$),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=$)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(N)},this.getCameraTexture=function($){return m[$]};let Q=null;function at($,nt){if(h=nt.getViewerPose(c||a),u=nt,h!==null){let st=h.views;g!==null&&(t.setRenderTargetFramebuffer(w,g.framebuffer),t.setRenderTarget(w));let ut=!1;st.length!==N.cameras.length&&(N.cameras.length=0,ut=!0);for(let Pt=0;Pt<st.length;Pt++){let Mt=st[Pt],Vt=null;if(g!==null)Vt=g.getViewport(Mt);else{let de=d.getViewSubImage(f,Mt);Vt=de.viewport,Pt===0&&(t.setRenderTargetTextures(w,de.colorTexture,de.depthStencilTexture),t.setRenderTarget(w))}let Et=z[Pt];Et===void 0&&(Et=new Oe,Et.layers.enable(Pt),Et.viewport=new Lt,z[Pt]=Et),Et.matrix.fromArray(Mt.transform.matrix),Et.matrix.decompose(Et.position,Et.quaternion,Et.scale),Et.projectionMatrix.fromArray(Mt.projectionMatrix),Et.projectionMatrixInverse.copy(Et.projectionMatrix).invert(),Et.viewport.set(Vt.x,Vt.y,Vt.width,Vt.height),Pt===0&&(N.matrix.copy(Et.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),ut===!0&&N.cameras.push(Et)}let ot=n.enabledFeatures;if(ot&&ot.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Pt=d.getDepthInformation(st[0]);Pt&&Pt.isValid&&Pt.texture&&p.init(Pt,n.renderState)}if(ot&&ot.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Pt=0;Pt<st.length;Pt++){let Mt=st[Pt].camera;if(Mt){let Vt=m[Mt];Vt||(Vt=new ks,m[Mt]=Vt);let Et=d.getCameraImage(Mt);Vt.sourceTexture=Et}}}}for(let st=0;st<A.length;st++){let ut=b[st],ot=A[st];ut!==null&&ot!==void 0&&ot.update(ut,nt,c||a)}Q&&Q($,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),u=null}let wt=new Fu;wt.setAnimationLoop(at),this.setAnimationLoop=function($){Q=$},this.dispose=function(){}}},Sv=new Me,qu=new Ft;qu.set(-1,0,0,0,1,0,0,0,1);function bv(s,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Jl(s)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,y,T,w){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),d(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),f(p,m),m.isMeshPhysicalMaterial&&g(p,m,w)):m.isMeshMatcapMaterial?(r(p,m),u(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),x(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,T):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===ke&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===ke&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),T=y.envMap,w=y.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(w)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(qu),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=T*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function d(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function f(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function g(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ke&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function u(p,m){m.matcap&&(p.matcap.value=m.matcap)}function x(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function wv(s,t,e,i){let n={},r={};function a(y,T){let w=T.program;i.uniformBlockBinding(y,w,n[y.id])}function o(y,T){let w=n[y.id];w===void 0&&(u(y),w=l(y),n[y.id]=w,y.addEventListener("dispose",p));let A=T.program;i.updateUBOMapping(y,A);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let T=s.createBuffer(),w=y.__size,A=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,T),s.bufferData(s.UNIFORM_BUFFER,w,A),s.bindBuffer(s.UNIFORM_BUFFER,null),T}function c(y){let T=n[y.id],w=y.uniforms,A=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,T);for(let b=0,v=w.length;b<v;b++){let S=w[b];if(Array.isArray(S))for(let P=0,C=S.length;P<C;P++)h(S[P],b,P,A);else h(S,b,0,A)}s.bindBuffer(s.UNIFORM_BUFFER,null)}function h(y,T,w,A){if(f(y,T,w,A)===!0){let b=y.__offset,v=y.value;if(Array.isArray(v)){let S=0;for(let P=0;P<v.length;P++){let C=v[P],I=x(C,!0);d(C,y.__data,S),S+=I.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,y.__data,0);s.bufferSubData(s.UNIFORM_BUFFER,b,y.__data)}}function d(y,T,w){typeof y=="number"||typeof y=="boolean"?T[w]=y:y.isMatrix3?(T[w]=y.elements[0],T[w+1]=y.elements[1],T[w+2]=y.elements[2],T[w+3]=0,T[w+4]=y.elements[3],T[w+5]=y.elements[4],T[w+6]=y.elements[5],T[w+7]=0,T[w+8]=y.elements[6],T[w+9]=y.elements[7],T[w+10]=y.elements[8],T[w+11]=0):ArrayBuffer.isView(y)?T.set(y.subarray(0,T.length-w),w):y.toArray(T,w)}function f(y,T,w,A){let b=y.value,v=T+"_"+w;if(Array.isArray(b)){A[v]===void 0&&(A[v]=[]);let S=A[v],P=!1;for(let C=0;C<b.length;C++)g(b[C],S,C)===!0&&(P=!0);return P}return g(b,A,v)}function g(y,T,w){if(T[w]===void 0)return typeof y=="number"||typeof y=="boolean"?T[w]=y:ArrayBuffer.isView(y)?T[w]=y.slice():T[w]=y.clone(),!0;{let A=T[w];if(typeof y=="number"||typeof y=="boolean"){if(A!==y)return T[w]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(A.equals(y)===!1)return A.copy(y),!0}}return!1}function u(y){let T=y.uniforms,w=0,A=16;for(let v=0,S=T.length;v<S;v++){let P=Array.isArray(T[v])?T[v]:[T[v]];for(let C=0,I=P.length;C<I;C++){let z=P[C],N=Array.isArray(z.value)?z.value:[z.value],k=Array.isArray(T[v])||Array.isArray(z.value),q=w;for(let R=0,U=N.length;R<U;R++){let B=N[R],X=x(B,k),Q=w%A,at=Q%X.boundary,wt=Q+at;w+=at,wt!==0&&A-wt<X.storage&&(w+=A-wt),R===0&&(q=w),w+=X.storage}let O=z.type==="int"?Int32Array:z.type==="uint"?Uint32Array:Float32Array;z.__data=new O((w-q)/Float32Array.BYTES_PER_ELEMENT),z.__offset=q}}let b=w%A;return b>0&&(w+=A-b),y.__size=w,y.__cache={},this}function x(y,T){let w={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(w.boundary=4,w.storage=4):y.isVector2?(w.boundary=8,w.storage=8):y.isVector3||y.isColor?(w.boundary=16,w.storage=12):y.isVector4?(w.boundary=16,w.storage=16):y.isMatrix3?(w.boundary=16,w.storage=48):y.isMatrix4?(w.boundary=16,w.storage=64):y.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(w.boundary=16,w.storage=y.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",y),T===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function p(y){let T=y.target;T.removeEventListener("dispose",p),s.deleteBuffer(n[T.id]),delete n[T.id],delete r[T.id]}function m(){for(let y in n)s.deleteBuffer(n[y]);n={},r={}}return{bind:a,update:o,dispose:m}}var Tv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ki=null;function Av(){return ki===null&&(ki=new rs(Tv,16,16,xn,Qe),ki.name="DFG_LUT",ki.minFilter=xe,ki.magFilter=xe,ki.wrapS=Ze,ki.wrapT=Ze,ki.generateMipmaps=!1,ki.needsUpdate=!0),ki}var fs=class{constructor(t={}){let{canvas:e=au(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:g=ze}=t;this.isWebGLRenderer=!0;let u;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");u=i.getContextAttributes().alpha}else u=a;let x=g,p=new Set([Pa,Ra,Ca]),m=new Set([ze,Ai,us,On,Aa,Ea]),y=new Uint32Array(4),T=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[],intensity:[]},A=null,b=null,v=[],S=[],P=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let C=this,I=!1,z=null,N=null,k=null,q=null;this._outputColorSpace=si;let O=0,R=0,U=null,B=-1,X=null,Q=new Lt,at=new Lt,wt=null,$=new Qt(0),nt=0,st=e.width,ut=e.height,ot=1,Dt=null,he=null,Pt=new Lt(0,0,st,ut),Mt=new Lt(0,0,st,ut),Vt=!1,Et=new In,de=new aa,$t=!1,oe=!1,Zt=new Me,_e=new V,ve=new Lt,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ne=!1;function He(){return U===null?ot:1}let F=i;function We(M,D){return e.getContext(M,D)}let le,se,lt,Se,Nt,zt,E,_,G,tt,j,ct,dt,K,J,ht,bt,L,Z,et,rt,mt,vt;try{let M={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Rt,!1),e.addEventListener("webglcontextcreationerror",xt,!1),F===null){let D="webgl2";if(F=We(D,M),F===null)throw We(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ut()}catch(M){throw e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Ot("WebGLRenderer: "+M.message),M}function Ut(){le=new O0(F),le.init(),rt=new yv(F,le),se=new A0(F,le,t,rt),lt=new vv(F,le),se.reversedDepthBuffer&&f&&lt.buffers.depth.setReversed(!0),N=F.createFramebuffer(),k=F.createFramebuffer(),q=F.createFramebuffer(),Se=new z0(F),Nt=new nv,zt=new xv(F,le,lt,Nt,se,rt,Se),E=new U0(C),_=new kf(F),mt=new w0(F,_),G=new B0(F,_,Se,mt),tt=new G0(F,G,_,mt,Se),L=new V0(F,se,zt),J=new E0(Nt),j=new iv(C,E,le,se,mt,J),ct=new bv(C,Nt),dt=new rv,K=new uv(le),bt=new b0(C,E,lt,tt,u,l),ht=new gv(C,tt,se),vt=new wv(F,Se,se,lt),Z=new T0(F,le,Se),et=new k0(F,le,Se),Se.programs=j.programs,C.capabilities=se,C.extensions=le,C.properties=Nt,C.renderLists=dt,C.shadowMap=ht,C.state=lt,C.info=Se}x!==ze&&(P=new W0(x,e.width,e.height,o,n,r));let it=new gc(C,F);this.xr=it,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let M=le.get("WEBGL_lose_context");M&&M.loseContext()},this.forceContextRestore=function(){let M=le.get("WEBGL_lose_context");M&&M.restoreContext()},this.getPixelRatio=function(){return ot},this.setPixelRatio=function(M){M===void 0||M===ot||(ot=M,this.setSize(st,ut,!1))},this.getSize=function(M){return M.set(st,ut)},this.setSize=function(M,D,Y=!0){if(it.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}st=M,ut=D,e.width=Math.floor(M*ot),e.height=Math.floor(D*ot),Y===!0&&(e.style.width=M+"px",e.style.height=D+"px"),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.getDrawingBufferSize=function(M){return M.set(st*ot,ut*ot).floor()},this.setDrawingBufferSize=function(M,D,Y){st=M,ut=D,ot=Y,e.width=Math.floor(M*Y),e.height=Math.floor(D*Y),P!==null&&P.setSize(e.width,e.height),this.setViewport(0,0,M,D)},this.setEffects=function(M){if(x===ze){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(M){for(let D=0;D<M.length;D++)if(M[D].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}P.setEffects(M||[])},this.getCurrentViewport=function(M){return M.copy(Q)},this.getViewport=function(M){return M.copy(Pt)},this.setViewport=function(M,D,Y,H){M.isVector4?Pt.set(M.x,M.y,M.z,M.w):Pt.set(M,D,Y,H),lt.viewport(Q.copy(Pt).multiplyScalar(He()).round())},this.getScissor=function(M){return M.copy(Mt)},this.setScissor=function(M,D,Y,H){M.isVector4?Mt.set(M.x,M.y,M.z,M.w):Mt.set(M,D,Y,H),lt.scissor(at.copy(Mt).multiplyScalar(He()).round())},this.getScissorTest=function(){return Vt},this.setScissorTest=function(M){lt.setScissorTest(Vt=M)},this.setOpaqueSort=function(M){Dt=M},this.setTransparentSort=function(M){he=M},this.getClearColor=function(M){return M.copy(bt.getClearColor())},this.setClearColor=function(){bt.setClearColor(...arguments)},this.getClearAlpha=function(){return bt.getClearAlpha()},this.setClearAlpha=function(){bt.setClearAlpha(...arguments)},this.clear=function(M=!0,D=!0,Y=!0){let H=0;if(M){let W=!1;if(U!==null){let ft=U.texture.format;W=p.has(ft)}if(W){let ft=U.texture.type,Tt=m.has(ft),pt=bt.getClearColor(),_t=bt.getClearAlpha(),It=pt.r,Bt=pt.g,Kt=pt.b;Tt?(y[0]=It,y[1]=Bt,y[2]=Kt,y[3]=_t,F.clearBufferuiv(F.COLOR,0,y)):(T[0]=It,T[1]=Bt,T[2]=Kt,T[3]=_t,F.clearBufferiv(F.COLOR,0,T))}else H|=F.COLOR_BUFFER_BIT}D&&(H|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(H|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H!==0&&F.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(M){M.setRenderer(this),z=M},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Rt,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),P!==null&&P.dispose(),bt.dispose(),dt.dispose(),K.dispose(),zt.dispose(),Nt.dispose(),E.dispose(),tt.dispose(),G.dispose(),mt.dispose(),vt.dispose(),j.dispose(),it.dispose(),it.removeEventListener("sessionstart",$c),it.removeEventListener("sessionend",Zc),Sn.stop()};function Gt(M){M.preventDefault(),Zl("WebGLRenderer: Context Lost."),I=!0}function Rt(){Zl("WebGLRenderer: Context Restored."),I=!1;let M=Se.autoReset,D=ht.enabled,Y=ht.autoUpdate,H=ht.needsUpdate,W=ht.type;Ut(),Se.autoReset=M,ht.enabled=D,ht.autoUpdate=Y,ht.needsUpdate=H,ht.type=W}function xt(M){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",M.statusMessage)}function Ht(M){let D=M.target;D.removeEventListener("dispose",Ht),Ae(D)}function Ae(M){gi(M),Nt.remove(M)}function gi(M){let D=Nt.get(M).programs;D!==void 0&&(D.forEach(function(Y){j.releaseProgram(Y)}),(M.isShaderMaterial||M.isNodeMaterial)&&j.releaseShaderCache(M))}this.renderBufferDirect=function(M,D,Y,H,W,ft){D===null&&(D=De);let Tt=W.isMesh&&W.matrixWorld.determinantAffine()<0,pt=Zd(M,D,Y,H,W);lt.setMaterial(H,Tt);let _t=Y.index,It=1;if(H.wireframe===!0){if(_t=G.getWireframeAttribute(Y),_t===void 0)return;It=2}let Bt=Y.drawRange,Kt=Y.attributes.position,Ct=Bt.start*It,Yt=(Bt.start+Bt.count)*It;ft!==null&&(Ct=Math.max(Ct,ft.start*It),Yt=Math.min(Yt,(ft.start+ft.count)*It)),_t!==null?(Ct=Math.max(Ct,0),Yt=Math.min(Yt,_t.count)):Kt!=null&&(Ct=Math.max(Ct,0),Yt=Math.min(Yt,Kt.count));let be=Yt-Ct;if(be<0||be===1/0)return;mt.setup(W,H,pt,Y,_t);let fe,ue=Z;if(_t!==null&&(fe=_.get(_t),ue=et,ue.setIndex(fe)),W.isMesh)H.wireframe===!0?(lt.setLineWidth(H.wireframeLinewidth*He()),ue.setMode(F.LINES)):ue.setMode(F.TRIANGLES);else if(W.isLine){let qe=H.linewidth;qe===void 0&&(qe=1),lt.setLineWidth(qe*He()),W.isLineSegments?ue.setMode(F.LINES):W.isLineLoop?ue.setMode(F.LINE_LOOP):ue.setMode(F.LINE_STRIP)}else W.isPoints?ue.setMode(F.POINTS):W.isSprite&&ue.setMode(F.TRIANGLES);if(W.isBatchedMesh)if(le.get("WEBGL_multi_draw"))ue.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let qe=W._multiDrawStarts,At=W._multiDrawCounts,je=W._multiDrawCount,re=_t?_.get(_t).bytesPerElement:1,bn=Nt.get(H).currentProgram.getUniforms();for(let Xe=0;Xe<je;Xe++)bn.setValue(F,"_gl_DrawID",Xe),ue.render(qe[Xe]/re,At[Xe])}else if(W.isInstancedMesh)ue.renderInstances(Ct,be,W.count);else if(Y.isInstancedBufferGeometry){let qe=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,At=Math.min(Y.instanceCount,qe);ue.renderInstances(Ct,be,At)}else ue.render(Ct,be)};function Yc(M,D,Y,H){z!==null&&M.isNodeMaterial&&z.setObject(H,M),$t===!0&&J.setState(M,Y,!1),M.transparent===!0&&M.side===Pe&&M.forceSinglePass===!1?(M.side=ke,M.needsUpdate=!0,Ss(M,D,H),M.side=ai,M.needsUpdate=!0,Ss(M,D,H),M.side=Pe):Ss(M,D,H)}this.compile=function(M,D,Y=null){Y===null&&(Y=M),z!==null&&z.renderStart(M,D,Y),b=K.get(Y),b.init(D),S.push(b),Y.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),M!==Y&&M.traverseVisible(function(W){W.isLight&&W.layers.test(D.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),z!==null&&z.updateLights(b.state.lightsArray),oe=this.localClippingEnabled,$t=J.init(this.clippingPlanes,oe),$t===!0&&J.setGlobalState(this.clippingPlanes,D),z!==null&&ht.render(b.state.shadowsArray,Y,D);let H=new Set;return M.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ft=W.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let pt=ft[Tt];Yc(pt,Y,D,W),H.add(pt)}else Yc(ft,Y,D,W),H.add(ft)}),b=S.pop(),z!==null&&z.renderEnd(),H},this.compileAsync=function(M,D,Y=null){let H=this.compile(M,D,Y);return new Promise(W=>{function ft(){if(H.forEach(function(Tt){let _t=Nt.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&H.delete(Tt)}),H.size===0){W(M);return}setTimeout(ft,10)}le.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let qo=null;function Yd(M){qo&&qo(M)}function $c(){Sn.stop()}function Zc(){Sn.start()}let Sn=new Fu;Sn.setAnimationLoop(Yd),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(M){qo=M,it.setAnimationLoop(M),M===null?Sn.stop():Sn.start()},it.addEventListener("sessionstart",$c),it.addEventListener("sessionend",Zc),this.render=function(M,D){if(D!==void 0&&D.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(I===!0)return;z!==null&&z.renderStart(M,D);let Y=it.enabled===!0&&it.isPresenting===!0,H=P!==null&&(U===null||Y)&&P.begin(C,U);if(M.matrixWorldAutoUpdate===!0&&M.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(it.cameraAutoUpdate===!0&&it.updateCamera(D),D=it.getCamera()),M.isScene===!0&&M.onBeforeRender(C,M,D,U),b=K.get(M,S.length),b.init(D),b.state.textureUnits=zt.getTextureUnits(),S.push(b),Zt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?de.setFromArrayCamera(D):Et.setFromProjectionMatrix(Zt,ui,D.reversedDepth),oe=this.localClippingEnabled,$t=J.init(this.clippingPlanes,oe),A=dt.get(M,v.length),A.init(),v.push(A),this.info.render.frame++,it.enabled===!0&&it.isPresenting===!0){let Tt=C.xr.getDepthSensingMesh();Tt!==null&&Xo(Tt,D,-1/0,C.sortObjects)}Xo(M,D,0,C.sortObjects),A.finish(),z!==null&&z.updateLights(b.state.lightsArray),C.sortObjects===!0&&A.sort(Dt,he),Ne=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ne&&bt.addToRenderList(A,M),this.info.autoReset===!0&&this.info.reset(),$t===!0&&J.beginShadows();let W=b.state.shadowsArray;if(ht.render(W,M,D),$t===!0&&J.endShadows(),(H&&P.hasRenderPass())===!1){let Tt=A.opaque,pt=A.transmissive;if(b.setupLights(),D.isArrayCamera){let _t=D.cameras;if(pt.length>0)for(let It=0,Bt=_t.length;It<Bt;It++){let Kt=_t[It];Jc(Tt,pt,M,Kt)}Ne&&bt.render(M);for(let It=0,Bt=_t.length;It<Bt;It++){let Kt=_t[It];Kc(A,M,Kt,Kt.viewport)}}else pt.length>0&&Jc(Tt,pt,M,D),Ne&&bt.render(M),Kc(A,M,D)}U!==null&&R===0&&(zt.updateMultisampleRenderTarget(U),zt.updateRenderTargetMipmap(U)),H&&P.end(C),M.isScene===!0&&M.onAfterRender(C,M,D),mt.resetDefaultState(),B=-1,X=null,S.pop(),S.length>0?(b=S[S.length-1],zt.setTextureUnits(b.state.textureUnits),$t===!0&&J.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,v.pop(),v.length>0?A=v[v.length-1]:A=null,z!==null&&z.renderEnd()};function Xo(M,D,Y,H){if(M.visible===!1)return;if(M.layers.test(D.layers)){if(M.isGroup)Y=M.renderOrder;else if(M.isLOD)M.autoUpdate===!0&&M.update(D);else if(M.isLight)b.pushLight(M),M.castShadow&&b.pushShadow(M);else if(M.isSprite){let Tt=D.isArrayCamera?de:Et;if(!M.frustumCulled||M.intersectsFrustum(Tt)){H&&ve.setFromMatrixPosition(M.matrixWorld).applyMatrix4(Zt);let pt=tt.update(M),_t=M.material;_t.visible&&A.push(M,pt,_t,Y,ve.z,null,D)}}else if(M.isMesh||M.isLine||M.isPoints){let Tt=D.isArrayCamera?de:Et;if(!M.frustumCulled||M.intersectsFrustum(Tt)){let pt=tt.update(M),_t=M.material;if(H&&(M.boundingSphere!==void 0?(M.boundingSphere===null&&M.computeBoundingSphere(),ve.copy(M.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),ve.copy(pt.boundingSphere.center)),ve.applyMatrix4(M.matrixWorld).applyMatrix4(Zt)),Array.isArray(_t)){let It=pt.groups;for(let Bt=0,Kt=It.length;Bt<Kt;Bt++){let Ct=It[Bt],Yt=_t[Ct.materialIndex];Yt&&Yt.visible&&A.push(M,pt,Yt,Y,ve.z,Ct,D)}}else _t.visible&&A.push(M,pt,_t,Y,ve.z,null,D)}}}let ft=M.children;for(let Tt=0,pt=ft.length;Tt<pt;Tt++)Xo(ft[Tt],D,Y,H)}function Kc(M,D,Y,H){let{opaque:W,transmissive:ft,transparent:Tt}=M;b.setupLightsView(Y),$t===!0&&J.setGlobalState(C.clippingPlanes,Y),H&&lt.viewport(Q.copy(H)),W.length>0&&mr(W,D,Y),ft.length>0&&mr(ft,D,Y),Tt.length>0&&mr(Tt,D,Y),lt.buffers.depth.setTest(!0),lt.buffers.depth.setMask(!0),lt.buffers.color.setMask(!0),lt.setPolygonOffset(!1)}function Jc(M,D,Y,H){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[H.id]===void 0){let Ct=le.has("EXT_color_buffer_half_float")||le.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[H.id]=new Re(1,1,{generateMipmaps:!0,type:Ct?Qe:ze,minFilter:Ke,samples:Math.max(4,se.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Wt.workingColorSpace})}let ft=b.state.transmissionRenderTarget[H.id],Tt=H.viewport||Q;ft.setSize(Tt.z*C.transmissionResolutionScale,Tt.w*C.transmissionResolutionScale);let pt=C.getRenderTarget(),_t=C.getActiveCubeFace(),It=C.getActiveMipmapLevel();C.setRenderTarget(ft),C.getClearColor($),nt=C.getClearAlpha(),nt<1&&C.setClearColor(16777215,.5),C.clear(),Ne&&bt.render(Y);let Bt=C.toneMapping;C.toneMapping=Oi;let Kt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),b.setupLightsView(H),$t===!0&&J.setGlobalState(C.clippingPlanes,H),mr(M,Y,H),zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft),le.has("WEBGL_multisampled_render_to_texture")===!1){let Ct=!1;for(let Yt=0,be=D.length;Yt<be;Yt++){let fe=D[Yt],{object:ue,geometry:qe,material:At,group:je}=fe;if(At.side===Pe&&ue.layers.test(H.layers)){let re=At.side;At.side=ke,At.needsUpdate=!0,jc(ue,Y,H,qe,At,je),At.side=re,At.needsUpdate=!0,Ct=!0}}Ct===!0&&(zt.updateMultisampleRenderTarget(ft),zt.updateRenderTargetMipmap(ft))}C.setRenderTarget(pt,_t,It),C.setClearColor($,nt),Kt!==void 0&&(H.viewport=Kt),C.toneMapping=Bt}function mr(M,D,Y){let H=D.isScene===!0?D.overrideMaterial:null;for(let W=0,ft=M.length;W<ft;W++){let Tt=M[W],{object:pt,geometry:_t,group:It}=Tt,Bt=Tt.material;Bt.allowOverride===!0&&H!==null&&(Bt=H),pt.layers.test(Y.layers)&&jc(pt,D,Y,_t,Bt,It)}}function jc(M,D,Y,H,W,ft){z!==null&&W.isNodeMaterial&&z.setObject(M,W),M.onBeforeRender(C,D,Y,H,W,ft),M.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,M.matrixWorld),M.normalMatrix.getNormalMatrix(M.modelViewMatrix),W.onBeforeRender(C,D,Y,H,M,ft),W.transparent===!0&&W.side===Pe&&W.forceSinglePass===!1?(W.side=ke,W.needsUpdate=!0,C.renderBufferDirect(Y,D,H,W,M,ft),W.side=ai,W.needsUpdate=!0,C.renderBufferDirect(Y,D,H,W,M,ft),W.side=Pe):C.renderBufferDirect(Y,D,H,W,M,ft),M.onAfterRender(C,D,Y,H,W,ft)}function Qc(M){let D=0;for(let Y of M)Y.texture!==null&&D++;return D}function Ss(M,D,Y){D.isScene!==!0&&(D=De);let H=Nt.get(M),W=b.state.lights,ft=b.state.shadowsArray,Tt=W.state.version,pt=j.getParameters(M,W.state,ft,D,Y,b.state.lightProbeGridArray),_t=j.getProgramCacheKey(pt),It=H.programs;H.environment=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?D.environment:null,H.fog=D.fog;let Bt=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap;H.envMap=E.get(M.envMap||H.environment,Bt),H.envMapRotation=H.environment!==null&&M.envMap===null?D.environmentRotation:M.envMapRotation,It===void 0&&(M.addEventListener("dispose",Ht),It=new Map,H.programs=It,H.programVariants=new Map);let Kt=It.get(_t);if(Kt!==void 0){if(H.currentProgram===Kt&&H.lightsStateVersion===Tt)return eh(M,pt),Kt}else pt.uniforms=j.getUniforms(M),z!==null&&M.isNodeMaterial&&z.build(M,Y,pt),M.onBeforeCompile(pt,C),Kt=j.acquireProgram(pt,_t),It.set(_t,Kt),H.uniforms=pt.uniforms;let Ct=H.uniforms;return(!M.isShaderMaterial&&!M.isRawShaderMaterial||M.clipping===!0)&&(Ct.clippingPlanes=J.uniform),eh(M,pt),H.needsLights=Jd(M),H.lightsStateVersion=Tt,H.needsLights&&(Ct.ambientLightColor.value=W.state.ambient,Ct.sunLights.value=W.state.sun,Ct.sunLightShadows.value=W.state.sunShadow,Ct.directionalLights.value=W.state.directional,Ct.directionalLightShadows.value=W.state.directionalShadow,Ct.spotLights.value=W.state.spot,Ct.spotLightShadows.value=W.state.spotShadow,Ct.rectAreaLights.value=W.state.rectArea,Ct.ltc_1.value=W.state.rectAreaLTC1,Ct.ltc_2.value=W.state.rectAreaLTC2,Ct.pointLights.value=W.state.point,Ct.pointLightShadows.value=W.state.pointShadow,Ct.hemisphereLights.value=W.state.hemi,Ct.sunShadowMatrix.value=W.state.sunShadowMatrix,Ct.sunShadowCascade.value=W.state.sunShadowCascade,Ct.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ct.spotLightMatrix.value=W.state.spotLightMatrix,Ct.spotLightMap.value=W.state.spotLightMap,Ct.pointShadowMatrix.value=W.state.pointShadowMatrix),H.numLightProbeGrids=Qc(b.state.lightProbeGridArray),H.currentProgram=Kt,H.uniformsList=null,Kt}function $d(M,D,Y,H,W){let ft=Nt.get(M),Tt=ft.currentProgram.id+","+H+","+W,pt=ft.programVariants.get(Tt);return pt===void 0?(pt=Ss(M,D,Y),ft.programVariants.set(Tt,pt)):(ft.currentProgram=pt,ft.uniformsList=null,ft.outputColorSpace=H,ft.toneMapping=W),pt}function th(M){if(M.uniformsList===null){let D=M.currentProgram.getUniforms();M.uniformsList=ds.seqWithValue(D.seq,M.uniforms)}return M.uniformsList}function eh(M,D){let Y=Nt.get(M);Y.outputColorSpace=D.outputColorSpace,Y.batching=D.batching,Y.batchingColor=D.batchingColor,Y.instancing=D.instancing,Y.instancingColor=D.instancingColor,Y.instancingMorph=D.instancingMorph,Y.skinning=D.skinning,Y.morphTargets=D.morphTargets,Y.morphNormals=D.morphNormals,Y.morphColors=D.morphColors,Y.morphTargetsCount=D.morphTargetsCount,Y.numClippingPlanes=D.numClippingPlanes,Y.numIntersection=D.numClipIntersection,Y.vertexAlphas=D.vertexAlphas,Y.vertexTangents=D.vertexTangents,Y.toneMapping=D.toneMapping}function Zd(M,D,Y,H,W){D.isScene!==!0&&(D=De),zt.resetTextureUnits();let ft=D.fog,Tt=H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial?D.environment:null,pt=U===null?C.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:Wt.workingColorSpace,_t=H.isMeshStandardMaterial||H.isMeshLambertMaterial&&!H.envMap||H.isMeshPhongMaterial&&!H.envMap,It=E.get(H.envMap||Tt,_t),Bt=H.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Kt=!!Y.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Ct=!!Y.morphAttributes.position,Yt=!!Y.morphAttributes.normal,be=!!Y.morphAttributes.color,fe=Oi;H.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(fe=C.toneMapping);let ue=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,qe=ue!==void 0?ue.length:0,At=Nt.get(H),je=b.state.lights;if($t===!0&&(oe===!0||M!==X)){let me=M===X&&H.id===B;J.setState(H,M,me)}let re=!1,bn=!1;H.version===At.__version?At.needsLights&&At.lightsStateVersion!==je.state.version||W.isBatchedMesh&&At.batching===!1||!W.isBatchedMesh&&At.batching===!0||W.isBatchedMesh&&At.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&At.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&At.instancing===!1||!W.isInstancedMesh&&At.instancing===!0||W.isSkinnedMesh&&At.skinning===!1||!W.isSkinnedMesh&&At.skinning===!0||W.isInstancedMesh&&At.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&At.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&At.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&At.instancingMorph===!1&&W.morphTexture!==null||At.envMap!==It||H.fog===!0&&At.fog!==ft||At.numClippingPlanes!==void 0&&(At.numClippingPlanes!==J.numPlanes||At.numIntersection!==J.numIntersection)||At.vertexAlphas!==Bt||At.vertexTangents!==Kt||At.morphTargets!==Ct||At.morphNormals!==Yt||At.morphColors!==be||At.morphTargetsCount!==qe||At.numLightProbeGrids!==Qc(b.state.lightProbeGridArray)?re=!0:(At.outputColorSpace!==pt||At.toneMapping!==fe)&&(bn=!0):(re=!0,At.__version=H.version);let Xe=At.currentProgram;(re===!0||bn===!0)&&(Xe=bn===!0?$d(H,D,W,pt,fe):Ss(H,D,W),z&&H.isNodeMaterial&&z.onUpdateProgram(H,Xe,At));let gr=!1,rn=!1,wn=!1,te=Xe.getUniforms(),Fe=At.uniforms;if(lt.useProgram(Xe.program)&&(gr=!0,rn=!0,wn=!0),H.id!==B&&(B=H.id,rn=!0),gr||X!==M){lt.buffers.depth.getReversed()&&M.reversedDepth!==!0&&(M._reversedDepth=!0,M.updateProjectionMatrix()),te.setValue(F,"projectionMatrix",M.projectionMatrix),te.setValue(F,"viewMatrix",M.matrixWorldInverse);let Ce=te.map.cameraPosition;Ce!==void 0&&Ce.setValue(F,_e.setFromMatrixPosition(M.matrixWorld)),se.logarithmicDepthBuffer&&te.setValue(F,"logDepthBufFC",2/(Math.log(M.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&te.setValue(F,"isOrthographic",M.isOrthographicCamera===!0),X!==M&&(X=M,rn=!0,wn=!0)}if(At.needsLights&&(je.state.sunShadowMap.length>0&&te.setValue(F,"sunShadowMap",je.state.sunShadowMap,zt),je.state.directionalShadowMap.length>0&&te.setValue(F,"directionalShadowMap",je.state.directionalShadowMap,zt),je.state.spotShadowMap.length>0&&te.setValue(F,"spotShadowMap",je.state.spotShadowMap,zt),je.state.pointShadowMap.length>0&&te.setValue(F,"pointShadowMap",je.state.pointShadowMap,zt)),W.isSkinnedMesh){te.setOptional(F,W,"bindMatrix"),te.setOptional(F,W,"bindMatrixInverse");let me=W.skeleton;me&&(me.boneTexture===null&&me.computeBoneTexture(),te.setValue(F,"boneTexture",me.boneTexture,zt))}W.isBatchedMesh&&(te.setOptional(F,W,"batchingTexture"),te.setValue(F,"batchingTexture",W._matricesTexture,zt),te.setOptional(F,W,"batchingIdTexture"),te.setValue(F,"batchingIdTexture",W._indirectTexture,zt),te.setOptional(F,W,"batchingColorTexture"),W._colorsTexture!==null&&te.setValue(F,"batchingColorTexture",W._colorsTexture,zt));let vi=Y.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&L.update(W,Y,Xe),(rn||At.receiveShadow!==W.receiveShadow)&&(At.receiveShadow=W.receiveShadow,te.setValue(F,"receiveShadow",W.receiveShadow)),(H.isMeshStandardMaterial||H.isMeshLambertMaterial||H.isMeshPhongMaterial)&&H.envMap===null&&D.environment!==null&&(Fe.envMapIntensity.value=D.environmentIntensity),Fe.dfgLUT!==void 0&&(Fe.dfgLUT.value=Av()),rn){if(te.setValue(F,"toneMappingExposure",C.toneMappingExposure),At.needsLights&&Kd(Fe,wn),ft&&H.fog===!0&&ct.refreshFogUniforms(Fe,ft),ct.refreshMaterialUniforms(Fe,H,ot,ut,b.state.transmissionRenderTarget[M.id]),At.needsLights&&At.numLightProbeGrids>0){let me=w,Ce=0;for(let Ci of b.state.lightProbeGridArray)Ci.texture!==null&&(me.textures[Ce]=Ci.texture,me.min[Ce]=Ci.boundingBox.min,me.max[Ce]=Ci.boundingBox.max,me.resolution[Ce]=Ci.resolution,me.intensity[Ce]=Ci.intensity,Ce++);for(let Ci in me)me[Ci].length=Ce;Fe.probesSH.value=me.textures,Fe.probesMin.value=me.min,Fe.probesMax.value=me.max,Fe.probesResolution.value=me.resolution,Fe.probesIntensity.value=me.intensity}ds.upload(F,th(At),Fe,zt)}if(H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ds.upload(F,th(At),Fe,zt),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&te.setValue(F,"center",W.center),te.setValue(F,"modelViewMatrix",W.modelViewMatrix),te.setValue(F,"normalMatrix",W.normalMatrix),te.setValue(F,"modelMatrix",W.matrixWorld),H.uniformsGroups!==void 0){let me=H.uniformsGroups;for(let Ce=0,Ci=me.length;Ce<Ci;Ce++){let nh=me[Ce];vt.update(nh,Xe),vt.bind(nh,Xe)}}return Xe}function Kd(M,D){M.ambientLightColor.needsUpdate=D,M.sunLights.needsUpdate=D,M.sunLightShadows.needsUpdate=D,M.directionalLights.needsUpdate=D,M.directionalLightShadows.needsUpdate=D,M.pointLights.needsUpdate=D,M.pointLightShadows.needsUpdate=D,M.spotLights.needsUpdate=D,M.spotLightShadows.needsUpdate=D,M.rectAreaLights.needsUpdate=D,M.hemisphereLights.needsUpdate=D}function Jd(M){return M.isMeshLambertMaterial||M.isMeshToonMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isShadowMaterial||M.isShaderMaterial&&M.lights===!0}this.getActiveCubeFace=function(){return O},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(M,D,Y){let H=Nt.get(M);H.__autoAllocateDepthBuffer=M.resolveDepthBuffer===!1,H.__autoAllocateDepthBuffer===!1&&(H.__useRenderToTexture=!1),Nt.get(M.texture).__webglTexture=D,Nt.get(M.depthTexture).__webglTexture=H.__autoAllocateDepthBuffer?void 0:Y,H.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(M,D){let Y=Nt.get(M);Y.__webglFramebuffer=D,Y.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(M,D=0,Y=0){U=M,O=D,R=Y;let H=null,W=!1,ft=!1;if(M){let pt=Nt.get(M);if(pt.__useDefaultFramebuffer!==void 0){lt.bindFramebuffer(F.FRAMEBUFFER,pt.__webglFramebuffer),Q.copy(M.viewport),at.copy(M.scissor),wt=M.scissorTest,lt.viewport(Q),lt.scissor(at),lt.setScissorTest(wt),B=-1;return}else if(pt.__webglFramebuffer===void 0)zt.setupRenderTarget(M);else if(pt.__hasExternalTextures)zt.rebindTextures(M,Nt.get(M.texture).__webglTexture,Nt.get(M.depthTexture).__webglTexture);else if(M.depthBuffer){let Bt=M.depthTexture;if(pt.__boundDepthTexture!==Bt){if(Bt!==null&&Nt.has(Bt)&&(M.width!==Bt.image.width||M.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");zt.setupDepthRenderbuffer(M)}}let _t=M.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let It=Nt.get(M).__webglFramebuffer;M.isWebGLCubeRenderTarget?(Array.isArray(It[D])?H=It[D][Y]:H=It[D],W=!0):M.samples>0&&zt.useMultisampledRTT(M)===!1?H=Nt.get(M).__webglMultisampledFramebuffer:Array.isArray(It)?H=It[Y]:H=It,Q.copy(M.viewport),at.copy(M.scissor),wt=M.scissorTest}else Q.copy(Pt).multiplyScalar(ot).round(),at.copy(Mt).multiplyScalar(ot).round(),wt=Vt;if(Y!==0&&(H=N),lt.bindFramebuffer(F.FRAMEBUFFER,H)&&lt.drawBuffers(M,H),lt.viewport(Q),lt.scissor(at),lt.setScissorTest(wt),W){let pt=Nt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,pt.__webglTexture,Y)}else if(ft){let pt=D;for(let _t=0;_t<M.textures.length;_t++){let It=Nt.get(M.textures[_t]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+_t,It.__webglTexture,Y,pt)}}else if(M!==null&&Y!==0){let pt=Nt.get(M.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,pt.__webglTexture,Y)}B=-1};function ih(M){let D=Nt.get(M);return(D.__readFormat!==M.format||D.__readType!==M.type)&&(D.__readFormat=M.format,D.__readType=M.type,D.__formatReadable=se.textureFormatReadable(M.format),D.__typeReadable=se.textureTypeReadable(M.type)),D}this.readRenderTargetPixels=function(M,D,Y,H,W,ft,Tt,pt=0){if(!(M&&M.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);try{let Bt=M.textures[pt],Kt=Bt.format,Ct=Bt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Yt=ih(Bt);if(Yt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Yt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=M.width-H&&Y>=0&&Y<=M.height-W&&F.readPixels(D,Y,H,W,rt.convert(Kt),rt.convert(Ct),ft)}finally{lt.bindFramebuffer(F.READ_FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(M,D,Y,H,W,ft,Tt,pt=0){if(!(M&&M.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Nt.get(M).__webglFramebuffer;if(M.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(D>=0&&D<=M.width-H&&Y>=0&&Y<=M.height-W){let It=lt.getBoundFramebuffer(F.READ_FRAMEBUFFER);lt.bindFramebuffer(F.READ_FRAMEBUFFER,_t);let Bt=M.textures[pt],Kt=Bt.format,Ct=Bt.type;M.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+pt);let Yt=ih(Bt);if(Yt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Yt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let be=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.bufferData(F.PIXEL_PACK_BUFFER,ft.byteLength,F.STREAM_READ),F.readPixels(D,Y,H,W,rt.convert(Kt),rt.convert(Ct),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),lt.bindFramebuffer(F.READ_FRAMEBUFFER,It);let fe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await lu(F,fe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,be),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ft),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(be),F.deleteSync(fe),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(M,D=null,Y=0){let H=Math.pow(2,-Y),W=Math.floor(M.image.width*H),ft=Math.floor(M.image.height*H),Tt=D!==null?D.x:0,pt=D!==null?D.y:0;zt.setTexture2D(M,0),lt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,Tt,pt,W,ft),lt.unbindTexture()},this.copyTextureToTexture=function(M,D,Y=null,H=null,W=0,ft=0){let Tt,pt,_t,It,Bt,Kt,Ct,Yt,be,fe=M.isCompressedTexture?M.mipmaps[ft]:M.image;if(Y!==null)Tt=Y.max.x-Y.min.x,pt=Y.max.y-Y.min.y,_t=Y.isBox3?Y.max.z-Y.min.z:1,It=Y.min.x,Bt=Y.min.y,Kt=Y.isBox3?Y.min.z:0;else{let te=Math.pow(2,-W);Tt=Math.floor(M.width*te),pt=Math.floor(M.height*te),M.isDataArrayTexture?_t=fe.depth:M.isData3DTexture?_t=Math.floor(fe.depth*te):_t=1,It=0,Bt=0,Kt=0}H!==null?(Ct=H.x,Yt=H.y,be=H.z):(Ct=0,Yt=0,be=0);let ue=rt.convert(D.format),qe=rt.convert(D.type),At;D.isData3DTexture?(zt.setTexture3D(D,0),At=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(zt.setTexture2DArray(D,0),At=F.TEXTURE_2D_ARRAY):(zt.setTexture2D(D,0),At=F.TEXTURE_2D),lt.activeTexture(F.TEXTURE0),lt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),lt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),lt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let je=lt.getParameter(F.UNPACK_ROW_LENGTH),re=lt.getParameter(F.UNPACK_IMAGE_HEIGHT),bn=lt.getParameter(F.UNPACK_SKIP_PIXELS),Xe=lt.getParameter(F.UNPACK_SKIP_ROWS),gr=lt.getParameter(F.UNPACK_SKIP_IMAGES);lt.pixelStorei(F.UNPACK_ROW_LENGTH,fe.width),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,fe.height),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,It),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Bt),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,Kt);let rn=M.isDataArrayTexture||M.isData3DTexture,wn=D.isDataArrayTexture||D.isData3DTexture;if(M.isDepthTexture){let te=Nt.get(M),Fe=Nt.get(D),vi=Nt.get(te.__renderTarget),me=Nt.get(Fe.__renderTarget);lt.bindFramebuffer(F.READ_FRAMEBUFFER,vi.__webglFramebuffer),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,me.__webglFramebuffer);for(let Ce=0;Ce<_t;Ce++)rn&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(M).__webglTexture,W,Kt+Ce),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Nt.get(D).__webglTexture,ft,be+Ce)),F.blitFramebuffer(It,Bt,It+Tt,Bt+pt,Ct,Yt,Ct+Tt,Yt+pt,F.DEPTH_BUFFER_BIT,F.NEAREST);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(W!==0||M.isRenderTargetTexture||Nt.has(M)){let te=Nt.get(M),Fe=Nt.get(D);lt.bindFramebuffer(F.READ_FRAMEBUFFER,k),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,q);for(let vi=0;vi<_t;vi++)rn?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,te.__webglTexture,W,Kt+vi):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,te.__webglTexture,W),wn?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Fe.__webglTexture,ft,be+vi):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Fe.__webglTexture,ft),W!==0?F.blitFramebuffer(It,Bt,It+Tt,Bt+pt,Ct,Yt,Ct+Tt,Yt+pt,F.COLOR_BUFFER_BIT,F.NEAREST):wn?F.copyTexSubImage3D(At,ft,Ct,Yt,be+vi,It,Bt,Tt,pt):F.copyTexSubImage2D(At,ft,Ct,Yt,It,Bt,Tt,pt);lt.bindFramebuffer(F.READ_FRAMEBUFFER,null),lt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else wn?M.isDataTexture||M.isData3DTexture?F.texSubImage3D(At,ft,Ct,Yt,be,Tt,pt,_t,ue,qe,fe.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(At,ft,Ct,Yt,be,fe.width,fe.height,_t,ue,fe.data):F.texSubImage3D(At,ft,Ct,Yt,be,Tt,pt,_t,ue,qe,fe):M.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ft,Ct,Yt,Tt,pt,ue,qe,fe.data):M.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ft,Ct,Yt,fe.width,fe.height,ue,fe.data):F.texSubImage2D(F.TEXTURE_2D,ft,Ct,Yt,Tt,pt,ue,qe,fe);lt.pixelStorei(F.UNPACK_ROW_LENGTH,je),lt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),lt.pixelStorei(F.UNPACK_SKIP_PIXELS,bn),lt.pixelStorei(F.UNPACK_SKIP_ROWS,Xe),lt.pixelStorei(F.UNPACK_SKIP_IMAGES,gr),ft===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(At),lt.unbindTexture()},this.initRenderTarget=function(M){Nt.get(M).__webglFramebuffer===void 0&&zt.setupRenderTarget(M)},this.initTexture=function(M){M.isCubeTexture?zt.setTextureCube(M,0):M.isData3DTexture?zt.setTexture3D(M,0):M.isDataArrayTexture||M.isCompressedArrayTexture?zt.setTexture2DArray(M,0):zt.setTexture2D(M,0),lt.unbindTexture()},this.resetState=function(){O=0,R=0,U=null,lt.reset(),mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}};var Te=`
#define PI 3.14159265359
#define sat(x) clamp(x, 0.0, 1.0)

float hash11(float p) { p = fract(p * .1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }

float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3. - 2. * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), f.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), f.x), f.y);
}
vec3 lin(vec3 c) { return c * (c * (c * .305306011 + .682171111) + .012522878); }
vec3 srgb(vec3 c) { c = max(c, 0.); return max(1.055 * pow(c, vec3(.416666667)) - .055, 0.); }
vec3 tonemap(vec3 x) { return sat((x * (2.51 * x + .03)) / (x * (2.43 * x + .59) + .14)); }

// Distance color scale used everywhere on the page: near is red, far is blue.
vec3 depthRamp(float t) {
  t = sat(t);
  vec3 a = vec3(.925, .137, .114), b = vec3(.965, .522, .082), y = vec3(1., .780, .125), c = vec3(.055, .640, .443), d = vec3(.067, .341, .871);
  if (t < .25) return mix(a, b, t * 4.);
  if (t < .45) return mix(b, y, (t - .25) * 5.);
  // Yellow to green goes through lime, not mud.
  if (t < .70) return mix(y, c, (t - .45) * 4.) + vec3(.04, .16, -.02) * (1. - abs((t - .575) * 8.));
  return mix(c, d, (t - .70) / .30);
}
`,go=`
const vec3 LAMP = vec3(-.4953, .6142, .6142), KEY = vec3(1., .965, .905), FILL = vec3(.135, .148, .180);
// Colors stay as printed until they get close to white.
vec3 expose(vec3 c) {
  float m = max(c.r, max(c.g, c.b)), k = .78;
  if (m > k) c *= (k + (1. - k) * (1. - exp(-(m - k) / (1. - k)))) / m;
  return srgb(c);
}`,Xu=`
varying vec2 vUv;
void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }
`;var Yu=new pi(-1,1,1,-1,0,1),$u=new we;$u.setAttribute("position",new ee(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3));var ne=class{constructor(t,e,i={}){this.material=new pe({vertexShader:Xu,fragmentShader:t,uniforms:e,depthTest:!1,depthWrite:!1,...i}),this.u=this.material.uniforms,this.scene=new Ue,this.mesh=new ye($u,this.material),this.mesh.frustumCulled=!1,this.scene.add(this.mesh)}compile(t){return t.compileAsync(this.scene,Yu)}render(t,e=null){t.setRenderTarget(e),t.render(this.scene,Yu)}};function vo(s,t,{linear:e=!0,depth:i=!1,samples:n=0,type:r=Qe,count:a=1}={}){return new Re(Math.max(1,s|0),Math.max(1,t|0),{type:r,format:Ve,depthBuffer:i,stencilBuffer:!1,samples:n,count:a,minFilter:e?xe:ie,magFilter:e?xe:ie,wrapS:Ze,wrapT:Ze,generateMipmaps:!1})}var Vi=class{constructor(t,e,i){this.read=vo(t,e,i),this.write=vo(t,e,i)}flip(){[this.read,this.write]=[this.write,this.read]}setSize(t,e){this.read.setSize(t,e),this.write.setSize(t,e)}};var Ev=(s,t=0,e=1)=>Math.max(t,Math.min(e,s));function Zu(s=!1){try{let e=document.createElement("canvas").getContext("webgl2");if(!e||!e.getExtension("EXT_color_buffer_float")&&!e.getExtension("EXT_color_buffer_half_float"))return!1;let i=e.getExtension("WEBGL_debug_renderer_info"),n=String(e.getParameter(i?i.UNMASKED_RENDERER_WEBGL:e.RENDERER));return e.getExtension("WEBGL_lose_context")?.loseContext(),s||!/swiftshader|llvmpipe|softpipe|basic render/i.test(n)}catch{return!1}}var Cv=`
precision highp float; uniform vec2 uEdge, uSoft; uniform float uTall, uShow; varying vec2 vUv;
float ease(float t) { t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }
void main() { float y = (1. - vUv.y) * uTall; gl_FragColor = vec4(0., 0., 0., ease((y - uEdge.x) / uSoft.x) * ease((uEdge.y - y) / uSoft.y) * uShow); }`,xo=class{constructor(t,{lite:e=!1}={}){Wt.enabled=!1;let i=new fs({canvas:t,alpha:!0,antialias:!0,stencil:!1,powerPreference:"high-performance"});i.outputColorSpace=Ji,i.autoClear=!1,i.setClearColor(0,0),this.gl=i,this.canvas=t,this.lite=e,this.edges=new ne(Cv,{uEdge:{value:new gt},uSoft:{value:new gt(1,1)},uTall:{value:1},uShow:{value:1}},{transparent:!0,blending:Ui,blendSrc:ba,blendDst:Hs}),this.edges.compile(i).catch(()=>{}),this.sections=[],this.ticks=[],this.paused=!1,this.top=Math.min(devicePixelRatio||1,e?1.6:1.75),this.ratio=this.top,this.slow=0,this.fast=0,this.frames=0,this.since=0,this.mean=0,this.long=0,this.tried=[],this.wait=0,this.probe=0,this.pixel=new Uint8Array(4),this.settled=!1,this.last=0,this.running=!1,this.loop=this.loop.bind(this);let n;t.addEventListener("webglcontextlost",a=>{a.preventDefault(),this.running=!1,n=setTimeout(()=>this.onLost?.(),1500)}),t.addEventListener("webglcontextrestored",()=>{clearTimeout(n),location.reload()}),document.addEventListener("visibilitychange",()=>{this.last=0});let r;addEventListener("resize",()=>{clearTimeout(r),r=setTimeout(()=>this.resize(),120)})}add({el:t,track:e,update:i,soft:n=r=>[r*.5,r*.5]}){let r={el:t,track:e,update:i,soft:n,scene:null,p:0,raw:0,fresh:!0,on:!1,show:0};return this.sections.push(r),this.sections.sort((a,o)=>a.el.compareDocumentPosition(o.el)&4?-1:1),r}attach(t,e){return e.setSize(this.w,this.h,this.ratio),t.scene=e,t}start(){this.resize(),this.running=!0,requestAnimationFrame(this.loop)}resize(t){let e=this.canvas.clientWidth,i=this.canvas.clientHeight;if(!(!e||!i||!t&&e===this.w&&i===this.h)){this.w=e,this.h=i,this.gl.setPixelRatio(this.ratio),this.gl.setSize(e,i,!1);for(let n of this.sections)n.scene?.setSize(e,i,this.ratio);this.onResize?.()}}tune(t){if(this.capped)return;if(this.wait>0){this.wait-=t;return}if(this.long=t>120?this.long+1:0,this.since+=t,++this.frames<40&&this.since<1500||this.long&&this.long<4)return;this.mean=this.mean?this.mean+(t-this.mean)*.06:t,t>21?(this.slow+=Math.max(1,t/50),this.fast=0):(this.slow=Math.max(0,this.slow-.5),this.fast+=t<17.6?1:0),this.slow<20&&(this.asked=!1);let e=this.ratio,i=Math.min(this.top,this.ceiling||this.top);if(this.slow>28){if(!this.asked){this.asked=!0,this.cost=1/0,this.probe=3;return}if(this.probe)return;let n=this.cost<this.mean*.3;if(!n&&this.ratio>.75)this.tried.push([this.ratio,this.mean]),this.ratio=this.mean>60?.75:Math.max(.75,this.ratio*.82),this.ceiling=this.ratio*1.08;else if(!n&&this.mean>110&&this.settled){this.running=!1,this.onLost?.();return}else{let r=this.tried.find(([,a])=>a>this.mean*.7&&a<this.mean*1.07);r?(this.ratio=r[0],this.capped=!0):(n||this.settled)&&(this.wait=1e4)}}else if(this.fast>900&&this.ratio<i)this.ratio=Math.min(i,this.ratio*1.08);else return;this.asked=!1,this.slow=this.fast=this.frames=this.since=this.mean=0,this.ratio!==e&&this.resize(!0)}time(t){let{gl:e}=this,i=e.getContext();e.setRenderTarget(null),i.readPixels(0,0,1,1,i.RGBA,i.UNSIGNED_BYTE,this.pixel),this.cost=Math.min(this.cost,performance.now()-t),this.probe--}soften(t,e,i,n,r){let{gl:a,w:o,h:l}=this,c=this.edges.u,[h,d]=t.soft(l,Math.max(0,innerHeight-e.bottom));t.show=Math.min(1,t.show+r/.7);let f=t.show<1,g=e.top+h>i,u=e.bottom-d<n;if(!f&&!g&&!u)return;let x=Math.max(0,(f||g?i:e.bottom-d)-2),p=Math.min(l,(f||u?n:e.top+h)+2);c.uEdge.value.set(e.top,e.bottom),c.uSoft.value.set(Math.max(h,.01),Math.max(d,.01)),c.uTall.value=l,c.uShow.value=t.show*t.show*(3-2*t.show),a.setRenderTarget(null),a.setScissorTest(!0),a.setScissor(0,l-p,o,p-x),a.setViewport(0,0,o,l),this.edges.render(a,null)}progress(t,e){if(!t.track)return 0;let i=t.track.getBoundingClientRect();return Ev(-i.top/Math.max(1,i.height-e))}loop(t){if(!this.running)return;requestAnimationFrame(this.loop);let e=this.last?t-this.last:16.7;this.last=t;let i=Math.min(.05,e/1e3),{gl:n,w:r,h:a}=this,o=innerHeight,l=this.probe?performance.now():0,c=!1;for(let h of this.sections){let d=h.el.getBoundingClientRect(),f=!h.on;if(h.on=d.bottom>0&&d.top<a,h.raw=this.progress(h,o),h.p=h.fresh||f||!h.on?h.raw:h.p+(h.raw-h.p)*(1-Math.exp(-i*11)),Math.abs(h.raw-h.p)<1e-5&&(h.p=h.raw),h.fresh=!1,h.on&&h.update?.(h,i),!h.on||!h.scene){h.scene&&(h.show=1);continue}c||(n.setRenderTarget(null),n.setScissorTest(!1),n.clear()),h.scene.update(this.paused?0:i,i);let g=Math.max(0,d.top),u=Math.min(a,d.bottom);h.scene.render({x:0,y:a-u,w:r,h:u-g}),this.soften(h,d,g,u,i),h.live||(h.live=!0,h.el.classList.add("has-scene")),c=!0}!c&&this.drawn&&(n.setRenderTarget(null),n.setScissorTest(!1),n.clear()),this.drawn=c,c&&this.probe&&this.time(l);for(let h of this.ticks)h(i);c&&!document.hidden&&this.tune(e),this.ready||(this.ready=!0,this.onReady?.())}};var Rv='<svg viewBox="0 0 24 26" aria-hidden="true"><path d="M3 2.6v18.2l4.9-4.6 3.3 7.4 3.7-1.7-3.3-7.2h6.9z" fill="currentColor" stroke="#fff" stroke-width="1.8" stroke-linejoin="round"/></svg>',Pv=s=>s<.5?4*s*s*s:1-(-2*s+2)**3/2,yo=class{constructor(t){this.layer=t,this.rush=!1,this.items=new Set,this.waiting=new Set}agent(t,e,i){let n=new xc(this,t,e,i);return this.items.add(n.el),n}wait(t){return this.rush?Promise.resolve():new Promise(e=>{let i=()=>{clearTimeout(n),this.waiting.delete(i),e()},n=setTimeout(i,t);this.waiting.add(i)})}tween(t,e,i=Pv){return new Promise(n=>{let r=performance.now(),a=()=>{let o=this.rush?1:Math.min(1,(performance.now()-r)/t);e(i(o),o),o<1?requestAnimationFrame(a):n()};a()})}finish(){this.rush=!0;for(let t of[...this.waiting])t()}clear(){for(let t of this.items)t.classList.add("is-gone"),setTimeout(()=>t.remove(),320);this.items.clear()}},xc=class{constructor(t,e,i,n="#fff"){this.crew=t,this.x=innerWidth/2,this.y=innerHeight+60,this.el=document.createElement("div"),this.el.className="agent",this.el.style.setProperty("--c",i),this.el.style.setProperty("--t",n),this.el.innerHTML=`${Rv}<span></span>`,this.tag=this.el.lastChild,this.tag.textContent=e,this.color=i,this.ink=n,t.layer.append(this.el),this.wide=this.tag.offsetWidth,this.put(this.x,this.y)}put(t,e){return this.x=t,this.y=e,this.el.style.transform=`translate(${t.toFixed(1)}px, ${e.toFixed(1)}px)`,this}aim(t,e){if(t<0||t>innerWidth||e<0||e>innerHeight)return;let i=t+25+this.wide>innerWidth,n=e+52>innerHeight,r=i?-this.wide-(n?23:17):0,a=n?Math.min(-22,innerHeight-52-e):i?15:0;this.tag.style.transform=`translate(${r}px, ${a}px)`}ride(t,e){let i=Math.min(0,innerWidth-27-this.wide-t),n=e+58>innerHeight?-50:Math.min(8,-i*.3);this.tag.style.transition="none",this.tag.style.transform=`translate(${i}px, ${n}px)`,this.put(t,e)}go(t,e,i,n){let r=this.x,a=this.y,o=t-r,l=e-a,c=Math.hypot(o,l)||1,h=i??Math.min(720,170+c*.62),d=Math.min(46,c*.1)*(o*l>0?1:-1);return this.aim(t,e),this.crew.tween(h,f=>{let g=Math.sin(Math.PI*f)*d;this.put(r+o*f-l/c*g,a+l*f+o/c*g),n?.(f)})}async press(){this.el.classList.add("is-down"),await this.crew.wait(90),this.el.classList.remove("is-down")}async drag(t,{ms:e=620,during:i,keep:n=!1,mm:r,bare:a=!1}={}){await this.go(t.x,t.y),this.el.classList.add("is-down");let o=document.createElement("div"),l=document.createElement("output");o.className="agent-box",o.classList.toggle("is-low",t.y+t.h+36>innerHeight),o.style.setProperty("--c",this.color),o.style.setProperty("--t",this.ink),o.append(l),this.crew.layer.append(o),this.crew.items.add(o),r&&innerWidth<600&&(a=!0);let c=(f,g)=>r?`${Math.round(f/t.w*r[0])} \xD7 ${Math.round(g/t.h*r[1])} mm`:`${Math.round(f)} \xD7 ${Math.round(g)}`,h=(17+c(t.w,t.h).length*7.2)/2;await this.go(t.x+t.w,t.y+t.h,e,f=>{let g=Math.max(0,this.x-t.x),u=Math.max(0,this.y-t.y),x=t.x+g/2,p=Math.max(0,h+6-x),m=Math.max(0,x+h+6-innerWidth);o.style.cssText+=`;left:${t.x}px;top:${t.y}px;width:${g}px;height:${u}px;--dx:${p-m}px`,l.textContent=c(g,u),l.hidden=a||g/2+15<h+p||u<12,i?.(f)}),this.el.classList.remove("is-down");let d=()=>{this.crew.items.delete(o),o.classList.add("is-gone"),setTimeout(()=>o.remove(),220)};return n||this.crew.wait(200).then(d),d}leave(t=1){return this.go(t>0?innerWidth+80:-160,this.y-60+Math.random()*120,520).then(()=>this.el.remove())}};function _o(s){if(s.dataset.split)return[...s.querySelectorAll(".w")];s.dataset.split="1";let t=[],e=i=>{for(let n of[...i.childNodes])if(n.nodeType===3){let r=document.createDocumentFragment();for(let a of n.textContent.split(/(\s+)/)){if(!a)continue;if(/^\s+$/.test(a)){r.append(a);continue}let o=document.createElement("span");o.className="w",o.textContent=a,t.push(o),r.append(o)}n.replaceWith(r)}else n.nodeType===1&&e(n)};return e(s),t}var Lv=(s,t=0)=>{let e=s.getBoundingClientRect();return{x:e.left-t,y:e.top-t,w:e.width+t*2,h:e.height+t*2}};async function vc(s,t,e,i){let n=_o(e);for(let r of n){if(!s.rush){let a=r.getBoundingClientRect(),o=[a.right+5,a.bottom-6];t.aim(...o),t.put(...o)}r.classList.add("is-set"),await s.wait(i)}}var Ku=[["Vehicles","#1157de","#fff",[["radar","camera","us1","us2"],["plate","caliper"]]],["Energy","#f68515","#171006",[["gpu"],["c18650","c26650","c21700","coin0","coin1","coin2"],["pole"]]],["Health care","#d91a15","#fff",[["panel"],["steth"]]],["Finance","#0a7a55","#fff",[["form","paper","pen"]]],["Security","#6a49e6","#fff",[["tablet"]]]];async function td({layer:s,scene:t,onScene:e}){let i=document.documentElement,n=document.querySelector(".hero-copy"),[r,a,o]=[".hero-name",".hero-line",".hero-who"].map(P=>n.querySelector(P)),l=[...a.querySelectorAll("a")],c=new yo(s),h=()=>n.querySelectorAll(".w, li");[r,a,o].forEach(_o);for(let P of h())P.classList.remove("is-set");i.classList.add("is-building"),i.classList.remove("will-build");let d=document.createElement("button");d.type="button",d.className="skip-build",d.textContent="Skip",document.body.append(d);let f,g=new Promise(P=>{f=P}),u=P=>{P?.type==="keydown"&&!["Escape","Enter"," ","Tab","ArrowDown","PageDown"].includes(P.key)||(c.finish(),f(null))};d.addEventListener("click",u);let x=["keydown","wheel","touchmove"];for(let P of x)addEventListener(P,u,{passive:!0});let p=()=>{scrollY>40&&u()};addEventListener("scroll",p,{passive:!0});let m=innerWidth,y=innerHeight,T=m/y<=1.1,w=c.agent("Copy","#101426").put(-90,y*(T?.3:.6)),A=Ku.map(([P,C,I,z],N)=>{let k=c.agent(P,C,I),q=N/(Ku.length-1);return k.put(T?m*(.1+.8*q):m+40,T?y+60:y*(.12+.72*q)),{a:k,jobs:z,i:N,place:T?[m*(.08+.5*(N*2%5)/4),y*(.52+.34*q)]:[m*(.58+.26*(N*2%5)/4),y*(.16+.66*q)]}}),b=null,v=null,S=0;try{let P=(async()=>{let O=await w.drag(Lv(n,8),{ms:380,keep:!0});await vc(c,w,r,120),await vc(c,w,a,46),await vc(c,w,o,15);for(let R of n.querySelectorAll("li")){let U=R.getBoundingClientRect();await w.go(U.right-6,U.bottom-8,90),R.classList.add("is-set")}O(),w.leave(-1)})();if(A.forEach(O=>c.wait(120+O.i*90).then(()=>O.a.go(...O.place,640))),b=await Promise.race([t,g]),!b)return;v=b.liquid,b.blank=!0,b.guard=0,v.dyeKeep=1,v.drain=0,v.fill(1),S=setInterval(()=>{v.active=3},500),e(b),await c.wait(220),await Promise.all(A.map(async({a:O,jobs:R,i:U})=>{await c.wait(U*70),l[U]?.classList.add("is-seen");for(let B of R){let X=b.boxOf(...B),Q=Math.max(8,X.x),at=Math.max(8,X.y),wt={x:Q,y:at,w:Math.min(m-8,X.x+X.w)-Q,h:Math.min(y-8,X.y+X.h)-at};if(wt.w<24||wt.h<24){b.show(B,1);continue}await O.drag(wt,{ms:360+Math.min(200,wt.w*.6),mm:X.mm,during:$=>b.show(B,$)})}l[U]?.classList.remove("is-seen"),c.wait(140).then(()=>O.leave(T&&U<2?-1:1))})),await Promise.all([P,c.wait(380)]),b.labels.quiet=!1,await c.wait(160);let C=c.agent("Light","#ffc21a","#101426").put(m+50,y*.42),I=b.boxOf("panel"),z=Math.min(m-40,I.x+I.w*.86),N=I.y+I.h*.9;await C.go(z,N,440),await C.press(),b.blank=!1;let k=z/m,q=1-N/y;v.level=.001,v.dyeKeep=.9;for(let[O,R]of[...n.querySelectorAll(".w, .btn")].map(U=>[U,U.getBoundingClientRect()])){let U=541*Math.hypot(R.left+R.width/2-z,(R.top+R.height/2-N)*1.52)/y;O.style.setProperty("--far",`${Math.round(Math.min(930,25+U))}ms`)}n.classList.add("is-lit"),await c.tween(1050,(O,R)=>{if(c.rush)return;let U=.05+.5*R*R+.35*R;for(let B=0;B<6;B++){let X=B/6*Math.PI*2+R*2,Q=k+Math.cos(X)*U*1.25*y/m,at=q+Math.sin(X)*U*.8;v.splat(k,q,Q,at,Math.cos(X)*.5,Math.sin(X)*.5,-.22,.05+U*.42)}v.drain=.1+1.5*R*R}),C.leave(1),await c.wait(260)}finally{clearInterval(S),b&&(b.blank=!1,b.guard=1,c.rush&&v.fill(0),v.level=0,v.dyeKeep=.66,v.drain=.05);for(let P of h())P.classList.add("is-set");for(let P of l)P.classList.remove("is-seen");i.classList.remove("is-building"),n.classList.remove("is-lit"),d.remove();for(let P of x)removeEventListener(P,u);removeEventListener("scroll",p),c.clear()}}var Ju={perception:{title:"Perception and ADAS engineer",skills:["PyTorch","C++","OpenCV","Sensor fusion","Kalman filters","CARLA","ROS","Python"]},ml:{title:"Machine learning engineer",skills:["PyTorch","TensorFlow","FastAPI","Docker","AWS","Airflow","MLflow","Spark"]},llm:{title:"LLM and retrieval engineer",skills:["LLMs","NLP","Transformers","PyTorch","FastAPI","Docker","Python"]},health:{title:"Health care AI engineer",skills:["PyTorch","TensorFlow","scikit-learn","XGBoost","OpenCV","CNNs","Python"]},research:{title:"Researcher",skills:["PyTorch","Python","OpenCV","Modelica","Hypothesis testing","CNNs"]},data:{title:"Data scientist",skills:["Python","SQL","Pandas","XGBoost","Time series","Hypothesis testing","Spark","Databricks"]}},oi=s=>s.replace(/\s+/g," ").trim();function ju(s){let t=[];for(let a of document.querySelectorAll("[data-brief]")){let o=a.dataset.brief.split(" ").map(f=>f.split(":")).find(([f])=>f===s);if(!o)continue;let l=a.closest(".exp, .stop, .project, .source li"),c=l.matches(".source li"),h=l.querySelector(c?"a":"h3"),d=c?l.closest(".source-group").querySelector("h3"):l.querySelector(".where");t.push({rank:+o[1],title:oi(h.textContent),place:d?oi(d.textContent):"",text:oi((a===l?a.querySelector("[data-line]"):a).textContent),figures:a===l?[...l.querySelectorAll(".figures div")].map(f=>`${oi(f.querySelector("dd").textContent)} ${oi(f.querySelector("dt").textContent)}`):[],id:l.id,source:l.classList.contains("exp")?"Experience":l.classList.contains("stop")?"Research":c?"Open source":"Projects"})}t.sort((a,o)=>a.rank-o.rank);let e=[],i=0;for(let a of t){let o=e.find(c=>c.id===a.id),l=a.source==="Open source";i===6&&!l||o?.lines.length===3||(l||i++,o?o.lines.push(a.text):e.push({...a,lines:[a.text]}))}let n=[...document.querySelectorAll("[data-paper]")].filter(a=>a.dataset.paper.split(" ").includes(s)).slice(0,3).map(a=>({title:oi(a.querySelector("a").textContent),href:a.querySelector("a").href,note:oi(a.querySelector("p").textContent).split(", first")[0],date:oi(a.querySelector(".when").textContent)})),r=new Set([...document.querySelectorAll(".skill-groups li")].map(a=>oi(a.textContent)));return{...Ju[s],role:s,work:e,papers:n,skills:Ju[s].skills.filter(a=>r.has(a))}}var yn=s=>s.replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),ir=s=>yn(s).replace(/\S*[\p{L}\d][-/][\p{L}\d]\S*/gu,t=>t.length>24?t:`<span class="nowrap">${t}</span>`).replace(/([a-z]) (?=20\d\d\b)/g,"$1&nbsp;");function Qu(s){let t=oi(document.querySelector(".nav-name").textContent),e=i=>`<li><b>${yn(i.title)}${i.place?`, ${yn(i.place.split(",")[0])}`:""}</b>${i.lines.map((n,r)=>`<span class="t">${ir(n)}${!r&&i.figures.length?` ${ir(i.figures.join(", "))}.`:""}</span>`).join(" ")} <a class="src" href="#${i.id}">from ${yn(i.source)}</a></li>`;return`
    <div class="block"><h3>${yn(t)}</h3>
      <p class="sheet-role">${yn(s.title)}</p>
      <p class="sheet-links"><a href="mailto:manognya.l2003@gmail.com">manognya.l2003@gmail.com</a>, <span class="nowrap">Dearborn, Michigan</span></p></div>
    <div class="block"><h4>Relevant work</h4><ul>${s.work.map(e).join("")}</ul></div>
    ${s.papers.length?`<div class="block"><h4>Papers</h4><ul>${s.papers.map(i=>`<li><span class="t">${ir(i.title)}${/\?$/.test(i.title)?"":"."} ${ir(`${i.note}, ${i.date}`)}.</span> <a class="src" href="${yn(i.href)}" target="_blank" rel="noopener" aria-describedby="new-tab">open</a></li>`).join("")}</ul></div>`:""}
    <div class="block"><h4>Skills</h4><p class="t">${s.skills.map(i=>yn(i).replace(/ /g,"&nbsp;")).join(", ")}</p></div>
    <div class="block"><h4>Education</h4><p class="t">${ir("Master of Science in Artificial Intelligence, University of Michigan-Dearborn, December 2026, GPA 3.9/4. Bachelor of Engineering in AI and Machine Learning, Bangalore Institute of Technology, May 2024, GPA 3.6/4.")}</p></div>`}var yc=()=>/^https?:$/.test(location.protocol)&&!/^(localhost|127\.|\[)/.test(location.hostname)?location.origin+location.pathname:document.querySelector('link[rel="canonical"]').href;function ed(s){let t=[];for(let e of s.querySelectorAll(".block"))for(let i of e.querySelectorAll("h3, h4, p, li"))if(i.matches("h4"))t.push("",i.textContent.trim());else if(i.matches("li")){let n=i.querySelector("b"),r=i.querySelector(".src"),a=r?new URL(r.getAttribute("href"),yc()).href:"";t.push(`- ${n?`${oi(n.textContent)}: `:""}${[...i.querySelectorAll(".t")].map(o=>oi(o.textContent)).join(" ")}${a&&` (${a})`}`)}else t.push(oi(i.textContent));return t.join(`
`).trim()}var Mo=class{constructor({layer:t,sheet:e,status:i,tools:n,reduced:r}){Object.assign(this,{layer:t,sheet:e,status:i,tools:n,reduced:r}),this.crew=null}lay(t){this.sheet.innerHTML=Qu(ju(t)),this.sheet.classList.add("is-laid")}async build(t){return this.crew?.finish(),await this.running?.catch(()=>{}),this.running=this.run(t),this.running}async run(t){let e=ju(t),{sheet:i,status:n,tools:r}=this,a=()=>{n.textContent=`The brief is ready: ${e.title}.`,r.hidden=!1};n.textContent="",r.hidden=!0,i.innerHTML=Qu(e),i.classList.remove("is-laid");let o=[...i.querySelectorAll("li")];if(this.reduced()){a();return}let l=new yo(this.layer);this.crew=l,i.inert=!0;let c=[...i.querySelectorAll(".block")],h=c.flatMap(w=>[...w.querySelectorAll("h3, h4, p, li b, .t")]);h.forEach(w=>_o(w));let d=[...i.querySelectorAll(".src")];d.forEach(w=>w.classList.add("is-due"));let f=scrollY,g=()=>{Math.abs(scrollY-f)>40&&l.finish()};addEventListener("scroll",g,{passive:!0});let u=i.getBoundingClientRect(),x=l.agent("Reader","#1157de").put(u.left-60,u.top+40),p=w=>u.right+w+120>innerWidth?innerWidth+30:u.right+w,m=l.agent("Setter","#e51c17").put(p(40),u.top+120),y=l.agent("Checker","#0a7a55").put(p(60),u.top+320),T=w=>w.bottom>0&&w.top<innerHeight;try{let w=(async()=>{for(let v of c){let S=v.getBoundingClientRect();if(!T(S))break;await x.drag({x:S.left-10,y:S.top-4,w:Math.min(S.width+20,innerWidth-S.left),h:Math.min(S.height+8,innerHeight-S.top-8)},{ms:300,bare:!0})}x.leave(-1)})();await l.wait(260);let A=(async()=>{for(let v of h){let S=_o(v);for(let P=0;P<S.length;P+=2){let C=S[Math.min(P+1,S.length-1)];if(!l.rush){let I=C.getBoundingClientRect();m.ride(Math.min(I.right+4,innerWidth-12),Math.min(I.bottom-5,innerHeight-12))}S[P].classList.add("is-set"),C.classList.add("is-set"),await l.wait(13)}}m.leave(1)})(),b=(async()=>{await l.wait(1100);for(let[v,S]of d.entries()){for(;!l.rush&&![...o[v].querySelectorAll(".t .w")].pop()?.classList.contains("is-set");)await l.wait(60);let P=S.getBoundingClientRect();!l.rush&&T(P)&&(await y.go(P.left+P.width*.6,P.top+P.height*.6,170),y.press()),S.classList.remove("is-due")}y.leave(1)})();await Promise.all([w,A,b])}finally{removeEventListener("scroll",g),i.querySelectorAll(".w").forEach(w=>w.classList.add("is-set")),d.forEach(w=>w.classList.remove("is-due")),i.inert=!1,l.clear(),this.crew===l&&a()}}};var Iv=location.protocol==="file:",Dv,Nv=()=>Dv||=new Promise((s,t)=>{let e=document.createElement("script");e.src="js/local.js",e.onload=()=>s(window.localFiles),e.onerror=()=>t(new Error("js/local.js is missing")),document.head.append(e)});async function Fv(s){if(Iv){let t=atob((await Nv())[s]),e=new Uint8Array(t.length);for(let i=0;i<e.length;i++)e[i]=t.charCodeAt(i);return e.buffer}for(let t=500;;t*=3)try{let e=await fetch(`assets/${s}`);if(e.ok)return await e.arrayBuffer();throw e.status<500&&(t=1e9),new Error(`${s}: ${e.status}`)}catch(e){if(t>5e3)throw e;await new Promise(i=>setTimeout(i,t))}}async function Gi(s){let t=new Blob([await Fv(s)],{type:"image/webp"});return createImageBitmap(t,{premultiplyAlpha:"premultiply",colorSpaceConversion:"none"})}var Uv=`
precision highp float; uniform sampler2D tMap; uniform int uWidth; uniform vec2 uEdge;
void main() {
  ivec2 p = ivec2(gl_FragCoord.xy);
  // Compression leaves a trace of coverage where there should be none, most of all at the edges.
  vec2 at = gl_FragCoord.xy, e = min(at, vec2(uWidth, textureSize(tMap, 0).y) - at);
  float a = max(texelFetch(tMap, p + ivec2(uWidth, 0), 0).r * 1.012 - .012, 0.) * smoothstep(uEdge.x, uEdge.y, min(e.x, e.y));
  gl_FragColor = vec4(texelFetch(tMap, p, 0).rgb * a, a);
}`,nr;function _n(s,t=!0){let e=new Be(s);return e.flipY=!1,e.generateMipmaps=t,e.minFilter=t?Ke:xe,e.anisotropy=4,e.needsUpdate=!0,e.onUpdate=()=>{s.close(),e.onUpdate=null},e}var li=async s=>_n(await Gi(s));function _c(s,t,e=[1,5]){nr||=new ne(Uv,{tMap:{value:null},uWidth:{value:1},uEdge:{value:null}},{blending:Ti});let i=t.width/2,n=t.height,r=_n(t,!1),a=new Re(i,n,{type:ze,depthBuffer:!1,generateMipmaps:!0,minFilter:Ke});return nr.u.tMap.value=r,nr.u.uWidth.value=i,nr.u.uEdge.value=e,s.setScissorTest(!1),nr.render(s,a),s.setRenderTarget(null),r.dispose(),a.texture.size=[i,n],a.texture}var Mc=[{name:"cells",ratio:.6099,depth:.475,floor:[-1.8128,-1.14976,1.80072,1.27295],last:[-.8,.6]},{name:"car",ratio:.41505,depth:1.2157,floor:[-1.9837,-1.19561,2.24828,1.15549],last:[-.94,.34]},{name:"tray",ratio:.6648,depth:1.0836,floor:[-1.72512,-1.3352,1.89677,1.18719],last:[-.72,.69]}],rd=.62,rr=.38,kn=1.3,sr=(s,t,e)=>{let i=Math.imul(s,374761393)+Math.imul(t,668265263)+Math.imul(e,1440662683);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296};function gs(s,t,e){let i=Math.floor(s),n=Math.floor(t),r=Math.floor(e),a=g=>g*g*(3-2*g),o=a(s-i),l=a(t-n),c=a(e-r),h=(g,u,x)=>sr(i+g,n+u,r+x),d=(g,u)=>h(0,g,u)*(1-o)+h(1,g,u)*o,f=g=>d(0,g)*(1-l)+d(1,g)*l;return f(0)*(1-c)+f(1)*c}var Ov=(s,t,e)=>gs(s,t,e)*.55+gs(s*2.1+9,t*2.1,e*2.1)*.28+gs(s*4.3,t*4.3+5,e*4.3)*.17;function Bv(s){let t=s;return()=>(t=t*16807%2147483647,t/2147483647)}function Sc(s,t,e,i=0){let n=document.createElement("canvas");n.width=t,n.height=e;let r=n.getContext("2d",{willReadFrequently:!0}),a=i?s.width/2:s.width;return r.imageSmoothingQuality="high",r.drawImage(s,i?a:0,0,a,s.height,0,0,t,e),r.getImageData(0,0,t,e).data}var bc=`
uniform float uAcross;              // cells across a picture
vec2 uvOf(vec2 o, float ratio) { return vec2(o.x, o.y / ratio) * .5 + .5; }
// The pointer eats into whatever it touches: the outer layer around it, and what is inside only right under it.
uniform vec3 uTouch; uniform float uReach;
float touched(vec2 px, float layer) { vec2 d = (px - uTouch.xy) / (uReach * mix(1.3, .70, layer)); return uTouch.z * 1.15 * exp(-dot(d, d)); }
`,id={vert:`
    uniform vec4 uPlace; uniform vec2 uView; varying vec2 vO;
    void main() {
      vO = position.xy * vec2(1.02, uPlace.w * 1.03);
      vec2 px = uPlace.xy + vO * uPlace.z;
      gl_Position = vec4(px.x / uView.x * 2. - 1., 1. - px.y / uView.y * 2., 0., 1.);
    }`,frag:`
    precision highp float; precision highp sampler2D;
    uniform sampler2D tSkin, tCore, tDeep, tCells; uniform vec4 uPlace; uniform vec2 uTilt;
    uniform float uRows, uDepth, uLeave, uGrow, uDot;
    varying vec2 vO; ${bc}
    float deep(vec2 o) { return (texture2D(tDeep, uvOf(o, uPlace.w)).r * 2. - 1.) * uDepth; }
    // How much of a cell shows, near its border: full unless it is loose or its neighbor has gone.
    float rim(float edge, float t, float there, float gone) {
      float loose = max(1. - smoothstep(0., .05, t - gone), 1. - smoothstep(0., .05, uGrow - t));
      return mix(1., smoothstep(0., uDot * mix(1., 1.9, loose), edge), max(loose, 1. - there));
    }
    void main() {
      vec2 o = vO - uTilt * deep(vO);
      o = vO - uTilt * deep(o);
      vec2 uv = uvOf(o, uPlace.w);
      vec4 skin = texture2D(tSkin, uv), core = texture2D(tCore, uv);
      if (uv != clamp(uv, 0., 1.) || max(skin.a, core.a) < .004) discard;
      // The two nearest cells: the one this point belongs to, and the one next door.
      ivec2 c = ivec2(floor((o + vec2(1., uPlace.w)) * uAcross * .5)), top = ivec2(int(uAcross) - 1, int(uRows) - 1), id = c, by = c;
      float d1 = 9., d2 = 9.; vec4 A = vec4(0.), B = A;
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
        ivec2 q = clamp(c + ivec2(x, y), ivec2(0), top); vec4 m = texelFetch(tCells, q, 0); vec2 v = o - m.yz; float d = dot(v, v);
        if (d < d1) { if (q != id) { d2 = d1; B = A; by = id; } d1 = d; A = m; id = q; } else if (d < d2 && q != id) { d2 = d; B = m; by = q; }
      }
      float edge = (sqrt(d2) - sqrt(d1)) * .5;
      vec2 a = uPlace.xy + (A.yz + uTilt * A.w) * uPlace.z, b = uPlace.xy + (B.yz + uTilt * B.w) * uPlace.z;
      vec2 gone = uLeave + vec2(touched(a, 0.), touched(a, 1.)), next = uLeave + vec2(touched(b, 0.), touched(b, 1.));
      float on = step(gone.x, A.x) * step(A.x, uGrow), beside = step(next.x, B.x) * step(B.x, uGrow);
      float t = texelFetch(tCells, id + ivec2(0, int(uRows)), 0).x, u = texelFetch(tCells, by + ivec2(0, int(uRows)), 0).x;
      float in1 = step(gone.y, t) * step(t, uGrow), in2 = step(next.y, u) * step(u, uGrow);
      // A broken edge has a thickness: it catches the light above and is dark below.
      float up = dot(normalize(B.yz - A.yz + 1e-6), vec2(-.45, -.89)) * .5 + .5, lip = 1. - smoothstep(uDot * .6, uDot * 2.6, edge);
      skin.rgb += (1. - beside) * lip * skin.a * mix(-.10, .55, up * up);
      skin *= on * rim(edge, A.x, beside, gone.x);
      core.rgb *= mix(.50, 1., smoothstep(0., .05, gone.x - A.x));    // still in the shade of what was above it
      core.rgb += (1. - in2) * lip * core.a * mix(-.22, .30, up * up);
      core *= in1 * rim(edge, t, in2, gone.y);
      gl_FragColor = skin + core * (1. - skin.a);
      if (gl_FragColor.a < .004) discard;
      gl_FragDepth = gl_FragColor.a > .5 ? .5 - A.w * .15 : 1.;
    }`},ad=`
precision highp sampler2D;
attribute vec4 aC0, aC1, aC2;                    // column, row and layer in each of the three pictures; a random number. All as parts of 255.
uniform vec3 uA, uB; uniform vec4 uPlaceA, uPlaceB; uniform vec2 uView, uTilt, uRows;
uniform sampler2D tCellsA, tCellsB, tSkinA, tSkinB, tCoreA, tCoreB;
uniform float uS, uTime, uFront, uLeave, uPx, uFling; ${Te} ${bc}
void cell(sampler2D cells, vec4 c, float rows, out vec2 at, out float z, out float turn) {
  vec4 a = texelFetch(cells, ivec2(c.xy), 0);
  at = a.yz; z = a.w; turn = c.z > .5 ? texelFetch(cells, ivec2(c.x, c.y + rows), 0).x : a.x;
}
// A flow without sources or sinks, so that pieces stream instead of clumping.
vec3 stream(vec3 q) {
  vec3 v = vec3(sin(q.y * 1.9 + q.z * 1.2), sin(q.z * 2.1 + q.x * 1.5), sin(q.x * 1.7 + q.y * 1.3));
  v += .55 * vec3(sin(q.y * 4.6 + 1.7), sin(q.z * 4.2 + 4.1), sin(q.x * 4.9 + 2.3));
  return v + .28 * vec3(sin(q.z * 11. + 3.), sin(q.x * 10. + 1.), sin(q.y * 12. + 5.));
}
// Where a piece has drifted since it broke off: most stay close and keep the shape, a few blow far away.
// since: how long ago its turn came. size: 0 while it is between two rounds.
vec3 drift(vec2 at, float z, float since, float layer, vec4 r, out float size, out float turned) {
  float free = smoothstep(0., .06, since), round = fract(uTime * mix(.04, .10, r.y) + r.z), go = round + since * .9;
  vec3 d = vec3(.88, -.36, .34) * mix(.05, uFling, r.x * r.x * r.x) * pow(go, 1.3);
  d += stream(vec3(at, z) * 1.6 + d * 1.4 + vec3(uTime * .06, uTime * .03, r.w * .5)) * (.012 + .10 * go) * (.25 + r.w);
  size = mix(1., smoothstep(0., .07, round) * smoothstep(1., .5, round), free) * smoothstep(.0, .06, exp(-since * (2.2 + 5. * layer)) - r.w * .92 * free) * (1. - .3 * layer * free);
  turned = free * go;
  return d * free;
}
vec4 cellIn(vec3 u) { return floor((aC0 * u.x + aC1 * u.y + aC2 * u.z) * 255. + .5); }
struct Piece { vec3 at; float k, size, turned, side, near; vec2 homeA, homeB; float layerA, layerB, n; bool out_; };
// grain: how far from the middle of its cell this piece started.
Piece piece(vec4 r, vec2 grain) {
  Piece p; p.out_ = false;
  vec4 a = cellIn(uA), b = cellIn(uB);
  vec2 atA, atB; float zA, zB, tA, tB;
  cell(tCellsA, a, uRows.x, atA, zA, tA); cell(tCellsB, b, uRows.y, atB, zB, tB);
  atA += grain; atB += grain;
  p.homeA = atA; p.homeB = atB; p.layerA = a.z; p.layerB = b.z;
  vec2 A = uPlaceA.xy + (atA + uTilt * zA) * uPlaceA.z, B = uPlaceB.xy + (atB + uTilt * zB) * uPlaceB.z;
  float since = uLeave + touched(A, a.z) - tA, still = uFront + touched(B, b.z) - tB;
  // When it sets off, and when it has to be there: exactly as its cell goes from one picture and appears in the next.
  float go = ${rd} * max(tA - uFront, 0.) / (${kn} - uFront) + r.w * .05, land = ${rr} + ${(1-rr).toFixed(2)} * (tB + .1) / ${(kn+.1).toFixed(1)};
  float m = uS > 0. ? clamp((uS - go) / max(land - go, .2), 0., 1.) : 0.;
  if ((m <= 0. && since <= 0.) || (m >= 1. && still <= 0.)) return p;
  float sA, sB, wA, wB;
  vec3 dA = drift(atA, zA, min(max(since, 0.), .8), a.z, r, sA, wA), dB = drift(atB, zB, min(max(still, 0.), .8), b.z, r, sB, wB);
  float n = m * m * (3. - 2. * m), air = sin(PI * m), k = mix(uPlaceA.z, uPlaceB.z, n);
  vec3 q = mix(vec3(A, zA * uPlaceA.z) + dA * uPlaceA.z, vec3(B, zB * uPlaceB.z) + dB * uPlaceB.z, n);
  q += stream(vec3(atA * 1.1, r.w * .9) + vec3(uS * 1.3, uTime * .05, m * .8)) * air * (.07 + .20 * r.y) * k;
  q += vec3(.42, -.30, .55) * air * air * (.12 + r.x * r.x) * k;
  // Nearer pieces are larger, and further from the middle.
  float away = mix(dA.z * uPlaceA.z, dB.z * uPlaceB.z, n) + air * air * .25 * k, near = 1. / (1. - clamp(away / (3.4 * k), -.5, .6));
  vec2 mid = mix(uPlaceA.xy, uPlaceB.xy, n); q.xy = mid + (q.xy - mid) * near;
  // The pointer parts the cloud.
  vec2 d = q.xy - uTouch.xy; float l = length(d);
  q.xy += d / max(l, 1.) * exp(-l * l / (uReach * uReach * 1.7)) * uReach * .55 * uTouch.z * max(smoothstep(.0, .2, since), air);
  p.size = mix(mix(sA, 1., smoothstep(0., .10, m)), sB, smoothstep(.86, 1., m)) * near;
  p.turned = mix(wA, wB, n) + air * 1.4; p.at = q; p.k = k; p.n = n; p.near = near; p.side = step(.5, m); p.out_ = p.size > .01;
  return p;
}
void put(vec3 q, float k, float size) {
  gl_Position = vec4(q.x / uView.x * 2. - 1., 1. - q.y / uView.y * 2., -clamp(q.z / k * .3, -.98, .98), 1.);
  gl_PointSize = size * uPx;
}
void hide() { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; }
`,nd={vert:`
    ${ad}
    flat varying ivec2 vCell; flat varying vec4 vInv; flat varying vec4 vHome; flat varying vec3 vLight; flat varying float vHalf;
    void main() {
      vec4 r = vec4(position, aC0.w);
      Piece p = piece(r, vec2(0.));
      vCell = ivec2(0); vInv = vHome = vec4(0.); vLight = vec3(0.); vHalf = 0.;
      if (!p.out_) { hide(); return; }
      bool a = p.side < .5;
      vCell = ivec2(cellIn(a ? uA : uB).xy);
      vHome = vec4(a ? p.homeA : p.homeB, a ? p.layerA : p.layerB, p.side);
      // Turned about an axis of its own.
      vec3 x = normalize(vec3(r.x - .5, r.y - .5, (r.z - .5) * .5) + 1e-3); float g = p.turned * mix(3., 11., r.z), s = sin(g), c = cos(g), i = 1. - c;
      vec3 u = vec3(c + x.x * x.x * i, x.x * x.y * i + x.z * s, x.x * x.z * i - x.y * s), v = vec3(x.x * x.y * i - x.z * s, c + x.y * x.y * i, x.y * x.z * i + x.x * s), n = cross(u, v);
      float det = u.x * v.y - u.y * v.x; det = det < 0. ? min(det, -.16) : max(det, .16);
      float size = p.size * mix(1., .8, sin(PI * p.n));
      vInv = vec4(v.y, -u.y, -v.x, u.x) / det / max(size, .02);
      vec3 f = n.z < 0. ? -n : n, L = normalize(vec3(-.4, -.8, .6)); float lit = dot(f, L) - L.z;
      vLight = vec3(max(1. + lit * .75, .5), pow(max(dot(f, normalize(L + vec3(0., 0., 1.))), 0.), 26.) * .55 * smoothstep(.0, .3, p.turned), step(n.z, 0.));
      float half_ = 1.75 / uAcross * 1.3;                           // no cell reaches further than this from its middle
      vHalf = half_ * max(size, .02);
      put(p.at, p.k, 2. * half_ * size * p.k);
    }`,frag:`
    precision highp float; precision highp sampler2D;
    uniform sampler2D tCellsA, tCellsB, tSkinA, tSkinB, tCoreA, tCoreB; uniform vec4 uPlaceA, uPlaceB; uniform vec2 uRows; uniform vec4 uSizes; ${bc}
    flat varying ivec2 vCell; flat varying vec4 vInv; flat varying vec4 vHome; flat varying vec3 vLight; flat varying float vHalf;
    #define NEAREST(cells, ratio, rows) { ivec2 c = ivec2(floor((o + vec2(1., ratio)) * uAcross * .5)), top = ivec2(int(uAcross) - 1, int(rows) - 1); \\
      for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) { ivec2 q = clamp(c + ivec2(x, y), ivec2(0), top); vec2 v = o - texelFetch(cells, q, 0).yz; float d = dot(v, v); if (d < best) { best = d; id = q; } } }
    void main() {
      vec2 d = mat2(vInv.xy, vInv.zw) * ((gl_PointCoord * 2. - 1.) * vHalf), o = vHome.xy + d;
      if (dot(d, d) > 16. / (uAcross * uAcross)) discard;
      float best = 9.; ivec2 id = ivec2(-1); vec4 t;
      if (vHome.w < .5) {
        NEAREST(tCellsA, uPlaceA.w, uRows.x)
        if (id != vCell) discard;
        vec2 uv = uvOf(o, uPlaceA.w); t = vHome.z > .5 ? textureLod(tCoreA, uv, uSizes.y) : textureLod(tSkinA, uv, uSizes.x);
      } else {
        NEAREST(tCellsB, uPlaceB.w, uRows.y)
        if (id != vCell) discard;
        vec2 uv = uvOf(o, uPlaceB.w); t = vHome.z > .5 ? textureLod(tCoreB, uv, uSizes.w) : textureLod(tSkinB, uv, uSizes.z);
      }
      if (t.a < .4) discard;
      vec3 c = mix(t.rgb / t.a, vec3(.66, .67, .69), vLight.z * .55);          // primer on the back
      gl_FragColor = vec4(clamp(c * vLight.x + vLight.y, 0., 1.), 1.);
    }`},sd={vert:`
    ${ad}
    attribute vec2 aGrain; varying vec4 vC; varying float vSoft;
    vec3 color(sampler2D skin, sampler2D core, vec2 at, float ratio, float layer) {
      vec2 uv = uvOf(at, ratio); vec4 t = layer > .5 ? textureLod(core, uv, 1.5) : textureLod(skin, uv, 2.);
      return t.rgb / max(t.a, .02);
    }
    void main() {
      vec4 r = vec4(position, aC0.w);
      Piece p = piece(r, aGrain * 1.5 / uAcross);
      vC = vec4(0.); vSoft = 0.;
      if (!p.out_) { hide(); return; }
      vec3 c = mix(color(tSkinA, tCoreA, p.homeA, uPlaceA.w, p.layerA), color(tSkinB, tCoreB, p.homeB, uPlaceB.w, p.layerB), smoothstep(.3, .7, p.n));
      float g = p.turned * mix(6., 26., r.y) + r.z * 40., flash = pow(abs(sin(g)), 14.);
      vC = vec4(clamp(c * (.80 + .36 * sin(g * .7)) + flash * .35, 0., 1.), g);
      float size = (1.0 + 2.3 * r.w * r.w * r.w * r.w) * mix(.55, 1., min(p.k / 330., 1.));
      size = max(size * p.size, .9);
      float lens = step(aGrain.x, -.9945) * smoothstep(.10, .5, p.turned);
      if (lens > 0.) { vSoft = 1.; size = mix(9., 24., r.y) * lens * p.size * min(p.k / 330., 1.); p.at.z = p.k * 2.5; vC.rgb = c; }
      put(p.at, p.k, size);
    }`,frag:`
    precision highp float; varying vec4 vC; varying float vSoft;
    void main() {
      vec2 q = gl_PointCoord * 2. - 1.;
      if (vSoft > .5) { gl_FragColor = vec4(vC.rgb, 1.) * (smoothstep(1., .55, length(q)) * .34); return; }
      // A splinter: a triangle with its own turn.
      float s = sin(vC.w), c = cos(vC.w); q = mat2(c, s, -s, c) * q;
      if (max(abs(q.x) * .866 + q.y * .5, -q.y) > .62) discard;
      gl_FragColor = vec4(vC.rgb, 1.);
    }`},kv=`
precision highp float; ${Te}
uniform sampler2D tFloorA, tFloorB; uniform vec4 uPlaceA, uPlaceB, uRectA, uRectB, uLast; uniform vec2 uView; uniform float uLeave, uGrow, uFront, uReach, uLamp; uniform vec3 uTouch;
varying vec2 vUv;
vec3 shade(sampler2D t, vec4 place, vec4 rect, vec2 last, vec2 px, float gone, float grown) {
  vec2 o = (px - place.xy) / place.z, uv = (o - rect.xy) / (rect.zw - rect.xy);
  if (uv != clamp(uv, 0., 1.)) return vec3(1.);
  // Light gets in through every hole, a little ahead of the front. The lamp is on the upper left, so what
  // throws the shadow is up there too.
  vec2 by = clamp(o - vec2(.26, .02), vec2(-1., -place.w), vec2(1., place.w));
  float turn = dot(by, last) * .5 + .5; vec2 d = (px - uTouch.xy) / (uReach * 1.5);
  vec3 dark = 1. - texture2D(t, uv).rgb;                  // stored as a root, which gives faint shadows more steps
  return mix(vec3(1.), 1. - dark * dark, smoothstep(gone - .42, gone + .26, turn) * (1. - smoothstep(grown - .20, grown + .30, turn)) * (1. - .92 * uTouch.z * exp(-dot(d, d))));
}
void main() {
  float to = smoothstep(.3, .7, uGrow / ${kn});
  vec2 px = vec2(vUv.x, 1. - vUv.y) * uView; vec4 at = mix(uPlaceA, uPlaceB, to);
  vec2 s = (px - at.xy - at.z * vec2(.08, .19 * at.w)) / (at.z * vec2(1.24, 1.32 * at.w));
  float pool = exp(-dot(s, s) * 1.05) * uLamp;
  vec3 c = vec3(.345, .372, .418) * (.965 + .07 * noise2(px * .8));
  c *= shade(tFloorA, uPlaceA, uRectA, uLast.xy, px, uLeave, 9.);
  if (uGrow > -.05) c *= shade(tFloorB, uPlaceB, uRectB, uLast.zw, px, uFront, uGrow);
  float a = sat(pool + (hash12(gl_FragCoord.xy) - .5) * .016 * step(.002, pool));
  gl_FragColor = vec4(c * a, a);
}`,So=class{constructor(t,{lite:e=!1}={}){this.gl=t,this.lite=e,this.across=e?96:156,this.dust=e?15e3:62e3,this.pos=0,this.time=5,this.age=0,this.still=!1,this.pointer={x:0,y:0,idle:9},this.touch=new V(0,0,0),this.turn=new gt,this.scroll=0,this.away=0,this.places=Mc.map(()=>({x:0,y:0,k:100})),this.camera=new pi(-1,1,1,-1,0,1)}async prepare(t=()=>Promise.resolve()){let{gl:e,across:i}=this,n=this.lite?"s-":"",r=Bv(20260319);this.things=[];for(let a of Mc){let[o,l,c,h]=await Promise.all([Gi(`studio/${n}${a.name}.webp`),Gi(`studio/${n}${a.name}-in.webp`),Gi(`studio/${a.name}-z.webp`),li(`studio/${a.name}-floor.webp`)]),d=Math.ceil(i*a.ratio),f=Sc(o,i,d,1),g=Sc(l,i,d,1),u=Sc(c,i,d);await t(),this.things.push({...a,rows:d,...this.divide(a,d,f,g,u),tSkin:_c(e,o),tCore:_c(e,l),tDeep:_n(c,!1),tFloor:h}),await t()}return this.scatter(r),await t(),this.build(),this}divide(t,e,i,n,r){let a=this.across,o=a*e,l=new Float32Array(o*8),c=new Float32Array(o),h=[];for(let g=0,u=0;g<e;g++)for(let x=0;x<a;x++,u++){let p=[(x+.5+(sr(x,g,1)-.5)*.8)*2/a-1,(g+.5+(sr(x,g,2)-.5)*.8)*2/a-t.ratio],m=(r[u*4]/127.5-1)*t.depth;c[u]=p[0]*t.last[0]+p[1]*t.last[1]+(Ov(p[0]*2.3+7,p[1]*2.3+7,m*1.6+7)-.5)*.82+(gs(p[0]*26,p[1]*26,3)-.5)*.1+(sr(x,g,3)-.5)*.045,l.set([0,...p,m],u*4),(i[u*4]>30||n[u*4]>30)&&h.push(c[u])}h.sort((g,u)=>g-u);let d=[];for(let g=0;g<o;g++){let u=0,x=h.length-1;for(;u<x;){let w=u+x>>1;h[w]<c[g]?u=w+1:x=w}let p=g%a,m=g/a|0,y=u/(h.length-1),T=Math.min(y+.04+.24*gs(p/9,m/9,3)*gs(p/3,m/3,9)+.02*sr(p,m,5),1.18);l[g*4]=y,l[(o+g)*4]=T,i[g*4]>30&&d.push([p,m,0,y]),n[g*4]>30&&d.push([p,m,1,T])}d.sort((g,u)=>g[3]-u[3]);let f=new rs(l,a,e*2,Ve,ei);return f.minFilter=f.magFilter=ie,f.needsUpdate=!0,{pieces:d,tCells:f}}scatter(t){let e=(n,r,a)=>{let o=new we,l=new Uint16Array(n*4);for(let h=0;h<l.length;h++)l[h]=t()*65535;let c=Uint8Array.from({length:n},()=>t()*255);return o.setAttribute("position",new ee(l,4,!0)),this.things.forEach(({pieces:h},d)=>{let f=new Uint8Array(n*4);for(let g=0;g<n;g++){let u=h[r(g,n,h.length)];f[g*4]=u[0],f[g*4+1]=u[1],f[g*4+2]=u[2],f[g*4+3]=c[g]}o.setAttribute(`aC${d}`,new ee(f,4,!0))}),a&&o.setAttribute("aGrain",new ee(Int8Array.from({length:n*4},()=>t()*254-127),4,!0)),o},i=Math.max(...this.things.map(n=>n.pieces.length));this.flakeShape=e(i,(n,r,a)=>Math.floor(n*a/r));for(let n of this.things)n.pieces=n.pieces.filter((r,a)=>!r[2]||a%5===0);this.dustShape=e(this.dust,(n,r,a)=>Math.min(a-1,Math.floor(((n+t())/r)**1.35*a)),!0)}build(){let t={uAcross:{value:this.across},uTouch:{value:this.touch},uReach:{value:60},uView:{value:new gt(1,1)},uTilt:{value:new gt}},e={transparent:!0,side:Pe,blending:Ui,blendSrc:gn,blendDst:Qi};this.shared=t,this.scene=new Ue;let i=(r,a)=>(r.frustumCulled=!1,r.renderOrder=a,this.scene.add(r),r);this.rests=this.things.map(r=>i(new ye(new Dn(2,2),new pe({vertexShader:id.vert,fragmentShader:id.frag,...e,uniforms:{...t,tSkin:{value:r.tSkin},tCore:{value:r.tCore},tDeep:{value:r.tDeep},tCells:{value:r.tCells},uPlace:{value:new Lt(0,0,100,r.ratio)},uRows:{value:r.rows},uDepth:{value:r.depth},uLeave:{value:0},uGrow:{value:9},uDot:{value:.003}}})),1));let n=this.lu={...t,uA:{value:new V},uB:{value:new V},uPlaceA:{value:new Lt},uPlaceB:{value:new Lt},uRows:{value:new gt},uSizes:{value:new Lt},uS:{value:0},uTime:{value:0},uFront:{value:0},uLeave:{value:0},uPx:{value:1},uFling:{value:1.25}};for(let r of["Cells","Skin","Core"])for(let a of["A","B"])n[`t${r}${a}`]={value:this.things[0][`t${r}`]};this.flakes=i(new as(this.flakeShape,new pe({vertexShader:nd.vert,fragmentShader:nd.frag,uniforms:n})),2),this.specks=i(new as(this.dustShape,new pe({vertexShader:sd.vert,fragmentShader:sd.frag,uniforms:n,...e})),3),this.studio=new ne(kv,{uView:t.uView,uTouch:t.uTouch,uReach:t.uReach,uPlaceA:n.uPlaceA,uPlaceB:n.uPlaceB,uLeave:n.uLeave,uFront:n.uFront,uGrow:{value:-1},uLamp:{value:1},uLast:{value:new Lt},uRectA:{value:new Lt},uRectB:{value:new Lt},tFloorA:{value:this.things[0].tFloor},tFloorB:{value:this.things[0].tFloor}})}async warm(){await Promise.all([this.studio.compile(this.gl),this.gl.compileAsync(this.scene,this.camera)]);for(let t of this.things)for(let e of["tDeep","tCells","tFloor"])this.gl.initTexture(t[e])}setSize(t,e,i){this.w=t,this.h=e,this.pr=i}stand(t,e,i,n,r,a=1/0){let{ratio:o}=Mc[t],l=Math.max(40,Math.min((n-e)/2,(r-i)/2/o,a));this.places[t]={x:(e+n)/2,y:(i+r)/2,k:l}}update(t,e=t){this.time+=t,this.age+=t;let{places:i,things:n,shared:r,lu:a}=this,o=n.length-1,l=Math.max(0,Math.min(o,this.pos)),c=Math.min(o,Math.floor(l+1e-4)),h=Math.min(o,c+1),d=l-c;(d<.001||h===c)&&(d=0);let f=Math.min(1,this.age/1.6),g=.5-.5*Math.cos((this.age+2.4)/14*Math.PI*2),u=this.still?.3:f*f*(3-2*f)*(.09+.43*g**1.5),x=u+(kn-u)*this.away,p=d?x+(kn-x)*Math.min(1,d/rd):x,m=d?-.1+(kn+.1)*Math.max(0,(d-rr)/(1-rr)):-.1,y=this.pointer,T=this.touch;y.idle+=e;let w=y.idle<.9&&!this.still?1:0,A=1-Math.exp(-e*(w?7:1.7)),b=T.z<.02?1:1-Math.exp(-e*9);T.x+=(y.x-T.x)*b,T.y+=(y.y-T.y)*b,T.z+=(w-T.z)*A,r.uView.value.set(this.w,this.h),r.uTilt.value.set(-this.turn.x*.022,-this.turn.y*.012);let v=(C,I)=>C.set(i[I].x,i[I].y+this.scroll,i[I].k,n[I].ratio);this.rests.forEach((C,I)=>{C.visible=I===c||I===h&&d>rr,C.visible&&(v(C.material.uniforms.uPlace.value,I),C.material.uniforms.uDot.value=1/(i[I].k*this.pr),C.material.uniforms.uLeave.value=I===c?p:x,C.material.uniforms.uGrow.value=I===c||m>=kn?9:m)}),v(a.uPlaceA.value,c),v(a.uPlaceB.value,h),r.uReach.value=Math.max(44,Math.min(96,i[c].k*.2)),a.uA.value.set(+(c===0),+(c===1),+(c===2)),a.uB.value.set(+(h===0),+(h===1),+(h===2)),a.uRows.value.set(n[c].rows,n[h].rows);for(let C of["Cells","Skin","Core"])a[`t${C}A`].value=n[c][`t${C}`],a[`t${C}B`].value=n[h][`t${C}`];let S=(C,I)=>Math.max(0,Math.log2(n[C][I].size[0]/(2*i[C].k*this.pr)));a.uSizes.value.set(S(c,"tSkin"),S(c,"tCore"),S(h,"tSkin"),S(h,"tCore")),a.uS.value=d,a.uTime.value=this.time,a.uFront.value=x,a.uLeave.value=p,a.uPx.value=this.pr;let P=this.studio.u;P.uGrow.value=d?m:-.1,P.uLamp.value=1-.8*this.away,P.uRectA.value.set(...n[c].floor),P.uRectB.value.set(...n[h].floor),P.uLast.value.set(...n[c].last,...n[h].last),P.tFloorA.value=n[c].tFloor,P.tFloorB.value=n[h].tFloor}render({x:t,y:e,w:i,h:n}){let r=this.gl;r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.studio.render(r,null),r.clearDepth(),r.render(this.scene,this.camera)}};var wc=["paper","photo","film","tablet","card","news","booklet"],Tc={sentra:{front:"sentra",size:[252,168],round:9,thick:6.4,stuff:"tablet"},chest:{front:"chest",size:[432,288],round:9,stuff:"film"},hand:{front:"hand",size:[240,160],round:6,stuff:"film"},pole:{front:"pole",size:[150,100],round:.8,stuff:"photo"},booklet:{front:"booklet",size:[420,280],round:1.2,thick:2.6,stuff:"booklet"},news:{front:"news",size:[420,280],round:.6,stuff:"news"},monastery:{front:"photo",size:[180,120],round:.8,stuff:"photo"},table:{front:"table",size:[300,200],round:.8,stuff:"paper"},card:{front:"card",height:"card-height",size:[88.9,50.8],round:.7,thick:.9,stuff:"card"}};var zv=`
precision highp float;
${Te}
${wc.map((s,t)=>`#define ${s.toUpperCase()} ${t}`).join(`
`)}
uniform sampler2D tFront, tHeight, tEnv;
uniform mat3 uRot; uniform vec3 uHand, uKey, uFill, uRoom; uniform vec2 uSize;
uniform float uBack, uEye, uHandOn, uRound; uniform int uStuff;
varying vec2 vUv;

// What a surface sees in a direction: a loft with tall windows, or the bench it lies on.
vec3 world(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  e *= e * e * 38.; e *= min(1., 2.4 / max(max(e.r, e.g), 1e-3));
  return mix(e * uRoom, vec3(.030, .034, .042), smoothstep(.10, -.30, d.z));
}
// Colors stay as printed until they get close to white.
vec3 expose(vec3 c) {
  float m = max(c.r, max(c.g, c.b)), k = .78;
  if (m > k) c *= (k + (1. - k) * (1. - exp(-(m - k) / (1. - k)))) / m;
  return c;
}
float crease(float v, float wide) { return sign(v) * exp(-abs(v) / wide); }
float height(vec2 uv) { return texture2D(tHeight, vec2(uv.x, 1. - uv.y)).r; }

void main() {
  bool back = uBack > .5;
  vec2 uv = back ? vec2(1. - vUv.x, vUv.y) : vUv;             // the same place, seen from the front
  vec2 p = (vUv - .5) * uSize, m = (uv - .5) * uSize;         // in millimeters from the middle
  vec2 q = abs(p) - uSize * .5 + uRound;
  float out_ = length(max(q, 0.)) + min(max(q.x, q.y), 0.) - uRound, w = max(fwidth(out_), 1e-4), a = 1. - smoothstep(-1.6, -.4, out_ / w);     // ends just inside the picture, so that a tilted edge has no steps
  if (a <= 0.) discard;
  vec3 ink = lin(texture2D(tFront, vec2(uv.x, 1. - uv.y)).rgb);

  // Nothing that has been handled is perfectly flat.
  vec2 g = (vec2(noise2(m * .011 + 3.1), noise2(m * .011 + 17.7)) - .5) * .20;
  float grain = noise2(m * 3.7) * .6 + noise2(m * 9.1) * .4;
  if (uStuff == TABLET) g = vec2(0.);
  if (uStuff == PHOTO) g *= .55;
  if (uStuff == FILM) g = g * .5 + vec2(.05 * m.x / uSize.x, 0.);
  if (uStuff == CARD) g *= .10;
  if (uStuff == NEWS) {                                       // folded twice, and read
    g += vec2(crease(m.x, 20.) * .13, crease(m.y, 17.) * -.11) + (vec2(noise2(m * .045 + 9.), noise2(m * .045 + 31.)) - .5) * .13;
  }
  if (uStuff == PAPER) g.y += crease(m.y - uSize.y / 6., 15.) * .09 - crease(m.y + uSize.y / 6., 15.) * .09;   // came in an envelope
  if (uStuff == BOOKLET) g.x -= crease(m.x, 13.) * .30;
  if (uStuff == CARD && !back) {
    vec2 e = vec2(.09, 0.) / uSize.x * vec2(1., 1.); float r = uSize.x / uSize.y;
    g += vec2(height(uv - e) - height(uv + e), height(uv - e.yx * r) - height(uv + e.yx * r)) * 1.5;
  }
  vec3 n = normalize(vec3(g.x, back ? -g.y : g.y, 1.));
  vec3 P = uRot * vec3(p / uSize.x * 2., 0.), N = uRot * n, V = normalize(vec3(0., 0., uEye) - P), R = reflect(-V, N);
  float fres = pow(1. - sat(dot(N, V)), 5.);
  vec3 L = uHand - P; float ld = length(L); L /= ld;
  float hand = uHandOn * 1.1 / (1. + ld * ld * 1.5);

  // A lamp on the upper left, and the light the pointer carries.
  vec3 l = normalize(vec3(-5.8, 6., 9.9) - P); float ndl = sat(dot(N, l));
  vec3 light = uFill * (1. + .15 * N.y) + uKey * ndl * .80 + vec3(1., .97, .92) * hand * sat(dot(N, L)) * .42;
  vec3 room = world(R, 1.1);
  float spark = pow(sat(dot(R, l)), 900.) * 9. + pow(sat(dot(R, l)), 60.) * .22 + pow(sat(dot(N, normalize(L + V))), 120.) * hand * .5;
  vec3 c;

  if (uStuff == TABLET && !back) {
    // Black glass with a lit screen behind it, in a thin frame of aluminum.
    float frame = smoothstep(-1.5, -1.0, out_);
    c = ink * .80 + room * (.040 + .75 * fres) + spark * .5;
    c = mix(c, vec3(.42, .43, .45) * light * 1.1 + world(R, 3.5) * .45, frame);
  } else if (uStuff == TABLET) {
    // Blasted aluminum: it smears whatever it reflects.
    vec3 soft = vec3(0.); for (int i = -1; i <= 1; i++) soft += world(normalize(R + vec3(float(i) * .22, float(i) * .13, 0.)), 5.);
    soft *= .333; c = (mix(soft, vec3(dot(soft, vec3(.3, .6, .1))), .5) * .60 + light * .62) * vec3(.80, .815, .84) * (.975 + .05 * grain) + vec3(1., .98, .95) * pow(sat(dot(R, l)), 14.) * .28;
    float eye = length(p - vec2(uSize.x * .5 - 13., uSize.y * .5 - 13.));                // the camera
    c = mix(c, c * .62, smoothstep(6.6, 6.2, eye)); c = mix(c, vec3(.012, .013, .018) + room * .10 + vec3(.05, .07, .16) * smoothstep(2.6, .4, eye), smoothstep(5.2, 4.9, eye));
  } else if (uStuff == FILM) {
    // Film is as clear as its picture is bright: the panel of light it lies on shows through the bones.
    float clear = pow(dot(ink, vec3(.3, .6, .1)), .80);
    c = vec3(.012, .018, .030) + vec3(.90, .97, 1.04) * clear * mix(clear, 1., .55) + world(R, 2.6) * (.020 + .70 * fres) + spark * .5;
  } else {
    vec3 sheet = uStuff == NEWS ? vec3(.80, .755, .66) : uStuff == CARD ? vec3(.008, .011, .026) : uStuff == PHOTO ? vec3(.86, .87, .875) : vec3(.90, .895, .87);
    float behind = uStuff == NEWS ? .16 : uStuff == PAPER ? .07 : 0.;            // print that shines through from the other side
    vec3 base = back ? sheet * mix(vec3(1.), sat(ink / max(max(ink.r, max(ink.g, ink.b)), .001) * dot(ink, vec3(.33)) * 1.3), behind) : ink;
    c = base * light * (.965 + .07 * grain);
    if (uStuff == NEWS || uStuff == PAPER) c += base * uKey * sat(-dot(N, l)) * .22;                                        // thin enough to glow against the light
    if (uStuff == PHOTO && !back) c += room * (.026 + .70 * fres) + spark * .5;
    else c += room * .018 * (1. + 6. * fres);
    if (uStuff == BOOKLET) c *= 1. - .16 * exp(-abs(m.x) / 5.);
  }
  c = expose(c);
  gl_FragColor = vec4(srgb(c) * a, a);
}`,Vv=`
precision highp float;
${Te}
uniform vec2 uView, uMid, uHalf, uLean;         // the picture; the middle of the thing in it; half its size; where one pixel across it lands
uniform float uDown, uRound, uThick, uHigh, uRise, uCurl, uDark, uRoomy; uniform vec4 uCorner;
varying vec2 vUv;
const vec2 FALL = vec2(.62, .86);               // how far a shadow falls for each pixel of height
// The part of a soft edge that is on this side of it.
float side(float d, float s) {
  float x = d / s * .70711, k = sign(x), a = abs(x), e = 1. + (.278393 + (.230389 + .078108 * a * a) * a) * a;
  e *= e; return .5 + .5 * k * (1. - 1. / (e * e));
}
float soft(float z) { return .85 + .17 * max(z, 0.); }
void main() {
  vec2 q = vec2(vUv.x, 1. - vUv.y) * uView - uMid, p = q - uHigh * FALL;
  // Paper that lies on a table touches it in the middle, and its corners stand up a little.
  vec2 e = min(abs(p) / uHalf, 1.); e *= e * e;
  float up = uCurl * e.x * e.y * (p.y > 0. ? (p.x > 0. ? uCorner.w : uCorner.z) : (p.x > 0. ? uCorner.y : uCorner.x)); p -= up * FALL;
  float ax = uLean.x, ay = uLean.y, sweep = max(uThick * FALL.x * ax, 1e-3), wide = 3. * soft(uHigh + abs(uRise) * uHalf.x) / ax;
  float from = clamp(p.x / ax - wide, -uHalf.x, uHalf.x + sweep), to = clamp(p.x / ax + wide, -uHalf.x, uHalf.x + sweep), bit = (to - from) / 14., key = 0.;
  // Strip by strip across the thing: how much of the lamp each one hides.
  for (int i = 0; i < 14; i++) {
    float c = from + (float(i) + .5) * bit, z = uHigh + uRise * c + up, s = soft(z), g = (p.x - c * ax) / s;
    float t0 = sat((c - uHalf.x) / sweep), t1 = uThick > 0. ? sat((c + uHalf.x) / sweep) : 1., r = uHalf.x - uRound;
    float d0 = max(abs(c - t0 * sweep) - r, 0.), d1 = max(abs(c - t1 * sweep) - r, 0.);
    float top = c * ay - uHalf.y * uDown + t0 * uThick * FALL.y + uRound - sqrt(max(uRound * uRound - d0 * d0, 0.));
    float low = c * ay + uHalf.y * uDown + t1 * uThick * FALL.y - uRound + sqrt(max(uRound * uRound - d1 * d1, 0.));
    key += exp(-.5 * g * g) / (s * 2.50663) * max(side(low - p.y, soft(z + t1 * uThick)) - side(top - p.y, soft(z + t0 * uThick)), 0.);
  }
  key *= ax * bit;
  // The light of the room comes from everywhere: less of it gets close to the thing and under it.
  vec2 o = q - (uHigh * .55 + uThick * .45 + 1.5) * FALL; float s = uRoomy + .30 * uHigh + .45 * uThick, w = uHalf.x * ax;
  float room = (side(o.x + w, s) - side(o.x - w, s)) * (side(o.y - o.x * ay / ax * w * w / (w * w + 3. * s * s) + uHalf.y, s) - side(o.y - o.x * ay / ax * w * w / (w * w + 3. * s * s) - uHalf.y, s));
  vec2 rim = min(vUv, 1. - vUv) * uView;
  float a = 1. - (1. - .64 * sat(key)) * (1. - .46 * sat(room)); a *= uDark * smoothstep(0., 14., min(rim.x, rim.y));
  a = sat(a + (hash12(gl_FragCoord.xy) - .5) / 200. * step(.002, a));
  gl_FragColor = vec4(vec3(.016, .019, .027) * a, a);
}`,Gv={bench:{key:[1,.965,.905],fill:[.105,.112,.135],room:[.27,.27,.29],hand:.7},evening:{key:[1,.872,.725],fill:[.056,.062,.08],room:[.1,.09,.088],hand:.3}},wo=class{constructor(){Wt.enabled=!1;let t=new fs({alpha:!0,premultipliedAlpha:!0,antialias:!1,powerPreference:"high-performance"});t.outputColorSpace=Ji,t.setClearColor(0,0),t.setPixelRatio(1),t.autoClear=!1,this.gl=t,this.w=this.h=0,this.drawn=[],this.x=this.y=this.tall=0,this.pass=new ne(zv,{tFront:{value:null},tHeight:{value:null},tEnv:{value:null},uRot:{value:new Ft},uSize:{value:new gt},uRound:{value:1},uStuff:{value:0},uKey:{value:new V},uFill:{value:new V},uRoom:{value:new V},uHand:{value:new V(0,0,2)},uBack:{value:0},uEye:{value:5},uHandOn:{value:0}},{transparent:!0,premultipliedAlpha:!0}),this.under=new ne(Vv,{uView:{value:new gt(1,1)},uMid:{value:new gt},uHalf:{value:new gt},uLean:{value:new gt(1,0)},uDown:{value:1},uRound:{value:1},uThick:{value:0},uHigh:{value:1},uRise:{value:0},uCurl:{value:0},uCorner:{value:new Lt},uDark:{value:1},uRoomy:{value:12}},{transparent:!0,premultipliedAlpha:!0})}async prepare(){let[t]=await Promise.all([li("studio/env-loft.webp"),this.pass.compile(this.gl),this.under.compile(this.gl)]);return t.wrapS=fi,this.pass.u.tEnv.value=t,this}size(t,e){t<=this.w&&e<=this.h||(this.w=Math.max(t,this.w),this.h=Math.max(e,this.h),this.gl.setSize(this.w,this.h,!1))}paint(t,e,i,n,r,a,o){let l=this.pass.u,{spec:c,tex:h,pitch:d}=e,f=t.width,g=t.height;l.tFront.value=h.front,l.tHeight.value=h.height||h.front,l.uSize.value.set(...c.size),l.uRound.value=c.round,l.uStuff.value=wc.indexOf(c.stuff),l.uBack.value=n?1:0,l.uEye.value=a,l.uHand.value.copy(r),l.uHandOn.value=r.on*o.hand,l.uKey.value.set(...o.key),l.uFill.value.set(...o.fill),l.uRoom.value.set(...o.room);let u=n?i+Math.PI:i,x=Math.cos(u),p=Math.sin(u),m=Math.cos(-d),y=Math.sin(-d);l.uRot.value.set(x,0,p,y*p,m,-y*x,-m*p,y,m*x),this.draw(this.pass,t)}draw(t,e){let{gl:i}=this,{width:n,height:r}=e;this.x+n>this.w&&(this.x=0,this.y+=this.tall,this.tall=0),this.y+r>this.h&&this.hand(),this.drawn.length||i.clear(),i.setViewport(this.x,this.y,n,r),t.render(i,null),this.drawn.push([e,this.x,this.y]),this.x+=n,this.tall=Math.max(this.tall,r)}hand(){for(let[t,e,i]of this.drawn){let{width:n,height:r}=t,a=t.getContext("2d");a.clearRect(0,0,n,r),a.drawImage(this.gl.domElement,e,this.h-i-r,n,r,0,0,n,r)}this.drawn.length=this.x=this.y=this.tall=0}shade(t,{mid:e,view:i,half:n,round:r,thick:a,curl:o,corner:l,roomy:c},{across:h,down:d,high:f,rise:g,dark:u}){let x=this.under.u;x.uView.value.set(...i),x.uMid.value.set(...e),x.uHalf.value.set(...n),x.uLean.value.set(...h),x.uDown.value=d,x.uRound.value=r,x.uThick.value=a,x.uCurl.value=o,x.uCorner.value.set(...l),x.uRoomy.value=c,x.uHigh.value=f,x.uRise.value=g,x.uDark.value=u,this.draw(this.under,t)}},Hv=Math.PI*2,bo=(s,t)=>Math.round(s/t)*t,Wv=["paper","photo","film","news"],qv=110,Ac=220,Ec=class{constructor(t,e,i){this.el=t,this.table=i,this.spec=e,this.box=t.querySelector(".turn-box"),this.body=t.querySelector(".turn-body"),this.front=t.querySelector(".turn-front"),this.back=t.querySelector(".turn-back"),this.shadow=document.createElement("canvas"),this.shadow.setAttribute("aria-hidden","true"),t.querySelector(".turn-shadow").append(this.shadow),this.zone=t.matches(".project")?t:this.box,this.over=!1,this.near=!1,this.was=!1,this.side=1,this.dir=1,this.turned=-1e4,this.canvas=[document.createElement("canvas"),document.createElement("canvas")],this.canvas.forEach(n=>n.setAttribute("aria-hidden","true")),this.front.append(this.canvas[0]),this.back.prepend(this.canvas[1]),this.yaw=this.vel=this.goal=0,this.pitch=this.pitchGoal=0,this.lean=this.leanGoal=0,this.lift=0,this.damp=11.4,this.seen=this.visible=!1,this.tex=null,this.drag=null,this.edges=[],this.bind(),this.state()}get flipped(){return Math.abs(Math.round(this.goal/Math.PI))%2===1}async load(){if(!this.loading){this.loading=!0;try{let{front:t,height:e}=this.spec,[i,n]=await Promise.all([li(`things/${t}.webp`),e?li(`things/${e}.webp`):null]);if(i.anisotropy=8,await this.table.next(),this.tex={front:i,height:n},!this.visible&&!this.seen){this.rect=this.box.getBoundingClientRect();for(let r of[-Math.PI,0])this.yaw=r,this.draw();this.table.painter.hand()}this.table.wake()}catch(t){console.error(t)}}}state(){this.el.classList.toggle("is-flipped",this.flipped)}get wanted(){let t=document.activeElement,e=getSelection();return this.over||this.near||this.el.contains(t)&&t.matches(":focus-visible")||!!e&&!e.isCollapsed&&this.back.contains(e.anchorNode)}check(t=0){clearTimeout(this.timer),this.timer=setTimeout(()=>{let e=this.wanted;this.drag||e===this.was||(this.was=e,this.hold?(this.hold=!1,this.state()):e!==this.flipped&&this.turn(e?this.side:-this.dir))},t)}sideOf(t){let e=this.box.getBoundingClientRect();return t<e.left+e.width/2?-1:1}has(t,e){let i=this.zone.getBoundingClientRect();return t>=i.left&&t<=i.right&&e>=i.top&&e<=i.bottom}pass(){if(this.zone===this.box)return;let t=this.box.getBoundingClientRect(),e=(t.top+t.height/2)/innerHeight<(this.near?.62:.5);e!==this.near&&(this.near=e,this.side=1,this.check())}turn(t=1,e=5){this.dir=t,this.damp=11.4,this.goal=bo(this.goal,Math.PI)+t*Math.PI,this.table.reduced?this.yaw=this.goal:this.vel+=t*e,this.turned=performance.now(),this.state(),this.table.wake()}bind(){let t=this.box,e=this.el;this.zone===e&&!e.querySelector("a[href]")&&(e.tabIndex=0,e.setAttribute("aria-label",e.querySelector("h3").textContent.trim())),e.addEventListener("focusin",()=>{this.side=1,this.check()}),e.addEventListener("focusout",()=>this.check(60)),t.addEventListener("pointerdown",r=>{r.button||r.target.closest(r.pointerType==="touch"?"a, button":"a, button, li, p")||(this.drag={id:r.pointerId,x:r.clientX,y:r.clientY,yaw:this.yaw,t:r.timeStamp,from:r.timeStamp,moved:0,v:0})});let i=r=>{let a=this.drag;if(!a||r.pointerId!==a.id)return;let o=r.clientX-a.x;if(a.moved<6&&Math.abs(o)>=6&&(t.setPointerCapture?.(a.id),this.hold=!1),a.moved=Math.max(a.moved,Math.abs(o)),a.moved<6||this.table.reduced)return;let l=a.yaw+o/this.w*Math.PI*1.05,c=Math.max(1,r.timeStamp-a.t)/1e3;a.v+=((l-this.yaw)/c-a.v)*.45,a.t=r.timeStamp,this.yaw=l,this.vel=0,this.table.wake()},n=r=>{let a=this.drag;if(!(!a||r.pointerId!==a.id)){if(this.drag=null,r.type==="pointercancel")this.goal=bo(this.yaw,Math.PI);else if(a.moved<6)this.tap(r,a);else if(!this.table.reduced){let o=r.timeStamp-a.t>90?0:Math.max(-26,Math.min(26,a.v));this.vel=o,this.damp=8.6,this.goal=bo(this.yaw+o*.32,Math.PI),this.dir=Math.sign(this.goal-a.yaw)||this.dir}this.state(),this.table.wake(),this.over&&!this.has(r.clientX,r.clientY)&&(this.over=!1),this.check(Ac)}};t.addEventListener("pointermove",i),t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n),t.addEventListener("dragstart",r=>r.preventDefault())}tap(t,e){t.pointerType!=="touch"&&this.flipped&&performance.now()-this.turned<700||t.pointerType==="touch"&&(t.timeStamp-e.from>500||this.flipped&&String(getSelection()??"").length)||(clearTimeout(this.timer),this.was=this.wanted,this.hold?this.hold=!1:this.turn(this.sideOf(t.clientX)))}resize(t){let{size:e,thick:i=0,round:n}=this.spec;this.w=this.box.clientWidth,this.h=this.box.clientHeight;let r=this.back.querySelector(".turn-label"),a=()=>r.scrollHeight>r.clientHeight+1||r.scrollWidth>r.clientWidth+40;r.style.fontSize="";for(let m=parseFloat(getComputedStyle(r).fontSize)-.5;m>=10&&a();m-=.5)r.style.fontSize=`${m}px`;let o=Math.max(2,Math.min(1400,Math.round(this.w*t))),l=Math.max(2,Math.round(o*e[1]/e[0]));if(this.canvas[0].width!==o||this.canvas[0].height!==l)for(let m of this.canvas)m.width=o,m.height=l;let c=this.w/e[0],h=this.deep=i*c,d=h<1?0:Math.ceil(h);if(this.edges.length!==d){for(let m of this.edges)m.remove();this.edges=Array.from({length:d},()=>{let m=document.createElement("i");return m.className="turn-edge",this.body.prepend(m),m})}this.edges.forEach((m,y)=>{let T=d<2?0:y/(d-1)*2-1,w=this.spec.stuff==="tablet"?(1-Math.sqrt(1-.92*T*T))*h*.42:0;m.style.cssText=`inset:${(w-.4).toFixed(2)}px;border-radius:${(n*c+1).toFixed(1)}px;transform:translateZ(${(T*(h-.6)/2).toFixed(2)}px)`});let f=Math.ceil(50+this.w*.1),g=Math.ceil(50+this.w*.2),u=[this.w+2*f,this.h+2*g],x=Wv.includes(this.spec.stuff);this.shadow.style.cssText=`left:${-f}px;top:${-g}px;width:${u[0]}px;height:${u[1]}px`,this.cover={mid:[f+this.w/2,g+this.h/2],view:u,half:[this.w/2,this.h/2],round:n*c,thick:h,curl:x?1.5+this.w*.011:0,corner:this.spec.corner??[0,.7,.45,1],roomy:7+this.w*.012},this.casting="",this.fine=0;let p=`translateZ(${Math.max(h/2,.6).toFixed(2)}px)`;return this.front.style.transform=p,this.back.style.transform=`rotateY(180deg) ${p}`,[Math.max(o+Math.ceil(u[0]/2),u[0]),Math.max(2*l,u[1])]}enter(t){this.seen=!0,!(this.table.reduced||this.flipped)&&(this.delay=t,this.yaw=-Math.PI*1.04,this.goal=-Math.PI,this.hold=!0)}cast(t){let{w:e,pitch:i,lift:n,table:r,shadow:a,cover:o}=this,l=Math.sin(t),c=[t,i,n].map(p=>p.toFixed(4)).join();if(c===this.casting)return;this.casting=c;let h=Math.abs(l)>.05||n>.1?.5:1;h!==this.fine&&(this.fine=h,a.width=Math.ceil(o.view[0]*h),a.height=Math.ceil(o.view[1]*h));let d=.3,f=1.2+n*26+Math.abs(l)*d*e*.42,g=-l*Math.cos(i)*d,u=Math.cos(t)+g*.62,x=u<0?-1:1;r.painter.shade(a,o,{across:[Math.max(u*x,.02),(g*.86+l*Math.sin(i))*x],down:Math.cos(i),high:f,rise:g*x,dark:1-.18*n})}update(t){if(this.hold&&(this.delay-=t,this.delay<=0&&this.tex&&(this.hold=!1,this.goal=0,this.vel=3,this.damp=8.6)),!this.drag||this.drag.moved<6){let a=Math.max(1,Math.ceil(t/.008)),o=t/a;for(let l=0;l<a;l++)this.vel+=(-(this.yaw-this.goal)*66-this.vel*this.damp)*o,this.yaw+=this.vel*o}let e=1-Math.exp(-t*9),i=this.flipped;this.pitch+=((i?0:this.pitchGoal)-this.pitch)*e,this.lean+=((i?0:this.leanGoal)-this.lean)*e;let n=Math.max(Math.abs(Math.sin(this.yaw)),Math.min(1,Math.hypot(this.lean,this.pitch)*1.6)*.5);this.lift+=(n-this.lift)*e;let r=!this.drag&&!this.hold&&Math.abs(this.vel)<.004&&Math.abs(this.yaw-this.goal)<8e-4&&Math.abs(n-this.lift)<.002&&Math.abs(this.pitch-(i?0:this.pitchGoal))<6e-4&&Math.abs(this.lean-(i?0:this.leanGoal))<6e-4;return r&&(this.yaw=this.goal=bo(this.goal,Math.PI)%Hv,this.vel=0),!r}draw(){let t=this.yaw+this.lean,{w:e,table:i}=this;if(this.body.style.transform=`translateZ(${(this.lift*60).toFixed(2)}px) rotateX(${this.pitch.toFixed(5)}rad) rotateY(${t.toFixed(5)}rad)`,this.cast(t),!this.tex)return;let n=this.rect,r=(i.at.x-(n.left+n.width/2))/n.width*2,a=-(i.at.y-(n.top+n.height/2))/n.width*2;i.hand.set(r,a,.75),i.hand.on=i.at.on;let o=Math.cos(t)>=0;i.painter.paint(this.canvas[o?0:1],this,t,!o,i.hand,1500/e*2,i.light),this.lit||(this.lit=!0,this.el.classList.add("is-lit"))}},ar=class{constructor(t,e,i,{reduced:n=!1,pixelRatio:r=1.5,light:a="bench"}={}){this.root=t,this.reduced=n,this.pr=r,this.painter=i,this.light=Gv[a],this.hand=new V,this.at={x:innerWidth*.5,y:innerHeight*.3,on:.6},this.things=[...t.querySelectorAll("[data-thing]")].map(l=>new Ec(l,e[l.dataset.thing],this)),this.awake=0,t.classList.add("is-live");let o=new IntersectionObserver(l=>{for(let c of l)c.isIntersecting&&(o.unobserve(c.target),this.things.find(h=>h.box===c.target).load())},{rootMargin:"90% 0px"});this.io=new IntersectionObserver(l=>{for(let c of l){let h=this.things.find(d=>d.box===c.target);h.visible=c.isIntersecting,c.isIntersecting&&!h.seen&&c.intersectionRatio>.2&&h.enter(.08+this.things.indexOf(h)%2*.14)}this.wake()},{rootMargin:"15% 0px",threshold:[0,.25]});for(let l of this.things)o.observe(l.box),this.io.observe(l.box);t.addEventListener("pointermove",l=>{if(l.pointerType==="touch")return;let{x:c,y:h}=this.at,d=l.clientX!==c||l.clientY!==h;Object.assign(this.at,{x:l.clientX,y:l.clientY,on:1}),d&&!this.things.some(f=>f.drag)&&this.point(this.things.find(f=>f.zone.contains(l.target)));for(let f of this.things){let g=f.rect;if(!g)continue;let u=(l.clientX-(g.left+g.width/2))/g.width,x=(l.clientY-(g.top+g.height/2))/g.height,p=Math.abs(u)<.53&&Math.abs(x)<.55&&!this.reduced;f.leanGoal=p?u*.32:0,f.pitchGoal=p?x*.2:0}this.wake()},{passive:!0}),t.addEventListener("pointerleave",l=>{if(l.pointerType!=="touch"){this.point(null);for(let c of this.things)c.leanGoal=0,c.pitchGoal=0;this.wake()}}),document.addEventListener("selectionchange",()=>{for(let l of this.things)l.was&&l.check(Ac)}),addEventListener("keydown",l=>{if(l.key==="Escape")for(let c of this.things)c.flipped&&!c.hold&&c.turn(-c.dir)}),this.resize()}point(t){for(let e of this.things)e.over!==(e===t)&&(e.over=e===t,e.over&&(e.side=e.sideOf(this.at.x)),e.check(e.over?qv:Ac))}wake(){this.awake=.5}next(){return this.line=(this.line??Promise.resolve()).then(()=>new Promise(requestAnimationFrame))}resize(t=this.pr){this.pr=t;for(let e of this.things)this.painter.size(...e.resize(t));this.wake()}scrolled(t){if(t){Object.assign(this.at,{on:.9,x:innerWidth*(.5+.45*Math.sin(scrollY/170)),y:innerHeight*.42});for(let e of this.things)e.pass()}else this.things.some(e=>e.over&&!e.drag&&!e.has(this.at.x,this.at.y))&&this.point(null);this.wake()}update(t){if(!(this.awake<=0)){this.awake-=t;for(let e of this.things)e.visible&&(e.rect=e.box.getBoundingClientRect(),e.update(t)&&(this.awake=.5),e.draw());this.painter.hand()}}};var Xv=/(#.*)|("[^"]*"|'[^']*')|\b(return|assert|if|else|for|in|is|not|and|or|None)\b|\b(\d[\d.]*)\b|\b([A-Za-z_]\w*)(?=\()/g,Yv=["note","string","word","number","call"],Hi=(s,t,...e)=>{let i=document.createElement(s);return t&&(i.className=t),i.append(...e),i};function $v(s){let t=Hi("code"),e=0;for(let i of s.matchAll(Xv))t.append(s.slice(e,i.index),Hi("span",Yv[i.slice(1).findIndex(n=>n!==void 0)],i[0])),e=i.index+i[0].length;return t.append(s.slice(e)),t}var Zv={"-":" is-out","+":" is-in","<":" is-said"};function Kv(s){let t=[],e=document.createDocumentFragment(),i=1,n=1,r=!0;for(let a of s.textContent.replace(/^\n|\s+$/g,"").split(`
`)){if(a.startsWith("+++ ")){e.append(Hi("span","file",a.slice(4))),r=!0;continue}let o=a.match(/^@@ -(\d+) \+(\d+) @@/);if(o){[i,n]=[+o[1],+o[2]],r||e.append(Hi("span","gap")),r=!1;continue}let l=a[0],c=l==="<",h=c?"":l==="-"?i:n;l!=="+"&&i++,l!=="-"&&!c&&n++;let d=Hi("span",`row${Zv[l]??""}`,Hi("i","",String(h)),Hi("span","line",c?Hi("code","",a.slice(1)):$v(a.slice(1))));d.style.setProperty("--in",a.slice(1).search(/\S/)),e.append(d),t.push({el:d,kind:l})}return s.replaceChildren(e),t}function Jv(s){let t=s.getBoundingClientRect(),e=document.createRange(),i=[],n=s.textContent,r=n.length-n.trimStart().length;e.selectNodeContents(s);for(let o of e.getClientRects()){let l=o.left-t.left,c=o.right-t.left,h=o.top-t.top,d=i.find(f=>Math.abs(f.top-h)<o.height/2);o.width&&(d?d.right=Math.max(d.right,c):i.push({left:l,right:c,top:h}))}let a=i.reduce((o,l)=>o+l.right-l.left,0)/n.length;return i[0].left+=r*a,i.forEach((o,l)=>{o.end=i[l+1]?(o.top+i[l+1].top)/2+(i[l+1].top-o.top)/2:t.height,o.letters=Math.max(1,Math.round((o.right-o.left)/a))}),i}function od(s){let t=[...s.querySelectorAll("img")].at(-1),e=s.firstElementChild,i=[...t.parentNode.querySelectorAll("source")].find(d=>matchMedia(d.media).matches)??t,{rows:n,bar:r,to:a,still:o=a??0}=i.dataset,l=e.clientWidth/i.getAttribute("width"),c=d=>d.trim().split(/\s+/).map(f=>f*l),h=d=>`translateY(${-100*Math.max(0,Math.min(d,e.offsetHeight-s.clientHeight))/e.offsetHeight}%)`;return{img:t,page:e,bar:r&&c(r),rows:(n?n.split(","):[]).map(d=>{let[f,g,u,x,p]=c(d);return{left:f,top:g,right:u,end:x,letters:Math.round(p/l)}}),to:h(a?a*l:1/0),still:h(o*l)}}var jv=5200,Qv=10,tx=26,To=class{constructor(t,{still:e=!1,onShow:i=()=>{}}={}){this.el=t,this.screen=t.querySelector(".laptop-screen"),this.changes=[...t.querySelectorAll(".change")].map(n=>{let r=n.querySelector("pre"),a=n.querySelector(".state");return{box:n,pre:r,state:a,end:a.textContent,app:n.querySelector(".app"),lines:r?Kv(r):[]}}),this.onShow=i,this.on=0,this.lit=!1,this.busy=!1,this.round=0,this.held=-1,this.kept=!1,this.near=!1,this.motionless=e,this.caret=Hi("b","caret"),new IntersectionObserver(n=>{let r=this.near;this.near=n.at(-1).isIntersecting,r&&!this.near&&(this.held=-1,this.kept=!1),this.near&&(this.lit?this.rest():this.wake())},{threshold:.4}).observe(this.screen),addEventListener("resize",()=>{this.motionless&&this.lit&&this.settle()})}get still(){return this.motionless}set still(t){this.motionless=t,this.lit&&(t?(this.round++,clearTimeout(this.timer),this.finish(),this.settle()):this.rest())}async wake(){this.lit=!0,this.onShow(this.on),await Promise.all([...this.el.querySelectorAll(".laptop-room > img")].map(t=>t.decode().catch(()=>{t.complete&&!t.naturalWidth&&t.remove()}))),this.el.classList.add("is-awake"),this.show(this.on)}type(t,e,i,n=Qv){let r=e.reduce((o,l)=>o+l.letters,0),a=performance.now();return this.typed=t,new Promise(o=>{let l=()=>{if(i!==this.round)return o(!1);let c=Math.floor((performance.now()-a)/n),h=0;for(c>=r&&(c=r,t.style.clipPath="");h<e.length-1&&c>=e[h].letters;)c-=e[h++].letters;let d=e[h],f=d.left+(d.right-d.left)*c/d.letters,g=h<e.length-1||c<d.letters;g&&(t.style.clipPath=`polygon(-9px -9px, 9999px -9px, 9999px ${d.top}px, ${f}px ${d.top}px, ${f}px ${d.end}px, -9px ${d.end}px)`),Object.assign(this.caret.style,{left:`${f}px`,top:`${d.top}px`}),g?requestAnimationFrame(l):o(!0)};l()})}finish(){this.busy=!1,this.caret.remove(),this.cover?.remove(),this.typed&&(this.typed.style.clipPath=""),this.el.classList.remove("is-typing","is-merging");for(let{box:t,pre:e,state:i,end:n,app:r,lines:a}of this.changes){t.classList.remove("is-open"),i.textContent=n;for(let{el:o}of a)o.classList.remove("is-due","is-old");e?.scrollTo({top:0,behavior:"instant"}),r&&Object.assign(r.firstElementChild.style,{transition:"none",transform:""})}}settle(){let{app:t}=this.changes[this.on];if(t){let{page:e,still:i}=od(t);e.style.transform=i}}async show(t){let e=++this.round,i=this.changes[t];if(clearTimeout(this.timer),this.finish(),this.on=t,this.changes.forEach((r,a)=>r.box.classList.toggle("is-on",a===t)),this.el.classList.toggle("is-bright",!!i.app),this.onShow(t),this.motionless)return this.settle();if(!this.el.classList.contains("is-awake"))return;let n=r=>new Promise(a=>setTimeout(()=>a(e===this.round),r));this.busy=!0,await(i.app?this.use(i,e,n):this.write(i,e,n))&&(this.busy=!1,this.rest())}async write({box:t,pre:e,state:i,end:n,lines:r},a,o){let l=n==="Merged";l&&(t.classList.add("is-open"),i.textContent="Open");for(let{el:h,kind:d}of r)d!==" "&&h.classList.add(d==="-"?"is-old":"is-due");if(!await o(900))return!1;l&&this.el.classList.add("is-typing");let c="";for(let{el:h,kind:d}of r){let f=c;if(c=d,d===" "){this.follow(e,h);continue}if(d==="-"){if(h.classList.remove("is-old"),!await o(260))return!1;continue}if(d==="<"&&f!=="<"&&!await o(650))return!1;h.classList.remove("is-due");let g=h.nextElementSibling,u=h.lastChild,x=u.firstChild;if(this.follow(e,g?.matches(".row:not(.is-due)")?g:h),d==="<"||!x.textContent){if(!await o(60))return!1;continue}let p=Jv(x);if(u.append(this.caret),!await this.type(x,p,a)||!await o(70))return!1}return await o(l?750:300)?(this.caret.remove(),l?(t.classList.remove("is-open"),i.textContent=n,this.el.classList.replace("is-typing","is-merging"),await o(1300)?(this.el.classList.remove("is-merging"),!0):!1):!0):!1}async use({app:t},e,i){let{img:n,page:r,rows:a,bar:o,to:l}=od(t),c=h=>`${h}px`;if(a.length&&(this.typed=n,n.style.clipPath="inset(0 100% 0 0)"),await Promise.all([...r.querySelectorAll("img")].map(h=>h.decode().catch(()=>{}))),!await i(a.length?900:1700))return!1;if(a.length){if(r.append(this.caret),!await this.type(n,a,e,tx)||(n.style.clipPath=`inset(0 0 calc(100% - ${a.at(-1).end}px) 0)`,!await i(500)))return!1;this.caret.remove(),this.cover=Hi("i","app-cover"),Object.assign(this.cover.style,{left:c(o[0]),top:c(o[1]),width:c(o[2]-o[0]),height:c(o[3]-o[1])}),r.append(this.cover),n.style.clipPath=""}return Object.assign(r.style,{transition:"",transform:l}),a.length?!await i(900)||(this.cover.classList.add("is-off"),!await i(900))?!1:(this.cover.remove(),!0):i(2600)}follow(t,e){let i=e.offsetTop+e.offsetHeight-t.clientHeight;i>t.scrollTop&&(t.scrollTop=[...t.children].find(n=>n.offsetHeight&&n.offsetTop>=i).offsetTop)}rest(){clearTimeout(this.timer),!(this.motionless||this.held>=0||this.busy)&&(this.timer=setTimeout(()=>{this.near&&(document.hidden?this.rest():this.show((this.on+1)%this.changes.length))},jv))}hold(t,e=!1){(t<0?this.kept:t===this.held&&!e)||(this.kept=e||this.kept&&t===this.on,this.held=t,t<0?this.rest():t!==this.on||e&&!this.busy?this.show(t):clearTimeout(this.timer))}};var zn=class{constructor({x:t=0,y:e=0,angle:i=0,hx:n,hy:r,mass:a=1/0,friction:o=.35,bounce:l=.32}){this.x=t,this.y=e,this.a=i,this.vx=0,this.vy=0,this.w=0,this.hx=n,this.hy=r,this.mass=a,this.friction=o,this.bounce=l,this.im=a===1/0?0:1/a,this.ii=a===1/0?0:3/(a*(n*n+r*r)),this.r=Math.hypot(n,r),this.px=this.py=this.pa=1/0}push(t,e,i,n){this.vx+=t*this.im,this.vy+=e*this.im,this.w+=((i-this.x)*e-(n-this.y)*t)*this.ii}local(t,e){let i=Math.cos(this.a),n=Math.sin(this.a),r=t-this.x,a=e-this.y;return[i*r+n*a,-n*r+i*a]}};function ex(s,t,e){e.length=0;let i=t.x-s.x,n=t.y-s.y;if(i*i+n*n>(s.r+t.r+.6)**2)return e;let r=Math.cos(s.a),a=Math.sin(s.a),o=Math.cos(t.a),l=Math.sin(t.a),c=r*i+a*n,h=-a*i+r*n,d=o*i+l*n,f=-l*i+o*n,g=Math.abs(r*o+a*l),u=Math.abs(r*l-a*o),x=Math.abs(c)-s.hx-(g*t.hx+u*t.hy);if(x>.6)return e;let p=Math.abs(h)-s.hy-(u*t.hx+g*t.hy);if(p>.6)return e;let m=Math.abs(d)-t.hx-(g*s.hx+u*s.hy);if(m>.6)return e;let y=Math.abs(f)-t.hy-(u*s.hx+g*s.hy);if(y>.6)return e;let T=0,w=x;p>.95*w+.01*s.hy&&(T=1,w=p),m>.95*w+.01*t.hx&&(T=2,w=m),y>.95*w+.01*t.hy&&(T=3,w=y);let A=T<2,b=A?s:t,v=A?t:s,S=A?r:o,P=A?a:l,C=T%2===0,I=C?S:-P,z=C?P:S;(A?C?c:h:C?-d:-f)<0&&(I=-I,z=-z);let k=-z,q=I,O=C?b.hx:b.hy,R=C?b.hy:b.hx,U=Math.cos(v.a),B=Math.sin(v.a),X=-(U*I+B*z),Q=-(-B*I+U*z),at,wt;if(Math.abs(X)>Math.abs(Q)){let Mt=Math.sign(X)*v.hx;at=[Mt,-v.hy],wt=[Mt,v.hy]}else{let Mt=Math.sign(Q)*v.hy;at=[-v.hx,Mt],wt=[v.hx,Mt]}let $=([Mt,Vt])=>[v.x+U*Mt-B*Vt,v.y+B*Mt+U*Vt],nt=$(at),st=$(wt),ut=1,ot=2,Dt=b.x*I+b.y*z+O,he=b.x*k+b.y*q;for(let Mt of[1,-1]){let Vt=Mt*he+R,Et=Mt*(nt[0]*k+nt[1]*q)-Vt,de=Mt*(st[0]*k+st[1]*q)-Vt;if(Et>0&&de>0)return e;if(Et>0||de>0){let $t=Et/(Et-de),oe=[nt[0]+(st[0]-nt[0])*$t,nt[1]+(st[1]-nt[1])*$t];Et>0?(nt=oe,ut=Mt>0?3:4):(st=oe,ot=Mt>0?5:6)}}let Pt=A?1:-1;for(let[Mt,Vt]of[[nt,ut],[st,ot]]){let Et=Mt[0]*I+Mt[1]*z-Dt;Et<=.6&&e.push({x:Mt[0]-I*Et,y:Mt[1]-z*Et,nx:I*Pt,ny:z*Pt,sep:Et,id:T*16+Vt,pn:0,pt:0})}return e}var Cc=1/360,Ao=class{constructor({gravity:t=1620}={}){this.g=t,this.bodies=[],this.statics=[],this.pairs=new Map,this.onHit=null,this.still=!1,this.calm=0,this.owed=0,this._tmp=[]}wake(){this.still=!1,this.calm=0}step(t,e=7){if(this.still||!(t>0))return;this.owed+=t;let i=Math.min(8,Math.floor(this.owed/Cc+1e-6)),n=i<8?Cc:this.owed/8;for(let a=0;a<i;a++)this.sub(n,e);if(this.owed=i<8?this.owed-i*Cc:0,this.calm+=t,this.calm<.4)return;this.calm=0;let r=0;for(let a of this.bodies)r=Math.max(r,Math.hypot(a.x-a.px,a.y-a.py)+Math.abs(a.a-a.pa)*a.hx),a.px=a.x,a.py=a.y,a.pa=a.a;if(r<.7){this.still=!0,this.owed=0;for(let a of this.bodies)a.vx=a.vy=a.w=0}}sub(t,e){let{bodies:i,statics:n,pairs:r}=this;for(let l of i){let c=l.vx*l.vx+l.vy*l.vy<400?3:.12;l.vy-=this.g*t,l.vx*=1-c*t,l.vy*=1-.12*t,l.w*=1-(c+.25)*t}let a=new Set,o=(l,c,h)=>{let d=ex(l,c,this._tmp);if(!d.length)return;let f=r.get(h),g=d.map(u=>{let x=f?.list.find(p=>p.id===u.id);return x&&(u.pn=x.pn,u.pt=x.pt),u});r.set(h,{A:l,B:c,list:g}),a.add(h)};for(let l=0;l<i.length;l++){for(let c=l+1;c<i.length;c++)o(i[l],i[c],l*256+c);for(let c=0;c<n.length;c++)o(n[c],i[l],65536+l*16+c)}for(let l of r.keys())a.has(l)||r.delete(l);this.order=[...r.values()].sort((l,c)=>l.list[0].y-c.list[0].y);for(let l of r.values()){let{A:c,B:h}=l,d=Math.sqrt(c.friction*h.friction),f=Math.max(c.bounce,h.bounce),g=0;for(let u of l.list){u.rax=u.x-c.x,u.ray=u.y-c.y,u.rbx=u.x-h.x,u.rby=u.y-h.y;let x=u.rax*u.ny-u.ray*u.nx,p=u.rbx*u.ny-u.rby*u.nx;u.mn=1/(c.im+h.im+c.ii*x*x+h.ii*p*p);let m=-u.ny,y=u.nx,T=u.rax*y-u.ray*m,w=u.rbx*y-u.rby*m;u.mt=1/(c.im+h.im+c.ii*T*T+h.ii*w*w);let A=(h.vx-h.w*u.rby-c.vx+c.w*u.ray)*u.nx+(h.vy+h.w*u.rbx-c.vy-c.w*u.rax)*u.ny;u.mu=d,g=Math.max(g,-A),u.push=u.sep>0?-u.sep/t:Math.min(-.18/t*Math.min(0,u.sep+.25),260),u.bounce=A<-60?-f*A:0,this.apply(c,h,u,u.pn,u.pt)}g>40&&this.onHit?.(c,h,g,l.list[0])}this.solve(e,"push");for(let{A:l,B:c,list:h}of r.values())for(let d of h){let f=d.sep+t*((c.vx-c.w*d.rby-l.vx+l.w*d.ray)*d.nx+(c.vy+c.w*d.rbx-l.vy-l.w*d.rax)*d.ny);d.hold=f>0?-f/t:0}for(let l of i)l.x+=l.vx*t,l.y+=l.vy*t,l.a+=l.w*t;this.solve(3,"hold"),this.solve(1,"bounce")}solve(t,e){for(let i=0;i<t;i++)for(let{A:n,B:r,list:a}of this.order)for(let o of a){if(e==="bounce"&&(!o.bounce||!o.pn))continue;let l=r.vx-r.w*o.rby-n.vx+n.w*o.ray,c=r.vy+r.w*o.rbx-n.vy-n.w*o.rax,h=Math.max(0,o.pn+o.mn*(o[e]-(l*o.nx+c*o.ny)));this.apply(n,r,o,h-o.pn,0),o.pn=h,l=r.vx-r.w*o.rby-n.vx+n.w*o.ray,c=r.vy+r.w*o.rbx-n.vy-n.w*o.rax;let d=o.mu*o.pn,f=Math.max(-d,Math.min(d,o.pt-o.mt*(l*-o.ny+c*o.nx)));this.apply(n,r,o,0,f-o.pt),o.pt=f}}apply(t,e,i,n,r){let a=n*i.nx-r*i.ny,o=n*i.ny+r*i.nx;t.im&&(t.vx-=a*t.im,t.vy-=o*t.im,t.w-=(i.rax*o-i.ray*a)*t.ii),e.im&&(e.vx+=a*e.im,e.vy+=o*e.im,e.w+=(i.rbx*o-i.rby*a)*e.ii)}};var Rc=s=>s<=.04045?s/12.92:((s+.055)/1.055)**2.4;function or(s,t=1){let e=parseInt(s.slice(1),16);return new V(Rc((e>>16)/255),Rc((e>>8&255)/255),Rc((e&255)/255)).multiplyScalar(t)}var ld={18650:[65,18.4,48],21700:[70,21.3,70],26650:[65.5,26.2,92]},Eo=44e3,cd=24,Pc='"Schibsted Grotesk", sans-serif',lr=[512,150],ud=228,nn=4;function ix(s,t){let e=Math.ceil(s.length/nn),i=document.createElement("canvas");i.width=lr[0]*nn,i.height=lr[1]*e;let n=i.getContext("2d");n.fillStyle="#000",n.fillRect(0,0,i.width,i.height),n.textBaseline="alphabetic",s.forEach((a,o)=>{n.save(),n.translate(o%nn*lr[0],Math.floor(o/nn)*lr[1]),n.beginPath(),n.rect(0,0,...lr),n.clip(),n.textAlign="center",n.fillStyle="#f00",n.font=`800 90px ${Pc}`;let l=Math.min(90,90*384/n.measureText(a).width);n.font=`800 ${l}px ${Pc}`,n.fillText(a,ud,60+l*.35),n.fillStyle=n.strokeStyle="#0f0",n.textAlign="left";let c=36,h=(d,f=21,g=131)=>{n.font=`600 ${f}px ${Pc}`,n.fillText(d,c,g),c+=n.measureText(d).width};h(`${t[o]}   `),t[o]==="26650"?(h("LiFePO"),h("4",14.5,134.5),h(" 3.2 V")):h("Li-ion 3.6 V"),c=36,h("Rechargeable. Do not short, crush or open.",9.5,144),n.fillRect(435,57,16,4),n.fillRect(441,51,4,16),nx(n,352,113,28),sx(n,390,112,30,o),n.restore()});let r=new Fi(i);return r.anisotropy=8,r.minFilter=Ke,r.rows=e,r}function nx(s,t,e,i){s.save(),s.translate(t,e),s.scale(i/28,i/28),s.lineWidth=2.2,s.beginPath(),s.moveTo(6,7),s.lineTo(8.4,23),s.lineTo(18.6,23),s.lineTo(21,7),s.moveTo(4,7),s.lineTo(23,7),s.moveTo(10.5,4),s.lineTo(16.5,4),s.moveTo(2,25),s.lineTo(25,2),s.moveTo(2,2),s.lineTo(25,25),s.stroke(),s.fillRect(4,27,19,3),s.restore()}function sx(s,t,e,i,n){let a=i/12;for(let o=0;o<12;o++)for(let l=0;l<12;l++){let c=Math.sin(l*12.9898+o*78.233+n*3.7)*43758.5453;(l===0||o===11||(o===0?l%2===0:l===11?o%2===1:c-Math.floor(c)>.5))&&s.fillRect(t+l*a,e+o*a,a+.3,a+.3)}}function rx(s){let t=[],e=[],i=[],n=[],r=[[.25,0,1],[.05,6.6,1],[0,7.3,0],[.12,8.2,0],[.5,8.85,0],[1.2,9.16,0],[2.2,9.2,0],...[9,16,23,30,37,44,51].map(l=>[l,9.2,0]),[58.2,9.2,0],[59,9.12,0],[59.6,8.8,0],[60.1,8.42,0],[60.7,8.28,0],[61.3,8.42,0],[61.8,8.82,0],[62.4,9.1,0],[63.1,9.17,0],[63.8,9.02,0],[64.25,8.6,0],[64.35,8,0],[64.3,7.7,2],[63.9,7.4,2],[63.9,4.7,1],[64.5,4.5,1],[64.95,4.2,1],[65.1,3.7,1],[65.1,0,1]].map(([l,c,h])=>[l/65-.5,c/18.4,h]),a=r.slice(1).map(([l,c],h)=>{let[d,f]=r[h],g=Math.hypot((l-d)*3.53,c-f)||1;return[-(c-f)/g,(l-d)*3.53/g]}),o=(l,c)=>{let h=a[l],d=a[c];if(!d||r[l][2]!==r[c][2]||h[0]*d[0]+h[1]*d[1]<.3)return h;let f=Math.hypot(h[0]+d[0],h[1]+d[1]);return[(h[0]+d[0])/f,(h[1]+d[1])/f]};for(let l=0;l<r.length-1;l++){let[c,h,d]=r[l],[f,g]=r[l+1],u=o(l,l-1),x=o(l,l+1),p=t.length/3;for(let m=0;m<=s;m++){let y=m/s*Math.PI*2,T=Math.cos(y),w=Math.sin(y);for(let[A,b,[v,S]]of[[c,h,u],[f,g,x]])t.push(A,b*w,b*T),e.push(v,S*w,S*T),i.push(A+.5,m/s,d)}for(let m=0;m<s;m++){let y=p+m*2;n.push(y,y+1,y+2,y+1,y+3,y+2)}}return{pos:new Float32Array(t),nor:new Float32Array(e),s:new Float32Array(i),ix:n}}var ax=`
precision highp float;
${Te}
uniform sampler2D tView, tDrops; uniform float uTime, uFloor, uTank, uTall, uMm; uniform vec2 uSize; varying vec2 vUv;
uniform vec4 uAxis[BODIES]; uniform float uThick[BODIES]; uniform int uCount;
// p: css px from the middle of the sill, upwards.
vec3 view(vec2 p, float blur) {
  // The far bank stands above the pile; in front of it is water, with the lights in it once more.
  float tall = max(uTank * 2.2, uSize.x * .64), y = p.y - uTank * .40, wet = smoothstep(4., -10., y);
  vec3 c = lin(textureLod(tView, vec2(p.x / (tall * 1.6) + .5, 1. - abs(y) * mix(1., .72, wet) / tall), blur + wet * 3.2).rgb);
  return c * mix(1., .52, wet);
}
// A drop that runs down the glass in fits and starts, and the clear track it leaves. xy: slope, z: water, w: wiped
vec4 run(vec2 p, float wide, float seed) {
  float col = floor(p.x / wide), h = hash11(col * 1.37 + seed), k = hash11(col * 2.91 + seed + 5.);
  float tall = uTall + 260., t = uTime * (.022 + .030 * h) + k * 9., n = floor(t);
  float f = fract(t), y = (f + sin(f * 6.28318 * 7.) * .018 + sin(f * 6.28318 * 3.) * .03) * tall - 130.;
  float r = mix(5., 10.5, hash11(col + n * 3.3 + seed));
  float down = uTall - p.y;                                                     // from the top edge
  float x = (col + .5) * wide + (hash11(col * 5.1 + n) - .5) * (wide - 5. * r) + (noise2(vec2(down * .011, col * 7. + n)) - .5) * 26.;
  vec2 q = vec2(p.x - x, down - y);
  float behind = -q.y;
  // The drop itself, heavier at the bottom.
  vec2 d = q / vec2(r, r * 1.45); d.x *= 1. + .38 * smoothstep(.3, -1., d.y);
  float in1 = 1. - dot(d, d);
  vec4 o = vec4(-d.x, d.y, 1., 1.) * smoothstep(0., .22, in1);
  // Beads left along the track, drying up.
  float w = smoothstep(r * .72, r * .5, abs(q.x)) * smoothstep(0., 12., behind) * smoothstep(tall * .62, tall * .25, behind);
  float step1 = r * 3.4, id = floor(down / step1), b = hash11(id * 3.7 + col + n), br = r * .42 * b * smoothstep(tall * .5, 0., behind);
  vec2 e = vec2(q.x - (b - .5) * r * .5, down - (id + .5) * step1) / max(br, .1);
  float in2 = (1. - dot(e, e)) * step(1., br) * step(r * 1.6, behind);
  o = mix(o, vec4(-e.x, e.y, 1., 1.), smoothstep(0., .4, in2) * (1. - o.z));
  o.w = max(o.w, w);
  return o;
}
void main() {
  vec2 p = vec2((vUv.x - .5) * uSize.x, (vUv.y - uFloor) * uSize.y);
  vec3 c;
  if (p.y >= 0.) {
    vec4 a = run(p, 116., 3.), b = run(p + vec2(57., 0.), 171., 29.);
    if (b.w > a.w) a = b;
    vec3 t = texture2D(tDrops, vec2(p.x, -p.y) / 700.).rgb;
    vec3 d = vec3((t.rg - .5) / .42 * vec2(1., -1.), smoothstep(.25, .75, t.b)) * (1. - a.w);
    d = mix(d, a.xyz, a.z);
    float calm = smoothstep(uTank * 1.30, uTank * .72, p.y);
    // The glass is a little misted, except where a drop has just wiped it.
    c = view(p, 0.) * (.92 + .08 * a.w) + vec3(.0055, .0080, .0120) * (1. - a.w);
    c *= 1. - .34 * exp(-p.y / (uTank * .42));                          // the pile keeps some light out
    if (d.z > .01) {
      // Each drop is a small wide-angle lens: the whole evening is in there, upside down.
      vec2 l = vec2(p.x, mix(uTank * .62, p.y, .22)) + d.xy * uTank * vec2(1.1, .95);
      float edge = dot(d.xy, d.xy);
      vec3 w = view(l, 2.2) * (1.7 - 1.2 * smoothstep(.35, 1.25, edge));
      float glint = pow(sat(dot(normalize(vec3(-d.xy, 1.1)), normalize(vec3(-.45, .72, .8)))), 34.);
      w += vec3(.70, .79, .88) * glint * .55;
      // Behind the text a drop keeps its shape, dark above and light below, but none of its sparkle.
      vec3 hush = c * mix(.66, 1.62, smoothstep(-.85, .8, d.y)) + vec3(.017, .020, .024) * glint;
      c = mix(c, mix(hush, w, calm), d.z);
    }
  } else {
    // The sill: dark and polished, so the window is in it again.
    float d = -p.y / max(uFloor * uSize.y, 1.);
    c = view(vec2(p.x, -p.y * 1.5 + 4.), 1.5 + 3. * sqrt(d)) * mix(.34, .10, d) + vec3(.0045, .0062, .0092);
    c += vec3(.13, .165, .21) * smoothstep(1.6, 0., -p.y);
    // Where a cell touches it, and close by, no light gets in.
    vec2 q = p / uMm; float near = 99.;
    for (int i = 0; i < BODIES; i++) {
      if (i >= uCount) break;
      vec4 a = uAxis[i];
      near = min(near, length(a.xy + a.zw * clamp(dot(q - a.xy, a.zw) / max(dot(a.zw, a.zw), 1.), -1., 1.) - q) - uThick[i]);
    }
    c *= 1. - .92 * exp(-.42 * max(near, 0.));
  }
  c = srgb(min(c, 1.));
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .012, 1.);
}`,ox=`
attribute vec3 aS; attribute vec4 iPose, iSize; attribute vec3 iSkin, iInk; attribute vec3 iTile;
uniform float uMirror; uniform vec4 uAxis[BODIES]; uniform float uThick[BODIES]; uniform int uCount;
varying vec3 vN, vW, vSkin, vInk; varying vec2 vTile, vUv; varying float vKind, vGlow, vHeight, vWrap, vHeld, vOpen;
void main() {
  // iPose: x, y, angle, roll. iSize: length, diameter, glow, held
  float cr = cos(iPose.w), sr = sin(iPose.w), ca = cos(iPose.z), sa = sin(iPose.z);
  vec3 p = position * vec3(iSize.x, iSize.y, iSize.y), n = normalize(normal * vec3(iSize.y / iSize.x * 3.53, 1., 1.));
  p.yz = vec2(cr * p.y - sr * p.z, sr * p.y + cr * p.z); n.yz = vec2(cr * n.y - sr * n.z, sr * n.y + cr * n.z);
  p.xy = vec2(ca * p.x - sa * p.y, sa * p.x + ca * p.y); n.xy = vec2(ca * n.x - sa * n.y, sa * n.x + ca * n.y);
  p.xy += iPose.xy;
  // How much of the room this point can see past the sill and the cells around it.
  vOpen = 1. - .62 * (.5 - .5 * n.y) * exp(-max(p.y, 0.) * .085);
  for (int i = 0; i < BODIES; i++) {
    if (i >= uCount) break;
    vec4 a = uAxis[i];
    if (abs(a.x - iPose.x) + abs(a.y - iPose.y) < .01) continue;
    vec3 d = vec3(a.xy + a.zw * clamp(dot(p.xy - a.xy, a.zw) / max(dot(a.zw, a.zw), 1.), -1., 1.), 0.) - p;
    float l = length(d), r = uThick[i];
    vOpen *= 1. - .80 * clamp(dot(n, d) / l + .12, 0., 1.) * min(1., r * r / (l * l));
  }
  p.y *= uMirror; n.y *= uMirror;
  vW = p; vN = n; vKind = aS.z; vUv = aS.xy; vTile = iTile.xy; vSkin = iSkin; vInk = iInk; vGlow = iSize.z; vHeight = p.y; vHeld = iSize.w;
  vWrap = (iSize.y / iSize.x) / (18.4 / 65.);
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.);
}`,lx=`
precision highp float;
${Te}
uniform sampler2D tAtlas, tEnv; uniform vec2 uGrid; uniform vec3 uCam; uniform float uMirror, uTop;
varying vec3 vN, vW, vSkin, vInk; varying vec2 vTile, vUv; varying float vKind, vGlow, vHeight, vWrap, vHeld, vOpen;
// The room: two soft lights over the viewer's shoulder, and the city at night all round.
vec3 room(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  return e * e * e * 16.;
}
void main() {
  // Above the tray there is text to read. Cells come into view at its edge.
  float here = max(vHeld, smoothstep(uTop + 4., uTop - 24., vHeight));
  if (here < .01) discard;
  vec3 N = normalize(vN), V = normalize(uCam - vW);
  // Shrunk plastic is never quite straight.
  float sleeved = step(vKind, .5);
  N = normalize(N + (vec3(noise2(vUv * vec2(11., 7.) + vTile * 3.7), noise2(vUv * vec2(17., 9.) + vTile * 5.1 + 9.), .5) - .5) * vec3(.10, .05, 0.) * sleeved);
  vec3 R = reflect(-V, N);
  float fres = pow(1. - sat(dot(N, V)), 5.);
  // The label is on the sleeve twice, the second time the other way round: one of them can always be read.
  float turn = vUv.y * 1.5;
  // Fat cells have more sleeve to spare, so the lettering keeps its shape.
  vec2 q = vec2(vUv.x, .5 - (fract(vUv.y * 2.) - .5) * 1.5 * vWrap);
  float on = step(abs(q.y - .5), .5);
  // The plus sign stays at its end.
  if (vUv.y > .5) { q.y = 1. - q.y; if (q.x < .83) { on *= step(.05, q.x); q.x = MID * 2. / 512. - q.x; } }
  vec2 uv = (vTile + clamp(q, .004, .996)) / uGrid;
  vec2 gx = vec2(dFdx(vUv.x), dFdx(turn) * vWrap) / uGrid, gy = vec2(dFdy(vUv.x), dFdy(turn) * vWrap) / uGrid;
  vec3 t = textureGrad(tAtlas, vec2(uv.x, 1. - uv.y), gx, gy).rgb * on;
  vec3 base = vKind < .5 ? mix(vSkin, vInk, max(t.r, t.g * .86)) : vKind < 1.5 ? vec3(.70, .71, .72) : vec3(.80, .81, .79);
  float metal = step(.5, vKind) * step(vKind, 1.5);
  float key = sat(dot(N, vec3(-.17, .76, .63)) * .82 + .18);
  vec3 lit = mix(vec3(.075, .125, .14), vec3(.25, .33, .35), N.y * .5 + .5) + key * vec3(1., .975, .93) * 1.02;
  float open = vOpen * vOpen;
  vec3 c = base * lit * mix(vOpen, open, .5) * (1. - metal * .72);
  c += room(R, 2.1 - metal * .1) * mix(vec3(.046 + .75 * fres), base * .85, metal) * mix(.12, 1., open);
  c = c * (1. + .55 * vGlow) + mix(vSkin, vec3(1.), .25) * vGlow * (.10 + .5 * fres);
  // Keep the hue of the sleeve while the light rolls off: orange must not turn yellow.
  float l = max(max(c.r, c.g), max(c.b, 1e-4));
  vec3 kept = c * (tonemap(vec3(l)).x / l);
  c = mix(tonemap(c), kept, .7);
  if (uMirror < 0.) {
    gl_FragColor = vec4(srgb(c), exp(vHeight * .050) * .30 * smoothstep(.2, -.6, vHeight));
    return;
  }
  gl_FragColor = vec4(srgb(c), here);
}`,Co=class{constructor(t,e,i,{lite:n=!1,reduced:r=!1}={}){this.gl=t,this.tank=i,this.reduced=r,this.time=0,this.cells=e.map(u=>({...u,body:null,roll:0,spin:0,over:0,glow:0,on:!1})),this.world=new Ao({gravity:1620}),this.world.onHit=(u,x,p)=>this.hit(u,x,p),this.chain=null,this.started=!1,this.hover=null,this.ghosts=[];let a=this.cells.length,o=rx(n?24:40),l=new Fn;l.setAttribute("position",new ee(o.pos,3)),l.setAttribute("normal",new ee(o.nor,3)),l.setAttribute("aS",new ee(o.s,3)),l.setIndex(o.ix),this.pose=new wi(new Float32Array(a*4),4),this.size=new wi(new Float32Array(a*4),4);let c=new Float32Array(a*3),h=new Float32Array(a*3),d=new Float32Array(a*3);this.cells.forEach((u,x)=>{let p=or(u.skin),m=or(u.ink);c.set([p.x,p.y,p.z],x*3),h.set([m.x,m.y,m.z],x*3),d.set([x%nn,Math.floor(x/nn),0],x*3)}),l.setAttribute("iPose",this.pose),l.setAttribute("iSize",this.size),l.setAttribute("iSkin",new wi(c,3)),l.setAttribute("iInk",new wi(h,3)),l.setAttribute("iTile",new wi(d,3)),this.geo=l;let f=ix(this.cells.map(u=>u.name),this.cells.map(u=>u.format));this.shared={tAtlas:{value:f},tEnv:{value:null},uGrid:{value:new gt(nn,f.rows)},uCam:{value:new V},uTop:{value:1e4},uAxis:{value:this.cells.map(()=>new Lt)},uThick:{value:new Float32Array(a)},uCount:{value:0}};let g=u=>{let x=new ye(l,new pe({vertexShader:ox,fragmentShader:lx,side:u<0?ke:ai,transparent:!0,depthWrite:!0,defines:{BODIES:a,MID:`${ud}.`},uniforms:{...this.shared,uMirror:{value:u}}}));return x.frustumCulled=!1,x};this.reflection=g(-1),this.reflection.renderOrder=-1,this.scene=new Ue,this.scene.add(this.reflection,g(1)),this.camera=new Oe(cd,1,10,6e3),this.bg=new ne(ax,{tView:{value:null},tDrops:{value:null},uTime:{value:0},uFloor:{value:.1},uTank:{value:400},uTall:{value:900},uMm:{value:1},uSize:{value:new gt(1,1)},uAxis:this.shared.uAxis,uThick:this.shared.uThick,uCount:this.shared.uCount},{defines:{BODIES:a}})}async prepare(){let[t,e,i]=await Promise.all(["rain","drops","env-studio"].map(n=>li(`studio/${n}.webp`)));return e.wrapS=e.wrapT=i.wrapS=fi,this.bg.u.tView.value=t,this.bg.u.tDrops.value=e,this.shared.tEnv.value=i,this}warm(){return Promise.all([this.bg.compile(this.gl),this.gl.compileAsync(this.scene,this.camera)])}setSize(t,e){this.w=t,this.h=e,this.camera.aspect=t/e,this.camera.updateProjectionMatrix();let i=this.tank.clientWidth;this.scale=Math.max(2.2,Math.min(3.4,i/545)),this.shared.uTop.value=this.tank.clientHeight/this.scale;let n=i/this.scale;if(n===this.width)return;this.width=n;let r=n*Math.min(this.tank.clientHeight/this.scale,260)*(.44+Math.min(n,545)*24e-5),a=0,o=this.cells.filter(c=>{let h=ld[c.format];return a+=h[0]*h[1],a<r});this.active=o.length;let l=this.world;l.statics=[new zn({x:0,y:-100,hx:n,hy:100,friction:.45}),new zn({x:-n/2-97,y:1500,hx:100,hy:3e3,friction:.15}),new zn({x:n/2+97,y:1500,hx:100,hy:3e3,friction:.15})];for(let c of this.cells)c.body&&(c.body.x=Math.max(-n/2+34,Math.min(n/2-34,c.body.x)));this.started&&this.fill(),l.wake()}fill(){let t=this.world,e=0;this.cells.forEach((i,n)=>{let r=n<this.active;r&&!i.body?this.add(i,(Math.random()-.5)*Math.max(10,this.width-80),260+24*e+++this.tank.clientHeight/this.scale*.7):!r&&i.body&&(t.bodies.splice(t.bodies.indexOf(i.body),1),t.pairs.clear(),i.body=null)}),t.wake()}add(t,e,i){let[n,r,a]=ld[t.format],o=new zn({x:e,y:i,angle:(Math.random()-.5)*1.1,hx:n/2,hy:r/2,mass:a});return o.cell=t,o.w=(Math.random()-.5)*1.6,t.roll=hd+(Math.random()-.5)*1.6,t.over=t.spin=0,t.body=o,this.world.bodies.push(o),o}start(){this.started||(this.started=!0,this.fill(),this.reduced&&this.settle())}settle(){let t=this.world;for(let e=0;e<900&&!t.still;e++)t.step(1/60),this.chain&&(this.chain.t+=1/60);t.still=!0,t.owed=0;for(let e of t.bodies)e.vx=e.vy=e.w=0;this.ghosts=[],this.sorted=-1,this.chain=null}toWorld(t,e){let i=this.tank.getBoundingClientRect();return[(t-i.left-i.width/2)/this.scale,(i.bottom-e)/this.scale]}pick(t,e,i=3){let[n,r]=this.toWorld(t,e),a=null,o=i;for(let l of this.world.bodies){let[c,h]=l.local(n,r),d=Math.max(Math.abs(c)-l.hx,Math.abs(h)-l.hy);d<o&&(o=d,a=l)}return a&&{body:a,cell:a.cell,x:n,y:r}}strike(t,e,i,n,r,a=1){let o=Eo*a;t.push(n*o,r*o,e,i),this.world.wake(),t.cell.glow=1,this.chain={set:new Set([t]),t:0}}click(t,e){let i=this.pick(t,e,6);if(!i)return this.wave(t,e),null;let n=i.body,r=(n.x-i.x)/n.hx,a=.85+Math.max(0,(n.y-i.y)/n.hy)*.5;r=r*.75+(Math.random()-.5)*.12;let o=Math.hypot(r,a);return this.strike(n,i.x,i.y,r/o,a/o),i.cell}retire(){let t=this.world,e=null;for(let i of t.bodies)i.cell!==this.held?.body.cell&&(!e||i.y>e.y)&&(e=i);e&&(t.bodies.splice(t.bodies.indexOf(e),1),t.pairs.clear(),e.cell.body=null,this.ghosts.push({cell:e.cell,x:e.x,y:e.y,a:e.a,size:1,l:e.hx*2,d:e.hy*2}))}kick(t){let e=this.cells.find(r=>r.name===t);if(!e)return!1;if(!e.body){for(;this.world.bodies.length>=this.active;)this.retire();let r=this.add(e,(Math.random()-.5)*this.width*.5,this.tank.clientHeight/this.scale+60);return r.vy=-700,this.sorted=-1,this.world.wake(),e.glow=1,this.chain={set:new Set([r]),t:0},!0}let i=e.body,n=Math.random()<.5?-1:1;return this.strike(i,i.x+n*i.hx*.45,i.y,-n*.28,.96,1.15),!0}wave(t,e,i=1){let[n,r]=this.toWorld(t,e);this.chain=null;for(let a of this.world.bodies){let o=a.x-n,l=a.y-r+12,c=Math.hypot(o,l)||1,h=i*Math.exp(-((c/75)**2))*.9;h>.03&&a.push(o/c*Eo*h,l/c*Eo*h+Eo*h*.4,a.x+(Math.random()-.5)*a.hx*.6,a.y)}this.world.wake()}shake(){this.chain=null;for(let t of this.world.bodies)t.push((Math.random()-.5)*t.mass*520,t.mass*(520+Math.random()*420),t.x+(Math.random()-.5)*t.hx,t.y);this.world.wake()}hit(t,e,i){let n=this.chain;if(!n||n.t>3||i<40)return;let r=a=>{!a.cell||n.set.has(a)||(n.set.add(a),a.cell.glow=Math.max(a.cell.glow,Math.min(.75,i/500)))};n.set.has(t)?r(e):n.set.has(e)&&r(t)}grab(t,e){let i=this.pick(t,e,6);if(!i)return null;let[n,r]=i.body.local(i.x,i.y);return this.held={body:i.body,lx:n,ly:r,x:i.x,y:i.y},this.chain=null,this.world.wake(),i.cell}drag(t,e){this.held&&([this.held.x,this.held.y]=this.toWorld(t,e),this.world.wake())}release(){let t=this.held;if(this.held=null,!t)return;let e=t.body,i=Math.hypot(e.vx,e.vy);if(i<60)return;let n=Math.min(1,1900/i);e.vx*=n,e.vy*=n,this.chain={set:new Set([e]),t:0}}update(t,e=t){if(this.time+=t,!this.started)return;let i=this.world;if(this.reduced&&(t=this.held?e:0,!this.held&&!i.still&&this.settle()),this.held){let{body:u,lx:x,ly:p,x:m,y}=this.held,T=Math.cos(u.a),w=Math.sin(u.a),A=T*x-w*p,b=w*x+T*p,v=(m-u.x-A)*13,S=(y-u.y-b)*13,P=1-Math.exp(-t*26),C=(v-(u.vx-u.w*b))*P*u.mass*.8,I=(S-(u.vy+u.w*A)+i.g*t)*P*u.mass*.8;u.push(C,I,u.x+A,u.y+b),u.w*=Math.exp(-t*4)}i.still||i.step(Math.min(t,1/30)),this.chain&&((this.chain.t+=t)>3||i.still)&&(this.chain=null);let n=this.pose.array,r=this.size.array,a=t?i.owed:0,{x:o,z:l}=this.camera.position;i.bodies.forEach((u,x)=>{let p=u.cell,m=-Math.sin(u.a)*u.vx+Math.cos(u.a)*u.vy,y=-m/u.hy*.55;p.spin+=(y-p.spin)*(1-Math.exp(-t*7)),p.roll+=p.spin*t;let T=Math.exp(-Math.abs(m)/30),w=Math.cos(u.a);Math.abs(w)>.1&&(p.over=w<0?Math.PI:0);let A=hd+p.over-Math.atan2(-Math.sin(u.a)*(o-u.x)+Math.cos(u.a)*l*.18,l),b=Math.round((p.roll-A)/(Math.PI*2))*Math.PI*2+A;t?p.roll+=(b-p.roll)*(1-Math.exp(-t*5*T)):this.reduced&&(p.roll=b),p.glow*=Math.exp(-e*2.6);let v=this.hover===p?.35:0;n.set([u.x+u.vx*a,u.y+u.vy*a,u.a+u.w*a,p.roll],x*4),p.held=(p.held||0)+((this.held?.body===u?1:0)-(p.held||0))*(1-Math.exp(-e*7)),r.set([u.hx*2,u.hy*2,Math.max(p.glow,v),p.held],x*4)});let c=i.bodies.length;for(let u of this.ghosts)u.size*=Math.exp(-t*11);this.ghosts.some(u=>u.size<.03)&&(this.ghosts=this.ghosts.filter(u=>u.size>=.03),this.sorted=-1),this.ghosts.forEach((u,x)=>{n.set([u.x,u.y,u.a,u.cell.roll],(c+x)*4),r.set([u.l*u.size,u.d*u.size,.6,0],(c+x)*4)});let h=Math.min(this.cells.length,c+this.ghosts.length);this.geo.instanceCount=h;let{uAxis:d,uThick:f,uCount:g}=this.shared;g.value=c,i.bodies.forEach((u,x)=>{let p=u.hx-u.hy*.4;d.value[x].set(u.x,u.y,Math.cos(u.a)*p,Math.sin(u.a)*p),f.value[x]=u.hy}),this.sorted!==h&&this.sort(),this.pose.needsUpdate=this.size.needsUpdate=!0}sort(){let t=this.geo,e=[...this.world.bodies,...this.ghosts].slice(0,this.cells.length);this.sorted=e.length,e.forEach(({cell:i},n)=>{let r=this.cells.indexOf(i),a=or(i.skin),o=or(i.ink);t.attributes.iSkin.array.set([a.x,a.y,a.z],n*3),t.attributes.iInk.array.set([o.x,o.y,o.z],n*3),t.attributes.iTile.array.set([r%nn,Math.floor(r/nn),0],n*3)});for(let i of["iSkin","iInk","iTile"])t.attributes[i].needsUpdate=!0}render({x:t,y:e,w:i,h:n}){let r=this.gl,a=this.tank.getBoundingClientRect(),o=a.left+a.width/2,l=a.bottom,c=this.camera;c.position.set((this.w/2-o)/this.scale,(l-this.h/2)/this.scale,this.h/this.scale/2/Math.tan(cd*Math.PI/360)),c.updateMatrixWorld(),this.shared.uCam.value.copy(c.position);let h=this.bg.u;h.uTime.value=this.time,h.uSize.value.set(this.w,this.h),h.uFloor.value=1-l/this.h,h.uMm.value=this.scale,h.uTank.value=a.height,h.uTall.value=l-this.tank.parentElement.getBoundingClientRect().top,r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.bg.render(r,null),r.clearDepth(),this.started&&r.render(this.scene,c)}},hd=Math.PI/2;var ci=216,mi=279,Lc=Math.PI/180,cx={ranging:{leaves:5,author:[.411,.2669,.589,.2795],curl:[10,2,3]},physics:{leaves:4,author:[.413,.2583,.591,.2709],curl:[4,7,2]},typography:{leaves:4,author:[.3643,.2226,.5749,.2377],curl:[9,2,5]},cells:{leaves:3,author:[.1905,.2929,.4253,.3118],curl:[6,4,3]},bias:{leaves:3,author:[.4781,.2929,.7129,.3118],curl:[8,3,6]},docu:{leaves:3,author:[.2912,.2007,.526,.2196],curl:[5,6,2]}},hx={leaves:4,curl:[7,3,5]},dd=[[-.36,.52,-6],[.86,.42,7],[-.95,-.16,-10.5],[.42,-.95,3.5],[-.5,-.86,-3.6],[.98,-.42,11.5]],ux=[-1.8,1.5,-1.2,2,-2.2,1.3];function fd(s,t,e=0){let i=[],n=[],r=(c,h)=>e?[-h/2-e,...Array.from({length:c+1},(d,f)=>(f/c-.5)*h),h/2+e]:Array.from({length:c+1},(d,f)=>(f/c-.5)*h),a=r(s,ci),o=r(t,mi);for(let c of o)for(let h of a)i.push(h,c,0);for(let c=0;c<o.length-1;c++)for(let h=0;h<a.length-1;h++){let d=c*a.length+h,f=d+a.length;n.push(d,d+1,f,f,d+1,f+1)}let l=new we;return l.setAttribute("position",new ee(new Float32Array(i),3)),l.setIndex(n),l}var md=`
uniform vec2 uScreen, uAt, uTurn; uniform float uK, uTime; uniform vec4 uSlip, uBend; uniform vec3 uCurl; uniform vec2 uSeed;
const vec2 HALF = vec2(${(ci/2).toFixed(1)}, ${(mi/2).toFixed(1)});
const float FAR = 134.65;
void corner(vec2 p, vec2 e, float from, float high, float reach, inout float w, inout vec2 g, inout vec2 back) {
  float s = max(dot(p, e) - from, 0.), c = high / (reach * reach);
  w += c * s * s; g += e * 2. * c * s; back -= e * .667 * c * c * s * s * s;
}
// A place on the sheet, y up: where it is once the paper is bent (z: above the pile), and how the paper faces there.
vec3 bent(vec2 p, out vec3 n) {
  // Paper is never quite flat, and its corners least of all.
  vec2 q1 = vec2(.021, .013), q2 = vec2(-.012, .027), g = vec2(0.), back = vec2(0.); float w = 0.;
  w += .9 * sin(dot(p, q1) + uSeed.x) + .7 * sin(dot(p, q2) + uSeed.y) + 1.6;
  g += .9 * q1 * cos(dot(p, q1) + uSeed.x) + .7 * q2 * cos(dot(p, q2) + uSeed.y);
  float less = uSlip.w;
  corner(p, vec2(.819, -.574), 63.5, uCurl.x * less, 105., w, g, back);
  corner(p, vec2(.8, .6), 80., uCurl.y * less, 90., w, g, back);
  corner(p, vec2(-.8, -.6), 80., uCurl.z * less, 90., w, g, back);
  // Held by one edge it bends along a circle, and the air runs through below it.
  vec2 e = vec2(uBend.x * .978, -.208), f = vec2(-e.y, e.x);
  float a = dot(p, e) + FAR, b = dot(p, f), k = uBend.y * less + 1e-5, t = k * a, air = a / (2. * FAR);
  w += uBend.w * air * sin(a * .036 - uTime * 11.);
  g += e * uBend.w * (.036 * air * cos(a * .036 - uTime * 11.) + sin(a * .036 - uTime * 11.) / (2. * FAR));
  vec3 N = vec3(-sin(t) * e, cos(t)), T = vec3(cos(t) * e, sin(t));
  n = normalize(N - T * dot(g, e) - vec3(f, 0.) * dot(g, f));
  return vec3(e * (sin(t) / k - FAR) + f * b + back, (1. - cos(t)) / k + uBend.z) + N * w;
}
vec2 turned(vec2 p) { return vec2(uTurn.x * p.x - uTurn.y * p.y, uTurn.y * p.x + uTurn.x * p.y); }
vec2 slipped(vec2 p) { vec2 q = p - vec2(-94., 126.); return p + uSlip.xy + vec2(-q.y, q.x) * uSlip.z; }     // round the staple
vec4 onScreen(vec2 p) { return vec4(p / uScreen * 2. - 1., 0., 1.); }`,dx=`
${md}
varying vec2 vP, vAt; varying vec3 vN;
void main() {
  vec3 n, q = bent(position.xy, n);
  q.z = max(q.z - (1. - uSlip.w) * 2., 0.);
  vP = position.xy; vN = vec3(turned(n.xy), n.z);
  vAt = uAt + turned(slipped(q.xy)) * uK * 1300. / (1300. - q.z * uK);      // what is higher is nearer
  gl_Position = onScreen(vAt);
}`,gd=`
uniform vec4 uPool;
float pool(vec2 p) { vec2 d = (p - uPool.xy) / uPool.zw; return pow(max(1. - dot(d, d), 0.), 2.3); }`,fx=`
precision highp float;
${Te}
${go}
${gd}
uniform sampler2D tPage; uniform vec4 uName; uniform vec3 uFace; uniform float uK; varying vec2 vP, vAt; varying vec3 vN;     // uFace: is it the first leaf, how far the marker has got, its own number
void main() {
  vec3 N = normalize(vN); vec2 uv = vec2(vP.x / ${ci.toFixed(1)} + .5, .5 - vP.y / ${mi.toFixed(1)});
  vec3 ink = uFace.x > .5 ? lin(texture2D(tPage, uv, -.7).rgb) : vec3(1.);
  vec3 c = mix(vec3(.026, .027, .032), vec3(.880, .868, .836), ink);
  // Fibers, and a surface that is a little cloudy.
  c *= 1. + (noise2(vP * 3.7) - .5) * .022 + (noise2(vP * .21 + uFace.z * 9.) - .5) * .020;
  if (uFace.y > 0.) {
    // The marker goes over the name from left to right. Its tip is cut at a slant, and it leaves streaks.
    float h = uName.w - uName.y, x = (uv.x - uName.x + h * .5) / (uName.z - uName.x + h), y = (uv.y - uName.y) / h;
    float wob = (noise2(vec2(uv.x * 46., uFace.z)) - .5) * .16, end = uFace.y * 1.03 - (y - .5) * .02;
    float in_ = smoothstep(-.32, -.22, y + wob) * smoothstep(1.30, 1.20, y + wob) * smoothstep(-.002, .008, x) * smoothstep(end, end - .012, x);
    float streak = .90 + .10 * noise2(vec2(uv.x * 14., y * 7. + uFace.z)) + .10 * smoothstep(.03, .0, abs(x - .012));
    c *= mix(vec3(1.), vec3(1.02, .90, .10), in_ * streak);
  }
  vec3 light = FILL * 1.12 + KEY * sat(dot(N, LAMP)) * 1.45;
  light *= .28 + .82 * pool(vAt);
  // The cut edges: a bright hair toward the lamp, a dark one away from it.
  vec2 d = HALF_SHEET - abs(vP); float edge = smoothstep(.75, 0., min(d.x, d.y)), to = d.x < d.y ? -sign(vP.x) : sign(vP.y);
  c *= 1. + edge * (to > 0. ? .05 : -.20) - (uFace.x > .5 ? 0. : .10);
  gl_FragColor = vec4(expose(c * light), 1.);
}`.replace("HALF_SHEET",`vec2(${(ci/2).toFixed(1)}, ${(mi/2).toFixed(1)})`),px=`
${md}
varying vec2 vP; varying float vZ;
void main() {
  vec2 in_ = clamp(position.xy, -HALF, HALF); vec3 n, q = bent(in_, n);
  vP = position.xy; vZ = q.z;
  gl_Position = onScreen(uAt + (turned(q.xy + position.xy - in_) + vec2(.60, -.92) * (q.z + uSlip.x)) * uK);
}`,mx=`
precision highp float; uniform float uK; varying vec2 vP; varying float vZ;
void main() {
  vec2 q = abs(vP) - vec2(${(ci/2).toFixed(1)}, ${(mi/2).toFixed(1)}); float d = length(max(q, 0.)) + min(max(q.x, q.y), 0.);
  float w = .8 / uK + max(vZ, 0.) * .34, dark = (1. - smoothstep(-w, w, d)) * mix(.66, .30, clamp(vZ / 80., 0., 1.));
  dark = max(dark, .20 * exp(-max(d, 0.) / 7.) * smoothstep(40., 26., d));               // where the paper keeps off the light of the room
  gl_FragColor = vec4(0., 0., 0., dark);
}`,gx=`
precision highp float;
${Te}
${gd}
uniform vec2 uScreen; varying vec2 vUv;
void main() {
  vec3 room = vec3(.0784, .0902, .1137), lamp = vec3(.349, .380, .435);     // #14171d and #59616f, as in the style sheet
  float t = pool(vUv * uScreen) * .94;
  gl_FragColor = vec4(mix(room, lamp, t) + (hash12(gl_FragCoord.xy) - .5) / 255., 1.);
}`,Ei=(s,t,e,i)=>{let n=s[0]-t,r=(s[1]+e*n)*i,a=Math.exp(-e*i);s[0]=t+(n+r)*a,s[1]=(s[1]-e*r)*a},pd=(s,t,e)=>{let i=Math.max(0,Math.min(1,(e-s)/(t-s)));return i*i*(3-2*i)},Ro=class{constructor(t,e,i,{reduced:n=!1}={}){this.gl=t,this.el=e,this.reduced=n,this.time=0,this.want=0,this.turns=i.length,this.began=-1,this.dealt=!1,this.seen=!1,this.size=null,this.finger=null,this.mid=[0,0],this.box=[0,0],this.cam=new pi(-1,1,1,-1,0,1),this.scene=new Ue,this.shared={uScreen:{value:new gt(1,1)},uK:{value:1},uTime:{value:0},uPool:{value:new Lt(0,0,1,1)}},this.ground=new ne(gx,{uScreen:this.shared.uScreen,uPool:this.shared.uPool}),this.sheets=i.map((r,a)=>({page:r,...hx,...cx[r]})).map((r,a)=>({i:a,...r,meshes:[],mode:"wait",start:0,side:1,marked:0,rested:0,turn:i.length-a,order:i.length-a,x:[0,0],y:[0,0],r:[0,0],bend:[0,0],high:[0,0],air:0,corners:r.curl.map(o=>[o,0]),top:[0,0,0],aside:[0,0,0],u:{uAt:{value:new gt},uTurn:{value:new gt(1,0)},uBend:{value:new Lt(1,0,0,0)},uCurl:{value:new V},uSeed:{value:new gt(a*2.4,a*1.7+1)}}}))}async prepare(){let t=await Promise.all(this.sheets.map(n=>li(`papers/${n.page}.webp`))),e=fd(26,32),i=fd(18,22,40);return this.sheets.forEach((n,r)=>{let a=(o,l,c,h)=>{let d=new ye(o,new pe({vertexShader:l,fragmentShader:c,uniforms:{...this.shared,...n.u,...h},transparent:!0,depthTest:!1,depthWrite:!1,blending:Ui,blendSrc:gn,blendDst:Qi}));d.frustumCulled=d.matrixAutoUpdate=!1,this.scene.add(d),n.meshes.push(d)};a(i,px,mx,{uSlip:{value:new Lt(.45*n.leaves,0,0,1)}});for(let o=n.leaves-1;o>=0;o--){let l=Math.sin(r*5.1+o*2.7);a(e,dx,fx,{tPage:{value:t[r]},uName:{value:new Lt(...n.author??[0,0,1,1])},uFace:o?{value:new V(0,0,r+o*.37)}:n.face={value:new V(1,0,r)},uSlip:{value:new Lt(o*.42,-o*.5,l*o*.0011,1-o*.045)}})}}),this}warm(){return Promise.all([this.ground.compile(this.gl),this.gl.compileAsync(this.scene,this.cam)])}setSize(t,e){this.w=t,this.h=e,this.shared.uScreen.value.set(t,e)}fit(t,e){let i=Math.min(t*.64,e*.8*ci/mi),n=i*mi/ci,r=[Math.max(0,t-i*1.06)/2,Math.max(0,e-n*1.04)/2],a=!this.wide,o=a?1:i/this.wide;this.wide=i,this.high=n,this.box=[t,e],this.shared.uK.value=i/ci,this.size={left:(t-i)/2,top:(e-n)/2,width:i,height:n};let l=Math.min(this.mid[0],document.documentElement.clientWidth-this.mid[0])-16;for(let c of this.sheets){let h=dd.length,[d,f,g]=dd[c.i%h],u=c.i<h?1:-.85,x=g*u*Lc,p=Math.max(0,l-this.reach(c,x));c.aside=[Math.max(-p,Math.min(p,d*u*r[0])),f*r[1],x],c.top=[0,0,ux[c.i%h]*Lc];for(let m of[c.x,c.y])m[0]*=o,m[1]*=o}if(!this.dealt)for(let c of this.sheets)c.x=[this.w-this.mid[0]+i*.8,0],c.y=[c.aside[1],0],c.r=[c.aside[2]+.12,0]}deal(){this.dealt=!0;let t=this.sheets.filter(e=>e.i!==this.want).reverse();t.push(this.sheets[this.want]),t.forEach((e,i)=>{e.turn=e.order=++this.turns,e.start=this.time+i*.13,e.mode="wait",e.side=1}),this.began=this.time+t.length*.13}settle(){let t=this.sheets[this.want];this.dealt=!0,t!==this.first()&&(t.turn=++this.turns);for(let e of this.sheets){let[i,n,r]=e===t?e.top:e.aside;Object.assign(e,{mode:"rest",order:e.turn,x:[i,0],y:[n,0],r:[r,0],bend:[0,0],high:[0,0],air:0,corners:e.curl.map(a=>[a,0])}),e===t&&(e.marked=1)}}first(){return this.sheets.reduce((t,e)=>e.turn>t.turn?e:t)}reach(t,e=t.r[0]){return(Math.abs(Math.cos(e))*this.wide+Math.abs(Math.sin(e))*this.high)/2}point(t,e){this.finger=t===void 0?null:[t,e]}local(t,[e,i]){let n=(e-this.mid[0]-t.x[0])/this.shared.uK.value,r=(this.h-i-this.mid[1]-t.y[0])/this.shared.uK.value,a=Math.cos(t.r[0]),o=Math.sin(t.r[0]);return[a*n+o*r,a*r-o*n]}pick(t,e){let i=this.sheets.filter(n=>{let[r,a]=this.local(n,[t,e]);return Math.abs(r)<ci/2&&Math.abs(a)<mi/2}).sort((n,r)=>r.order-n.order)[0];return i?i.i:-1}update(t){let e=this.el.getBoundingClientRect();if(this.seen=e.width>0&&e.bottom>-60&&e.top<this.h+60,!!e.width&&(this.mid=[e.left+e.width/2,this.h-(e.top+e.height/2)],(Math.abs(e.width-this.box[0])>.5||Math.abs(e.height-this.box[1])>.5)&&this.fit(e.width,e.height),this.shared.uPool.value.set(this.mid[0]-this.wide*.05,this.mid[1]+this.high*.05,Math.max(e.width*.8,this.wide*1.15),Math.max(e.height*.8,this.high*.92)),!!this.seen)){if(this.reduced||!t)this.settle();else if(this.time+=t,this.shared.uTime.value=this.time,!this.dealt&&Math.min(e.bottom,this.h)-Math.max(e.top,0)>e.height*.34&&this.deal(),this.dealt){this.next();for(let i of this.sheets)this.move(i,t)}this.pose()}}next(){let t=this.sheets[this.want];if(!(t===this.first()||this.time-this.began<.2)){if(t.mode==="out"){t.turn=++this.turns;return}t.mode!=="rest"&&Math.abs(t.x[0]-t.aside[0])>this.wide*.1||(Object.assign(t,{mode:"out",turn:++this.turns,side:this.both&&t.x[0]<-this.wide*.1?-1:1}),this.began=this.time)}}move(t,e){let{wide:i}=this,n=t===this.first();if(t.mode==="wait"){if(this.time<t.start)return;t.mode="in"}if(t.mode==="out"){let{side:l}=t,c=this.reach(t),h=this.sheets.filter(u=>u!==t&&u.mode!=="out"),d=this.first(),f=Math.max(0,...h.map(u=>l*(u===d?u.top:u.aside)[0]+this.reach(u)))+c,g=Math.max(0,...h.filter(u=>u.order>t.order).map(u=>l*u.x[0]+this.reach(u)))+c;Ei(t.x,l*(f+i*.14),11.5,e),Ei(t.y,t.aside[1]*.8-i*.02,8,e),Ei(t.r,t.aside[2]*.5-t.side*3*Lc,8,e),Ei(t.bend,.0031,9,e),Ei(t.high,0,9,e),l*t.x[0]>g+2&&(t.mode="in",t.order=t.turn,t.rested=0)}else{let[l,c,h]=n?t.top:t.aside,d=Math.hypot(t.x[0]-l,t.y[0]-c)/i,f=t.mode==="in",g=f?7.6:5;Ei(t.x,l,g,e),Ei(t.y,c,g,e),Ei(t.r,h,g*.85,e),Ei(t.bend,f?.0036*pd(.06,.7,d):0,8,e),Ei(t.high,f?13*pd(.02,.4,d):0,f&&d>.1?12:5.5,e),f&&d<.02&&t.high[0]<.5&&(t.mode="rest"),t.rested=n&&d<.05?t.rested+e:0,t.rested>.1&&(t.marked=Math.min(1,t.marked+e/.55))}let r=Math.hypot(t.x[1],t.y[1])/i;t.air+=(Math.min(3.2,r*1.3)-t.air)*(1-Math.exp(-e*6));let a=n&&this.finger&&t.mode!=="out"?this.local(t,this.finger):null,o=a&&Math.abs(a[0])<ci/2+12&&Math.abs(a[1])<mi/2+12;[[ci/2,-mi/2,44],[ci/2,mi/2,34],[-ci/2,-mi/2,34]].forEach(([l,c,h],d)=>{let f=o?Math.exp(-((a[0]-l)**2+(a[1]-c)**2)/7200):0;Ei(t.corners[d],t.curl[d]+f*h+(o&&!d?7:0)+Math.sin(this.time*(.6+d*.17)+t.i*1.9+d)*.7,7,e)})}pose(){[...this.sheets].sort((e,i)=>e.order-i.order).forEach((e,i)=>{e.meshes.forEach((r,a)=>{r.renderOrder=i*10+a});let{u:n}=e;n.uAt.value.set(this.mid[0]+e.x[0],this.mid[1]+e.y[0]),n.uTurn.value.set(Math.cos(e.r[0]),Math.sin(e.r[0])),n.uBend.value.set(e.side,Math.max(e.bend[0],0),Math.max(e.high[0],0),e.air),n.uCurl.value.set(...e.corners.map(r=>Math.max(r[0],0))),e.face.value.y=e.author&&e.marked>0?e.marked*(2-e.marked):0})}render({x:t,y:e,w:i,h:n}){let{gl:r}=this;r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.ground.render(r,null),this.seen&&this.dealt&&r.render(this.scene,this.cam)}};var xd=1.25,yd=-1.45,_d=1.3,Po=7.2,vx=4*xd+2*(_d-yd),xx=1.5,yx=150,vd=Po*1e3,_x=`
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { vec3 e = texelFetch(tMap, ivec2(gl_FragCoord.xy), 0).rgb; e *= e; gl_FragColor = vec4(e * e * 40., 1.); }`,Mx=`
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { vec3 c = vec3(0.); for (int i = 0; i < 64; i++) c += textureLod(tMap, vec2(vUv.x, (float(i) + .5) / 64.), 1.).rgb; gl_FragColor = vec4(c / 64., 1.); }`,Sx=`
precision highp float;
${Te}
uniform sampler2D tWall, tMean;
uniform float uTime, uTravel, uWarp, uAspect, uTan, uPixel, uBlur, uRoll, uAim; uniform vec2 uEye;
varying vec2 vUv;
const float HALF = ${xd.toFixed(3)}, LOW = ${yd.toFixed(3)}, HIGH = ${_d.toFixed(3)}, ROUND = ${vx.toFixed(3)};
// How far it is along a line of sight to the next side wall, and to the floor or the ceiling.
vec2 reach(vec2 o, vec2 d) { return (mix(vec2(-HALF, LOW), vec2(HALF, HIGH), step(0., d)) - o) / (d + vec2(equal(d, vec2(0.))) * 1e-6); }
// Where it meets the aisle: meters ahead, and the place around it. From the left edge of the floor
// to the right, up the racks, back along the ceiling and down the other racks.
vec2 meet(vec2 o, vec2 d, vec2 k, bool level) {
  float t = level ? k.y : k.x; vec2 h = clamp(o + d * t, vec2(-HALF, LOW), vec2(HALF, HIGH));
  return vec2(t, (level ? (d.y < 0. ? h.x + HALF : 3. * HALF + (HIGH - LOW) - h.x) : (d.x > 0. ? 2. * HALF + h.y - LOW : 4. * HALF + (HIGH - LOW) + HIGH - h.y)) / ROUND);
}
// The light coming from there. wide, deep: how much of the wall, across and along, falls into this pixel.
vec3 light(vec2 m, float wide, float deep) {
  vec2 uv = vec2(m.y, (m.x + uTravel) / ${Po});
  vec3 near = textureGrad(tWall, uv, vec2(wide / ROUND, 0.), vec2(0., (deep + uBlur) / ${Po})).rgb;
  return mix(near, textureLod(tMean, vec2(m.y, .5), log2(max(wide / ROUND * 2048., 1.))).rgb, smoothstep(.45, 1.9, uBlur + deep * .22));
}
// Fine lines take their color from where they are: lamps above, status lights at the sides.
vec3 tint(float a) {
  float up = sin(a), side = abs(cos(a));
  return mix(mix(vec3(.30, .46, 1.), vec3(.22, 1., .62), smoothstep(.55, .98, side) * .55), vec3(.86, .93, 1.), smoothstep(.20, .80, up));
}
float streak(float a, float z, float n, float s) {
  float cell = a * n / 6.28318, id = floor(cell);
  float v = noise2(vec2(id * 7.13 + s, z * (.5 + .5 * hash11(id * 1.7 + s)) + uTravel * .11 * (.6 + hash11(id + s) * 1.2)));
  return smoothstep(.62, .98, v) * smoothstep(.5, .12, abs(fract(cell) - .5));
}
// What is seen on one of the four sides.
vec3 surface(vec2 d, vec2 reached, bool level, float px) {
  vec2 m = meet(uEye, d, reached, level);
  float far = m.x, wide = px * far;
  vec3 c = light(m, wide, wide * far / (level ? abs(uEye.y - (d.y < 0. ? LOW : HIGH)) : HALF));
  // The polished floor reflects more the flatter one looks at it, and smears the lamps along the way.
  if (level && d.y < 0. && far < 60.) {
    vec2 at = uEye + d * far, e = vec2(d.x, -d.y), q = reach(at, e);
    float cosine = -d.y / length(vec3(d, 1.)), f = .035 + .965 * pow(1. - cosine, 5.), rough = .035;
    vec2 k = meet(at, e, q, q.y < q.x); float all = far + k.x, lamps = smoothstep(1.25, .8, q.y / q.x);
    // Tiles are never perfectly level: each throws the picture back a hair differently.
    vec2 tile = floor(vec2((at.x + HALF) / .625, (far + uTravel) / .6));
    // Roughness draws a reflection out toward the viewer: a lamp overhead along the aisle, a light in a rack from top to bottom.
    vec3 thrown = light(vec2(k.x + far + (hash12(tile) - .5) * .02 * k.x, k.y + (hash12(tile + 7.) - .5) * .00015 * all),
      px * all + rough * k.x * mix(2.4, .9, lamps), px * all * all / HIGH + rough * mix(.6 * k.x, all * (1. + all * .25), lamps));
    // The holes of the grilles and the joints are darker than what is around them, and throw nothing back.
    float around = dot(textureLod(tWall, vec2(m.y, (far + uTravel) / ${Po}), log2(float(textureSize(tWall, 0).x) / 64.)).rgb, vec3(1.));
    c = mix(c, thrown, f * .92 * clamp(dot(c, vec3(1.)) / (around * .8 + 1e-4), 0., 1.));
  }
  return c;
}
void main() {
  vec2 d = vec2((vUv.x * 2. - 1. - uAim) * uAspect, vUv.y * 2. - 1.) * uTan;
  float cr = cos(uRoll), sr = sin(uRoll);
  d = mat2(cr, -sr, sr, cr) * d;
  float r = length(d) + 1e-4, px = uPixel * uTan;
  vec2 q = reach(uEye, d);
  float edge = 1. / q.x - 1. / q.y, far = min(q.x, q.y);      // changes evenly across the screen, unlike the distances
  // Along the four edges of the aisle a pixel sees a little of both sides.
  float both = max(.5 - abs(edge) / max(length(vec2(dFdx(edge), dFdy(edge))), 1e-6), 0.);
  vec3 c = surface(d, q, edge < 0., px);
  if (both > .01) c = mix(c, surface(d, q, edge >= 0., px), both);
  // It fades into bright haze, long before the picture runs out of detail.
  float haze = 1. - exp(-far * .022);
  c = mix(c, vec3(.42, .50, .60) * (.12 + .88 * smoothstep(14., 90., far)), haze);
  // Light speed: fine lines between the lamps, and the point where they all come from.
  float a = atan(d.y, d.x), rr = r / uTan * .5;
  if (uWarp > .015) {
    float wz = .55 / rr * mix(1.6, .16, sqrt(uWarp));
    float s = streak(a, wz, 150., 3.) * .5 + streak(a, wz * 1.4, 310., 11.) * .75;
    c = mix(c, c * c * vec3(.70, .82, 1.05), smoothstep(.1, .8, uWarp) * .8) + tint(a) * s * smoothstep(.02, .42, rr) * smoothstep(0., .5, uWarp) * (.10 + 1.05 * uWarp);
    float w2 = uWarp * uWarp, core = exp(-rr * mix(22., 9.5, w2)) + .22 * exp(-rr * mix(30., 3.2, w2));
    c += mix(vec3(.30, .42, .9), vec3(.80, .88, 1.), uWarp) * core * 1.6 * w2;
  }
  c *= vec3(.94, .99, 1.07) * (1.04 - .40 * smoothstep(.35, 1.25, rr));
  c = srgb(tonemap(c * 1.55));
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .016, 1.);
}`,Lo=class{constructor(t,{lite:e=!1}={}){this.gl=t,this.lite=e,this.warp=0,this.pace=0,this.heading=1,this.way=1,this.travel=0,this.time=0,this.boost=0,this.aim=0,this.eye=new gt,this.look=new gt,this.camera=new Oe(66,1,.05,200),this.scene=new Ue;let i=e?620:1700,n=new Fn;n.setAttribute("position",new ee(new Float32Array([-1,0,0,1,0,0,1,1,0,-1,0,0,1,1,0,-1,1,0]),3));let r=new Float32Array(i*4);for(let a=0;a<i;a++)r.set([Math.random()*Math.PI*2,.45+.78*Math.random()**.7,Math.random(),Math.random()],a*4);n.setAttribute("aSeed",new wi(r,4)),n.instanceCount=i,this.u={uTravel:{value:0},uWarp:{value:0},uTime:{value:0},uPxY:{value:1}},this.streaks=new ye(n,new pe({vertexShader:`
        attribute vec4 aSeed; uniform float uTravel, uWarp, uPxY; varying vec2 vQ; varying vec3 vCol;
        void main() {
          float len = mix(.03, 15., pow(uWarp, 1.6)) * (.4 + aSeed.w * 1.2);
          float depth = 62.;
          float head = mod(aSeed.z * depth + uTravel * (.7 + aSeed.w * .6), depth + len);
          float z = -depth + head;
          vec3 c = vec3(cos(aSeed.x), sin(aSeed.x), 0.) * aSeed.y;
          vec4 a = modelViewMatrix * vec4(c + vec3(0., 0., z), 1.);
          vec4 b = modelViewMatrix * vec4(c + vec3(0., 0., z - len), 1.);
          a.z = min(a.z, -.06); b.z = min(b.z, -.065);
          vec4 pa = projectionMatrix * a, pb = projectionMatrix * b;
          vec2 sa = pa.xy / pa.w, sb = pb.xy / pb.w;
          float asp = projectionMatrix[1][1] / projectionMatrix[0][0];
          vec2 d = (sa - sb) * vec2(asp, 1.);
          float l = length(d);
          d = l > 1e-5 ? d / l : normalize(c.xy);
          vec4 pp = mix(pb, pa, position.y);
          float dist = mix(-b.z, -a.z, position.y);
          float width = max(mix(.013, .0056, sqrt(uWarp)) * (.35 + aSeed.w * aSeed.w * 1.4) / dist * projectionMatrix[1][1], uPxY * 1.3);
          vec2 off = vec2(-d.y, d.x) * position.x * width;
          pp.xy += off / vec2(asp, 1.) * pp.w;
          gl_Position = pp;
          vQ = position.xy;
          float up = sin(aSeed.x), side = abs(cos(aSeed.x)), pick = fract(aSeed.z * 17.3);
          vec3 green = vec3(.20, 1., .58), white = vec3(.84, .92, 1.), blue = vec3(.28, .42, 1.);
          vCol = mix(mix(blue, green, step(pick, smoothstep(.4, 1., side) * .35)), white, step(pick, .22 + smoothstep(.0, .9, up) * .6));
          float near = smoothstep(.07, 3., -a.z), far = smoothstep(62., 30., -b.z);
          vCol *= near * far * 2.6 * (.25 + aSeed.w) * smoothstep(.03, .45, uWarp);
        }`,fragmentShader:`
        precision highp float; varying vec2 vQ; varying vec3 vCol;
        void main() {
          float side = 1. - abs(vQ.x);
          gl_FragColor = vec4(vCol * side * side * pow(vQ.y, 1.6) * smoothstep(1., .97, vQ.y) * 1.25, 1.);
        }`,uniforms:this.u,blending:Gs,premultipliedAlpha:!0,transparent:!0,depthTest:!1,depthWrite:!1,side:2})),this.streaks.frustumCulled=!1,this.scene.add(this.streaks),this.wall=new ne(Sx,{...this.u,tWall:{value:null},tMean:{value:null},uAspect:{value:1},uTan:{value:.6},uPixel:{value:.002},uBlur:{value:0},uEye:{value:this.eye},uRoll:{value:0},uAim:{value:0}})}async prepare(){let t=await Gi(`studio/${this.lite?"s-":""}aisle.webp`),{gl:e}=this,i=(l,c,h)=>new Re(l,c,{type:Qe,format:Ve,depthBuffer:!1,generateMipmaps:!0,minFilter:Ke,magFilter:xe,wrapS:Ze,wrapT:h,anisotropy:Math.min(this.lite?4:8,e.capabilities.getMaxAnisotropy())}),n=i(t.width,t.height,fi),r=i(t.width,1,Ze),a=_n(t,!1),o=(l,c,h)=>{let d=new ne(l,{tMap:{value:c}},{blending:Ti});d.render(e,h),d.material.dispose()};return e.setScissorTest(!1),o(_x,a,n),o(Mx,n.texture,r),e.setRenderTarget(null),a.dispose(),this.wall.u.tWall.value=n.texture,this.wall.u.tMean.value=r.texture,this}warm(){return Promise.all([this.wall.compile(this.gl),this.gl.compileAsync(this.scene,this.camera)])}setSize(t,e,i){this.w=t,this.h=e,this.camera.aspect=t/e,this.fov=66+42*Math.max(0,Math.min(.55,1-t/e)),this.wall.u.uAspect.value=t/e,this.wall.u.uPixel.value=2/(e*i),this.u.uPxY.value=2/(e*i)}pass(t){this.pace=Math.min(.94,(Math.abs(t)/3)**.6),Math.abs(t)>.02&&(this.heading=Math.sign(t))}update(t){this.time+=t;let e=Math.max(this.pace,this.boost);this.warp+=(e-this.warp)*(1-Math.exp(-t*(e>this.warp?7.5:4.2))),this.warp<.002&&(this.warp=0),this.warp<.03&&(this.heading=1),this.way+=(this.heading-this.way)*(1-Math.exp(-t*7));let i=(xx+yx*this.warp**1.7)*this.way;this.travel=(this.travel+t*i+vd)%vd,this.eye.x+=(this.look.x*.5-this.eye.x)*(1-Math.exp(-t*3)),this.eye.y+=(this.look.y*.3-this.eye.y)*(1-Math.exp(-t*3));let n=Math.sin(this.time*.13)*.008+this.warp*.1,r=this.camera,a=this.wall.u;r.fov=this.fov+32*this.warp,r.position.set(this.eye.x,this.eye.y,0),r.rotation.z=-n,r.updateProjectionMatrix(),r.projectionMatrix.elements[8]=-this.aim,r.updateMatrixWorld(),this.u.uTravel.value=this.travel,this.u.uWarp.value=this.warp,this.u.uTime.value=this.time,a.uBlur.value=t?Math.abs(i)/40:0,a.uTan.value=Math.tan(r.fov*Math.PI/360),a.uRoll.value=n,a.uAim.value=this.aim}render({x:t,y:e,w:i,h:n}){let r=this.gl;r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.wall.render(r,null),this.warp>.03&&r.render(this.scene,this.camera)}};var sn=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Uc=4100,Ge=1/480,Md=44.4,Sd=[.6,-.92],Ic=13,Dc='"Schibsted Grotesk", sans-serif',bx={drum:[-290,296,-606,30],ball:[-140,140,-560,30],clip:[-13,13,-50,4],peg:[-15,15,-15,15]},wx={badge:{wide:126,tall:234,most:1.45},medals:{wide:268,tall:250,most:1.3},ball:{wide:262,tall:548,most:.72},drum:{wide:586,tall:590,most:.72}},Tx=[{at:.17,long:.66,r:31,relief:"medal-b",metal:[.66,.4,.185],bands:["#ff9933","#f4f3ee","#138808"]},{at:.5,long:1,r:35.5,relief:"medal-a",metal:[.62,.36,.155],bands:["#ffcb08","#d3222b"]},{at:.83,long:.78,r:31,relief:"medal-b",metal:[.58,.35,.165],bands:["#f4f3ee","#1157de","#1157de","#1157de","#f4f3ee"]}];function Ax({role:s,group:t,years:e,name:i},n){let a=document.createElement("canvas"),o=a.getContext("2d");a.width=516,a.height=732,o.scale(6,6),o.textBaseline="alphabetic";let l=(u,x,p,m,y,T=74)=>{do o.font=`${y} ${m}px ${Dc}`,m*=.97;while(o.measureText(u).width>T);o.fillText(u,x,p)};o.fillStyle="#f7f6f2",o.fillRect(0,0,86,122),o.fillStyle=n,o.fillRect(0,0,86,51);let c=t.split(" "),h=Math.min(11.6,...c.map(u=>(o.font=`650 10px ${Dc}`,740/o.measureText(u).width)));o.font=`650 ${h}px ${Dc}`;let d=[];for(let u of c){let x=d.at(-1);x&&o.measureText(`${x} ${u}`).width<74?d[d.length-1]+=` ${u}`:d.push(u)}o.fillStyle="#ffffff",d.forEach((u,x)=>o.fillText(u,6,45-(d.length-1-x)*h*1.08));let[f,...g]=i.split(" ");return o.fillStyle="#14171d",l(f,5.6,68.5,16,700),l(g.join(" "),6,79.5,9.4,500),o.fillStyle=n,l(s,6,106,10.6,700),o.fillStyle="#4c5361",l(e,6,115,6.6,500),Cx(new Fi(a))}var Nc=40;function Ex(s){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=4,t.height=Nc*s.length,s.forEach((n,r)=>n.forEach((a,o)=>{e.fillStyle=a;let l=(Nc-8)/n.length,c=o===0,h=o===n.length-1;e.fillRect(0,r*Nc+(c?0:4+o*l),4,l+(c?4:0)+(h?4:0)+.5)}));let i=new Fi(t);return i.generateMipmaps=!1,i.minFilter=xe,i.flipY=!1,i}function Cx(s){return s.anisotropy=8,s.minFilter=Ke,s.flipY=!1,s}function Cd(s,t){let e=[],i=[],n=[],r=s.length;for(let o of[1,-1]){let l=e.length/3;for(let[c,h]of s)e.push(c,h,o*t/2),i.push(0,0,o);for(let c=1;c<r-1;c++)n.push(l,l+c+(o<0),l+c+(o>0))}let a=e.length/3;for(let[o,l,c,h]of s)for(let d of[1,-1])e.push(o,l,d*t/2),i.push(c,h,0);for(let o=0;o<r;o++){let l=a+o*2,c=a+(o+1)%r*2;n.push(l,l+1,c,c,l+1,c+1)}return Bc(e,i,n)}function Bc(s,t,e){let i=new we;return i.setAttribute("position",new ee(new Float32Array(s),3)),i.setAttribute("normal",new ee(new Float32Array(t),3)),i.setIndex(e),i}function Rx(s,t,e,i,n,r){let a=[],o=Math.PI/2;return[[t-n,i-n],[s+n,i-n],[s+n,e+n],[t-n,e+n]].forEach(([l,c],h)=>{for(let d=0;d<=7;d++){let f=(h+d/7)*o,g=Math.cos(f),u=Math.sin(f);a.push([l+n*g,c+n*u,g,u])}}),Cd(a,r)}function Px(s,t,e){return Cd(Array.from({length:72},(i,n)=>{let r=n/72*Math.PI*2,a=Math.cos(r),o=Math.sin(r);return[s*a,t+s*o,a,o]}),e)}var Fc=([s,t,e,i])=>Bc([s,e,0,t,e,0,t,i,0,s,i,0],[0,0,1,0,0,1,0,0,1,0,0,1],[0,1,2,0,2,3]),kc=`
precision highp float;
${Te}
${go}
uniform sampler2D tEnv;
// The room that is seen in whatever shines.
vec3 room(vec3 d, float blur) {
  vec3 e = textureLod(tEnv, vec2(atan(d.x, d.z) / 6.28318 + .5, acos(clamp(d.y, -1., 1.)) / 3.14159), blur).rgb;
  return e * e * e * 16.;
}
float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }`,Do=`
uniform vec2 uScreen, uOff;
vec4 onScreen(vec2 p) { return vec4((p + uOff) / uScreen * 2. - 1., 0., 1.); }`,bd=`
${Do}
uniform vec2 uAt; uniform float uK; uniform mat3 uRot; varying vec3 vP, vN, vFace;
void main() {
  vec3 q = uRot * position * uK;
  vP = position; vFace = normal; vN = uRot * normal;
  gl_Position = onScreen(uAt + q.xy * 1300. / (1300. - q.z));
}`,Rd=`
float holder(vec2 p) { return max(box(p - vec2(0., -62.75), vec2(46., 69.25), 6.), -box(p, vec2(8.5, 2.6), 2.6)); }
float paper(vec2 p) { return box(p - vec2(0., -68.), vec2(43., 61.), 2.5); }`,Lx=`
${kc}
${Rd}
uniform sampler2D tCard; uniform mat3 uRot; uniform float uK; varying vec3 vP, vN, vFace;
void main() {
  vec2 p = vP.xy; vec3 N = normalize(vN), V = vec3(0., 0., 1.);
  if (abs(vFace.z) < .5) {                                                  // the edge: clear plastic, seen from the side
    vec3 c = vec3(.50, .54, .60) * (FILL + KEY * sat(dot(N, LAMP))) * .8 + room(reflect(-V, N), 2.) * .25;
    gl_FragColor = vec4(expose(c), 1.) * .8;
    return;
  }
  float px = 1.2 / uK, d = holder(p), in_ = 1. - smoothstep(-px, 0., d);
  if (in_ <= 0.) discard;
  // Soft plastic is never quite flat.
  vec2 w = (vec2(noise2(p * .034 + 3.), noise2(p * .034 + 17.)) - .5) * .11 + (vec2(noise2(p * .11 + 41.), noise2(p * .11 + 7.)) - .5) * .022;
  // Its welded rim is raised and rounded.
  vec2 e = vec2(.3, 0.), g = vec2(holder(p + e) - holder(p - e), holder(p + e.yx) - holder(p - e.yx)) / .6;
  float rim = smoothstep(-2.2, -.3, d), weld = smoothstep(.55, .0, abs(d + 2.7));
  vec3 n = normalize(N + uRot * vec3(w + g * (rim * .9 - weld * .35), 0.)), R = reflect(-V, n);
  float ndl = sat(dot(n, LAMP)), fres = .045 + .9 * pow(1. - sat(dot(n, V)), 5.);
  vec3 shine = room(R, 1.4) * fres + KEY * (pow(sat(dot(R, LAMP)), 260.) * 1.1 + pow(sat(dot(R, LAMP)), 22.) * .055);
  // Rim and flap let the wall through.
  vec3 c = vec3(.62, .66, .72) * (FILL + KEY * ndl) * (.30 + .70 * rim + .40 * weld); float a = .13 + .26 * rim + .12 * weld;
  float q = paper(p), on = 1. - smoothstep(-px * .5, px * .5, q);
  a = mix(a, .55, (1. - on) * smoothstep(1.4, 0., q) * .6);                // the card throws a hair of shadow into its pocket
  if (on > 0.) {
    vec2 uv = vec2(p.x * vFace.z / 86. + .5, (-7. - p.y) / 122.);
    vec3 ink = lin(texture2D(tCard, uv).rgb), m = normalize(N + uRot * vec3(w * .35, 0.));
    vec3 lit = ink * (FILL * 1.15 + KEY * sat(dot(m, LAMP)) * 1.28) * (.975 + .05 * noise2(p * 5.)) * (1. - .30 * smoothstep(-1.2, 0., q));
    c = mix(c, lit, on); a = mix(a, 1., on);
  }
  gl_FragColor = vec4(expose(c + shine) * a + expose(shine) * (1. - a) * .8, a) * in_;
}`,wd=`
${kc}
uniform sampler2D tRelief; uniform mat3 uRot; uniform vec3 uMetal; uniform vec2 uForm; varying vec3 vP, vN, vFace;
vec3 bronze(vec3 N, float open) {
  vec3 V = vec3(0., 0., 1.), R = reflect(-V, N); float s = sat(dot(R, LAMP));
  // Old bronze: bright where it has been touched, brown in the corners.
  vec3 f = mix(uMetal * vec3(.34, .27, .21), uMetal, smoothstep(.30, .95, open));
  f += (1. - f) * .5 * pow(1. - sat(dot(N, V)), 5.);
  return f * (room(R, 2.7) * 1.05 + FILL * .6 + KEY * (sat(dot(N, LAMP)) * .55 + pow(s, 14.) * .85 + pow(s, 120.) * 1.5)) * pow(open, 1.25);
}
void main() {
  vec3 N = normalize(vN);
#ifdef LOOP
  // The flat eye that the ribbon goes through, cast in one piece with the medal.
  vec2 p = vP.xy, e = vec2(.2, 0.);
#define EYE(p) max(box(p + vec2(0., 1.1), vec2(16., 5.6), 2.8), -box(p, vec2(13.2, 2.), 1.4))
  float d = EYE(p); vec2 g = vec2(EYE(p + e) - EYE(p - e), EYE(p + e.yx) - EYE(p - e.yx)) / .4;
  float a = 1. - smoothstep(-.5, .1, d);
  if (a <= 0.) discard;
  vec3 n = normalize(uRot * vec3(g * smoothstep(-1.5, 0., d) * 1.3, 1.)); if (n.z < 0.) n = -n;
  gl_FragColor = vec4(expose(bronze(n, .85)), 1.) * a;
#else
  if (abs(vFace.z) < .5) { gl_FragColor = vec4(expose(bronze(N, .8)), 1.); return; }
  vec2 q = vec2(vP.x * vFace.z, vP.y - uForm.y) / uForm.x, uv = vec2(q.x, -q.y) * .5 / 1.02 + .5;
  vec3 h = vec3(texture2D(tRelief, vec2(uv.x / 3., uv.y)).r, texture2D(tRelief, vec2((uv.x + 1.) / 3., uv.y)).r, texture2D(tRelief, vec2((uv.x + 2.) / 3., uv.y)).r);
  vec2 s = atanh(clamp(h.xy * 2. - 1., -.985, .985)) * 1.25;                // the slopes, as tools wrote them
  vec3 n = normalize(vec3(-s.x * vFace.z, -s.y, 1.35 * vFace.z));
  gl_FragColor = vec4(expose(bronze(normalize(uRot * n), h.z)), 1.);
#endif
}`,Td=`
${Do}
attribute vec3 aW; varying vec3 vN, vW;
void main() { vN = normal; vW = aW; gl_Position = onScreen(position.xy + uOff * (position.z - 1.)); }`,Ix=`
${kc}
uniform sampler2D tBand; uniform float uRows; varying vec3 vN, vW;
void main() {
  vec3 N = normalize(vN), T = vec3(0., -1., 0.); float back = step(N.z, 0.); if (back > .5) N = -N;
  float u = vW.x, v = vW.y, fine = smoothstep(.9, .3, fwidth(v));
  vec3 base = lin(texture2D(tBand, vec2(.5, (vW.z + .5 + u * .4) / uRows)).rgb);
  // Ribs across the ribbon, and a firmer edge.
  float rib = sin(v * 6.28318 / 1.15), edge = smoothstep(.80, .86, abs(u)) * smoothstep(1., .94, abs(u));
  N = normalize(N + vec3(0., rib * .16 * fine, 0.));
  float ndl = dot(N, LAMP), wrap = sat((ndl + .25) / 1.25);
  vec3 c = base * (FILL * 1.1 + KEY * wrap * 1.05) * (.94 + .06 * rib * fine) * (1. - .16 * edge) * (1. - .22 * back);
  // Woven polyester has a sheen along the threads.
  float tl = dot(T, LAMP), tv = 0., sheen = pow(sat(sqrt(1. - tl * tl) * sqrt(1. - N.y * N.y) * sat(N.z + .15)), 9.);
  c += mix(base, vec3(1.), .35) * KEY * sheen * .13;
  c *= mix(1., .55, smoothstep(12., 0., v));                               // under the head of the peg
  gl_FragColor = vec4(expose(c), 1.);
}`,Ad=`
${Do}
uniform vec2 uAt, uLean, uTurn; uniform float uK, uThin; uniform vec4 uPart; varying vec2 vUv;
void main() {
  vec2 p = position.xy * vec2(uThin, 1.);
  p = vec2(uTurn.x * p.x - uTurn.y * p.y, uTurn.y * p.x + uTurn.x * p.y) * uK;
  vUv = vec2((position.x - uPart.x) / (uPart.y - uPart.x), (uPart.w - position.y) / (uPart.w - uPart.z));
  gl_Position = onScreen(uAt + p + uLean * max(-position.y, 0.) / max(-uPart.z, 1.));
}`,Dx=`
precision highp float; uniform sampler2D tMap; varying vec2 vUv;
void main() { gl_FragColor = texture2D(tMap, vUv); }`,Nx=`
${Do}
uniform vec2 uAt; uniform vec3 uBar; varying vec2 vQ;
void main() {
  float l = length(uBar.xy); vec2 t = uBar.xy / l;
  vQ = vec2(mix(-uBar.z, l + uBar.z, position.x), position.y * uBar.z);
  gl_Position = onScreen(uAt + t * vQ.x + vec2(-t.y, t.x) * vQ.y);
}`,Fx=`
precision highp float; uniform vec3 uBar; varying vec2 vQ;
void main() {
  float l = length(uBar.xy), d = min(length(vQ - vec2(clamp(vQ.x, 0., l), 0.)) - uBar.z * .45, length(vQ - vec2(l, 0.)) - uBar.z);
  gl_FragColor = vec4(1., 0., 0., 1.) * smoothstep(1., -1., d);
}`,cr={body:`
precision highp float; float box(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - r; }
${Rd}
varying vec3 vP; void main() { gl_FragColor = vec4(1., 0., 0., 1.) * (holder(vP.xy) > 0. ? 0. : paper(vP.xy) < 0. ? 1. : .4); }`,full:"precision highp float; void main() { gl_FragColor = vec4(1., 0., 0., 1.); }",picture:`
precision highp float; uniform sampler2D tMap; uniform vec2 uFar; varying vec2 vUv;
void main() { float a = texture2D(tMap, vUv).a; gl_FragColor = vec4(uFar * a, 0., a); }`},Ux=`
precision highp float; uniform sampler2D tMap; uniform vec2 uStep; varying vec2 vUv;
void main() {
  vec2 s = vec2(0.); float w = 0.;
  for (int i = -5; i <= 5; i++) {
    float f = float(i), g = exp(-f * f / 9.);
    s += g * vec2(texture2D(tMap, vUv + uStep * f).r, texture2D(tMap, vUv + uStep * f * 2.8).g); w += g;
  }
  gl_FragColor = vec4(s / w, 0., 1.);
}`,Ox=`
precision highp float;
${Te}
#define POOLS 7
uniform sampler2D tShade, tPlaster; uniform vec4 uPool[POOLS], uRow[2]; uniform vec2 uScreen; uniform float uDown; varying vec2 vUv;
void main() {
  vec2 p = vUv * uScreen; float dark = 1.;
  for (int i = 0; i < POOLS; i++) { vec2 d = (p - uPool[i].xy) / uPool[i].zw; dark *= 1. - .66 * pow(max(1. - dot(d, d), 0.), 2.3); }
  for (int i = 0; i < 2; i++) {
    float x = (p.x - uScreen.x * .47) / max(uScreen.x * .62, 560.); vec4 r = uRow[i];
    dark *= 1. - .52 * exp(-1.6 * x * x) * smoothstep(r.x, r.y, p.y) * smoothstep(r.w, r.z, p.y);
  }
  vec2 s = texture2D(tShade, vUv).rg;
  float lit = 1. - dark, shade = (1. - .88 * s.r) * (1. - .80 * s.g);
  float plaster = texture2D(tPlaster, vec2(p.x, uDown - p.y) / 620.).r - .5;
  vec3 room = vec3(.0784, .0902, .1137), lamp = vec3(.349, .380, .435);     // #14171d and #59616f, as in the style sheet
  vec3 c = mix(room, lamp, lit * shade * (1. + plaster * .30)) * (1. - .30 * (1. - shade) * lit);
  gl_FragColor = vec4(c + (hash12(gl_FragCoord.xy) - .5) / 255., 1.);
}`,Bx=Math.exp(-.42*Ge),kx=Math.exp(-6*Ge),Oc=class{constructor(){this.n=0,this.yaw=this.yawV=this.pitch=this.pitchV=0,this.hold=null,this.range=[-1e4,1e4]}hang(t){this.links=t,this.n=t.length+1,this.w=[0,...t.map(e=>1/e.m)],this.reach=t.reduce((e,i)=>e+i.l,0);for(let e of["x","y","px","py"])this[e]=new Float64Array(this.n);this.rest()}rest(){let t=0;this.x.fill(0),this.px.fill(0);for(let e=1;e<this.n;e++)this.y[e]=this.py[e]=t-=this.links[e-1].l;this.yaw=this.yawV=this.pitch=this.pitchV=0,this.hold=null}aside(t){let e=Math.cos(t),i=Math.sin(t),n=0;for(let r=1;r<this.n;r++)n+=this.links[r-1].l,this.x[r]=this.px[r]=n*i,this.y[r]=this.py[r]=-n*e}push(t,e,i=0){let n=this.n-1;n>1&&(this.px[n-1]-=e*Ge*(1-t),this.py[n-1]-=i*Ge*(1-t)),this.px[n]-=e*Ge*t,this.py[n]-=i*Ge*t,this.calm()}calm(){let t=this.n-1,e=(this.x[t]-this.px[t])/Ge,i=e>0?this.range[1]-this.x[t]:this.x[t]-this.range[0],n=Math.max(i,0)*Math.sqrt(Uc/this.reach)*.95;if(Math.abs(e)>n)for(let r=1;r<=t;r++)this.px[r]=this.x[r]-(this.x[r]-this.px[r])*n/Math.abs(e)}speed(t){let e=this.n-1,i=n=>(this.x[n]-this.px[n])/Ge;return i(e-1)*(1-t)+i(e)*t}step(t,e,i){let{x:n,y:r,px:a,py:o,w:l,links:c,n:h}=this,d=Ge*Ge;for(let p=1;p<h;p++){let m=c[p-1].rope,y=m?kx:Bx,T=(n[p]-a[p])*y,w=(r[p]-o[p])*y;a[p]=n[p],o[p]=r[p],n[p]+=T+t*d*(m?2.2:1),r[p]+=w-Uc*d}let f=this.hold,g=h-1;if(f){let p=1-f.t,m=(f.x-n[g-1]*p-n[g]*f.t)*.11,y=(f.y-r[g-1]*p-r[g]*f.t)*.11;g>1&&(n[g-1]+=m*p,r[g-1]+=y*p),n[g]+=m*f.t,r[g]+=y*f.t}for(let p=1;p<h-1&&c[p].rope;p++)n[p]+=((n[p-1]+n[p+1])/2-n[p])*.05,r[p]+=((r[p-1]+r[p+1])/2-r[p])*.05;for(let p=0;p<6;p++)for(let m=0;m<g;m++){let y=p&1?m:g-1-m,T=y+1,w=n[T]-n[y],A=r[T]-r[y],b=Math.hypot(w,A)||1e-6;if(c[y].rope&&b<=c[y].l)continue;let v=(b-c[y].l)/b/(l[y]+l[T]);n[y]+=w*v*l[y],r[y]+=A*v*l[y],n[T]-=w*v*l[T],r[T]-=A*v*l[T]}let[u,x]=this.range;if(n[g]<u||n[g]>x){let p=n[g]-a[g];n[g]=sn(n[g],u,x),a[g]=n[g]+p*.2}this.yawV+=(e-i*i*this.yaw-.3*i*this.yawV)*Ge,this.yaw+=this.yawV*Ge,this.pitchV+=(-90*this.pitch-2.6*this.pitchV)*Ge,this.pitch=sn(this.pitch+this.pitchV*Ge,-.5,.5)}body(){let t=this.n-2,e=this.x[t+1]-this.x[t],i=this.y[t+1]-this.y[t];return[this.x[t],this.y[t],Math.atan2(e,-i)]}},hr=s=>{let t=Math.floor(s),e=s-t,i=n=>{let r=Math.sin(n*127.1)*43758.5453;return(r-Math.floor(r))*2-1};return i(t)+(i(t+1)-i(t))*e*e*(3-2*e)},Io=class{constructor(t,e,{reduced:i=!1}={}){this.gl=t,this.reduced=i,this.time=0,this.owed=0,this.awake=!1,this.rush=0,this.held=this.last=null,this.boxes=e.map(n=>({...n,w:0,h:0,k:1,left:0,top:NaN,seen:!1,things:[]})),this.lists=[...new Set(e.map(n=>n.el.closest(".hung")))],this.things=[],this.cam=new pi(-1,1,1,-1,0,1),this.scene=new Ue,this.dark=new Ue,this.screen={value:new gt(1,1)},this.env={value:null},this.none={value:new gt},this.shade=new Vi(4,4,{type:ze}),this.blur=new ne(Ux,{tMap:{value:null},uStep:{value:new gt}}),this.ground=new ne(Ox,{tShade:{value:null},tPlaster:{value:null},uPool:{value:this.boxes.map(()=>new Lt(0,0,1,1))},uRow:{value:[new Lt(0,1,1,0),new Lt(0,1,1,0)]},uScreen:this.screen,uDown:{value:0}})}async prepare(){let t=["drum","ball","clip","peg","medal-a","medal-b","plaster"],e=await Promise.all([...t.map(o=>li(`wall/${o}.webp`)),li("studio/env-studio.webp")]),i=Object.fromEntries(t.map((o,l)=>[o,e[l]])),n=e.at(-1);n.wrapS=i.plaster.wrapS=i.plaster.wrapT=fi,this.env.value=n,this.ground.u.tPlaster.value=i.plaster;let r=[],a=Rx(-46,46,-132,6.5,6,2.6);for(let o of this.boxes)if(o.kind==="badge"){let l=this.thing(o,{at:.5,half:8.2,row:r.length,hook:!0,down:88,spring:2.5,z:Ic});r.push([o.ink]),this.picture(l,"clip",i.clip,2),this.body(l,a,Lx,{tCard:{value:Ax(o.text,o.ink)}},3,cr.body)}else if(o.kind==="medals")for(let l of Tx){let c=this.thing(o,{...l,half:12.2,row:r.length,down:l.r+5.2,spring:3.4,z:Ic});r.push(l.bands);let h={uMetal:{value:new V(...l.metal)},tRelief:{value:i[l.relief]},uForm:{value:new gt(l.r,-l.r-5.2)}};this.body(c,Fc([-18,18,-8,6]),`#define LOOP
${wd}`,h,0,cr.full,Pe),this.body(c,Px(l.r,-l.r-5.2,4.2),wd,h,3,cr.full)}else{let l=o.kind==="drum",c=this.thing(o,{at:l?.496:.5,down:l?400:395,spring:3,z:11,far:l?110:130});this.picture(c,o.kind,i[o.kind],3)}for(let o of this.things)this.picture(o,"peg",i.peg,4);return this.ribbons(r),this}thing(t,e){let i=Object.assign(new Oc,e,{box:t,meshes:[],order:this.things.length,seed:this.things.length*7.31,pegX:0,pegY:0,air:0,turn:0,shift:{value:new gt},u:{uAt:{value:new gt},uK:{value:1},uRot:{value:new Ft}}});return t.things.push(i),this.things.push(i),i}add(t,e,i,n,r,a,{order:o=0,shift:l=this.none,side:c=ai}={}){let h=new ye(i,new pe({vertexShader:n,fragmentShader:r,uniforms:{...a,uScreen:this.screen,uOff:l},side:c,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ui,blendSrc:gn,blendDst:Qi}));h.frustumCulled=!1,h.matrixAutoUpdate=!1,h.renderOrder=o+(t?t.order/100:0),e.add(h),t?.meshes.push(h)}body(t,e,i,n,r,a,o=ai){let l={...t.u,tEnv:this.env,...n};this.add(t,this.scene,e,bd,i,l,{order:r,side:o}),this.add(t,this.dark,e,bd,a,l,{shift:t.shift,side:o})}picture(t,e,i,n){let r=bx[e],a=Fc(r),o=!!t.far&&e!=="peg",l={tMap:{value:i},uPart:{value:new Lt(...r)},uAt:{value:new gt},uTurn:{value:new gt(1,0)},uK:{value:1},uThin:{value:1},uLean:{value:new gt},uFar:{value:new gt(o?0:1,o?1:0)},uBar:{value:new V(0,1,1)}};t[e]=l,this.add(t,this.scene,a,Ad,Dx,{...l,uLean:this.none},{order:n,side:Pe}),e==="peg"?this.add(t,this.dark,Fc([0,1,-1,1]),Nx,Fx,l,{side:Pe}):this.add(t,this.dark,a,Ad,cr.picture,l,{shift:t.shift,side:Pe})}ribbons(t){let e=this.things.filter(o=>o.half),i=(this.along=22)+1,n=e.length*2*i*2,r=[];for(let o=0;o<e.length*2;o++)for(let l=0;l<i-1;l++){let c=(o*i+l)*2;r.push(c,c+1,c+2,c+2,c+1,c+3)}let a=Bc(new Float32Array(n*3),new Float32Array(n*3),r);a.setAttribute("aW",new ee(new Float32Array(n*3),3));for(let o of["position","normal","aW"])a.attributes[o].setUsage(Yl);this.strips={list:e,g:a},this.add(null,this.scene,a,Td,Ix,{tEnv:this.env,tBand:{value:Ex(t)},uRows:{value:t.length}},{order:1,side:Pe}),this.add(null,this.dark,a,Td,cr.full,{},{shift:{value:new gt(...Sd).multiplyScalar(Ic)},side:Pe})}warm(){return Promise.all([this.ground.compile(this.gl),this.blur.compile(this.gl),this.gl.compileAsync(this.scene,this.cam),this.gl.compileAsync(this.dark,this.cam)])}setSize(t,e){this.w=t,this.h=e,this.screen.value.set(t,e),this.shade.setSize(t/2,e/2)}place(t){let e=0;for(let[i,n]of this.boxes.entries()){let r=n.el.getBoundingClientRect(),a=wx[n.kind];if(!r.width){n.seen=!1;continue}t&&n.top===n.top&&(e=Math.max(e,Math.min(4e3,Math.abs(r.top-n.top)/t))),Object.assign(n,{left:r.left,top:r.top});let o=n.seen;if(n.seen=r.bottom>-60&&r.top<this.h+40,Math.abs(r.width-n.w)>.5||Math.abs(r.height-n.h)>.5){let c=Math.min(a.most,r.width/a.wide,r.height/a.tall);Object.assign(n,{w:r.width,h:r.height,k:c});for(let h of n.things)this.fit(h,n)}for(let c of n.things)c.pegX=n.left+n.w*c.at,c.pegY=this.h-(n.top+15*n.k);this.ground.u.uPool.value[i].set(n.left+n.w/2,this.h-(n.top+n.h*(n.kind==="badge"||n.kind==="medals"?.54:.6)),Math.max(n.w*.7,n.h*.5),n.h*.72),n.seen&&!o&&this.awake&&this.stir(n)}for(let[i,n]of this.lists.entries()){let r=n.getBoundingClientRect();this.ground.u.uRow.value[i].set(this.h-r.bottom-70,this.h-r.bottom+270,this.h-r.top-150,this.h-r.top+190)}this.rush+=(e-this.rush)*(1-Math.exp(-t*6))}fit(t,e){let i=e.h/e.k-16,n;if(t.half){let d=t.hook?sn(i-Md-134,40,150):Math.max(60,(i-72-8)*t.long),f=8;n=Array.from({length:f},(g,u)=>({l:d/f,m:u===f-1?t.hook?7:9:1,rope:!0})),t.hook&&n.push({l:Md,m:9}),t.rope=f}else n=[];if(n.push({l:t.down,m:30}),t.hang(n),t.range=[-1e4,1e4],!t.hook)return;let r=e.el.parentElement,a=e.left+e.w*t.at,o=d=>{let f=d?.querySelector("div")?.getBoundingClientRect();return f&&f.top<e.top+e.h&&f.bottom>e.top?f:null},l=d=>Math.max(0,t.reach*(d/e.k-47)/(t.reach+44)),c=o(r),h=o(r.previousElementSibling);c&&(t.range[1]=l(c.left-5-a)),h&&(t.range[0]=-l(a-h.right-5))}stir(t,e=1){this.reduced||t.things.forEach(i=>{let n=hr(i.seed+this.time*.37)<0?-1:1,r=Math.sqrt(Uc*i.reach)*(i.half?.13:.05);i.push(.8,n*r*e*(.8+.4*Math.random())),i.yawV+=n*(1.6+Math.random())*e})}settle(){for(let t of this.things)t.n&&t.rest()}local(t,e,i){return[(e-t.pegX)/t.box.k,(this.h-i-t.pegY)/t.box.k]}pick(t,e,i=4){for(let n=this.things.length-1;n>=0;n--){let r=this.things[n];if(!r.box.seen||!r.n)continue;let[a,o]=this.local(r,t,e),[l,c,h]=r.body(),d=a-l,f=o-c,g=d*Math.cos(h)+f*Math.sin(h),u=d*Math.sin(h)-f*Math.cos(h),x=i/r.box.k,p=0,m=!1;if(r.hook?(p=46,m=Math.abs(g)<46+x&&u>-8-x&&u<132+x):r.half?(p=r.r,m=Math.hypot(g,u-r.down)<r.r+x):r.box.kind==="ball"?(p=112,m=Math.hypot(g,u-395)<112+x):(p=270,m=Math.hypot(g/275,(u-425)/150)<1+x/200),m)return{thing:r,t:sn(u/r.down,0,1.4),side:sn(g/p,-1,1)}}return null}brush(t,e,i){let n=this.last;if(this.last={x:t,y:e,now:i},!n||this.reduced||this.held)return this.held?.thing||this.pick(t,e)?.thing;let r=sn((i-n.now)/1e3,.004,.05),a=this.pick(t,e);if(!a||i-n.now>200)return a?.thing;let o=a.thing,l=sn((t-n.x)/r/o.box.k,-1500,1500),c=1-Math.exp(-r*(o.half?9:3.2)),h=(l-o.speed(a.t))*c;return h*l>0&&(o.push(a.t,h),o.half&&(o.yawV+=Math.abs(h)*.0022*a.side,o.pitchV+=Math.abs(h)*.004*(a.t-.5))),o}knock(t,e){let i=this.pick(t,e,6);if(!i||this.reduced)return;let n=i.thing,r=Math.abs(i.side)<.12?Math.random()<.5?-1:1:-Math.sign(i.side);n.push(Math.max(.5,i.t),r*(n.half?330:230)),n.yawV+=i.side*17+r*-2,n.pitchV-=2.6}nudge(t){if(this.reduced)return;let e=this.boxes.find(i=>i.el===t);e?.seen&&this.stir(e,.55)}grab(t,e){let i=this.pick(t,e,6);return!i||this.reduced?!1:(this.held=i,this.drag(t,e),!0)}drag(t,e){if(!this.held)return;let{thing:i,t:n}=this.held,[r,a]=this.local(i,t,e),o=Math.hypot(r,a),l=i.reach-i.down+i.down*n;o>l&&(r*=l/o,a*=l/o),r=sn(r,i.range[0],i.range[1]),i.hold={t:n,x:r,y:a}}release(){let t=this.held?.thing;if(this.held=null,!t)return;t.hold=null;let e=t.n-1,i=Math.hypot(t.x[e]-t.px[e],t.y[e]-t.py[e])/Ge,n=Math.min(1,1500/Math.max(i,1));for(let r=1;r<=e;r++)t.px[r]=t.x[r]-(t.x[r]-t.px[r])*n,t.py[r]=t.y[r]-(t.y[r]-t.py[r])*n;t.calm(),t.yawV+=(Math.random()-.5)*3}update(t,e){if(this.place(e),!this.awake){this.awake=!0;for(let i of this.boxes)i.seen&&this.stir(i)}if(t&&!this.reduced){this.time+=t,this.owed=Math.min(this.owed+t,.05);let i=this.time,n=this.things.filter(r=>r.box.seen&&r.n);for(let r of n){let a=i*1.15-r.pegX*.0011,o=1+Math.min(this.rush/900,2.2);r.air=(hr(a)*.7+hr(a*1.9+r.seed)*.6)*(r.half?62:26)*o,r.turn=(hr(a*.8+r.seed*1.7)+.5*hr(a*2.1+r.seed))*1.35*o}for(;this.owed>=Ge;){this.owed-=Ge;for(let r of n)r.step(r.air,r.turn,r.spring);this.clink(n)}}this.pose()}clink(t){for(let e=1;e<t.length;e++){let i=t[e-1],n=t[e];if(!i.r||!n.r)continue;let r=i.n-1,a=n.n-1,o=n.x[a]-i.x[r]+(n.pegX-i.pegX)/n.box.k,l=n.y[a]-i.y[r],c=Math.hypot(o,l)||1,h=i.r+n.r+.6-c;if(h<=0)continue;let d=h/c*.5;i.x[r]-=o*d,i.y[r]-=l*d,n.x[a]+=o*d,n.y[a]+=l*d}}pose(){let t=this.w>=760?.86:.7,[e,i]=Sd;for(let n of this.things){let r=n.box,a=r.seen&&!!n.n;for(let w of n.meshes)w.visible=a;if(!a)continue;let o=r.k,l=n.pegX,c=n.pegY,[h,d,f]=n.body();n.shift.value.set(e*n.z*o,i*n.z*o);let g=Math.cos(f),u=Math.sin(f),x=Math.cos(n.yaw),p=Math.sin(n.yaw),m=Math.cos(n.pitch),y=Math.sin(n.pitch);if(n.u.uAt.value.set(l+h*o,c+d*o),n.u.uK.value=o,n.u.uRot.value.set(g*x,g*p*y-u*m,g*p*m+u*y,u*x,u*p*y+g*m,u*p*m-g*y,-p,x*y,x*m),n.hook){let w=n.rope,A=Math.atan2(h-n.x[w],-(d-n.y[w])),b=n.clip;b.uAt.value.set(l+(n.x[w]-Math.sin(A)*2.5)*o,c+(n.y[w]+Math.cos(A)*2.5)*o),b.uTurn.value.set(Math.cos(A),Math.sin(A)),b.uThin.value=(Math.cos(n.yaw)<0?-1:1)*Math.hypot(Math.cos(n.yaw),.22)/Math.hypot(1,.22),b.uK.value=o}let T=n.ball||n.drum;T&&(T.uAt.value.set(l,c),T.uTurn.value.set(g,u),T.uK.value=o,T.uLean.value.set(e*n.far*o,i*n.far*o)),n.peg.uAt.value.set(l,c),n.peg.uK.value=t,n.peg.uBar.value.set(e*24*t,i*24*t,12*t)}this.lay()}lay(){let{list:t,g:e}=this.strips,{position:i,normal:n,aW:r}=e.attributes,a=this.along,o=0;t.forEach(l=>{let c=l.box.seen&&l.n,h=l.box.k,d=l.rope;for(let f of[1,-1])for(let g=0;g<=a;g++,o+=2){if(!c){for(let R of[o,o+1])i.setXYZ(R,-999,-999,0);continue}let u=g/a*d,x=Math.min(d-1,Math.floor(u)),p=u-x,m=(R,U)=>R[sn(U,0,d)],[y,T]=Ed(m(l.x,x-1),m(l.x,x),m(l.x,x+1),m(l.x,x+2),p),[w,A]=Ed(m(l.y,x-1),m(l.y,x),m(l.y,x+1),m(l.y,x+2),p),b=Math.hypot(T,A)||1,v=-A/b,S=T/b,P=g/a,C=(f<0?Math.PI/2:-Math.PI/2)-Math.PI/2*P+l.yaw*P,I=Math.cos(C),z=Math.sin(C),N=f*4.6*(1-P)*h,k=Math.max(Math.abs(I)*l.half*h,.55)*(I<0?-1:1),q=l.pegX+y*h+v*N,O=l.pegY+w*h+S*N;i.setXYZ(o,q-v*k,O-S*k,h),i.setXYZ(o+1,q+v*k,O+S*k,h);for(let R of[o,o+1])n.setXYZ(R,-z*v,-z*S,I),r.setXYZ(R,R===o?-1:1,P*d*l.links[0].l,l.row)}}),i.needsUpdate=n.needsUpdate=r.needsUpdate=!0}render({x:t,y:e,w:i,h:n}){let{gl:r,shade:a,blur:o}=this;r.setScissorTest(!1),r.setRenderTarget(a.read),r.clear(),r.render(this.dark,this.cam);for(let c of[[2/this.w,0],[0,2/this.h]])o.u.tMap.value=a.read.texture,o.u.uStep.value.set(...c),o.render(r,a.write),a.flip();let l=this.ground.u;l.tShade.value=a.read.texture,l.uDown.value=this.h-this.boxes[0].top,r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.ground.render(r,null),r.render(this.scene,this.cam)}};function Ed(s,t,e,i,n){let r=e-s,a=2*s-5*t+4*e-i,o=-s+3*t-3*e+i;return[t+.5*n*(r+n*(a+n*o)),.5*(r+n*(2*a+3*n*o))]}var vs="precision highp float; varying vec2 vUv; uniform vec2 uTexel; uniform float uAspect;",zx=`${vs}
uniform sampler2D tMap; uniform vec2 uA, uB; uniform vec3 uValue; uniform float uRadius, uCap, uGrip, uWobble, uPhase;
void main() {
  // Distance to the segment the pointer traveled, so fast strokes leave no gaps.
  vec2 k = vec2(uAspect, 1.), p = vUv * k, a = uA * k, b = uB * k, ab = b - a;
  float t = clamp(dot(p - a, ab) / max(dot(ab, ab), 1e-8), 0., 1.);
  vec2 q = p - a - ab * t;
  float d = length(q) / uRadius;
  // A resting drop is never quite round.
  if (uWobble > 0.) {
    float w = atan(q.y, q.x);
    d /= 1. + uWobble * (.55 * sin(w * 2. + uPhase * .9) + .45 * sin(w * 3. - uPhase * 1.3) + .25 * sin(w * 5. + uPhase * 1.9));
  }
  float near = exp(-d * d);
  vec3 old = texture2D(tMap, vUv).xyz;
  // A negative grip adds. Otherwise velocity is pulled towards the pointer's own, and dye
  // is topped up to a level: the result is the same at 60 and at 165 frames a second.
  vec3 v = uGrip < 0. ? old + uValue * near : uCap > 0. ? max(old, uValue * near) : mix(old, uValue, near * uGrip);
  gl_FragColor = vec4(uCap > 0. ? clamp(v, 0., uCap) : v, 1.);
}`,Vx=`${vs}
uniform sampler2D tVel, tMap; uniform float uDt, uKeep, uDrain;
void main() {
  vec2 from = vUv - uDt * texture2D(tVel, vUv).xy * vec2(1. / uAspect, 1.);
  vec3 v = texture2D(tMap, from).xyz * uKeep;
  gl_FragColor = vec4(uDrain > 0. ? max(v - uDrain, 0.) : v, 1.);
}`,Gx=`${vs}
uniform sampler2D tVel;
void main() {
  float l = texture2D(tVel, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tVel, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tVel, vUv - vec2(0., uTexel.y)).y, t = texture2D(tVel, vUv + vec2(0., uTexel.y)).y;
  gl_FragColor = vec4(.5 * (r - l + t - b), 0., 0., 1.);
}`,Hx=`${vs}
uniform sampler2D tP, tDiv;
void main() {
  float l = texture2D(tP, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tP, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tP, vUv - vec2(0., uTexel.y)).x, t = texture2D(tP, vUv + vec2(0., uTexel.y)).x;
  gl_FragColor = vec4((l + r + b + t - texture2D(tDiv, vUv).x) * .25, 0., 0., 1.);
}`,Wx=`${vs}
uniform sampler2D tP, tVel;
void main() {
  float l = texture2D(tP, vUv - vec2(uTexel.x, 0.)).x, r = texture2D(tP, vUv + vec2(uTexel.x, 0.)).x;
  float b = texture2D(tP, vUv - vec2(0., uTexel.y)).x, t = texture2D(tP, vUv + vec2(0., uTexel.y)).x;
  gl_FragColor = vec4(texture2D(tVel, vUv).xy - .5 * vec2(r - l, t - b), 0., 1.);
}`,qx=`${vs}
uniform sampler2D tMap; uniform float uMul; uniform vec3 uAdd;
void main() { gl_FragColor = vec4(texture2D(tMap, vUv).xyz * uMul + uAdd, 1.); }`,No=class{constructor(t,{sim:e=120,dye:i=400,iterations:n=16}={}){this.gl=t,this.simH=e,this.dyeH=i,this.iterations=n,this.aspect=16/9,this.velocityKeep=.18,this.dyeKeep=.66,this.drain=.05,this.active=0;let r={value:new gt},a={value:this.aspect};this.shared={uTexel:r,uAspect:a};let o=h=>({...this.shared,...h}),l=()=>({value:null}),c=(h=0)=>({value:h});this.pSplat=new ne(zx,o({tMap:l(),uA:c(new gt),uB:c(new gt),uValue:c([0,0,0]),uRadius:c(.1),uCap:c(0),uGrip:c(-1),uWobble:c(0),uPhase:c(0)})),this.pAdvect=new ne(Vx,o({tVel:l(),tMap:l(),uDt:c(),uKeep:c(1),uDrain:c(0)})),this.pDiv=new ne(Gx,o({tVel:l()})),this.pPressure=new ne(Hx,o({tP:l(),tDiv:l()})),this.pGrad=new ne(Wx,o({tP:l(),tVel:l()})),this.pScale=new ne(qx,o({tMap:l(),uMul:c(1),uAdd:c([0,0,0])})),this.vel=new Vi(4,4),this.dye=new Vi(4,4),this.prs=new Vi(4,4,{linear:!1}),this.div=vo(4,4,{linear:!1}),this.resize(this.aspect)}resize(t){this.aspect=t;let e=Math.round(this.simH*t);this.vel.setSize(e,this.simH),this.prs.setSize(e,this.simH),this.div.setSize(e,this.simH),this.dye.setSize(Math.round(this.dyeH*t),this.dyeH),this.shared.uTexel.value.set(1/e,1/this.simH),this.shared.uAspect.value=t,this.level&&this.fill(this.level)}fill(t){this.level=t,this.pScale.u.uMul.value=0;for(let[e,i]of[[this.dye,t],[this.vel,0],[this.prs,0]])this.pScale.u.tMap.value=e.read.texture,this.pScale.u.uAdd.value=[i,0,0],this.pScale.render(this.gl,e.write),e.flip();this.active=3}splat(t,e,i,n,r,a,o=1,l=.07,c=-1){let h=this.pSplat;h.u.uGrip.value=c,h.u.uA.value.set(t,e),h.u.uB.value.set(i,n),h.u.tMap.value=this.vel.read.texture,h.u.uValue.value=[r,a,0],h.u.uRadius.value=l*1.15,h.u.uCap.value=0,h.render(this.gl,this.vel.write),this.vel.flip(),o&&(h.u.tMap.value=this.dye.read.texture,h.u.uValue.value=[o,0,0],h.u.uRadius.value=l,h.u.uCap.value=1,h.render(this.gl,this.dye.write),this.dye.flip()),this.active=6}drag(t,e,i,n,r,a,o,l=1,c=.07,h=0){this.phase=(this.phase||0)+(h?o:0),this.pSplat.u.uWobble.value=h,this.pSplat.u.uPhase.value=this.phase,this.splat(t,e,i,n,r,a,l,c,1-Math.exp(-o*26)),this.pSplat.u.uWobble.value=0}step(t){if(this.active<=0)return;this.active-=t;let e=this.gl,{vel:i,dye:n,prs:r,div:a}=this;this.pDiv.u.tVel.value=i.read.texture,this.pDiv.render(e,a),this.pScale.u.tMap.value=r.read.texture,this.pScale.u.uMul.value=.8,this.pScale.u.uAdd.value=[0,0,0],this.pScale.render(e,r.write),r.flip(),this.pPressure.u.tDiv.value=a.texture;for(let l=0;l<this.iterations;l++)this.pPressure.u.tP.value=r.read.texture,this.pPressure.render(e,r.write),r.flip();this.pGrad.u.tP.value=r.read.texture,this.pGrad.u.tVel.value=i.read.texture,this.pGrad.render(e,i.write),i.flip();let o=this.pAdvect;o.u.uDt.value=t,o.u.tVel.value=i.read.texture,o.u.tMap.value=i.read.texture,o.u.uKeep.value=this.velocityKeep**t,o.u.uDrain.value=0,o.render(e,i.write),i.flip(),o.u.tVel.value=i.read.texture,o.u.tMap.value=n.read.texture,o.u.uKeep.value=this.dyeKeep**t,o.u.uDrain.value=this.drain*t,o.render(e,n.write),n.flip()}get passes(){return[this.pSplat,this.pAdvect,this.pDiv,this.pPressure,this.pGrad,this.pScale]}get texture(){return this.dye.read.texture}};var ur="radar camera us1 us2 plate caliper gpu c18650 c26650 c21700 coin0 coin1 coin2 pole panel steth scope vial form paper pen lens news redact tablet card slide".split(" "),xs={wide:{radar:[.62,.4485,.7161,.5704],camera:[.6539,.4469,.7553,.602],us1:[.5478,.5286,.5764,.6066],us2:[.5764,.5286,.6053,.6066],plate:[.5444,.6531,.7458,.8536],caliper:[.7153,.7036,.7625,1],gpu:[.5436,0,.6189,.3801],c18650:[.5456,.3969,.5953,.4286],c26650:[.545,.4265,.5953,.4673],c21700:[.545,.4673,.5989,.5066],coin0:[.5953,.3974,.6169,.4316],coin1:[.5953,.4316,.6169,.4633],coin2:[.5953,.4633,.6169,.502],pole:[.5481,.8541,.6494,.9832],panel:[.6225,.1413,.8419,.4296],steth:[.8572,.1036,.9694,.4622],form:[.7714,.674,.925,1],paper:[.9147,.7184,.9272,1],pen:[.8783,.7577,.9133,.8974],tablet:[.7606,.449,.9361,.6699]},tall:{radar:[.2667,.6869,.4796,.7553],camera:[.3407,.69,.5605,.7569],us1:[.1025,.7503,.1667,.7947],us2:[.1667,.7503,.234,.7947],plate:[.0944,.7947,.5395,.9053],caliper:[.4753,.8231,.5759,1],gpu:[0,.5233,.2593,.6731],c18650:[.0963,.6806,.2111,.6978],c26650:[.0951,.6967,.2056,.7189],c21700:[.0951,.7189,.2185,.7422],coin0:[.2056,.6811,.258,.6994],coin1:[.2056,.6994,.258,.7164],coin2:[.2056,.7164,.258,.74],pole:[.1056,.9039,.3278,.9736],panel:[.2562,.5319,.7438,.6897],steth:[.7185,.5017,.9654,.6947],form:[.5932,.8206,.9352,1],paper:[.9099,.8483,.9377,1],pen:[.8302,.8667,.9074,.9417],tablet:[.5747,.6994,.9654,.8219]}},Pd={wide:[{unit:.0063,list:[["Cold plate",.5469,.3764,"tl","gpu"],["Coolant in",.5573,.1203,"br","gpu"],["Coolant out",.6006,.1133,"bl","gpu"],["X-ray",.6279,.1453,"bl","panel"],["Fracture",.6859,.2481,"tr","panel"],["Blood smears",.8298,.3905,"tr","panel"],["Batteries",.5485,.5058,"tl","c21700"],["Radar",.6234,.4521,"bl","radar"],["Camera",.7263,.4507,"bl","camera"],["Ultrasonic",.5511,.6026,"tl","us1"],["License plate",.7472,.6569,"br","plate"],["65 mm",.5543,.7624,"cc","plate",1],["Utility pole",.6009,.897,"bl","pole"],["Prompt injection",.8132,.6298,"tl","tablet"],["Loan form, 20 fields",.7785,.6775,"bl","form"]]},{unit:.0092,list:[["Camera",.4144,.8113,"br","camera"],["Radar",.5363,.5956,"bl","radar"],["65 mm",.4502,.2471,"cc","plate"],["Ultrasonic",.8488,.8438,"bl","us2"],["License plate",.4383,.4685,"tl","plate"]]},{unit:.0092,list:[["Cold plate",.6666,.2834,"br","gpu"],["Coolant in",.683,.211,"cr","gpu"],["Coolant out",.821,.211,"cl","gpu"],["18650, Li-ion",.3446,.646,"bl","c18650"],["26650, LiFePO\u2084",.4025,.9244,"tl","c26650"],["21700, Li-ion",.6863,.8073,"tl","c21700"]]},{unit:.0092,list:[["Fracture",.5063,.8221,"tr","panel"],["Blood smears",.8019,.7268,"bl","panel"],["White blood cells",.7484,.1979,"bl","slide"]]},{unit:.0092,list:[["Loan form, 20 fields",.4929,.1905,"bl","form"],["Signature",.3635,.7659,"tl","form"]]},{unit:.0092,list:[["Prompt injection",.5643,.4064,"bl","tablet"],["Personal data removed",.4039,.7172,"br","redact"],["Fake news",.8884,.2734,"bl","news"]]}],tall:[{unit:.0236,list:[["Cold plate",.0989,.6691,"tl","gpu"],["X-ray",.2711,.5354,"bl","panel"],["Fracture",.3984,.5907,"tr","panel"],["Blood smears",.7237,.5435,"tr","panel"],["Radar",.2768,.6903,"bl","radar"],["Camera",.4944,.6932,"bl","camera"],["Ultrasonic",.1124,.7907,"tl","us1"],["License plate",.5424,.7981,"br","plate"],["Utility pole",.2215,.9272,"bl","pole"],["Prompt injection",.9172,.798,"tr","tablet"],["Loan form, 20 fields",.6113,.8236,"bl","form"]]},{unit:.0258,list:[["Camera",.1799,.4479,"br","camera"],["Radar",.3214,.3626,"bl","radar"],["65 mm",.2143,.2256,"cc","plate"],["Ultrasonic",.7617,.5321,"tr","us2"],["License plate",.209,.1211,"bl","plate"]]},{unit:.0258,list:[["Cold plate",.5405,.2401,"br","gpu"],["Coolant in",.564,.2,"cr","gpu"],["Coolant out",.747,.2,"cl","gpu"],["18650, Li-ion",.1181,.3826,"bl","c18650"],["26650, LiFePO\u2084",.1931,.4979,"tl","c26650"],["21700, Li-ion",.5623,.3853,"bl","c21700"]]},{unit:.0258,list:[["Fracture",.3222,.455,"tr","panel"],["Blood smears",.7065,.4169,"bl","panel"],["White blood cells",.6189,.204,"bl","slide"]]},{unit:.0258,list:[["Loan form, 20 fields",.2197,.203,"bl","form"],["Signature",.0515,.4325,"tl","form"]]},{unit:.0258,list:[["Prompt injection",.3476,.2892,"bl","tablet"],["Personal data removed",.0646,.4197,"bl","redact"]]}]};var dr=48,Ld=.5,Xx=1.62,Yx=12.5,$x=15.5,Id={t:0,l:0,c:.5,b:1,r:1},Dd="plate c18650 c26650 c21700 pole form paper news redact tablet".split(" "),zc=(s,t,e)=>Math.max(t,Math.min(e,s)),Zx=s=>`
precision highp float;
${Te}
${s}
uniform sampler2D tWas; uniform vec4 uMid[${dr}], uKeep[2]; uniform float uOn[${dr}];
uniform float uStop, uQuiet, uFade, uMix, uStep;
float under(vec2 uv) { return smoothstep(CUT - .02, CUT + .08, field(uv)); }
// How far a label is from a rectangle, in screen heights.
float gap(vec4 m, vec4 r) { vec2 d = abs(m.xy - r.xy) * vec2(uAspect, 1.) - m.zw - r.zw; return max(d.x, d.y); }
void main() {
  int i = int(gl_FragCoord.x);
  vec4 m = uMid[i];
  vec2 was = texelFetch(tWas, ivec2(i, 0), 0).xy;
  // Is its picture up at this place? While a wave passes, the next one is up below its middle.
  float over = uFront.y > 0. ? step(rise(m.xy), 0.) : step(.5, uMix), here = uOn[i] == uStop ? 1. - over : uOn[i] == uStop + 1. ? over : 0.;
  if (m.z <= 0. || here < .5) { gl_FragColor = vec4(0.); return; }
  vec2 q = vec2(m.z * .62 / uAspect, m.w * .4);
  float share = (under(m.xy) * 2. + under(m.xy - q) + under(m.xy + q) + under(m.xy + vec2(q.x, -q.y)) + under(m.xy + vec2(-q.x, q.y))) / 6.;
  // Once shown it holds on a little longer, so that a name at the rim does not flicker.
  float on = share > .72 ? 1. : share < .36 ? 0. : was.y;
  on *= step(.004, gap(m, uText)) * step(.004, gap(m, uKeep[0])) * step(.004, gap(m, uKeep[1])) * step(m.y + m.w, 1. - uNav) * step(.5, uFade) * (1. - uQuiet);
  gl_FragColor = vec4(was.x + (on - was.x) * uStep, on, 0., 1.);
}`,Kx=`
attribute vec3 aAt; uniform sampler2D tShown; varying vec2 vAt; varying float vShown;
void main() {
  vAt = aAt.xy;
  vShown = texelFetch(tShown, ivec2(int(aAt.z + .5), 0), 0).x;
  gl_Position = vShown < .004 ? vec4(2., 2., 2., 1.) : vec4(position.xy, 0., 1.);
}`,Jx=`
precision highp float; uniform sampler2D tNames; varying vec2 vAt; varying float vShown;
void main() { gl_FragColor = vec4(texture2D(tNames, vAt).rgb, vShown); }`;function Nd(s,t,e,i,n){let r=0;for(let a of t.split(/(₄)/)){let o=a==="\u2084",l=o?"4":a;s.font=`600 ${o?e*.68:e}px "Schibsted Grotesk", sans-serif`,n!==void 0&&s.fillText(l,i+r,n+(o?e*.16:0)),r+=s.measureText(l).width}return r}var Fo=class{constructor(t,e,i,n){let{tDye:r,uText:a,uFront:o,uTime:l,uAspect:c,uGuard:h,uNav:d,uFade:f,uMix:g}=i,u=()=>new Lt(-9,0,0,0);this.gl=t,this.ink=n,this.state=new Vi(dr,1,{linear:!1}),this.mid=Array.from({length:dr},u),this.on=new Float32Array(dr),this.keep=[u(),u()],this.pass=new ne(Zx(e),{tDye:r,uText:a,uFront:o,uTime:l,uAspect:c,uGuard:h,uNav:d,uFade:f,uMix:g,tWas:{value:null},uMid:{value:this.mid},uOn:{value:this.on},uKeep:{value:this.keep},uStop:{value:0},uStep:{value:0},uQuiet:{value:0}}),this.names={tNames:{value:null},tShown:{value:null}},this.mesh=new ye(new we,new pe({vertexShader:Kx,fragmentShader:Jx,uniforms:this.names,transparent:!0,depthTest:!1,depthWrite:!1})),this.mesh.frustumCulled=!1,this.scene=new Ue,this.scene.add(this.mesh),this.camera=new Nn}set quiet(t){this.pass.u.uQuiet.value=t?1:0}compile(t){return Promise.all([this.pass.compile(t),t.compileAsync(this.scene,this.camera)])}place(t,e,i,n,r){let a=Math.round(t*i),o=Math.round(e*i),l=Math.round(6*i),c=Math.round(2*i),h=2048,d=document.createElement("canvas"),f=d.getContext("2d"),g=[],u=0,x=0,p=0,m=0;this.mid.forEach(v=>v.set(-9,0,0,0)),Pd[n].forEach(({unit:v,list:S},P)=>{let[C,I,z,N]=r[P].map(R=>R*i),k=Math.round(zc(v*r[P][2],Yx,$x)*i),q=[],O=P?[]:Object.entries(xs[n]).map(([R,[U,B,X,Q]])=>[R,C+U*z,I+B*N,C+X*z,I+Q*N]);for(let[R,U,B,X,Q,at]of S){let wt=u++,$=Math.ceil(Nd(f,R,k)+k*Ld*2),nt=Math.round(k*Xx),st=at?nt:$,ut=at?$:nt,ot=C+U*z,Dt=I+B*N;if(ot<-st||ot>a+st||Dt<0||Dt>o)continue;let he=(Vt,Et)=>[zc(Math.round(ot-st*Id[X[1]]+Vt),l,a-l-st),zc(Math.round(Dt-ut*Id[X[0]]+Et),l,o-l-ut)],Pt=([Vt,Et],de)=>q.every(([$t,oe,Zt,_e])=>Vt>Zt+c||Vt+st<$t-c||Et>_e+c||Et+ut<oe-c)&&O.every(([$t,oe,Zt,_e,ve])=>{let De=Math.max(0,Math.min(_e,Vt+st)-Math.max(oe,Vt))*Math.max(0,Math.min(ve,Et+ut)-Math.max(Zt,Et)),Ne=(_e-oe)*(ve-Zt);return de?$t===Q?De<Ne*(Dd.includes($t)?.02:.2):$t==="panel"||De<st*ut*.12:$t===Q||!Dd.includes($t)||De<Math.min(Ne,st*ut)*.3}),Mt=[[0,0],[0,-ut-c],[0,ut+c],[st/2,0],[-st/2,0],[st/2,-ut-c],[-st/2,ut+c]].map(([Vt,Et])=>he(Vt,Et)).find(Pt);Mt&&(q.push([Mt[0],Mt[1],Mt[0]+st,Mt[1]+ut]),x+st>h&&(x=0,p+=m+2,m=0),g.push({k:wt,words:R,turned:at,size:k,tall:nt,bw:st,bh:ut,left:Mt[0],top:Mt[1],x,y:p,ink:this.ink(Q)}),x+=st+2,m=Math.max(m,ut),this.mid[wt].set((Mt[0]+st/2)/a,1-(Mt[1]+ut/2)/o,st/2/o,ut/2/o),this.on[wt]=P)}}),d.width=h,d.height=p+m;let y=new Float32Array(g.length*12),T=new Float32Array(g.length*12),w=[];g.forEach((v,S)=>{f.fillStyle=v.ink,f.fillRect(v.x,v.y,v.bw,v.bh),f.save(),f.translate(v.x,v.y+(v.turned?v.bh:0)),v.turned&&f.rotate(-Math.PI/2),f.fillStyle="#fff",Nd(f,v.words,v.size,Math.round(v.size*Ld),Math.round(v.tall*.705)),f.restore(),[[0,0],[1,0],[0,1],[1,1]].forEach(([P,C],I)=>{y.set([(v.left+P*v.bw)/a*2-1,1-(v.top+C*v.bh)/o*2,0],(S*4+I)*3),T.set([(v.x+P*v.bw)/h,(v.y+C*v.bh)/d.height,v.k],(S*4+I)*3)}),w.push(S*4,S*4+2,S*4+1,S*4+1,S*4+2,S*4+3)});let A=new we;A.setAttribute("position",new ee(y,3)),A.setAttribute("aAt",new ee(T,3)),A.setIndex(w),this.mesh.geometry.dispose(),this.mesh.geometry=A;let b=new Fi(d);b.flipY=!1,b.generateMipmaps=!1,b.minFilter=b.magFilter=ie,this.names.tNames.value?.dispose(),this.names.tNames.value=b}update(t,e){let i=this.pass.u;i.uStop.value=t,i.uStep.value=1-Math.exp(-e*13),i.tWas.value=this.state.read.texture,this.pass.render(this.gl,this.state.write),this.state.flip()}render(){this.names.tShown.value=this.state.read.texture,this.gl.render(this.scene,this.camera)}};var Uo=["vehicles","energy","health","finance","security"],Oo={wide:{x:-330,y:-60,w:1580,h:860,things:510},tall:{x:-60,y:-420,w:720,h:1600,things:384}},Fd={wide:[2400,1350],tall:[1200,2200]},Ud={wide:[[[[.6,.745],[.69,.745],[.668,.5]],[[.58,.27],[.574,.455]],[[.69,.27],[.755,.3]],[[.83,.76],[.845,.9]],[[.875,.61],[.82,.53]]],[[.55,.245],[.72,.245],[.69,.7],[.45,.88]],[[.785,.36],[.59,.77],[.81,.72]],[[.58,.88],[.83,.87],[.81,.44]],[[.56,.4],[.74,.32],[.5,.72]],[[.71,.4],[.55,.82],[.75,.79]]],tall:[[[[.24,.842],[.42,.842],[.37,.72]],[[.18,.605],[.15,.71]],[[.42,.6],[.55,.6]],[[.72,.87],[.7,.93]],[[.79,.785],[.68,.75]]],[[.33,.225],[.72,.225],[.5,.4],[.22,.48]],[[.62,.25],[.3,.43],[.7,.42]],[[.32,.47],[.72,.475],[.72,.22]],[[.3,.33],[.55,.25],[.18,.42]],[[.52,.285],[.3,.47],[.7,.45]]]},Vc={};["radar camera us1 us2 plate caliper","gpu c18650 c26650 c21700 coin0 coin1 coin2 pole","panel steth scope vial slide","form paper pen lens","news redact tablet"].forEach((s,t)=>{for(let e of s.split(" "))Vc[e]=t});var jx=["#0a226b","#6b3300","#6f0a10","#05432f","#2a1780"],Bo=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),zo=(s,t)=>s/t>1.1;function Gc(s,t,e,i=0){if(zo(s,t)){if(e){let[g,u]=Fd.wide,x=Math.max(s/g,t/u);return[(s-g*x)*.35,(t-u*x)/2,g*x,u*x]}let o=Oo.wide,l=Math.max(Math.min(t/820,s/1278),s/o.w,t/o.h),c=s/l,h=t/l,d=Math.max(o.x,Math.min(o.x+o.w-c,o.things-.44*c)),f=Bo(372-h/2,o.y,o.y+o.h-h);return[(o.x-d)*l,(o.y-f)*l,o.w*l,o.h*l]}if(e){let[o,l]=Fd.tall,c=Math.max(s/o,t/l);return[(s-o*c)/2,0,o*c,l*c]}let n=Oo.tall,r=Math.max(s/n.w,t/n.h,(i+16)/(n.things-n.y)),a=Bo(n.things-(i+16)/r,n.y,n.y+n.h-t/r);return[(s-n.w*r)/2,(n.y-a)*r,n.w*r,n.h*r]}var Od=`
uniform sampler2D tDye; uniform vec4 uText; uniform vec2 uFront; uniform float uTime, uAspect, uGuard, uNav;
const float CUT = .30, WAVE = .46;

// The liquid keeps off the text and the navigation, so that both stay readable.
float below(vec2 uv) { return smoothstep(uNav, uNav + .06, 1. - uv.y); }
float guard(vec2 uv) {
  vec2 p = (uv - uText.xy) * vec2(uAspect, 1.);
  float d = length(max(abs(p) - uText.zw, 0.)), a = atan(p.y, p.x), edge = .010 * sin(a * 5. + uTime * .7) + .007 * sin(a * 9. - uTime * 1.1);
  return mix(1., smoothstep(.012, .085, d + edge) * below(uv), uGuard);
}
// How far above the middle of the wave a point is, in screen heights.
float rise(vec2 uv) {
  float x = uv.x * uAspect;
  return uv.y - uFront.x + (noise2(vec2(x * 1.7 + 3., uTime * .16)) - .5) * .20 + (noise2(vec2(x * 4.3, uTime * .33 + 9.)) - .5) * .075 + .022 * sin(x * 2.3 + uTime * .5);
}
float field(vec2 uv) {
  float d = texture2D(tDye, uv).x * guard(uv);
  // The wave is a pool as well, with an edge above and one below.
  return uFront.y > 0. ? max(d, clamp(CUT + (uFront.y * WAVE * .5 - abs(rise(uv))) * 3.4, 0., 1.) * below(uv)) : d;
}
`,Qx=`
precision highp float;
${Te}
${Od}
#define THINGS ${ur.length+1}
uniform sampler2D tPhotoA, tPlanA, tPhotoB, tPlanB, tIds;
uniform vec4 uRectA, uRectB, uLod, uBench, uBox[THINGS];
uniform vec2 uDyeTexel;
uniform float uBuild, uFade, uBeside, uMix, uDone[THINGS];
varying vec2 vUv;
vec2 at(vec2 uv, vec4 r) { return (vec2(uv.x, 1. - uv.y) - r.xy) / r.zw; }
// soft: how far out of focus, in halvings of the picture.
vec3 photo(vec2 uv, float over, float soft) { return mix(textureLod(tPhotoA, at(uv, uRectA), uLod.x + soft).rgb, textureLod(tPhotoB, at(uv, uRectB), uLod.z + soft).rgb, over); }
float rule(float v, float s, float w, float f) { float d = abs(fract(v / s - .5) - .5) * s; return clamp(w / 2. / f + .5 - d / f, 0., 1.); }
// Squared paper, the same as in the picture: a line every ten millimeters, a stronger one every fifty.
vec3 paper(vec2 t, float f) {
  vec2 mm = uBench.xy + t * uBench.zw;
  float a = max(rule(mm.x, 10., .35, f), rule(mm.y, 10., .35, f)) * .45, b = max(rule(mm.x, 50., .5, f), rule(mm.y, 50., .5, f));
  return mix(vec3(.969, .973, .965), vec3(.831, .859, .886), max(a, b));
}
vec3 plan(vec2 uv, float over, float f) {
  vec2 t = at(uv, uRectA);
  vec3 c = mix(textureLod(tPlanA, t, uLod.y).rgb, textureLod(tPlanB, at(uv, uRectB), uLod.w).rgb, over);
  if (uBuild > 0.) {
    // Things appear one after another, each from its upper left.
    int id = int(texelFetch(tIds, ivec2(clamp(t, 0., .9999) * vec2(textureSize(tIds, 0))), 0).r * 31.875 + .5);
    vec4 b = uBox[id];
    vec2 q = (t - b.xy) / max(b.zw - b.xy, 1e-4), mm = t * uBench.zw;
    float front = uDone[id] * 1.5 - .06 - (q.x * .62 + q.y * .38 + (noise2(mm * .16) - .5) * .05 - (noise2(mm * .7) - .5) * .012);
    if (id > 0 && uDone[id] < .999) c = mix(paper(t, f), c, smoothstep(0., .006, front));
    if (id == 0) c = paper(t, f);
  }
  return c;
}
void main() {
  float d = field(vUv);
  vec2 e = uDyeTexel * 1.5;
  vec2 g = vec2(field(vUv + vec2(e.x, 0.)) - field(vUv - vec2(e.x, 0.)), field(vUv + vec2(0., e.y)) - field(vUv - vec2(0., e.y)));
  float w = max(fwidth(d), .004), mm = fwidth(vUv.x) / uRectA.z * uBench.z;
  float open = smoothstep(CUT - w, CUT + w, d) * uFade;
  // Below the middle of the wave everything belongs to the next picture.
  float over = uFront.y > 0. ? smoothstep(.014, -.014, rise(vUv)) : uMix;
  // The lip of the liquid: a narrow band either side of the cut that bends the view.
  float band = d - CUT;
  float lip = exp(-pow(band / .125, 2.));
  vec2 n = g / (length(g) + .02);
  vec2 bend = -n * lip * .016 * vec2(1. / uAspect, 1.);
  float away = (1. - vUv.y) / max(uNav, .0001);
  vec3 col = photo(vUv + bend * 1.25, over, 5.5 * (1. - smoothstep(.62, 1.9, away)));
  // A little deeper behind the text. Behind the menu the picture is out of focus and falls into shade, bright things most of all, so that nothing runs through the words.
  col *= mix(1., mix(.58, 1., smoothstep(.02, .50, vUv.x)), uBeside);
  col *= mix(.44, 1., smoothstep(.4, 2.2, away));
  col *= min(1., mix(.15, 1., smoothstep(.62, 1.9, away)) / max(max(col.r, max(col.g, col.b)), .001));
  col += (hash12(gl_FragCoord.xy + fract(uTime) * 61.) - .5) * .014;
  if (open > .001) {
    vec3 c = plan(vUv + bend * .5, over, mm);
    // Thickness: the photograph casts a soft shadow onto the drawing beneath it.
    c *= 1. - .30 * exp(-max(band, 0.) / .055) * step(0., band);
    col = mix(col, c, open);
  }
  // Surface light catching the raised rim.
  float rim = exp(-pow((band + .045) / .036, 2.)) * smoothstep(.0, .06, length(g)) * uFade;
  float hi = pow(sat(dot(n, normalize(vec2(-.5, .85))) * .5 + .5), 5.);
  col += rim * (hi * vec3(.88, .94, 1.) * .70 + .05) * (1. - open);
  gl_FragColor = vec4(col, 1.);
}`,ko=class{constructor(t,{lite:e=!1,small:i=e}={}){this.gl=t,this.lite=e,this.small=i,this.time=0,this.stop=0,this.wave=0,this.guard=1,this.still=!1,this.foot=0,this.pictures=new Map,this.done=new Array(ur.length+1).fill(0),this.liquid=new No(t,e?{sim:84,dye:260,iterations:10}:{}),this.pass=new ne(Qx,{tPhotoA:{value:null},tPlanA:{value:null},tPhotoB:{value:null},tPlanB:{value:null},tDye:{value:null},tIds:{value:null},uRectA:{value:new Lt(0,0,1,1)},uRectB:{value:new Lt(0,0,1,1)},uLod:{value:new Lt},uText:{value:new Lt(-1,0,0,0)},uBench:{value:new Lt},uBox:{value:this.done.map(()=>new Lt)},uDone:{value:this.done},uDyeTexel:{value:new gt},uFront:{value:new gt},uTime:{value:0},uAspect:{value:1},uGuard:{value:1},uNav:{value:.07},uBuild:{value:0},uFade:{value:1},uBeside:{value:1},uMix:{value:0}}),this.labels=new Fo(t,Od,this.pass.u,n=>jx[Vc[n]])}get kind(){return zo(this.w,this.h)?"wide":"tall"}need(t,e=this.kind){let i=t+e;if(!this.pictures.has(i)){let n=this.small?"-s":"",r=t?`${Uo[t-1]}-${e}`:`bench-${e}`,a=t?[r,`${r}-plan`]:[r+n,`${r}-plan${n}`,`${r}-ids`],o={ready:!1};o.done=Promise.all(a.map(l=>Gi(`bench/${l}.webp`))).then(async l=>{for(let[c,h]of["photo","plan","ids"].entries()){if(!l[c])continue;let d=_n(l[c],h!=="ids");h==="ids"&&(d.minFilter=d.magFilter=ie),o[h]=d,d.wide=l[c].width,this.gl.initTexture(d),await new Promise(f=>setTimeout(f,12))}return o.ready=!0,o}),o.done.catch(()=>{this.pictures.delete(i)}),this.pictures.set(i,o)}return this.pictures.get(i)}async warm(){await Promise.all([this.need(0).done,this.pass.compile(this.gl),this.labels.compile(this.gl),...this.liquid.passes.map(t=>t.compile(this.gl))]),await document.fonts.load('600 14px "Schibsted Grotesk"').catch(()=>{}),this.place()}async drive(){for(let t=1;t<=(this.lite?1:Uo.length);t++)await this.need(t).done}tidy(t){for(let[e,i]of this.pictures){let n=parseInt(e,10);if(!(!i.ready||e.endsWith(this.kind)&&Math.abs(n-t)<=1)){for(let r of["photo","plan","ids"])i[r]?.dispose();this.pictures.delete(e)}}}setSize(t,e,i){this.w=t,this.h=e,this.pr=i;let n=this.pass.u;n.uAspect.value=t/e,(Math.abs(this.liquid.aspect-t/e)>.001||!this.sized)&&(this.liquid.resize(t/e),this.sized=!0),n.uDyeTexel.value.set(1/Math.round(this.liquid.dyeH*(t/e)),1/this.liquid.dyeH),this.need(0),this.place()}fit(t){this.foot=t,this.place()}place(){if(!this.w)return;this.rects=Array.from({length:Uo.length+1},(n,r)=>Gc(this.w,this.h,r,this.foot));let t=Oo[this.kind],e=this.pass.u,i=xs[this.kind];e.uBench.value.set(t.x,t.y,t.w,t.h),e.uBeside.value=this.kind==="wide"?1:0,ur.forEach((n,r)=>{i[n]&&e.uBox.value[r+1].set(...i[n])}),this.labels.place(this.w,this.h,this.pr,this.kind,this.rects)}keep(t,e,i=[]){let{w:n,h:r}=this,a=10;[this.pass.u.uText.value,...this.labels.keep].forEach((o,l)=>{let c=l?i[l-1]:t;c?o.set((c.left+c.width/2)/n,1-(c.top+c.height/2)/r,(c.width/2+a)/r,(c.height/2+a)/r):o.set(-9,0,0,0)}),this.pass.u.uNav.value=e/r}boxOf(...t){let[e,i,n,r]=this.rects[0],a=Oo[this.kind],o=t.map(f=>xs[this.kind][f]),l=Math.min(...o.map(f=>f[0])),c=Math.min(...o.map(f=>f[1])),h=Math.max(...o.map(f=>f[2])),d=Math.max(...o.map(f=>f[3]));return{x:e+l*n,y:i+c*r,w:(h-l)*n,h:(d-c)*r,mm:[Math.round((h-l)*a.w),Math.round((d-c)*a.h)]}}show(t,e){for(let i of t)this.done[ur.indexOf(i)+1]=e}get blank(){return this.pass.u.uBuild.value>0}set blank(t){this.pass.u.uBuild.value=t?1:0,this.done.fill(t?0:1),this.labels.quiet=t}spot(t,e,i=0){let n=t?Ud[this.kind][t]:Ud[this.kind][0][i],[r,a]=n[e%n.length],[o,l,c,h]=this.rects[t];return[Bo((o+r*c)/this.w,.03,.97),Bo(1-(l+a*h)/this.h,.04,.96)]}fieldAt(t,e){let[i,n,r,a]=this.rects[0],o=(t-i)/r,l=(e-n)/a,c=-1,h=1;for(let[d,f]of Object.entries(xs[this.kind])){let g=(f[2]-f[0])*(f[3]-f[1]);o>f[0]&&o<f[2]&&l>f[1]&&l<f[3]&&g<h&&(h=g,c=Vc[d]??-1)}return c}update(t,e=t){this.time+=t;let i=this.pass.u,{w:n,h:r}=this,{stop:a,wave:o}=this;this.need(a).ready||(a=this.shown??a,o=0),o>0&&!this.need(a+1).ready&&(o=0);let l=this.need(a),c=o>0?this.need(a+1):l;if(!l.ready)return;a!==this.shown&&(this.shown=a,a<Uo.length&&this.need(a+1),this.lite&&this.tidy(a));let h=(u,x)=>u.set(x[0]/n,x[1]/r,x[2]/n,x[3]/r),d=this.rects[a],f=this.rects[o>0?a+1:a],g=(u,x)=>Math.max(0,Math.log2(u.wide/(x[2]*this.pr))-.25);i.tPhotoA.value=l.photo,i.tPlanA.value=l.plan,i.tPhotoB.value=c.photo,i.tPlanB.value=c.plan,i.uLod.value.set(g(l.photo,d),g(l.plan,d),g(c.photo,f),g(c.plan,f)),i.tIds.value=l.ids||null,h(i.uRectA.value,d),h(i.uRectB.value,f),i.uFront.value.set(-.42+1.84*o,o>0&&!this.still?1:0),i.uMix.value=this.still?o:0,i.uFade.value=this.still&&o>0?Math.abs(1-o*2):1,i.uTime.value=this.time,i.uGuard.value=this.guard,this.liquid.step(t),i.tDye.value=this.liquid.texture,this.labels.update(a,e),this.ready=!0}render({x:t,y:e,w:i,h:n}){if(!this.ready)return;let{gl:r}=this;r.setRenderTarget(null),r.setScissorTest(!0),r.setScissor(t,e,i,n),r.setViewport(0,0,this.w,this.h),this.pass.render(r,null),this.labels.render()}};var St=(s,t=document)=>t.querySelector(s),ae=(s,t=document)=>[...t.querySelectorAll(s)],Wi=(s,t=0,e=1)=>Math.max(t,Math.min(e,s)),Mn=(s,t,e)=>{let i=Wi((e-s)/(t-s));return i*i*(3-2*i)},ti=document.documentElement,fr=new URLSearchParams(location.search),Vo=matchMedia("(pointer: coarse)").matches,ys=Vo||innerWidth<760,Bd=()=>Vo&&innerWidth<600&&innerHeight<400&&innerWidth>innerHeight,Go={get(s,t=localStorage){try{return t.getItem(s)}catch{return null}},set(s,t,e=localStorage){try{e.setItem(s,t)}catch{}}},ty=matchMedia("(prefers-reduced-motion: reduce)"),jt={still:Go.get("motion")?Go.get("motion")==="off":ty.matches,watchers:[],set(s){this.still=s,ti.classList.toggle("still",s);for(let t of this.watchers)t(s)}};ti.classList.toggle("still",jt.still);var Xt=null,_s=!1,Gd=()=>St(".nav").classList.toggle("is-first",!St(".hero-copy").classList.contains("is-off")&&St(".hero-name").getBoundingClientRect().bottom>34);function ey(){let s=St(".nav"),t=St(".nav-toggle"),e=ae('#nav-links a[href^="#"]'),i=ae("main > section, .foot"),n=St(".hero"),r=scrollY,a=0,o=c=>{s.classList.toggle("is-open",c),t.setAttribute("aria-expanded",String(c)),t.textContent=c?"Close":"Menu"};t.addEventListener("click",()=>o(!s.classList.contains("is-open"))),s.addEventListener("click",c=>{c.target.closest("a")&&o(!1)}),addEventListener("keydown",c=>{c.key==="Escape"&&s.classList.contains("is-open")&&(o(!1),t.focus())});let l=()=>{let c=scrollY,h=c-r;r=c,a=Math.sign(h)===Math.sign(a)?a+h:h;let d=i[0];for(let f of i)f.offsetParent&&f.getBoundingClientRect().top<=innerHeight*.5&&(d=f);s.classList.toggle("is-solid",c>n.offsetHeight-innerHeight-4),Gd(),c<60||a<-14?s.classList.remove("is-away"):a>14&&!s.classList.contains("is-open")&&s.classList.add("is-away");for(let f of e)f.hash===`#${d.id}`?f.setAttribute("aria-current","true"):f.removeAttribute("aria-current")};addEventListener("scroll",l,{passive:!0}),new ResizeObserver(l).observe(n)}function Ms(s,t,e=!1,i=!1){let n=s.getBoundingClientRect().top+scrollY+t*(s.offsetHeight-innerHeight);scrollTo({top:n,behavior:i||jt.still||e&&Math.abs(n-scrollY)>innerHeight*3?"instant":"smooth"})}var Hd=()=>!!location.hash&&!/^(back_forward|reload)$/.test(performance.getEntriesByType("navigation")[0]?.type),Ho=new Map;function iy(){let s=(o,l=!1)=>{let c=ti.classList.contains("gl")&&Ho.get(o.slice(1));if(!c)return!1;c(l);let h=document.getElementById(o.slice(1));h.tabIndex=-1;let d=25,f=()=>{h.focus({preventScroll:!0}),document.activeElement!==h&&d--&&setTimeout(f,80)};return setTimeout(f,60),!0};document.addEventListener("click",o=>{let l=o.target.closest?.('a[href^="#"]');if(!l||o.defaultPrevented||o.metaKey||o.ctrlKey||o.shiftKey)return;let c=location.hash!==l.hash;c&&r(),s(l.hash)&&(o.preventDefault(),c&&(history.pushState(null,"",l.hash),a()))});let t=new Map,e=0,i,n=innerWidth,r=()=>{t.set(e,scrollY),e=0},a=()=>{e=history.state?.step||Date.now(),history.state||history.replaceState({step:e},"")};addEventListener("scroll",()=>{e&&t.set(e,scrollY)},{passive:!0}),addEventListener("resize",()=>{innerWidth!==n&&(n=innerWidth,t.clear())}),addEventListener("popstate",()=>{e=0,i=t.get(history.state?.step)}),addEventListener("hashchange",()=>{let o=!history.state;a(),o?s(location.hash,!0):i!==void 0&&scrollTo({top:i,behavior:"instant"})}),Hd()&&requestAnimationFrame(()=>s(location.hash,!0)),a()}function kd(){let s=ae(".hero, .research .track, .experience .track"),t=ae("main :is(.hero-copy, .field, .stop, .exp, h2, .project, .also, .framed, .badges li, .more-certs li, .skill-groups > div, .tank, .pile, .wrap > .laptop, .pad, .source-groups, .papers .entries li, .hung li, .roles, .sheet, .contact-text, .calling)"),e=.4,i=t.filter(u=>!u.closest(".hero, .track")),n=u=>u.matches(".pile, .laptop")&&getComputedStyle(u).position==="sticky",r=null,a=ti.clientWidth,o=0,l=0,c=0,h=0,d=!1,f=()=>{let u=innerHeight,x=u*e,p=ti.classList.contains("gl");if(p)for(let y of s){let T=y.getBoundingClientRect(),w=T.height-u;if(!(T.top>x||T.bottom<x)){r={el:y,before:Math.max(0,T.top)/u,way:Wi(-T.top/w),after:Math.max(0,u-T.bottom)/u};return}}let m=1/0;for(let y of p?i:t){let T=y.getBoundingClientRect(),w=Math.max(T.top-x,x-T.bottom,0);if(!T.height||w>=m||n(y))continue;m=w;let A=Wi((x-T.top)/T.height);r={el:y,share:A,gap:x-T.top-A*T.height}}},g=()=>{if(!r||_s)return;let u=innerHeight,x=r.el.getBoundingClientRect(),p="way"in r?x.top+r.way*(x.height-u)+(r.after-r.before)*u:x.top+r.share*x.height+r.gap-u*e;Math.abs(p)>1&&scrollTo({top:scrollY+p,behavior:"instant"})};addEventListener("scroll",()=>{let u=performance.now();u<o||ti.clientWidth!==a||(clearTimeout(l),l=setTimeout(f,140),u-c>60&&(c=u,f()),h=u)},{passive:!0}),addEventListener("resize",()=>{let u=performance.now(),x=ti.clientWidth,p=x!==a;if(!p&&u>o)return;u>o&&(d=u-h<100),a=x,p&&(o=u+700),clearTimeout(l),(p||!d)&&g();let m=scrollY;l=setTimeout(()=>{o&&!d&&(g(),m=scrollY),l=setTimeout(()=>{Math.abs(scrollY-m)>2&&f()},520)},200)});for(let u of["touchstart","pointerdown","wheel","keydown"])addEventListener(u,()=>{o=0},{capture:!0,passive:!0});return f(),u=>{let x=r&&(St(".field.is-on, .stop.is-on, .exp.is-on",r.el)||r.el);u(),x&&scrollTo({top:scrollY+x.getBoundingClientRect().top-84,behavior:"instant"}),f()}}var Wo=[];function Wc(s,t,e){for(let i of s)for(let n of["--up","--fit"])i.style.removeProperty(n);for(let i of s){let n=getComputedStyle(i),r=parseFloat(n.paddingTop),a=parseFloat(n.paddingBottom),o=n.getPropertyValue("--hangs").trim()==="1",l=e(o),c=o?i.offsetTop+i.offsetHeight-a:t.offsetTop-5,h=()=>i.offsetHeight-r-a,d=St(".figures",i),f=()=>d&&d.scrollWidth>d.clientWidth+1;for(let x=.96;(h()>c-l||f())&&x>.55;x-=.04)i.style.setProperty("--fit",x.toFixed(2));if(o)continue;let g=h()/2,u=Math.max(l+g,Math.min(c-g,i.offsetTop))-i.offsetTop;Math.abs(u)>.5&&i.style.setProperty("--up",`${u.toFixed(1)}px`)}}var qc=(s,t)=>Math.min(s*.55,t*2.4),Xc=()=>{let s=St(".hero-copy");return s.offsetTop+s.offsetHeight};function zd(...s){let t=1e9,e=1e9,i=0,n=0,r=document.createRange();for(let a of s){r.selectNodeContents(a);for(let o of r.getClientRects())o.width&&(t=Math.min(t,o.left),e=Math.min(e,o.top),i=Math.max(i,o.right),n=Math.max(n,o.bottom))}return i?{left:t,top:e,width:i-t,height:n-e}:null}function ny(){let s=null,t=null,e=St(".hero"),i=St(".hero-stage"),n=St(".hero-copy"),r=ae("#hero-title a"),a=ae(".field"),o=St(".field-nav"),l=ae("button",o),c=St(".nav"),h={x:0,y:0,px:0,py:0,on:!1,idle:9},d=a.length,f=.56,g=.08,u=d+.22,x=0,p=0,m=0,y=null,T=0,w=0,A=-1,b=-1,v=-2,S=null,P=null,C=1;addEventListener("pointermove",R=>{(!h.on||h.idle>.25)&&(h.px=R.clientX,h.py=R.clientY),h.x=R.clientX,h.y=R.clientY,h.on=!0,h.idle=0},{passive:!0}),document.addEventListener("pointerleave",()=>{h.on=!1});for(let R of["pointerup","pointercancel"])addEventListener(R,U=>{U.pointerType==="touch"&&(h.on=!1)},{passive:!0});r.forEach((R,U)=>{for(let B of["pointerenter","focus"])R.addEventListener(B,()=>{A=U,w=0});for(let B of["pointerleave","blur"])R.addEventListener(B,()=>{A=-1,w=U*3.2+3.2})});let I=R=>(R+f+(1-f)*.4+g)/u;a.forEach((R,U)=>Ho.set(R.id,B=>Ms(e,I(U),!0,B))),l.forEach((R,U)=>R.addEventListener("click",()=>Ms(e,I(U))));let z=R=>{R!==v&&(v=R,n.classList.toggle("is-off",R!==0),Gd(),a.forEach((U,B)=>U.classList.toggle("is-on",B+1===R)),R>0&&l.forEach((U,B)=>U.setAttribute("aria-current",String(B+1===R))),P=null)},N=()=>{let R=a[v-1],U=i.getBoundingClientRect().top;if(!P){let X=R?zd(...R.children):v===0?zd(...n.children):null;P=X&&{...X,top:X.top-U}}let B=R&&!zo(Xt.w,Xt.h)&&R.getBoundingClientRect();s.keep(P&&{...P,top:P.top+U},62*C-.06*Xt.h*(1-C),[o.classList.contains("is-on")&&o.getBoundingClientRect(),B&&{left:0,width:B.width,top:B.top+34,height:B.height-34}])},k=()=>{s&&(s.fit(Xc()),P=null,N())};Xt.onResize=k,document.fonts.ready.then(k),Wo.push(()=>{Wc(a,o,R=>R?i.clientHeight*.2:8),P=null});let q=(R,U)=>{let{p:B}=R;if(_s){n.style.opacity=n.style.transform="",x=p=0,z(0),s&&(s.stop=s.wave=0,C<1&&(C=1,N()));return}let X=oe=>Wi(oe*u-g,0,d),Q=X(R.raw),at=Math.min(Math.floor(Q),d-1),wt=Q-at;m=Math.abs(Q-p)>1e-4?0:m+U,p=Q,y&&(at!==y.i||wt<=0||wt>=f||(y.to>y.from?Q<y.from-.04:Q>y.from+.04))&&(y=null),y?y.from=y.to>y.from?Math.max(y.from,Q):Math.min(y.from,Q):wt>0&&wt<f&&m>(jt.still?0:.2)&&(y={i:at,from:Q,to:at+(wt<f/2?0:f)});let $=y?y.to:X(B);x+=($-x)*(1-Math.exp(-U*(y?5.2:18))),Math.abs($-x)<.002&&(x=$);let nt=Math.min(Math.floor(x+1e-6),d-1),st=Wi((x-nt)/f),ut=st>=.999?nt+1:nt,ot=st>=.999?0:st,Dt=Mn(.04,.24,x/f);if(n.style.opacity=String(1-Dt),n.style.transform=Dt?`translateY(${(-24*Dt).toFixed(1)}px)`:"",z(ot>(y?.58:.8)?ut+1:ot<(y?.4:ut?.12:.24)?ut:-1),o.classList.toggle("is-on",x>f*.5&&e.getBoundingClientRect().bottom>innerHeight*.86),!s)return;s.stop=ut,s.wave=ot,s.still=jt.still;let he=c.matches(".is-away:not(:focus-within)")?0:1;C+=(he-C)*(1-Math.exp(-U*(he?26:11))),N(),h.idle+=U;let Pt=Xt.w,Mt=Xt.h,Vt=ot===0;if(h.on&&h.idle<.1&&(h.x!==h.px||h.y!==h.py)){let oe=1/Math.max(U,.008333333333333333),Zt=Wi((h.x-h.px)/Mt*oe,-4,4),_e=Wi((h.py-h.y)/Mt*oe,-4,4);t.drag(h.px/Pt,1-h.py/Mt,h.x/Pt,1-h.y/Mt,Zt,_e,U,1,ys?.115:.105),h.px=h.x,h.py=h.y}let Et=Vt&&(A>=0?ut===0:h.idle>2.2&&!jt.still);T+=((Et?1:0)-T)*(1-Math.exp(-U*(A>=0?5:2.4))),Et&&(w+=U);let de=A>=0?A:Math.floor(w/3.2)%d;if(T>.02&&Vt){let[oe,Zt]=s.spot(ut,Math.floor(w/(ut?2.7:1.5)),de),_e=s.time,ve=Mt/Pt;(!S||S.stop!==ut||T<.1)&&(S={stop:ut,x:oe,y:Zt});let Ne=1-Math.exp(-U*3.4),He=S.x,F=S.y;S.x+=(oe+Math.sin(_e*.55)*.02*ve-He)*Ne,S.y+=(Zt+Math.sin(_e*.83+1)*.014-F)*Ne;let We=ys?.105:.125;t.drag(He,F,S.x,S.y,(S.x-He)/ve/Math.max(U,.008)*.6,(S.y-F)/Math.max(U,.008)*.6,U,T,We,.13);for(let le=0;le<3;le++){let se=_e*(.5+le*.13)+le*2.1,lt=Math.sin(_e*1.3+le*2)*.16,Se=S.x+Math.cos(se)*We*.95*ve,Nt=S.y+Math.sin(se)*We*.95;t.drag(Se,Nt,Se,Nt,Math.cos(se)*.1-Math.sin(se)*lt,Math.sin(se)*.1+Math.cos(se)*lt,U,0,.09)}}let $t=ut||ot?-1:A>=0?A:T>.35&&Et?de:h.on&&h.idle<1.6?s.fieldAt(h.x,h.y-i.getBoundingClientRect().top):-1;$t!==b&&(b=$t,r.forEach((oe,Zt)=>oe.classList.toggle("is-seen",Zt===b)))},O=Xt.add({el:e,track:e,update:q,soft:(R,U)=>[0,qc(R,U)]});return O.show=1,R=>{s=R,t=s.liquid,Xt.attach(O,s),k()}}function sy(){let s=St(".hero-photo"),t=St("img",s),e=()=>{let[i,n,r,a]=Gc(s.clientWidth,St("#gl").clientHeight||s.clientHeight,0,Xc());t.style.cssText=`left:${i.toFixed(1)}px;top:${n.toFixed(1)}px;width:${r.toFixed(1)}px;height:${a.toFixed(1)}px;max-width:none`};e(),document.fonts.ready.then(e),addEventListener("resize",e)}async function Wd(s,t=()=>{}){_s||(_s=!0,scrollTo(0,0),Go.set("built","1",sessionStorage),await td({layer:St("#crew"),scene:s,onScene:t}),_s=!1)}function ry(){let s=null,t=[0,0],e=St(".research .track"),i=ae(".stop"),n=ae(".stop-nav button"),r=St(".research-stage"),a=()=>innerHeight<560?24:64;Wo.push(()=>Wc(i,St(".stop-nav"),x=>x?a()+100:8));let o=()=>{let x=Xt.w,p=innerHeight;i.forEach((m,y)=>{let T=m.getBoundingClientRect();T.width>x*.62?s.stand(y,16,a(),x-16,m.offsetTop-12):p<480?s.stand(y,T.right+16,50,x-16,p-46):s.stand(y,T.right+40,72,x-Math.max(24,x*.045),p-72,p*.62)})},l=x=>x<.14?0:x<.45?(x-.14)/.31:x<.56?1:x<.87?1+(x-.56)/.31:2,c=-1,h=x=>{x!==c&&(c=x,i.forEach((p,m)=>p.classList.toggle("is-on",m===x)),n.forEach((p,m)=>p.setAttribute("aria-current",String(m===x))))},d=[.02,.505,.97];n.forEach((x,p)=>x.addEventListener("click",()=>Ms(e,d[p]))),i.forEach((x,p)=>Ho.set(x.id,m=>Ms(e,d[p],!0,m))),jt.watchers.push(x=>{s&&(s.still=x)});let f=x=>{s&&(Object.assign(s.pointer,{x:x.clientX,y:x.clientY,idle:0}),x.pointerType==="mouse"&&(t=[(x.clientX/Xt.w-.5)*2,(x.clientY/innerHeight-.5)*2]))};for(let x of["pointermove","pointerdown"])r.addEventListener(x,f,{passive:!0});r.addEventListener("pointerleave",()=>{t=[0,0],s&&(s.pointer.idle=9)});let g=(x,p)=>{let m=l(x.p);if(h(Math.round(m)),!s)return;s.pos=jt.still?Math.round(m):m;let y=x.el.getBoundingClientRect();s.away=jt.still?0:Math.max(1-Mn(.1,.72,1-y.top/innerHeight),Mn(.04,.6,1-y.bottom/innerHeight)),r.classList.toggle("is-leaving",y.bottom<innerHeight*.94),o(),s.scroll=r.getBoundingClientRect().top;let T=1-Math.exp(-p*4);s.turn.x+=(t[0]-s.turn.x)*T,s.turn.y+=(t[1]-s.turn.y)*T};h(0);let u=Xt.add({el:St(".research"),track:e,update:g,soft:(x,p)=>[x*.3,qc(x,p)]});return x=>{s=x,s.still=jt.still,Xt.attach(u,x)}}function ay(s,t,e){let i=Array.from({length:t-e+1},(o,l)=>String(t-l)),n=0;for(;n<3&&i.every(o=>o[n]===i[0][n]);)n++;s.textContent=i[0].slice(0,n);let r=document.createElement("span");r.className="drum";let a=i.map(o=>{let l=document.createElement("i");return l.textContent=o.slice(n),r.append(l),l});return s.append(r),o=>a.forEach((l,c)=>{let h=c-(t-o),d=Math.abs(h);l.style.visibility=d<.95?"visible":"hidden",!(d>=.95)&&(l.style.transform=`translateZ(-.86em) rotateX(${(-h*64).toFixed(2)}deg) translateZ(.86em)`,l.style.opacity=(1-Mn(.22,.95,d)).toFixed(3))})}var oy=(s,t,e,i,n)=>{let r=s-e,a=(t+i*r)*n,o=Math.exp(-i*n);return[e+(r+a)*o,(t-i*a)*o]};function ly(){let s=null,t=St(".experience .track"),e=St(".exp-stage"),i=ae(".exp"),n=ae(".year-nav button"),r=St(".exp-year"),a=i.map(O=>+O.dataset.year),o=i.length,l=ay(r,a[0],a[o-1]),c=a.map((O,R)=>R&&R<o-1?.62:.42),h=a.slice(1).map((O,R)=>.18+.23*(a[R]-O)),d=[...c,...h].reduce((O,R)=>O+R),f=[];c.reduce((O,R,U)=>(f.push([O/d,(O+R)/d]),O+R+(h[U]||0)),0);let g=O=>{for(let R=0;R<o-1;R++)if(O<f[R+1][0])return R+Wi((O-f[R][1])/(f[R+1][0]-f[R][1]));return o-1},u=O=>{let R=Math.min(Math.floor(O),o-2),U=(a[R]-a[R+1])*Wi((O-R-.1)/.8),B=Math.floor(U);return a[R]-B-Mn(.14,.86,U-B)},x=!1,p=()=>{let O=+getComputedStyle(e).getPropertyValue("--at");x=O>.5;for(let R of i)R.style.transformOrigin=`${Math.round(e.clientWidth*O-R.offsetLeft)}px 50%`;s&&(s.aim=O*2-1),Wc(i,St(".year-nav"),()=>{let R=getComputedStyle(r);return x||R.display==="none"?8:r.offsetTop+r.offsetHeight/2+parseFloat(R.fontSize)*.36+10})};Wo.push(p);let m=0,y=0,T=0,w="",A=-1,b=()=>{let O=1-Mn(2,3.2,T),R=`${m} ${O}`;if(R===w)return;w=R,l(u(m)),i.forEach((B,X)=>{let Q=m-X,at=Math.abs(Q),wt=O*(1-Mn(.03,.25,at));B.classList.toggle("is-seen",wt>0),wt&&(B.style.setProperty("--seen",wt.toFixed(3)),B.style.setProperty("--size",(Q>0?1/(1-Q*1.5):1/(1+at*3)).toFixed(4)))});let U=Math.round(m);U!==A&&(A=U,i.forEach((B,X)=>B.classList.toggle("is-on",X===U)),n.forEach((B,X)=>B.setAttribute("aria-current",String(X===U))))},v=O=>O===0?.02:O===o-1?.97:(f[O][0]+f[O][1])/2;n.forEach((O,R)=>O.addEventListener("click",()=>Ms(t,v(R)))),i.forEach((O,R)=>Ho.set(O.id,U=>Ms(t,v(R),!0,U))),addEventListener("pointermove",O=>{s?.look.set(O.clientX/innerWidth-.5,.5-O.clientY/innerHeight)},{passive:!0});let S=!1,P=0,C=0,I=1,z=1,N=0,k=(O,R)=>{let U=performance.now(),B=g(O.raw),X=O.raw-P;if(P=O.raw,X?(z=Math.sign(X),I=0):I+=R,T+=(Math.abs(B-C)/R-T)*(1-Math.exp(-R*5)),C=B,jt.still||U-N>300)m=Math.round(B),y=T=0;else{let $=I>.22,nt=$?Wi(Math.round(B+z*.3),0,o-1):z*(m-B)>0?m:B;[m,y]=oy(m,y,nt,$?6:15,R),Math.abs(nt-m)<4e-4&&Math.abs(y)<.01&&(m=nt,y=0)}N=U,b();let Q=1-O.el.getBoundingClientRect().bottom/innerHeight,at=e.getBoundingClientRect().top;if(e.classList.toggle("is-leaving",Q>.06),r.style.translate=x&&at>0?`0 ${-Math.min(at,innerHeight*.4)}px`:"",!s)return;S||(S=!0,jt.still||(s.warp=1));let wt=Math.min(Math.floor(m),o-2);s.pass(y*(a[wt]-a[wt+1])),s.boost=jt.still?0:Mn(0,.62,Q)};b(),p();let q=Xt.add({el:St(".experience"),track:t,update:k,soft:(O,R)=>[O*.55,qc(O,R)]});return O=>{s=O,p(),Xt.attach(q,O)}}function cy(){let s=St(".source"),t=St(".pad",s),e=ae(".key",t),i=ae(".entries li",s),n=ae(".source-group",s),r=Object.assign(document.createElement("a"),{tabIndex:-1,target:"_blank",rel:"noopener",draggable:!1}),a=u=>{r.href=St("a",i[u]).href,e.forEach((x,p)=>x.classList.toggle("is-down",p===u)),i.forEach((x,p)=>x.classList.toggle("is-top",p===u));for(let x of n)x.classList.toggle("is-top",x.contains(i[u]))},o=new To(St(".laptop",s),{still:jt.still,onShow:a});St(".laptop-screen",s).append(r),e.forEach((u,x)=>u.style.setProperty("--i",x)),a(0),jt.watchers.push(u=>{o.still=u});let l=()=>o.hold(i.findIndex(u=>St("a:focus-visible",u))),c="",h=-1,d=0,f=0;document.addEventListener("pointermove",u=>{let x=`${u.clientX} ${u.clientY}`,p=x!==c;if(c=x,!p||u.pointerType!=="mouse"||!s.contains(u.target))return;let m=e.indexOf(u.target.closest(".key"));if(m!==h&&(h=m,d=u.timeStamp),clearTimeout(f),m>=0&&u.timeStamp-d>220)return o.hold(m);u.target.closest(".pad, .source-groups, .laptop-screen")?o.hold(o.on):l(),m>=0&&(f=setTimeout(()=>o.hold(m),70))},{passive:!0}),s.addEventListener("pointerleave",u=>{u.pointerType==="mouse"&&(h=-1,clearTimeout(f),l())}),t.addEventListener("mousedown",u=>u.preventDefault()),t.addEventListener("click",u=>{let x=e.indexOf(u.target.closest(".key"));clearTimeout(f),x>=0&&o.hold(x,!0)}),i.forEach((u,x)=>{u.addEventListener("focusin",()=>o.hold(x)),u.addEventListener("focusout",()=>o.hold(-1))});let g=()=>{let u=i.findIndex(x=>`#${x.id}`===location.hash);u>=0&&o.hold(u,!0)};addEventListener("hashchange",g),g()}function hy(){let s=ae(".skill-groups > div").map(i=>ae("li",i).map(n=>({name:n.textContent.trim(),skin:i.dataset.skin,ink:i.dataset.ink,li:n}))),t=["18650","21700","18650","26650","18650","21700"],e=[];for(let i=0;i<13;i++)for(let n of s)n[i]&&e.push({...n[i],format:t[e.length%t.length]});return e}function uy(s,t){let e=St(".tank"),i=new Map;for(let c of t){let h=document.createElement("button");h.type="button",h.textContent=c.name,c.li.replaceChildren(h),h.addEventListener("click",()=>{s.start(),s.kick(c.name)}),h.addEventListener("pointerenter",()=>{s.hover=s.cells.find(d=>d.name===c.name)}),h.addEventListener("pointerleave",()=>{s.hover=null}),i.set(c.name,h)}St(".shake").addEventListener("click",()=>{s.start(),s.shake()});let n=null;e.addEventListener("pointerdown",c=>{c.button||(n={x:c.clientX,y:c.clientY,id:c.pointerId,held:!1})}),e.addEventListener("pointermove",c=>{n&&c.pointerId===n.id?(!n.held&&Math.hypot(c.clientX-n.x,c.clientY-n.y)>7&&(n.held=!0,s.grab(n.x,n.y)&&(e.setPointerCapture(c.pointerId),e.classList.add("is-holding"))),n.held&&s.drag(c.clientX,c.clientY)):c.pointerType==="mouse"&&(s.hover=s.pick(c.clientX,c.clientY)?.cell||null)});let r=c=>{!n||c.pointerId!==n.id||(n.held?s.release():c.type==="pointerup"&&s.click(c.clientX,c.clientY),n=null,e.classList.remove("is-holding"))};e.addEventListener("pointerup",r),e.addEventListener("pointercancel",r),e.addEventListener("pointerleave",()=>{n||(s.hover=null)});let a=()=>{!s.started&&e.getBoundingClientRect().top<innerHeight*.72&&s.start()},o=St(".skills"),l=()=>o.offsetHeight-e.offsetTop-e.offsetHeight;Xt.attach(Xt.add({el:o,update:a,soft:c=>[c*.5,l()]}),s)}function dy(s){let t=St(".papers"),e=s.el,i=ae("[data-page]",t),n=i.map(m=>St("a",m).href),r=document.createElement("a");Object.assign(r,{tabIndex:-1,target:"_blank",rel:"noopener",draggable:!1}),e.append(r);let a=!1,o=-1,l=-1,c=0,h=null,d=-1,f=-1,g=()=>{a=getComputedStyle(e).getPropertyValue("--beside").trim()==="1",s.both=!a};g(),addEventListener("resize",g);let u=m=>{s.want=m,c=0},x="";St(".entries",t).addEventListener("pointermove",m=>{let y=`${m.clientX} ${m.clientY}`,T=i.indexOf(m.target.closest("[data-page]"));m.pointerType==="mouse"&&x&&y!==x&&T>=0&&T!==o&&u(o=T),x=y}),St(".entries",t).addEventListener("pointerleave",()=>{o=-1}),addEventListener("scroll",()=>{o=-1},{passive:!0}),i.forEach((m,y)=>m.addEventListener("focusin",()=>u(y))),e.addEventListener("pointermove",m=>{m.pointerType==="mouse"&&s.point(m.clientX,m.clientY)}),e.addEventListener("pointerleave",()=>s.point()),e.addEventListener("click",m=>{let y=s.pick(m.clientX,m.clientY);m.target===e&&y>=0&&u(y)});let p=(m,y)=>{if(a){let A=0;i.forEach((b,v)=>{b.getBoundingClientRect().top<innerHeight*.37&&(A=v)}),A!==l&&(l=A,o<0&&!St(".entries a:focus-visible",t)&&u(A))}let T=a||e.getBoundingClientRect().bottom>innerHeight*.1,w=T?s.want:-1;if(!a&&T&&!jt.still&&s.dealt&&o<0&&(c+=y)>4.4&&u((s.want+1)%i.length),(s.want!==d||w!==f)&&(d=s.want,f=w,r.href=n[d],i.forEach((A,b)=>A.classList.toggle("is-top",b===w))),s.size!==h){h=s.size;for(let A of["left","top","width","height"])r.style[A]=`${h[A].toFixed(1)}px`}};Xt.attach(Xt.add({el:t,update:p,soft:m=>[m*.2,m*.16]}),s)}function fy(){let s=t=>t.textContent.replace(/\s+/g," ").trim();return ae(".hang").map(t=>{let e=t.closest("li"),i={el:t,kind:t.dataset.hang,ink:t.dataset.ink};if(i.kind==="badge"){let[n,...r]=s(St("b",e)).split(", ");i.text={role:n,group:r.join(", "),years:(s(St(".when",e)).match(/\d{4}/g)||[]).join(" to "),name:s(St(".nav-name"))}}return i})}function py(s){let t=St(".more"),e=null;t.addEventListener("pointerdown",n=>{!n.button&&n.target.matches(".hang")&&(e={x:n.clientX,y:n.clientY,id:n.pointerId,el:n.target,held:!1})}),t.addEventListener("pointermove",n=>{e&&n.pointerId===e.id?(!e.held&&Math.hypot(n.clientX-e.x,n.clientY-e.y)>6&&(e.held=!0,s.grab(e.x,e.y)&&(e.el.setPointerCapture(n.pointerId),t.classList.add("is-holding"))),e.held&&s.drag(n.clientX,n.clientY)):n.pointerType==="mouse"&&s.brush(n.clientX,n.clientY,n.timeStamp)});let i=n=>{!e||n.pointerId!==e.id||(e.held?s.release():n.type==="pointerup"&&s.knock(n.clientX,n.clientY),e=null,t.classList.remove("is-holding"))};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("pointerleave",()=>{s.last=null});for(let n of ae(".hung li > div"))n.addEventListener("pointerenter",r=>{r.pointerType==="mouse"&&s.nudge(St(".hang",n.parentElement))});Xt.attach(Xt.add({el:t,soft:n=>[n*.2,n*.16]}),s)}function my(){let s=St(".sheet"),t=St('.brief [role="status"]'),e=St(".brief-tools"),i=ae(".roles button"),n=new Mo({layer:St("#crew"),sheet:s,status:t,tools:e,reduced:()=>jt.still}),r=!1,a=(c,h)=>{r=!0,i.forEach(d=>d.setAttribute("aria-pressed",String(d.dataset.role===c))),h&&s.getBoundingClientRect().top>innerHeight*.6&&s.scrollIntoView({block:"start",behavior:jt.still?"auto":"smooth"}),setTimeout(()=>n.build(c),h&&innerWidth<900&&!jt.still?620:0)};i.forEach(c=>{c.setAttribute("aria-pressed","false"),c.addEventListener("click",()=>a(c.dataset.role,innerWidth<900))});let o=fr.get("for"),l=i.some(c=>c.dataset.role===o)?o:"perception";n.lay(l),new IntersectionObserver((c,h)=>{c.some(d=>d.isIntersecting)&&(h.disconnect(),r||a(l,!1))},{rootMargin:"-20% 0px -35%"}).observe(s),e.addEventListener("click",async c=>{let h=c.target.closest("button")?.dataset.act;h==="print"&&(document.body.classList.add("print-brief"),ae(".src",s).forEach(d=>{d.dataset.was=d.getAttribute("href"),d.href=new URL(d.dataset.was,yc()).href}),print()),h==="copy"&&Xd(c.target,await qd(ed(s))?"Copied":"Copying is blocked here")}),addEventListener("afterprint",()=>{document.body.classList.remove("print-brief"),ae(".src[data-was]",s).forEach(c=>c.setAttribute("href",c.dataset.was))})}async function qd(s){try{return await navigator.clipboard.writeText(s),!0}catch{}let t=document.createElement("textarea");t.value=s,t.style.cssText="position:fixed;opacity:0",document.body.append(t),t.select();let e=!1;try{e=document.execCommand("copy")}catch{}return t.remove(),e}function Xd(s,t){s.dataset.was||=s.textContent,s.textContent=t,clearTimeout(s.timer),s.timer=setTimeout(()=>{s.textContent=s.dataset.was},1800)}function Vd(s){let t=St(".motion"),e=()=>{t.textContent=jt.still?"Resume motion":"Pause motion",t.setAttribute("aria-pressed",String(jt.still))};t.addEventListener("click",()=>{jt.set(!jt.still),Go.set("motion",jt.still?"off":"on"),e()}),e(),St(".replay")?.addEventListener("click",()=>{scrollTo({top:0,behavior:"instant"}),jt.still&&(jt.set(!1),e()),setTimeout(()=>Wd(s),120)})}var Hc=()=>new Promise(s=>setTimeout(s,24)),gy=()=>Promise.race([Promise.all(['400 40px "Schibsted Grotesk"','700 40px "Schibsted Grotesk"'].map(s=>document.fonts.load(s))),new Promise(s=>setTimeout(s,2500))]);async function vy(s,t){let e={lite:ys},i=null,n=async()=>{let o=new ko(Xt.gl,{lite:ys,small:/-s\.webp/.test(St(".hero-photo img").currentSrc)});return o.foot=Xc(),o.setSize(Xt.w,Xt.h,Xt.ratio),await o.warm(),o},r=[[".hero",async()=>{i=n(),s.hero(await i)}],[".research",async()=>{let o=new So(Xt.gl,e);await Hc(),await o.prepare(Hc),await o.warm(),s.research(o)}],[".experience",async()=>{let o=await new Lo(Xt.gl,e).prepare();await o.warm(),s.experience(o)}],[".projects",xy],[".skills",async()=>{let o=hy();await document.fonts.load('800 90px "Schibsted Grotesk"').catch(()=>{});let l=await new Co(Xt.gl,o,St(".tank"),{lite:ys,reduced:jt.still}).prepare();jt.watchers.push(c=>{l.reduced=c}),await l.warm(),uy(l,o)}],[".papers",async()=>{let o=await new Ro(Xt.gl,St(".pile"),ae("[data-page]").map(l=>l.dataset.page),{reduced:jt.still}).prepare();jt.watchers.push(l=>{o.reduced=l}),await o.warm(),dy(o)}],[".more",async()=>{let o=await new Io(Xt.gl,fy(),{reduced:jt.still}).prepare();jt.watchers.push(l=>{o.reduced=l,l&&o.settle()}),await o.warm(),py(o)}]];if(t){r.shift();let o=null,l=h=>{o||s.hero(o=h)},c=i=n();try{await Wd(c,l),l(await c)}catch(h){console.error(h),pr();return}}let a=o=>{let l=St(o).getBoundingClientRect();return l.top>innerHeight?l.top:l.bottom<0?-l.bottom*2:0};for(;r.length&&!ti.classList.contains("no-gl");){r.sort((c,h)=>a(c[0])-a(h[0])),await Hc();let[o,l]=r.shift();try{await l()}catch(c){if(console.error(c),o===".hero"){pr();return}if(o===".projects")for(let h of ae(".is-live"))h.classList.replace("is-live","is-plain");(o===".more"||o===".papers")&&St(o).classList.add("is-plain")}}ti.dataset.ready="all",Xt.settled=!0,(await i).drive().catch(console.error)}async function xy(){let s=Math.min(devicePixelRatio||1,2),t=await new wo().prepare(),e=new ar(St(".table"),Tc,t,{reduced:jt.still,pixelRatio:s}),i=new ar(St(".contact .wrap"),Tc,t,{reduced:jt.still,pixelRatio:s,light:"evening"}),n=[e,i];jt.watchers.push(r=>n.forEach(a=>{a.reduced=r})),fr.has("debug")&&(window.tables=n),Xt.ticks.push(r=>n.forEach(a=>a.update(r))),addEventListener("scroll",()=>n.forEach(r=>r.scrolled(Vo)),{passive:!0}),addEventListener("resize",()=>n.forEach(r=>r.resize())),n.forEach(r=>r.scrolled(Vo))}function pr(){let s=ae("main > section").find(e=>e.getBoundingClientRect().bottom>innerHeight*.5),t=scrollY>40;ti.classList.add("no-gl"),ti.classList.remove("gl","will-build","is-building");for(let e of["has-scene","is-live","is-lit","is-flipped","is-off","is-seen"])ae(`.${e}`).forEach(i=>i.classList.remove(e));for(let e of ae(".hero-copy, .turn-body, .turn-front, .turn-back, .turn-label"))e.removeAttribute("style");for(let e of ae(".turn-edge, .turn-body canvas"))e.remove();dispatchEvent(new Event("resize"));for(let e of ae(".project[tabindex]"))e.removeAttribute("tabindex"),e.removeAttribute("aria-label");St(".replay")?.remove(),t&&s?.scrollIntoView()}var yy=()=>new Promise(s=>{requestAnimationFrame(()=>setTimeout(s,250));try{new PerformanceObserver(s).observe({type:"paint",buffered:!0})}catch{}});async function _y(){clearTimeout(window.introTimer),ey();for(let l of ae("a[target]"))l.setAttribute("aria-describedby","new-tab");sy();try{cy()}catch(l){console.error(l),St(".source").classList.remove("has-pad"),St(".laptop").classList.add("is-awake"),St(".pad").hidden=!0}if(my(),St(".copy-mail")?.addEventListener("click",async l=>{let c=l.currentTarget;Xd(c,await qd("manognya.l2003@gmail.com")?"Copied":"Please copy it by hand")}),await yy(),fr.get("gl")==="0"||Bd()||!Zu(fr.get("gl")==="1")){pr(),Vd(),kd();return}ti.classList.add("gl");for(let l of ae(".table, .contact .wrap"))l.classList.add("is-live");Hd()&&document.getElementById(location.hash.slice(1))?.scrollIntoView();let s=ti.classList.contains("will-build")&&scrollY<40;s||ti.classList.remove("will-build"),await gy(),Xt=new xo(St("#gl"),{lite:ys}),Xt.resize();let t=l=>l();Xt.onLost=()=>t(pr);let e=()=>{_s?setTimeout(e,400):Xt.running&&Bd()&&(Xt.running=!1,t(pr))};addEventListener("resize",e),jt.watchers.push(l=>{Xt.paused=l}),Xt.paused=jt.still;let i,n=new Promise(l=>{i=l}),r=ny(),a={hero:l=>{r(l),i(l)},research:ry(),experience:ly()},o=()=>{if(ti.classList.contains("gl"))for(let l of Wo)l()};o(),addEventListener("resize",o),document.fonts.ready.then(o),t=kd(),iy(),Vd(n),Xt.start(),fr.has("debug")&&(window.stage=Xt),await vy(a,s)}_y();})();
