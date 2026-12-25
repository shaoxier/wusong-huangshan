(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=1e3,t=1001,n=1002,r=1003,i=1004,a=1005,o=1006,s=1007,c=1008,l=1009,u=1010,d=1011,f=1012,p=1013,m=1014,h=1015,g=1016,_=1017,v=1018,y=1020,b=35902,x=35899,S=1021,C=1022,w=1023,T=1026,E=1027,D=1028,O=1029,k=1030,A=1031,ee=1033,j=33776,te=33777,M=33778,ne=33779,N=35840,re=35841,ie=35842,ae=35843,oe=36196,se=37492,ce=37496,le=37488,ue=37489,de=37490,fe=37491,pe=37808,me=37809,he=37810,ge=37811,_e=37812,ve=37813,ye=37814,be=37815,xe=37816,Se=37817,Ce=37818,we=37819,Te=37820,Ee=37821,De=36492,Oe=36494,ke=36495,Ae=36283,je=36284,Me=36285,Ne=36286,Pe=2300,Fe=2301,P=2302,Ie=2303,Le=2400,Re=2401,F=2402,ze=3200,Be=`srgb`,I=`srgb-linear`,Ve=`linear`,He=`srgb`,Ue=7680,We=35044,Ge=35048,Ke=2e3;function qe(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Je(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ye(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Xe(){let e=Ye(`canvas`);return e.style.display=`block`,e}var Ze={};function Qe(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function $e(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function et(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function tt(...e){e=$e(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function nt(...e){let t=e.join(` `);t in Ze||(Ze[t]=!0,et(...e))}function rt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var it={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},at=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},ot=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),st=1234567,ct=Math.PI/180,lt=180/Math.PI;function ut(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(ot[e&255]+ot[e>>8&255]+ot[e>>16&255]+ot[e>>24&255]+`-`+ot[t&255]+ot[t>>8&255]+`-`+ot[t>>16&15|64]+ot[t>>24&255]+`-`+ot[n&63|128]+ot[n>>8&255]+`-`+ot[n>>16&255]+ot[n>>24&255]+ot[r&255]+ot[r>>8&255]+ot[r>>16&255]+ot[r>>24&255]).toLowerCase()}function dt(e,t,n){return Math.max(t,Math.min(n,e))}function ft(e,t){return(e%t+t)%t}function pt(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)}function mt(e,t,n){return e===t?0:(n-e)/(t-e)}function ht(e,t,n){return(1-n)*e+n*t}function gt(e,t,n,r){return ht(e,t,1-Math.exp(-n*r))}function _t(e,t=1){return t-Math.abs(ft(e,t*2)-t)}function vt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*(3-2*e))}function yt(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t),e*e*e*(e*(e*6-15)+10))}function bt(e,t){return e+Math.floor(Math.random()*(t-e+1))}function xt(e,t){return e+Math.random()*(t-e)}function St(e){return e*(.5-Math.random())}function Ct(e){e!==void 0&&(st=e);let t=st+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function wt(e){return e*ct}function Tt(e){return e*lt}function Et(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e}function Dt(e){return 2**Math.ceil(Math.log(e)/Math.LN2)}function Ot(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function kt(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:et(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}}function At(e){switch(e.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function jt(e,t){if(t.constructor===Float32Array)return e;let n=At(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Mt(e,t){if(t.constructor===Float32Array)return e;let n=At(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var L={DEG2RAD:ct,RAD2DEG:lt,generateUUID:ut,clamp:dt,euclideanModulo:ft,mapLinear:pt,inverseLerp:mt,lerp:ht,damp:gt,pingpong:_t,smoothstep:vt,smootherstep:yt,randInt:bt,randFloat:xt,randFloatSpread:St,seededRandom:Ct,degToRad:wt,radToDeg:Tt,isPowerOfTwo:Et,ceilPowerOfTwo:Dt,floorPowerOfTwo:Ot,setQuaternionFromProperEuler:kt,normalize:Mt,denormalize:jt},R=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Nt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:et(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(dt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},z=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ft.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ft.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Pt.copy(this).projectOnVector(e),this.sub(Pt)}reflect(e){return this.sub(Pt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(dt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pt=new z,Ft=new Nt,It=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return nt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Lt.makeScale(e,t)),this}rotate(e){return nt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Lt.makeRotation(-e)),this}translate(e,t){return nt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Lt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Lt=new It,Rt=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zt=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Bt(){let e={enabled:!0,workingColorSpace:I,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Ht(e.r),e.g=Ht(e.g),e.b=Ht(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Ut(e.r),e.g=Ut(e.g),e.b=Ut(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Ve:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[I]:{primaries:t,whitePoint:r,transfer:Ve,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Be},outputColorSpaceConfig:{drawingBufferColorSpace:Be}},[Be]:{primaries:t,whitePoint:r,transfer:He,toXYZ:Rt,fromXYZ:zt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Be}}}),e}var Vt=Bt();function Ht(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Ut(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Wt,Gt=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Wt===void 0&&(Wt=Ye(`canvas`)),Wt.width=e.width,Wt.height=e.height;let t=Wt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Wt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ye(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Ht(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Ht(t[e]/255)*255):t[e]=Ht(t[e]);return{data:t,width:e.width,height:e.height}}return et(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Kt=0,qt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kt++}),this.uuid=ut(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Jt(r[t].image)):e.push(Jt(r[t]))}else e=Jt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Jt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Gt.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(et(`Texture: Unable to serialize Texture.`),{})}var Yt=0,Xt=new z,Zt=class r extends at{constructor(e=r.DEFAULT_IMAGE,n=r.DEFAULT_MAPPING,i=t,a=t,s=o,u=c,d=w,f=l,p=r.DEFAULT_ANISOTROPY,m=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Yt++}),this.uuid=ut(),this.name=``,this.source=new qt(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=a,this.magFilter=s,this.minFilter=u,this.anisotropy=p,this.format=d,this.internalFormat=null,this.type=f,this.offset=new R(0,0),this.repeat=new R(1,1),this.center=new R(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=m,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Xt).x}get height(){return this.source.getSize(Xt).y}get depth(){return this.source.getSize(Xt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){et(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?et(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(r){if(this.mapping!==300)return r;if(r.applyMatrix3(this.matrix),r.x<0||r.x>1)switch(this.wrapS){case e:r.x-=Math.floor(r.x);break;case t:r.x=r.x<0?0:1;break;case n:Math.abs(Math.floor(r.x)%2)===1?r.x=Math.ceil(r.x)-r.x:r.x-=Math.floor(r.x)}if(r.y<0||r.y>1)switch(this.wrapT){case e:r.y-=Math.floor(r.y);break;case t:r.y=r.y<0?0:1;break;case n:Math.abs(Math.floor(r.y)%2)===1?r.y=Math.ceil(r.y)-r.y:r.y-=Math.floor(r.y)}return this.flipY&&(r.y=1-r.y),r}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Zt.DEFAULT_IMAGE=null,Zt.DEFAULT_MAPPING=300,Zt.DEFAULT_ANISOTROPY=1;var Qt=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=dt(this.x,e.x,t.x),this.y=dt(this.y,e.y,t.y),this.z=dt(this.z,e.z,t.z),this.w=dt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=dt(this.x,e,t),this.y=dt(this.y,e,t),this.z=dt(this.z,e,t),this.w=dt(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(dt(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$t=class extends at{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:o,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Qt(0,0,e,t),this.scissorTest=!1,this.viewport=new Qt(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Zt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:o,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new qt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},en=class extends $t{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},tn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},nn=class extends Zt{constructor(e=null,n=1,i=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:a},this.magFilter=r,this.minFilter=r,this.wrapR=t,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},rn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/an.setFromMatrixColumn(e,0).length(),i=1/an.setFromMatrixColumn(e,1).length(),a=1/an.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(sn,e,cn)}lookAt(e,t,n){let r=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ln.crossVectors(n,dn),ln.lengthSq()===0&&(Math.abs(n.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ln.crossVectors(n,dn)),ln.normalize(),un.crossVectors(dn,ln),r[0]=ln.x,r[4]=un.x,r[8]=dn.x,r[1]=ln.y,r[5]=un.y,r[9]=dn.y,r[2]=ln.z,r[6]=un.z,r[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],ee=r[10],j=r[14],te=r[3],M=r[7],ne=r[11],N=r[15];return i[0]=a*x+o*T+s*k+c*te,i[4]=a*S+o*E+s*A+c*M,i[8]=a*C+o*D+s*ee+c*ne,i[12]=a*w+o*O+s*j+c*N,i[1]=l*x+u*T+d*k+f*te,i[5]=l*S+u*E+d*A+f*M,i[9]=l*C+u*D+d*ee+f*ne,i[13]=l*w+u*O+d*j+f*N,i[2]=p*x+m*T+h*k+g*te,i[6]=p*S+m*E+h*A+g*M,i[10]=p*C+m*D+h*ee+g*ne,i[14]=p*w+m*O+h*j+g*N,i[3]=_*x+v*T+y*k+b*te,i[7]=_*S+v*E+y*A+b*M,i[11]=_*C+v*D+y*ee+b*ne,i[15]=_*w+v*O+y*j+b*N,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=an.set(r[0],r[1],r[2]).length(),o=an.set(r[4],r[5],r[6]).length(),s=an.set(r[8],r[9],r[10]).length();i<0&&(a=-a),on.copy(this);let c=1/a,l=1/o,u=1/s;return on.elements[0]*=c,on.elements[1]*=c,on.elements[2]*=c,on.elements[4]*=l,on.elements[5]*=l,on.elements[6]*=l,on.elements[8]*=u,on.elements[9]*=u,on.elements[10]*=u,t.setFromRotationMatrix(on),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Ke,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},an=new z,on=new rn,sn=new z(0,0,0),cn=new z(1,1,1),ln=new z,un=new z,dn=new z,fn=new rn,pn=new Nt,mn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(dt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-dt(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(dt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-dt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(dt(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-dt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:et(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return fn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(fn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return pn.setFromEuler(this),this.setFromQuaternion(pn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mn.DEFAULT_ORDER=`XYZ`;var hn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},gn=0,_n=new z,vn=new Nt,yn=new rn,bn=new z,xn=new z,Sn=new z,Cn=new Nt,wn=new z(1,0,0),Tn=new z(0,1,0),En=new z(0,0,1),Dn={type:`added`},On={type:`removed`},kn={type:`childadded`,child:null},An={type:`childremoved`,child:null},jn=class e extends at{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gn++}),this.uuid=ut(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new z,n=new mn,r=new Nt,i=new z(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new rn},normalMatrix:{value:new It}}),this.matrix=new rn,this.matrixWorld=new rn,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.multiply(vn),this}rotateOnWorldAxis(e,t){return vn.setFromAxisAngle(e,t),this.quaternion.premultiply(vn),this}rotateX(e){return this.rotateOnAxis(wn,e)}rotateY(e){return this.rotateOnAxis(Tn,e)}rotateZ(e){return this.rotateOnAxis(En,e)}translateOnAxis(e,t){return _n.copy(e).applyQuaternion(this.quaternion),this.position.add(_n.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(wn,e)}translateY(e){return this.translateOnAxis(Tn,e)}translateZ(e){return this.translateOnAxis(En,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bn.copy(e):bn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),xn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yn.lookAt(xn,bn,this.up):yn.lookAt(bn,xn,this.up),this.quaternion.setFromRotationMatrix(yn),r&&(yn.extractRotation(r.matrixWorld),vn.setFromRotationMatrix(yn),this.quaternion.premultiply(vn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(tt(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null):tt(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(On),An.child=e,this.dispatchEvent(An),An.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yn.multiply(e.parent.matrixWorld)),e.applyMatrix4(yn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Dn),kn.child=e,this.dispatchEvent(kn),kn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,e,Sn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xn,Cn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};jn.DEFAULT_UP=new z(0,1,0),jn.DEFAULT_MATRIX_AUTO_UPDATE=!0,jn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Mn=class extends jn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Nn={type:`move`},Pn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Mn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Fn={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},In={h:0,s:0,l:0},Ln={h:0,s:0,l:0};function Rn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var B=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Be){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Vt.workingColorSpace){if(e=ft(e,1),t=dt(t,0,1),n=dt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Rn(i,r,e+1/3),this.g=Rn(i,r,e),this.b=Rn(i,r,e-1/3)}return Vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Be){function n(t){t!==void 0&&parseFloat(t)<1&&et(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:et(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);et(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Be){let n=Fn[e.toLowerCase()];return n===void 0?et(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ht(e.r),this.g=Ht(e.g),this.b=Ht(e.b),this}copyLinearToSRGB(e){return this.r=Ut(e.r),this.g=Ut(e.g),this.b=Ut(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Be){return Vt.workingToColorSpace(zn.copy(this),e),Math.round(dt(zn.r*255,0,255))*65536+Math.round(dt(zn.g*255,0,255))*256+Math.round(dt(zn.b*255,0,255))}getHexString(e=Be){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Vt.workingColorSpace){Vt.workingToColorSpace(zn.copy(this),t);let n=zn.r,r=zn.g,i=zn.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Vt.workingColorSpace){return Vt.workingToColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=Be){Vt.workingToColorSpace(zn.copy(this),e);let t=zn.r,n=zn.g,r=zn.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(In),this.setHSL(In.h+e,In.s+t,In.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(In),e.getHSL(Ln);let n=ht(In.h,Ln.h,t),r=ht(In.s,Ln.s,t),i=ht(In.l,Ln.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},zn=new B;B.NAMES=Fn;var Bn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new B(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vn=class extends jn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mn,this.environmentIntensity=1,this.environmentRotation=new mn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},Hn=new z,Un=new z,Wn=new z,Gn=new z,Kn=new z,qn=new z,Jn=new z,Yn=new z,Xn=new z,Zn=new z,Qn=new Qt,$n=new Qt,er=new Qt,tr=class e{constructor(e=new z,t=new z,n=new z){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Hn.subVectors(e,t),r.cross(Hn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){Hn.subVectors(r,t),Un.subVectors(n,t),Wn.subVectors(e,t);let a=Hn.dot(Hn),o=Hn.dot(Un),s=Hn.dot(Wn),c=Un.dot(Un),l=Un.dot(Wn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Gn)!==null&&Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Gn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Gn.x),s.addScaledVector(a,Gn.y),s.addScaledVector(o,Gn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Qn.setScalar(0),$n.setScalar(0),er.setScalar(0),Qn.fromBufferAttribute(e,t),$n.fromBufferAttribute(e,n),er.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Qn,i.x),a.addScaledVector($n,i.y),a.addScaledVector(er,i.z),a}static isFrontFacing(e,t,n,r){return Hn.subVectors(n,t),Un.subVectors(e,t),Hn.cross(Un).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),Un.subVectors(this.a,this.b),Hn.cross(Un).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Kn.subVectors(r,n),qn.subVectors(i,n),Yn.subVectors(e,n);let s=Kn.dot(Yn),c=qn.dot(Yn);if(s<=0&&c<=0)return t.copy(n);Xn.subVectors(e,r);let l=Kn.dot(Xn),u=qn.dot(Xn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Kn,a);Zn.subVectors(e,i);let f=Kn.dot(Zn),p=qn.dot(Zn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(qn,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Jn.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Jn,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Kn,a).addScaledVector(qn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},nr=class{constructor(e=new z(1/0,1/0,1/0),t=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(ir.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(ir.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=ir.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,ir):ir.fromBufferAttribute(r,t),ir.applyMatrix4(e.matrixWorld),this.expandByPoint(ir);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ar.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ar.copy(e.boundingBox)),ar.applyMatrix4(e.matrixWorld),this.union(ar)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ir),ir.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(fr),pr.subVectors(this.max,fr),or.subVectors(e.a,fr),sr.subVectors(e.b,fr),cr.subVectors(e.c,fr),lr.subVectors(sr,or),ur.subVectors(cr,sr),dr.subVectors(or,cr);let t=[0,-lr.z,lr.y,0,-ur.z,ur.y,0,-dr.z,dr.y,lr.z,0,-lr.x,ur.z,0,-ur.x,dr.z,0,-dr.x,-lr.y,lr.x,0,-ur.y,ur.x,0,-dr.y,dr.x,0];return!gr(t,or,sr,cr,pr)||(t=[1,0,0,0,1,0,0,0,1],!gr(t,or,sr,cr,pr))?!1:(mr.crossVectors(lr,ur),t=[mr.x,mr.y,mr.z],gr(t,or,sr,cr,pr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ir).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ir).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new z,new z,new z,new z,new z,new z,new z,new z],ir=new z,ar=new nr,or=new z,sr=new z,cr=new z,lr=new z,ur=new z,dr=new z,fr=new z,pr=new z,mr=new z,hr=new z;function gr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){hr.fromArray(e,a);let o=i.x*Math.abs(hr.x)+i.y*Math.abs(hr.y)+i.z*Math.abs(hr.z),s=t.dot(hr),c=n.dot(hr),l=r.dot(hr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var _r=new z,vr=new R,yr=0,br=class extends at{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=We,this.updateRanges=[],this.gpuType=h,this.version=0,this._normalizationScale=e===void 0?void 0:At(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)vr.fromBufferAttribute(this,t),vr.applyMatrix3(e),this.setXY(t,vr.x,vr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix3(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyMatrix4(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.applyNormalMatrix(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)_r.fromBufferAttribute(this,t),_r.transformDirection(e),this.setXYZ(t,_r.x,_r.y,_r.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.array):Math.round(e*t)}},xr=class extends br{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Sr=class extends br{constructor(e,t,n){super(new Uint32Array(e),t,n)}},V=class extends br{constructor(e,t,n){super(new Float32Array(e),t,n)}},Cr=new nr,wr=new z,Tr=new z,Er=class{constructor(e=new z,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Cr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wr.subVectors(e,this.center);let t=wr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Tr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wr.copy(e.center).add(Tr)),this.expandByPoint(wr.copy(e.center).sub(Tr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Dr=0,Or=new rn,kr=new jn,Ar=new z,jr=new nr,Mr=new nr,Nr=new z,Pr=class e extends at{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Dr++}),this.uuid=ut(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(qe(e)?Sr:xr)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new It().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Or.makeRotationFromQuaternion(e),this.applyMatrix4(Or),this}rotateX(e){return Or.makeRotationX(e),this.applyMatrix4(Or),this}rotateY(e){return Or.makeRotationY(e),this.applyMatrix4(Or),this}rotateZ(e){return Or.makeRotationZ(e),this.applyMatrix4(Or),this}translate(e,t,n){return Or.makeTranslation(e,t,n),this.applyMatrix4(Or),this}scale(e,t,n){return Or.makeScale(e,t,n),this.applyMatrix4(Or),this}lookAt(e){return kr.lookAt(e),kr.updateMatrix(),this.applyMatrix4(kr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ar).negate(),this.translate(Ar.x,Ar.y,Ar.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new V(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&et(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new nr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tt(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];jr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(this.boundingBox.min,jr.min),this.boundingBox.expandByPoint(Nr),Nr.addVectors(this.boundingBox.max,jr.max),this.boundingBox.expandByPoint(Nr)):(this.boundingBox.expandByPoint(jr.min),this.boundingBox.expandByPoint(jr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&tt(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)tt(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new z,1/0);else if(e){let n=this.boundingSphere.center;if(jr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Mr.setFromBufferAttribute(n),this.morphTargetsRelative?(Nr.addVectors(jr.min,Mr.min),jr.expandByPoint(Nr),Nr.addVectors(jr.max,Mr.max),jr.expandByPoint(Nr)):(jr.expandByPoint(Mr.min),jr.expandByPoint(Mr.max))}jr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Nr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Nr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Nr.fromBufferAttribute(a,t),o&&(Ar.fromBufferAttribute(e,t),Nr.add(Ar)),r=Math.max(r,n.distanceToSquared(Nr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&tt(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){tt(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new br(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new z,s[e]=new z;let l=new z,u=new z,d=new z,f=new R,p=new R,m=new R,h=new z,g=new z;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new z,b=new z,x=new z,S=new z;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new br(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new z,i=new z,a=new z,o=new z,s=new z,c=new z,l=new z,u=new z;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Nr.fromBufferAttribute(e,t),Nr.normalize(),e.setXYZ(t,Nr.x,Nr.y,Nr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new br(a,r,i)}if(this.index===null)return et(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=i[e],o=t(a,r);n.setAttribute(e,o)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=o[e],a=t(n,r);i.push(a)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Fr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=We,this.updateRanges=[],this.version=0,this.uuid=ut()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=Ir(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function Ir(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=ut()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var Lr=new z,Rr=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:At(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyMatrix4(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.applyNormalMatrix(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Lr.fromBufferAttribute(this,t),Lr.transformDirection(e),this.setXYZ(t,Lr.x,Lr.y,Lr.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){Qe(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new br(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Qe(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?jt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Mt(e,this.data.array):Math.round(e*t)}},zr=new z,Br=new z,Vr=new It,Hr=class{constructor(e=new z(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=zr.subVectors(n,t).cross(Br.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(zr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Vr.getNormalMatrix(e),r=this.coplanarPoint(zr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Ur=0,Wr=class extends at{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ur++}),this.uuid=ut(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new B(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ue,this.stencilZFail=Ue,this.stencilZPass=Ue,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){et(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?et(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new B().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Hr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new R().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new R().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Gr=class extends Wr{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kr,qr=new z,Jr=new z,Yr=new z,Xr=new R,Zr=new R,Qr=new rn,$r=new z,ei=new z,ti=new z,ni=new R,ri=new R,ii=new R,ai=class extends jn{constructor(e=new Gr){if(super(),this.isSprite=!0,this.type=`Sprite`,Kr===void 0){Kr=new Pr;let e=new Fr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);Kr.setIndex([0,1,2,0,2,3]),Kr.setAttribute(`position`,new Rr(e,3,0,!1)),Kr.setAttribute(`uv`,new Rr(e,2,3,!1))}this.geometry=Kr,this.material=e,this.center=new R(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&tt(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Jr.setFromMatrixScale(this.matrixWorld),Qr.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Yr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Jr.multiplyScalar(-Yr.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;oi($r.set(-.5,-.5,0),Yr,a,Jr,r,i),oi(ei.set(.5,-.5,0),Yr,a,Jr,r,i),oi(ti.set(.5,.5,0),Yr,a,Jr,r,i),ni.set(0,0),ri.set(1,0),ii.set(1,1);let o=e.ray.intersectTriangle($r,ei,ti,!1,qr);if(o===null&&(oi(ei.set(-.5,.5,0),Yr,a,Jr,r,i),ri.set(0,1),o=e.ray.intersectTriangle($r,ti,ei,!1,qr),o===null))return;let s=e.ray.origin.distanceTo(qr);s<e.near||s>e.far||t.push({distance:s,point:qr.clone(),uv:tr.getInterpolation(qr,$r,ei,ti,ni,ri,ii,new R),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t}};function oi(e,t,n,r,i,a){Xr.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Zr.copy(Xr):(Zr.x=a*Xr.x-i*Xr.y,Zr.y=i*Xr.x+a*Xr.y),e.copy(t),e.x+=Zr.x,e.y+=Zr.y,e.applyMatrix4(Qr)}var si=new z,ci=new z,li=new z,ui=new z,di=class{constructor(e=new z,t=new z(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,si)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=si.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(si.copy(this.origin).addScaledVector(this.direction,t),si.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ci.copy(e).add(t).multiplyScalar(.5),li.copy(t).sub(e).normalize(),ui.copy(this.origin).sub(ci);let i=e.distanceTo(t)*.5,a=-this.direction.dot(li),o=ui.dot(this.direction),s=-ui.dot(li),c=ui.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(ci).addScaledVector(li,d),f}intersectSphere(e,t){if(e.radius<0)return null;si.subVectors(e.center,this.origin);let n=si.dot(this.direction),r=si.dot(si)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,si)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,ee,j,te;if(y>=b&&y>=x?(w=s,D=u,A=p,te=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,ee=_,j=v):(S=l,C=c,T=f,E=d,O=h,k=m,ee=v,j=_)):b>=x?(w=c,D=d,A=m,te=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,ee=v,j=g):(S=s,C=l,T=u,E=f,O=p,k=h,ee=g,j=v)):(w=l,D=f,A=h,te=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,ee=g,j=_):(S=c,C=s,T=d,E=u,O=m,k=p,ee=_,j=g)),w===0)return null;let M=S/w,ne=C/w,N=1/w,re=T-M*D,ie=E-ne*D,ae=O-M*A,oe=k-ne*A,se=ee-M*te,ce=j-ne*te,le=se*oe-ce*ae,ue=re*ce-ie*se,de=ae*ie-oe*re;if(r){if(le<0||ue<0||de<0)return null}else if((le<0||ue<0||de<0)&&(le>0||ue>0||de>0))return null;let fe=le+ue+de;if(fe===0)return null;let pe=N*(le*D+ue*A+de*te);return(fe>0?pe<0:pe>0)?null:this.at(pe/fe,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},fi=class extends Wr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},pi=new rn,mi=new di,hi=new Er,gi=new z,_i=new z,vi=new z,yi=new z,bi=new z,xi=new z,Si=new z,Ci=new z,H=class extends jn{constructor(e=new Pr,t=new fi){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){xi.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(bi.fromBufferAttribute(s,e),a?xi.addScaledVector(bi,r):xi.addScaledVector(bi.sub(t),r))}t.add(xi)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hi.copy(n.boundingSphere),hi.applyMatrix4(i),mi.copy(e.ray).recast(e.near),hi.containsPoint(mi.origin)===!1&&(mi.intersectSphere(hi,gi)===null||mi.origin.distanceToSquared(gi)>(e.far-e.near)**2)||(pi.copy(i).invert(),mi.copy(e.ray).applyMatrix4(pi),(n.boundingBox===null||mi.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,mi)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Ti(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Ti(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Ti(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Ti(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function wi(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ci.copy(s),Ci.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ci);return l<n.near||l>n.far?null:{distance:l,point:Ci.clone(),object:e}}function Ti(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,_i),e.getVertexPosition(c,vi),e.getVertexPosition(l,yi);let u=wi(e,t,n,r,_i,vi,yi,Si);if(u){let e=new z;tr.getBarycoord(Si,_i,vi,yi,e),i&&(u.uv=tr.getInterpolatedAttribute(i,s,c,l,e,new R)),a&&(u.uv1=tr.getInterpolatedAttribute(a,s,c,l,e,new R)),o&&(u.normal=tr.getInterpolatedAttribute(o,s,c,l,e,new z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new z,materialIndex:0};tr.getNormal(_i,vi,yi,t.normal),u.face=t,u.barycoord=e}return u}var Ei=class extends Zt{constructor(e=null,t=1,n=1,i,a,o,s,c,l=r,u=r,d,f){super(null,o,s,c,l,u,i,a,d,f),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Di=class extends br{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Oi=new rn,ki=new rn,Ai=[],ji=new nr,Mi=new rn,Ni=new H,Pi=new Er,Fi=class extends H{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Di(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,Mi)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new nr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),ji.copy(e.boundingBox).applyMatrix4(Oi),this.boundingBox.union(ji)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Er),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Oi),Pi.copy(e.boundingSphere).applyMatrix4(Oi),this.boundingSphere.union(Pi)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(Ni.geometry=this.geometry,Ni.material=this.material,Ni.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Pi.copy(this.boundingSphere),Pi.applyMatrix4(n),e.ray.intersectsSphere(Pi)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Oi),ki.multiplyMatrices(n,Oi),Ni.matrixWorld=ki,Ni.raycast(e,Ai);for(let e=0,n=Ai.length;e<n;e++){let n=Ai[e];n.instanceId=i,n.object=this,t.push(n)}Ai.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Di(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Ei(new Float32Array(r*this.count),r,this.count,D,h));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ii=new Er,Li=new R(.5,.5),Ri=new z,zi=class{constructor(e=new Hr,t=new Hr,n=new Hr,r=new Hr,i=new Hr,a=new Hr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ke,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(e){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476+Li.distanceTo(e.center),Ii.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ri.x=r.normal.x>0?e.max.x:e.min.x,Ri.y=r.normal.y>0?e.max.y:e.min.y,Ri.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ri)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bi=new rn,Vi=class e{constructor(){this.coordinateSystem=Ke,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Bi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new zi),n[e].setFromProjectionMatrix(Bi,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new zi),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},Hi=class extends Wr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new B(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ui=new rn,Wi=new di,Gi=new Er,Ki=new z,qi=class extends jn{constructor(e=new Pr,t=new Hi){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Gi.copy(n.boundingSphere),Gi.applyMatrix4(r),Gi.radius+=i,e.ray.intersectsSphere(Gi)===!1)return;Ui.copy(r).invert(),Wi.copy(e.ray).applyMatrix4(Ui);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);Ki.fromBufferAttribute(l,n),Ji(Ki,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)Ki.fromBufferAttribute(l,a),Ji(Ki,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function Ji(e,t,n,r,i,a,o){let s=Wi.distanceSqToPoint(e);if(s<n){let n=new z;Wi.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Yi=class extends Zt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Xi=class extends Zt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Zi=class extends Zt{constructor(e,t,n=m,i,a,o,s=r,c=r,l,u=T,d=1){if(u!==1026&&u!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:d},i,a,o,s,c,u,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new qt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Qi=class extends Zi{constructor(e,t=m,n=301,i,a,o=r,s=r,c,l=T){let u={width:e,height:e,depth:1},d=[u,u,u,u,u,u];super(e,e,t,n,i,a,o,s,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},$i=class extends Zt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},ea=class e extends Pr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new V(c,3)),this.setAttribute(`normal`,new V(l,3)),this.setAttribute(`uv`,new V(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new z;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ta=class e extends Pr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new z,l=new R;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new V(a,3)),this.setAttribute(`normal`,new V(o,3)),this.setAttribute(`uv`,new V(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},na=class e extends Pr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new V(u,3)),this.setAttribute(`normal`,new V(d,3)),this.setAttribute(`uv`,new V(f,2));function _(){let a=new z,_=new z,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new R,m=new z,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ra=class e extends na{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ia=class e extends Pr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new V(i,3)),this.setAttribute(`normal`,new V(i.slice(),3)),this.setAttribute(`uv`,new V(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new z,r=new z,i=new z;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new z;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new z;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new z,t=new z,n=new z,r=new z,o=new R,s=new R,c=new R;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},aa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){et(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new R:new z);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new z,r=[],i=[],a=[],o=new z,s=new rn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new z)}i[0]=new z,a[0]=new z;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(dt(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(dt(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},oa=class extends aa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new R){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},sa=class extends oa{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function ca(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var la=new z,ua=new z,da=new ca,fa=new ca,pa=new ca,ma=class extends aa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new z){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(ua.subVectors(r[0],r[1]).add(r[0]),c=ua);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(la.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=la),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),da.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),fa.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),pa.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(da.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),fa.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),pa.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(da.calc(s),fa.calc(s),pa.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new z().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function ha(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function ga(e,t){let n=1-e;return n*n*t}function _a(e,t){return 2*(1-e)*e*t}function va(e,t){return e*e*t}function ya(e,t,n,r){return ga(e,t)+_a(e,n)+va(e,r)}function ba(e,t){let n=1-e;return n*n*n*t}function xa(e,t){let n=1-e;return 3*n*n*e*t}function Sa(e,t){return 3*(1-e)*e*e*t}function Ca(e,t){return e*e*e*t}function wa(e,t,n,r,i){return ba(e,t)+xa(e,n)+Sa(e,r)+Ca(e,i)}var Ta=class extends aa{constructor(e=new R,t=new R,n=new R,r=new R){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,r.x,i.x,a.x,o.x),wa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Ea=class extends aa{constructor(e=new z,t=new z,n=new z,r=new z){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(wa(e,r.x,i.x,a.x,o.x),wa(e,r.y,i.y,a.y,o.y),wa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Da=class extends aa{constructor(e=new R,t=new R){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Oa=class extends aa{constructor(e=new z,t=new z){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new z){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new z){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends aa{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ya(e,r.x,i.x,a.x),ya(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Aa=class extends aa{constructor(e=new z,t=new z,n=new z){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new z){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ya(e,r.x,i.x,a.x),ya(e,r.y,i.y,a.y),ya(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ja=Object.freeze({__proto__:null,ArcCurve:sa,CatmullRomCurve3:ma,CubicBezierCurve:Ta,CubicBezierCurve3:Ea,EllipseCurve:oa,LineCurve:Da,LineCurve3:Oa,QuadraticBezierCurve:ka,QuadraticBezierCurve3:Aa,SplineCurve:class extends aa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new R){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(ha(o,s.x,c.x,l.x,u.x),ha(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new R().fromArray(n))}return this}}}),Ma=class e extends ia{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Na=class e extends Pr{constructor(e=[new R(0,-.5),new R(.5,0),new R(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=dt(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new z,d=new R,f=new z,p=new z,m=new z,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=g*1,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new V(a,3)),this.setAttribute(`uv`,new V(o,2)),this.setAttribute(`normal`,new V(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Pa=class e extends ia{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Fa=class e extends Pr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new V(p,3)),this.setAttribute(`normal`,new V(m,3)),this.setAttribute(`uv`,new V(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Ia=class e extends Pr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new z,d=new z,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new V(p,3)),this.setAttribute(`normal`,new V(m,3)),this.setAttribute(`uv`,new V(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},La=class e extends Pr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new z,f=new z,p=new z;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new V(c,3)),this.setAttribute(`normal`,new V(l,3)),this.setAttribute(`uv`,new V(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ra=class e extends Pr{constructor(e=new Aa(new z(-1,-1,0),new z(-1,1,0),new z(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new z,s=new z,c=new R,l=new z,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new V(u,3)),this.setAttribute(`normal`,new V(d,3)),this.setAttribute(`uv`,new V(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ja[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function za(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(Va(i))i.isRenderTargetTexture?(et(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(Va(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ba(e){let t={};for(let n=0;n<e.length;n++){let r=za(e[n]);for(let e in r)t[e]=r[e]}return t}function Va(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function Ha(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function Ua(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Vt.workingColorSpace}var Wa={clone:za,merge:Ba},Ga=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Ka=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,qa=class extends Wr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ga,this.fragmentShader=Ka,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=za(e.uniforms),this.uniformsGroups=Ha(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new B().setHex(r.value);break;case`v2`:this.uniforms[n].value=new R().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new z().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Qt().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new It().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new rn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},Ja=class extends qa{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Ya=class extends Wr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new B(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Xa=class extends Wr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new B(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new B(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new R(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mn,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Za=class extends Wr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=ze,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Qa=class extends Wr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function $a(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function eo(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var to=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];validate_interval:{seek:{let a;linear_scan:{forward_scan:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break forward_scan;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break seek}a=t.length;break linear_scan}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break seek}a=n,n=0;break linear_scan}break validate_interval}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},no=class extends to{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Le,endingEnd:Le}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Re:i=e,o=2*t-n;break;case F:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Re:a=e,s=2*n-t;break;case F:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ro=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},io=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ao=class extends to{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=co(n,t,g,y,r);i[p]=oo(x,o,_,b,m)}return i}};function oo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function so(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function co(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=oo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=so(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var lo=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=$a(t,this.TimeBufferType),this.values=$a(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$a(e.times,Array),values:$a(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),eo(e.settings)&&(n.settings={inTangents:$a(e.settings.inTangents,Array),outTangents:$a(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new io(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ro(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new no(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Pe:t=this.InterpolantFactoryMethodDiscrete;break;case Fe:t=this.InterpolantFactoryMethodLinear;break;case P:t=this.InterpolantFactoryMethodSmooth;break;case Ie:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return et(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Pe;case this.InterpolantFactoryMethodLinear:return Fe;case this.InterpolantFactoryMethodSmooth:return P;case this.InterpolantFactoryMethodBezier:return Ie}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;eo(this.settings)&&(uo(this.settings.inTangents,e),uo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;eo(this.settings)&&(fo(this.settings.inTangents,e),fo(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(tt(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(tt(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){tt(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){tt(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Je(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){tt(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===P,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,eo(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function uo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}lo.prototype.ValueTypeName=``,lo.prototype.TimeBufferType=Float32Array,lo.prototype.ValueBufferType=Float32Array,lo.prototype.DefaultInterpolation=Fe;var po=class extends lo{constructor(e,t,n){super(e,t,n)}};po.prototype.ValueTypeName=`bool`,po.prototype.ValueBufferType=Array,po.prototype.DefaultInterpolation=Pe,po.prototype.InterpolantFactoryMethodLinear=void 0,po.prototype.InterpolantFactoryMethodSmooth=void 0;var mo=class extends lo{constructor(e,t,n,r){super(e,t,n,r)}};mo.prototype.ValueTypeName=`color`;var ho=class extends lo{constructor(e,t,n,r){super(e,t,n,r)}};ho.prototype.ValueTypeName=`number`;var go=class extends to{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)Nt.slerpFlat(i,0,a,c-o,a,c,s);return i}},_o=class extends lo{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new go(this.times,this.values,this.getValueSize(),e)}};_o.prototype.ValueTypeName=`quaternion`,_o.prototype.InterpolantFactoryMethodSmooth=void 0;var vo=class extends lo{constructor(e,t,n){super(e,t,n)}};vo.prototype.ValueTypeName=`string`,vo.prototype.ValueBufferType=Array,vo.prototype.DefaultInterpolation=Pe,vo.prototype.InterpolantFactoryMethodLinear=void 0,vo.prototype.InterpolantFactoryMethodSmooth=void 0;var yo=class extends lo{constructor(e,t,n,r){super(e,t,n,r)}};yo.prototype.ValueTypeName=`vector`;var bo=class extends jn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new B(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},xo=class extends bo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new B(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},So=new rn,Co=new z,wo=new z,To=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new R(512,512),this.mapType=l,this.map=null,this.mapPass=null,this.matrix=new rn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zi,this._frameExtents=new R(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Co.setFromMatrixPosition(e.matrixWorld),t.position.copy(Co),wo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(wo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){So.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(So,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(So)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Eo=new z,Do=new Nt,Oo=new z,ko=class extends jn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new rn,this.projectionMatrix=new rn,this.projectionMatrixInverse=new rn,this.coordinateSystem=Ke,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Eo,Do,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Do,Oo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Eo,Do,Oo),Oo.x===1&&Oo.y===1&&Oo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Eo,Do,Oo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ao=new z,jo=new R,Mo=new R,No=class extends ko{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=lt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ct*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return lt*2*Math.atan(Math.tan(ct*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ao.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ao.x,Ao.y).multiplyScalar(-e/Ao.z),Ao.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ao.x,Ao.y).multiplyScalar(-e/Ao.z)}getViewSize(e,t){return this.getViewBounds(e,jo,Mo),t.subVectors(Mo,jo)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ct*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Po=class extends To{constructor(){super(new No(90,1,.5,500)),this.isPointLightShadow=!0}},Fo=class extends bo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Po}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Io=class extends ko{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Lo=class extends To{constructor(){super(new Io(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ro=class extends bo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(jn.DEFAULT_UP),this.updateMatrix(),this.target=new jn,this.shadow=new Lo}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},zo=-90,Bo=1,Vo=class extends jn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new No(zo,Bo,e,t);r.layers=this.layers,this.add(r);let i=new No(zo,Bo,e,t);i.layers=this.layers,this.add(i);let a=new No(zo,Bo,e,t);a.layers=this.layers,this.add(a);let o=new No(zo,Bo,e,t);o.layers=this.layers,this.add(o);let s=new No(zo,Bo,e,t);s.layers=this.layers,this.add(s);let c=new No(zo,Bo,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Ho=class extends No{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},Uo=`\\[\\]\\.:\\/`,Wo=RegExp(`[\\[\\]\\.:\\/]`,`g`),Go=`[^\\[\\]\\.:\\/]`,Ko=`[^`+Uo.replace(`\\.`,``)+`]`,qo=`((?:WC+[\\/:])*)`.replace(`WC`,Go),Jo=`(WCOD+)?`.replace(`WCOD`,Ko),Yo=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,Go),Xo=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,Go),Zo=RegExp(`^`+qo+Jo+Yo+Xo+`$`),Qo=[`material`,`materials`,`bones`,`map`],$o=class{constructor(e,t,n){let r=n||es.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},es=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(Wo,``)}static parseTrackName(e){let t=Zo.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Qo.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){et(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){tt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){tt(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){tt(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){tt(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){tt(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){tt(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){tt(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){let e=n.nodeName;tt(`PropertyBinding: Trying to update property for track: `+e+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){tt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){tt(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};es.Composite=$o,es.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},es.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},es.prototype.GetterByBindingType=[es.prototype._getValue_direct,es.prototype._getValue_array,es.prototype._getValue_arrayElement,es.prototype._getValue_toArray],es.prototype.SetterByBindingTypeAndVersioning=[[es.prototype._setValue_direct,es.prototype._setValue_direct_setNeedsUpdate,es.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[es.prototype._setValue_array,es.prototype._setValue_array_setNeedsUpdate,es.prototype._setValue_array_setMatrixWorldNeedsUpdate],[es.prototype._setValue_arrayElement,es.prototype._setValue_arrayElement_setNeedsUpdate,es.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[es.prototype._setValue_fromArray,es.prototype._setValue_fromArray_setNeedsUpdate,es.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}};function ts(e,t,n,r){let i=ns(r);switch(n){case S:return e*t;case D:return e*t/i.components*i.byteLength;case O:return e*t/i.components*i.byteLength;case k:return e*t*2/i.components*i.byteLength;case A:return e*t*2/i.components*i.byteLength;case C:return e*t*3/i.components*i.byteLength;case w:return e*t*4/i.components*i.byteLength;case ee:return e*t*4/i.components*i.byteLength;case j:case te:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case M:case ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case re:case ae:return Math.max(e,16)*Math.max(t,8)/4;case N:case ie:return Math.max(e,8)*Math.max(t,8)/2;case oe:case se:case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case ce:case de:case fe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case me:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case he:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ge:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case _e:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ve:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case be:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case xe:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Ce:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case we:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case Te:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Ee:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case De:case Oe:case ke:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Ae:case je:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Me:case Ne:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function ns(e){switch(e){case l:case u:return{byteLength:1,components:1};case f:case d:case g:return{byteLength:2,components:1};case _:case v:return{byteLength:2,components:4};case m:case p:case h:return{byteLength:4,components:1};case b:case x:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?et(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function rs(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function is(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var as={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},U={common:{diffuse:{value:new B(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new R(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new B(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new B(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new B(16777215)},opacity:{value:1},center:{value:new R(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},os={basic:{uniforms:Ba([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.fog]),vertexShader:as.meshbasic_vert,fragmentShader:as.meshbasic_frag},lambert:{uniforms:Ba([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},envMapIntensity:{value:1}}]),vertexShader:as.meshlambert_vert,fragmentShader:as.meshlambert_frag},phong:{uniforms:Ba([U.common,U.specularmap,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.fog,U.lights,{emissive:{value:new B(0)},specular:{value:new B(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:as.meshphong_vert,fragmentShader:as.meshphong_frag},standard:{uniforms:Ba([U.common,U.envmap,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.roughnessmap,U.metalnessmap,U.fog,U.lights,{emissive:{value:new B(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:as.meshphysical_vert,fragmentShader:as.meshphysical_frag},toon:{uniforms:Ba([U.common,U.aomap,U.lightmap,U.emissivemap,U.bumpmap,U.normalmap,U.displacementmap,U.gradientmap,U.fog,U.lights,{emissive:{value:new B(0)}}]),vertexShader:as.meshtoon_vert,fragmentShader:as.meshtoon_frag},matcap:{uniforms:Ba([U.common,U.bumpmap,U.normalmap,U.displacementmap,U.fog,{matcap:{value:null}}]),vertexShader:as.meshmatcap_vert,fragmentShader:as.meshmatcap_frag},points:{uniforms:Ba([U.points,U.fog]),vertexShader:as.points_vert,fragmentShader:as.points_frag},dashed:{uniforms:Ba([U.common,U.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:as.linedashed_vert,fragmentShader:as.linedashed_frag},depth:{uniforms:Ba([U.common,U.displacementmap]),vertexShader:as.depth_vert,fragmentShader:as.depth_frag},normal:{uniforms:Ba([U.common,U.bumpmap,U.normalmap,U.displacementmap,{opacity:{value:1}}]),vertexShader:as.meshnormal_vert,fragmentShader:as.meshnormal_frag},sprite:{uniforms:Ba([U.sprite,U.fog]),vertexShader:as.sprite_vert,fragmentShader:as.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:as.background_vert,fragmentShader:as.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:as.backgroundCube_vert,fragmentShader:as.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:as.cube_vert,fragmentShader:as.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:as.equirect_vert,fragmentShader:as.equirect_frag},distance:{uniforms:Ba([U.common,U.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:as.distance_vert,fragmentShader:as.distance_frag},shadow:{uniforms:Ba([U.lights,U.fog,{color:{value:new B(0)},opacity:{value:1}}]),vertexShader:as.shadow_vert,fragmentShader:as.shadow_frag}};os.physical={uniforms:Ba([os.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new R(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new It},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new B(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new R},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new B(0)},specularColor:{value:new B(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new R},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:as.meshphysical_vert,fragmentShader:as.meshphysical_frag};var ss={r:0,b:0,g:0},cs=new rn,ls=new It;ls.set(-1,0,0,0,1,0,0,0,1);function us(e,t,n,r,i,a){let o=new B(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new H(new ea(1,1,1),new qa({name:`BackgroundCubeMaterial`,uniforms:za(os.backgroundCube.uniforms),vertexShader:os.backgroundCube.vertexShader,fragmentShader:os.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(cs.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(ls),l.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new H(new Fa(2,2),new qa({name:`BackgroundMaterial`,uniforms:za(os.background.uniforms),vertexShader:os.background.vertexShader,fragmentShader:os.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Vt.getTransfer(i.colorSpace)!==He,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(ss,Ua(e)),n.buffers.color.setClear(ss.r,ss.g,ss.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function ds(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function fs(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function ps(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(et(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&et(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&et(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function ms(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Hr,s=new It,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var hs=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Yi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ea(5,5,5),i=new qa({name:`CubemapFromEquirect`,uniforms:za(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new H(r,i),s=t.minFilter;return t.minFilter===1008&&(t.minFilter=o),new Vo(1,10,this).update(e,a),t.minFilter=s,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},gs=256,_s=3,vs=20,ys=256,bs=16,xs=3,Ss=new z,Cs=new B,ws=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vo(1,10,null),this._boxMesh=new H(new ea(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Ss}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Cs));let h=new Vo(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=js(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=As(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(gs,Ot(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?gs:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Ts(e,!1,!1),n=Math.log2(e)-_s;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Ts(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=js()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=As()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Ds(),this._integrationMaterial=Os());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/bs);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-xs)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ys*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ks());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Ts(e,t,n){return new hs(e,{minFilter:c,generateMipmaps:t,type:g,colorSpace:I,depthBuffer:n})}function Es(e,t,n){return new qa({name:e,uniforms:t,vertexShader:as.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Ds(){return Es(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ys}u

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
	`)}function Os(){return Es(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:bs}},`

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
	`)}function ks(){return Es(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${vs}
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
	`)}function As(){return Es(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function js(){return Es(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Ms(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new hs(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new ws(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new ws(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Ns(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&nt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Ps(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?Sr:xr)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Fs(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Is(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:tt(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Ls(e,t,n){let r=new WeakMap,i=new Qt;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let g=new Float32Array(p*m*4*u),_=new tn(g,p,m,u);_.type=h,_.needsUpdate=!0;let v=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*v;e===!0&&(i.fromBufferAttribute(r,t),g[d+s+0]=i.x,g[d+s+1]=i.y,g[d+s+2]=i.z,g[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),g[d+s+4]=i.x,g[d+s+5]=i.y,g[d+s+6]=i.z,g[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),g[d+s+8]=i.x,g[d+s+9]=i.y,g[d+s+10]=i.z,g[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:_,size:new R(p,m)},r.set(o,d);function y(){_.dispose(),r.delete(o),o.removeEventListener(`dispose`,y)}o.addEventListener(`dispose`,y)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Rs(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var zs={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Bs(e,t,n,r,i,a){let o=new en(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Pr;u.setAttribute(`position`,new V([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new V([0,2,0,0,2,0],2));let d=new Ja({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new H(u,d),p=new Io(-1,1,1,-1,0,1),m=null,h=null,_=!1,v,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}),c=new en(t,n,{type:g,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Zi(t,n),a===!0&&(l.format=E,l.type=y)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},Vt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=zs[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(f,p),b=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Vs=new Zt,Hs=new Zi(1,1),Us=new Qi(1),Ws=new tn,Gs=new nn,Ks=new Yi,qs=[],Js=[],Ys=new Float32Array(16),Xs=new Float32Array(9),Zs=new Float32Array(4);function Qs(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=qs[i];if(a===void 0&&(a=new Float32Array(i),qs[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function $s(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function ec(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function tc(e,t){let n=Js[t];n===void 0&&(n=new Int32Array(t),Js[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function nc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($s(n,t))return;e.uniform2fv(this.addr,t),ec(n,t)}}function ic(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if($s(n,t))return;e.uniform3fv(this.addr,t),ec(n,t)}}function ac(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($s(n,t))return;e.uniform4fv(this.addr,t),ec(n,t)}}function oc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($s(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),ec(n,t)}else{if($s(n,r))return;Zs.set(r),e.uniformMatrix2fv(this.addr,!1,Zs),ec(n,r)}}function sc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($s(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),ec(n,t)}else{if($s(n,r))return;Xs.set(r),e.uniformMatrix3fv(this.addr,!1,Xs),ec(n,r)}}function cc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if($s(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),ec(n,t)}else{if($s(n,r))return;Ys.set(r),e.uniformMatrix4fv(this.addr,!1,Ys),ec(n,r)}}function lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($s(n,t))return;e.uniform2iv(this.addr,t),ec(n,t)}}function dc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($s(n,t))return;e.uniform3iv(this.addr,t),ec(n,t)}}function fc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($s(n,t))return;e.uniform4iv(this.addr,t),ec(n,t)}}function pc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if($s(n,t))return;e.uniform2uiv(this.addr,t),ec(n,t)}}function hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if($s(n,t))return;e.uniform3uiv(this.addr,t),ec(n,t)}}function gc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if($s(n,t))return;e.uniform4uiv(this.addr,t),ec(n,t)}}function _c(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function vc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?_c(Hs):Vs,n.setTexture2D(t||a,i)}function yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Gs,i)}function bc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?_c(Us):Ks,n.setTextureCube(t||a,i)}function xc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Ws,i)}function Sc(e){switch(e){case 5126:return nc;case 35664:return rc;case 35665:return ic;case 35666:return ac;case 35674:return oc;case 35675:return sc;case 35676:return cc;case 5124:case 35670:return lc;case 35667:case 35671:return uc;case 35668:case 35672:return dc;case 35669:case 35673:return fc;case 5125:return pc;case 36294:return mc;case 36295:return hc;case 36296:return gc;case 35678:case 36198:case 36298:case 36306:case 35682:return vc;case 35679:case 36299:case 36307:return yc;case 35680:case 36300:case 36308:case 36293:return bc;case 36289:case 36303:case 36311:case 36292:return xc}}function Cc(e,t){e.uniform1fv(this.addr,t)}function wc(e,t){let n=Qs(t,this.size,2);e.uniform2fv(this.addr,n)}function Tc(e,t){let n=Qs(t,this.size,3);e.uniform3fv(this.addr,n)}function Ec(e,t){let n=Qs(t,this.size,4);e.uniform4fv(this.addr,n)}function Dc(e,t){let n=Qs(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function Oc(e,t){let n=Qs(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function kc(e,t){let n=Qs(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function Ac(e,t){e.uniform1iv(this.addr,t)}function jc(e,t){e.uniform2iv(this.addr,t)}function Mc(e,t){e.uniform3iv(this.addr,t)}function Nc(e,t){e.uniform4iv(this.addr,t)}function Pc(e,t){e.uniform1uiv(this.addr,t)}function Fc(e,t){e.uniform2uiv(this.addr,t)}function Ic(e,t){e.uniform3uiv(this.addr,t)}function Lc(e,t){e.uniform4uiv(this.addr,t)}function Rc(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);$s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?_c(Hs):Vs;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function zc(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);$s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Gs,a[e])}function Bc(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);$s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?_c(Us):Ks;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Vc(e,t,n){let r=this.cache,i=t.length,a=tc(n,i);$s(r,a)||(e.uniform1iv(this.addr,a),ec(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Ws,a[e])}function Hc(e){switch(e){case 5126:return Cc;case 35664:return wc;case 35665:return Tc;case 35666:return Ec;case 35674:return Dc;case 35675:return Oc;case 35676:return kc;case 5124:case 35670:return Ac;case 35667:case 35671:return jc;case 35668:case 35672:return Mc;case 35669:case 35673:return Nc;case 5125:return Pc;case 36294:return Fc;case 36295:return Ic;case 36296:return Lc;case 35678:case 36198:case 36298:case 36306:case 35682:return Rc;case 35679:case 36299:case 36307:return zc;case 35680:case 36300:case 36308:case 36293:return Bc;case 36289:case 36303:case 36311:case 36292:return Vc}}var Uc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sc(t.type)}},Wc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hc(t.type)}},Gc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Kc=/(\w+)(\])?(\[|\.)?/g;function qc(e,t){e.seq.push(t),e.map[t.id]=t}function Jc(e,t,n){let r=e.name,i=r.length;for(Kc.lastIndex=0;;){let a=Kc.exec(r),o=Kc.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){qc(n,l===void 0?new Uc(s,e,t):new Wc(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Gc(s),qc(n,e)),n=e}}}var Yc=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Jc(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Xc(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Zc=37297,Qc=0;function $c(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var el=new It;function tl(e){Vt._getMatrix(el,Vt.workingColorSpace,e);let t=`mat3( ${el.elements.map(e=>e.toFixed(4))} )`;switch(Vt.getTransfer(e)){case Ve:return[t,`LinearTransferOETF`];case He:return[t,`sRGBTransferOETF`];default:return et(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function nl(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+$c(e.getShaderSource(t),r)}return i}function rl(e,t){let n=tl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var il={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function al(e,t){let n=il[t];return n===void 0?(et(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var ol=new z;function sl(){return Vt.getLuminanceCoefficients(ol),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${ol.x.toFixed(4)}, ${ol.y.toFixed(4)}, ${ol.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function cl(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(dl).join(`
`)}function ll(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function ul(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function dl(e){return e!==``}function fl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function pl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ml=/^[ \t]*#include +<([\w\d./]+)>/gm;function hl(e){return e.replace(ml,gl)}function gl(e,t){let n=as[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return hl(n)}var _l=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vl(e){return e.replace(_l,yl)}function yl(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function bl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var xl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Sl(e){return xl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Cl={302:`ENVMAP_MODE_REFRACTION`};function wl(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Cl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var Tl={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function El(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:Tl[e.combine]||`ENVMAP_BLENDING_NONE`}function Dl(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Sl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=wl(n),d=El(n),f=cl(n),p=ll(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(dl).join(`
`),g.length>0&&(g+=`
`)):(h=[bl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(dl).join(`
`),g=[bl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:as.tonemapping_pars_fragment,n.toneMapping===0?``:al(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,as.colorspace_pars_fragment,rl(`linearToOutputTexel`,n.outputColorSpace),sl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(dl).join(`
`)),o=hl(o),o=fl(o,n),o=pl(o,n),s=hl(s),s=fl(s,n),s=pl(s,n),o=vl(o),s=vl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Xc(i,i.VERTEX_SHADER,v),x=Xc(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=nl(i,b,`vertex`),n=nl(i,x,`fragment`);tt(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):et(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Yc(i,m),w=ul(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Zc)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Qc++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var Ol=0,kl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Al(e),t.set(e,n)),n}},Al=class{constructor(e){this.id=Ol++,this.code=e,this.usedTimes=0}};function jl(e){return e===1030||e===37490||e===36285}function Ml(e,t,n,r,i,a){let o=new hn,s=new kl,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&et(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=os[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,N=!!b,re=N&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,oe=!!i.bumpMap&&i.wireframe===!1,se=!!i.normalMap,ce=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,De=ve&&!!i.sheenColorMap,Oe=ve&&!!i.sheenRoughnessMap,ke=!!i.specularMap,Ae=!!i.specularColorMap,je=!!i.specularIntensityMap,Me=ye&&!!i.transmissionMap,Ne=ye&&!!i.thicknessMap,Pe=!!i.gradientMap,Fe=!!i.alphaMap,P=i.alphaTest>0,Ie=!!i.alphaHash,Le=!!i.extensions,Re=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Re=e.toneMapping);let F=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,ze={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:Vt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:N,envMapMode:N&&b.mapping,envMapPMREM:re,envMapMaxLod:re?F.length-1:null,envMapSize:re?F[0].width:null,aoMap:ie,lightMap:ae,bumpMap:oe,normalMap:se,displacementMap:ce,emissiveMap:le,normalMapObjectSpace:se&&i.normalMapType===1,normalMapTangentSpace:se&&i.normalMapType===0,packedNormalMap:se&&i.normalMapType===0&&jl(i.normalMap.format),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:De,sheenRoughnessMap:Oe,specularMap:ke,specularColorMap:Ae,specularIntensityMap:je,transmission:ye,transmissionMap:Me,thicknessMap:Ne,gradientMap:Pe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Fe,alphaTest:P,alphaHash:Ie,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:oe&&p(i.bumpMap.channel),normalMapUv:se&&p(i.normalMap.channel),displacementMapUv:ce&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:De&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Oe&&p(i.sheenRoughnessMap.channel),specularMapUv:ke&&p(i.specularMap.channel),specularColorMapUv:Ae&&p(i.specularColorMap.channel),specularIntensityMapUv:je&&p(i.specularIntensityMap.channel),transmissionMapUv:Me&&p(i.transmissionMap.channel),thicknessMapUv:Ne&&p(i.thicknessMap.channel),alphaMapUv:Fe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(se||fe),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||Fe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&se===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Re,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&Vt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&Vt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Le&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Le&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return ze.vertexUv1s=c.has(1),ze.vertexUv2s=c.has(2),ze.vertexUv3s=c.has(3),c.clear(),ze}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=os[t];n=Wa.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new Dl(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function Nl(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Pl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Fl(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Il(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Pl),r.length>1&&r.sort(t||Fl),i.length>1&&i.sort(t||Fl)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ll(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Il,e.set(t,[i])):n>=r.length?(i=new Il,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Rl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new B};break;case`SpotLight`:n={position:new z,direction:new z,color:new B,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new B,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new B,groundColor:new B};break;case`RectAreaLight`:n={color:new B,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function zl(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new R,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Bl=0;function Vl(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Hl(e){let t=new Rl,n=zl(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new rn,o=new rn;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Vl);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=U.LTC_FLOAT_1,r.rectAreaLTC2=U.LTC_FLOAT_2):(r.rectAreaLTC1=U.LTC_HALF_1,r.rectAreaLTC2=U.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Bl++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Ul(e){let t=new Hl(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Wl(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ul(e),t.set(n,[a])):r>=i.length?(a=new Ul(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Gl=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kl=`uniform sampler2D shadow_pass;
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
}`,ql=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Jl=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Yl=new rn,Xl=new z,Zl=new z;function Ql(e,t,n){let i=new zi,a=new R,s=new R,c=new Qt,l=new Za,u=new Qa,d={},f=n.maxTextureSize,p={0:1,1:0,2:2},_=new qa({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new R},radius:{value:4}},vertexShader:Gl,fragmentShader:Kl}),v=_.clone();v.defines.HORIZONTAL_PASS=1;let y=new Pr;y.setAttribute(`position`,new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let b=new H(y,_),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let S=this.type;this.render=function(t,n,l){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||t.length===0)return;this.type===2&&(et(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),_=e.state;_.setBlending(0),_.buffers.depth.getReversed()===!0?_.buffers.color.setClear(0,0,0,0):_.buffers.color.setClear(1,1,1,1),_.buffers.depth.setTest(!0),_.setScissorTest(!1);let v=S!==this.type;v&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=t.length;u<d;u++){let d=t[u],p=d.shadow;if(p===void 0){et(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;a.copy(p.mapSize);let y=p.getFrameExtents();a.multiply(y),s.copy(p.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(s.x=Math.floor(f/y.x),a.x=s.x*y.x,p.mapSize.x=s.x),a.y>f&&(s.y=Math.floor(f/y.y),a.y=s.y*y.y,p.mapSize.y=s.y));let b=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=b,p.map===null||v===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){et(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new en(a.x,a.y,{format:k,type:g,minFilter:o,magFilter:o,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new Zi(a.x,a.y,h),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=T,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r}else d.isPointLight?(p.map=new hs(a.x),p.map.depthTexture=new Qi(a.x,m)):(p.map=new en(a.x,a.y),p.map.depthTexture=new Zi(a.x,a.y,m)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=T,this.type===1?(p.map.depthTexture.compareFunction=b?518:515,p.map.depthTexture.minFilter=o,p.map.depthTexture.magFilter=o):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=r,p.map.depthTexture.magFilter=r);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==a.x||p.map.height!==a.y)&&p.map.setSize(a.x,a.y);let x=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let S=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<x;t++){let r=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Xl.setFromMatrixPosition(d.matrixWorld),e.position.copy(Xl),Zl.copy(e.position),Zl.add(ql[t]),e.up.copy(Jl[t]),e.lookAt(Zl),e.updateMatrixWorld(),n.makeTranslation(-Xl.x,-Xl.y,-Xl.z),Yl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Yl,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),_.viewport(c)}i=p.getFrustum(t),E(n,l,r,d,S,this.type)}p.isPointLightShadow!==!0&&this.type===3&&C(p,l),p.needsUpdate=!1}S=this.type,x.needsUpdate=!1,e.setRenderTarget(u,d,p)};function C(n,r){let i=t.update(b);_.defines.VSM_SAMPLES!==n.blurSamples&&(_.defines.VSM_SAMPLES=n.blurSamples,v.defines.VSM_SAMPLES=n.blurSamples,_.needsUpdate=!0,v.needsUpdate=!0),n.mapPass===null?n.mapPass=new en(a.x,a.y,{format:k,type:g}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),_.uniforms.shadow_pass.value=n.map.depthTexture,_.uniforms.resolution.value.set(n.map.width,n.map.height),_.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,_,b,null),v.uniforms.shadow_pass.value=n.mapPass.texture,v.uniforms.resolution.value.set(n.map.width,n.map.height),v.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,v,b,null)}function w(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function E(n,r,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(i))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let i=t.update(n),s=n.material;if(Array.isArray(s)){let t=i.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=w(n,d,o,c);n.onBeforeShadow(e,n,r,a,i,t,u),e.renderBufferDirect(a,null,i,t,n,u),n.onAfterShadow(e,n,r,a,i,t,u)}}}else if(s.visible){let t=w(n,s,o,c);n.onBeforeShadow(e,n,r,a,i,t,null),e.renderBufferDirect(a,null,i,t,n,null),n.onAfterShadow(e,n,r,a,i,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)E(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function $l(e,t){function n(){let t=!1,n=new Qt,r=null,i=new Qt(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ue(e.DEPTH_TEST):de(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=it[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ue(e.STENCIL_TEST):de(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,j=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,M=0,ne=e.getParameter(e.VERSION);ne.indexOf(`WebGL`)===-1?ne.indexOf(`OpenGL ES`)!==-1&&(M=parseFloat(/^OpenGL ES (\d)/.exec(ne)[1]),te=M>=2):(M=parseFloat(/^WebGL (\d)/.exec(ne)[1]),te=M>=1);let N=null,re={},ie=e.getParameter(e.SCISSOR_BOX),ae=e.getParameter(e.VIEWPORT),oe=new Qt().fromArray(ie),se=new Qt().fromArray(ae);function ce(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let le={};le[e.TEXTURE_2D]=ce(e.TEXTURE_2D,e.TEXTURE_2D,1),le[e.TEXTURE_CUBE_MAP]=ce(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),le[e.TEXTURE_2D_ARRAY]=ce(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),le[e.TEXTURE_3D]=ce(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),ue(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),ue(e.CULL_FACE),_e(0);function ue(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function de(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function fe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function pe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(de(e.BLEND),g=!1);else if(g===!1&&(ue(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:tt(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:tt(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:tt(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:tt(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?de(e.CULL_FACE):ue(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),Se(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ue(e.SAMPLE_ALPHA_TO_COVERAGE):de(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?de(e.CULL_FACE):(ue(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==k&&(te&&e.lineWidth(t),k=t)}function Se(t,n,r){t?(ue(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):de(e.POLYGON_OFFSET_FILL)}function Ce(t){t?ue(e.SCISSOR_TEST):de(e.SCISSOR_TEST)}function we(t){t===void 0&&(t=e.TEXTURE0+j-1),N!==t&&(e.activeTexture(t),N=t)}function Te(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+j-1:N);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||le[t]),i.type=t,i.texture=n)}function Ee(){let t=re[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function De(){try{e.compressedTexImage2D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Oe(){try{e.compressedTexImage3D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function ke(){try{e.texSubImage2D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Ae(){try{e.texSubImage3D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage2D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Me(){try{e.compressedTexSubImage3D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Ne(){try{e.texStorage2D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Pe(){try{e.texStorage3D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Fe(){try{e.texImage2D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function P(){try{e.texImage3D(...arguments)}catch(e){tt(`WebGLState:`,e)}}function Ie(t){return d[t]===void 0?e.getParameter(t):d[t]}function Le(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Re(t){oe.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),oe.copy(t))}function F(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function ze(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Be(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function I(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},N=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new B(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,oe.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:ue,disable:de,bindFramebuffer:fe,drawBuffers:pe,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:Se,setScissorTest:Ce,activeTexture:we,bindTexture:Te,unbindTexture:Ee,compressedTexImage2D:De,compressedTexImage3D:Oe,texImage2D:Fe,texImage3D:P,pixelStorei:Le,getParameter:Ie,updateUBOMapping:ze,uniformBlockBinding:Be,texStorage2D:Ne,texStorage3D:Pe,texSubImage2D:ke,texSubImage3D:Ae,compressedTexSubImage2D:je,compressedTexSubImage3D:Me,scissor:Re,viewport:F,reset:I}}function eu(l,u,d,f,p,m,h){let g=u.has(`WEBGL_multisampled_render_to_texture`)?u.get(`WEBGL_multisampled_render_to_texture`):null,_=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),v=new R,y=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function D(e,t){return T?new OffscreenCanvas(e,t):Ye(`canvas`)}function O(e,t,n){let r=1,i=I(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=D(n,a));let o=t?D(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),et(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&et(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function k(e){return e.generateMipmaps}function A(e){l.generateMipmap(e)}function ee(e){return e.isWebGLCubeRenderTarget?l.TEXTURE_CUBE_MAP:e.isWebGL3DRenderTarget?l.TEXTURE_3D:e.isWebGLArrayRenderTarget||e.isCompressedArrayTexture?l.TEXTURE_2D_ARRAY:l.TEXTURE_2D}function j(e,t,n,r,i,a=!1){if(e!==null){if(l[e]!==void 0)return l[e];et(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+e+`'`)}let o;r&&(o=u.get(`EXT_texture_norm16`),o||et(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let s=t;if(t===l.RED&&(n===l.FLOAT&&(s=l.R32F),n===l.HALF_FLOAT&&(s=l.R16F),n===l.UNSIGNED_BYTE&&(s=l.R8),n===l.UNSIGNED_SHORT&&o&&(s=o.R16_EXT),n===l.SHORT&&o&&(s=o.R16_SNORM_EXT)),t===l.RED_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.R8UI),n===l.UNSIGNED_SHORT&&(s=l.R16UI),n===l.UNSIGNED_INT&&(s=l.R32UI),n===l.BYTE&&(s=l.R8I),n===l.SHORT&&(s=l.R16I),n===l.INT&&(s=l.R32I)),t===l.RG&&(n===l.FLOAT&&(s=l.RG32F),n===l.HALF_FLOAT&&(s=l.RG16F),n===l.UNSIGNED_BYTE&&(s=l.RG8),n===l.UNSIGNED_SHORT&&o&&(s=o.RG16_EXT),n===l.SHORT&&o&&(s=o.RG16_SNORM_EXT)),t===l.RG_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RG8UI),n===l.UNSIGNED_SHORT&&(s=l.RG16UI),n===l.UNSIGNED_INT&&(s=l.RG32UI),n===l.BYTE&&(s=l.RG8I),n===l.SHORT&&(s=l.RG16I),n===l.INT&&(s=l.RG32I)),t===l.RGB_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGB8UI),n===l.UNSIGNED_SHORT&&(s=l.RGB16UI),n===l.UNSIGNED_INT&&(s=l.RGB32UI),n===l.BYTE&&(s=l.RGB8I),n===l.SHORT&&(s=l.RGB16I),n===l.INT&&(s=l.RGB32I)),t===l.RGBA_INTEGER&&(n===l.UNSIGNED_BYTE&&(s=l.RGBA8UI),n===l.UNSIGNED_SHORT&&(s=l.RGBA16UI),n===l.UNSIGNED_INT&&(s=l.RGBA32UI),n===l.BYTE&&(s=l.RGBA8I),n===l.SHORT&&(s=l.RGBA16I),n===l.INT&&(s=l.RGBA32I)),t===l.RGB&&(n===l.UNSIGNED_SHORT&&o&&(s=o.RGB16_EXT),n===l.SHORT&&o&&(s=o.RGB16_SNORM_EXT),n===l.UNSIGNED_INT_5_9_9_9_REV&&(s=l.RGB9_E5),n===l.UNSIGNED_INT_10F_11F_11F_REV&&(s=l.R11F_G11F_B10F)),t===l.RGBA){let e=a?Ve:Vt.getTransfer(i);n===l.FLOAT&&(s=l.RGBA32F),n===l.HALF_FLOAT&&(s=l.RGBA16F),n===l.UNSIGNED_BYTE&&(s=e===`srgb`?l.SRGB8_ALPHA8:l.RGBA8),n===l.UNSIGNED_SHORT&&o&&(s=o.RGBA16_EXT),n===l.SHORT&&o&&(s=o.RGBA16_SNORM_EXT),n===l.UNSIGNED_SHORT_4_4_4_4&&(s=l.RGBA4),n===l.UNSIGNED_SHORT_5_5_5_1&&(s=l.RGB5_A1)}return(s===l.R16F||s===l.R32F||s===l.RG16F||s===l.RG32F||s===l.RGBA16F||s===l.RGBA32F)&&u.get(`EXT_color_buffer_float`),s}function te(e,t){let n;return e?t===null||t===1014||t===1020?n=l.DEPTH24_STENCIL8:t===1015?n=l.DEPTH32F_STENCIL8:t===1012&&(n=l.DEPTH24_STENCIL8,et(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):t===null||t===1014||t===1020?n=l.DEPTH_COMPONENT24:t===1015?n=l.DEPTH_COMPONENT32F:t===1012&&(n=l.DEPTH_COMPONENT16),n}function M(e,t){return k(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ne(e){let t=new WeakRef(e);f.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=f.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function re(e){ae(e.target)}function ie(e){oe(e.target)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e),e.isVideoTexture&&y.delete(e),e.isHTMLTexture&&b.delete(e)}function oe(e){e.removeEventListener(`dispose`,ie),N(e),ue(e)}function se(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?oe(t):ae(t))}C.clear(),b.clear()}function ce(e){let t=f.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=S.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&le(e),Object.keys(r).length===0&&S.delete(n)}f.remove(e)}function le(e){let t=f.get(e);l.deleteTexture(t.__webglTexture);let n=e.source,r=S.get(n);delete r[t.__cacheKey],h.memory.textures--}function ue(e){let t=f.get(e);t.__depthDisposeCallback&&t.__depthDisposeCallback();let n=e.depthTexture;if(n&&n.renderTarget===e&&ae(n),e.isWebGLCubeRenderTarget)for(let e=0;e<6;e++){if(Array.isArray(t.__webglFramebuffer[e]))for(let n=0;n<t.__webglFramebuffer[e].length;n++)l.deleteFramebuffer(t.__webglFramebuffer[e][n]);else l.deleteFramebuffer(t.__webglFramebuffer[e]);t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer[e])}else{if(Array.isArray(t.__webglFramebuffer))for(let e=0;e<t.__webglFramebuffer.length;e++)l.deleteFramebuffer(t.__webglFramebuffer[e]);else l.deleteFramebuffer(t.__webglFramebuffer);if(t.__webglDepthbuffer&&l.deleteRenderbuffer(t.__webglDepthbuffer),t.__webglMultisampledFramebuffer&&l.deleteFramebuffer(t.__webglMultisampledFramebuffer),t.__webglColorRenderbuffer)for(let e=0;e<t.__webglColorRenderbuffer.length;e++)t.__webglColorRenderbuffer[e]&&l.deleteRenderbuffer(t.__webglColorRenderbuffer[e]);t.__webglDepthRenderbuffer&&l.deleteRenderbuffer(t.__webglDepthRenderbuffer)}let r=e.textures;for(let e=0,t=r.length;e<t;e++){let t=f.get(r[e]);t.__webglTexture&&(l.deleteTexture(t.__webglTexture),h.memory.textures--),f.remove(r[e])}f.remove(e)}let de=0;function fe(){de=0}function pe(){return de}function me(e){de=e}function he(){let e=de;return e>=p.maxTextures&&et(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+p.maxTextures),de+=1,e}function ge(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function _e(e,t){let n=f.get(e);if(e.isVideoTexture&&ze(e),e.isRenderTargetTexture===!1&&e.isExternalTexture!==!0&&e.version>0&&n.__version!==e.version){let r=e.image;if(r===null)et(`WebGLRenderer: Texture marked for update but no image data found.`);else if(r.complete===!1)et(`WebGLRenderer: Texture marked for update but image is incomplete`);else{Oe(n,e,t);return}}else e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null);d.bindTexture(l.TEXTURE_2D,n.__webglTexture,l.TEXTURE0+t)}function ve(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Oe(n,e,t):(e.isExternalTexture&&(n.__webglTexture=e.sourceTexture?e.sourceTexture:null),d.bindTexture(l.TEXTURE_2D_ARRAY,n.__webglTexture,l.TEXTURE0+t))}function ye(e,t){let n=f.get(e);e.isRenderTargetTexture===!1&&e.version>0&&n.__version!==e.version?Oe(n,e,t):d.bindTexture(l.TEXTURE_3D,n.__webglTexture,l.TEXTURE0+t)}function be(e,t){let n=f.get(e);e.version>0&&n.__version!==e.version?ke(n,e,t):d.bindTexture(l.TEXTURE_CUBE_MAP,n.__webglTexture,l.TEXTURE0+t)}let xe={[e]:l.REPEAT,[t]:l.CLAMP_TO_EDGE,[n]:l.MIRRORED_REPEAT},Se={[r]:l.NEAREST,[i]:l.NEAREST_MIPMAP_NEAREST,[a]:l.NEAREST_MIPMAP_LINEAR,[o]:l.LINEAR,[s]:l.LINEAR_MIPMAP_NEAREST,[c]:l.LINEAR_MIPMAP_LINEAR},Ce={512:l.NEVER,519:l.ALWAYS,513:l.LESS,515:l.LEQUAL,514:l.EQUAL,518:l.GEQUAL,516:l.GREATER,517:l.NOTEQUAL};function we(e,t){if(t.type===1015&&u.has(`OES_texture_float_linear`)===!1&&(t.magFilter===1006||t.magFilter===1007||t.magFilter===1005||t.magFilter===1008||t.minFilter===1006||t.minFilter===1007||t.minFilter===1005||t.minFilter===1008)&&et(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),l.texParameteri(e,l.TEXTURE_WRAP_S,xe[t.wrapS]),l.texParameteri(e,l.TEXTURE_WRAP_T,xe[t.wrapT]),(e===l.TEXTURE_3D||e===l.TEXTURE_2D_ARRAY)&&l.texParameteri(e,l.TEXTURE_WRAP_R,xe[t.wrapR]),l.texParameteri(e,l.TEXTURE_MAG_FILTER,Se[t.magFilter]),l.texParameteri(e,l.TEXTURE_MIN_FILTER,Se[t.minFilter]),t.compareFunction&&(l.texParameteri(e,l.TEXTURE_COMPARE_MODE,l.COMPARE_REF_TO_TEXTURE),l.texParameteri(e,l.TEXTURE_COMPARE_FUNC,Ce[t.compareFunction])),u.has(`EXT_texture_filter_anisotropic`)===!0){if(t.magFilter===1003||t.minFilter!==1005&&t.minFilter!==1008||t.type===1015&&u.has(`OES_texture_float_linear`)===!1)return;if(t.anisotropy>1||f.get(t).__currentAnisotropy){let n=u.get(`EXT_texture_filter_anisotropic`);l.texParameterf(e,n.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(t.anisotropy,p.getMaxAnisotropy())),f.get(t).__currentAnisotropy=t.anisotropy}}}function Te(e,t){let n=!1;e.__webglInit===void 0&&(e.__webglInit=!0,t.addEventListener(`dispose`,re),ne(t));let r=t.source,i=S.get(r);i===void 0&&(i={},S.set(r,i));let a=ge(t);if(a!==e.__cacheKey){i[a]===void 0&&(i[a]={texture:l.createTexture(),usedTimes:0},h.memory.textures++,n=!0),i[a].usedTimes++;let r=i[e.__cacheKey];r!==void 0&&(i[e.__cacheKey].usedTimes--,r.usedTimes===0&&le(t)),e.__cacheKey=a,e.__webglTexture=i[a].texture}return n}function Ee(e,t,n){return Math.floor(Math.floor(e/n)/t)}function De(e,t,n,r){let i=e.updateRanges;if(i.length===0)d.texSubImage2D(l.TEXTURE_2D,0,0,0,t.width,t.height,n,r,t.data);else{i.sort((e,t)=>e.start-t.start);let a=0;for(let e=1;e<i.length;e++){let n=i[a],r=i[e],o=n.start+n.count,s=Ee(r.start,t.width,4),c=Ee(n.start,t.width,4);r.start<=o+1&&s===c&&Ee(r.start+r.count-1,t.width,4)===s?n.count=Math.max(n.count,r.start+r.count-n.start):(++a,i[a]=r)}i.length=a+1;let o=d.getParameter(l.UNPACK_ROW_LENGTH),s=d.getParameter(l.UNPACK_SKIP_PIXELS),c=d.getParameter(l.UNPACK_SKIP_ROWS);d.pixelStorei(l.UNPACK_ROW_LENGTH,t.width);for(let e=0,a=i.length;e<a;e++){let a=i[e],o=Math.floor(a.start/4),s=Math.ceil(a.count/4),c=o%t.width,u=Math.floor(o/t.width),f=s;d.pixelStorei(l.UNPACK_SKIP_PIXELS,c),d.pixelStorei(l.UNPACK_SKIP_ROWS,u),d.texSubImage2D(l.TEXTURE_2D,0,c,u,f,1,n,r,t.data)}e.clearUpdateRanges(),d.pixelStorei(l.UNPACK_ROW_LENGTH,o),d.pixelStorei(l.UNPACK_SKIP_PIXELS,s),d.pixelStorei(l.UNPACK_SKIP_ROWS,c)}}function Oe(e,t,n){let r=l.TEXTURE_2D;(t.isDataArrayTexture||t.isCompressedArrayTexture)&&(r=l.TEXTURE_2D_ARRAY),t.isData3DTexture&&(r=l.TEXTURE_3D);let i=Te(e,t),a=t.source;d.bindTexture(r,e.__webglTexture,l.TEXTURE0+n);let o=f.get(a);if(a.version!==o.__version||i===!0){if(d.activeTexture(l.TEXTURE0+n),!(typeof ImageBitmap<`u`&&t.image instanceof ImageBitmap)){let e=Vt.getPrimaries(Vt.workingColorSpace),n=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),r=t.colorSpace===``||e===n?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,r)}d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment);let e=O(t.image,!1,p.maxTextureSize);e=Be(t,e);let s=m.convert(t.format,t.colorSpace),c=m.convert(t.type),u=j(t.internalFormat,s,c,t.normalized,t.colorSpace,t.isVideoTexture);we(r,t);let f,h=t.mipmaps,g=t.isVideoTexture!==!0,_=o.__version===void 0||i===!0,v=a.dataReady,y=M(t,e);if(t.isDepthTexture)u=te(t.format===E,t.type),_&&(g?d.texStorage2D(l.TEXTURE_2D,1,u,e.width,e.height):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,null));else if(t.isDataTexture){if(h.length>0){g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data);t.generateMipmaps=!1}else g?(_&&d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height),v&&De(t,e,s,c)):d.texImage2D(l.TEXTURE_2D,0,u,e.width,e.height,0,s,c,e.data)}else if(t.isCompressedTexture){if(t.isCompressedArrayTexture){g&&_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,h[0].width,h[0].height,e.depth);for(let n=0,r=h.length;n<r;n++)if(f=h[n],t.format!==1023){if(s!==null){if(g){if(v){if(t.layerUpdates.size>0){let e=ts(f.width,f.height,t.format,t.type);for(let r of t.layerUpdates){let t=f.data.subarray(r*e/f.data.BYTES_PER_ELEMENT,(r+1)*e/f.data.BYTES_PER_ELEMENT);d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,r,f.width,f.height,1,s,t)}}else d.compressedTexSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,f.data)}}else d.compressedTexImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,f.data,0,0)}else et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&d.texSubImage3D(l.TEXTURE_2D_ARRAY,n,0,0,0,f.width,f.height,e.depth,s,c,f.data):d.texImage3D(l.TEXTURE_2D_ARRAY,n,u,f.width,f.height,e.depth,0,s,c,f.data);t.layerUpdates.size>0&&t.clearLayerUpdates()}else{g&&_&&d.texStorage2D(l.TEXTURE_2D,y,u,h[0].width,h[0].height);for(let e=0,n=h.length;e<n;e++)f=h[e],t.format===1023?g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,c,f.data):d.texImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,s,c,f.data):s===null?et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&d.compressedTexSubImage2D(l.TEXTURE_2D,e,0,0,f.width,f.height,s,f.data):d.compressedTexImage2D(l.TEXTURE_2D,e,u,f.width,f.height,0,f.data)}}else if(t.isDataArrayTexture){if(g){if(_&&d.texStorage3D(l.TEXTURE_2D_ARRAY,y,u,e.width,e.height,e.depth),v){if(t.layerUpdates.size>0){let n=ts(e.width,e.height,t.format,t.type);for(let r of t.layerUpdates){let t=e.data.subarray(r*n/e.data.BYTES_PER_ELEMENT,(r+1)*n/e.data.BYTES_PER_ELEMENT);d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,r,e.width,e.height,1,s,c,t)}t.clearLayerUpdates()}else d.texSubImage3D(l.TEXTURE_2D_ARRAY,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)}}else d.texImage3D(l.TEXTURE_2D_ARRAY,0,u,e.width,e.height,e.depth,0,s,c,e.data)}else if(t.isData3DTexture)g?(_&&d.texStorage3D(l.TEXTURE_3D,y,u,e.width,e.height,e.depth),v&&d.texSubImage3D(l.TEXTURE_3D,0,0,0,0,e.width,e.height,e.depth,s,c,e.data)):d.texImage3D(l.TEXTURE_3D,0,u,e.width,e.height,e.depth,0,s,c,e.data);else if(t.isFramebufferTexture){if(_){if(g)d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height);else{let t=e.width,n=e.height;for(let e=0;e<y;e++)d.texImage2D(l.TEXTURE_2D,e,u,t,n,0,s,c,null),t>>=1,n>>=1}}}else if(t.isHTMLTexture){if(`texElementImage2D`in l){let n=l.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),e.parentNode!==n){n.appendChild(e),b.add(t),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(l.texElementImage2D.length===3)l.texElementImage2D(l.TEXTURE_2D,l.RGBA8,e);else{let t=l.RGBA,n=l.RGBA,r=l.UNSIGNED_BYTE;l.texElementImage2D(l.TEXTURE_2D,0,t,n,r,e)}l.texParameteri(l.TEXTURE_2D,l.TEXTURE_MIN_FILTER,l.LINEAR),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_S,l.CLAMP_TO_EDGE),l.texParameteri(l.TEXTURE_2D,l.TEXTURE_WRAP_T,l.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let e=I(h[0]);d.texStorage2D(l.TEXTURE_2D,y,u,e.width,e.height)}for(let e=0,t=h.length;e<t;e++)f=h[e],g?v&&d.texSubImage2D(l.TEXTURE_2D,e,0,0,s,c,f):d.texImage2D(l.TEXTURE_2D,e,u,s,c,f);t.generateMipmaps=!1}else if(g){if(_){let t=I(e);d.texStorage2D(l.TEXTURE_2D,y,u,t.width,t.height)}v&&d.texSubImage2D(l.TEXTURE_2D,0,0,0,s,c,e)}else d.texImage2D(l.TEXTURE_2D,0,u,s,c,e);k(t)&&t.mipmapsAutoUpdate===!0&&A(r),o.__version=a.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function ke(e,t,n){if(t.image.length!==6)return;let r=Te(e,t),i=t.source;d.bindTexture(l.TEXTURE_CUBE_MAP,e.__webglTexture,l.TEXTURE0+n);let a=f.get(i);if(i.version!==a.__version||r===!0){d.activeTexture(l.TEXTURE0+n);let e=Vt.getPrimaries(Vt.workingColorSpace),o=t.colorSpace===``?null:Vt.getPrimaries(t.colorSpace),s=t.colorSpace===``||e===o?l.NONE:l.BROWSER_DEFAULT_WEBGL;d.pixelStorei(l.UNPACK_FLIP_Y_WEBGL,t.flipY),d.pixelStorei(l.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),d.pixelStorei(l.UNPACK_ALIGNMENT,t.unpackAlignment),d.pixelStorei(l.UNPACK_COLORSPACE_CONVERSION_WEBGL,s);let c=t.isCompressedTexture||t.image[0].isCompressedTexture,u=t.image[0]&&t.image[0].isDataTexture,f=[];for(let e=0;e<6;e++)!c&&!u?f[e]=O(t.image[e],!0,p.maxCubemapSize):f[e]=u?t.image[e].image:t.image[e],f[e]=Be(t,f[e]);let h=f[0],g=m.convert(t.format,t.colorSpace),_=m.convert(t.type),v=j(t.internalFormat,g,_,t.normalized,t.colorSpace),y=t.isVideoTexture!==!0,b=a.__version===void 0||r===!0,x=i.dataReady,S=M(t,h);we(l.TEXTURE_CUBE_MAP,t);let C;if(t.isDepthTexture){if(v=te(t.format===E,t.type),b){if(y)d.texStorage2D(l.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let e=0;e<6;e++)d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,h.width,h.height,0,g,_,null)}}else if(c){y&&b&&d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let e=0;e<6;e++){C=f[e].mipmaps;for(let n=0;n<C.length;n++){let r=C[n];t.format===1023?y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,_,r.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,g,_,r.data):g===null?et(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&d.compressedTexSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,0,0,r.width,r.height,g,r.data):d.compressedTexImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,n,v,r.width,r.height,0,r.data)}}}else{if(C=t.mipmaps,y&&b){C.length>0&&S++;let e=I(f[0]);d.texStorage2D(l.TEXTURE_CUBE_MAP,S,v,e.width,e.height)}for(let e=0;e<6;e++)if(u){y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,f[e].width,f[e].height,g,_,f[e].data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,f[e].width,f[e].height,0,g,_,f[e].data);for(let t=0;t<C.length;t++){let n=C[t].image[e].image;y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,n.width,n.height,g,_,n.data):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,n.width,n.height,0,g,_,n.data)}}else{y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,0,0,g,_,f[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,0,v,g,_,f[e]);for(let t=0;t<C.length;t++){let n=C[t];y?x&&d.texSubImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,0,0,g,_,n.image[e]):d.texImage2D(l.TEXTURE_CUBE_MAP_POSITIVE_X+e,t+1,v,g,_,n.image[e])}}}k(t)&&t.mipmapsAutoUpdate===!0&&A(l.TEXTURE_CUBE_MAP),a.__version=i.version,t.onUpdate&&t.onUpdate(t)}e.__version=t.version}function Ae(e,t,n,r,i,a){let o=m.convert(n.format,n.colorSpace),s=m.convert(n.type),c=j(n.internalFormat,o,s,n.normalized,n.colorSpace),u=f.get(t),p=f.get(n);if(p.__renderTarget=t,!u.__hasExternalTextures){let e=Math.max(1,t.width>>a),n=Math.max(1,t.height>>a);i===l.TEXTURE_3D||i===l.TEXTURE_2D_ARRAY?d.texImage3D(i,a,c,e,n,t.depth,0,o,s,null):d.texImage2D(i,a,c,e,n,0,o,s,null)}d.bindFramebuffer(l.FRAMEBUFFER,e),F(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,r,i,p.__webglTexture,0,Re(t)):(i===l.TEXTURE_2D||i>=l.TEXTURE_CUBE_MAP_POSITIVE_X&&i<=l.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&l.framebufferTexture2D(l.FRAMEBUFFER,r,i,p.__webglTexture,a),d.bindFramebuffer(l.FRAMEBUFFER,null)}function je(e,t,n){if(l.bindRenderbuffer(l.RENDERBUFFER,e),t.depthBuffer){let r=t.depthTexture,i=r&&r.isDepthTexture?r.type:null,a=te(t.stencilBuffer,i),o=t.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;F(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Re(t),a,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Re(t),a,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,a,t.width,t.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,o,l.RENDERBUFFER,e)}else{let e=t.textures;for(let r=0;r<e.length;r++){let i=e[r],a=m.convert(i.format,i.colorSpace),o=m.convert(i.type),s=j(i.internalFormat,a,o,i.normalized,i.colorSpace);F(t)?g.renderbufferStorageMultisampleEXT(l.RENDERBUFFER,Re(t),s,t.width,t.height):n?l.renderbufferStorageMultisample(l.RENDERBUFFER,Re(t),s,t.width,t.height):l.renderbufferStorage(l.RENDERBUFFER,s,t.width,t.height)}}l.bindRenderbuffer(l.RENDERBUFFER,null)}function Me(e,t,n){let r=t.isWebGLCubeRenderTarget===!0;if(d.bindFramebuffer(l.FRAMEBUFFER,e),!(t.depthTexture&&t.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let i=f.get(t.depthTexture);i.__renderTarget=t;let a=r?t.depthTexture.image[0]:t.depthTexture.image;i.__webglTexture&&a.width===t.width&&a.height===t.height||(a.width=t.width,a.height=t.height,t.depthTexture.needsUpdate=!0),r?be(t.depthTexture,0):_e(t.depthTexture,0);let o=i.__webglTexture,s=Re(t),c=r?l.TEXTURE_CUBE_MAP_POSITIVE_X+n:l.TEXTURE_2D,u=t.depthTexture.format===1027?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;if(t.depthTexture.format===1026)F(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else if(t.depthTexture.format===1027)F(t)?g.framebufferTexture2DMultisampleEXT(l.FRAMEBUFFER,u,c,o,0,s):l.framebufferTexture2D(l.FRAMEBUFFER,u,c,o,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ne(e){let t=f.get(e),n=e.isWebGLCubeRenderTarget===!0;if(t.__boundDepthTexture!==e.depthTexture){let n=e.depthTexture;if(t.__depthDisposeCallback&&t.__depthDisposeCallback(),n){let e=()=>{delete t.__boundDepthTexture,delete t.__depthDisposeCallback,n.removeEventListener(`dispose`,e)};n.addEventListener(`dispose`,e),t.__depthDisposeCallback=e}t.__boundDepthTexture=n}if(e.depthTexture&&!t.__autoAllocateDepthBuffer){if(n)for(let n=0;n<6;n++)Me(t.__webglFramebuffer[n],e,n);else e.texture.mipmaps.length>0?Me(t.__webglFramebuffer[0],e,0):Me(t.__webglFramebuffer,e,0)}else if(n){t.__webglDepthbuffer=[];for(let n=0;n<6;n++)if(d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[n]),t.__webglDepthbuffer[n]===void 0)t.__webglDepthbuffer[n]=l.createRenderbuffer(),je(t.__webglDepthbuffer[n],e,!1);else{let r=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,i=t.__webglDepthbuffer[n];l.bindRenderbuffer(l.RENDERBUFFER,i),l.framebufferRenderbuffer(l.FRAMEBUFFER,r,l.RENDERBUFFER,i)}}else if(e.texture.mipmaps.length>0?d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer[0]):d.bindFramebuffer(l.FRAMEBUFFER,t.__webglFramebuffer),t.__webglDepthbuffer===void 0)t.__webglDepthbuffer=l.createRenderbuffer(),je(t.__webglDepthbuffer,e,!1);else{let n=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,r=t.__webglDepthbuffer;l.bindRenderbuffer(l.RENDERBUFFER,r),l.framebufferRenderbuffer(l.FRAMEBUFFER,n,l.RENDERBUFFER,r)}d.bindFramebuffer(l.FRAMEBUFFER,null)}function Pe(e,t,n){let r=f.get(e);t!==void 0&&Ae(r.__webglFramebuffer,e,e.texture,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,0),n!==void 0&&Ne(e)}function Fe(e){let t=e.texture,n=f.get(e),r=f.get(t);e.addEventListener(`dispose`,ie),ne(e);let i=e.textures,a=e.isWebGLCubeRenderTarget===!0,o=i.length>1;if(o||(r.__webglTexture===void 0&&(r.__webglTexture=l.createTexture()),r.__version=t.version,h.memory.textures++),a){n.__webglFramebuffer=[];for(let e=0;e<6;e++)if(t.mipmaps.length>0){n.__webglFramebuffer[e]=[];for(let r=0;r<t.mipmaps.length;r++)n.__webglFramebuffer[e][r]=l.createFramebuffer()}else n.__webglFramebuffer[e]=l.createFramebuffer()}else{if(t.mipmaps.length>0){n.__webglFramebuffer=[];for(let e=0;e<t.mipmaps.length;e++)n.__webglFramebuffer[e]=l.createFramebuffer()}else n.__webglFramebuffer=l.createFramebuffer();if(o)for(let e=0,t=i.length;e<t;e++){let t=f.get(i[e]);t.__webglTexture===void 0&&(t.__webglTexture=l.createTexture(),h.memory.textures++)}if(e.samples>0&&F(e)===!1){n.__webglMultisampledFramebuffer=l.createFramebuffer(),n.__webglColorRenderbuffer=[],d.bindFramebuffer(l.FRAMEBUFFER,n.__webglMultisampledFramebuffer);for(let t=0;t<i.length;t++){let r=i[t];n.__webglColorRenderbuffer[t]=l.createRenderbuffer(),l.bindRenderbuffer(l.RENDERBUFFER,n.__webglColorRenderbuffer[t]);let a=m.convert(r.format,r.colorSpace),o=m.convert(r.type),s=j(r.internalFormat,a,o,r.normalized,r.colorSpace,e.isXRRenderTarget===!0),c=Re(e);l.renderbufferStorageMultisample(l.RENDERBUFFER,c,s,e.width,e.height),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+t,l.RENDERBUFFER,n.__webglColorRenderbuffer[t])}l.bindRenderbuffer(l.RENDERBUFFER,null),e.depthBuffer&&(n.__webglDepthRenderbuffer=l.createRenderbuffer(),je(n.__webglDepthRenderbuffer,e,!0)),d.bindFramebuffer(l.FRAMEBUFFER,null)}}if(a){d.bindTexture(l.TEXTURE_CUBE_MAP,r.__webglTexture),we(l.TEXTURE_CUBE_MAP,t);for(let r=0;r<6;r++)if(t.mipmaps.length>0)for(let i=0;i<t.mipmaps.length;i++)Ae(n.__webglFramebuffer[r][i],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,i);else Ae(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,l.TEXTURE_CUBE_MAP_POSITIVE_X+r,0);k(t)?A(l.TEXTURE_CUBE_MAP):t.mipmaps.length>0&&l.texParameteri(l.TEXTURE_CUBE_MAP,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}else if(o){for(let t=0,r=i.length;t<r;t++){let r=i[t],a=f.get(r),o=l.TEXTURE_2D;(e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(o=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(o,a.__webglTexture),we(o,r),Ae(n.__webglFramebuffer,e,r,l.COLOR_ATTACHMENT0+t,o,0),k(r)&&A(o)}d.unbindTexture()}else{let i=l.TEXTURE_2D;if((e.isWebGL3DRenderTarget||e.isWebGLArrayRenderTarget)&&(i=e.isWebGL3DRenderTarget?l.TEXTURE_3D:l.TEXTURE_2D_ARRAY),d.bindTexture(i,r.__webglTexture),we(i,t),t.mipmaps.length>0)for(let r=0;r<t.mipmaps.length;r++)Ae(n.__webglFramebuffer[r],e,t,l.COLOR_ATTACHMENT0,i,r);else Ae(n.__webglFramebuffer,e,t,l.COLOR_ATTACHMENT0,i,0);k(t)?A(i):t.mipmaps.length>0&&l.texParameteri(i,l.TEXTURE_MAX_LEVEL,t.mipmaps.length-1),d.unbindTexture()}e.depthBuffer&&Ne(e)}function P(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(k(r)&&r.mipmapsAutoUpdate===!0){let t=ee(e),n=f.get(r).__webglTexture;d.bindTexture(t,n),A(t),d.unbindTexture()}}}let Ie=[];function Le(e){if(e.samples>0){if(F(e)===!1){let t=e.textures,n=e.width,r=e.height,i=l.COLOR_BUFFER_BIT,a=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT,o=f.get(e),s=t.length>1;if(s)for(let e=0;e<t.length;e++)d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,null),d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,null,0);d.bindFramebuffer(l.READ_FRAMEBUFFER,o.__webglMultisampledFramebuffer),e.texture.mipmaps.length>0?d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer[0]):d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglFramebuffer);for(let c=0;c<t.length;c++){if(e.resolveDepthBuffer&&(e.depthBuffer&&(i|=l.DEPTH_BUFFER_BIT),e.stencilBuffer&&e.resolveStencilBuffer&&(i|=l.STENCIL_BUFFER_BIT)),s){l.framebufferRenderbuffer(l.READ_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.RENDERBUFFER,o.__webglColorRenderbuffer[c]);let e=f.get(t[c]).__webglTexture;l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0,l.TEXTURE_2D,e,0)}l.blitFramebuffer(0,0,n,r,0,0,n,r,i,l.NEAREST),_===!0&&(Ie.length=0,Ie.push(l.COLOR_ATTACHMENT0+c),e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&Ie.push(a),l.invalidateFramebuffer(l.READ_FRAMEBUFFER,Ie))}if(d.bindFramebuffer(l.READ_FRAMEBUFFER,null),d.bindFramebuffer(l.DRAW_FRAMEBUFFER,null),s)for(let e=0;e<t.length;e++){d.bindFramebuffer(l.FRAMEBUFFER,o.__webglMultisampledFramebuffer),l.framebufferRenderbuffer(l.FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.RENDERBUFFER,o.__webglColorRenderbuffer[e]);let n=f.get(t[e]).__webglTexture;d.bindFramebuffer(l.FRAMEBUFFER,o.__webglFramebuffer),l.framebufferTexture2D(l.DRAW_FRAMEBUFFER,l.COLOR_ATTACHMENT0+e,l.TEXTURE_2D,n,0)}d.bindFramebuffer(l.DRAW_FRAMEBUFFER,o.__webglMultisampledFramebuffer)}else if(e.depthBuffer&&e.storeMultisampledDepthBuffer===!1&&_){let t=e.stencilBuffer?l.DEPTH_STENCIL_ATTACHMENT:l.DEPTH_ATTACHMENT;l.invalidateFramebuffer(l.DRAW_FRAMEBUFFER,[t])}}}function Re(e){return Math.min(p.maxSamples,e.samples)}function F(e){let t=f.get(e);return e.samples>0&&u.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function ze(e){let t=h.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}function Be(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Vt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&et(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):tt(`WebGLTextures: Unsupported texture color space:`,n)),t}function I(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(v.width=e.naturalWidth||e.width,v.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(v.width=e.displayWidth,v.height=e.displayHeight):(v.width=e.width,v.height=e.height),v}this.allocateTextureUnit=he,this.resetTextureUnits=fe,this.getTextureUnits=pe,this.setTextureUnits=me,this.setTexture2D=_e,this.setTexture2DArray=ve,this.setTexture3D=ye,this.setTextureCube=be,this.rebindTextures=Pe,this.setupRenderTarget=Fe,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Le,this.setupDepthRenderbuffer=Ne,this.setupFrameBufferTexture=Ae,this.useMultisampledRTT=F,this.dispose=se}function tu(e,t){function n(n,r=``){let i,a=Vt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var nu=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ru=`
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

}`,iu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new $i(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new qa({vertexShader:nu,fragmentShader:ru,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new H(new Fa(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},au=class extends at{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,u=null,d=null,f=null,p=null,h=null,g=typeof XRWebGLBinding<`u`,_=new iu,v={},b=t.getContextAttributes(),x=null,S=null,C=[],D=[],O=new R,k=null,A=null,ee=new No;ee.viewport=new Qt;let j=new No;j.viewport=new Qt;let te=[ee,j],M=new Ho,ne=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getGripSpace()},this.getHand=function(e){let t=C[e];return t===void 0&&(t=new Pn,C[e]=t),t.getHandSpace()};function re(e){let t=D.indexOf(e.inputSource);if(t===-1)return;let n=C[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ie(){r.removeEventListener(`select`,re),r.removeEventListener(`selectstart`,re),r.removeEventListener(`selectend`,re),r.removeEventListener(`squeeze`,re),r.removeEventListener(`squeezestart`,re),r.removeEventListener(`squeezeend`,re),r.removeEventListener(`end`,ie),r.removeEventListener(`inputsourceschange`,ae);for(let e=0;e<C.length;e++){let t=D[e];t!==null&&(D[e]=null,C[e].disconnect(t))}ne=null,N=null,_.reset();for(let e in v)delete v[e];if(e.setRenderTarget(x),p=null,f=null,d=null,r=null,S=null,ue.stop(),n.isPresenting=!1,e.setPixelRatio(k),e.setSize(O.width,O.height,!1),A!==null){let e=A.camera;e.fov=A.fov,e.zoom=A.zoom,e.updateProjectionMatrix(),A=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&et(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&et(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(r,t)),d},this.getFrame=function(){return h},this.getSession=function(){return r},this.setSession=async function(u){if(r=u,r!==null){if(x=e.getRenderTarget(),r.addEventListener(`select`,re),r.addEventListener(`selectstart`,re),r.addEventListener(`selectend`,re),r.addEventListener(`squeeze`,re),r.addEventListener(`squeezestart`,re),r.addEventListener(`squeezeend`,re),r.addEventListener(`end`,ie),r.addEventListener(`inputsourceschange`,ae),b.xrCompatible!==!0&&await t.makeXRCompatible(),k=e.getPixelRatio(),e.getSize(O),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?E:T,a=b.stencil?y:m);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};d=this.getBinding(),f=d.createProjectionLayer(s),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new en(f.textureWidth,f.textureHeight,{format:w,type:l,depthTexture:new Zi(f.textureWidth,f.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:i};p=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new en(p.framebufferWidth,p.framebufferHeight,{format:w,type:l,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ue.setContext(r),ue.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function ae(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=D.indexOf(n);r>=0&&(D[r]=null,C[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=D.indexOf(n);if(r===-1){for(let e=0;e<C.length;e++)if(e>=D.length){D.push(n),r=e;break}else if(D[e]===null){D[e]=n,r=e;break}if(r===-1)break}let i=C[r];i&&i.connect(n)}}function oe(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=ee.near=t,M.far=j.far=ee.far=n,(ne!==M.near||N!==M.far)&&(r.updateRenderState({depthNear:M.near,depthFar:M.far}),ne=M.near,N=M.far),M.layers.mask=e.layers.mask|6,ee.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let i=e.parent,a=M.cameras;oe(M,i);for(let e=0;e<a.length;e++)oe(a[e],i);M.projectionMatrix.copy(ee.projectionMatrix),M.projectionMatrixInverse.copy(ee.projectionMatrixInverse),A===null&&e.isPerspectiveCamera&&(A={camera:e,fov:e.fov,zoom:e.zoom}),se(e,M,i)};function se(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=lt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return s},this.setFoveation=function(e){s=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return v[e]};let ce=null;function le(t,i){if(u=i.getViewerPose(c||a),h=i,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let i=!1;t.length!==M.cameras.length&&(M.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(p!==null)a=p.getViewport(r);else{let t=d.getViewSubImage(f,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=te[n];o===void 0&&(o=new No,o.layers.enable(n),o.viewport=new Qt,te[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(M.matrix.copy(o.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),i===!0&&M.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=v[n];e||(e=new $i,v[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<C.length;e++){let t=D[e],n=C[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ce&&ce(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),h=null}let ue=new rs;ue.setAnimationLoop(le),this.setAnimationLoop=function(e){ce=e},this.dispose=function(){}}},ou=new rn,su=new It;su.set(-1,0,0,0,1,0,0,0,1);function cu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Ua(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ou.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(su),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function lu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?et(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):et(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var uu=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),du=null;function fu(){return du===null&&(du=new Ei(uu,16,16,k,g),du.name=`DFG_LUT`,du.minFilter=o,du.magFilter=o,du.wrapS=t,du.wrapT=t,du.generateMipmaps=!1,du.needsUpdate=!0),du}var pu=class{constructor(e={}){let{canvas:t=Xe(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:u=!1,powerPreference:d=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:h=!1,outputBufferType:b=l}=e;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);x=n.getContextAttributes().alpha}else x=a;let S=b,C=new Set([ee,A,O]),w=new Set([l,m,f,y,_,v]),T=new Uint32Array(4),E=new Int32Array(4),D={textures:[],min:[],max:[],resolution:[]},k=null,j=null,te=[],M=[],ne=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let N=this,re=!1,ie=null,ae=null,oe=null,se=null;this._outputColorSpace=Be;let ce=0,le=0,ue=null,de=-1,fe=null,pe=new Qt,me=new Qt,he=null,ge=new B(0),_e=0,ve=t.width,ye=t.height,be=1,xe=null,Se=null,Ce=new Qt(0,0,ve,ye),we=new Qt(0,0,ve,ye),Te=!1,Ee=new zi,De=new Vi,Oe=!1,ke=!1,Ae=new rn,je=new z,Me=new Qt,Ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function Fe(){return ue===null?be:1}let P=n;function Ie(e,n){return t.getContext(e,n)}let Le,Re,F,ze,I,Ve,He,Ue,We,Ge,qe,Je,Ye,Ze,$e,nt,it,at,ot,st,ct,lt,ut;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:u,powerPreference:d,failIfMajorPerformanceCaveat:p};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,pt,!1),t.addEventListener(`webglcontextrestored`,mt,!1),t.addEventListener(`webglcontextcreationerror`,ht,!1),P===null){let t=`webgl2`;if(P=Ie(t,e),P===null)throw Ie(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}dt()}catch(e){throw t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),tt(`WebGLRenderer: `+e.message),e}function dt(){Le=new Ns(P),Le.init(),ct=new tu(P,Le),Re=new ps(P,Le,e,ct),F=new $l(P,Le),Re.reversedDepthBuffer&&h&&F.buffers.depth.setReversed(!0),ae=P.createFramebuffer(),oe=P.createFramebuffer(),se=P.createFramebuffer(),ze=new Is(P),I=new Nl,Ve=new eu(P,Le,F,I,Re,ct,ze),He=new Ms(N),Ue=new is(P),lt=new ds(P,Ue),We=new Ps(P,Ue,ze,lt),Ge=new Rs(P,We,Ue,lt,ze),at=new Ls(P,Re,Ve),$e=new ms(I),qe=new Ml(N,He,Le,Re,lt,$e),Je=new cu(N,I),Ye=new Ll,Ze=new Wl(Le),it=new us(N,He,F,Ge,x,s),nt=new Ql(N,Ge,Re),ut=new lu(P,ze,Re,F),ot=new fs(P,Le,ze),st=new Fs(P,Le,ze),ze.programs=qe.programs,N.capabilities=Re,N.extensions=Le,N.properties=I,N.renderLists=Ye,N.shadowMap=nt,N.state=F,N.info=ze}S!==1009&&(ne=new Bs(S,t.width,t.height,o,r,i));let ft=new au(N,P);this.xr=ft,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Le.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return be},this.setPixelRatio=function(e){e!==void 0&&(be=e,this.setSize(ve,ye,!1))},this.getSize=function(e){return e.set(ve,ye)},this.setSize=function(e,n,r=!0){ft.isPresenting?et(`WebGLRenderer: Can't change size while VR device is presenting.`):(ve=e,ye=n,t.width=Math.floor(e*be),t.height=Math.floor(n*be),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ne!==null&&ne.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ve*be,ye*be).floor()},this.setDrawingBufferSize=function(e,n,r){ve=e,ye=n,be=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(S===1009)tt(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){et(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ne.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(pe)},this.getViewport=function(e){return e.copy(Ce)},this.setViewport=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),F.viewport(pe.copy(Ce).multiplyScalar(Fe()).round())},this.getScissor=function(e){return e.copy(we)},this.setScissor=function(e,t,n,r){e.isVector4?we.set(e.x,e.y,e.z,e.w):we.set(e,t,n,r),F.scissor(me.copy(we).multiplyScalar(Fe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(e){F.setScissorTest(Te=e)},this.setOpaqueSort=function(e){xe=e},this.setTransparentSort=function(e){Se=e},this.getClearColor=function(e){return e.copy(it.getClearColor())},this.setClearColor=function(){it.setClearColor(...arguments)},this.getClearAlpha=function(){return it.getClearAlpha()},this.setClearAlpha=function(){it.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ue!==null){let t=ue.texture.format;e=C.has(t)}if(e){let e=ue.texture.type,t=w.has(e),n=it.getClearColor(),r=it.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(T[0]=i,T[1]=a,T[2]=o,T[3]=r,P.clearBufferuiv(P.COLOR,0,T)):(E[0]=i,E[1]=a,E[2]=o,E[3]=r,P.clearBufferiv(P.COLOR,0,E))}else r|=P.COLOR_BUFFER_BIT}t&&(r|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&P.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),ie=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,pt,!1),t.removeEventListener(`webglcontextrestored`,mt,!1),t.removeEventListener(`webglcontextcreationerror`,ht,!1),it.dispose(),Ye.dispose(),Ze.dispose(),Ve.dispose(),I.dispose(),He.dispose(),Ge.dispose(),We.dispose(),lt.dispose(),ut.dispose(),qe.dispose(),ft.dispose(),ft.removeEventListener(`sessionstart`,St),ft.removeEventListener(`sessionend`,Ct),wt.stop()};function pt(e){e.preventDefault(),Qe(`WebGLRenderer: Context Lost.`),re=!0}function mt(){Qe(`WebGLRenderer: Context Restored.`),re=!1;let e=ze.autoReset,t=nt.enabled,n=nt.autoUpdate,r=nt.needsUpdate,i=nt.type;dt(),ze.autoReset=e,nt.enabled=t,nt.autoUpdate=n,nt.needsUpdate=r,nt.type=i}function ht(e){tt(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function gt(e){let t=e.target;t.removeEventListener(`dispose`,gt),_t(t)}function _t(e){vt(e),I.remove(e)}function vt(e){let t=I.get(e).programs;t!==void 0&&(t.forEach(function(e){qe.releaseProgram(e)}),e.isShaderMaterial&&qe.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Ne);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Nt(e,t,n,r,i);F.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=We.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;lt.setup(i,r,s,n,c);let h,g=ot;if(c!==null&&(h=Ue.get(c),g=st,g.setIndex(h)),i.isMesh)r.wireframe===!0?(F.setLineWidth(r.wireframeLinewidth*Fe()),g.setMode(P.LINES)):g.setMode(P.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),F.setLineWidth(e*Fe()),i.isLineSegments?g.setMode(P.LINES):i.isLineLoop?g.setMode(P.LINE_LOOP):g.setMode(P.LINE_STRIP)}else i.isPoints?g.setMode(P.POINTS):i.isSprite&&g.setMode(P.TRIANGLES);if(i.isBatchedMesh){if(Le.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Ue.get(c).bytesPerElement:1,o=I.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(P,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function yt(e,t,n,r){ie!==null&&e.isNodeMaterial&&ie.setObject(r,e),Oe===!0&&$e.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,jt(e,t,r),e.side=0,e.needsUpdate=!0,jt(e,t,r),e.side=2):jt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),ie!==null&&ie.renderStart(e,t,n),j=Ze.get(n),j.init(t),M.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),ie!==null&&ie.updateLights(j.state.lightsArray),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),Oe===!0&&$e.setGlobalState(this.clippingPlanes,t),ie!==null&&nt.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];yt(o,n,t,e),r.add(o)}else yt(i,n,t,e),r.add(i)}}),j=M.pop(),ie!==null&&ie.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=I.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Le.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let bt=null;function xt(e){bt&&bt(e)}function St(){wt.stop()}function Ct(){wt.start()}let wt=new rs;wt.setAnimationLoop(xt),typeof self<`u`&&wt.setContext(self),this.setAnimationLoop=function(e){bt=e,ft.setAnimationLoop(e),e===null?wt.stop():wt.start()},ft.addEventListener(`sessionstart`,St),ft.addEventListener(`sessionend`,Ct),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){tt(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(re===!0)return;ie!==null&&ie.renderStart(e,t);let n=ft.enabled===!0&&ft.isPresenting===!0,r=ne!==null&&(ue===null||n)&&ne.begin(N,ue);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ft.enabled===!0&&ft.isPresenting===!0&&(ne===null||ne.isCompositing()===!1)&&(ft.cameraAutoUpdate===!0&&ft.updateCamera(t),t=ft.getCamera()),e.isScene===!0&&e.onBeforeRender(N,e,t,ue),j=Ze.get(e,M.length),j.init(t),j.state.textureUnits=Ve.getTextureUnits(),M.push(j),Ae.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?De.setFromArrayCamera(t):Ee.setFromProjectionMatrix(Ae,Ke,t.reversedDepth),ke=this.localClippingEnabled,Oe=$e.init(this.clippingPlanes,ke),k=Ye.get(e,te.length),k.init(),te.push(k),this.info.render.frame++,ft.enabled===!0&&ft.isPresenting===!0){let e=N.xr.getDepthSensingMesh();e!==null&&Tt(e,t,-1/0,N.sortObjects)}Tt(e,t,0,N.sortObjects),k.finish(),ie!==null&&ie.updateLights(j.state.lightsArray),N.sortObjects===!0&&k.sort(xe,Se),Pe=ft.enabled===!1||ft.isPresenting===!1||ft.hasDepthSensing()===!1,Pe&&it.addToRenderList(k,e),this.info.autoReset===!0&&this.info.reset(),Oe===!0&&$e.beginShadows();let i=j.state.shadowsArray;if(nt.render(i,e,t),Oe===!0&&$e.endShadows(),(r&&ne.hasRenderPass())===!1){let n=k.opaque,r=k.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Dt(n,r,e,a)}Pe&&it.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Et(k,e,n,n.viewport)}}else r.length>0&&Dt(n,r,e,t),Pe&&it.render(e),Et(k,e,t)}ue!==null&&le===0&&(Ve.updateMultisampleRenderTarget(ue),Ve.updateRenderTargetMipmap(ue)),r&&ne.end(N),e.isScene===!0&&e.onAfterRender(N,e,t),lt.resetDefaultState(),de=-1,fe=null,M.pop(),M.length>0?(j=M[M.length-1],Ve.setTextureUnits(j.state.textureUnits),Oe===!0&&$e.setGlobalState(N.clippingPlanes,j.state.camera)):j=null,te.pop(),k=te.length>0?te[te.length-1]:null,ie!==null&&ie.renderEnd()};function Tt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Me.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ae);let i=Ge.update(e),a=e.material;a.visible&&k.push(e,i,a,n,Me.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?De:Ee;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ge.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Me.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Me.copy(e.boundingSphere.center)),Me.applyMatrix4(e.matrixWorld).applyMatrix4(Ae)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&k.push(e,i,c,n,Me.z,s,t)}}else a.visible&&k.push(e,i,a,n,Me.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)Tt(i[e],t,n,r)}function Et(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Oe===!0&&$e.setGlobalState(N.clippingPlanes,n),r&&F.viewport(pe.copy(r)),i.length>0&&Ot(i,t,n),a.length>0&&Ot(a,t,n),o.length>0&&Ot(o,t,n),F.buffers.depth.setTest(!0),F.buffers.depth.setMask(!0),F.buffers.color.setMask(!0),F.setPolygonOffset(!1)}function Dt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=Le.has(`EXT_color_buffer_half_float`)||Le.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new en(1,1,{generateMipmaps:!0,type:e?g:l,minFilter:c,samples:Math.max(4,Re.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Vt.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||pe;a.setSize(o.z*N.transmissionResolutionScale,o.w*N.transmissionResolutionScale);let s=N.getRenderTarget(),u=N.getActiveCubeFace(),d=N.getActiveMipmapLevel();N.setRenderTarget(a),N.getClearColor(ge),_e=N.getClearAlpha(),_e<1&&N.setClearColor(16777215,.5),N.clear(),Pe&&it.render(n);let f=N.toneMapping;N.toneMapping=0;let p=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Oe===!0&&$e.setGlobalState(N.clippingPlanes,r),Ot(e,n,r),Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a),Le.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,kt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Ve.updateMultisampleRenderTarget(a),Ve.updateRenderTargetMipmap(a))}N.setRenderTarget(s,u,d),N.setClearColor(ge,_e),p!==void 0&&(r.viewport=p),N.toneMapping=f}function Ot(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&kt(o,t,n,s,l,c)}}function kt(e,t,n,r,i,a){ie!==null&&i.isNodeMaterial&&ie.setObject(e,i),e.onBeforeRender(N,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(N,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,N.renderBufferDirect(n,t,r,i,e,a),i.side=2):N.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(N,t,n,r,i,a)}function At(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function jt(e,t,n){t.isScene!==!0&&(t=Ne);let r=I.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=qe.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=qe.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=He.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,gt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return R(e,s),d}else s.uniforms=qe.getUniforms(e),ie!==null&&e.isNodeMaterial&&ie.build(e,n,s),e.onBeforeCompile(s,N),d=qe.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=$e.uniform),R(e,s),r.needsLights=Ft(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=At(j.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Mt(e,t,n,r,i){let a=I.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=jt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function L(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Yc.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function R(e,t){let n=I.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Nt(e,t,n,r,i){t.isScene!==!0&&(t=Ne),Ve.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ue===null?N.outputColorSpace:ue.isXRRenderTarget===!0?ue.texture.colorSpace:Vt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=He.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ue===null||ue.isXRRenderTarget===!0)&&(h=N.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=I.get(r),y=j.state.lights;if(Oe===!0&&(ke===!0||e!==fe)){let t=e===fe&&r.id===de;$e.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==$e.numPlanes||v.numIntersection!==$e.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===At(j.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let S=v.currentProgram;(b===!0||x===!0)&&(S=x===!0?Mt(r,t,i,s,h):jt(r,t,i),ie&&r.isNodeMaterial&&ie.onUpdateProgram(r,S,v));let C=!1,w=!1,T=!1,E=S.getUniforms(),O=v.uniforms;if(F.useProgram(S.program)&&(C=!0,w=!0,T=!0),r.id!==de&&(de=r.id,w=!0),C||fe!==e){F.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),E.setValue(P,`projectionMatrix`,e.projectionMatrix),E.setValue(P,`viewMatrix`,e.matrixWorldInverse);let t=E.map.cameraPosition;t!==void 0&&t.setValue(P,je.setFromMatrixPosition(e.matrixWorld)),Re.logarithmicDepthBuffer&&E.setValue(P,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&E.setValue(P,`isOrthographic`,e.isOrthographicCamera===!0),fe!==e&&(fe=e,w=!0,T=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&E.setValue(P,`sunShadowMap`,y.state.sunShadowMap,Ve),y.state.directionalShadowMap.length>0&&E.setValue(P,`directionalShadowMap`,y.state.directionalShadowMap,Ve),y.state.spotShadowMap.length>0&&E.setValue(P,`spotShadowMap`,y.state.spotShadowMap,Ve),y.state.pointShadowMap.length>0&&E.setValue(P,`pointShadowMap`,y.state.pointShadowMap,Ve)),i.isSkinnedMesh){E.setOptional(P,i,`bindMatrix`),E.setOptional(P,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),E.setValue(P,`boneTexture`,e.boneTexture,Ve))}i.isBatchedMesh&&(E.setOptional(P,i,`batchingTexture`),E.setValue(P,`batchingTexture`,i._matricesTexture,Ve),E.setOptional(P,i,`batchingIdTexture`),E.setValue(P,`batchingIdTexture`,i._indirectTexture,Ve),E.setOptional(P,i,`batchingColorTexture`),i._colorsTexture!==null&&E.setValue(P,`batchingColorTexture`,i._colorsTexture,Ve));let k=n.morphAttributes;if((k.position!==void 0||k.normal!==void 0||k.color!==void 0)&&at.update(i,n,S),(w||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,E.setValue(P,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(O.envMapIntensity.value=t.environmentIntensity),O.dfgLUT!==void 0&&(O.dfgLUT.value=fu()),w){if(E.setValue(P,`toneMappingExposure`,N.toneMappingExposure),v.needsLights&&Pt(O,T),a&&r.fog===!0&&Je.refreshFogUniforms(O,a),Je.refreshMaterialUniforms(O,r,be,ye,j.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=D,t=0;for(let n of j.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;O.probesSH.value=e.textures,O.probesMin.value=e.min,O.probesMax.value=e.max,O.probesResolution.value=e.resolution}Yc.upload(P,L(v),O,Ve)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Yc.upload(P,L(v),O,Ve),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&E.setValue(P,`center`,i.center),E.setValue(P,`modelViewMatrix`,i.modelViewMatrix),E.setValue(P,`normalMatrix`,i.normalMatrix),E.setValue(P,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];ut.update(n,S),ut.bind(n,S)}}return S}function Pt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Ft(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ce},this.getActiveMipmapLevel=function(){return le},this.getRenderTarget=function(){return ue},this.setRenderTargetTextures=function(e,t,n){let r=I.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),I.get(e.texture).__webglTexture=t,I.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=I.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ue=e,ce=t,le=n;let r=null,i=!1,a=!1;if(e){let o=I.get(e);if(o.__useDefaultFramebuffer!==void 0){F.bindFramebuffer(P.FRAMEBUFFER,o.__webglFramebuffer),pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest,F.viewport(pe),F.scissor(me),F.setScissorTest(he),de=-1;return}if(o.__webglFramebuffer===void 0)Ve.setupRenderTarget(e);else if(o.__hasExternalTextures)Ve.rebindTextures(e,I.get(e.texture).__webglTexture,I.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&I.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Ve.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=I.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Ve.useMultisampledRTT(e)===!1?I.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,pe.copy(e.viewport),me.copy(e.scissor),he=e.scissorTest}else pe.copy(Ce).multiplyScalar(be).floor(),me.copy(we).multiplyScalar(be).floor(),he=Te;if(n!==0&&(r=ae),F.bindFramebuffer(P.FRAMEBUFFER,r)&&F.drawBuffers(e,r),F.viewport(pe),F.scissor(me),F.setScissorTest(he),i){let r=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=I.get(e.textures[t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=I.get(e.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,t.__webglTexture,n)}de=-1};function It(e){let t=I.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Re.textureFormatReadable(e.format),t.__typeReadable=Re.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){F.bindFramebuffer(P.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let u=It(o);if(u.__formatReadable===!1){tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){tt(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&P.readPixels(t,n,r,i,ct.convert(c),ct.convert(l),a)}finally{let e=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=I.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){F.bindFramebuffer(P.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+s);let d=It(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.bufferData(P.PIXEL_PACK_BUFFER,a.byteLength,P.STREAM_READ),P.readPixels(t,n,r,i,ct.convert(l),ct.convert(u),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null);let p=ue===null?null:I.get(ue).__webglFramebuffer;F.bindFramebuffer(P.FRAMEBUFFER,p);let m=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await rt(P,m,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,f),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,a),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(f),P.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Ve.setTexture2D(e,0),P.copyTexSubImage2D(P.TEXTURE_2D,n,0,0,o,s,i,a),F.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=ct.convert(t.format),_=ct.convert(t.type),v;t.isData3DTexture?(Ve.setTexture3D(t,0),v=P.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Ve.setTexture2DArray(t,0),v=P.TEXTURE_2D_ARRAY):(Ve.setTexture2D(t,0),v=P.TEXTURE_2D),F.activeTexture(P.TEXTURE0),F.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,t.flipY),F.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),F.pixelStorei(P.UNPACK_ALIGNMENT,t.unpackAlignment);let y=F.getParameter(P.UNPACK_ROW_LENGTH),b=F.getParameter(P.UNPACK_IMAGE_HEIGHT),x=F.getParameter(P.UNPACK_SKIP_PIXELS),S=F.getParameter(P.UNPACK_SKIP_ROWS),C=F.getParameter(P.UNPACK_SKIP_IMAGES);F.pixelStorei(P.UNPACK_ROW_LENGTH,h.width),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,h.height),F.pixelStorei(P.UNPACK_SKIP_PIXELS,l),F.pixelStorei(P.UNPACK_SKIP_ROWS,u),F.pixelStorei(P.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=I.get(e),r=I.get(t),h=I.get(n.__renderTarget),g=I.get(r.__renderTarget);F.bindFramebuffer(P.READ_FRAMEBUFFER,h.__webglFramebuffer),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(e).__webglTexture,i,d+n),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,I.get(t).__webglTexture,a,m+n)),P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.DEPTH_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||I.has(e)){let n=I.get(e),r=I.get(t);F.bindFramebuffer(P.READ_FRAMEBUFFER,oe),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,se);for(let e=0;e<c;e++)w?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,n.__webglTexture,i),T?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,r.__webglTexture,a),i===0?T?P.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):P.copyTexSubImage2D(v,a,f,p,l,u,o,s):P.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,P.COLOR_BUFFER_BIT,P.NEAREST);F.bindFramebuffer(P.READ_FRAMEBUFFER,null),F.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?P.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):P.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):P.texSubImage2D(P.TEXTURE_2D,a,f,p,o,s,g,_,h);F.pixelStorei(P.UNPACK_ROW_LENGTH,y),F.pixelStorei(P.UNPACK_IMAGE_HEIGHT,b),F.pixelStorei(P.UNPACK_SKIP_PIXELS,x),F.pixelStorei(P.UNPACK_SKIP_ROWS,S),F.pixelStorei(P.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&P.generateMipmap(v),F.unbindTexture()},this.initRenderTarget=function(e){I.get(e).__webglFramebuffer===void 0&&Ve.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Ve.setTextureCube(e,0):e.isData3DTexture?Ve.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Ve.setTexture2DArray(e,0):Ve.setTexture2D(e,0),F.unbindTexture()},this.resetState=function(){ce=0,le=0,ue=null,F.reset(),lt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Ke}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=Vt._getUnpackColorSpace()}},mu=[[9,47,-11,1.6,10,-22,0],[2,24,-5.5,1.7,14,6,0]],hu=[[0,0,0,3.5,18,18,0],[0,-18,.5,2.2,24,24,1],[2,-45,10,1.3,30,30,1],[-1,-75,24,1.2,32,32,1],[1,-105,38,1.3,28,28,1],[6,-125,41,3,20,-35,0],[30,-150,44,1.8,25,-50,0],[60,-185,58,1.6,25,-50,0],[70,-225,62,1.8,25,-55,0],[55,-265,78,1.6,32,-55,0],[40,-300,80,4.5,44,-55,0],[38,-325,80,9,55,-60,0],[48,-350,80,4,36,-50,0],[75,-380,72,1.6,-10,-40,0],[110,-400,70,2,-35,-40,0],[140,-430,74,2.4,10,-50,0],[150,-470,94,1.4,14,-60,0],[148,-512,114,1.4,14,-60,0],[135,-545,124,2.6,-40,-60,0],[110,-575,128,2,-30,-50,0],[85,-610,134,7,8,-60,0],[70,-640,134,3,-20,-40,0],[40,-670,128,2,-10,-15,0],[0,-700,126,2.5,-4,-6,0],[-45,-720,128,2.5,-4,-6,0],[-90,-735,132,2.5,-5,-5,0],[-125,-725,134,1.8,-15,-10,0],[-165,-735,142,1.6,-30,8,0],[-200,-760,150,1.8,-50,-20,0],[-225,-790,152,6,-70,-30,0],[-232,-822,154,2.2,-60,-25,0],[-215,-852,160,1.8,-40,-15,0],[-180,-880,170,1.8,-30,-12,0],[-140,-905,180,1.8,-25,-18,0],[-105,-925,188,2.6,-20,-20,0],[-80,-941,194,6,-14,-14,0],[-56,-957,198,12,-12,-12,0]],gu=[...mu,...hu],_u=1,vu=e=>e*e*(3-2*e);function yu(e){let t=new ma(e.map(e=>new z(e[0],0,e[1])),!1,`centripetal`),n=e.length-1,r=[],i=[],a=[],o=[],s=[],c=[],l=[],u=[],d=new z;for(let f=0;f<n;f++){let p=e[f],m=e[f+1],h=Math.max(2,Math.ceil(Math.hypot(m[0]-p[0],m[1]-p[1])/_u));u.push(r.length);let g=f===n-1?h+1:h;for(let e=0;e<g;e++){let u=e/h,g=vu(u);t.getPoint((f+u)/n,d),r.push(d.x),i.push(d.z),a.push(p[2]+(m[2]-p[2])*g),o.push(p[3]+(m[3]-p[3])*g),s.push(p[4]+(m[4]-p[4])*u),c.push(p[5]+(m[5]-p[5])*u),l.push(p[6]&&m[6]?1:0)}}u.push(r.length-1);let f=r.length,p=new Float32Array(f),m=new Float32Array(f),h=new Float32Array(f);for(let e=1;e<f;e++)p[e]=p[e-1]+Math.hypot(r[e]-r[e-1],i[e]-i[e-1]);for(let e=0;e<f;e++){let t=Math.max(0,e-1),n=Math.min(f-1,e+1),a=r[n]-r[t],o=i[n]-i[t],s=Math.hypot(a,o)||1;m[e]=a/s,h[e]=o/s}return{n:f,cp:u,s:p,tx:m,tz:h,length:p[f-1],x:Float32Array.from(r),z:Float32Array.from(i),y:Float32Array.from(a),w:Float32Array.from(o),riseL:Float32Array.from(s),riseR:Float32Array.from(c),cleft:Uint8Array.from(l)}}var bu=[yu(gu)],xu=bu[0].length-24,Su=(e,t)=>bu[e].s[bu[e].cp[t+mu.length]],Cu=Su(0,0)+2,W=[{name:`一线天`,route:0,point:1,desk:[-10,-1.6]},{name:`玉屏楼 · 迎客松`,route:0,point:11,desk:[-11,4.4]},{name:`鳌鱼峰`,route:0,point:20,desk:[1,-4.4]},{name:`飞来石`,route:0,point:29,desk:[1,-3.4]},{name:`光明顶`,route:0,point:36,desk:[-7,5.2]}].map(e=>{let t=Su(e.route,e.point);return{...e,s:t,deskS:t+e.desk[0],deskOff:e.desk[1]}});function wu(){return{route:0,j:0,t:0,s:0,cx:0,cz:0,tx:0,tz:-1,d:0,lateral:0,y:0,w:1,riseL:0,riseR:0,cleft:0,slope:0}}function Tu(e,t){let n=0,r=e.n-2;for(;n<r;){let i=n+r+1>>1;e.s[i]<=t?n=i:r=i-1}return n}function Eu(e,t,n,r,i,a){let o=bu[t],s=n+1,c=o.x[n]+(o.x[s]-o.x[n])*r,l=o.z[n]+(o.z[s]-o.z[n])*r,u=o.tx[n]+(o.tx[s]-o.tx[n])*r,d=o.tz[n]+(o.tz[s]-o.tz[n])*r,f=Math.hypot(u,d)||1;u/=f,d/=f;let p=i-c,m=a-l;return e.route=t,e.j=n,e.t=r,e.s=o.s[n]+(o.s[s]-o.s[n])*r,e.cx=c,e.cz=l,e.tx=u,e.tz=d,e.d=Math.hypot(p,m),e.lateral=p*d-m*u,e.y=o.y[n]+(o.y[s]-o.y[n])*r,e.w=o.w[n]+(o.w[s]-o.w[n])*r,e.riseL=o.riseL[n]+(o.riseL[s]-o.riseL[n])*r,e.riseR=o.riseR[n]+(o.riseR[s]-o.riseR[n])*r,e.cleft=o.cleft[n],e.slope=(o.y[s]-o.y[n])/(o.s[s]-o.s[n]),e}function Du(e,t,n){let r=bu[e],i=Math.min(r.length,Math.max(0,t)),a=Tu(r,i),o=(i-r.s[a])/(r.s[a+1]-r.s[a]);return Eu(n,e,a,Math.min(1,Math.max(0,o)),0,0),n.d=0,n.lateral=0,n}function Ou(e,t,n,r,i){let a=bu[e],o=1/0,s=0,c=0;for(let e=t-1;e<=t;e++){if(e<0||e>a.n-2)continue;let t=a.x[e],i=a.z[e],l=a.x[e+1]-t,u=a.z[e+1]-i,d=((n-t)*l+(r-i)*u)/(l*l+u*u);d=Math.min(1,Math.max(0,d));let f=n-(t+l*d),p=r-(i+u*d),m=f*f+p*p;m<o&&(o=m,s=e,c=d)}return Eu(i,e,s,c,n,r)}function ku(e,t,n,r,i,a){let o=bu[e],s=Tu(o,Math.max(0,r)),c=Math.min(o.n-1,Tu(o,Math.min(o.length,i))+1),l=1/0,u=s;for(let e=s;e<=c;e++){let r=o.x[e]-t,i=o.z[e]-n,a=r*r+i*i;a<l&&(l=a,u=e)}return Ou(e,u,t,n,a)}var Au=20;function ju(e,t,n,r){return ku(n.route,e,t,n.s-Au,n.s+Au,r)}function Mu(e){let t=.5+.3*Math.sin(e*.37)+.3*Math.sin(e*.13+1.7)*Math.sin(e*.071+.4);return L.clamp(t,0,1)}var Nu=Su(0,1),Pu=Su(0,4);function Fu(e){return L.smoothstep(Math.min(e-Nu,Pu-e),-4,6)}var Iu={sunAzimuth:30,sunElevation:21,sunLight:16767408,sunIntensity:3.4,skyLight:10273023,groundLight:14081264,skyIntensity:1,zenith:5214168,hazeCool:13229042,hazeWarm:16770756,sunGlow:16773590,haze:.0019,cloudY:40,cloudFog:.02,cloudFalloff:.07,cloudLit:16775922,cloudShade:11847400,exposure:1.25,stars:0,snowfall:.35,day:1},Lu={...Iu,sunAzimuth:-30,sunElevation:-9,sunLight:9414872,sunIntensity:.3,skyLight:7640290,groundLight:6782637,skyIntensity:.5,zenith:399159,hazeCool:3033453,hazeWarm:7954300,sunGlow:1711676,haze:.0038,cloudY:38,cloudFog:.023,cloudFalloff:.06,cloudLit:7767730,cloudShade:4412808,exposure:1,stars:1,snowfall:1,day:0},Ru={...Lu,sunElevation:12,sunIntensity:1.38,sunLight:11258623,skyLight:6523084,groundLight:4021127,skyIntensity:.64,zenith:332591,hazeCool:3362418,hazeWarm:8558007,sunGlow:0,cloudLit:10138326,cloudShade:2506091,cloudY:40,cloudFog:.018,haze:.0018,snowfall:.14},zu={...Lu,sunElevation:-6,sunLight:11581148,sunIntensity:.5,skyLight:8166374,groundLight:10004694,skyIntensity:.95,zenith:2046584,hazeCool:8230084,hazeWarm:14195340,sunGlow:7355456,haze:.0032,cloudY:42,cloudFog:.025,cloudLit:10136788,cloudShade:6058150,exposure:1.1,stars:.7,snowfall:.8,day:.25},Bu={...zu,sunElevation:-3.5,sunLight:15908014,sunIntensity:1.2,skyLight:8825072,groundLight:11582692,skyIntensity:1.1,zenith:2380182,hazeCool:10142434,hazeWarm:16753025,sunGlow:12740170,haze:.0026,cloudY:40,cloudFog:.02,cloudFalloff:.07,cloudLit:14471138,cloudShade:8163012,exposure:1.16,stars:.07,snowfall:.6,day:.5},Vu={...Bu,sunElevation:-1.8,sunLight:16762530,sunIntensity:1.5,skyLight:9351412,groundLight:12372200,skyIntensity:1.12,zenith:2515622,hazeCool:11785965,hazeWarm:16756599,sunGlow:16750170,haze:.0022,cloudLit:16047320,cloudShade:9610710,exposure:1.2,stars:0,snowfall:.45,day:.65},Hu={...Vu,sunElevation:-.7,sunLight:16760980,sunIntensity:1.9,zenith:3041446,hazeCool:12376299,hazeWarm:16755830,sunGlow:16755302,haze:.002,cloudLit:16770258,cloudShade:10267864,exposure:1.22,snowfall:.4,day:.75},Uu={...Iu,sunAzimuth:-30,sunElevation:.85,sunLight:16756334,sunIntensity:3,skyIntensity:.95,zenith:2447769,hazeCool:11654122,hazeWarm:16750692,sunGlow:16765315,cloudLit:16773081,cloudShade:7571380,haze:.002,day:.88},Wu=bu[0].length,Gu=[{at:Su(0,0),look:Lu},{at:Su(0,4)+25,look:zu},{at:W[1].s,look:Bu},{at:W[2].s,look:Vu},{at:Wu-130,look:Hu},{at:xu,look:Uu}],Ku=210,qu=[`sunLight`,`skyLight`,`groundLight`,`zenith`,`hazeCool`,`hazeWarm`,`sunGlow`,`cloudLit`,`cloudShade`],Ju=e=>[(e>>16&255)/255,(e>>8&255)/255,(e&255)/255];for(let e of[Iu,Lu,Ru,zu,Bu,Vu,Hu,Uu])for(let t of qu)e[t]=Ju(e[t]);function Yu(e,t,n,r){for(let i in e){let a=e[i],o=t[i];if(Array.isArray(a)){let e=r[i]??(r[i]=[0,0,0]);for(let t=0;t<3;t++)e[t]=a[t]+(o[t]-a[t])*n}else r[i]=a+(o-a)*n}return r}var Xu=e=>e*e*(3-2*e),Zu={uSunDir:{value:new z(1,.4,.5).normalize()},uSunDisc:{value:new z(1,.4,.5).normalize()},uSunGlow:{value:new z(1,1,1)},uHazeCool:{value:new z(1,1,1)},uHazeWarm:{value:new z(1,1,1)},uZenith:{value:new z(.3,.5,.9)},uFog:{value:new Qt(.001,40,.02,.12)},uCloudLit:{value:new z(1,1,1)},uCloudShade:{value:new z(.7,.8,.9)},uStars:{value:0},uMoon:{value:0},uLantern:{value:0},uGold:{value:0},uSnowExtra:{value:0},uTime:{value:0}},Qu=`
uniform vec3 uSunDir;
uniform vec3 uHazeCool;
uniform vec3 uHazeWarm;
uniform vec4 uFog;

vec3 atmosphereColor(vec3 dir) {
  float s = max(dot(dir, uSunDir), 0.0);
  return mix(uHazeCool, uHazeWarm, s * s * s);
}

float atmosphereAmount(vec3 worldPos) {
  vec3 v = worldPos - cameraPosition;
  float dist = length(v);
  float hc = cameraPosition.y - uFog.y;
  float hp = worldPos.y - uFog.y;
  float steep = abs(v.y) / max(dist, 1e-3);
  float cloud;
  if (steep < 1e-3) {
    cloud = dist * min(1.0, exp(-uFog.w * hc));
  } else {
    float below = abs(min(hc, 0.0) - min(hp, 0.0));
    float above = abs(exp(-uFog.w * max(hc, 0.0)) - exp(-uFog.w * max(hp, 0.0))) / uFog.w;
    cloud = (below + above) / steep;
  }
  float amount = 1.0 - exp(-(dist * uFog.x + cloud * uFog.z));
  // 从云上往下看，沉在云面以下的东西直接化进云里，不露出和云面相交的那条线
  float sunk = 1.0 - smoothstep(uFog.y - 3.0, uFog.y + 9.0, worldPos.y);
  float watching = smoothstep(uFog.y + 2.0, uFog.y + 12.0, cameraPosition.y);
  return max(amount, sunk * watching);
}

vec3 applyAtmosphere(vec3 color, vec3 worldPos) {
  return mix(color, atmosphereColor(normalize(worldPos - cameraPosition)), atmosphereAmount(worldPos));
}
`;as.fog_pars_vertex=`
#ifdef USE_FOG
  varying vec3 vWorldPos;
#endif
`,as.fog_vertex=`
#ifdef USE_FOG
  vWorldPos = cameraPosition + transpose(mat3(viewMatrix)) * mvPosition.xyz;
#endif
`,as.fog_pars_fragment=`
#ifdef USE_FOG
  varying vec3 vWorldPos;
  ${Qu}
#endif
`,as.fog_fragment=`
#ifdef USE_FOG
  gl_FragColor.rgb = applyAtmosphere(gl_FragColor.rgb, vWorldPos);
#endif
`;var $u=`vec3 CustomToneMapping( vec3 color ) { return color; }`,ed=as.tonemapping_pars_fragment.includes($u);as.tonemapping_pars_fragment=as.tonemapping_pars_fragment.replace($u,`
vec3 CustomToneMapping( vec3 color ) {
  // 这两组数是 AgX 的（和 three.js 自带的 AgXToneMapping 里的一样）：inset 把颜色往中间收，outset 再放开
  const mat3 inset = mat3(
    vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
    vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
    vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
  );
  const mat3 outset = mat3(
    vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
    vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
    vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
  );
  // 0.6 是 three.js 的 ACES 里就有的：整体提亮一点，和原来保持一样
  color = inset * ( LINEAR_SRGB_TO_LINEAR_REC2020 * ( color * toneMappingExposure / 0.6 ) );
  color = pow( clamp( RRTAndODTFit( color ), 0.0, 1.0 ), vec3( 1.0 / 2.2 ) );
  color = pow( max( outset * color, vec3( 0.0 ) ), vec3( 2.2 ) );
  return clamp( LINEAR_REC2020_TO_LINEAR_SRGB * color, 0.0, 1.0 );
}
`);function td(e,t=`atmo`,n){return e.onBeforeCompile=e=>{Object.assign(e.uniforms,Zu),n?.(e)},e.customProgramCacheKey=()=>t,e}var nd=`
uniform vec3 uZenith;
uniform vec3 uSunGlow;
uniform vec3 uSunDisc;

vec3 skyColor(vec3 dir, float eyeY, float stars) {
  vec3 haze = atmosphereColor(dir);
  float up = max(dir.y, 0.0);
  vec3 color = mix(haze, uZenith, smoothstep(-0.06, 0.87, sqrt(up)));
  color += stars;

  // 太阳和它周围的光晕
  float s = max(dot(dir, uSunDisc), 0.0);
  float disc = smoothstep(0.99918, 0.99934, s);
  color += uSunGlow * (disc * 2.35 + pow(s, 580.0) * 0.5 + pow(s, 48.0) * 0.24 + pow(s, 8.0) * 0.1);

  // 人在云雾里时，抬头只能看到头顶这一层雾
  float hc = eyeY - uFog.y;
  float overhead = max(-hc, 0.0) + exp(-uFog.w * max(hc, 0.0)) / uFog.w;
  float veil = 1.0 - exp(-uFog.z * overhead / max(dir.y, 0.04));
  float horizon = smoothstep(-0.012, 0.014, dir.y);
  return mix(haze + uSunGlow * pow(s, 8.0) * 0.14, color, horizon * (1.0 - veil));
}
`;function rd(e){let t=new qa({uniforms:{...Zu,uNoise:{value:e}},side:1,depthTest:!1,depthWrite:!1,vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uStars;
      uniform float uMoon;
      uniform float uTime;
      uniform sampler2D uNoise;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      ${Qu}
      ${nd}
      float hash(vec3 p) {
        p = fract(p * 0.1031);
        p += dot(p, p.zyx + 31.32);
        return fract((p.x + p.y) * p.z);
      }
      // 同一片天由疏密、亮度不同的两层星点组成。以视角算大小，转动相机时星点固定在天球上。
      float starsAt(vec3 cell, float chance) {
        float pick = hash(floor(cell));
        float r = length(fract(cell) - 0.5);
        float core = 1.0 - smoothstep(0.0, 0.29, r);
        return step(chance, pick) * core * (0.82 + 0.18 * sin(uTime * 1.3 + pick * 1190.0));
      }
      vec3 moonlight(vec3 dir) {
        vec3 right = normalize(cross(uSunDisc, vec3(0.0, 1.0, 0.0)));
        vec2 p = vec2(dot(dir, right), dot(dir, cross(right, uSunDisc))) / 0.029;
        float r = length(p);
        float haze = 0.25 * exp(-0.26 * r) + 0.32 * exp(-1.29 * r);
        // 月海和环形山只在月面内取样，外圈的晕在后面会被云丝遮住。
        float light = 0.0;
        if (r < 1.08) {
          vec2 uv = vec2(0.33, 0.54) + p * 0.085;
          float maria = textureLod(uNoise, uv, 0.0).g * 0.67 + textureLod(uNoise, uv * 4.0, 0.0).r * 0.33;
          light = (0.76 - 0.32 * smoothstep(0.33, 0.68, maria)) * (1.0 - smoothstep(0.955, 1.03, r));
        }
        return vec3(0.56, 0.75, 1.0) * haze + vec3(1.18, 1.03, 0.83) * light;
      }
      void main() {
        vec3 dir = normalize(vDir);
        float stars = 0.0;
        if (uStars > 0.01) {
          float bright = starsAt(dir * 118.0, 0.995);
          float faint = starsAt(dir * 224.0 + 17.4, 0.985);
          stars = uStars * (bright * 0.94 + faint * 0.58) * smoothstep(0.045, 0.33, dir.y);
        }

        vec3 color = skyColor(dir, cameraPosition.y, stars);

        // 投影到头顶的一层云纱。横着拉开的云絮随视线压向地平线，朝阳一侧透出杏色的底光。
        vec2 sky = dir.xz / (max(0.0, dir.y) + 0.115);
        vec2 wind = vec2(0.0018, -0.00032) * uTime;
        vec2 uv = mat2(0.084, 0.195, 0.158, -0.13) * sky + wind;
        vec4 low = texture2D(uNoise, uv * 0.42);
        uv.y += (low.r - 0.5) * 0.115;
        vec4 mid = texture2D(uNoise, uv);
        vec4 high = texture2D(uNoise, uv * vec2(1.8, 3.2) - wind);
        float shape = low.g * 0.38 + mid.r * 0.37 + mid.a * 0.12 + high.g * 0.13;
        float sun = max(dot(dir, uSunDisc), 0.0);
        if (uMoon > 0.5 && sun > 0.5) color += moonlight(dir);
        float lit = pow(sun, 3.0);
        vec3 edge = mix(uCloudLit, uHazeWarm + uSunGlow * 0.29, lit);
        vec3 ink = mix(edge, mix(uCloudShade, uHazeWarm, lit * 0.68), smoothstep(0.51, 0.87, shape));
        float weight = smoothstep(0.012, 0.15, dir.y) * (1.0 - smoothstep(0.991, 0.999, sun));
        weight *= smoothstep(0.38, 0.72, shape) * (0.56 + 0.24 * lit) * (1.0 - 0.48 * uMoon);
        color = mix(color, ink, weight * smoothstep(uFog.y - 12.0, uFog.y + 28.0, cameraPosition.y));

        // 加一点点噪点，免得大片渐变出现色带
        color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
        // 太阳那一块算出来比纯白还亮，在这里截到纯白。直接画到屏幕时本来就存不下、会被截掉，所以画面不变。
        // 画进 16 位的中间图（见 post.js）时这些数是存得下的：不截的话，挡在太阳前面的栏杆、树枝，
        // 边上会被那几个特别亮的采样点"吃"掉一圈。所以太阳"比白亮出多少"不留在画面里，
        // 柔光要用的时候，照上面的 skyColor 自己再算一遍（见 glow.js）
        gl_FragColor = vec4(clamp(color, 0.0, 1.0), 1.0);
      }
    `}),n=new H(new Ia(100,32,20),t);return n.renderOrder=-1,n.frustumCulled=!1,n}function id(e){let t=new Fa(4200,4200,104,104);t.rotateX(-Math.PI/2);let n=new H(t,new qa({uniforms:{...Zu,uNoise:{value:e}},transparent:!0,vertexShader:`
      uniform sampler2D uNoise;
      uniform vec4 uFog;
      uniform float uTime;
      varying vec3 vWorldPos;
      float billow(vec2 p) {
        vec2 drift = vec2(uTime * 0.6, uTime * 0.25);
        float big = textureLod(uNoise, (p + drift) * 0.0012, 0.0).r;
        float mid = textureLod(uNoise, (p - drift * 1.7) * 0.0043, 0.0).g;
        return big * 0.72 + mid * 0.28;
      }
      void main() {
        vec3 p = position;
        p.y = uFog.y + (billow(p.xz) - 0.5) * 38.0;
        vWorldPos = p;
        gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      uniform vec3 uSunGlow;
      uniform float uGold;
      varying vec3 vWorldPos;
      ${Qu}
      float billow(vec2 p) {
        vec2 drift = vec2(uTime * 0.6, uTime * 0.25);
        float big = texture2D(uNoise, (p + drift) * 0.0012).r;
        float mid = texture2D(uNoise, (p - drift * 1.7) * 0.0043).g;
        float fine = texture2D(uNoise, (p + drift * 2.5) * 0.013).a;
        return sqrt(max(0.001, big * 0.67 + mid * 0.28 + fine * 0.05)) * 1.22 - 0.29;
      }
      void main() {
        vec2 p = vWorldPos.xz;
        float h = billow(p);
        float e = 6.0;
        vec3 n = normalize(vec3((h - billow(p + vec2(e, 0.0))) * 49.0, e, (h - billow(p + vec2(0.0, e))) * 49.0));
        float lit = dot(n, uSunDir) + (h - 0.5) * 0.9;
        vec3 color = mix(uCloudShade, uCloudLit, smoothstep(-0.1, 0.55, lit));
        // 逆光看过去，云的边缘被太阳照透
        vec3 view = normalize(vWorldPos - cameraPosition);
        float towardSun = max(dot(view, uSunDir), 0.0);
        float crest = smoothstep(0.39, 0.78, h) * smoothstep(0.0, 0.42, lit);
        color += uSunGlow * pow(towardSun, 6.0) * (0.13 + 0.22 * uGold * crest);

        // 云面本身不算"沉在云里"，只叠加沿途的雾
        vec3 hazePos = vec3(vWorldPos.x, max(vWorldPos.y, uFog.y + 9.0), vWorldPos.z);
        float veil = atmosphereAmount(hazePos);
        color = mix(color, atmosphereColor(view), veil * mix(0.46, 1.0, smoothstep(0.87, 1.0, veil)));
        color += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;

        // 路有一段正好和云面一样高。云面起伏着飘过来时会漫到路上，近看就是一大片没有纹理的色块。
        // 贴着人、又和人差不多高的那片云，本来就该是雾而不是"海面"：让它淡掉，
        // 只有远处的、或者明显在脚下的云面才画出来。
        float nearby = smoothstep(70.0, 190.0, length(vWorldPos - cameraPosition));
        float below = smoothstep(7.0, 22.0, cameraPosition.y - vWorldPos.y);
        float solid = max(nearby, below);
        if (solid < 0.004) discard;
        gl_FragColor = vec4(color, solid);
      }
    `}));return n.frustumCulled=!1,n.renderOrder=-.5,n}function ad(e){let t=new Mn,n=new qa({uniforms:{...Zu,uNoise:{value:e}},transparent:!0,depthWrite:!1,side:2,forceSinglePass:!0,vertexShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      void main() {
        vUv = uv;
        vPos = (modelMatrix * vec4(position, 1.0)).xyz;
        gl_Position = projectionMatrix * viewMatrix * vec4(vPos, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vUv;
      varying vec3 vPos;
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform vec3 uCloudLit;
      uniform vec3 uCloudShade;
      ${Qu}
      void main() {
        vec3 dir = vPos - cameraPosition;
        float dist = length(dir);
        vec2 p = vUv * vec2(3.2, 0.45) + vec2(uTime * 0.004, vPos.x * 0.0018);
        vec4 a = texture2D(uNoise, p);
        vec4 b = texture2D(uNoise, 1.74 * p - vec2(uTime * 0.01, 0.0));
        float h = vUv.y + 0.24 * (a.r - 0.5) + 0.06 * (b.g - 0.5);
        float fog = (1.0 - smoothstep(0.03, 0.34, abs(h - 0.51))) * (0.25 + 0.52 * a.g + 0.2 * b.a);
        fog *= smoothstep(0.0, 0.19, min(vUv.x, 1.0 - vUv.x)) * smoothstep(24.0, 72.0, dist);
        vec3 ink = mix(uCloudShade, uCloudLit, smoothstep(0.27, 0.68, h));
        gl_FragColor = vec4(mix(ink, atmosphereColor(normalize(dir)), 0.37), fog * exp(-dist * uFog.x));
      }
    `}),r=new Fa(1,1);for(let[e,i,a,o,s]of[[99,104,490,86,-.18],[145,135,585,59,.17],[231,162,650,73,-.1]]){let c=new H(r,n);c.position.set(-56+.866*e,i,-957-e*.5),c.rotation.y=-Math.PI/3+s,c.scale.set(a,o,1),c.renderOrder=-.25,t.add(c)}return t.userData.range=600,t}var od=3600,sd=24,cd=2800,ld=90;function ud(){let e={...Zu,uScale:{value:1},uSize:{value:1},uFallen:{value:0},uDrift:{value:new R},uStreak:{value:0},uVelocity:{value:new z}},t=20261109,n=()=>(t=t*1664525+1013904223>>>0,t/4294967296),r=(t,r,i,a)=>{let o=new Float32Array(t*3),s=new Float32Array(t);for(let e=0;e<t;e++)o[e*3]=n()*r,o[e*3+1]=n()*r,o[e*3+2]=n()*r,s[e]=n();let c=new Pr;c.setAttribute(`position`,new br(o,3)),c.setAttribute(`seed`,new br(s,1));let l=new qi(c,new qa({uniforms:{...e,uBox:{value:r},uBig:{value:i},uDim:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
        attribute float seed;
        uniform float uTime;
        uniform float uBox;
        uniform float uBig;
        uniform float uDim;
        uniform float uScale;
        uniform float uSize;
        uniform float uFallen;
        uniform float uStreak;
        uniform vec2 uDrift;
        uniform vec3 uVelocity;
        uniform vec3 uSunDir;
        uniform float uGold;
        varying float vLit;
        varying float vAlpha;
        varying vec2 vAlong;
        varying float vStretch;
        void main() {
          vec3 p = position;
          // 每片雪落下的快慢和兜风的本领各不相同。
          float fall = 0.55 + seed * 0.5;
          float sail = 0.65 + fract(seed * 17.0) * 0.7;
          float softness = fract(seed * 31.0);
          vec2 rate = vec2(0.4 + seed, 0.3 + seed * 0.7);
          vec2 phase = uTime * rate + seed * vec2(40.0, 17.0);
          p.y -= uFallen * fall;
          p.xz += uDrift * sail + 0.5 * vec2(sin(phase.x), cos(phase.y));
          p = mod(p - cameraPosition, uBox) - uBox * 0.5 + cameraPosition;
          vLit = uGold * pow(max(dot(normalize(p - cameraPosition), uSunDir), 0.0), 5.0);
          vec4 mv = viewMatrix * vec4(p, 1.0);
          float depth = -mv.z;
          float size = uScale * uSize * uBig * (0.025 + seed * 0.026 + softness * 0.011) / max(depth, 0.1);
          // 把这片雪此刻的速度投到画面上。迎面飘来的拖影短，横过眼前的拖影长。
          vec3 velocity = uVelocity * vec3(sail, fall, sail);
          velocity.xz += 0.5 * rate * vec2(cos(phase.x), -sin(phase.y));
          vec3 v = mat3(viewMatrix) * velocity;
          vec2 screen = v.xy + mv.xy * (v.z / max(depth, 0.1));
          float speed = length(screen);
          vAlong = speed > 0.001 ? screen / speed : vec2(0.0, -1.0);
          vStretch = 1.0 + uStreak * min(1.5, speed * 0.38);
          gl_PointSize = clamp(size * vStretch, 1.0, 26.0);
          // 贴到脸上的大雪片更虚，留出视线；远处的小雪点淡出。
          float focus = smoothstep(0.6, 3.4, depth) * (1.0 - smoothstep(uBox * 0.3, uBox * 0.5, depth));
          vAlpha = focus * uDim * clamp(size, 0.4, 1.0) * (1.0 - 0.24 * softness);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vStretch;
        varying float vAlpha;
        varying float vLit;
        varying vec2 vAlong;
        void main() {
          vec2 p = vec2(gl_PointCoord.x - 0.5, 0.5 - gl_PointCoord.y);
          // 顺着落下的方向拉长：整个点放大了，横着的方向再收回原来的粗细
          float d = length(vec2(dot(p, vAlong), dot(p, vec2(-vAlong.y, vAlong.x)) * vStretch)) * 2.0;
          float a = (1.0 - smoothstep(0.3, 1.0, d)) * vAlpha * 0.85;
          gl_FragColor = vec4(mix(vec3(0.95, 0.97, 1.0), vec3(1.0, 0.89, 0.67), vLit), min(1.0, a * (1.0 + vLit * 0.55)));
        }
      `}));return l.frustumCulled=!1,l.renderOrder=10,l};return{near:r(od,sd,1,1),far:r(cd,ld,2.6,.8),uniforms:e}}var dd=[{id:`clear`,name:`晴朗`,sun:1,shadow:1,grey:0,dim:0,light:1,warm:1,tint:[1,1,1],haze:0,snow:0,fall:1,size:1,streak:0,wind:.25,glow:1,stars:1,cover:0,step:1},{id:`overcast`,name:`阴天`,sun:.14,shadow:.12,grey:.85,dim:.18,light:.96,warm:.32,tint:[.93,1,1.07],haze:.0011,snow:0,fall:1,size:1,streak:0,wind:.35,glow:.14,stars:0,cover:0,step:2},{id:`light`,name:`小雪`,sun:.1,shadow:.08,grey:.82,dim:.27,light:.94,warm:.16,tint:[.87,1,1.1],haze:.0024,snow:.5,fall:.95,size:1.2,streak:.08,wind:.4,glow:.05,stars:0,cover:.08,step:0},{id:`heavy`,name:`大雪`,sun:.04,shadow:0,grey:.9,dim:.39,light:.82,warm:0,tint:[.88,1,1.12],haze:.011,snow:1,fall:2.1,size:1.5,streak:1,wind:1,glow:0,stars:0,cover:.2,step:0}],fd=[`sun`,`shadow`,`grey`,`dim`,`light`,`warm`,`haze`,`snow`,`fall`,`size`,`streak`,`wind`,`glow`,`stars`,`cover`],pd=2.2,md=.12,hd=e=>.3*e[0]+.59*e[1]+.11*e[2];function gd(e,t,n,r=1){let i=hd(e);for(let a=0;a<3;a++)n[a]=(e[a]+(i-e[a])*t)*r;return n}function _d(e,t,n,r){for(let i=0;i<3;i++)r[i]=e[i]+(t[i]-e[i])*n;return r}var vd={own:{mapping:ed?5:4,gain:1},aces:{mapping:4,gain:1},agx:{mapping:6,gain:1.3}},yd=`own`,bd=60,xd=Math.cos(L.degToRad(.1)),Sd=9,Cd=58,wd=new B(16777215),Td=new z(0,1,0),Ed=L.degToRad,Dd=class{constructor(e,t,n){this.renderer=t,this.setTone(yd),t.shadowMap.enabled=!0,t.shadowMap.autoUpdate=!1,e.fog=new Bn(16777215,1,1e3),this.sun=new Ro(16777215,1),this.sun.castShadow=!0;let r=this.sun.shadow;r.mapSize.set(2048,2048),Object.assign(r.camera,{left:-60,right:bd,top:bd,bottom:-60,near:1,far:420}),r.camera.updateProjectionMatrix(),r.bias=-6e-4,r.normalBias=.25,this.sky=new xo(16777215,16777215,1),e.add(this.sun,this.sun.target,this.sky),this.dome=rd(n),this.cloudSea=id(n),this.snow=ud(),e.add(this.dome,this.cloudSea,ad(n),this.snow.near,this.snow.far),this.reached=0,this.sunrise=0,this.night=1,this.gloom=0,this.wind=.25,this.gust=Mu(0),this.shelter=0,this._reducedMotion=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),this.flakes=1,this.snowing=0,this.look={},this.weather=dd[0],this._w={...dd[0],tint:[...dd[0].tint]},this._c={cool:[],warm:[],zenith:[],glow:[],lit:[],shade:[],sky:[],ground:[],sun:[],veil:[],dimWarm:[]},this._wantDir=new z,this._lightDir=new z,this._right=new z,this._up=new z,this._shadowAt=new z,this._shadowStale=!0}refreshShadows(){this._shadowStale=!0}jump(e){this.reached=Math.min(e,Wu),this.sunrise=e===1/0?Ku:0}restore(e,t){this.reached=L.clamp(Number(e)||0,0,Wu),this.sunrise=L.clamp(Number(t)||0,0,Ku)}setWeather(e,t=!1){if(this.weather=dd.find(t=>t.id===e)??dd[0],t){for(let e of fd)this._w[e]=this.weather[e];this._w.tint=[...this.weather.tint]}}setTone(e){this.tone=vd[e]??vd[yd],this.renderer.toneMapping=this.tone.mapping}get sunriseStarted(){return this.reached>=xu}setShadowSize(e){let t=this.sun.shadow;t.mapSize.x!==e&&(t.mapSize.set(e,e),t.map?.dispose(),t.map=null,this._shadowStale=!0)}update(e,t,n,r=!1,i=!1,a=!1){let o=this.gust;Zu.uTime.value+=t,this.reached=Math.max(this.reached,n);let s=this._currentLook(r||i||a?0:t),c=r?Ru:a?Iu:s,l=r||a?dd[0]:this._w,u=this._c;Zu.uMoon.value=+!!r;let d=1-Math.exp(-t/pd);if(!r&&!a){for(let e of fd)l[e]+=(this.weather[e]-l[e])*d;for(let e=0;e<3;e++)l.tint[e]+=(this.weather.tint[e]-l.tint[e])*d}let f=Ed((a?c.sunAzimuth:s.sunAzimuth)-(r?6:0)),p=Ed(c.sunElevation+(r?s.sunElevation*.76:0)),m=(e,t)=>t.set(Math.cos(e)*Math.cos(f),Math.sin(e),Math.cos(e)*Math.sin(f));m(p,Zu.uSunDisc.value),m(Math.max(p,Ed(1)),Zu.uSunDir.value);let h=(1-l.dim)*(.7+.3*c.day);gd(c.hazeCool,.78,u.veil,h);for(let e=0;e<3;e++)u.veil[e]*=l.tint[e];_d(c.hazeCool,u.veil,l.grey,u.cool),gd(c.hazeWarm,.3*l.grey,u.dimWarm,1-l.grey*(1-h)),_d(u.cool,u.dimWarm,1-l.grey*(1-l.warm),u.warm),_d(c.zenith,gd(u.cool,0,u.zenith,.84),l.grey,u.zenith);let g=1-.8*l.grey*(1-h);gd(c.cloudShade,.6*l.grey,u.shade,g),gd(_d(c.cloudLit,c.cloudShade,.55*l.grey,u.lit),.6*l.grey,u.lit,g),Zu.uHazeCool.value.fromArray(u.cool),Zu.uHazeWarm.value.fromArray(u.warm),Zu.uZenith.value.fromArray(u.zenith),Zu.uCloudLit.value.fromArray(u.lit),Zu.uCloudShade.value.fromArray(u.shade),Zu.uSunGlow.value.fromArray(c.sunGlow).multiplyScalar(l.glow),Zu.uGold.value=r?0:l.sun*L.smoothstep(c.sunElevation,-2.6,1.2)*(1-L.smoothstep(c.sunElevation,5,18)),Zu.uFog.value.set(c.haze+l.haze,c.cloudY,c.cloudFog,c.cloudFalloff),Zu.uStars.value=c.stars*l.stars,Zu.uSnowExtra.value=l.cover,this.snowing=l.snow,this.night=c.stars,this.gloom=L.clamp(l.dim*2.4-.3,0,1),Zu.uLantern.value=Math.max(this.night,this.gloom),this.wind=l.wind,this.gust=Mu(Zu.uTime.value),this.shelter=Fu(n),this.renderer.toneMappingExposure=c.exposure*this.tone.gain;let _=1-L.smoothstep(e.position.y,c.cloudY-6,c.cloudY+14);this.sun.color.setRGB(...gd(c.sunLight,.7*l.grey,u.sun),Be),this.sun.intensity=c.sunIntensity*l.sun*(1-.85*_),this.sun.shadow.intensity=L.smoothstep(c.sunElevation,-1.5,2.5)*l.shadow,this.sky.color.setRGB(...gd(c.skyLight,.6*l.grey,u.sky),Be).lerp(wd,_*(.6-.29*c.stars)),this.sky.groundColor.setRGB(...gd(c.groundLight,.5*l.grey,u.ground,1+.45*l.grey),Be);let v=Math.min(1.2,c.sunIntensity*Math.max(Math.sin(p),.1)/c.skyIntensity);this.sky.intensity=c.skyIntensity*(1+1.6*_)*(1+.5*v*(1-l.sun))*l.light,this.dome.position.copy(e.position);let y=Math.min(1,Math.max(c.snowfall*md,l.snow))*this.flakes,b=this._reducedMotion?.matches;this.snow.near.geometry.setDrawRange(0,Math.round(od*y*(b?.5:1))),this.snow.far.geometry.setDrawRange(0,Math.round(cd*y));let x=this.snow.uniforms,S=(.33+.74*(t?(o+this.gust)*.5:this.gust))*(1-.77*this.shelter)*(b?.3:1),C=x.uVelocity.value.set((.25+(l.wind-.25)*4)*S,-l.fall*(b?.65:1),(l.wind-.25)*1.5*S);x.uScale.value=this.renderer.domElement.height/(2*Math.tan(Ed(e.getEffectiveFOV())/2)),x.uSize.value=l.size,x.uStreak.value=b?0:l.streak*(.45+.55*this.gust)*(1-.42*this.shelter),x.uFallen.value-=t*C.y,x.uDrift.value.x+=t*C.x,x.uDrift.value.y+=t*C.z;let w=Math.max(p,Ed(Sd));this._placeShadow(e,m(w+(Ed(Cd)-w)*l.grey,this._wantDir))}_placeShadow(e,t){let n=e.position;if(this.sun.shadow.intensity<.01){this._shadowStale=!0,this.sun.target.position.copy(n),this.sun.position.copy(n).addScaledVector(t,200),this.sun.target.updateMatrixWorld();return}if(!this._shadowStale&&n.distanceToSquared(this._shadowAt)<64&&t.dot(this._lightDir)>xd)return;this._shadowStale=!1,this._shadowAt.copy(n),this._lightDir.copy(t),this._right.crossVectors(Td,t).normalize(),this._up.crossVectors(t,this._right).normalize();let r=120/this.sun.shadow.mapSize.x,i=Math.round(n.dot(this._right)/r)*r,a=Math.round(n.dot(this._up)/r)*r,o=this.sun.target.position;o.copy(t).multiplyScalar(n.dot(t)).addScaledVector(this._right,i).addScaledVector(this._up,a),this.sun.position.copy(o).addScaledVector(t,200),this.sun.target.updateMatrixWorld(),this.renderer.shadowMap.needsUpdate=!0}visibility(e){let t=Zu.uFog.value,n=e.position.y+15-t.y;return 5/(t.x+t.z*Math.min(1,Math.exp(-t.w*n)))}_currentLook(e){if(this.reached>=xu){this.sunrise=Math.min(Ku,this.sunrise+e);let t=Xu(this.sunrise/Ku),n=Yu(Uu,Iu,t,this.look);return n.sunElevation+=3.4*Xu(Math.min(1,this.sunrise/18))*(1-t),n}let t=0;for(;t<Gu.length-2&&this.reached>=Gu[t+1].at;)t++;let n=Gu[t],r=Gu[t+1],i=L.clamp((this.reached-n.at)/(r.at-n.at),0,1);return Yu(n.look,r.look,Xu(i),this.look)}};function Od(e){let t=e>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function kd(t=256){let n=Od(7),r=(e,t)=>{let r=[];for(let i=0;i<t;i++){let t=e<<i,a=new Float32Array(t*t);for(let e=0;e<a.length;e++)a[e]=n();r.push({period:t,grid:a,weight:.5**i})}let i=r.reduce((e,t)=>e+t.weight,0);return(e,t)=>{let n=0;for(let{period:i,grid:a,weight:o}of r){let r=e*i,s=t*i,c=Math.floor(r),l=Math.floor(s),u=r-c,d=s-l,f=u*u*(3-2*u),p=d*d*(3-2*d),m=(e,t)=>a[t%i*i+e%i],h=m(c,l)+(m(c+1,l)-m(c,l))*f,g=m(c,l+1)+(m(c+1,l+1)-m(c,l+1))*f;n+=(h+(g-h)*p)*o}return n/i}},i=r(4,5),a=r(6,5),s=r(12,4),l=new Uint8Array(t*t*4),u=e=>Math.min(255,Math.max(0,((e-.5)*1.7+.5)*255));for(let e=0;e<t;e++)for(let r=0;r<t;r++){let o=(e*t+r)*4,c=r/t,d=e/t;l[o]=u(i(c,d)),l[o+1]=u(a(c,d)),l[o+2]=n()*255,l[o+3]=u(s(c,d))}let d=new Ei(l,t,t,w);return d.wrapS=d.wrapT=e,d.magFilter=o,d.minFilter=c,d.generateMipmaps=!0,d.needsUpdate=!0,d}var Ad=`
uniform sampler2D uNoise;
uniform vec3 uSnow;
uniform vec3 uRockLight;
uniform vec3 uRockDark;
uniform vec3 uSparkle;
uniform float uSnowLine;
uniform float uSnowRagged;
uniform float uSnowExtra;
uniform float uGold;
#ifdef SURFACE_PASSAGE
  varying float vLamp;
  uniform float uLantern;
#endif

vec3 hash3(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  q += dot(q, q.yxz + 33.33);
  return fract((q.xxy + q.yzz) * q.zyx);
}

// 把噪声图的第 level 层用三次曲线放大（四次取样）。
// 普通的放大是相邻两格之间直线过渡，拿它来算表面起伏，凑近了会看到一块块小方格；
// 三次曲线过渡是圆润的，起伏看起来就是连续的鼓包。
vec4 smoothLevel(vec2 uv, float level) {
  float size = 256.0 / exp2(level);
  vec2 st = uv * size - 0.5;
  vec2 f = fract(st);
  st -= f;
  vec2 f2 = f * f, f3 = f2 * f;
  vec2 w0 = (1.0 - 3.0 * f + 3.0 * f2 - f3) / 6.0;
  vec2 w1 = (4.0 - 6.0 * f2 + 3.0 * f3) / 6.0;
  vec2 w3 = f3 / 6.0;
  vec2 w2 = 1.0 - w0 - w1 - w3;
  // 四个权重两两合并，借显卡自带的线性过渡，每个方向只取两次样
  vec2 g0 = w0 + w1, g1 = w2 + w3;
  vec2 p0 = (st - 0.5 + w1 / g0) / size, p1 = (st + 1.5 + w3 / g1) / size;
  return g0.y * (g0.x * textureLod(uNoise, p0, level) + g1.x * textureLod(uNoise, vec2(p1.x, p0.y), level))
       + g1.y * (g0.x * textureLod(uNoise, vec2(p0.x, p1.y), level) + g1.x * textureLod(uNoise, p1, level));
}

// 岩石上一组平行的裂缝。coord 垂直于裂缝的走向，along 顺着裂缝的走向，单位都是米。
// 每隔 gap 米左右可能有一道：位置各不相同，有的地方没有，有的断成几截，走势微微弯曲。
float joints(float coord, float along, float gap, float width) {
  coord /= gap;
  float rnd = fract(sin(floor(coord) * 127.1 + 3.7) * 43758.5453);
  float bend = (sin(along * 0.83 + rnd * 40.0) * 0.6 + sin(along * 0.29 + rnd * 17.0)) * 0.05;
  float d = abs(fract(coord) - 0.5 - (rnd - 0.5) * 0.5 - bend) * gap;
  float broken = smoothstep(-0.2, 0.25, sin(along * 0.41 + rnd * 23.0) + sin(along * 0.17 + rnd * 9.0) * 0.8 - 0.3);
  return (1.0 - smoothstep(width * 0.35, width, d)) * step(0.3, rnd) * broken;
}

// 用一个随屏幕变化的高度值把法线拨动一下，做出表面的细小起伏，不需要额外的贴图
vec3 bumped(vec3 viewPos, vec3 n, float height) {
  vec3 dx = dFdx(viewPos), dy = dFdy(viewPos);
  vec3 r1 = cross(dy, n), r2 = cross(n, dx);
  float det = dot(dx, r1);
  vec3 grad = sign(det) * (dFdx(height) * r1 + dFdy(height) * r2);
  return normalize(abs(det) * n - grad);
}
`,jd=`
vec3 tint = diffuseColor.rgb;
vec3 wN = inverseTransformDirection(normal, viewMatrix);
vec2 uvA = vWorldPos.xz * 0.11 + vWorldPos.y * 0.07;
float viewDist = length(vViewPosition);
// 表面的深浅和起伏都取自噪声图比较模糊的一层。离得近、图被放大的时候用三次曲线来放大，
// 离得远、图本来就被缩小的时候照常取样。spread 是这个像素在图上跨了几格（以 2 为底的对数）
vec2 texels = uvA * 256.0;
float spread = log2(max(max(length(dFdx(texels)), length(dFdy(texels))), 1e-5));
vec4 nSoft;
if (spread < 1.5) nSoft = smoothLevel(uvA, 2.0);
else if (spread > 2.5) nSoft = textureLod(uNoise, uvA, spread);
else nSoft = mix(smoothLevel(uvA, 2.0), textureLod(uNoise, uvA, spread), spread - 1.5); // 两种取法之间平滑过渡
#ifdef SURFACE_ROCK
  vec4 nB = texture2D(uNoise, vWorldPos.xz * 0.012 + vWorldPos.y * 0.004);
  // 竖向的水痕：沿着崖壁横向取样、竖直方向拉得很长。横向从四个固定走向里
  // 取最贴近崖壁走向的两个来混合，这样不管崖壁朝哪边，痕迹都顺着往下流
  float turn = mod(atan(wN.z, wN.x) + 1.5707963, 3.1415927) / 0.7853982;
  float k0 = floor(turn), k1 = mod(k0 + 1.0, 4.0);
  vec2 along0 = vec2(cos(k0 * 0.7853982), sin(k0 * 0.7853982));
  vec2 along1 = vec2(cos(k1 * 0.7853982), sin(k1 * 0.7853982));
  float streak = mix(
    texture2D(uNoise, vec2(dot(vWorldPos.xz, along0) * 0.09, vWorldPos.y * 0.012 + k0 * 0.37), 1.0).g,
    texture2D(uNoise, vec2(dot(vWorldPos.xz, along1) * 0.09, vWorldPos.y * 0.012 + k1 * 0.37), 1.0).g,
    smoothstep(0.0, 1.0, turn - k0));
  vec3 bare = mix(uRockDark, uRockLight, smoothstep(0.1, 0.9, nB.r * 0.45 + streak * 0.55));
  bare *= tint * (0.88 + nSoft.a * 0.24);
  // 水痕刻出来的沟只在几米开外才显出来，贴近了看只留柔和的鼓包
  float relief = streak * 0.44 * smoothstep(2.5, 9.0, viewDist) + nSoft.a * 0.3;
  // 冷色石英岩里的暗色水线，浮在山腰的淡蓝雾带把远处的峰分成几层。
  bare *= 0.84 + 0.16 * smoothstep(0.22, 0.34, streak);
  float distant = smoothstep(40.0, 235.0, viewDist);
  bare *= mix(vec3(1.0), vec3(0.43, 0.69, 0.83), distant);
  float mist = 1.0 - smoothstep(0.0, 57.0, abs(vWorldPos.y - 96.0 - 24.0 * nB.r));
  bare = mix(bare, vec3(0.64, 0.78, 1.0), distant * mist * 0.58);
  // 贴着石壁走的时候（一线天里），石头不能只是一片模糊的颜色：
  // 撒一层花岗岩那样细碎的斑点，再刻上节理——花岗岩的裂缝大多是竖着的，偶尔有几道横的
  float nearRock = 1.0 - smoothstep(6.0, 15.0, viewDist);
  #ifdef SURFACE_PASSAGE
    float gritEdge = 0.0;
  #endif
  if (nearRock > 0.0) {
    float speckle = textureLod(uNoise, uvA * 9.0 + vWorldPos.y * 1.3, spread + 3.2).b;
    bare *= 1.0 + (speckle - 0.5) * 0.26 * nearRock;
    // 竖缝有两组走向互相垂直的；哪一组和这面石壁交得正，就用哪一组，免得斜着擦过去拖成一大片
    float width = max(0.014, viewDist * 0.0015);
    vec2 across = normalize(vec2(-wN.z, wN.x) + 1e-4);
    // 沿矿物纹理弯折。细节高于一个像素时才保留，以免长直的暗线看起来像切砖缝。
    float fracture = 0.17 * (nSoft.g - 0.5) + 0.27 * (nSoft.r - 0.5);
    float crack = joints(vWorldPos.x + 0.62 * vWorldPos.z + fracture, vWorldPos.y, 2.3, width)
                  * smoothstep(0.3, 0.6, abs(dot(across, vec2(0.85, 0.527))));
    crack = max(crack, joints(0.62 * vWorldPos.x - vWorldPos.z - fracture, vWorldPos.y + 11.0, 3.1, width)
                  * smoothstep(0.3, 0.6, abs(dot(across, vec2(0.527, -0.85)))));
    crack = max(crack, joints(vWorldPos.y + 1.4 * fracture, vWorldPos.x + vWorldPos.z, 4.6, width) * 0.8);
    crack *= nearRock * smoothstep(0.35, 0.7, 1.0 - abs(wN.y));
    bare *= 1.0 - 0.42 * crack;
    relief -= crack * 0.019;
    #ifdef SURFACE_PASSAGE
      vec2 face = vec2(vWorldPos.z - vWorldPos.x * 0.62, vWorldPos.y);
      vec4 grit = textureLod(uNoise, face * vec2(0.83, 0.46), max(0.0, spread + 2.1));
      gritEdge = (grit.g - 0.5) * nearRock;
      float flakes = smoothstep(0.56, 0.81, grit.g + 0.08 * grit.b);
      bare *= 1.0 + nearRock * (0.34 * (grit.g - 0.5) + 0.18 * (grit.a - 0.5) + 0.16 * flakes);
      relief += (0.008 * grit.g + 0.003 * flakes) * nearRock;
    #endif
  }
#elif defined(SURFACE_LEAF)
  // 针叶：一簇一簇的深浅和鼓包，凑近了看不是一个光溜溜的球
  vec4 tuft = texture2D(uNoise, vWorldPos.xz * 0.8 + vWorldPos.y * 0.55);
  vec3 bare = tint * (0.72 + tuft.g * 0.5);
  float relief = tuft.g * 0.44;
#else
  vec3 bare = tint * (0.86 + nSoft.a * 0.28);
  float relief = nSoft.a * 0.5;
#endif
// 积雪的边缘参差不齐。远处改用大尺度的起伏来定边缘，否则细碎的边会缩成一片麻点
float ragged = mix(nSoft.g, texture2D(uNoise, uvA * 0.12).r, smoothstep(40.0, 160.0, viewDist));
float snowCover = smoothstep(-0.09, 0.09, wN.y - uSnowLine + uSnowExtra + (ragged - 0.5) * uSnowRagged);
#ifdef SURFACE_PASSAGE
  // 一线天的檐口容易露出石头。浅窝里留些碎雪，贴墙的石缝压暗。
  if (vTrail.y <= -0.99) {
    float pocket = -vTrail.y - 1.0;
    float cut = 0.34 * (nSoft.r - 0.5) + 0.26 * (ragged - 0.5) + 0.32 * gritEdge;
    float edge = 1.0 - smoothstep(0.04, 0.52, vTrail.x + cut * 0.76);
    float hollow = smoothstep(0.59, 0.98, vTrail.x + (nSoft.a - 0.5) * 0.4);
    float drift = pocket * 0.42 + cut + 0.64 * uSnowExtra - 0.38 * edge - 0.22 * hollow;
    snowCover = smoothstep(0.14, 0.33, drift) * smoothstep(0.2, 0.79, wN.y + uSnowExtra);
    bare *= 1.0 - (0.15 + 0.31 * pocket) * max(hollow, edge);
  }
#endif
#ifdef SURFACE_LEAF
  // 同一张网格里，暖色的树皮只在分叉处挂住雪，冷色的针叶可以兜住更厚的积雪。
  #ifdef SURFACE_WELCOME
    if (tint.r > tint.g) {
      snowCover *= smoothstep(0.45, 0.74, wN.y + uSnowExtra * 0.75);
      bare *= vec3(0.84, 0.9, 0.97);
    } else {
      snowCover = smoothstep(-0.1, 0.2, wN.y + (tuft.g - 0.5) * 0.77 + uSnowExtra * 1.9);
      bare *= vec3(1.25, 1.19, 0.92);
    }
  #else
    if (tint.r > tint.g) snowCover *= smoothstep(0.12, 0.48, wN.y + uSnowExtra);
  #endif
#endif
#ifdef SURFACE_SCULPTED
  snowCover = 1.0; // 雪雕：从头到脚都是雪
#endif
relief = mix(relief, nSoft.g * 0.095, snowCover);
// 远处的细小起伏比一个像素还小，画出来只会是一片杂点，所以渐渐抹平
relief *= 1.0 - smoothstep(40.0, 140.0, viewDist);
normal = bumped(-vViewPosition, normal, relief);
// 雪面带一点点深浅变化：背阴的大片坡面只靠天光照亮，没有这个就是一整块平平的蓝
vec3 snowTone = uSnow * (0.935 + 0.13 * nSoft.g);
#ifdef SURFACE_PATH
  // 踩实的雪偏青，零星露出湿石。阶边和路边保留新雪，天气转雪后旧痕慢慢被盖住。
  if (vTrail.y > 5.0) {
    vec2 track = vTrail;
    track.x += 0.17 * sin(track.y * 0.51) + (nSoft.r - 0.5) * 0.28;
    vec4 crust = texture2D(uNoise, track * vec2(0.64, 0.37));
    float worn = 1.0 - smoothstep(0.25, 1.13, abs(track.x) + (crust.r - 0.5) * 0.32);
    worn *= (1.0 - uSnowExtra * 3.85) * smoothstep(10.0, 16.0, vTrail.y);
    float packed = worn * (0.48 + crust.r * 0.36 + crust.g * 0.16);
    float exposed = smoothstep(0.75, 0.94, crust.g * 0.73 + crust.a * 0.27);
    snowTone *= mix(vec3(1.0), vec3(0.69, 0.78, 0.88), packed);
    snowTone *= 0.98 + 0.04 * crust.a;
    snowCover *= 1.0 - worn * (0.06 + 0.65 * exposed);
    // 早行者留下的浅印。左右脚交错，步幅、落点和压痕深浅分开变化，远处与新雪中淡掉。
    float stepAt = track.y * 1.69;
    float stride = floor(stepAt);
    vec3 wear = hash3(vec2(stride, 22.0));
    float across = vTrail.x - 0.16 * sin(track.y * 0.64) + 0.32 * sin(track.y * 0.24);
    float side = mod(stride, 2.0) * 2.0 - 1.0;
    vec2 foot = vec2((across - side * (0.09 + wear.r * 0.061)) / 0.071, (fract(stepAt) - 0.42 - 0.16 * wear.g) * 4.2);
    foot.x -= side * foot.y * 0.19;
    float rim = min(length((foot - vec2(0.0, 0.3)) * vec2(1.0, 1.38)), length((foot + vec2(0.0, 0.57)) * vec2(1.21, 1.92)));
    float print = (1.0 - smoothstep(0.5, 1.2, rim + 0.35 * (crust.a - 0.5))) * worn;
    print *= smoothstep(0.04, 0.82, wear.b) * (1.0 - smoothstep(6.0, 17.0, viewDist));
    snowTone *= 1.0 - 0.34 * print;
    snowCover *= 1.0 - 0.16 * print;
  }
#endif
#ifdef SURFACE_SCULPTED
  snowTone *= tint; // 刻进去的五官按顶点上的颜色压暗一点
#endif
diffuseColor.rgb = mix(bare, snowTone, snowCover);
`,Md=`
#ifdef SURFACE_PASSAGE
  // 雪面比竖直的石阶反光更强，灯下仍要分得清一级级踏面。
  float bounce = 0.75 + 0.35 * max(0.0, wN.y);
  outgoingLight += vec3(0.38, 0.122, 0.024) * uLantern * vLamp * bounce * (0.27 + diffuseColor.rgb);
#endif
#ifdef SURFACE_SPARKLE
{
  vec3 toEye = cameraPosition - vWorldPos;
  float eyeDist = length(toEye);
  vec2 grid = vWorldPos.xz * 85.0 + vWorldPos.y * 31.0;
  vec3 rnd = hash3(floor(grid));
  vec3 facet = normalize(wN + (rnd - 0.5) * 1.8);
  vec3 halfway = normalize(toEye / eyeDist + uSunDir);
  // 只有一部分雪粒会闪，每一粒是个小圆点而不是方块
  float glint = pow(max(dot(facet, halfway), 0.0), 110.0) * step(0.6, rnd.z);
  glint *= 1.0 - smoothstep(0.15, 0.5, length(fract(grid) - 0.5));
  // 一粒冰晶还不到一个像素时，逐渐淡出而不是随镜头在明暗间跳。
  glint *= 1.0 - smoothstep(0.8, 2.8, max(length(dFdx(grid)), length(dFdy(grid))));
  float sunlit = smoothstep(0.04, 0.3, dot(reflectedLight.directDiffuse, vec3(0.333)));
  outgoingLight += uSparkle * glint * sunlit * snowCover * (1.0 - smoothstep(5.0, 30.0, eyeDist));
  #ifdef SURFACE_ROCK
    float high = smoothstep(96.0, 204.0, vWorldPos.y);
    float ridge = smoothstep(-0.2, 0.6, dot(wN, uSunDir)) * smoothstep(0.1, 0.9, wN.y + 0.42);
    outgoingLight += vec3(0.58, 0.22, 0.056) * uGold * high * ridge * (0.25 + 0.75 * sunlit);
  #endif
}
#endif
`;function Nd(e){let t={uNoise:{value:e},uSnow:{value:new B(15922943).multiplyScalar(1.3)},uRockLight:{value:new B(12172484)},uRockDark:{value:new B(5268090)},uSparkle:{value:new B(16774365).multiplyScalar(6)}},n=(e,{rock:n=!1,leaf:r=!1,sculpted:i=!1,sparkle:a=!1,snowLine:o,ragged:s,...c})=>{let l=new Xa({vertexColors:!0,...c});l.defines={},n&&(l.defines.SURFACE_ROCK=``),r&&(l.defines.SURFACE_LEAF=``),e===`welcome`&&(l.defines.SURFACE_WELCOME=``),i&&(l.defines.SURFACE_SCULPTED=``),a&&(l.defines.SURFACE_SPARKLE=``);let u=e===`stone`||e===`passage`;return u&&(l.defines.SURFACE_PATH=``),e===`passage`&&(l.defines.SURFACE_PASSAGE=``),td(l,`surface-${e}`,n=>{Object.assign(n.uniforms,t,{uSnowLine:{value:o},uSnowRagged:{value:s}}),u&&(n.vertexShader=`varying vec2 vTrail;\n${n.vertexShader}`.replace(`#include <uv_vertex>`,`#include <uv_vertex>
vTrail = uv;`),n.fragmentShader=`varying vec2 vTrail;\n${n.fragmentShader}`),e===`passage`&&(n.vertexShader=`attribute float lamplight;\nvarying float vLamp;\n${n.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLamp = lamplight;`)),n.fragmentShader=n.fragmentShader.replace(`void main() {`,`${Ad}\nvoid main() {`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>\n${jd}`).replace(`#include <opaque_fragment>`,`${Md}\n#include <opaque_fragment>`)})};return{terrain:n(`terrain`,{rock:!0,sparkle:!0,snowLine:.74,ragged:.32}),rock:n(`rock`,{rock:!0,sparkle:!0,snowLine:.5,ragged:.45}),stone:n(`stone`,{rock:!0,sparkle:!0,snowLine:.8,ragged:.2,side:2}),passage:n(`passage`,{rock:!0,sparkle:!0,snowLine:.7,ragged:.31,side:2}),pine:n(`pine`,{leaf:!0,snowLine:-.02,ragged:.9}),welcome:n(`welcome`,{leaf:!0,snowLine:-.02,ragged:.9}),pineTips:e=>td(new Xa({vertexColors:!0,alphaMap:e,alphaTest:.27,alphaToCoverage:!0,side:2}),`pine-tips`,e=>{e.fragmentShader=`uniform float uSnowExtra;\n${e.fragmentShader}`.replace(`#include <normal_fragment_maps>`,`
          normal = normalize(vNormal);
          float sky = inverseTransformDirection(normal, viewMatrix).y;
          // 霜只落在露出枝心的上半簇。起雪时露白的部分顺着针叶往下延伸。
          float tip = smoothstep(0.38 - uSnowExtra * 0.45, 0.88 - uSnowExtra * 0.6, vAlphaMapUv.y);
          float frost = smoothstep(0.28, 0.78, sky + 1.45 * uSnowExtra) * tip;
          diffuseColor.rgb = mix(diffuseColor.rgb * vec3(1.16, 0.95, 0.78), vec3(0.87, 0.92, 1.0), frost);
        `)}),sculpture:n(`sculpture`,{sculpted:!0,sparkle:!0,snowLine:0,ragged:0}),built:n(`built`,{sparkle:!0,snowLine:.6,ragged:.2}),cloth:n(`cloth`,{snowLine:1.02,ragged:.2}),wool:n(`wool`,{snowLine:1.1,ragged:.08,emissive:5967368}),herb:n(`herb`,{snowLine:1.2,ragged:.04,emissive:1259807,side:2}),flower:n(`flower`,{snowLine:1.2,ragged:.04,emissive:4524293,side:2}),frostWood:n(`frost-wood`,{sparkle:!0,snowLine:-.45,ragged:.9}),frost:e=>td(new Xa({color:16054527,emissive:1844792,alphaMap:e,alphaTest:.34,alphaToCoverage:!0,side:2}),`frost`,e=>{Object.assign(e.uniforms,t),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 uSparkle;
void main() {`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
normal = normalize(vNormal);`).replace(`#include <opaque_fragment>`,`
          float backlit = pow(max(dot(normalize(vWorldPos - cameraPosition), uSunDir), 0.0), 3.0);
          outgoingLight += uSparkle * 0.09 * backlit;
          #include <opaque_fragment>`)})}}var{lerp:Pd}=L,Fd=[151,160,137,91,90,15,131,13,201,95,96,53,194,233,7,225,140,36,103,30,69,142,8,99,37,240,21,10,23,190,6,148,247,120,234,75,0,26,197,62,94,252,219,203,117,35,11,32,57,177,33,88,237,149,56,87,174,20,125,136,171,168,68,175,74,165,71,134,139,48,27,166,77,146,158,231,83,111,229,122,60,211,133,230,220,105,92,41,55,46,245,40,244,102,143,54,65,25,63,161,1,216,80,73,209,76,132,187,208,89,18,169,200,196,135,130,116,188,159,86,164,100,109,198,173,186,3,64,52,217,226,250,124,123,5,202,38,147,118,126,255,82,85,212,207,206,59,227,47,16,58,17,182,189,28,42,223,183,170,213,119,248,152,2,44,154,163,70,221,153,101,155,167,43,172,9,129,22,39,253,19,98,108,110,79,113,224,232,178,185,112,104,218,246,97,228,251,34,242,193,238,210,144,12,191,179,162,241,81,51,145,235,249,14,239,107,49,192,214,31,181,199,106,157,184,84,204,176,115,121,50,45,127,4,150,254,138,236,205,93,222,114,67,29,24,72,243,141,128,195,78,66,215,61,156,180];for(let e=0;e<256;e++)Fd[256+e]=Fd[e];function Id(e){return e*e*e*(e*(e*6-15)+10)}function Ld(e,t,n,r){let i=e&15,a=i<8?t:n,o=i<4?n:i==12||i==14?t:r;return(i&1?-a:a)+(i&2?-o:o)}var Rd=class{noise(e,t,n){let r=Math.floor(e),i=Math.floor(t),a=Math.floor(n),o=r&255,s=i&255,c=a&255;e-=r,t-=i,n-=a;let l=e-1,u=t-1,d=n-1,f=Id(e),p=Id(t),m=Id(n),h=Fd[o]+s,g=Fd[h]+c,_=Fd[h+1]+c,v=Fd[o+1]+s,y=Fd[v]+c,b=Fd[v+1]+c;return Pd(Pd(Pd(Ld(Fd[g],e,t,n),Ld(Fd[y],l,t,n),f),Pd(Ld(Fd[_],e,u,n),Ld(Fd[b],l,u,n),f),p),Pd(Pd(Ld(Fd[g+1],e,t,d),Ld(Fd[y+1],l,t,d),f),Pd(Ld(Fd[_+1],e,u,d),Ld(Fd[b+1],l,u,d),f),p),m)}};function zd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Pr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Bd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Bd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Bd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new br(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function Vd(e,t=1e-4){t=Math.max(t,2**-52);let n={},r=e.getIndex(),i=e.getAttribute(`position`),a=r?r.count:i.count,o=0,s=Object.keys(e.attributes),c=[],l=new Map,u=[],d=[`getX`,`getY`,`getZ`,`getW`],f=t*.5,p=10**Math.log10(1/t),m=f*p;for(let t=0;t<a;t++){let i=r?r.getX(t):t,a=``;for(let t=0,n=s.length;t<n;t++){let n=s[t],r=e.getAttribute(n),o=r.itemSize;for(let e=0;e<o;e++)a+=`${Math.trunc(r[d[e]](i)*p+m)},`}a in n?u.push(n[a]):(c.push(i),n[a]=o,u.push(o),o++)}let h=e.clone();for(let t in e.attributes)h.setAttribute(t,Hd(e.attributes[t],c,l));for(let t in e.morphAttributes)h.morphAttributes[t]=e.morphAttributes[t].map(e=>Hd(e,c,l));return h.setIndex(u),h}function Hd(e,t,n=new Map){let r=e.isInterleavedBufferAttribute,i=r?e.data:e,a=r?i.stride:e.itemSize,o=r?n.get(i):void 0;if(o===void 0){let s=new i.array.constructor(t.length*a);for(let e=0;e<t.length;e++)for(let n=0;n<a;n++)s[e*a+n]=i.array[t[e]*a+n];o=r?new i.constructor(s,a,i.meshPerAttribute):new e.constructor(s,e.itemSize,e.normalized,e.meshPerAttribute),o.setUsage(i.usage),r&&n.set(i,o)}let s=r?new e.constructor(o,e.itemSize,e.offset,e.normalized):o;return s.name=e.name,r||(s.gpuType=e.gpuType),s}var Ud=new Rd;function Wd(e){let t=new Ma(1,e);return t.deleteAttribute(`normal`),t.deleteAttribute(`uv`),Vd(t,1e-4)}function Gd(e,t){e.computeVertexNormals();let n=e.getAttribute(`position`).count,r=new Float32Array(n*3);for(let e=0;e<n;e++)r.fill(t?t(e):1,e*3,e*3+3);return e.setAttribute(`color`,new br(r,3)),e.computeBoundingSphere(),e}function Kd(e,t){for(let{n,d:r,above:i}of t){if(i!==void 0&&e.y<i)continue;let t=e.dot(n)-r;t>0&&e.addScaledVector(n,-t)}}function qd(e){let t=Od(e),n=Wd(2),r=n.getAttribute(`position`),i=[];for(let e=0;e<7;e++){let e=new z(t()-.5,t()*.9-.25,t()-.5).normalize();i.push({n:e,d:.72+t()*.25})}let a=new z,o=new Float32Array(r.count),s=t()*50,c=t()*50;for(let e=0;e<r.count;e++){a.fromBufferAttribute(r,e);let t=1+.28*Ud.noise(a.x*1.4+s,a.y*1.4+c,a.z*1.4)+.1*Ud.noise(a.x*3.3,a.y*3.3+s,a.z*3.3);a.multiplyScalar(t),Kd(a,i),a.y<-.45&&(a.y=-.45+(a.y+.45)*.2),o[e]=a.length(),r.setXYZ(e,a.x,a.y+.45,a.z)}return Gd(n,e=>.8+.2*Math.min(1,o[e]))}function Jd(e,{ledges:t=!0}={}){let n=Od(e),r=Wd(3),i=r.getAttribute(`position`),a=[],o=8+Math.floor(n()*3);for(let e=0;e<o;e++){let t=(e+n()*.7)/o*Math.PI*2;a.push({n:new z(Math.cos(t),.06+n()*.1,Math.sin(t)).normalize(),d:.55+n()*.3})}for(let e=0;e<(t?4:0);e++){let e=n()*Math.PI*2;a.push({n:new z(Math.cos(e),.05,Math.sin(e)).normalize(),d:.3+n()*.3,above:-.6+n()*2.4})}a.push({n:new z(n()-.5,1.5,n()-.5).normalize(),d:2+n()*.5});let s=new z,c=new Float32Array(i.count),l=n()*80;for(let e=0;e<i.count;e++){s.fromBufferAttribute(i,e);let t=Math.atan2(s.z,s.x),n=Math.hypot(s.x,s.z)||1e-6,r=n**.3/n,o=Ud.noise(Math.cos(t)*2.2+l,Math.sin(t)*2.2,l)*.14+Ud.noise(Math.cos(t)*6,Math.sin(t)*6+l,1.7)*.05,u=Ud.noise(s.x*1.1+l,s.y*2.4,s.z*1.1)*.08,d=r*(1+o+u);s.x*=d,s.z*=d,s.y*=2.7,Kd(s,a),c[e]=.8+.2*Math.min(1,Math.hypot(s.x,s.z)/.75),i.setXYZ(e,s.x,s.y+2.7,s.z)}return Gd(r,e=>c[e])}var Yd=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Xd(e,t,n,r){for(let i=0;i<n;i++){let n=new z(t()-.5,t()*.8-.15,t()-.5).normalize(),i=-1/0;for(let t of e)i=Math.max(i,t.dot(n));let a=i*(r+t()*(1-r)*.6);for(let t of e){let e=t.dot(n)-a;e>0&&t.addScaledVector(n,-e)}}}function Zd(e,t,n){let r=e.getAttribute(`position`);return t.forEach((e,t)=>r.setXYZ(t,e.x,e.y,e.z)),Gd(e,n)}function Qd(){let e=Od(606),t=[],n=[];for(let e=0;e<=46;e++){let r=-1+2*e/46,i=r>.55?Math.sqrt(Math.max(0,1-((r-.55)/.45)**2)):1,a=Math.sqrt(Math.min(1,Math.max(0,(r+1)/.07))),o=Yd(-.66,-.94,r),s=(1.5+3.1*Yd(-.6,.15,r))*i**.8*(1-o)+4.3*o*a,c=(1.3+3.7*Yd(-.65,.1,r))*i**.7*(1-o)+.75*o*a,l=2.4+3.6*Yd(.3,.9,r)+4.2*Yd(-.55,-1,r),u=Yd(-.5,-.2,r)*(1-Yd(.3,.6,r)),d=Yd(.68,.8,r);for(let e=0;e<20;e++){let i=e/20*Math.PI*2,a=Math.sin(i),o=Math.cos(i),f=1+.07*Ud.noise(r*5+3,a*2,o*2),p=Math.exp(-((a/.16)**2))*d,m=r*16-p*.9,h=l+s*f*(a>0?a:a*.5)+.95*u*Math.max(0,a)**6,g=c*f*o*(1-.32*p);t.push(new z(m,h,g));let _=Math.hypot(r-.76,(a-.5)*.5)<.045?.4:1;n.push(_)}}Xd(t,e,6,.93);let r=[];for(let e=0;e<46;e++)for(let t=0;t<20;t++){let n=e*20+t,i=e*20+(t+1)%20,a=n+20,o=i+20;r.push(n,a,i,i,a,o)}let i=new Pr;return i.setAttribute(`position`,new V(t.flatMap(e=>[e.x,e.y,e.z]),3)),i.setIndex(r),Gd(i,e=>n[e])}function $d(){let e=Od(1212),t=Wd(3),n=t.getAttribute(`position`),r=[],i=new z;for(let e=0;e<n.count;e++){i.fromBufferAttribute(n,e);let t=i.y,a=Math.hypot(i.x,i.z)||1e-6,o=a**.24/a,s=.46+.43*Yd(-1,-.36,t)+.13*Yd(.06,.6,t),c=1+.12*Ud.noise(i.x*2+9,i.y*1.4,i.z*2),l=i.x*o*2.58*s*c+(t+1)*.68,u=Math.min((t+1)*6.7,11.85-.34*l);r.push(new z(l,u,i.z*o*1.46*s*c))}return Xd(r,e,7,.94),Zd(t,r)}var G=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.uv=[],this.index=[],this._m=new rn,this._n=new It,this._q=new Nt,this._e=new mn,this._p=new z,this._s=new z,this._c=new B}add(e,t,n,r,i,{rx:a=0,ry:o=0,rz:s=0}={},c=[1,1,1],l=null){let u=this._m.compose(this._p.set(n,r,i),this._q.setFromEuler(this._e.set(a,o,s,`YXZ`)),this._s.set(...c)),d=this._n.getNormalMatrix(u),f=e.getAttribute(`position`),p=e.getAttribute(`normal`),m=e.getAttribute(`uv`),h=this.pos.length/3,g=this._c.set(t),_=this._p;for(let e=0;e<f.count;e++)_.fromBufferAttribute(f,e).applyMatrix4(u),this.pos.push(_.x,_.y,_.z),_.fromBufferAttribute(p,e).applyMatrix3(d).normalize(),this.nor.push(_.x,_.y,_.z),this.col.push(g.r,g.g,g.b),l?this.uv.push(l[0]+(l[2]-l[0])*m.getX(e),l[1]+(l[3]-l[1])*m.getY(e)):this.uv.push(0,0);let v=e.getIndex();if(v)for(let e=0;e<v.count;e++)this.index.push(h+v.getX(e));else for(let e=0;e<f.count;e++)this.index.push(h+e);return this}box(e,t,n,r,i,a,o,s){return this.add(ef.box,r,i,a,o,s,[e,t,n])}cylinder(e,t,n,r,i,a,o,s,c=10){let l=`${c}:${(e/(t||1e-6)).toFixed(3)}`,u=ef.cylinders.get(l);u||ef.cylinders.set(l,u=new na(e/(t||1e-6),1,1,c));let d=t||1e-6;return this.add(u,r,i,a,o,s,[d,n,d])}cone(e,t,n,r,i,a,o,s=8){return this.cylinder(0,e,t,n,r,i,a,o,s)}ball(e,t,n,r,i,{sx:a=1,sy:o=1,sz:s=1,...c}={},l=!1){return this.add(l?ef.ballFine:ef.ball,t,n,r,i,c,[e*a,e*o,e*s])}card(e,t,n,r,i,a,o,s=16777215){return this.add(ef.plane,s,r,i,a,o,[e,t,1],n)}absorb(e,t=null){let n=this.pos.length/3,r=this._p,i=t?this._n.getNormalMatrix(t):null;for(let n=0;n<e.pos.length;n+=3)r.set(e.pos[n],e.pos[n+1],e.pos[n+2]),t&&r.applyMatrix4(t),this.pos.push(r.x,r.y,r.z),r.set(e.nor[n],e.nor[n+1],e.nor[n+2]),i&&r.applyMatrix3(i).normalize(),this.nor.push(r.x,r.y,r.z);for(let t of e.col)this.col.push(t);for(let t of e.uv)this.uv.push(t);for(let t of e.index)this.index.push(n+t);return this}raw({position:e,normal:t,color:n,index:r}){let i=this.pos.length/3;for(let r=0;r<e.length;r++)this.pos.push(e[r]),this.nor.push(t[r]),this.col.push(n[r]);for(let t=0;t<e.length/3;t++)this.uv.push(0,0);for(let e of r)this.index.push(i+e);return this}toGeometry(){let e=new Pr;return e.setAttribute(`position`,new V(this.pos,3)),e.setAttribute(`normal`,new V(this.nor,3)),e.setAttribute(`color`,new V(this.col,3)),e.setAttribute(`uv`,new V(this.uv,2)),e.setIndex(this.index),e}toMesh(e){return new H(this.toGeometry(),e)}get empty(){return this.pos.length===0}},ef={box:new ea(1,1,1),ball:new Ia(1,10,7),ballFine:new Ia(1,18,12),plane:new Fa(1,1),cylinders:new Map},tf=class{constructor(e,t){this.canvas=document.createElement(`canvas`),this.canvas.width=e,this.canvas.height=t,this.g=this.canvas.getContext(`2d`),this._x=0,this._y=0,this._row=0}add(e,t,n){let{width:r,height:i}=this.canvas;if(this._x+e+2>r&&(this._x=0,this._y+=this._row+2,this._row=0),this._y+t>i)throw Error(`贴图画不下了`);let a=this._x,o=this._y,s=this.g;return s.save(),s.translate(a,o),s.beginPath(),s.rect(0,0,e,t),s.clip(),n(s,e,t),s.restore(),this._x+=e+2,this._row=Math.max(this._row,t),[(a+.5)/r,1-(o+t-.5)/i,(a+e-.5)/r,1-(o+.5)/i]}toTexture(){let e=new Xi(this.canvas);return e.colorSpace=Be,e.anisotropy=4,e}},nf=128;function rf(e){let t=new Uint8Array(65536),n=nf/2;for(let r=0;r<nf;r++)for(let i=0;i<nf;i++){let a=Math.min(1,Math.hypot(i+.5-n,r+.5-n)/n),o=1;for(;o<e.length-1&&a>e[o][0];)o++;let s=e[o-1],c=e[o],l=Math.min(1,Math.max(0,(a-s[0])/(c[0]-s[0]))),u=(r*nf+i)*4;for(let e=1;e<=3;e++)t[u+e-1]=Math.round(s[e]+(c[e]-s[e])*l);t[u+3]=Math.round((s[4]+(c[4]-s[4])*l)*255)}let r=new Ei(t,nf,nf,w);return r.magFilter=o,r.minFilter=c,r.generateMipmaps=!0,r.needsUpdate=!0,r}var af=Su(0,0),of=Su(0,1),sf=[[af-34,1],[af-16,-1],[af+5,1],[af+5,-1],[of+8,1],[of+22,-1],[of+36,1],[of+50,-1],[of+64,1],[of+78,-1],[Su(0,4)+12,1]],cf=2.5,lf=16753223,uf=sf.map(([e,t])=>{let n=Du(0,e,wu()),r=t*(n.w+(n.cleft?-.18:.55));return{h:n,side:t,pos:new z(n.cx+n.tz*r,n.y+cf,n.cz-n.tx*r)}});function df(e){let t=e.getAttribute(`position`),n=new z,r=new Float32Array(t.count);for(let e=0;e<t.count;e++){n.fromBufferAttribute(t,e);for(let{pos:t}of uf){let i=n.distanceToSquared(t);i<40&&(r[e]+=Math.exp(-.149*i))}}e.setAttribute(`lamplight`,new br(r,1))}var ff=[[0,255,177,67,.83],[.25,255,122,27,.34],[.6,248,94,10,.088],[1,232,79,8,0]];function pf(){let e=document.createElement(`canvas`);e.width=576,e.height=224;let t=e.getContext(`2d`),n=Od(740);for(let e=0;e<6;e++){t.save(),t.translate(96*(e+.5),112),t.scale(96,224);let n=t.createRadialGradient(0,-.04,0,0,-.04,.62);n.addColorStop(0,`#fff6c0`),n.addColorStop(.46,`#ffcc69`),n.addColorStop(.78,`#f7842d`),n.addColorStop(1,`#a63414`),t.fillStyle=n,t.fillRect(-.5,-.5,1,1),t.restore()}t.fillStyle=`#9d542428`;for(let n=0;n<224;n+=9)t.fillRect(0,n,e.width,1);for(let r=0;r<3900;r++)t.fillRect(n()*e.width,n()*224,.8,1+n()*3);for(let[r,i]of[[161,`#9f552954`],[186,`#632b1c80`]]){t.beginPath(),t.moveTo(0,224);for(let i=0;i<e.width;i+=2){let a=i*Math.PI*2/e.width,o=Math.sin(a*7+r)+.55*Math.sin(a*13)+.3*Math.sin(a*31+r);t.lineTo(i,r-18*o-n()*5)}t.lineTo(e.width,224),t.fillStyle=i,t.fill()}let r=new Xi(e);return r.colorSpace=Be,r}function mf(e){let t=new Mn,n=td(new fi({map:pf()}),`lantern`),r=td(new Xa({vertexColors:!0}),`lantern-frame`),i=5253404,a=11762241,o=new na(.158,.13,.374,6,1,!0),s=new La(.048,.011,4,10),c=new G,l=new G,u=new Gr({map:rf(ff),blending:2,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1}),d=[],f=[];for(let{h:e,side:n,pos:r}of uf){let{x:p,y:m,z:h}=r,g=e.tz*n,_=-e.tx*n,v=Math.atan2(e.tz,-e.tx);l.add(o,16777215,p,m,h,{},[1,1,1],[0,0,1,1]),c.cylinder(.216,.231,.025,i,p,m+.209,h,{},6),c.cylinder(.045,.225,.103,3293520,p,m+.267,h,{},6),c.cylinder(.043,.211,.102,15069695,p,m+.28,h,{},6),c.cylinder(.033,.051,.035,a,p,m+.335,h,{},6),c.add(s,a,p,m+.397,h,{ry:v});for(let e=0;e<6;e++){let t=e*Math.PI/3;c.cylinder(.014,.013,.38,i,p+.145*Math.sin(t),m,h+.145*Math.cos(t),{rx:.074,ry:t},4)}for(let e of[-1,1]){let t=e<0?.153:.178;c.cylinder(t,t,.043,i,p,m+e*.187,h,{},6),c.cylinder(t+.003,t+.003,.014,a,p,m+e*.161,h,{},6)}c.cylinder(.112,.037,.033,i,p,m-.222,h,{},6),c.cylinder(.025,.018,.056,a,p,m-.256,h,{},7),c.cylinder(.073,.057,.012,a,p,m-.236,h,{},6);for(let e=-1;e<=1;e++)c.cylinder(.008,.013,e?.115:.144,e?11875104:14958116,p+e*.016,m-.356,h-e*.011,{rz:e*.16,rx:e*.11},4);c.cylinder(.019,.019,.012,a,p,m-.299,h,{},7);let y=new ai(u);y.position.set(p,m,h),f.push(y),t.add(y);let b=e.cleft?1.46:.34;if(e.cleft){let e=b-.25;c.box(.039,.044,Math.hypot(e,.52),i,p+g*(b-e/2),m+.137,h+_*(b-e/2),{ry:v,rx:n*Math.atan2(.52,e)})}else c.box(.09,3.52,.09,i,p+g*.29,e.y+3.52/2-.5,h+_*.29);c.box(.043,.048,b+.16,i,p+g*b/2,m+.397,h+_*b/2,{ry:v}),c.box(.058,.062,.026,a,p-g*.081,m+.397,h-_*.081,{ry:v}),d.push(r)}t.add(c.toMesh(r),l.toMesh(n)),t.userData.range=260,e.add(t);let p=[0,1].map(()=>{let t=new Fo(lf,0,9,1.3);return e.add(t),t});return{places:d,update(e,r){let i=.05+.95*r;if(u.opacity=r,u.visible=r>.001,u.visible&&t.visible)for(let t of f){let n=e.position.distanceToSquared(t.position);t.scale.setScalar(1.83+.86*L.smoothstep(n,16,196))}n.color.setScalar(.26+1.83*r),d.sort((t,n)=>t.distanceToSquared(e.position)-n.distanceToSquared(e.position)),p.forEach((t,n)=>{let r=d[n].distanceTo(e.position);t.position.copy(d[n]),t.intensity=3.14*i*(1-L.smoothstep(r,5,11))})}}}var hf=[1,1,1],gf=[.92,.92,.95],_f=[1.3,.98,.78],vf=(e,t,n)=>Math.min(n,Math.max(t,e)),yf=(e,t,n)=>{let r=vf((n-e)/(t-e),0,1);return r*r*(3-2*r)},bf=class{constructor(){this.pos=[],this.col=[],this.uv=[]}add(e,t,n,r,i,a){let o=t[0]-e[0],s=t[1]-e[1],c=t[2]-e[2],l=n[0]-e[0],u=n[1]-e[1],d=n[2]-e[2],f=s*d-c*u,p=c*l-o*d,m=o*u-s*l;(a?f*(e[0]-a[0])+p*(e[1]-a[1])+m*(e[2]-a[2])<0:p<0&&p*p>.25*(f*f+p*p+m*m))&&([t,r]=[r,t]);for(let a of[e,t,n,e,n,r])this.pos.push(a[0],a[1],a[2]),this.uv.push(a[3]??0,a[4]??0),this.col.push(...i)}toMesh(e){let t=new Pr;return t.setAttribute(`position`,new V(this.pos,3)),t.setAttribute(`color`,new V(this.col,3)),t.setAttribute(`uv`,new V(this.uv,2)),t.computeVertexNormals(),new H(t,e)}},xf=.14,Sf=.17,Cf=1.6,wf=-8,Tf=.22,Ef=.04,Df=2.4,Of=1.24,kf=185,Af=[],jf=[];function Mf(e,t,n){let r=jf[e],i=0,a=r.from.length-1;for(;i<a;){let e=i+a+1>>1;r.from[e]<=t?i=e:a=e-1}let o=r.from[i],s=i+1<r.from.length?r.from[i+1]:r.end,c=r.ya[i],l=r.yb[i];return n.from=o,n.to=s,n.flat=c===l,n.y=c+(l-c)*vf((t-o)/Math.max(s-o,1e-6),0,1),n}function Nf(e,t,n){let r=bu[e],i={from:[],ya:[],yb:[],end:r.length};jf[e]=i;let a=new Mn,o=new bf,s=()=>{if(!o.pos.length)return;let e=c<kf,r=o.toMesh(e?n:t);e&&df(r.geometry),r.castShadow=r.receiveShadow=!0,r.userData.range=700,a.add(r),o=new bf},c=0,l=[],u=(e,t,n)=>[e.cx+e.tz*t,n,e.cz-e.tx*t],d=(e,t,n)=>[...u(e,e.w*t,n),e.w*t,e.s+10],f=wu(),p=wu();Du(e,0,f);let m={...f},h=f.y,g=0,_=[99,99],v=(e,t,n,r)=>{for(let[i,a]of[[.92,1.06],[.42,.54]]){let s=e(.26/2,n+(i+a)/2);o.add(e(Tf,n+i),t(Tf,r+i),t(Tf,r+a),e(Tf,n+a),_f,s),o.add(e(Ef,n+i),t(Ef,r+i),t(Ef,r+a),e(Ef,n+a),_f,s),o.add(e(Tf,n+a),t(Tf,r+a),t(Ef,r+a),e(Ef,n+a),_f,s)}};for(;g<r.length-.001;){let t=Math.abs(f.slope)>xf,n=t?vf(Sf/Math.abs(f.slope),.28,1.2):.6,a=Math.min(r.length,g+n);Du(e,a,p);let m=t?(f.y+p.y)/2:f.y,y=t?m:p.y;i.from.push(g),i.ya.push(m),i.yb.push(y),Math.abs(h-m)>.001&&o.add(u(f,f.w,h),u(f,-f.w,h),u(f,-f.w,m),u(f,f.w,m),gf);let b=g<kf?f.w>2.2?6:3:1;for(let e=0;e<b;e++){let t=1-2*e/b,n=1-2*(e+1)/b;o.add(d(f,t,m),d(f,n,m),d(p,n,y),d(p,t,y),hf)}h=y;for(let e of[1,-1]){let t=e*f.w,n=e*p.w;o.add(u(f,t,m),u(p,n,y),u(p,n,y-Cf),u(f,t,m-Cf),gf,u(f,0,m-1));let r=e>0?0:1,i=e>0?(f.riseL+p.riseL)/2:(f.riseR+p.riseR)/2;if(f.cleft||i>wf){_[r]=99;continue}let s=f,c=p;if(v((t,n)=>u(s,e*(s.w-t),n),(t,n)=>u(c,e*(c.w-t),n),f.y,p.y),_[r]+=a-g,_[r]>=Df){let t=u(f,e*(f.w-.26/2),f.y);l.push(t),Af.push({x:t[0],y:t[1]+Of,z:t[2],s:g,side:e}),_[r]=0}}[f,p]=[p,f],g=a,g-c>45&&(s(),c=g)}let y=(e,t)=>{let n=Math.max(6,Math.ceil(Math.PI*e.w/1.2)),r=(r,i,a)=>{let o=Math.PI*i/n,s=r*Math.cos(o),c=r*Math.sin(o)*t;return[e.cx+e.tz*s+e.tx*c,a,e.cz-e.tx*s+e.tz*c]},i=Math.min(e.riseL,e.riseR)<=wf;for(let t=0;t<n;t++)o.add(r(0,0,e.y),r(e.w,t,e.y),r(e.w,t+1,e.y),r(e.w,t+1,e.y),hf),o.add(r(e.w,t,e.y),r(e.w,t+1,e.y),r(e.w,t+1,e.y-Cf),r(e.w,t,e.y-Cf),gf,r(0,0,e.y-1)),i&&(v((n,i)=>r(e.w-n,t,i),(n,i)=>r(e.w-n,t+1,i),e.y,e.y),t%2==1&&l.push(r(e.w-.26/2,t,e.y)))};y(m,-1),y(f,1),s();let b=new G;b.box(.244,1.09,.244,new B(..._f),0,.55,0),b.box(.31,.22,.31,13153704,0,.055,0),b.box(.285,.064,.285,10254691,0,1.1,0),b.box(.325,.11,.325,15589843,0,1.185,0);let x=new Fi(b.toGeometry(),t,l.length),S=new rn;return l.forEach((e,t)=>x.setMatrixAt(t,S.makeTranslation(e[0],e[1],e[2]))),x.castShadow=x.receiveShadow=!0,a.add(x),a}var Pf=new Rd,Ff=(e,t)=>Pf.noise(e*.012,3.7,t*.012)+Pf.noise(e*.031,9.1,t*.031)*.5+Pf.noise(e*.09,1.3,t*.09)*.22,If=2,Lf=3,Rf=170;function zf(e,t,n){let r=n.y-.5,i=n.d-n.w-Lf;if(i<=0)return r;let a=yf(-.35,.35,n.lateral/n.d),o=n.riseR+(n.riseL-n.riseR)*a,s=yf(8,22,Math.abs(o)),c=n.cleft?4:9+(Math.max(5.5,Math.abs(o)*.14)-9)*s,l=r+o*(1-Math.exp(-i/c));return l+=Ff(e,t)*9*Math.min(1,i/18),l-=Math.max(0,i-55)*2.2,l}var Bf={x:[],z:[],r:[],i:[]};bu.forEach((e,t)=>{for(let n=0;n<e.n;n++)Bf.x.push(e.x[n]),Bf.z.push(e.z[n]),Bf.r.push(t),Bf.i.push(n)});var Vf=wu();function Hf(e,t,n=0,r=Bf.x.length-1){let i=Math.max(0,n),a=Math.min(Bf.x.length-1,r),o=1/0,s=i;for(let n=i;n<=a;n++){let r=Bf.x[n]-e,i=Bf.z[n]-t,a=r*r+i*i;a<o&&(o=a,s=n)}return s}function Uf(e,t){let n=Hf(e,t);return Ou(Bf.r[n],Bf.i[n],e,t,Vf)}function Wf(e,t,n,r,i){let a=Hf(e,t,n-r,n+r),o=Ou(Bf.r[a],Bf.i[a],e,t,Vf);return i.clear=o.d-o.w,i.y=o.y,i.cx=o.cx,i.cz=o.cz,i}function Gf(e,t){return zf(e,t,Uf(e,t))}function Kf(e,t){let n=Uf(e,t);return n.d-n.w}function qf(e){let t=64*Math.SQRT1_2,{x:n,z:r,r:i,i:a}=Bf,o=(e,t)=>t(e/64)*64,s=o(Math.min(...n)-Rf,Math.floor),c=o(Math.max(...n)+Rf,Math.ceil),l=o(Math.min(...r)-Rf,Math.floor),u=o(Math.max(...r)+Rf,Math.ceil),d=[];for(let e=0;e<32;e++)for(let t=0;t<32;t++){let n=e*33+t,r=n+32+1;d.push(n,r,n+1,n+1,r,r+1)}let f=new xr(d,1),p=[];for(let e=0;e<32;e+=4)for(let t=0;t<32;t+=4){let n=e*33+t,r=n+132;p.push(n,r,n+4,n+4,r,r+4)}let m=new xr(p,1),h=new br(new Float32Array(3267).fill(1),3),g=new Mn,_=[],v=wu(),y=[];for(let o=l;o<u;o+=64)for(let l=s;l<c;l+=64){let s=l+32,c=o+32,u=1/0;for(let e=0;e<n.length;e++)u=Math.min(u,Math.hypot(n[e]-s,r[e]-c));if(u>Rf+t)continue;y.length=0;let d=u+2*t+7;for(let e=0;e<n.length;e++)Math.hypot(n[e]-s,r[e]-c)<=d&&y.push(e);let p=new Float32Array(1225);for(let e=-1;e<=33;e++)for(let t=-1;t<=33;t++){let s=l+t*If,c=o+e*If,u=1/0,d=y[0];for(let e=0;e<y.length;e++){let t=y[e],i=n[t]-s,a=r[t]-c,o=i*i+a*a;o<u&&(u=o,d=t)}Ou(i[d],a[d],s,c,v),p[(e+1)*35+t+1]=zf(s,c,v)}let b=new Float32Array(3267),x=new Float32Array(b.length),S=0;for(let e=0;e<=32;e++)for(let t=0;t<=32;t++){let n=(e+1)*35+t+1;b[S]=l+t*If,b[S+1]=p[n],b[S+2]=o+e*If;let r=p[n-1]-p[n+1],i=p[n-35]-p[n+35],a=Math.hypot(r,4,i);x[S]=r/a,x[S+1]=4/a,x[S+2]=i/a,S+=3}let C=new Pr;C.setAttribute(`position`,new br(b,3)),C.setAttribute(`normal`,new br(x,3)),C.setAttribute(`color`,h),C.setIndex(f),C.computeBoundingSphere();let w=new Pr;w.setAttribute(`position`,C.getAttribute(`position`)),w.setAttribute(`normal`,C.getAttribute(`normal`)),w.setAttribute(`color`,h),w.setIndex(m),w.boundingSphere=C.boundingSphere;let T=new H(C,e);T.castShadow=T.receiveShadow=!0,T.userData.range=1/0,g.add(T),_.push({mesh:T,near:C,far:w,x:s,z:c})}return g.userData.update=(e,t=180)=>{for(let n of _){let r=Math.hypot(n.x-e.position.x,n.z-e.position.z)>t;n.mesh.geometry=r?n.far:n.near}},g}var Jf=[[330,-250,255,85],[-340,-420,300,110],[400,-760,230,95],[-460,-990,250,105],[130,-1300,227,62],[-220,230,200,110],[620,-420,210,120],[-700,-700,240,130]];function Yf(e,t,n,r,i,a,o,s=!1){let c=(s?17:6)+Math.floor(t()*3),l=t()*6.28,u=Array.from({length:c},()=>.78+t()*.44),d=.5+t()*.25,f=.12+.22*(.5+Math.sin(l)*.5),p=s?[[0,1.47],[.28,1.1],[d-.08,.82],[d,.7],[.78,f+.31],[.84,f+.24],[.87,f+.17],[.937,f+.12],[.976,f],[.992,f*.58]]:[[0,1.24],[d-.04,.84],[d,.61],[.86,.42],[.965,f]],m=[(t()-.5)*o,(t()-.5)*o],h=(e,t)=>{let[d,f]=p[e],h=l+t%c*Math.PI*2/c,g=Math.cos(h),_=Math.sin(h),v=s?Pf.noise(g*3,_*3+l,d*5)*.25:0,y=o*f*(u[t%c]+v),b=o*(.18*Math.sin(h+l)+.093*Math.cos(h*3))*d*Math.min(1,f*3),x=s?Math.sin(d*6.28+l)*o*.14:0;return[n+m[0]*d+g*y+x,i+(a-i)*d+b,r+m[1]*d+_*y-x]},g=.82+t()*.18,_=(t,n,r)=>{e.pos.push(...t,...n,...r);for(let t=0;t<9;t++)e.col.push(g)};for(let e=0;e<p.length-1;e++)for(let t=0;t<c;t++){let n=h(e,t),r=h(e,t+1),i=h(e+1,t+1),a=h(e+1,t);_(n,i,r),_(n,a,i)}let v=s?Math.sin(l)*o*.14:0,y=[n+m[0]+v,a+(s?o*.05:0),r+m[1]-v];for(let e=0;e<c;e++)_(h(p.length-1,e),y,h(p.length-1,e+1));if(s)return(e,t)=>{let n=h(p.length-1,Math.floor(e*c));return y.map((e,r)=>L.lerp(e,n[r],t))}}function Xf(e,t){let n=Od(4242),r=1250,{x:i,z:a}=Bf,o=bu[0].n-1,s=bu[0].x[o],c=bu[0].z[o],l=new Map,u={pos:[],col:[]},d=new G,f=new Ma(1),p=Od(436),m=Od(1988);for(let[e,t,n,r]of[[650,-255,290,93],[590,-132,238,64],[520,116,211,89],[625,248,276,92],[285,-138,218,52],[336,-83,179,44],[305,60,145,34],[305,115,177,37],[298,190,252,49],[164,-122,236,46],[160,-87,151,25],[156,-59,109,25],[153,67,103,24],[175,125,171,51],[104,-104,172,38],[112,95,152,32]])for(let i=0;i<5;i++){let a=t+r*(i?(i%2?1:-1)*(.35+i*.13):0),o=e+r*(m()-.5)*1.6,l=r*(i?.32+.27*m():.84),h=Yf(u,m,s+.866*o+a*.5,c-.5*o+a*.866,-40,i?n-12-i*(5+m()*9):n,l,!0);if(!(e>375||h(0,0)[1]<125||p()>.75))for(let e=0;e<5;e++){let[t,n,r]=h((e+p())/5,.23+p()*.73),i=.85+p()*3.12,a=i*.67,o=.19*Math.sin(t+r);d.cylinder(.11,.23,i+.62,4667700,t-o*(i-.62)/2,n+(i-.62)/2,r,{rz:o},4);for(let s=0;s<3;s++){let c=i*(.5+s*.24),l=s*2.1+e;d.add(f,2507581,t-o*c+a*Math.cos(l)*.57,n+c,r+a*Math.sin(l)*.48,{ry:-l,rz:o/2},[a,a*.37,a*.7])}}}l.set(`east`,u);let h=Math.min(...i)-r,g=Math.max(...i)+r,_=Math.min(...a)-r,v=Math.max(...a)+r;for(let e=_;e<v;e+=150)for(let t=h;t<g;t+=150){let o=t+n()*150,u=e+n()*150,d=n();if(Pf.noise(o*.0017,5.5,u*.0017)+(d-.5)*.5<.04)continue;let f=1/0;for(let e=0;e<i.length;e+=4)f=Math.min(f,Math.hypot(i[e]-o,a[e]-u));if(f<230||f>r||Jf.some(([e,t,,n])=>Math.hypot(e-o,t-u)<n*1.6+110))continue;let p=o-s,m=u-c;if(m<-120&&Math.abs(p)<150-m*.22)continue;let h=yf(230,r,f),g=78+h*120+n()*(70+h*60);p>0&&Math.abs(m)<p*.9&&(g=Math.min(g,150));let _=26+h*30+n()*26,v=`${Math.floor(o/700)},${Math.floor(u/700)}`,y=l.get(v);y||l.set(v,y={pos:[],col:[]}),Yf(y,n,o,u,-40,g,_);let b=2+Math.floor(n()*4);for(let e=0;e<b;e++){let e=n()*6.28,t=_*(.9+n()*1.3);Yf(y,n,o+Math.cos(e)*t,u+Math.sin(e)*t,-40,-40+(g- -40)*(.45+n()*.42),_*(.42+n()*.4))}}let y=new Mn,b=d.toMesh(t);b.userData.range=620,y.add(b);for(let{pos:t,col:n}of l.values()){let r=new Pr;r.setAttribute(`position`,new V(t,3)),r.setAttribute(`color`,new V(n,3)),r.computeVertexNormals();let i=new H(r,e);i.userData.range=1/0,y.add(i)}return y}function Zf(e){let t=new Mn,n=[11,23,37].map(e=>Jd(e,{ledges:!1}));return Jf.forEach(([r,i,a,o],s)=>{for(let[c,l,u,d,f]of[[0,0,1,1,0],[.75,.3,.68,.7,2.1],[-.5,.7,.52,.8,4.4],[.25,-.75,.8,.42,1.2],[-.85,-.2,.62,.5,3.3],[1.15,-.35,.4,.55,5.6]]){let p=new H(n[(s+Math.round(f))%n.length],e),m=(a- -40)*u;p.position.set(r+c*o,-40,i+l*o),p.scale.set(o*d/.8,m/5,o*d/.8),p.rotation.y=s*1.7+f,t.add(p)}}),t}function Qf(e,t){let n=qf(t.terrain);return e.add(n,...bu.map((e,n)=>Nf(n,t.stone,t.passage)),Zf(t.rock),Xf(t.rock,t.pine)),{update:n.userData.update}}var $f=new Rd,K=(e,t,n)=>new z(e,t,n),ep=new B(10122336),tp=new B(6177849),np=new B(5674624),rp=new B(1523522),ip=new B(13621738);function ap(e,t,n,r,i,a,o=.4){let s=new ma(e),c=Math.max(2,Math.round(s.getLength()/o)),l=s.computeFrenetFrames(c,!1),u=[],d=[],f=[],p=K(),m=K(),h=new B;for(let e=0;e<=c;e++){let o=e/c;s.getPointAt(o,p);let f=t+(n-t)*o**.8;for(let t=0;t<r;t++){let n=t/r*Math.PI*2;m.copy(l.normals[e]).multiplyScalar(Math.cos(n)).addScaledVector(l.binormals[e],Math.sin(n));let o=$f.noise(p.x*2+n*1.3,p.y*1.2,p.z*2);u.push(p.x+m.x*f*(1+o*.14),p.y+m.y*f*(1+o*.14),p.z+m.z*f*(1+o*.14)),h.lerpColors(a,i,L.clamp(.5+o*.9,0,1)),d.push(h.r,h.g,h.b)}}for(let e=0;e<c;e++)for(let t=0;t<r;t++){let n=e*r+t,i=e*r+(t+1)%r,a=n+r,o=i+r;f.push(n,i,a,i,o,a)}s.getPointAt(1,p);let g=u.length/3;u.push(p.x,p.y,p.z),d.push(i.r,i.g,i.b);for(let e=0;e<r;e++)f.push(c*r+e,c*r+(e+1)%r,g);let _=new Pr;return _.setAttribute(`position`,new V(u,3)),_.setAttribute(`color`,new V(d,3)),_.setIndex(f),_.computeVertexNormals(),_}var op;function sp(e,t,n,r,i,a){if(!op){let e=new Ma(1,1);e.deleteAttribute(`normal`),e.deleteAttribute(`uv`),op=Vd(e,1e-4)}let o=op.clone(),s=o.getAttribute(`position`),c=new Float32Array(s.count*3),l=K(),u=new B,d=Math.cos(i),f=Math.sin(i);for(let i=0;i<s.count;i++){l.fromBufferAttribute(s,i);let o=1+.43*$f.noise(l.x*2.1+a,l.y*2.1,l.z*2.1+a*.7),p=l.y,m=l.x*t*o,h=l.z*r*o,g=(p<0?p*.82:p)*n*o;[m,h]=[m*d+h*f,-m*f+h*d],s.setXYZ(i,e.x+m,e.y+g,e.z+h),u.lerpColors(rp,np,L.smoothstep(p,-.5,.45)),u.toArray(c,i*3)}return o.setAttribute(`color`,new br(c,3)),o.computeVertexNormals(),o}function cp(){let e=document.createElement(`canvas`);e.width=e.height=256;let t=e.getContext(`2d`),n=Od(195);t.fillStyle=`#000`,t.fillRect(0,0,256,256),t.strokeStyle=`#fff`,t.lineCap=`round`;let r=(e,n,r,i,a)=>{t.lineWidth=a,t.beginPath(),t.moveTo(e,n),t.lineTo(e+i*Math.sin(r),n-i*Math.cos(r)),t.stroke()},i=(e,t,i,a)=>{r(e,t,i,a,5);for(let o=0;o<28;o++){let s=a*(.2+.8*n()),c=i+(o%2?1:-1)*(.14+1.26*n()),l=e+Math.sin(i)*s,u=t-Math.cos(i)*s,d=19+34*n();r(l,u,c,d,2.9),r(l,u,c+.13,d*.87,2.2)}};r(128,252,0,172,7);for(let e=0;e<7;e++)i(128,219-e*18,(e%2?1:-1)*(.53+.39*n()),65+30*n());i(128,118,-.06,61);let a=new Xi(e);return a.anisotropy=2,a}function lp(e,t,n,r,i){let{pos:a,col:o,nor:s,uv:c,idx:l}=t,u=i()*Math.PI*2,d=K();for(let t=0;t<4;t++){let f=u+t*2.4,p=r*(t?.42+i()*.48:.09),m=r*(.37+i()*.21),h=n.clone().add(K(Math.cos(f)*p,r*(.12+i()*.3),Math.sin(f)*p)),g=n.clone().lerp(h,.67);g.y-=m*.27,e.push(ap([n,g,h],.043*r,.012,4,ep,tp,.6)),e.push(sp(h,m*.72,m*.33,m*.59,f,i()*100));for(let e=0;e<13;e++){let t=f+e*2.4,n=Math.cos(t),r=Math.sin(t),u=m*(1.04+i()*.5),p=m*(.34+i()*.21),g=i()*.69-.35,_=(i()-.5)*2.2,v=a.length/3;for(let e of[0,1]){let t=e?u:m*.04;for(let i of[-1,1]){let l=p*i*Math.cos(_),u=t*g+p*i*Math.sin(_);a.push(h.x+n*t-r*l,h.y+u,h.z+r*t+n*l),d.set(n,.14+u/m*2.6,r).normalize().toArray(s,s.length),(e&&u>-.27*m?np:rp).toArray(o,o.length),c.push((i+1)/2,e)}}l.push(v,v+1,v+2,v+2,v+1,v+3)}}}function up(e,t,n,r,i,a){let o=new ma(e),s=K();for(let e=0;e<n;e++){let c=t+(1-t)*(e+.5)/n;o.getPointAt(Math.min(1,c),s);let l=r*(.8+i()*.45);s.y+=l*.1,s.x+=(i()-.5)*l*.5,s.z+=(i()-.5)*l*.9,a.push(sp(s.clone(),l,l*(.41+i()*.095),l*(.75+i()*.3),i()*Math.PI,i()*90))}}function dp(){let e=Od(1982),t=Od(406),n=[],r={pos:[],col:[],nor:[],uv:[],idx:[]},i=(e,i,a,o)=>{n.push(ap(e,i,a,6,ep,tp));let s=new ma(e);for(let[e,i]of o)lp(n,r,s.getPointAt(e),i,t)},a=[K(0,-.6,0),K(.2,1.2,.12),K(-.11,2.8,-.11),K(0,4.2,0),K(.02,5.3,.08),K(.31,7,0),K(.55,8.5,.05),K(.85,9.45,0)];n.push(ap(a,.57,.14,13,ep,tp,.29));for(let e=0;e<8;e++){let t=Math.cos(e*2.4),r=Math.sin(e*2.4);n.push(ap([K(.16,1.35,.1),K(t*.55,.39,r*.55),K(t,-.02,r),K(t*1.46,-.68,r*1.46)],.24,.07,6,ep,tp))}i([K(0,4.14,0),K(1.35,4.84,.16),K(2.85,5.32,.22),K(4.25,5.12,.48),K(5.6,4.83,.32),K(7.2,4.28,.14),K(8.35,3.89,-.09)],.29,.048,[[.41,1.24],[.54,1.45],[.65,1.32],[.78,1.56],[.9,1.4],[.98,1.28]]),i([K(0,4.02,0),K(1.45,4.22,.57),K(2.65,4.03,.96),K(3.57,3.52,1.4),K(4.82,3.33,1.36),K(5.64,2.86,1.47)],.18,.038,[[.65,1.02],[.81,1.1],[.98,1.31]]),i([K(2.8,5.31,.22),K(3.3,4.85,-.47),K(4.45,4.44,-1.05),K(5.82,4.13,-1.16)],.11,.032,[[.47,1.05],[.89,1.29]]);let o=(e,t)=>n.push(ap(e,t,.009,4,ep,tp,.32));o([K(3.83,5.23,.4),K(3.97,4.7,.64),K(4.32,4.4,.67),K(4.47,4.09,.5)],.061),o([K(3.97,4.7,.64),K(4.31,4.65,.93),K(4.86,4.35,.77)],.041),o([K(2.59,4.06,.94),K(2.48,3.76,1.22),K(2.78,3.53,1.36),K(2.75,3.29,1.5)],.043),i([K(.29,7.04,0),K(1.68,7.46,-.31),K(3.4,7.26,-.42),K(4.76,6.93,-.65),K(5.92,6.48,-.48)],.205,.03,[[.42,1.29],[.59,1.37],[.79,1.53],[.99,1.22]]),o([K(.32,6.73,0),K(1.32,7.01,.3),K(2.12,6.86,.48),K(3.35,6.48,.56),K(3.98,6.15,.69)],.122),o([K(2.97,6.6,.54),K(3.17,6.18,.61),K(3.43,6.04,.67)],.045);let s=(t,n,r,a,o,s)=>{for(let c=0;c<a;c++){let l=o+c/a*Math.PI*2+(e()-.5)*.5,u=r*(.82+e()*.3),d=Math.cos(l)*u*(Math.cos(l)>0?1.22:.85),f=Math.sin(l)*u,p=e()*.58+Math.max(0,d)*.13;i([K(n,t,0),K(n+d*.27,t+.5,f*.35),K(n+d*.66,t+.56-p*.3,f*.64),K(n+d,t+.32-p,f)],.145,.032,[[.53,s*.84],[.93,s*(.86+.27*e())]])}};s(7.71,.43,4.18,7,.14,1.49),s(8.91,.68,3.04,6,.51,1.44),lp(n,r,K(.85,9.39,0),1.82,t),lp(n,r,K(.55,9.16,.13),1.67,t);let c=new Pr;return c.setAttribute(`position`,new V(r.pos,3)),c.setAttribute(`normal`,new V(r.nor,3)),c.setAttribute(`color`,new V(r.col,3)),c.setAttribute(`uv`,new V(r.uv,2)),c.setIndex(r.idx),{boughs:zd(n),needles:c}}function fp(e){let t=Od(e),n=[],r=3.2+t()*2.2,i=(t()-.5)*1.6,a=e=>K(i*e*e,r*e,(t()-.5)*.12);n.push(ap([K(0,-.5,0),a(.3),a(.6),a(.85),a(1)],.24+r*.02,.07,7,ep,tp));let o=2+Math.floor(t()*2);for(let e=0;e<o;e++){let a=.5+.42*e/Math.max(1,o-1),s=K(i*a*a,r*a,0),c=3+Math.floor(t()*2),l=(1.3+t()*.8)*(1.15-e*.22)*(r/4);for(let e=0;e<c;e++){let e=t()*6.28,i=[s,K(s.x+Math.cos(e)*l*.5,s.y+.25,Math.sin(e)*l*.5),K(s.x+Math.cos(e)*l,s.y+.3,Math.sin(e)*l)];n.push(ap(i,.08,.03,5,ep,tp)),up(i,.45,2,r/4*.8,t,n)}}let s=a(1);return n.push(sp(K(s.x,s.y+.15,s.z),r/4*1.25,.4,r/4*1.1,t()*3,e)),zd(n.map(e=>e.toNonIndexed()))}function pp(e=256){let n=document.createElement(`canvas`);n.width=n.height=e;let r=n.getContext(`2d`);r.fillStyle=`#000`,r.fillRect(0,0,e,e),r.strokeStyle=`#fff`,r.lineCap=`round`;let i=Od(31),a=(e,t,n,o,s,c)=>{let l=e+Math.sin(n)*o,u=t-Math.cos(n)*o;r.lineWidth=s,r.beginPath(),r.moveTo(e,t),r.lineTo(l,u),r.stroke();let d=Math.round(o/3.2);r.lineWidth=Math.max(1.4,s*.55);for(let a=1;a<=d;a++){let o=a/(d+1),c=e+(l-e)*o,f=t+(u-t)*o,p=n+(a%2?1:-1)*(.9+i()*.5),m=3+i()*5+s;r.beginPath(),r.moveTo(c,f),r.lineTo(c+Math.sin(p)*m,f-Math.cos(p)*m),r.stroke()}if(c===0)return;let f=c>2?3:2;for(let e=0;e<f;e++){let t=(e-(f-1)/2)*.62+(i()-.5)*.3;a(l,u,n+t,o*(.66+i()*.1),s*.72,c-1)}a(e+(l-e)*.55,t+(u-t)*.55,n+(i()>.5?.8:-.8),o*.5,s*.6,Math.max(0,c-2))};a(e/2,e-2,0,e*.3,e*.034,4);let o=new Xi(n);return o.wrapS=o.wrapT=t,o.anisotropy=4,o}function mp(e,{height:t=4,bushy:n=!1,depth:r=4}={}){let i=Od(e),a=[],o=[],s=[],c=[],l=[],u=K(0,t*.62,0),d=K(),f=K(),p=K(),m=K(),h=(e,t,n)=>{f.set(i()-.5,i()-.5,i()-.5).cross(t).normalize(),p.crossVectors(t,f);for(let r of[f,p]){let i=o.length/3;for(let[i,a]of[[0,0],[1,0],[0,1],[1,1]])d.copy(e).addScaledVector(r,(i-.5)*n*.95).addScaledVector(t,a*n),o.push(d.x,d.y,d.z),s.push(i,a),m.copy(d).sub(u).normalize().multiplyScalar(.75).add(K(0,.55,0)).normalize(),c.push(m.x,m.y,m.z);l.push(i,i+1,i+2,i+2,i+1,i+3)}},g=(e,t,n,r,o)=>{let s=K(i()-.5,i()*.4,i()-.5).multiplyScalar(n*.18),c=e.clone().addScaledVector(t,n*.5).add(s),l=e.clone().addScaledVector(t,n);o>0&&a.push(ap([e,c,l],r,r*.62,o>2?6:o>1?4:3,ip,ip,o>3?.5:.9));let u=l.clone().sub(c).normalize();if(o<=1&&h(c,u,n*1.47),o===0){h(l,u,n*1.29);return}let d=o>=3?3:2+ +(i()>.5);for(let e=0;e<d;e++){let t=e/d*Math.PI*2+i()*1.2,a=.45+i()*.45;f.set(Math.cos(t),0,Math.sin(t));let s=u.clone().multiplyScalar(Math.cos(a)).addScaledVector(f,Math.sin(a));s.y+=.22,g(l,s.normalize(),n*(.62+i()*.16),r*.6,o-1)}};if(n){let e=4+Math.floor(i()*3);for(let n=0;n<e;n++){let r=n/e*6.28+i();g(K(0,-.1,0),K(Math.cos(r)*.55,1,Math.sin(r)*.55).normalize(),t*.42,t*.022,2)}}else{let e=r>=4?.36:.44;g(K(0,-.4,0),K((i()-.5)*.25,1,(i()-.5)*.25).normalize(),t*e,t*.035,r)}let _=new Pr;return _.setAttribute(`position`,new V(o,3)),_.setAttribute(`normal`,new V(c,3)),_.setAttribute(`uv`,new V(s,2)),_.setIndex(l),{wood:zd(a.map(e=>e.toNonIndexed())),cards:_}}var hp={suit:`suit.png`,chief:`chief.png`,lionL:`lion-left.png`,lionR:`lion-right.png`,grin:`grin.png`,crown:`crown.png`,hat:`hat.png`,meat:`meat.png`,melon:`melon.png`,pair:`pair.png`,rocket:`rocket.png`,king:`king.png`,stall:`stall.png`,rifle:`rifle.png`},gp=e=>`./squad/${hp[e]}`,_p=[`grin`,`hat`,`pair`,`rocket`,`crown`],vp=[`grin`,`hat`,`pair`,`meat`,`crown`],yp=[{sticker:`grin`,who:`一线牙`,says:`抬头一线天，低头一线牙。`},{sticker:`hat`,who:`迎客狗`,says:`它迎客八百年，我刚上岗。`},{sticker:`pair`,who:`疯狗驮小狗`,says:`鳌鱼驮金龟，我驮我弟。`},{sticker:`rocket`,who:`飞来狗`,says:`石头是飞来的，我们也是。`},{sticker:`crown`,who:`登顶为王`,says:`第二高也是高，照样称王。`}],bp=bu[0].length,[,xp,Sp,Cp]=W,wp=[{sticker:`suit`,kind:`paper`,role:`保安`,tall:1.75,podium:!0,s:Cu+7.5,side:1,inset:.6,lines:[`站住，干什么的？`,`……哦，看日出的。`,`请进，路滑慢走。`]},{sticker:`grin`,kind:`snow`,design:`grin`,title:`一线牙`,tall:2.2,s:Su(0,5)-1,side:-1,inset:1.3},{sticker:`melon`,kind:`paper`,role:`安全员`,tall:1.3,podium:!0,s:Su(0,7),side:1,inset:.5,lines:[`这段靠崖，扶好栏杆。`,`安全帽要戴好。`,`我这顶？瓜皮的。`]},{sticker:`hat`,kind:`snow`,design:`hat`,title:`迎客狗`,tall:2.4,s:xp.s-18,side:-1,inset:1.6,face:xp.s-28},{sticker:`rifle`,kind:`paper`,role:`守松人`,tall:1.55,podium:!0,s:xp.s-3.5,side:1,inset:3.4,lines:[`我是守松的。`,`迎客松只许看，不许摸。`,`拍照可以，拍我也行。`]},{sticker:`lionL`,kind:`paper`,role:`镇梯神兽 · 左`,tall:1.75,s:Su(0,15)+2.5,side:1,out:1.4,pedestal:!0,lines:[`嗷——！`,`上面一百多级台阶。`]},{sticker:`lionR`,kind:`paper`,role:`镇梯神兽 · 右`,tall:1.6,s:Su(0,15)+2.5,side:-1,out:1.4,pedestal:!0,lines:[`呜——！`,`慢慢爬，不催你。`]},{sticker:`pair`,kind:`snow`,design:`pair`,title:`疯狗驮小狗`,tall:2.85,s:Sp.s-8,side:1,inset:1.7},{sticker:`stall`,kind:`paper`,role:`摊主`,tall:2.1,s:Sp.deskS+4.6,side:-1,inset:1.5,lean:-14.8,sink:.105,face:Sp.deskS-1,lines:[`凉皮、凉面、手抓饼！`,`山上价，不讲价。`,`……谁叼走了我的肉？`]},{sticker:`meat`,kind:`paper`,role:`路过的`,tall:1.25,s:Sp.s+62,side:-1,out:1.5,clear:1.3,lines:[`（嚼嚼嚼）`,`……不是我。`,`你什么都没看见。`]},{sticker:`king`,kind:`snow`,design:`king`,title:`疯狗王`,tall:6,s:Su(0,24)+4,side:1,out:5.2,face:Su(0,24)-8,onGround:!0,clear:8},{sticker:`king`,kind:`snow`,design:`sploot`,title:`躺平狗`,long:7,s:Su(0,24)+12,side:-1,out:3.6,face:Su(0,24)-30,onGround:!0,clear:7},{sticker:`crown`,kind:`snow`,design:`crown`,title:`登顶为王`,tall:2.5,s:bp-12,side:-1,inset:4.6,face:bp-24},{sticker:`chief`,kind:`paper`,role:`气象站站长`,tall:1.5,s:bp-14,side:1,inset:2.4,face:bp-11,lines:[`今日天气：{weather}。`,`日出照常，请往东看。`,`气象站不卖票。`]}],Tp={sticker:`rocket`,s:Cp.s,flight:[{tall:5.5,radius:30,height:16,seconds:40,start:0},{tall:3.4,radius:33,height:13.5,seconds:40,start:-.05},{tall:3,radius:27.5,height:18.5,seconds:40,start:-.095},{tall:4.2,radius:47,height:28,seconds:-58,start:.3},{tall:2.6,radius:24,height:19,seconds:27,start:.62},{tall:3.8,radius:64,height:40,seconds:-84,start:.8}],plaque:{title:`抬头 · 飞来狗`,s:Cp.s-4,side:1,inset:.7}},Ep={sticker:`king`,tall:230,above:.55,x:-87,z:-1556,toward:[-56,-957]},Dp=wu();function Op({s:e,side:t,inset:n,out:r}){Du(0,e,Dp);let i=n!==void 0,a=t*(i?Dp.w-n:Dp.w+r);return{x:Dp.cx+Dp.tz*a,z:Dp.cz-Dp.tx*a,y:Dp.y,inside:i}}var kp=wp.map(e=>{let t=Op(e);return Du(0,e.face??e.s-6,Dp),{...e,...t,yaw:Math.atan2(Dp.cx-t.x,Dp.cz-t.z),clear:e.clear??(e.kind===`snow`?e.tall*.6+.6:1)}}),Ap=[];if(Tp){let e=Op(Tp.plaque);Du(0,Tp.plaque.s-6,Dp),Ap.push({title:Tp.plaque.title,...e,yaw:Math.atan2(Dp.cx-e.x,Dp.cz-e.z)})}var jp=W.map(e=>{Du(0,e.deskS,Dp);let t=e.deskOff+Math.sign(e.deskOff)*1.1;return{x:Dp.cx+Dp.tz*t,z:Dp.cz-Dp.tx*t,r:3.6}});function Mp(e,t){for(let n of jp)if(Math.hypot(e-n.x,t-n.z)<n.r)return!0;for(let n of kp)if(Math.hypot(e-n.x,t-n.z)<n.clear)return!0;for(let n of Ap)if(Math.hypot(e-n.x,t-n.z)<.8)return!0;return!1}function Np(e){let t=(e,t,n=0)=>{for(let r of t)r.userData.range=e,r.userData.blob=n;return t},n=(e,n,r,i=!1,a=.42)=>{t(e,r.map(e=>e.wood)),t(n,r.map(e=>e.cards));for(let e of r)e.wood.userData.noShadow=i,e.cards.computeBoundingBox(),e.wood.userData.blob=e.cards.boundingBox.max.y*a;return r};return{boulders:t(160,[3,8,14].map(e=>qd(e)),1.25),pillars:t(900,[5,17,29].map(e=>Jd(e))),pines:t(280,[101,202,303].map(e=>fp(e)),1.7),trees:n(130,290,[mp(41,{height:3.4}),mp(52,{height:4.3}),mp(63,{height:5.2})]),bushes:n(80,190,[mp(74,{height:1.3,bushy:!0}),mp(85,{height:1.7,bushy:!0})],!0,.6),saplings:n(120,300,[mp(96,{height:3,depth:3}),mp(107,{height:3.8,depth:3})],!0),frost:e.frost(pp()),perches:[],canopies:[]}}var Pp=[],Fp={value:1};function Ip(){let e=new Map,t=new z,n=new z(0,1,0),r=new rn,i=new Nt,a=new z,o=new z;for(let{x:s,y:c,z:l,r:u}of Pp){let d=Gf(s,l),f=d;if(c>d+.35)t.copy(n),f=c;else if(t.set(d-Gf(s+1.2,l),1.2,d-Gf(s,l+1.2)).normalize(),t.y<.8)continue;let p=`${Math.floor(s/110)},${Math.floor(l/110)}`,m=e.get(p);m||e.set(p,m=[]),m.push(r.compose(a.set(s,f+.06,l),i.setFromUnitVectors(n,t),o.set(u,1,u)).clone())}Pp.length=0;let s=new ta(1,10);s.rotateX(-Math.PI/2);let c=new qa({uniforms:{...Zu,uShade:Fp},transparent:!0,depthWrite:!1,blending:5,blendSrc:200,blendDst:202,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3,vertexShader:`
      varying vec2 vDisc;
      varying vec3 vWorldPos;
      void main() {
        vDisc = position.xz;
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorldPos = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      uniform float uShade;
      varying vec2 vDisc;
      varying vec3 vWorldPos;
      ${Qu}
      void main() {
        float core = 1.0 - smoothstep(0.1, 1.0, length(vDisc));
        // 远了、被雾遮住了，就看不出来了
        float seen = (1.0 - smoothstep(70.0, 130.0, length(vWorldPos - cameraPosition))) * (1.0 - atmosphereAmount(vWorldPos));
        gl_FragColor = vec4(mix(vec3(1.0), vec3(0.6, 0.67, 0.84), core * core * 0.9 * uShade * seen), 1.0);
      }
    `}),l=new Mn;for(let t of e.values()){let e=new Fi(s,c,t.length);t.forEach((t,n)=>e.setMatrixAt(n,t)),e.renderOrder=1,e.userData.range=150,l.add(e)}return l}function Lp(e,t,n,r=0){if(!e)return;t.boundingBox||t.computeBoundingBox();let i=t.boundingBox,a=n.position,o=n.scale,s=Math.max(i.max.x-i.min.x,i.max.z-i.min.z)*.45*Math.max(o.x,o.z);e.push({x:a.x,z:a.z,y0:a.y+(r?i.max.y*r:i.min.y)*o.y,y1:a.y+i.max.y*o.y,r:Math.max(.75,s)})}function Rp(e,t){e.cards.boundingBox||e.cards.computeBoundingBox();let n=t.position;return{x:n.x,y:n.y+e.cards.boundingBox.max.y*t.scale.y*.88,z:n.z}}var zp=2.3,Bp=.03,Vp=.75,Hp=new z,Up=new rn,Wp=new Nt,Gp=new mn,Kp={clear:0,y:0,cx:0,cz:0},qp=new Float32Array,Jp=new Float32Array,Yp=new WeakSet;function Xp(e,t){let{position:n,scale:r,yaw:i=0,tilt:a=0,lean:o=0}=t;e.boundingSphere||e.computeBoundingSphere();let s=e.boundingSphere.radius*Math.max(r.x,r.y,r.z),c=Hf(n.x,n.z),l=Math.ceil(s)+3;if(Wf(n.x,n.z,c,2,Kp),Kp.clear-s>Bp)return 1/0;let u=Kp.y,d=e.getAttribute(`position`),f=d.count,p=e.index;qp.length<f&&(qp=new Float32Array(f),Jp=new Float32Array(f));let m=p&&f<400;Up.compose(n,Wp.setFromEuler(Gp.set(a,i,o,`YXZ`)),r);let h=1/0;for(let e=0;e<f;e++){if(Hp.fromBufferAttribute(d,e).applyMatrix4(Up),!m){let e=Vp*(Math.hypot(Hp.x-n.x,Hp.z-n.z)+1);if(Hp.y-u>zp+e||Hp.y-u<-e)continue}Wf(Hp.x,Hp.z,c,l,Kp),qp[e]=Kp.clear,Jp[e]=Hp.y-Kp.y,Jp[e]>-.1&&Jp[e]<zp&&Kp.clear<h&&(h=Kp.clear)}if(m)for(let e=0;e<p.count;e+=3)for(let t=0;t<3;t++){let n=p.getX(e+t),r=p.getX(e+(t+1)%3);for(let e of[0,zp]){if(Jp[n]>e==Jp[r]>e)continue;let t=(e-Jp[n])/(Jp[r]-Jp[n]);h=Math.min(h,qp[n]+(qp[r]-qp[n])*t)}}return h}function Zp(e,t,{ground:n=!1,always:r=!1}={}){let{position:i}=t,a=t.yaw??0,o=Xp(e,t),s=a;for(let n=1;n<8&&o<Bp;n++){t.yaw=a+n*Math.PI/4;let r=Xp(e,t);r>o&&(o=r,s=t.yaw)}t.yaw=s;for(let a=0;a<5&&o<Bp;a++){Wf(i.x,i.z,Hf(i.x,i.z),2,Kp);let a=i.x-Kp.cx,s=i.z-Kp.cz,c=Math.hypot(a,s);if(c<.01)break;let l=Bp-o+.02,u=n?Gf(i.x,i.z):0;if(i.x+=a/c*l,i.z+=s/c*l,n){let e=Gf(i.x,i.z)-u;if(!r&&Math.abs(e)>1.2)return!1;i.y+=e}o=Xp(e,t)}return r||o>=Bp}function Qp(e,t,n){let r=new Fi(e,t,n.length),i=new rn,a=new Nt,o=new mn,s=e.userData.blob;return n.forEach(({position:e,scale:t,yaw:n=0,tilt:c=0,lean:l=0},u)=>{a.setFromEuler(o.set(c,n,l,`YXZ`)),r.setMatrixAt(u,i.compose(e,a,t)),s&&Pp.push({x:e.x,y:e.y,z:e.z,r:s*Math.max(t.x,t.z)})}),r.receiveShadow=!0,r.castShadow=!e.userData.noShadow,r.userData.range=e.userData.range??400,r}var $p=class{constructor(e){this.items=[],this.track(e)}track(e){e.updateMatrixWorld(!0);let t=new nr;e.traverse(e=>{let n=e.userData.range;if(n===void 0)return;let r=t.setFromObject(e).getBoundingSphere(new Er);this.items.push({object:e,sphere:r,range:n})})}update(e,t,n=1){for(let{object:r,sphere:i,range:a}of this.items)r.visible=e.position.distanceTo(i.center)-i.radius<Math.min(a*n,t)}},em=class{constructor(e,t,n,r,i,a=!1){this.materials=t,this.route=n,this.origin=r,this.random=Od(i);let o=(e,t)=>a?[...e].sort(()=>this.random()-.5).slice(0,t):e;this.kit={...e,boulders:o(e.boulders,2),pillars:o(e.pillars,1),pines:o(e.pines,1),trees:o(e.trees,2),bushes:o(e.bushes,1),saplings:o(e.saplings,1)},this.group=new Mn,this.hit=wu(),this._lists=new Map}between(e,t){return e+this.random()*(t-e)}pick(e){return e[Math.floor(this.random()*e.length)]}frame(e){return Du(this.route,this.origin+e,this.hit)}at(e,t,n,{sink:r=0,level:i=!1}={}){let a=this.frame(e),o=t*(a.w+n),s=a.cx+a.tz*o,c=a.cz-a.tx*o,l=new z(s,(i?a.y:Gf(s,c))-r,c);return i||Yp.add(l),l}around(e,t,{sink:n=0,level:r=!1,back:i=!1}={}){let a=this.frame(0),o=L.degToRad(e),s=a.w+t,c=Math.cos(o)*s*(i?-1:1),l=Math.sin(o)*s,u=a.cx+a.tx*c+a.tz*l,d=a.cz+a.tz*c-a.tx*l,f=new z(u,(r?a.y:Gf(u,d))-n,d);return r||Yp.add(f),f}clear(e,t=.4){return Kf(e.x,e.z)>t}add(e,t,n,r=!1,i=!1){if(!r){let{x:e,z:t}=n.position;if(Kf(e,t)<.15||Mp(e,t))return!1}if(i&&(!Zp(e,n,{ground:Yp.has(n.position),always:r})||!r&&Mp(n.position.x,n.position.z)))return!1;let a=this._lists.get(e);return a||this._lists.set(e,a={material:t,items:[]}),a.items.push(n),!0}pillar(e,t,n,r={}){let i=new z(t/.8,n/5,t/.8);this.add(this.pick(this.kit.pillars),this.materials.rock,{position:e,scale:i,yaw:this.between(0,6.28),...r},!0,!0)}boulder(e,t,n={},r=!1){let i=new z(t*this.between(.85,1.25),t*this.between(.7,1.1),t*this.between(.85,1.25));e.y-=t*.18,this.add(this.pick(this.kit.boulders),this.materials.rock,{position:e,scale:i,yaw:this.between(0,6.28),...n},r,!0)}pine(e,t,n=0){e.y-=.2;let r=this.pick(this.kit.pines),i={position:e,scale:new z(t,t,t),yaw:this.between(0,6.28),lean:n};this.add(r,this.materials.pine,i,!1,!0)&&Lp(this.kit.canopies,r,i,.42)}_frosted({wood:e,cards:t},n,r){let i={position:n,scale:new z(r,r*this.between(.9,1.1),r),yaw:this.between(0,6.28),lean:this.between(-.08,.08)};return n.y-=.05,this.add(e,this.materials.frostWood,i,!1,!0)?(this.add(t,this.kit.frost,i),Lp(this.kit.canopies,t,i),i):null}tree(e,t=this.between(.85,1.2)){let n=this.pick(this.kit.trees),r=this._frosted(n,e,t);r&&this.kit.perches.push(Rp(n,r))}bush(e,t=this.between(.85,1.2)){this._frosted(this.pick(this.kit.bushes),e,t)}sapling(e,t=this.between(.8,1.25)){this._frosted(this.pick(this.kit.saplings),e,t)}build(){for(let e of this.group.children)e.userData.range??=1/0;for(let[e,{material:t,items:n}]of this._lists)this.group.add(Qp(e,t,n));return this.group}},tm=new Rd,nm=.7,rm=8,im=9,am=.12;function om(e){let t=Su(0,1),n=Su(0,4),r=Math.ceil((n-t)/nm),i=wu(),a=new Mn,o=[];for(let s of[1,-1]){let c=[],l=[],u=[],d=s>0?0:50,f=e=>{let t=Math.sin((e+d)*12.9898)*43758.5453;return t-Math.floor(t)},p=(e,t)=>.14+.7*f(e)+.3*(.5+tm.noise(t*.05+e*11.3,e*5.7+d,2.1)),m=Array.from({length:rm},(e,t)=>t>0&&t<=2&&f(t)-f(t-1)>.3),h=17+2*m.filter(Boolean).length,g=(e,t)=>{Du(0,e,i);let n=.75*(s>0?i.riseL:i.riseR),r=t=>n*t/rm+.7*tm.noise(e*.07,t*3.1+d,7.7),a=(e,n,r=0,a=0)=>{let o=s*(i.w+(t?im:e));c.push(i.cx+i.tz*o,i.y+n,i.cz-i.tx*o),l.push(r,-1-a)},u=(t,n)=>.14*tm.noise(e*.9,n*.7,t+d);a(p(0,e)+u(0,-1.6),-1.48,1);for(let n=1;n<rm;n++){let c=r(n),l=p(n-1,e),f=p(n,e),h=L.smoothstep(f-l,.035,.32),g=h*tm.noise(e*.43,n*9.2+d,4.7),_=h*tm.noise(e*1.23,n*2.8+d,1.4),v=c+.37*g+.14*_,y=Math.max(.075,am+.09*_),b=l+u(n-1,c)+Math.max(0,_*.34),x=f+u(n,c),S=L.smoothstep(x-b,.09,.5)*L.smoothstep(g-_,-.18,.43);if(a(b,v-y,0,S),m[n]&&(a(b-.055*S,v-y*.52,.2,S),a(L.lerp(b,x,.32),v+.105*S,.5,S)),a(x,v+y,1,S),!t&&c>2.4&&l-f>.2){let e=s*(i.w+f+.11);o.push({x:i.cx+i.tz*e,y:i.y+c+.21,z:i.cz-i.tx*e,tx:i.tx,tz:i.tz})}}a(p(7,e)+u(7,n),n-am,0,-1),a(im,n,0,-1)};g(t,!0);for(let e=0;e<=r;e++)g(t+(n-t)*e/r,!1);g(n,!0);let _=r+3;for(let e=0;e<_-1;e++)for(let t=0;t<h-1;t++){let n=e*h+t,r=n+h,i=n+1,a=r+1;s>0?u.push(n,r,i,i,r,a):u.push(n,i,r,r,i,a)}let v=new Pr;v.setAttribute(`position`,new V(c,3)),v.setAttribute(`color`,new V(new Float32Array(c.length).fill(.77),3)),v.setAttribute(`uv`,new V(l,2)),df(v),v.setIndex(u);let y=v.toNonIndexed();y.computeVertexNormals();let b=new H(y,e);b.castShadow=b.receiveShadow=!0,b.userData.range=1/0,a.add(b)}return{group:a,eaves:o}}function sm(e){let t=Od(88),n=new Na([[.018,-1],[.4,-.52],[.6,-.17],[1,0]].map(([e,t])=>new R(e,t)),6),r=td(new Xa({color:13099254,emissive:3429507}),`ice`,e=>{e.fragmentShader=e.fragmentShader.replace(`#include <opaque_fragment>`,`
      float rim = pow(1.0 - abs(dot(normalize(vViewPosition), normal)), 2.5);
      float band = sin(vWorldPos.y * 28.0 + vWorldPos.x * 13.0) * 0.02;
      float glint = pow(max(0.0, dot(normal, normalize(vec3(0.7, 0.13, 0.64)))), 48.0);
      outgoingLight += vec3(0.51, 0.84, 1.0) * (0.53 * rim + band + glint);
      #include <opaque_fragment>`)}),i=[];for(let n of e){if(t()>.74)continue;let e=4+Math.floor(t()*5);for(let r=0;r<e;r++){let a=.41+t()*t()*2.22,o=.034+t()*.053,s=(r/e-.5)*.67+.06*t(),c=(t()-.5)*.17;i.push({position:new z(n.x+n.tx*s+n.tz*c,n.y,n.z+n.tz*s-n.tx*c),scale:new z(o,a,o)})}}let a=new Fi(n,r,i.length),o=new rn,s=new Nt;return i.forEach(({position:e,scale:t},n)=>a.setMatrixAt(n,o.compose(e,s,t))),a.userData.range=120,a}function cm(e){let t=new G,n=wu(),r=Su(0,1)+.9,i=Su(0,4)-1.2,a=Math.ceil((i-r)/2.45),o=new La(.061,.016,5,10),s=3686738,c=11695683;for(let e of[1,-1]){let l=[];for(let u=0;u<=a;u++){Du(0,L.lerp(r,i,u/a),n);let d=e*(n.w-.1),f=n.cx+n.tz*d,p=n.y+.99,m=n.cz-n.tx*d,h=Math.atan2(n.tx,n.tz);if(t.add(o,c,f,p,m,{ry:h}),t.cylinder(.027,.029,1.22,s,f+e*n.tz*.68,p,m-e*n.tx*.68,{ry:h,rz:Math.PI/2},6),t.box(.14,.074,.073,c,f+e*n.tz*.13,p,m-e*n.tx*.13,{ry:h}),u){let e=l.at(-1).clone().lerp(new z(f,p,m),.5);e.y-=.14,l.push(e)}l.push(new z(f,p-.016,m))}t.add(new Ra(new ma(l),a*7,.039,6),s,0,0,0)}let l=t.toMesh(e);return l.userData.range=75,l.receiveShadow=!0,l}function lm(e,t){let n=new Mn,{group:r,eaves:i}=om(t.passage);n.add(r,sm(i),cm(t.built));let a=new em(e,t,0,Su(0,0),11);for(let e=-44;e<16;e+=a.between(2.6,4.2))for(let t of[1,-1]){let n=a.random();n<.34?a.tree(a.at(e,t,a.between(.8,2.2))):n<.62?a.bush(a.at(e,t,a.between(.4,1.8))):n<.86&&a.boulder(a.at(e,t,a.between(.3,1.4)),a.between(.4,1.1))}for(let[e,t]of[[-32,1],[-9,1],[-14,-1],[8,1],[6,-1]])a.pine(a.at(e,t,a.between(7,11)),a.between(.9,1.2));let o=a.frame(-Su(0,0));for(let[e,t,n]of[[2.6,-.9,1.9],[3,1.3,1.6],[4.6,.2,2.2]]){let r=o.cx-o.tx*e+o.tz*t,i=o.cz-o.tz*e-o.tx*t;a.boulder(new z(r,o.y+.2,i),n,{},!0)}let s=Su(0,1)-Su(0,0);for(let e of[1,-1])a.pillar(a.at(s-2.5,e,4.2,{sink:3,level:!0}),5.5,a.between(24,30)),a.pillar(a.at(s-7,e,6.5,{sink:3,level:!0}),5,a.between(15,20));for(let[e,t,n]of[[30,10,2.4],[52,13.5,2.9],[70,9.5,2.2],[84,12,2.6]]){let r=a.frame(s+e);a.boulder(new z(r.cx,r.y+t,r.cz),n,{},!0)}n.add(a.build());let c=new em(e,t,0,Su(0,4),12);for(let e of[1,-1])c.pillar(c.at(2,e,4.5,{sink:3,level:!0}),5,c.between(20,26));for(let e=6;e<=30;e+=c.between(3,5))c.pillar(c.at(e,1,c.between(4.5,7),{sink:3,level:!0}),c.between(3.5,5),c.between(14,22)),c.random()<.7&&c.boulder(c.at(e+1,1,c.between(.3,1)),c.between(.5,1.2)),e>12&&c.random()<.75?c.tree(c.at(e,-1,c.between(.9,2.2))):e>10&&c.bush(c.at(e,-1,c.between(.5,1.8)));return n.add(c.build()),n}var um=6.5,dm=1.38;function fm(e){let t=e.getAttribute(`position`),n=0;for(let e=0;e<t.count;e++)n=Math.max(n,Math.hypot(t.getX(e),t.getZ(e)));return n}function pm(e,t){let n=new Mn,r=Od(355),i=(e,t)=>e+r()*(t-e),a=W[1],o=wu(),s=(e,t,n,r=0,i=!1)=>{Du(0,a.s+e,o);let s=t*(o.w+n),c=o.cx+o.tz*s,l=o.cz-o.tx*s;return new z(c,(i?o.y:Gf(c,l))-r,l)},c=(e,t)=>e.map(e=>({shape:e,items:[],push(n,r=t){Zp(e,n,{ground:r,always:!0}),this.items.push(n)}})),{boulders:l,pillars:u}=e,d=c(l,!0),f=c(u,!1),p=e=>e[Math.floor(r()*e.length)],m=e=>Math.abs(e-20)<7?1.5:0;for(let e=-66;e<=46;e+=i(4.5,7)){let t=Math.abs(e-2)<7,n=i(3.2,5.4),r=p(f),a=t?3.6:i(3.45,5.65);r.push({position:s(e,1,1.4+n*.85+a+m(e),3,!0),scale:new z(n/.8,i(15,30)/5,n/.8),yaw:i(0,6.28),tilt:i(-.04,.04),lean:i(-.04,.04)})}for(let e=-62;e<=44;e+=i(6,9)){let t=i(5,8);p(f).push({position:s(e,1,i(10,16)+m(e),3,!0),scale:new z(t/.8,i(34,52)/5,t/.8),yaw:i(0,6.28),tilt:i(-.04,.04)})}for(let[e,t,n]of[[-4.5,5.2,30],[2.5,5.8,36],[9,5,28]])p(f).push({position:s(e,1,5.2+t*.85,3,!0),scale:new z(t/.8,n/5,t/.8),yaw:i(0,6.28)});let h=(e,t,n,r)=>{p(d).push({position:s(e,t,n+r*.7,r*.18),scale:new z(r*i(.85,1.25),r*i(.7,1.1),r*i(.85,1.25)),yaw:i(0,6.28)})};for(let e=-62;e<=46;e+=i(3,6))h(e,1,i(1.35,2.25),i(.5,1.5));for(let e=-58;e<=48;e+=i(7,13))h(e,-1,i(.5,1.4),i(.5,1.2));f.forEach(({shape:e,items:r})=>r.length&&n.add(Qp(e,t.rock,r))),Du(0,a.s+2,o);let g=s(2,1,um-o.w),_={x:o.tz,z:-o.tx},v={x:o.tx,z:o.tz},y=[];for(let[e,t,n]of[[0,0,1.9],[2.3,-1.5,1.5],[2.5,1.3,1.4],[.5,2.3,1.15]]){let r=g.x+_.x*e+v.x*t,a=g.z+_.z*e+v.z*t,o=p(d);o.items.push({position:new z(r,g.y-n*.25,a),scale:new z(n*1.25,n*.85,n*1.2),yaw:i(0,6.28)}),y.push({x:r,z:a,r:fm(o.shape)*n*1.25+.3})}n.userData.obstacles=y,d.forEach(({shape:e,items:r})=>r.length&&n.add(Qp(e,t.rock,r)));let{boughs:b,needles:x}=dp(),S=new H(b,t.welcome),C=new H(x,t.pineTips(cp()));C.userData.range=90,C.receiveShadow=!0,S.add(C),S.name=`迎客松`,S.position.set(g.x,g.y+1.3,g.z),S.scale.setScalar(dm),Du(0,a.s+2,o);let w=L.degToRad(28),T=-o.tz*Math.cos(w)-o.tx*Math.sin(w),E=o.tx*Math.cos(w)-o.tz*Math.sin(w);S.rotation.y=Math.atan2(-E,T),S.castShadow=S.receiveShadow=!0,S.userData.range=1/0,n.add(S);for(let t of[6.2,9.6])e.canopies.push({x:g.x+T*t,z:g.z+E*t,y0:g.y+4.8,y1:g.y+8.6,r:2.6});let D=c(e.pines,!0),O=(e,t,n,r,a=0)=>{p(D).push({position:s(e,t,n,.2),scale:new z(r,r,r),yaw:i(0,6.28),lean:a})};O(-34,1,8,1),O(-18,1,12,1.25,.12),O(19,1,9,1.1,-.1),O(33,1,13,.95),O(-30,-1,2.3,.85,.18),O(27,-1,2.4,.9,-.15),D.forEach(({shape:e,items:r})=>r.length&&n.add(Qp(e,t.pine,r)));let k=e.frost,A=[...e.trees,...e.bushes],ee=A.map(()=>[]),j=(t,n,r,a)=>{let o=i(.85,1.2),c={position:s(n,r,a,.05),scale:new z(o,o*i(.9,1.1),o),yaw:i(0,6.28),lean:i(-.08,.08)};r===1&&t>=e.trees.length&&Math.abs(n-2)<3||Zp(A[t].wood,c,{ground:!0})&&(ee[t].push(c),Lp(e.canopies,A[t].cards,c),t<e.trees.length&&e.perches.push(Rp(A[t],c)))},te=()=>Math.floor(r()*3),M=()=>3+Math.floor(r()*2);for(let e=-56;e<=50;e+=i(5.5,9))j(te(),e,-1,i(.9,2.3));for(let e=-52;e<=44;e+=i(8,13))Math.abs(e-2)>8&&j(te(),e,1,i(.5,1.1));for(let e=-58;e<=48;e+=i(2.5,5)){let t=M(),n=r()>.5?1:-1,a=i(.4,n===1?.75:2.4);j(t,e,n,a)}for(let e=-50;e<=40;e+=i(9,14))j(te(),e,1,i(12,22));return A.forEach(({wood:e,cards:r},i)=>{ee[i].length&&n.add(Qp(e,t.frostWood,ee[i]),Qp(r,k,ee[i]))}),n}function mm(e,t){let n=new em(e,t,0,W[2].s,707),r=new H(Qd(),t.rock);r.position.copy(n.at(3,1,8.5,{sink:2.2}));let i=n.frame(3);r.rotation.y=Math.atan2(-i.tz,i.tx);let a=new H(e.boulders[1],t.rock);a.position.set(-3.4,6.2,0),a.scale.set(2.3,1.6,1.9);let o=new H(e.boulders[0],t.rock);o.position.set(-1.2,7,.2),o.scale.set(.8,.65,.7),r.add(a,o),r.traverse(e=>e.castShadow=e.receiveShadow=!0),n.group.add(r);for(let e=-16;e<=20;e+=n.between(2.5,4.5))n.boulder(n.at(e,1,n.between(.3,1.6)),n.between(.5,1.3)),n.random()<.5&&n.bush(n.at(e+1,1,n.between(.3,1.4)));for(let e=-22;e<=24;e+=n.between(5.5,9))n.tree(n.at(e,-1,n.between(.9,2.2))),n.random()<.6&&n.boulder(n.at(e+2.5,-1,n.between(.5,1.4)),n.between(.5,1.1));return n.pine(n.at(-13,1,4.5),1,.14),n.pine(n.at(19,1,4),.9,-.12),n.pine(n.at(7,-1,2.4),.85,-.2),n.build()}function hm(e){let t=e.getAttribute(`position`),n=0;for(let e=0;e<t.count;e++)Math.hypot(t.getX(e),t.getZ(e))<.3&&(n=Math.max(n,t.getY(e)));return n}function gm(e,t){let n=new em(e,t,0,W[3].s,404),r=e.pillars[0],i=n.at(0,1,9,{level:!0});i.y+=.5-hm(r)*(24/5),n.add(r,t.rock,{position:i,scale:new z(10/.8,24/5,10/.8),yaw:.4},!0),n.pillar(n.at(-10,1,8.5,{level:!0,sink:20}),6,16),n.pillar(n.at(10,1,8,{level:!0,sink:20}),6.5,17),n.pillar(n.at(4,1,19,{level:!0,sink:26}),7,20),n.pillar(n.at(-6,1,17,{level:!0,sink:26}),6,18);let a=n.at(0,1,9,{level:!0});n.add(e.boulders[1],t.rock,{position:a,scale:new z(8.5,2.6,7.5),yaw:1.1},!0);let o=n.frame(0),s=new H($d(),t.rock);s.position.set(a.x,a.y+2.1,a.z),s.scale.setScalar(1.2),s.rotation.y=Math.atan2(-o.tz,o.tx),s.castShadow=s.receiveShadow=!0,n.group.add(s);for(let e=-20;e<=22;e+=n.between(3.5,6))!(Math.abs(e)<9)&&n.random()<.6?n.tree(n.at(e,1,n.between(.9,2))):n.random()<.6&&n.bush(n.at(e,1,n.between(.4,1.4))),n.random()<.7?n.tree(n.at(e,-1,n.between(.9,2.2))):n.boulder(n.at(e,-1,n.between(.4,1.4)),n.between(.5,1.1));return n.pine(n.at(-14,1,2.6),.9,.2),n.pine(n.at(16,-1,2.4),.85,-.18),n.build()}function _m(e,t,n,r,i){let a=new B(t),o=new Float32Array(e.getAttribute(`position`).count*3);for(let e=0;e<o.length;e+=3)a.toArray(o,e);return e.setAttribute(`color`,new br(o,3)),e.deleteAttribute(`uv`),e.translate(n,r,i),e}var vm=15525594,ym=13617860,bm=3359326,xm=9061942,Sm=10263202,Cm=16185596;function wm(){let e=(e,t,n,r,i,a,o)=>_m(new ea(e,t,n),r,i,a,o),t=[e(12,7,8.6,Sm,0,-3.5,0),e(9,3.6,6,vm,1,1.8,0),e(9.8,.35,6.8,ym,1,3.78,0),e(1.1,2.1,.12,xm,1.2,1.05,3.02),_m(new na(2,2.2,6.6,14),vm,-4,3.3,0),_m(new na(2.5,2.5,.35,14),ym,-4,6.75,0),_m(new Ia(2.5,16,12),Cm,-4,8.7,0),_m(new na(.06,.06,4.2,5),Sm,4.2,6,-1.5),e(.7,.5,.5,Cm,4.2,7.6,-1.5)];for(let n of[-1.6,3,4.6])t.push(e(1.1,1.2,.12,bm,n,2,3.02));for(let n of[2.2,4.4])t.push(e(.7,1,.12,bm,-4,n,2.06));return zd(t.map(e=>e.toNonIndexed()))}var Tm=1.7;function Em(e){let t=new Mn,n=new H(zd([_m(new ea(1.7,2.9,.44),15328476,0,3.15,0),_m(new ea(2.3,Tm,1),11118248,0,Tm/2,0)]),e.built);n.castShadow=n.receiveShadow=!0;let r=document.createElement(`canvas`);r.width=320,r.height=544;let i=r.getContext(`2d`);i.fillStyle=`#b3261e`,i.textAlign=`center`,i.textBaseline=`middle`,i.font=`bold 132px "Kaiti SC", "STKaiti", "KaiTi", "PingFang SC", serif`,[`光`,`明`,`顶`].forEach((e,t)=>i.fillText(e,160,84+t*140)),i.font=`bold 44px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,i.fillText(`海拔 1860 米`,160,492);let a=new Xi(r);a.colorSpace=Be,a.anisotropy=4;let o=new H(new Fa(1.5,2.55),td(new Xa({map:a,alphaTest:.4}),`engraving`));return o.position.set(0,3.15,.225),t.add(n,o),t}function Dm(e,t){let n=new em(e,t,0,bu[0].length,1860),r=n.frame(0),i=r.tx,a=r.tz,o=new H(wm(),t.built);o.position.copy(n.at(-9,1,9.5,{level:!0})),o.rotation.y=Math.atan2(-a,i),o.castShadow=o.receiveShadow=!0,n.group.add(o);let s=Em(t);s.position.copy(n.around(74,.9,{level:!0,sink:.5})),s.rotation.y=Math.atan2(r.cx-s.position.x,r.cz-s.position.z),n.group.add(s);for(let e=-165;e<=165;e+=n.between(11,19)){let t=Math.abs(e)<62;Math.abs(e-74)<12||(!t&&n.random()<.3?n.tree(n.around(e,n.between(1.4,3))):n.random()<.75&&n.bush(n.around(e,n.between(.5,2.4))),n.random()<.6&&n.boulder(n.around(e+6,n.between(.5,3)),n.between(.5,t?.9:1.5)))}n.tree(n.around(-50,2.4),1.25);for(let e=-34;e<-8;e+=n.between(3,5))for(let t of[1,-1])n.random()<.55&&n.bush(n.at(e,t,n.between(.4,2.2))),n.random()<.4&&n.boulder(n.at(e,t,n.between(.4,2)),n.between(.5,1.2));return n.build()}var Om=`ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_`;function km(e){return e.map(([e,t])=>Om[e>>6]+Om[e&63]+Om[t]).join(``)}function Am(e){if(typeof e!=`string`||e.length<12||e.length>72||e.length%3||/[^\w-]/.test(e))return[];let t=[];for(let n=0;n<e.length;n+=3){let[r,i,a]=[...e.slice(n,n+3)].map(e=>Om.indexOf(e)),o=r*64+i;if(Math.min(r,i,a)<0||o>240||n&&o-t.at(-1)[0]<3)return[];t.push([o,a])}return t}function jm(e,t,n){if(!Number.isFinite(t)||t<0||!Number.isFinite(n))return;let r=Math.round(t*20);if(e.length>=24||t>12||e.length&&r-e.at(-1)[0]<3)return;let i=Math.atan2(Math.sin(n),Math.cos(n));e.push([r,Math.round((i/Math.PI+1)*31.5)])}function Mm(e,t,n=!1){let r=new URL(t);return r.search=``,r.hash=`${n?`rain`:`steps`}=${e}`,r.href}function Nm(e){let t=/^#(rain|steps)=([\w-]{12,72})$/.exec(e);return t&&Am(t[2]).length?{audio:t[1]===`rain`,code:t[2]}:null}var Pm=[[0,32],[10,32],[32,33],[42,32],[57,52],[83,54],[96,34],[108,32]];function Fm(e){let t=Am(e);return t.length?t:Pm}function Im(e){let t=Fm(e),n=[{time:t[0][0]/20,turn:t[0][1],at:-9}];for(;n.length<t.length||n.at(-1).at<25;){let e=n.length%t.length,[r,i]=t[e],a=e?(r-t[e-1][0])/20:.52,o=n.length<t.length?a:Math.min(a,.87),s=n.at(-1);n.push({time:s.time+o,turn:i,at:s.at+4.35*Math.min(o,.55)})}let r=34/(n.at(-1).at+9);for(let e of n)e.at=(e.at+9)*r-9;return n.at(-1).at=25,n}var Lm=[[`登山小铺`,`手绘山路图`,`收好地图`,`“这张图我画得有点歪。顺着红线走，过了最窄的石阶，就能看见天了。”`],[`迎客小铺`,`松枝书签`,`夹进手账`,`“把长长的那一枝夹在书里吧。下次翻到这一页，就又走到迎客松了。”`],[`鳌鱼茶摊`,`毛峰茶签`,`尝尝毛峰`,`“毛峰刚沏好，先捂捂手。茶喝完了，杯子底下那张小茶签送你。”`],[`飞来邮亭`,`飞来石徽章`,`收下徽章`,`“这一小块石头比山上那块轻得多。别在包上，让它跟你一起去看日出。”`],[`光明顶小铺`,`日出明信片`,`写明信片`,`“这里有纸，也有笔。刚才看见的那一缕光，你想寄给谁？”`]],Rm=[`有些路，暂时没有机会一起走。`,`所以先在这里，陪你走了一遍。`,`愿你往后的每一次出发，都能遇见这样的日出。`],zm=[`雪地里有一只红手套`,`红手套在口袋里，袖口绣着一棵松`,`红手套还给了迎客松前的她`,`在光明顶，又看见了那只挥动的红手套`],Bm=e=>e.mitt>=2||e.meeting>0,Vm=e=>e.mitt===3||e.meeting===2;function Hm(e,t=0,n=0){let r=Du(0,e,wu());return{x:r.cx+r.tz*t,z:r.cz-r.tx*t,y:r.y+n}}function Um(e=new Date){return`${e.getFullYear()} 年 ${e.getMonth()+1} 月 ${e.getDate()} 日`}function Wm(e={}){let t=e.trip??{},n=(e,t)=>typeof e==`string`?e.slice(0,t):``;return{peak:t.peak===!0||e.s>=xu||t.peak==null&&(e.reached>=xu||e.sunrise>0||Array.isArray(e.stamps)&&e.stamps.includes(4)),gifts:Array.from(new Set(Array.isArray(t.gifts)?t.gifts.filter(e=>Number.isInteger(e)&&Lm[e]):[])),mitt:[1,2,3].includes(t.mitt)?t.mitt:0,visits:Object.fromEntries(Object.entries(t.visits??{}).filter(([,e])=>Number.isSafeInteger(e)&&e>0)),heart:t.heart===!0,plum:t.plum===!0,snowman:t.snowman===!0,letter:t.letter===!0,date:/^\d{4} 年 \d{1,2} 月 \d{1,2} 日$/.test(t.date)?t.date:``,message:n(t.message,48),signature:n(t.signature,12),album:n(t.album,80),guest:Am(t.guest).length?t.guest:``,steps:Am(t.steps).length?t.steps:``,watch:[`clear`,`fog`].includes(t.watch)?t.watch:``,wave:t.wave===!0,quiet:t.quiet===!0,together:t.together===!0,pauses:Array.from(new Set(Array.isArray(t.pauses)?t.pauses.filter(e=>typeof e==`string`&&Object.hasOwn(Gm,e)):[])),passBy:t.passBy===!0,portrait:t.portrait===!0,tea:[`毛峰`,`姜茶`].includes(t.tea)?t.tea:``,window:t.window===!0,meeting:[1,2].includes(t.meeting)?t.meeting:0,leaves:[`wintergreen`,`berries`,`fern`].filter(e=>Array.isArray(t.leaves)&&t.leaves.includes(e)),replies:Object.fromEntries(Object.entries(t.replies??{}).filter(([e,t])=>Object.hasOwn(Gm,e)&&[0,1].includes(t))),counter:[0,1,2,3,4].filter(e=>Array.isArray(t.counter)&&t.counter.includes(e))}}var Gm={tourist:`风一吹，松针上的雪往下掉，像是树也按了一下快门。`,porter:`听见扁担咯吱响了吧？一步一声，走久了也成了曲子。`,shooter:`有一回我等了两个钟头，雾只散了三秒。那三秒我忘了拍。`,roper:`前两天捡上来一顶帽子，失主还在山下等着它呢。`,hiker:`左脚好了，右脚还差一个扣。你先走，山顶见。`,pointer:`快看，刚才还是灰的那座山，尖尖上已经是金色了。`,watcher:`我刚才一直举着手机。现在想把它收起来，看一会儿。`,sitter:`你看，杯子上这座山，像不像对面那座？`,sweeper:`昨天扫到这里，在雪地里看见一长串小爪印，拐进林子就没了。`,drinker:`这一杯茶，第一口是暖的，第二口才喝出甜来。`};function Km(e,t,n,r){let{who:i,lines:a}=e,o=t.visits[i]??0;if(t.visits[i]=o+1,i===`tourist`&&t.mitt===1)return[`“咦，你捡到一只红手套？袖口有棵小松树，是我绣的。”`];if(i===`tourist`&&t.mitt>=2&&o%2)return[`“这次我把手套系在背包上啦。光明顶见！”`];if(!o&&i===`sweeper`&&!t.mitt)return[a[0],`“前面雪地里有一点红。你帮我看看，是谁落下的东西？”`];let s=[a[0],`“${Gm[i]}”`,a[1]];return i===`hiker`&&n.night<.4&&(s[0]=`“你都走了一个来回啦？我还在跟这双冰爪较劲呢。”`),i===`tourist`&&n.night>.2&&(s[2]=`“这一枝先拍下来，等天亮了，再拍一张。”`),[`pointer`,`watcher`,`sitter`].includes(i)&&n.sunrise>18&&(s[0]=`“${Gm[i]}”`,s[1]=`“刚才第一束光照过来的时候，大家一下子都不说话了。”`),r&&[`tourist`,`shooter`,`watcher`].includes(i)&&s.splice(1,0,`“你也拍到喜欢的照片啦？我想留一张有人的，回去还记得这一路遇见了谁。”`),n.weather.snow&&s.splice(1,0,n.weather.id===`heavy`?`“风卷着雪过来了，靠里站一站吧。”`:`“你看，刚才走过的脚印，已经落了一层薄雪。”`),[s[o%s.length]]}var qm=class{constructor(){this.list=[],this.pinned=null}update(e,t){let n=-Math.sin(e.yaw),r=-Math.cos(e.yaw),i=[];for(let a of t){let t=a.x-e.x,o=a.z-e.z,s=Math.hypot(t,o);if(s>a.reach+(this.current?.id===a.id?.3:0)||Math.abs(a.y-e.y)>(a.actor?5:3.8))continue;let c=s+(1-(t*n+o*r)/Math.max(.001,s))*2.5+(a.bias??0)+(e.controls?.auto&&a.greet?-9:0);i.push({...a,score:c})}this.list=i.sort((e,t)=>e.score-t.score);let a=i.find(e=>e.id===this.pinned);a||(this.pinned=null);let o=i.find(e=>e.id===this.current?.id);return this.current=a??(o&&o.score<=i[0].score+.12?o:i[0]),this.current}cycle(){this.current=this.list[(this.list.indexOf(this.current)+1)%this.list.length],this.pinned=this.current?.id}};function Jm(e,t,n,r,i,a){let o=e.spots.map(e=>({...e,id:`board-${e.index}`,label:e.board.short,action:`看介绍`,bias:.65}));for(let e of t?.actors??[]){let t=e.who===`tourist`&&r.mitt===1,n=!r.visits[e.who]&&e.s!=null;o.push({id:e.who,actor:e,greet:n,x:e.x,y:e.y,z:e.z,reach:e.s==null?12:n||t?10:6.6,label:e.name,action:t?`还手套`:`搭话`,bias:t?-7:n?-2.25:-.75})}for(let e of n)o.push({...e,id:`shop-${e.index}`,shop:!0,label:Lm[e.index][0],action:`逛逛`,reach:Math.hypot(3.8,Math.abs(W[e.index].deskOff)+.3),bias:r.gifts.includes(e.index)?1:-.25});!r.mitt&&t&&o.push({...i.mitt.position,id:`mitt`,label:`雪里的红手套`,action:`捡起`,reach:9,bias:-4}),r.heart||o.push({...i.heart.position,id:`heart`,label:`林间新雪`,action:`画颗心`,reach:6}),i.plum&&o.push({...i.plum.anchor,id:`plum`,label:`梅枝上的铜铃`,action:r.plum?`再听一回`:`听听看`,reach:9.5,bias:-2}),a&&o.push({x:a.canopy.x,y:a.y,z:a.canopy.z,id:`branch`,label:`雾凇枝头`,action:`轻轻摇一摇`,reach:7}),t&&Bm(r)&&o.push({...i.friend.figure.position,id:`reunion`,label:`红衣老朋友`,action:r.mitt===1?`还手套`:`招招手`,reach:10,bias:Vm(r)?0:-5}),i.encounters&&o.push(...i.encounters);for(let e of i.herbs??[])o.push({...e,herb:e,reach:8.5,bias:r.leaves.includes(e.id)?1:-1.5,action:r.leaves.includes(e.id)?`再看一眼`:`凑近看看`});return r.peak&&(o.push({...Hm(xu+17),id:`rest`,label:`光明顶`,action:`坐一会儿`,reach:24,bias:1}),o.push({...i.snowman.position,id:`snowman`,label:r.snowman?`红帽子雪人`:`山顶的雪`,action:r.snowman?`拍张照`:`堆雪人`,reach:10.5,bias:.8})),o}var Ym=[[0,0,Su(0,4)+32],[0,W[1].s-68,W[1].s+52],[0,W[2].s-24,W[2].s+26],[0,W[3].s-22,W[3].s+24],[0,bu[0].length-36,bu[0].length]],Xm=[0,Su(0,22)+10,Su(0,25)+30],Zm=80;function Qm(e,t,n,r){let i=wu(),a=Od(n+117),o=new G,s=new G,c=new Ia(1,8,4),l=new Pa(1);for(let e=n;e<r;e+=.95+a()*2.75){if(Du(0,e,i),W.some(t=>Math.abs(t.deskS-e)<4.8))continue;let t=e>Xm[1]&&e<Xm[2],n=(a()>.5?1:-1)*(i.w+.07+a()*.24),r=i.cx+i.tz*n,u=i.cz-i.tx*n,d=.12+a()*(t?.38:.22),f=Math.atan2(i.tx,i.tz);if(o.add(c,16645631,r,i.y-.06,u,{ry:f,rx:-Math.atan(i.slope)},[d*1.75,d,.56+a()*1.63]),i.cleft||Math.abs(i.slope)>.31||a()>(t?.94:.22))continue;let p=a()>.58;for(let e=0;e<11;e++){let t=a()*Math.PI*2,n=.17+a()*.84,o=d+.18+a()*(p?.62:.32),c=o*Math.sin(t)*Math.sin(n),f=o*Math.cos(t)*Math.sin(n),m=o*Math.cos(n),h=i.y-.11;if(s.cylinder(p?.009:.003,p?.017:.011,o,p?7489073:12556124,r+c/2,h+m/2,u+f/2,{ry:t,rx:n},3),p)for(let e=0;e<4;e++){let t=.023+a()*.017;s.add(l,e%2?14962732:11871769,r+c+.038*Math.cos(e*2),h+m+.023*e,u+f+.038*Math.sin(e*2),{},[t,t,t])}else e%3==0&&s.add(l,14725736,r+c,h+m,u+f,{ry:t,rx:n*1.25},[.021,.106,.022])}}for(let[n,r]of[[s,t.cloth],[o,t.sculpture]]){if(n.empty)continue;let t=n.toMesh(r);t.receiveShadow=!0,t.userData.range=n===s?45:94,e.add(t)}}function $m(e,t){let n=new Mn;bu.forEach((r,i)=>{for(let a=0;a<r.length;a+=Zm){Qm(n,t,a,Math.min(a+Zm,r.length));let o=new em(e,t,i,a,9e3+i*100+a,!0),s=!1;for(let e=0;e<Math.min(Zm,r.length-a);e+=o.between(2.4,4)){let t=a+e;if(Ym.some(([e,n,r])=>e===i&&t>=n&&t<=r))continue;let n=o.frame(e);if(n.cleft)continue;let r=i===Xm[0]&&t>Xm[1]&&t<Xm[2],c=n.riseL,l=n.riseR;for(let n of[1,-1]){let i=n>0?c:l,a=o.random(),u=(e,i)=>{r&&n===-1&&Math.abs(t-966)<5.4||o.clear(e,.5)&&(i(e),s=!0)};if(i>=12){if(a<.34){let t=o.between(3,5),r=Math.min(i*1.1,30)*o.between(.6,1)+3;u(o.at(e,n,1.3+t*.85+o.between(0,2),{sink:3,level:!0}),e=>o.pillar(e,t,r))}else a<.62?u(o.at(e,n,o.between(.3,1.2)),e=>o.boulder(e,o.between(.5,1.3))):a<.78&&u(o.at(e,n,o.between(.4,1.2)),e=>o.bush(e))}else i<=-8?a<.2?u(o.at(e,n,o.between(.9,2.2)),e=>o.tree(e)):a<.36?u(o.at(e,n,o.between(.5,2)),e=>o.bush(e)):a<.52?u(o.at(e,n,o.between(.5,1.6)),e=>o.boulder(e,o.between(.5,1.1))):a<.56&&u(o.at(e,n,2.3),e=>o.pine(e,o.between(.8,1),-n*o.between(.1,.22))):r?(a<.36&&u(o.at(e,n,o.between(.8,4)),e=>o.tree(e)),u(o.at(e+o.between(-1.5,1.5),n,o.between(4,18)),e=>o.sapling(e)),a>.7&&u(o.at(e,n,o.between(.4,6)),e=>o.bush(e))):a<.22?u(o.at(e,n,o.between(.8,8)),e=>o.tree(e)):a<.5?u(o.at(e,n,o.between(.4,6)),e=>o.bush(e)):a<.66&&u(o.at(e,n,o.between(.4,5)),e=>o.boulder(e,o.between(.5,1.3)))}}s&&n.add(o.build())}});let r=new em(e,t,0,Xm[1],652,!0);for(let e=845;e<994;e+=r.between(5.6,9.2)){let t=r.random()<.5?-1:1;Math.abs(e-966)<7||Math.abs(e-914)<4||r.tree(r.at(e-Xm[1],t,r.between(.85,2.2)),r.between(1.33,1.85))}return n.add(r.build()),n}var eh=[[0,5,1,[`下山 · 积雪封路`]],[0,Su(0,0)+9,-1,[`一线天`]],[0,W[1].s-38,-1,[`玉屏楼 · 迎客松`]],[0,Su(0,15)-3,1,[`百步云梯`]],[0,W[2].s-20,-1,[`鳌鱼峰`]],[0,W[3].s-26,-1,[`飞来石`]],[0,bu[0].length-46,-1,[`光明顶`]]];function th(e){let t=document.createElement(`canvas`);t.width=512,t.height=128;let n=t.getContext(`2d`);n.fillStyle=`#6d4b36`,n.fillRect(0,0,512,128),n.strokeStyle=`rgba(40, 24, 14, 0.35)`,n.lineWidth=2;for(let e of[22,47,71,98,116])n.beginPath(),n.moveTo(0,e),n.bezierCurveTo(140,e-6,330,e+7,512,e-2),n.stroke();n.fillStyle=`#f6ecd6`,n.font=`bold 66px -apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(e,256,68,480);let r=new Xi(t);return r.colorSpace=Be,r.anisotropy=4,r}function nh(){let e=new Mn,t=td(new Xa({color:7162678}),`sign-wood`),n=td(new Xa({color:16777215}),`sign-snow`),r=new ea(.14,2.6,.14),i=new ea(1.7,.44,.07),a=new Fa(1.66,.4),o=new ea(1.76,.07,.13),s=wu();for(let[c,l,u,d]of eh){Du(c,l,s);let f=new Mn,p=u*(s.w+.85);f.position.set(s.cx+s.tz*p,s.y-.5,s.cz-s.tx*p),f.rotation.y=Math.atan2(-s.tx,-s.tz);let m=new H(r,t);m.position.y=1.3,f.add(m),d.forEach((e,r)=>{let s=2.35-r*.54,c=new H(i,t);c.position.set(0,s,.09);let l=td(new Xa({map:th(e)}),`sign-face`),u=new H(a,l);u.position.set(0,s,.13);let d=new H(a,l);if(d.position.set(0,s,.05),d.rotation.y=Math.PI,f.add(c,u,d),r===0){let e=new H(o,n);e.position.set(0,s+.25,.09),f.add(e)}}),f.traverse(e=>e.castShadow=e.isMesh),f.userData.range=160,e.add(f)}return e}var rh=new z;function ih(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;rh.copy(t),rh[r]=0,rh.normalize();let l=.5*o/(o+s),u=1-rh.angleTo(e)/c;return Math.sign(rh[n])===1?u*l:s/(o+s)+l+l*(1-u)}var ah=class e extends ea{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new z,c=new z,l=new z(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new z,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=ih(m,c,`z`,`y`,i,n),f[a+1]=1-ih(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-ih(m,c,`z`,`y`,i,n),f[a+1]=1-ih(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-ih(m,c,`x`,`z`,i,e),f[a+1]=ih(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-ih(m,c,`x`,`z`,i,e),f[a+1]=1-ih(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-ih(m,c,`x`,`y`,i,e),f[a+1]=1-ih(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=ih(m,c,`x`,`y`,i,e),f[a+1]=1-ih(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}},{sin:oh,cos:sh,PI:ch,sqrt:lh,pow:uh,max:dh,min:fh,abs:ph,exp:mh}=Math,hh=ch*2,gh=(...e)=>new z(...e),_h=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),vh=`
  attribute vec4 swatch;
  varying vec4 pigment;
  varying vec3 vn, local, world;
  varying vec2 tex;
  #include <common>
  #include <morphtarget_pars_vertex>
  void main() {
    vec3 transformed = position;
    vec3 objectNormal = normal;
    #include <morphinstance_vertex>
    #include <morphnormal_vertex>
    #include <morphtarget_vertex>
    vn = normalize(normalMatrix * objectNormal);
    local = position;
    world = (modelMatrix * vec4(transformed, 1.)).xyz;
    tex = uv;
    pigment = swatch;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.);
  }`,yh=`
  ${Qu}
  uniform float uLantern, uGold, uMoon, uSnowExtra;
  uniform sampler2D printTex;
  varying vec4 pigment;
  varying vec3 vn, local, world;
  varying vec2 tex;
  float grain(vec3 p){
    p = fract(p * vec3(.1031, .1030, .0973));
    p += dot(p, p.yxz + 33.33);
    return fract((p.x + p.y) * p.z) - .5;
  }
  void main() {
    vec3 n = normalize(vn) * (gl_FrontFacing ? 1. : -1.);
    int fabric = int(pigment.a * 255. + .5);
    vec3 col = pigment.rgb;
    if (fabric == 7) col *= texture2D(printTex, tex).rgb;
    float wax = fabric == 1 || fabric == 7 ? 1. : 0.;
    float hair = fabric == 2 ? 1. : 0., knit = fabric == 3 ? 1. : 0.;
    float metal = fabric == 4 ? 1. : 0., fluff = fabric == 6 ? 1. : 0.;
    // 雪地的反光托住暗部，沿用山上的雾、月色和日出方向。
    vec3 sun = mat3(viewMatrix) * uSunDir;
    vec3 L = normalize(vec3(-.78,.85,.58) + .32 * sun);
    vec3 R = normalize(vec3(.77,.5,-.59) + .38 * sun);
    float l = dot(n,L), sky = n.y*.5+.5;
    float key = smoothstep(-.72,1.,l), rim = pow(1.-clamp(n.z,0.,1.),2.4);
    float weave = 1. - smoothstep(.001, .006, length(fwidth(local)));
    float dust = grain(floor(local*420.))*.10;
    float thread = sin(local.y*1190.+sin((local.x+local.z)*470.)*1.6)*.038;
    col *= 1. + (dust*(.7+knit*.65+fluff) + thread*knit)*weave*(1.-max(max(wax,metal),hair));
    vec3 lit = mix(vec3(.60,.66,.79),vec3(1.09,1.055,1.01),key)*(.91+.1*sky);
    lit = mix(lit,vec3(.99,.945,.925)+vec3(.085,.071,.07)*l,wax*.44);
    vec3 shade = col*lit;
    float spec = pow(max(0.,dot(normalize(L+vec3(0.,0.,1.)),n)),12.+hair*17.+metal*56.);
    shade += vec3(1.,.93,.83)*spec*(.043+wax*.019+hair*.048+metal*.57);
    shade += vec3(1.,.73,.5)*pow(max(0.,dot(n,R)),2.12)*(.45+.12*fluff+.27*uGold);
    shade += vec3(.36,.56,.79)*rim*(.15+.09*knit+.16*fluff+.08*hair);
    shade += vec3(.12,.16,.24)*pow(max(-n.y,0.),2.)*.34;
    if (fabric == 5) shade=mix(shade,col,.8);
    // 用世界向上方向判断积雪，转动镜头时雪仍落在帽顶和肩头，脸谱与眼镜保持清晰。
    if (uSnowExtra > 0. && (fabric == 0 || fabric == 3 || fabric == 6)) {
      float up = dot(n, viewMatrix[1].xyz);
      float frost = smoothstep(.91, 1.07, up + uSnowExtra*.89 + .12*grain(floor(local*85.)));
      shade = mix(shade, vec3(.88,.92,.99), clamp(uSnowExtra*3.9,0.,.85)*frost);
    }
    // 黎明前小铺灯火给近处的脸和衣领补一层暖光，月夜仍以冷色为主。
    float lamp = (1. - uMoon) * uLantern * (1. - smoothstep(4., 10., distance(cameraPosition, world)));
    shade *= mix(vec3(1.),vec3(.59,.66,.81),uLantern) + vec3(.052,.022,0.)*uGold;
    shade += vec3(.25,.125,.038) * lamp * (.45 + .55 * key) * col * (.75 + .48 * wax);
    if (fabric == 7) {
      float edge = smoothstep(.115,.205,abs(tex.x-.5));
      float brim = smoothstep(.56,.735,tex.y);
      shade *= 1. - .115 * edge - .145 * brim;
    }
    shade += vec3(.08,.13,.21)*uMoon*rim;
    gl_FragColor=vec4(applyAtmosphere(shade,world),1.);
  }`,bh=new Map;function xh(e=null){if(!bh.has(e)){let t=new qa({vertexShader:vh,fragmentShader:yh,side:2,uniforms:{...Zu,printTex:{value:e}}});bh.set(e,t)}return bh.get(e)}var Sh=new Map;function Ch(e,t=0){if(e.swatch)return e;let n=`${e}/${t}`;if(!Sh.has(n)){let r=new B(e).convertLinearToSRGB();Sh.set(n,{swatch:[r.r,r.g,r.b].map(e=>Math.round(e*255)).concat(t)})}return Sh.get(n)}function wh(e,t=[0,0,0]){e.updateMatrixWorld(!0);let n=[],r=0,i=0;e.traverse(e=>{e.geometry&&(n.push(e),r+=e.geometry.attributes.position.count,i+=e.geometry.index?.count??e.geometry.attributes.position.count)});let a=new Float32Array(r*3),o=new Float32Array(r*3),s=new Float32Array(r*2),c=new Uint8Array(r*4),l=r>65535?new Uint32Array(i):new Uint16Array(i),u=gh(...t),d=gh(),f=new It,p=0,m=0;for(let e of n){let{geometry:t,matrixWorld:n,dye:r}=e,{position:i,normal:h,uv:g}=t.attributes,_=n.determinant()<0;f.getNormalMatrix(n);for(let t=0;t<i.count;t++)d.fromBufferAttribute(i,t).applyMatrix4(n).sub(u).multiplyScalar(.01).toArray(a,3*(p+t)),d.fromBufferAttribute(h,t).applyNormalMatrix(f).toArray(o,3*(p+t)),c.set((t<e.panelEnd?e.panel:r).swatch,4*(p+t));r.swatch[3]===7&&s.set(g.array,p*2);let v=t.index?.array;for(let e=0;e<(v?.length??i.count);e+=3){let t=e+(_?2:1),n=e+(_?1:2);l[m++]=p+(v?v[e]:e),l[m++]=p+(v?v[t]:t),l[m++]=p+(v?v[n]:n)}p+=i.count}let h=new Pr;return h.setIndex(new br(l,1)),h.setAttribute(`position`,new br(a,3)),h.setAttribute(`normal`,new br(o,3)),h.setAttribute(`uv`,new br(s,2)),h.setAttribute(`swatch`,new br(c,4,!0)),h}function Th(e){let t=e.toGeometry(),{color:n}=t.attributes,r=new B,i=new Uint8Array(n.count*4);for(let e=0;e<n.count;e++)r.fromBufferAttribute(n,e).convertLinearToSRGB(),i[e*4]=Math.round(r.r*255),i[e*4+1]=Math.round(r.g*255),i[e*4+2]=Math.round(r.b*255);return t.deleteAttribute(`color`),t.setAttribute(`swatch`,new br(i,4,!0)),new H(t,xh())}function Eh(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new Xi(r);return i.flipY=!1,i.anisotropy=2,i}function Dh(e,t=[0,0,0],n=[0,0,0]){let r=new Mn;return r.position.set(...t),r.rotation.set(...n),e?.add(r),r}function Oh(e,t,n,r=[0,0,0],i=[0,0,0]){let a=new jn;return a.geometry=t,a.dye=Ch(n),a.position.set(...r),a.rotation.set(...i),e.add(a),a}var kh=new ea;function Ah(e,t,n,r,i=[0,0,0],a=.5){let o=fh(...r);if(a<=.55||o<1.2){let a=Oh(e,kh,t,n,i);return a.scale.set(...r),a}return Oh(e,new ah(...r,1,fh(o*.49,a)),t,n,i)}var jh=new Map;function Mh(e,t,n,r,i=[0,0,0],a=22){let o=Array.isArray(r)?dh(...r):r;a=fh(a,o>8?16:o>3.3?10:o>1.5?7:6),jh.has(a)||jh.set(a,new Ia(1,a,dh(4,Math.round(a*.62))));let s=Oh(e,jh.get(a),t,n,i);return typeof r==`number`?s.scale.setScalar(r):s.scale.set(...r),s}function Nh(e,t,n,r,i,a=i,o=18){let s=gh(...n),c=gh(...r),l=c.clone().sub(s),u=Oh(e,new na(a,i,l.length(),fh(o,dh(i,a)>4?16:8)),t,s.lerp(c,.5).toArray());return u.quaternion.setFromUnitVectors(gh(0,1,0),l.normalize()),u}function Ph(e,t,n,r=.23,i=7,a=0){return Oh(e,new Ra(new ma(n.map(e=>gh(...e))),a||dh(n.length,4),r,fh(i,4)),t)}function Fh(e,t,n,r,i,a=[0,0,0],o=[1,1,1]){let s=Oh(e,new La(r,i,i<1?4:7,r>10?24:16),t,n,a);return s.scale.set(...o),s}function Ih(e,t,n,r,i,a=!1){let o=[],s=[],c=[];for(let e=0;e<=r;e++)for(let t=0;t<=n;t++){let a=t/n,l=e/r;o.push(...i(a,l,t,e)),s.push(a,l);let u=e*(n+1)+t;t<n&&e<r&&c.push(u,u+1,u+n+1,u+1,u+n+2,u+n+1)}let l=new Pr;if(l.setAttribute(`position`,new V(o,3)),l.setAttribute(`uv`,new V(s,2)),l.setIndex(c),a&&(l=l.toNonIndexed()),l.computeVertexNormals(),!a){let e=l.attributes.normal;for(let t=0;t<=r;t++){let r=t*(n+1);if(gh().fromArray(o,3*r).distanceTo(gh().fromArray(o,3*(r+n)))>.01)continue;let i=gh().fromBufferAttribute(e,r).add(gh().fromBufferAttribute(e,r+n)).normalize();e.setXYZ(r,...i.toArray()),e.setXYZ(r+n,...i.toArray())}}return Oh(e,l,t)}function Lh(e,t){let n=_h(Math.floor(t),0,e.length-2),r=t-n,i=e[Math.max(0,n-1)],a=e[n],o=e[n+1],s=e[Math.min(e.length-1,n+2)];return a.map((e,t)=>{let[n,a,c]=[i[t]||0,o[t]||0,s[t]||0];return e+r*.5*(a-n+r*(2*n-5*e+4*a-c+r*(3*(e-a)+c-n)))})}function Rh(e,t,n,r={}){let{n:i=18,sub:a=2,round:o=1,fn:s,facets:c=!1,start:l=-ch,end:u=ch}=r;n=n.map(([e,t,n,r=0,i=0])=>[e,t,n,r,i]);let d=e=>Math.sign(e)*uh(ph(e),o);return Ih(e,t,i,(n.length-1)*a,(e,t,r,i)=>{let[a,o,c,f,p]=Lh(n,t*(n.length-1)),m=l+(u-l)*e,h=[f+o*d(oh(m)),a,p+c*d(sh(m))];return s&&(h=s(h,m,t,r,i)),h},c)}function zh(e,t,n,r={}){let{n:i=9,sub:a=2,facets:o=!1,fn:s,guide:c=[0,0,1]}=r;n=n.map(([e,t,n,r,i=r])=>[e,t,n,r,i]);let l=(n.length-1)*a,u=[],d=gh(...c);for(let e=0;e<=l;e++){let t=e/a,[r,i,o,s,c]=Lh(n,t),l=e=>gh(...Lh(n,_h(e,0,n.length-1)).slice(0,3)),f=l(t+.035).sub(l(t-.035)).normalize(),p=gh().crossVectors(f,d);p.length()<.01&&p.crossVectors(f,gh(1,0,0)),p.normalize(),d=gh().crossVectors(p,f).normalize(),u.push({x:r,y:i,z:o,w:s,d:c,cross:p,back:d})}return Ih(e,t,i,l,(e,t,n,r)=>{let{x:i,y:a,z:o,w:c,d:l,cross:d,back:f}=u[r],p=e*hh,m=gh(i,a,o).addScaledVector(d,oh(p)*c).addScaledVector(f,sh(p)*l).toArray();return s?s(m,p,t):m},o)}function Bh(e){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}function Vh(e,t,n,r,i=14,a=9){let o=Bh(a),s=Dh(e,n);Mh(s,t,[0,0,0],r);for(let e=0;e<i;e++){let e=hh*o(),n=o()*2-1,i=lh(1-n*n),a=.08+.16*o();Mh(s,t,[r[0]*i*sh(e)*.92,n*r[1]*.92,r[2]*i*oh(e)*.92],r.map(e=>e*a),[0,0,0],7)}return s}var Hh=[`#ffceb1`,`#e9af85`,`#eeb58f`,`#ffd5b8`],Uh=[`#402734`,`#413539`,`#292937`,`#512f35`],Wh=(e,t,n,r)=>mh(-(e*e/(n*n)+t*t/(r*r)));function Gh(e,t){let n=e===0,r=e===1,i=e===2,a=e===3;return Eh(768,384,(o,s,c)=>{o.fillStyle=Hh[e],o.fillRect(0,0,s,c),o.translate(s/2,c/2),o.scale(s/(25.6*ch),c/32),o.lineJoin=`round`,o.lineCap=`round`;function l(e,t,n=0){o.beginPath(),o.moveTo(...t[0]);for(let e of t.slice(1))e.length===6?o.bezierCurveTo(...e):e.length===4?o.quadraticCurveTo(...e):o.lineTo(...e);n?(o.lineWidth=n,o.strokeStyle=e,o.stroke()):(o.fillStyle=e,o.fill())}function u(e,t,n,r,i,a=0){o.fillStyle=i,o.beginPath(),o.ellipse(e,t,n,r,a,0,hh),o.fill()}function d(e,t,n,r,i,a){o.save(),o.translate(e,t),o.scale(n,r);let s=o.createRadialGradient(0,0,0,0,0,1);s.addColorStop(0,i),s.addColorStop(1,i+`00`),o.globalAlpha=a,o.fillStyle=s,o.fillRect(-1,-1,2,2),o.restore()}d(0,0,15,13,`#fff3d9`,.48),d(0,6.8,21,5,`#cc6841`,.21),d(0,-10,12,5,`#bc644e`,.17),r&&(d(0,-9,15,6,`#5c4855`,.38),d(0,-6,11,6,`#63494a`,.17));for(let e of[-1,1]){if(o.save(),o.scale(e,1),d(7.6,-3.8,5.4,3.3,`#df483e`,a?.62:n?.45:.31),d(7,-3.45,3.9,2.1,`#fa7150`,.26),d(5.6,1.6,4.9,2.25,`#a6443b`,.24),d(6,-1.2,4.8,1.8,`#be6455`,.19),n||a)for(let e=0;e<3;e++)l(`#fff4db91`,[[6.08+1.07*e,-3.44+.27*e],[6.46+1.09*e,-2.86+.24*e]],.16);if(i||n)for(let[e,t,n]of[[8.49,-3.99,.08],[6.86,-3.2,.065],[7.79,-3.3,.095],[8.94,-2.45,.065],[5.97,-3.92,.038]])u(e,t,n,n,`#ad432d96`);if(a)l(`#482835`,[[3.6,-.81],[4.5,1.45,6.77,1.42,7.86,-.31]],.67),l(`#482835`,[[7.18,.34],[7.72,.42,8.2,1.13]],.34),l(`#784131`,[[3.7,2.82],[5.62,4.46,7.16,3.65]],.44);else{let a=r?.25:i?.17:0;if(o.translate(0,a),o.scale(r?1.02:1,r?.71:i?.84:1),t)l(`#442532`,[[2.65,-.18],[4.16,-1.16,6.47,-1.13,7.94,.03]],.45);else{l(`#fff2e3`,n?[[2.47,-.48],[3.04,1.39,5.44,2.04,7.31,1.02],[7.79,.77,8.09,.5,8.47,.58],[7.75,-.7,6.58,-1.51,4.22,-1.21],[3.12,-1.06,2.47,-.48]]:[[2.38,-.25],[3.64,1.15,5.53,1.4,7.96,.55],[7.17,-.45,6.21,-1.09,4.52,-.89],[3.42,-.78,2.38,-.25]]),o.save(),o.clip();let t=n?5.21+e*.17:i?5.07-e*.28:5.17+e*.13,a=o.createLinearGradient(0,1.45,0,-1.32);a.addColorStop(0,`#261c2b`),a.addColorStop(.47,`#3e2526`),a.addColorStop(1,n?`#b95426`:`#914926`),u(t,.25,n?1.8:1.48,n?1.98:1.61,a),u(t,.42,n?1.15:.98,n?1.34:1.16,`#201827`),u(t-.57*e,.59,.39,.4,`#fffbec`),u(t+.72*e,-.47,.14,.16,`#ffe3a4`),o.restore(),l(`#42222b`,n?[[2.34,-.48],[2.89,1.17,4.93,2.23,7.54,1.36],[8.07,1.22,8.75,1.18,9.19,1.58],[8.72,.71,8.07,.35,7.85,.08],[6.83,1.15,4.18,1.72,2.34,-.48]]:[[2.19,-.34],[3.58,1.56,6.21,1.68,8.37,.75],[8.21,.6,7.88,.33,7.52,.17],[6.19,.89,4.12,1.09,2.19,-.34]]),n&&(l(`#432331`,[[7.56,1.1],[8.09,1.41,8.69,2.07]],.23),l(`#74393882`,[[3.53,1.92],[5.92,2.89,7.77,1.98]],.14)),l(`#8e453c9e`,[[4.1,n?-1.24:-1.02],[6.04,n?-1.62:-1.3,7.38,-.57]],.12),r&&(l(`#a95840ac`,[[8.24,.4],[9.6,.87]],.155),l(`#ac594988`,[[8.07,.05],[9.17,-.53]],.135),l(`#ac594988`,[[3.93,-1.63],[6.37,-2.41,7.58,-1.51]],.14))}o.scale(1,r?1/.71:i?1/.84:1),o.translate(0,-a),r?l(`#49363a`,[[2.24,3.37],[3.17,4.54,5.35,5.12,7.25,4.52],[8.52,4.15,9.32,3.31],[6.68,3.85,5.23,3.62,2.85,3.02],[2.46,3.03,2.24,3.37]]):i?l(`#342635`,[[2.3,3.23],[3.51,3.36,5.31,4.1,7.09,4.014],[8.1,3.99,9.33,3.02],[7.8,3.46,6.72,3.2,5.74,2.96],[3.09,2.47,2.76,2.47,2.3,3.23]]):l(`#633135`,[[2.53,3.53],[4.46,4.77,7.39,4.96,8.88,3.24],[6.42,4.36,4.66,3.71,2.89,3.05],[2.55,3.01,2.53,3.53]])}a||(d(1.36,-3.8,1.27,1.22,`#b04532`,.26),u(1.09,-3.93,r?.42:.28,r?.18:.125,`#843331a1`,e===1?-.05:.02)),o.restore()}if(d(0,-3.55,2.73,2.14,`#e95138`,.52),d(-.27,-2.74,.87,.64,`#fff5ce`,.72),a?l(`#903b39`,[[-1.91,-5.9],[-1.05,-7.23,.78,-7.32,1.94,-5.86]],.42):r?(l(`#71362b`,[[-3.12,-6.15],[-1.15,-6.59,1.59,-6.94,3.57,-5.73],[2.15,-7.38,-1.33,-7.35,-3.12,-6.15]]),l(`#ffd3b6`,[[-1.38,-7.3],[.08,-7.7,1.39,-7.22]],.22)):i?(l(`#76332e`,[[-3.45,-5.89],[-1.1,-6.43,1.41,-6.72,3.4,-5.45],[1.95,-6.95,-1.73,-6.98,-3.45,-5.89]]),l(`#b64e3785`,[[-1.68,-6.89],[.05,-7.42,1.54,-6.72]],.29)):(d(0,-6.25,4.37,1.54,`#e36159`,.44),l(`#a63d3c`,[[-3.12,-5.84],[-.51,-6.47,1.63,-6.2,3.08,-5.49],[1.96,-7.26,-1.41,-7.55,-3.12,-5.84]]),l(`#fff3df`,[[-2.42,-6.01],[-.39,-6.45,1.17,-6.15,2.36,-5.88],[1.72,-6.46,-.76,-6.92,-2.42,-6.01]]),l(`#ee8a77`,[[-1.24,-7.02],[-.2,-7.21,.52,-7.12]],.26),u(-3.06,-5.92,.23,.19,`#a9483d`)),r){let e=Bh(36);for(let t=0;t<850;t++){let t=e()*25-12.5,n=-4-e()*8.4;n>-9+ph(t)*.43||n<-11.7+.013*t*t||l(`#42292b4d`,[[t,n],[t+.03,n+.21]],.082)}}})}function Kh(e,t){let n=t===1,r=t===3,i=[[-16,.04,.04,0,1.3],[-13.2,1.7,2.6,0,3.2],[-11.8,4.6,5.8,0,4.45],[-9.8,7.93,8.39,0,3.15],[-7,10.28,10.39,0,1.96],[-4,11.73,11.45,0,1.4],[-1,12.05,11.92,0,1.31],[3,12.26,12.23,0,1.4],[6,12.24,12.07,0,1.33],[9,11.4,11.14,0,1.14],[12,9,9.16,0,.9],[14,6.07,6,0,.67],[15.9,.12,.12,0,.6]];if(n||r)for(let e=2;e<6;e++)i[e][1]+=[0,0,.85,1.25,.82,.3][e];if(r)for(let e=2;e<6;e++)i[e][1]+=.4;let a=(e,t)=>{let n=0;for(;n<i.length-2&&i[n+1][0]<e;)n++;let r=i[n],a=i[n+1],o=i[Math.max(n-1,0)],s=i[Math.min(n+2,i.length-1)],c=_h((e-r[0])/(a[0]-r[0])),l=c*c*(3-2*c);return(1-l)*r[t]+l*a[t]+(a[0]-r[0])*c*(1-c)*((1-c)*(a[t]-o[t])/(a[0]-o[0])-c*(s[t]-r[t])/(s[0]-r[0]))};Ih(e,Ch(16777215,7),48,36,(e,t)=>{let i=(t-.5)*32,o=(e-.5)*hh,s=sh(o),c=oh(o)*a(i,1),l=ph(c),u=s*a(i,2)+a(i,4);return s>0&&(u+=(r?.21:.54)*Wh(l-5.68,i+3.55,2.9,2.67)-(r?.05:.56)*Wh(l-4.91,i-.37,2.78,1.87)+.22*Wh(l-4.68,i-3.36,3.15,1.29),u+=(n?2.17:r?.77:1.6)*Wh(c,i+2.96,n?1.59:1.23,1.09)+(n?1.54:r?.44:1.04)*Wh(c,i+.65,1.33,3.2)+.48*Wh(l-1.12,i+3.62,1.1,.68)+.64*Wh(c,i+6.46,3.47,1.84)+.5*Wh(c,i+9,2.71,1.29)),[c,i,u]});for(let n of[-1,1])Mh(e,Ch(Hh[t],1),[11.68*n,-1.91,.26],[1.92,3.02,1.9],[.07,0,n*-.08]),Mh(e,`#dc8064`,[n*12.37,-1.75,1.34],[.9,1.72,.82]),t===0&&Mh(e,Ch(`#fcdc91`,4),[n*12.34,-4.35,1.64],.61)}function qh(e,t,n,r=!1){if(zh(e,Ch(n,2),t,{n:7,sub:2}),r){let n=t.map(([e,t,n,r,i=r])=>[e-.14*r,t,n+i*.965]);Ph(e,Ch(r,2),n,.118,5)}}function Jh(e,t,n=Uh[t],r=!1){let i=[`#75443b`,`#857774`,`#4d4152`,`#844a38`][t];if(Mh(e,Ch(n,2),[0,3.5,-3.05],[13.64,13,12.72]),t===0){for(let t of[-1,1])qh(e,[[t*8,11,4.5,5,5],[t*12.1,2,2.3,3.37,5],[t*12.4,-8,1.58,3,4.68],[t*13.33,-16,-.14,3.04,3.9],[t*16.3,-22.8,-2.04,2.48,3],[t*18.27,-25.65,-2.91,.05,.04]],n,i),qh(e,[[t*11,4.3,7.7,1.9,1.5],[t*11.4,-.98,7.12,1.53,1.68],[t*10.89,-7.29,7.02,1.13,1.16],[t*11.7,-10.4,6.83,.79,.86],[t*11.06,-11.8,6.39,.04,.04]],`#432532`,i),qh(e,[[t*10.1,3,8.97,.62],[t*10.1,-.31,8.59,.54],[t*10.42,-5.55,8.52,.16],[t*9.64,-7.32,9,.02]],`#583038`);for(let t=-4;t<=4;t++){let r=t*2.52,a=2.73+.28*t,o=-8.47;qh(e,[[r*.8,6,o,3.53,4.83],[r,-6,o*.98,3.51,5.1],[r+1.1,-14,o*.89,3.3,4.7],[r+a,-22+t%2*2,o*.77,2.75,3.74],[r+a+3,-28+Math.abs(t)+t%3,o*.39,1.32,1.46],[r+a+5,-29+Math.abs(t)+t%3,o*.33,.051,.05]],t%2?`#482a31`:n,i)}[[[2.9,13.6,8.2,3.7,3.2],[.41,9.72,11.61,3.15,2.4],[-3.9,7.88,12,2.56,1.76],[-8.95,5.18,10.13,1.53,1.46],[-11.48,-.84,6.9,.13,.07]],[[2.36,13,8.7,3,2.9],[3.66,9.57,11.26,3.11,2.53],[8.2,6.82,10.34,2.58,1.49],[11.1,2.74,7.47,1.58,1.33],[11.82,-1.22,6.32,.03,.03]],[[1.15,11.5,11.61,1.74,1.86],[.54,8.22,12.49,1.53,1.67],[-1.64,5.61,13.08,.67,.89],[-4.06,4.04,12.73,.03,.02]],[[-4.65,11.82,9.58,3.29,3.08],[-8.42,7.67,9.28,2.7,2.23],[-11.56,4.22,6.73,2.15,1.66],[-12.52,-1.01,3.94,.31,.38],[-12.43,-3.28,3,.04,.04]]].forEach((t,r)=>qh(e,t,r===2?`#573037`:n,i)),qh(e,[[4.1,9.4,11.59,1.13],[5.57,7.16,12.25,.96],[7.9,5.13,11.13,.61],[8.2,3.26,10.45,.04]],`#5a3030`)}if(t===1||t===2){for(let t of[-1,1])qh(e,[[t*8.27,10,7.18,4.21,3.22],[t*10.43,6.65,5.75,3.72,3.54],[t*11.8,1.83,4.44,1.74,2.57],[t*11.77,-3.08,3.12,.67,.97],[t*11.65,-4.16,2.45,.05,.07]],n,i);if(t===1)for(let t of[-1,1])qh(e,[[t*8.96,8.61,7.12,1.31,1.68],[t*10.27,5.81,6.51,1.26,1.44],[t*11.39,2.21,5.18,.84,.81],[t*11.53,-2.31,4.18,.05,.03]],`#746461`),qh(e,[[0,-4.93,13.28,.54,.41],[t*1.75,-4.93,13.12,.85,.66],[t*3.41,-5.21,12.4,.65,.63],[t*4.36,-5.89,11.74,.14,.21]],`#57413d`);else{let t=Bh(53);for(let r=-4;r<=4;r++){let a=r*2.32,o=12.8-.042*a*a;qh(e,[[a,10,o-3.16,3.21,2.5],[a+1.38,8.83,o-.3,2.1,1.76],[a+1.21,7.24,o+.16,1.53,1.32],[a-s(),4.25+t()*2.1,o+.65,.024,.05]],r%2?n:`#362836`,r%3==0?i:null);function s(){return .57+t()*1.7}}}}if(t===3){for(let t of[-1,1])qh(e,[[t*9,7,6,3.46,3.52],[t*11.21,3,5,3.12,3.75],[t*12.24,-5.41,5.9,3.08,3.8],[t*10.97,-10.3,7,2.66,2.65],[t*8.94,-11.92,7.64,.06,.05]],n,i);for(let t=-3;t<=3;t++){let a=t*3.04,o=12.3-a*a*.041;qh(e,[r?[a-1,12,o-3.2,3.65,3.9]:[a*.85,10.7,o-4.1,2.52,2.4],r?[a-.2,8.9,o-.3,2.55,2.49]:[a*.93,8.6,o-1.57,2.18,1.91],[a+.55,6.19+t%2*.56,o+.52,1.82,1.24],[a+1.8,4.32+Math.abs(t%3)*.48,o+.54,.04,.04]],t%2?`#633836`:n,i)}}}function Yh(e){let t=Ch(`#6d4936`,4),n=Ch(`#ffe7b7`,4);for(let r of[-1,1]){let i=Dh(e,[r*5.64,-.1,13.73],[.02,r*.19,0]);Fh(i,t,[0,0,0],4.72,.205,[0,0,0],[1,.912,1]),Ph(i,n,Array.from({length:7},(e,t)=>[4.7*sh(1.5+t*.18),4.29*oh(1.5+t*.18),.11]),.084),Ah(i,t,[r*4.73,.31,0],[1.11,.77,.57]),Ph(e,t,[[r*10.31,.2,12.85],[r*11.82,.11,11.56],[r*12.65,.4,3.3],[r*12.36,-.74,1]],.22)}Ph(e,t,[[-1.19,.18,14.58],[0,.88,14.9],[1.19,.18,14.58]],.21)}function Xh(e,t,n,r=`#f5d7a6`,i=`#834632`,a=[0,0,0]){let o=Dh(e,t,a);o.scale.setScalar(n),Ah(o,r,[0,0,0],[4.22,3.08,.39],[0,0,0],.31),Ph(o,i,[[-1.54,-.56,.27],[-.33,.92,.27],[.34,-.18,.27],[1.02,.42,.27],[1.57,-.56,.27]],.115,6,12),Mh(o,i,[.65,.79,.27],.195)}function Zh(e,t,n,r){let i=Ch(t,3),a=Dh(e,[0,0,-.66],[-.046,0,n?.055:-.064]);Rh(a,i,[[6.7,12.11,13.14],[7.02,14.94,15.32],[10.5,15.32,15.2],[14,14.48,14.97,-.5,-.68],[17,12.74,13.64,-1.16,-1.16],[19.53,9.83,11.72,-1.92,-1.9],[21.55,6.08,7.53,-2.91,-3.1],[22.71,.05,.05,-3.8,-4.52]],{n:32,sub:2,facets:!1,fn:([e,t,n],r,i)=>[e+.19*oh(r*12)*oh(ch*i)*oh(r),t+.22*sh(r*9),n+.19*oh(r*12)*oh(ch*i)*sh(r)]});for(let e=0;e<18;e++){let t=e*hh/18;Ph(a,i,[[15.04*oh(t),10.4,15.31*sh(t)],[14.31*oh(t)-.48,14.4,14.91*sh(t)-.71],[11.85*oh(t)-1.39,17.74,13.35*sh(t)-1.52],[7.03*oh(t)-2.72,21.2,8.57*sh(t)-2.85],[-3.52,22.68,-4.32]],.256,5)}if(Rh(a,n?Ch(`#282f3a`,3):i,[[5.9,13.7,14.5],[5.98,15.38,15.7],[6.54,15.94,16.06],[10.62,15.79,15.95],[11.39,15.53,15.62],[11.68,14.89,14.78]],{n:32,sub:1,facets:!1,fn:([e,t,n],r,i)=>[e+.137*oh(r*12)*oh(r),t+.33*oh(r),n+.137*oh(r*12)*sh(r)]}),n){let e=Dh(a,[-.2,8.61,16.31],[-.09,0,0]);Ah(e,`#252939`,[0,0,0],[10.92,5.62,3.52],[0,0,0],1.07),Ah(e,`#57586a`,[-.05,0,1.72],[9.86,4.88,.8],[0,0,0],.41),Nh(e,`#292c38`,[0,0,1.82],[0,0,2.92],2.22,2.15),Nh(e,`#c4daea`,[0,0,2.93],[0,0,3.08],1.68),Mh(e,Ch(`#fff2c0`,5),[0,0,3.1],[1.19,1.19,.38]);for(let t of[-1,1])Ah(e,`#e59d3f`,[t*3.56,0,2.27],[1.14,2.25,.22]);for(let e of[-1,1])for(let t=0;t<4;t++){let n=e*(.51+t*.17);Ah(a,`#d79549`,[oh(n)*15.98,8.26+.4*oh(n),sh(n)*16.21],[.76,2.93,.21],[0,n,-.42],.069)}}else{for(let e=0;e<28;e++){let t=hh*e/28;Ph(a,i,[[15.45*oh(t),6.04+.39*oh(t),15.72*sh(t)],[15.93*oh(t),7.12+.39*oh(t),16.06*sh(t)],[15.82*oh(t),10.36+.35*oh(t),15.93*sh(t)],[15.4*oh(t),11.36+.35*oh(t),15.57*sh(t)]],.198,5,6)}Xh(a,[9.36,8.55,13.13],.97,`#c78152`,`#673530`,[0,.62,0]),r&&Vh(a,i,[-4.11,24.44,-5.66],[4.8,4.26,4.17],22)}}function Qh(e){let t=Ch(`#814632`,3),n=Ch(`#e7c79c`,6),r=Ch(`#52332c`,3),i=Dh(e,[0,0,-1],[.055,0,.017]);Rh(i,t,[[4,10,12],[4.22,14.94,15.48],[8.32,15.24,15.68],[12.46,14.12,14.77],[15.65,11.61,12.12],[18.23,7.46,8.25],[19.34,.15,.15]],{round:.94});for(let e=0;e<6;e++){let t=e*hh/6;Ph(i,`#693527`,[[15.01*oh(t),5.9,15.47*sh(t)],[15.19*oh(t),9.5,15.65*sh(t)],[13.85*oh(t),13.12,14.5*sh(t)],[9.01*oh(t),17.54,9.82*sh(t)],[0,19.38,0]],.128)}Mh(i,r,[0,19.53,0],[1.4,.68,1.5]);for(let e of[-1,1]){let a=Dh(i,[e*14.05,-.14,-.1],[.05,e*.08,e*.1]);Mh(a,n,[-e*.63,-.52,0],[3.03,8.55,8.5]),Mh(a,t,[e*1.25,-.68,-.27],[2.68,8.07,8.26]),Mh(a,r,[e*3.41,-1.02,0],[.71,5.06,5.71]),Nh(a,Ch(`#c89454`,4),[e*3.78,-.82,0],[e*4.48,-.82,0],1.07)}Rh(i,n,[[5.18,13.09,14.51],[5.49,15.51,16.44],[6.58,16.07,16.79],[10.78,15.49,16.34],[12.42,14.88,15.61],[12.69,13.39,14.42]],{start:-1.31,end:1.31,fn:([e,t,n],r,i)=>[e,t-ph(r)*.73-2.67*ph(r/1.31)**5*(i-.38),n]}),Xh(i,[0,8.77,16.91],1.14,`#714633`,`#e6b173`)}function $h(e){let t=Ch(`#d47d75`,3),n=Ch(`#ffecd5`,6),r=Bh(113);Mh(e,t,[0,1.4,-7.1],[19.3,19.6,15.89]),Fh(e,n,[0,1.18,2.48],15.93,3.12,[.16,0,0],[1,1.03,1.36]);for(let t=0;t<38;t++){let i=hh*t/38,a=15.96+(r()-.5)*2.74,o=2.12+r()*1.42;Mh(e,n,[oh(i)*a,sh(i)*a*1.05+1.35,sh(i)*2.9+3.65+r()*1.21],[o*.87,o,o*.96],[r(),r(),r()],10)}for(let r of[-1,1]){let i=Dh(e,[r*11.9,16.41,-3.51],[.17,0,-r*.47]);Mh(i,t,[0,2,0],[4.66,4.55,3.3]),Mh(i,n,[0,2.39,1.31],[3.49,3.55,2.14]),Mh(i,Ch(`#e89889`,6),[0,2.52,2.51],[2.26,2.22,1.49])}}function eg(e,t){let n=Dh(e,[0,0,-1],[-.035,0,.015]);Rh(n,t,[[5.1,15,15.3],[6,16.1,16.1],[11,15.6,15.8],[16,13,13.2],[19.5,8.4,9.1],[20.7,.1,.1]],{n:24}),Mh(n,t,[0,5.67,2.23],[17,.98,17.6]);for(let e of[-1,1])Ph(n,t,[[e*6,10,13.4],[e*5.5,17,10.6],[e*4,20.7,2],[e*4,19,-7],[e*5,12,-13.4]],.72,6,10),Ph(n,`#413837`,[[e*13.5,6,4],[e*12.9,-2,3.5],[e*10.9,-8,3.2],[e*6.5,-13,3.75],[0,-14,4.8]],.65);Xh(n,[0,10.48,15.91],1.04,`#fff6df`,`#88582d`)}var tg={tourist:{face:0,cap:`#f7e5cf`,pom:!0,size:[1.094,1.113,1.074]},shooter:{face:1,trapper:!0,specs:!0,size:[1.17,1.17,1.14]},hiker:{face:2,cap:`#ffb03f`,lamp:!0,size:[1.045,1.097,1.059]},sitter:{face:3,hood:!0,size:[1.56,1.54,1.51]},porter:{face:1,cap:`#565f70`,hair:`#ab9890`,size:[1.15,1.09,1.1]},roper:{face:2,hard:`#f2b32e`,hair:`#443033`},sweeper:{face:1,hard:`#ed8d32`,style:2,size:[1.16,1.13,1.12]},watcher:{face:2,cap:`#d79135`,specs:!0,hair:`#55332a`},pointer:{face:0,cap:`#ae3736`,style:3,pom:!0},drinker:{face:0,cap:`#f9e3bf`,specs:!0,style:3,hair:`#54302c`},host0:{face:1,trapper:!0,hair:`#84716a`},host1:{face:0,cap:`#b96767`,style:3,hair:`#784039`},host2:{face:1,cap:`#e6c9a4`,specs:!0,style:2,hair:`#725d52`},host3:{face:2,cap:`#285b58`,style:1},host4:{face:0,cap:`#af3832`,specs:!0}},ng=new Map,rg=new Map;function ig(e){if(!ng.has(e)){let t=xh(Gh(e,!1));ng.set(e,[t,e===3?t:xh(Gh(e,!0))])}return ng.get(e)}function ag(e){let t=tg[e];if(!rg.has(e)){let n=Dh();Kh(n,t.face),Jh(n,t.style??t.face,t.hair,t.hood),t.specs&&Yh(n),t.trapper?Qh(n):t.hood?$h(n):t.hard?eg(n,t.hard):Zh(n,t.cap,t.lamp,t.pom),rg.set(e,wh(n))}let[n,r]=ig(t.face),i=new H(rg.get(e),n);return i.name=`portrait/${e}`,i.scale.set(...t.size??[1.1,1.12,1.09]),i.rotation.order=`YXZ`,i.castShadow=!0,{head:i,blinkEyes(e){i.material=e?r:n}}}var og=e=>Ch(e,3),sg=e=>Ch(e,4),cg=e=>Ch(e,6),lg=`#263043`,ug=`#26212b`,dg=sg(`#cd9356`),fg=sg(`#cecabd`),pg=og(`#fff0d6`),mg=`#d63a35`,hg=`#148982`;function gg(e,t,n,r,i=1,a=0){let o=Dh(e,[0,n,r],[.02,0,a]);o.scale.setScalar(i),Rh(o,t,[[-4.7,10,10],[-4.17,14.11,13.65],[-1,16.66,15.44],[1.62,16.21,15.86],[4.22,13.88,13.52],[4.6,10.78,9.62]],{fn:([e,t,n],r,i)=>[e,t-1.38*sh(r*1.84)+.34*oh(r*3.1),n+.44*oh(3*r)]});for(let[e,n]of[[-2.05,1.06],[.56,.77]]){let r=[];for(let t=-11;t<=11;t++){let n=t*.12,i=Math.abs(n)/1.32;r.push([(16.44-i**4*1.27)*oh(n),e-1.38*sh(n*1.84)+.34*oh(n*3.1),(15.81-i**4*1.24)*sh(n)+.44*oh(3*n)])}Ph(o,t,r,n*.28)}return o}function _g(e,t){if(t===0){let t=og(`#fce9c8`),n=og(`#b44936`);gg(e,t,124.3,2.51,1.05,-.18),gg(e,pg,129.2,1.48,.96,.13);let r=Dh(e,[-11,122,12.3],[.041,-.28,-.25]),i=(e,t,n)=>Rh(r,e,[[t,4.41,1.36,.083*t,1.91*oh(-t*.1)+2.68],[n,4.41,1.36,.083*n,1.91*oh(-n*.1)+2.68]],{round:.41}),a=[0,-7,-16,-21,-22,-23.2,-25.2,-26.2,-29.2];for(let e=0;e<a.length-1;e++)i([3,5,6].includes(e)?n:t,a[e+1],a[e]);for(let e=-4;e<=4;e++)Ph(r,t,[[e-2.34,-29,3.36],[e-2.86,-31,3.93],[e-3.48,-33+.67*sh(e*3),4.44]],.291)}else t===1?(gg(e,og(`#a74320`),126.82,2.5,1.03,-.17),gg(e,og(`#d4612b`),130.58,1.58,.98,.18)):t===2?(gg(e,og(`#223b4b`),131,.88,.91,-.12),Rh(e,`#15515a`,[[122.42,13.92,11.2],[126.85,16.03,14.1],[130.15,15.1,13.64]],{fn:([e,t,n],r,i)=>[e,t-dh(0,sh(r))**6*6*i,n]})):(gg(e,og(`#dab68a`),93.9,2.52,1.22,-.05),gg(e,pg,96.28,2.85,1.26,.06))}function vg(e,t,n,r){let i=[[[53.7,4,3.1],[54.1,21.1,15.31],[55.34,24.76,16.8],[59.51,25.6,17.73],[66,25.12,17.49],[76,23.85,16.88],[87,22.65,16.17],[98,21.3,15.23],[110,21.53,15.1],[116,21.37,14.8],[121.66,19.11,13.49],[124,11.7,10.92],[126,7.9,7.81]],[[72.25,14.32,12.93],[73.34,24.17,18.56],[77.2,25.52,19.01],[87,25.45,19.74],[107,25.16,19.59],[117.67,24.38,18.01],[124.27,21.93,16.16],[127.32,16.57,14.22],[131,7.28,9.1]],[[75.88,16,14],[76.88,22.58,17.24],[82.65,22.08,16.28],[89,21.46,15.78],[96,20.69,15.34],[107,20,14.72],[119,21.58,14.96],[123,20.33,13.56],[128,16.88,11.64],[130.93,8.02,8.91]],[[39.41,7,5],[40.14,24.79,18.51],[43.2,28.43,21.67],[50.1,29.12,21.83],[62.1,28.32,21.54],[74.41,26.17,20.27],[83.1,24.58,19.72],[89.7,22.37,16.19],[94,14.12,13.29],[97,8.25,9.71]]][t],a=[[68,80,92,104,116],[],[],[54,67,80]][t],o=(e,t)=>{if(e<i[0][0])return i[0][t];let n=0;for(;n<i.length-2&&i[n+1][0]<e;)n++;let r=i[n],a=i[n+1];return r[t]+(a[t]-r[t])*_h((e-r[0])/(a[0]-r[0]))};Rh(e,n,i,{fn:(e,n,r)=>{let[o,s,c]=e,l=0;for(let e of a)l+=mh(-(((s-e-.78*sh(n*2+.21))/.92)**2));let u=1-(t===3?.06:.049)*l,d=.17*oh(n*13+.11*s)+.09*oh(n*8+.31*s)+.64*oh(n*7+.22*s)*mh(-((s-i[2][0])**2)/61);return[o*u+d*oh(n),s+.34*oh(3*n+.83),c*u+d*sh(n)]},facets:t===2,sub:a.length?5:2,n:t===2?16:24,round:t===2?.84:.93});let s=e=>o(e,2)+.27,c=i[2][0]+.6,l=i.at(-3)[0],u=(t,n,r)=>{let i=[];for(let e=c-1.6;e<=l;e+=2.46)i.push([oh(n)*o(e,1),e,sh(n)*s(e)+.25]);Ph(e,t,i,r,6,48)};if(t===0||t===3){for(let e of[-1,1])u(r,e*.065,.22);u(t===3?pg:`#ac2929`,0,1.58);for(let n=c+4.52;n<l-3;n+=t===3?10:12)Mh(e,t===3?`#9e4c43`:`#822930`,[.01,n,s(n)+1.52],[1.19,1.18,.52]),Mh(e,dg,[.01,n,s(n)+1.89],[.89,.89,.36])}if(t===1){u(`#70533a`,0,1.26),u(`#382f27`,0,.71);for(let t=78;t<122;t+=2.5)Ah(e,`#b28961`,[0,t,s(t)+1.16],[.44,1.18,.16]);for(let t of[-1,1])Ph(e,`#896340`,[[t*20.92,78,11.55],[t*20.22,97,12.72],[t*19.18,113,12.66],[t*14.28,125,11.68]],.34)}if(t===2&&(Rh(e,r,i.slice(6),{n:18,round:.84,fn:([e,t,n],r,i)=>[e*1.029,t-6.72*(1-i)*ph(oh(r)),n*1.034]}),Ph(e,`#103b49`,[[0,77.46,17.16],[0,88.47,16.23],[0,96.14,15.9],[0,112.83,15.28],[0,120,15.72],[0,126.12,14.61]],1.16,8),Ph(e,`#ecac3f`,[[0,77.46,18.14],[0,88.47,17.21],[0,96.14,16.94],[0,112.83,16.28],[0,120,16.72],[0,126.12,15.74]],.285,6),Ah(e,`#df8142`,[0,121.4,16.48],[1.68,4,1.33],[.18,0,-.22])),t===0||t===2)for(let n of[-1,1]){let i=t===0?82.6:92.94,a=t===0?13:11.86,o=t===0?14.49:14.26,s=Dh(e,[n*a,i,o],[.057,n*.49,n*-.47]);Ah(s,r,[0,0,0],[3.72,14.71,1.17],[0,0,0],.53),Ah(s,t===2?`#264858`:`#8d2b2b`,[0,0,.71],[.81,13.04,.38]),Ah(s,t===0?`#d95342`:`#78c7ae`,[.91,0,.52],[1.73,14.11,.79],[0,0,0],.22),Ah(s,dg,[-.33,5.16,1.06],[.82,1.58,.71])}if(t===0&&Xh(e,[10.34,110.2,13.98],1.31,`#f5d7b0`,`#a63725`,[.03,.42,.01]),t===3)for(let t of[-1,1]){let n=Dh(e,[t*16.39,56.97,17.92],[.14,t*.51,-t*.09]);Ah(n,`#b6545c`,[0,0,0],[13.89,11.17,3.94],[0,0,0],1.96),Ah(n,`#eb9191`,[0,.46,.47],[13.72,10.69,4.05],[0,0,0],2),Ah(n,pg,[0,5.77,1.32],[13.55,2.91,3.4],[0,0,0],1.38)}}function yg(e,t){let n=t===0?17:t===1?20:18,r=t===0?33:t===1?40:53,i=t===1?-21:-17.8,a=t===0?103:t===1?108:109,o=[`#425572`,`#455745`,`#e69839`][t],s=[`#273951`,`#243f38`,`#613e36`][t],c=Dh(e,[0,a,i],[-.085,0,.04]);Ah(c,o,[0,0,0],[n*2,r,17],[0,0,0],6.32),Ah(c,s,[0,1.57,-7.31],[n*1.75,r*.88,7.52],[0,0,0],3.2),Ah(c,o,[0,-1.91,-10.04],[n*1.58,r*.67,6.12],[0,0,0],3.02),Ah(c,o,[0,r*.38,-5.56],[n*2.03,12.17,16.72],[0,0,0],4.96);for(let e of[-1,1])Ah(c,s,[e*9.54,0,-13.03],[2.64,r*.84,1.37]),Ah(c,dg,[e*9.54,1.18,-13.74],[3.15,3.67,.99]);if(t===2){let e=Dh(c,[0,19,-10.89],[.04,0,-.06]);Nh(e,`#254456`,[-24,0,0],[24,0,0],6.9);for(let t of[-1,1])Nh(e,`#427378`,[t*24,0,0],[t*24.5,0,0],5.8),Nh(e,`#172a38`,[t*10,0,0],[t*12.53,0,0],7.28);let t=Dh(c,[19,-5,-5],[.11,.04,-.01]);Nh(t,`#323846`,[0,-13,0],[0,6,0],4.52),Nh(t,o,[0,5.21,0],[0,8.93,0],3.66),Nh(t,fg,[0,3.89,0],[0,5.55,0],4.59)}for(let n of[-1,1]){zh(e,s,(t===0?[[n*13,115,-16,2.61],[n*15,124,-7,2.87],[n*17.24,123,4.11,2.66],[n*17.58,116,10.94,2.72],[n*18.89,102,9.75,2.67],[n*21.01,94,6.52,2.2],[n*21.73,89,-2.22,1.58],[n*17,91,-17,1.52]]:t===1?[[n*15,121,-17,2.85],[n*17.42,127,-5,2.96],[n*18.54,126,6.64,2.91],[n*19.24,115,13.59,2.77],[n*22.89,101,10.43,2.72],[n*23.74,94,9,2.59],[n*25,89,-5.42,2.63],[n*15,86,-18,1.46]]:[[n*13,126,-13,3.15],[n*15,129.39,-4,3.35],[n*15.9,126.34,6.66,3.29],[n*15.08,117,11.76,2.99],[n*14.9,105,12.35,2.96],[n*16.32,97.06,11.87,2.58],[n*21.06,88,5.48,1.51],[n*16.62,90,-14.11,1.5]]).map(([e,t,n,r])=>[e,t,n,r,1.45]),{guide:[0,1,0]});let r=t===2?110:107,i=[18.63,21.5,14.96][t]*n,a=[10.94,13.08,13.14][t],o=Dh(e,[i,r,a],[.1,n*.43,-n*.11]);Ah(o,`#1e2731`,[0,0,0],[5.33,4.68,1.35]),Ah(o,`#59606a`,[0,-.11,.61],[3.84,2.21,.38]),Ah(o,s,[0,-.36,1],[2.81,3.16,.83])}}function bg(e,t,n,r,i=1){let a=Dh(e,t,[0,n,0]);a.scale.setScalar(i);let o=[`#954933`,`#6e4531`,`#383d4e`,`#74504b`][r],s=[`#bc7342`,`#b57945`,`#e98832`,`#b78261`][r],c=[`#392a29`,`#322e30`,`#132331`,`#49343b`][r],l=[[.63,5.98,12,0,3.78],[1.12,6.62,13.56,0,4.15],[2.81,6.96,13.91,0,4.12],[4.12,6.75,13.44,0,4.05]],u=([e,t,n],r,i)=>[e*(1+.024*n),t+.012*dh(n-8,0)**2,n];Rh(a,c,l,{round:.66,fn:u}),Rh(a,r===2?`#cdac88`:`#d49a68`,[[3.38,6.84,13.73,0,4.1],[4.53,6.78,13.57,0,4.11],[4.76,6.58,13.44,0,4.19]],{round:.69,fn:u});for(let e of[-1,1])for(let t=0;t<6;t++){let n=-5.5+t*3.7;Ah(a,c,[e*(5.03+.083*n),.92+.006*dh(n-7,0)**2,n],[2.78,1.51,2.31],[0,-e*.07,0],.27)}Rh(a,o,[[4.24,6.59,13.21,0,4.21],[6.42,6.63,13.09,0,4.37],[8.22,6.37,12.25,0,4.13],[9.75,6.39,9.16,0,1.8],[12.7,6.61,7.54,0,.09],[16.51,6.81,7.1],[19.57,6.37,6.91],[20.17,4.76,5.6]],{round:.72});for(let e of[-1,1]){Ph(a,s,[[e*4.28,13.56,5.55],[e*5.71,10.16,4.63],[e*6.25,7.3,.1],[e*5.73,6.19,-5.64]],.22);for(let t=0;t<3;t++){let n=t*2.26;Mh(a,dg,[e*3.46,10.23+n,8.86-n*.56],.62),Ph(a,r===2?`#f5a031`:`#f9d69a`,[[e*3.46,10.23+n,9.06-n*.56],[0,9.87+n,11.48-n*.71],[-e*3.35,8.93+n,10.7-n*.64]],.29)}}Rh(a,r===2?c:r===1?`#3f322c`:pg,[[16.36,6.52,7.3],[17.05,7.59,8.13],[19.63,7.83,8.28],[20.66,7.54,8.11],[20.88,4.81,5.04]],{round:.73,n:16,sub:1})}function xg(e,t){let n=t===3?36:28;Ah(e,`#4d5a4a`,[0,n,0],[44,3,32]);for(let r of[-1,1]){for(let t of[-1,1])Nh(e,fg,[r*19,0,15*t],[r*19,n,-15*t],1.23);let i=r*12;zh(e,t===3?`#52394a`:`#333046`,[[i,n+11,1,10],[i,n+10,15,10],[i,n+8,27,9],[i,n,31,8.3],[i,17,34,7.3]],{n:12}),bg(e,[i,0,34],r*.12,t,1.09),t===3&&Nh(e,`#a94044`,[i,20.1,34],[i,21.5,34],8.58)}}function Sg(e,t){let n=[`#293046`,`#3b3d46`,`#243246`][t],r=[.94,1.05,1.01],i=[[[-9.16,0,-5.1,-.27],[10.74,0,7.01,.18]],[[-14.6,0,4.38,-.41],[16.24,0,-5.41,.36]],[[-12.42,0,-13,-.41],[14.74,0,15.1,.18]]][t];for(let[a,o,s,c]of i){let i=Math.sign(a),l=t===2?48:43,u=r[t]*17,d=t===0?i<0?-9.49:8.97:t===1?i*13.63:i<0?-10.24:12.36,f=t===0?s*.68+2:t===1?s*.82+2.94:s*.54+5.23,p=[6.31,8.1,7.41][t],m=[81,91,94][t],h=[9,11,10][t]*i;if(zh(e,n,[[a,u-2,s,p*.71,p*.74],[a,u+2.45,s,p*.83,p*.88],[a,u+5,s,p*1.07,p*1.08],[a,u+8,s+.43,p,1.04*p],[(d+a)*.5,(l+u)*.5,(f+s)*.5,p*1.094,p*1.12],[d-.08*i,l-4.1,f-.39,p*1.04,p*1.065],[d+.12*i,l,f+.64,p*1.096,p*1.119],[d,l+4.51,f+.39,p*1.05,p*1.16],[(h+d)*.5,.5*(m+l),f*(t===2?.32:.58),p*(t===2?1.11:1.25),p*(t===2?1.19:1.32)],[h,m-5.36,-.18,p*(t===2?1.16:1.39),p*(t===2?1.28:1.64)],[h,m,0,p*1.17,p*1.41]],{n:12,facets:t===2,fn:([e,t,n],r,i)=>[e+.15*oh(r*5.17+t*.16),t+.37*sh(r*2+i*8),n+.22*sh(r*5+.12*t)]}),t===2){let t=Dh(e,[d+7.65*i,65,f*.48],[.18,i*1.25,0]);Ah(t,`#374459`,[0,0,0],[13,14,3.5]),Ah(t,`#172936`,[0,6,.59],[13.39,3.38,4]),Ah(t,`#f4a348`,[-3,5,2.81],[2.76,1.19,.43])}t===2&&(Fh(e,`#ee823c`,[a,4.16,s+4],8.2,.81,[ch/2,c,0],[.91,1.67,1]),Ph(e,`#ec8537`,[[a-6.5,5,s+9],[a-5.7,8.5,s+10],[a,9.8,s+12.1],[a+6,8.1,s+10.1],[a+6.5,5,s+9]],.67)),bg(e,[a,o,s],c,t,r[t])}}function Cg(e,t,n,r,i,a){let o=t!==2,s=e=>gh(...e.slice(0,3)),c=n.length,l=s(n[c-2]),u=s(n[c-1]),d=u.clone().sub(l).normalize(),f=n[c-1][3],p=n.map(e=>e.slice()),m=s(n[0]),h=s(n[1]).sub(m).normalize();p.unshift([...m.clone().addScaledVector(h,-n[0][3]*.74).toArray(),1.23]);let g=zh(e,r,p,{n:12,sub:3,facets:t===2});if(o)for(let t=1;t<c-1;t++){let r=n[t-1],a=n[t+1],o=n[t],l=s(o);if(t===c-2)continue;let u=s(a).sub(s(r)).normalize();Fh(e,i,l.toArray(),o[3]*.985,.175).quaternion.setFromUnitVectors(gh(0,0,1),u)}t===2&&(g.panel=Ch(i),g.panelEnd=648);let _=u.clone().addScaledVector(d,-2.45),v=u.clone().addScaledVector(d,1.23);Nh(e,a,_.toArray(),v.toArray(),f*1.038,f*.882,24),Nh(e,a,u.clone().addScaledVector(d,.61).toArray(),u.clone().addScaledVector(d,1.59).toArray(),f*.922,f*.85,24)}function wg(e,t,n,r,i=1,a=1,o=!1,s=0){let c=Dh(e,n,r);if(c.scale.set(i*a,a,a),o){Mh(c,t,[0,.15,0],[4.69,5.31,2.98]);for(let e=0;e<4;e++){let n=[4.55,5.32,4.92,3.84][e],r=-3.24+e*2.16,i=r*(1.31-s*.34);zh(c,t,[[r*.86,2.22,0,1.47],[r,4.28,0,1.29],[i,3.31+n*(.83-s*.46),-.35-s*1.9,1.11],[i*1.04,3.31+n*(1-s*.74),-.69-s*2.66,.15]],{n:7})}zh(c,t,[[-2.59,-1.12,.16,2.37],[-4.76,.68,.28,1.9],[-6.55,3.24,.12,1.15],[-6.7,3.87,0,.09]])}else Mh(c,t,[0,0,0],[4.92,5.71,4.19]),Mh(c,t,[-3.36,.91,2.52],[2.52,3.56,2.43],[.26,-.36,-.29]);return c}var Tg=`#b82f29`,Eg=og(`#ffeed1`),Dg=[{at:[-22.6,66.6,16.1],angle:[-.41,-.48,-1.16],sleeve:[[-22.6,107.43,1.83,8.98],[-25.4,97.64,2.34,8.31],[-26.9,91.73,3.74,8.3],[-27.5,84.08,7.96,7.82],[-27.48,78.42,9.26,7.21],[-27.3,73.33,10.43,6.05]]},{at:[-18.5,86.3,35],angle:[-.59,-.32,-.85],sleeve:[[-22.9,107.3,3.42,8.98],[-26.3,98.1,5.76,8.31],[-28.5,91.3,9.94,8.3],[-29.07,88.43,16.1,7.82],[-28.23,87.07,22.25,7.21],[-26.4,86.2,28.6,6.05]]},{at:[-13.5,110,38.4],angle:[-.48,-.15,-.42],sleeve:[[-23.5,107.1,5.4,8.98],[-26.6,99.8,9.2,8.31],[-28.7,95.4,14.9,8.3],[-27.7,95.9,22.1,7.82],[-24.9,99.4,29.7,7.21],[-21.6,104.7,34.2,6.05]]},{at:[-16.1,136.5,42.5],angle:[-.19,-.06,-.055],sleeve:[[-22.9,111.2,10.1,8.98],[-25.8,107.4,18.8,8.31],[-26.5,107.1,25.9,8.3],[-25.5,113.2,32.8,7.82],[-24.6,121.3,37.2,7.21],[-23.4,128.5,40.4,6.05]]}];function Og(e,t){Cg(e,0,[[-18.9,115.65,1.59,8.68],...t.sleeve],mg,Tg,Eg);let n=Dh(e,t.at,t.angle);Mh(n,Eg,[-5.91,-3.42,-1.15],[3.3,5.28,2.85],[.13,0,-.16]);for(let[e,t]of[[.44,.8],[-1.71,1.5],[-3.83,.87],[-5.83,-.31]])zh(n,Eg,[[-6.07,e-.28,-.08,1.37],[-4.89,e,1.48,1.34],[-2.23,e+.24,2.05,1.15],[t-.49,e+.54,1.99,.91],[t,e+.59,1.89,.12]],{n:7,sub:1});zh(n,Eg,[[-6.93,-5.48,-2.76,1.96],[-4.78,-4.75,-3.32,1.77],[-1.87,-4.16,-2.71,1.46],[-.45,-3.96,-2.12,.18]]),Ah(n,`#b6d2e5`,[0,0,-.72],[6.33,13,.23]),Ah(n,`#fff7eb`,[0,-4.77,-.89],[6.33,3.33,.15]),Nh(n,`#6a4939`,[0,-3,-1],[1.1,1.2,-1],.29),Mh(n,`#2f594a`,[-.12,1.4,-1.1],[2.64,.94,.14]),Ah(n,`#312d38`,[0,0,0],[7.1,14.1,1.32],[0,0,0],.72),Ah(n,`#547579`,[0,0,.58],[6.8,13.72,.57]),Ah(n,`#304d53`,[-1.2,4.45,1.01],[3.62,3.98,.72]);for(let e of[-2.03,-.35])for(let t of[3.71,5.39])Mh(n,e<0&&t>4.5?`#141e2a`:`#23323a`,[e,t,1.4],[.7,.71,.31])}function kg(e,t,n=!1){let r=t===.5;Cg(e,0,[[18.9,115.81,.87,8.61],...r?[[23.3,108.4,4.6,8.91],[27.3,100.5,8.1,8.32],[30.3,96.4,14.3,8.37],[31.7,99.9,21.7,7.78],[31.8,106.4,28.1,7.29],[30.9,112.5,32.1,5.74]]:t?[[23.4,108.11,3.7,8.91],[26.9,99.8,7.1,8.32],[28.2,94.2,12.4,8.37],[27.6,93.3,18.7,7.78],[24.9,98.4,21.2,7.29],[21.7,104.9,19.7,5.74]]:[[23.44,110.11,2.35,8.91],[26.26,101.32,5.26,8.32],[30.39,97.59,9.26,8.37],[34.64,105.58,14.4,7.78],[36.96,113.61,17.65,7.29],[37.72,120.71,18.75,5.74]]],mg,Tg,Eg);let i=wg(e,n?og(`#cc3026`):Eg,r?[30.1,117.4,34.5]:t?[19.4,109.6,16.9]:[37.03,125.92,18.73],r?[.54,-.64,.12]:t?[-.42,.29,.56]:[-.2,-.32,.14],1,1.02,!0,t);if(n){for(let e of[-1.2,.35])Ph(i,`#fff5cd`,[[-2.1,e,2.94],[0,e+2.17,3.1],[2.1,e,2.94]],.28);Nh(i,`#fff5cd`,[0,-2,3.03],[0,1.2,3.03],.21)}}function Ag(e,t,n,r){kg(t,+!!r),Og(n,Dg[r?3:0])}function jg(e,t){let n=Dh(e,t?[-2.9,139.5,23.81]:[.31,96.91,26.91],t?[-.036,0,0]:[-.201,.044,-.093]),r=sg(`#a6aeb3`),i=`#222631`;Ah(n,i,[0,0,0],[19.02,12.1,8.18],[0,0,0],1.16),Ah(n,r,[0,4.86,0],[18.44,2.28,8.26]),Ah(n,`#39343a`,[-8.35,-.46,1.63],[5.24,11.09,8.46],[0,0,0],1.76),Ah(n,i,[1.26,6.34,-.81],[7.22,4.43,5.62]),Ah(n,r,[1.21,8.31,-.8],[5.89,.73,5.27]);for(let e of[-1,1])Nh(n,i,[e*6.91,5.87,-.06],[e*6.91,7.47,-.06],1.78),Nh(n,r,[e*6.91,7.43,-.06],[e*6.91,7.65,-.06],1.36);for(let[e,t,a,o]of[[3.51,5.7,5.67,r],[5.42,7.27,5.32,i],[7.21,7.78,5.48,`#c75132`],[7.76,11.74,5.6,`#323742`],[11.61,14.61,5.78,i],[14.41,16.32,6.19,`#383844`],[16.33,16.73,6.32,`#1b1c28`],[16.63,16.81,5.38,r],[16.81,16.91,4.91,`#111924`]])Nh(n,o,[1.1,0,e],[1.1,0,t],a,a,36);for(let e=0;e<5;e++)Fh(n,i,[1.1,0,8.27+e*.71],5.59,.13);Mh(n,sg(`#1e3a4a`),[1.1,0,16.91],[4,4,.91]),Mh(n,`#172339`,[1.1,0,17.44],[2.82,2.82,.58]),Mh(n,`#91bfc5`,[-.43,1.63,17.99],[1.38,.51,.12],[0,0,.52]),Mh(n,`#56668a`,[2.94,-1.46,17.87],[.51,.43,.11]),Mh(n,`#db432f`,[7.83,2.79,4.16],.76);for(let n of[-1,1])Ph(e,`#3a2e2b`,[t?[n*9.67-2.9,140,23.81]:[n*9.67,100.28,27.65],t?[n*16.85,126,23.8]:[n*14.91,106.09,20.4],[n*13.64,118,15.89],[n*13.16,124.14,13.61],[n*13.44,130.71,3.72],[n*9.31,130.87,-7.64]],1.29),Ph(e,`#ac663f`,[t?[n*9.61-2.9,140,24.9]:[n*9.61,100.29,28.82],t?[n*16.85,126,24.9]:[n*14.79,106.28,21.53],[n*13.38,118.42,16.87],[n*13.16,124.41,14.58],[n*13.44,131.65,3.71]],.61)}function Mg(e,t,n,r){let i=og(`#333841`);for(let t of[-1,1]){let n=Dh(e,[t*14.5,85.75,16.58],[.035,t*.48,t*-.08]);Ah(n,`#815637`,[0,0,0],[15.1,14.63,4.44],[0,0,0],1.37),Ah(n,`#b28352`,[0,.22,.82],[14.72,14.17,4.38],[0,0,0],1.43),Ah(n,`#d2a46d`,[0,5.45,2.4],[15.06,5.58,2.05]),Mh(n,dg,[0,4.47,3.47],.83);let r=Dh(e,[t*9.01,113.71,18.34],[.09,t*.27,0]);Ah(r,`#b98853`,[0,0,0],[11.19,10.44,2.17]),Ah(r,`#dbac75`,[0,3.41,.47],[11.61,3.72,2.07]),Mh(r,dg,[0,3.31,1.54],.61)}for(let e of[-1,1]){let a=e>0?t:n,o=e<0?-1.8:1.66;Cg(a,1,[[e*22.25,116.9,0,9.67],...r?[[e*28,114.2,9.22,9.68],[e*31,110.2,17.31,9.11],[e*30,109+o,25,8.61],[e*24.4-1,116+o,28.5,8.57],[e*19.55-2.7,125+o,26.8,7.71],[e*15.1-2.95,133.6+o,23.9,5.68]]:[[e*26.92,109,1.29,9.68],[e*29.21,97.64,6.31,9.11],[e*29.19,91.22+o,12.13,8.61],[e*23.34,89.57+o,18.41,8.57],[e*18.64,91.43+o,23.1,7.71],[e*14.77,94.42+o,25.38,5.68]]],`#33594c`,`#284638`,i),wg(a,i,r?[e*11.4-2.9,137.5+o,24.1]:[e*(e<0?10.41:11.87),95.01+o,27.81],[.71,e*.35,e*.89],e,1.07)}Xh(n,r?[-35.7,115,12.6]:[-32.63,111.22,9.02],1.34,`#d6b375`,`#544331`,[0,-.68,.34]),jg(n,r);let a=Dh(e,[-24.29,103.59,-18.28],[.11,0,.1]);for(let e=-1;e<=1;e++)Nh(a,lg,[e*2.51,-37,0],[e*2.2,26,0],1.11,1.31),Nh(a,fg,[e*2.5,-22,0],[e*2.41,-18,0],1.21),Nh(a,ug,[e*2.54,-37,0],[e*2.54,-35,0],1.51);Ah(a,ug,[0,24,0],[9,6,5]),Ah(a,sg(`#66717a`),[0,29,0],[5.11,4.46,4.42]);for(let e of[-12,13])Ah(a,`#af7544`,[0,e,0],[9.1,3.41,4.98])}function Ng(e,t,n){let r=n,i=`#183947`,a=`#273743`;Cg(r,2,[[-18.42,120.37,-.83,7.48],[-23.42,114.33,-1.16,7.88],[-26.17,104.71,-2.91,7.22],[-25.88,97.48,1.65,7.34],[-21.71,99.32,9.12,6.74],[-18.12,105.77,13.89,6.5],[-16.28,110.18,15.56,5.27]],hg,i,a),wg(r,a,[-14.41,114.64,16.55],[.14,-.41,-.38],-1,.97),r=t,Cg(r,2,[[19.61,119.73,0,8.21],[24.8,113.82,-4.17,8.4],[28.77,103.64,-6.67,7.72],[31.32,95.31,-2.45,7.71],[33.44,94.32,6.03,7.16],[36.14,98.32,13.67,6.53],[37.34,101.7,19.93,5.27]],hg,i,a),wg(r,a,[38.93,103.58,23.92],[.17,-.11,-.38],1,1.05);let o=gh(47.21,-.6,14.47),s=gh(38.19,112.31,25.38),c=e=>o.clone().lerp(s,e).toArray();for(let[e,t,n,i]of[[0,.05,.69,`#1c2a32`],[.05,.31,.78,fg],[.31,.32,1.21,`#ed923a`],[.32,.71,.92,`#334855`],[.71,.83,1.18,`#f69c33`],[.83,.88,1.26,`#132637`],[.88,1,1.95,`#222333`]])Nh(r,i,c(e),c(t),n);Mh(r,`#df9046`,c(1),[2.3,1.05,2.3]),Nh(r,`#273542`,c(.067),c(.076),3.68,2.38),Ph(r,`#132637`,[c(.97),[44.3,107.14,21.45],[44.04,98.56,19.37],[40.67,95.13,18.83],c(.89)],.41),Xh(r,[29.61,114.69,4.22],1.27,`#e8a33c`,`#153a49`,[0,.78,-.27])}function Pg(e,t,n){let r=cg(`#e78783`),i=og(`#be5052`);for(let e of[-1,1]){let a=e>0?t:n;Cg(a,3,[[22*e,81.42,1.62,10.73],[27*e,76.41,6.67,10.12],[29*e,70.13,13.14,10.07],[24.41*e,68.32,19.11,10.25],[19.71*e,71.54,23.22,9.22],[15.63*e,75.42,25.34,7.1]],r,`#c06766`,pg),wg(a,i,[11.57*e,78.06,26.31],[.06,-e*.22,-e*.59],e,1.27)}let a=Dh(n,[0,76.57,28.48],[.09,.07,.04]),o=`#276268`;Fh(a,o,[8.56,2.3,0],4.82,1.15,[0,0,0],[.98,.89,1]),Rh(a,`#fff2cf`,[[-6.21,.12,.08],[-6.01,6.14,6.14],[-5.23,7.33,7.31],[7.51,8.24,8.28],[7.83,7.77,7.72],[5.14,7.68,7.61]]),Nh(a,o,[0,-5.73,0],[0,-4.59,0],7.31,7.57),Fh(a,o,[0,7.63,0],8.24,.78,[ch/2,0,0]),Nh(a,`#b7652f`,[0,6.12,0],[0,6.56,0],7.61);for(let[e,t,n]of[[-3.56,.19,2.39],[1.04,.38,3.61],[3.98,1.24,1.89]])Nh(a,o,[e,t,7.59-ph(e)*.22],[e,t+n,7.59-ph(e)*.22],n*.77,.01,8),Nh(a,o,[e,t-1.07,7.61-ph(e)*.19],[e,t+n*.45,7.61-ph(e)*.19],n*.89,.01,8);Mh(a,`#bc472d`,[3.61,4.34,7.31],.93);for(let t of[-1,1])Ph(e,`#f7e0b7`,[[13*t,93.51,17.2],[15.54*t,89.62,18.7],[16.21*t,85.21,19.19]],.43),Vh(e,pg,[16.39*t,84.12,19.74],[2.58,2.81,2.72],7)}function Fg(e,t,n,...r){let i=wh(e,n);if(t){let e=[t,...r].filter(Boolean).map(e=>wh(e,n));for(let t of[`position`,`normal`])i.morphAttributes[t]=e.map(e=>e.attributes[t])}return i}var Ig={tourist:{id:0,arms:Ag,hip:81,shoulder:115.7,span:18.9,eye:143.21,lean:-.017},shooter:{id:1,arms:Mg,hip:81,shoulder:116.9,span:22.25,eye:146.51,lean:.049},hiker:{id:2,arms:Ng,hip:88,shoulder:120,span:19,eye:148.72,lean:.018},sitter:{id:3,arms:Pg,hip:60,shoulder:81.42,span:22,eye:117.37,lean:.021}},Lg=new Map;function Rg(e,t){let{id:n,arms:r,hip:i,shoulder:a,span:o,eye:s}=Ig[e],c=Dh(),l=Dh(),u=Dh(),d=Dh();t?xg(c,n):Sg(c,n),Nh(l,Ch(`#da9070`,1),[0,i+9,0],[0,s-5,1.42],8.31,7.59),vg(l,n,[mg,`#c3925d`,hg,cg(`#df817c`)][n],[`#af2721`,`#8d5e34`,`#123e47`,`#ba635d`][n]),t||yg(l,n),_g(l,n),r(l,u,d,!1);let f=n<2&&!t,p=f?Dh():null,m=f?Dh():null;f&&r(Dh(),p,m,!0);let h=f&&n===0?Dh():null,g=h&&Dh(),_=h&&Dh();h&&(kg(h,.5),Og(g,Dg[2]),Og(_,Dg[1]));let v={legs:wh(c),torso:wh(l,[0,i,0]),armL:Fg(u,p,[o,a,0],h),armR:Fg(d,m,[-o,a,0],g,_)};if(e===`tourist`){let e=Dh();kg(e,0,!0),v.mitten=wh(e,[o,a,0])}return v}function zg(e,t=e===`sitter`){let n=e+(t?`/seat`:``);Lg.has(n)||Lg.set(n,Rg(e,t));let r=Lg.get(n),{hip:i,shoulder:a,eye:o,lean:s,span:c}=Ig[e],l=e=>new H(r[e],xh()),u=l(`armL`),d=l(`armR`);return u.position.set(.01*c,.01*(a-i),0),d.position.set(-.01*c,.01*(a-i),0),{legs:[l(`legs`)],torso:l(`torso`),armL:u,armR:d,lean:s,hip:.01*i-(t&&e===`tourist`?.24:0),eyesAt:.01*(o-i),...r.mitten&&{showMitten(e){let t=e?r.mitten:r.armL;u.geometry!==t&&(u.geometry=t,t.morphAttributes.position?u.updateMorphTargets():(u.morphTargetInfluences=void 0,u.morphTargetDictionary=void 0))}}}}var Bg={red:{coat:`long`,jacket:13125437,trim:10893875,hat:15919832,cuff:14932160,scarf:15919832,mitten:15919832,pants:3094080,boots:9067068,fur:15919832,pack:4016732,flap:7043725},ivory:{coat:`long`,jacket:15854816,trim:14406334,hat:12732476,cuff:11025972,scarf:12732476,mitten:12732476,pants:3753050,boots:7031352,fur:15854816,pack:9071434,flap:12098412},shell:{coat:`shell`,jacket:3833792,yoke:2373980,trim:2373980,hat:14856266,cuff:13211187,scarf:null,mitten:3094080,pants:4869973,boots:7031352,fur:14209732,pack:3094080,flap:14856266},roper:{coat:`work`,jacket:3099258,trim:2505827,band:14673386,hat:15778350,cuff:2505827,scarf:null,mitten:15328470,pants:2766160,boots:3813160,fur:null,snap:14673386,rope:14700586,pouch:6055536},porter:{coat:`thin`,jacket:7179696,trim:5929114,hat:5593955,cuff:4870232,scarf:8225418,mitten:15328470,pants:3883344,boots:3814703,fur:null,snap:14278114},hiker:{coat:`shell`,jacket:1345922,yoke:2052951,trim:2052951,hat:16756799,cuff:14932160,scarf:null,mitten:3094080,pants:3159100,boots:8016438,fur:15919832,pack:7031352,flap:9071434,spike:15234604},rose:{coat:`long`,jacket:14256272,trim:12743291,hat:14256272,cuff:15919832,scarf:15919832,mitten:15919832,pants:3753050,boots:7031352,fur:15919832,cup:4161414},shooter:{coat:`shell`,jacket:12816989,trim:10961696,hat:8472114,cuff:15129798,scarf:13918507,mitten:3094080,pants:3817290,boots:4864560,fur:14209732,snap:14209732},sweeper:{coat:`work`,jacket:2638702,trim:2045272,band:14870764,hat:15247406,cuff:2045272,scarf:4410198,mitten:3291200,pants:2568517,boots:3550502,fur:null,snap:14673386},drinker:{coat:`long`,jacket:12752747,trim:10911317,hat:15919832,cuff:14932160,scarf:15919832,mitten:15919832,pants:3686738,boots:7031352,fur:15919832,cup:11881276}},Vg={long:{profile:[[.5,.204],[.56,.22],[.74,.233],[.95,.226],[1.1,.228],[1.22,.214],[1.285,.172],[1.33,.108],[1.37,.086]],seams:[.62,.735,.85,.965,1.08,1.195],pockets:[.79,.9]},shell:{profile:[[.7,.214],[.76,.224],[1,.226],[1.15,.228],[1.23,.214],[1.285,.172],[1.33,.108],[1.37,.09]],seams:[],yoke:1.13,pockets:[.82,.93]},work:{profile:[[.7,.214],[.76,.224],[1,.226],[1.15,.228],[1.23,.214],[1.285,.172],[1.33,.108],[1.37,.09]],seams:[],yoke:1.17,pockets:[.86,.95],bands:[.79,1.06],hood:!1},thin:{profile:[[.72,.198],[.78,.208],[1,.21],[1.15,.214],[1.23,.204],[1.285,.168],[1.33,.108],[1.37,.088]],seams:[],pockets:[.84,.93],hood:!1}},Hg=.8,Ug=13482090,Wg=10719052,Gg=4869973,Kg=10133672,qg=12160860,Jg=15328730,Yg=9075285,Xg=[{who:`tourist`,outfit:`red`,stop:1,at:[9.8,-4.6],look:[13,6.5],name:`拍照的游客`,sub:`玉屏楼 · 迎客松前`,lines:[`“退到栏杆这边，才能把整条迎客的长枝都收进画面里。”`,`“今天树上的雾凇挂得真厚，阳光一照，比照片里还要亮。”`]},{who:`porter`,outfit:`porter`,s:676,side:1,inset:.85,turn:-90,name:`挑山工师傅`,sub:`百步云梯半道`,lines:[`“歇两口气再往上走，这段台阶陡，慢一点、一步踩实了就不累。”`,`“山上的水和菜不少还是挑上来的，下雪天路滑，走内侧稳当。”`]},{who:`shooter`,outfit:`shooter`,s:888,side:1,inset:.95,turn:48,name:`摄影爱好者`,sub:`天海雾凇林`,lines:[`“这一片雾凇逆着光看最透亮，风一吹，细枝上的冰晶都在闪。”`,`“你要是也带了相机，往前再走几步回头拍，层次特别好。”`]},{who:`roper`,outfit:`roper`,s:1152.25,side:1,inset:.75,turn:90,name:`放绳环卫工`,sub:`飞来石观景台`,lines:[`“崖边风大，帽子和手套拿稳了，掉下去我们得系绳子下去捡。”`,`“冬天石头上结着霜，千万别翻栏杆，站在这里看风景就够宽阔了。”`]},{who:`hiker`,outfit:`hiker`,s:53,side:-1,inset:.9,turn:90,name:`戴头灯的游客`,sub:`起点平台`,lines:[`“天还没亮，前面一线天的石阶容易结冰，先把冰爪套牢再出发。”`,`“不用赶时间，沿着石阶慢慢往上走，到山顶正好能赶上日出。”`]},{who:`pointer`,outfit:`ivory`,cap:-30.5,inset:.8,turn:19,clock:0,name:`等日出的游客`,sub:`光明顶观日台`,lines:[`“你看云海那边，天边已经透出暖色了，太阳马上就出来！”`,`“一路爬上来虽然冷，但看到这一片云海，什么都值了。”`]},{who:`watcher`,outfit:`shell`,cap:-33.8,inset:.8,turn:21,clock:0,name:`同行的旅伴`,sub:`光明顶观日台`,lines:[`“走到这里，手账里就有一张明信片了。你想写点什么？”`,`“等太阳完全升起来，咱们再去气象站那边转一圈。”`]},{who:`sitter`,outfit:`rose`,cap:27,inset:1.3,turn:-107,name:`喝茶等日出的游客`,sub:`光明顶观日台`,lines:[`“带了个小马扎和一杯热茶，坐在这儿喝口热的，等日出一点也不冷。”`,`“你也歇会儿吧，山顶的风吹着挺舒服的。”`]},{who:`sweeper`,outfit:`sweeper`,s:235,side:1,inset:.9,turn:-75,name:`铲雪工人`,sub:`一线天出口`,lines:[`“刚把出口这几级台阶上的积雪扫开，小心脚下别滑着。”`,`“出了这片窄岩壁，前面视野就慢慢开阔了，迎客松就在前头。”`]},{who:`drinker`,outfit:`drinker`,stop:2,at:[4.8,3.2],look:[0,0],name:`喝热茶的游客`,sub:`鳌鱼峰茶摊旁`,lines:[`“爬完百步云梯正冒汗呢，在这儿捧一杯热茶暖暖手，太舒坦了。”`,`“前面不远就是飞来石，再往上就快到光明顶啦。”`]}],Zg=.208,Qg=.82,$g=10.5,e_=6.8,t_=-.26,n_=6,r_=3.4,i_=14,a_=1.05,o_=1.9,s_=new Ia(1,12,8),q=(e,t,n)=>new z(e,t,n);function c_(e,t,n,r,i,a,o=a,s=a,c={}){e.add(s_,t,n,r,i,c,[a,o,s])}function l_(e,t){let n=new z().subVectors(t,e).normalize();return{rx:Math.acos(L.clamp(n.y,-1,1)),ry:Math.atan2(n.x,n.z)}}function u_(e,t,n,r,i,a){e.cylinder(i,r,t.distanceTo(n),a,(t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2,l_(t,n),14),c_(e,a,t.x,t.y,t.z,r),c_(e,a,n.x,n.y,n.z,i)}function d_(e,t,n,r,i,a){e.box(r,t.distanceTo(n),i,a,(t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2,l_(t,n))}function f_(e,t){let n=e.length;if(t<=e[0][0])return e[0][1];if(t>=e[n-1][0])return e[n-1][1];let r=0;for(;e[r+1][0]<t;)r++;let[i,a]=e[r],[o,s]=e[r+1],c=o-i,l=(t-i)/c,u=t=>{let r=t<n-1?(e[t+1][1]-e[t][1])/(e[t+1][0]-e[t][0]):null,i=t>0?(e[t][1]-e[t-1][1])/(e[t][0]-e[t-1][0]):null;return r===null?i:i===null?r:(r+i)/2},d=u(r)*c,f=u(r+1)*c,p=l*l,m=p*l;return(2*m-3*p+1)*a+(m-2*p+l)*d+(-2*m+3*p)*s+(m-p)*f}function p_(e,t,n,r=1){let i=new Set([t,n]);for(let e=t;e<n;e+=.03)i.add(+e.toFixed(4));for(let r of e.seams)for(let e of[-.02,-.008,0,.008,.02])r+e>t&&r+e<n&&i.add(+(r+e).toFixed(4));return[...i].sort((e,t)=>e-t).map(t=>{let n=0;for(let r of e.seams)n=Math.max(n,Math.max(0,1-Math.abs(t-r)/.02)**2);return new R(f_(e.profile,t)*(1-.035*n)*r,t)})}function m_(e,t,n,r=28,i=0,a=Math.PI*2){e.add(new Na(t,r,i,a),n,0,0,0,{},[1,1,Hg])}function h_(e,t){return new G().absorb(e,new rn().makeTranslation(t,0,0))}function g_(e,t){let n=e.y-Qg,r=Math.cos(t),i=Math.sin(t);return q(e.x,n*r+e.z*i-.44499999999999995,-n*i+e.z*r)}function __(e,t,n,r){for(let[i,a,o,s,c=0,l]of r){let r=q(i*.085,Math.max(.74,n+.04),0),u=q(a,.19+c,o);l?(u_(e,r,q(...l),.092,.086,t.pants),u_(e,q(...l),u,.086,.08,t.pants)):u_(e,r,u,.092,.08,t.pants),e.cylinder(.09,.088,.17,t.boots,a,.165+c,o,{},16),t.fur&&e.cylinder(.098,.098,.04,t.fur,a,.252+c,o,{},16);let d=a+Math.sin(s)*.05,f=o+Math.cos(s)*.05;c_(e,t.boots,d,.052+c,f,.086,.068,.145,{ry:s}),c_(e,3221559,d,.026+c,f,.089,.028,.149,{ry:s});for(let n of[-1,1])for(let r=0;r<3;r++){let i=a+Math.sin(s)*.091,l=o+Math.cos(s)*.091;e.box(.083,.006,.009,t.fur??12161132,i,.123+c+.022*r,l,{ry:s,rz:n*.24})}t.spike&&(e.add(w_,t.spike,d,.04+c,f,{rx:Math.PI/2,ry:s},[.09,.15,.2]),e.add(w_,t.spike,d+Math.sin(s)*.03,.056+c,f+Math.cos(s)*.03,{ry:s},[.09,.073,.2]))}}function v_(e,t,n){let r=n.profile[0][0],i=t.snap??t.fur,a=(e,t)=>Hg*Math.sqrt(Math.max(0,f_(n.profile,t)**2-e*e)),o=p_(n,r,n.profile[n.profile.length-1][0]),s=[new R(.1,r+.012),new R(o[0].x-.016,r-.004)];n.yoke&&t.yoke?(m_(e,[...s,...o.filter(e=>e.y<=n.yoke)],t.jacket),m_(e,o.filter(e=>e.y>=n.yoke),t.yoke)):m_(e,[...s,...o],t.jacket),m_(e,p_(n,r+.01,1.3,1.016),t.trim,2,-.085,.17);for(let t=r+.09;t<1.28;t+=.155)c_(e,i,0,t,a(0,t)*1.016+.003,.011,.011,.005);for(let r of[1,-1])m_(e,p_(n,n.pockets[0],n.pockets[1],1.014),t.trim,3,r>0?.52:-.96,.44);for(let r of n.bands??[])m_(e,p_(n,r-.02,r+.02,1.012),t.band);return n.hood!==!1&&c_(e,t.yoke??t.jacket,0,1.262,-.128,.158,.082,.07,{rx:.42}),a}function y_(e,t,n,r=!0){if(t.scarf){if(c_(e,t.scarf,0,1.3210000000000002,.004,.174,.062,.144),c_(e,t.scarf,0,1.365,.016,.158,.051,.138),r){c_(e,t.scarf,.078,1.328,.118,.05,.044,.038),c_(e,t.scarf,.094,1.238,n(.094,1.238)+.004,.043,.098,.017,{rz:-.1,rx:-.26});for(let r=-3;r<=3;r++)e.cylinder(.0036,.0044,.054-Math.abs(r)*.003,t.scarf,.085+r*.009,1.131,n(.094,1.16)+.019,{rz:-.1+r*.034},5)}return}let i=[[1.29,.118],[1.32,.142],[1.36,.156],[1.382,.158]].map(([e,t])=>new R(t,e));e.add(new Na([...i,new R(.14,1.389),new R(.12,1.353)],24),t.yoke??t.jacket,0,0,.012,{},[1,1,.95]),e.box(.014,.085,.008,t.snap??t.fur,0,1.337,.156,{rx:-.2})}function b_(e,t,n){let r=-n(0,1);e.add(new ah(.28,.365,.16,2,.056),t.pack,0,1,r-.048),e.add(new ah(.283,.118,.172,2,.052),t.flap,0,1.134,r-.06),e.add(new ah(.225,.15,.063,2,.029),t.flap,0,.944,r-.129),e.box(.185,.009,.011,t.pack,0,.976,r-.16),e.box(.012,.037,.008,Kg,-.071,.961,r-.169,{rz:.18});for(let i of[1,-1]){e.box(.023,.12,.012,t.pack,i*.077,1.104,r-.146),e.box(.032,.031,.016,Kg,i*.077,1.081,r-.153),e.box(.018,.014,.008,t.pack,i*.077,1.081,r-.162);let a=q(i*.125,1.326,-.02);d_(e,q(i*.112,1.15,r-.015),a,.04,.012,t.pack),d_(e,a,q(i*.172,1.08,n(.172,1.08)+.004),.04,.012,t.pack),c_(e,t.pack,a.x,a.y-.004,a.z,.021,.01,.022)}}function x_(e,t,n,r){let i=new G,a=q(t*Zg,0,0);u_(i,a,n,.078,.066,e.yoke??e.jacket),u_(i,n,r,.064,.05,e.jacket);let o=r.clone().lerp(n,.1),s=r.clone().add(r.clone().sub(n).setLength(.03));i.cylinder(.055,.055,.036,e.cuff,o.x,o.y,o.z,l_(n,r),14),c_(i,e.mitten,s.x,s.y,s.z,.051,.055,.053),c_(i,e.mitten,s.x-t*.035,s.y+.016,s.z+.025,.023,.032,.026);let c=n.clone().lerp(a,.56);return i.cylinder(.075,.075,.014,e.band??e.trim,c.x,c.y,c.z,l_(n,a),14),h_(i,-t*Zg)}function S_(e,t,n,r=.011){for(let i=1;i<t.length;i++)u_(e,t[i-1],t[i],r,r,n)}function C_(e,t=.53){let n=Vg[e.coat],r=new G,i=new G,a=new G,o=.07;__(r,e,n.profile[0][0],[[1,.128,.03,.22],[-1,-.122,-.02,-.16]]),y_(i,e,v_(i,e,n));for(let[t,n]of[[1,0],[.955,.014],[1.04,-.013]])i.add(w_,e.rope,-.038+n*.72,1.105-n*.69,0,{rx:-.767,ry:-Math.PI/2},[.205*t,.287*t,1]);i.box(.13,.17,.075,e.pouch,.205,.83,.05,{ry:.5}),i.box(.132,.03,.077,e.trim,.205,.9,.05,{ry:.5});let s={r:q(-.1,1,.3),l:q(.08,1.08,.36)},c=x_(e,-1,g_(q(-.27,1.02,.1),o),g_(s.r,o)),l=x_(e,1,g_(q(.26,1.03,.12),o),g_(s.l,o)),u=1.105,d=q(-.44,.27,.3);a.cylinder(.026,.03,.36,Gg,d.x,.18,d.z,{},10),c_(a,Gg,d.x,.37,d.z,.04,.022,.04);for(let t of[.24,.265,.29])a.add(w_,e.rope,d.x,t,d.z,{rx:Math.PI/2},[.04,.04,.2]);S_(a,[d.clone().add(q(.03,0,0)),s.r,s.l,q(.1,u,t+.03),q(.1,u,t+.21),q(.1,.985,t+.25),q(.1,-4.2,t+.27)],e.rope);let f=q(.52,.03,t-.1),p=q(.55,1.3,t+.045);u_(a,f,p,.008,.008,Kg),u_(a,p.clone().lerp(f,.16),p,.014,.014,12732476);for(let e of[1,-1])a.box(.006,.07,.014,Kg,f.x+e*.012,.055,f.z,{rz:e*.25});return{legs:r,torso:i,armL:l,armR:c,props:a,lean:o}}var w_=new La(1,.07,6,22);function T_(e,t=.63){let n=Vg[e.coat],r=new G,i=new G,a=new G;__(r,e,n.profile[0][0],[[1,.142,.01,.3],[-1,-.138,-.01,-.26]]),y_(i,e,v_(i,e,n),!1);let o=x_(e,-1,g_(q(-.285,1.03,-.03),0),g_(q(-.262,.83,.07),0)),s=x_(e,1,g_(q(.36,1.06,-.07),0),g_(q(.245,.9,.035),0)),c=-(t-.21),l=.86,u=(e,t,n)=>{let r=new G;r.box(.46,.3,.34,qg,0,.175,0),r.box(.462,.05,.342,14272414,0,.3,0),n?c_(r,Jg,.01,.475,0,.215,.17,.16,{rz:.06}):(r.box(.42,.27,.32,12884582,.01,.46,0,{ry:.14}),r.box(.422,.045,.322,14272414,.01,.575,0,{ry:.14}));for(let e of[-.11,.12])r.box(.016,.61,.37,Yg,e,.325,0);r.box(.5,.61,.016,Yg,0,.325,.01),a.absorb(r,new rn().compose(q(e,.025,c),new Nt().setFromEuler(new mn(0,t,0)),q(1,1,1)))};u(l,.16,!1),u(-.86,-.12,!0);let d=.672;a.add(s_,Ug,0,d,c,{rz:.012},[1.06,.017,.034]);for(let e of[-.5,0,.5])a.box(.012,.036,.07,Wg,e,d+e*.012,c);for(let e of[1,-1])a.add(w_,Yg,e*l,.642,c,{ry:Math.PI/2},[.07,.075,.2]),a.add(w_,Yg,e*.89,.637,c,{ry:Math.PI/2+.3},[.07,.08,.2]);return{legs:r,torso:i,armL:s,armR:o,props:a,lean:0}}var E_=e=>[q(e*.285,-.235,-.05),q(e*.16,-.4049999999999999,.13)];function D_(e){let t=Vg[e.coat],n=new G,r=new G,i=new G;return __(n,e,t.profile[0][0],[[1,.118,0,.2],[-1,-.112,.04,-.28]]),y_(r,e,v_(r,e,t)),{legs:n,torso:r,armL:x_(e,1,q(.27,.13,.2),q(.33,.37,.4)),armR:x_(e,-1,...E_(-1)),props:i,lean:0}}function O_(e){let t=Vg[e.coat],n=new G,r=new G,i=new G;__(n,e,t.profile[0][0],[[1,.125,.03,.3],[-1,-.118,-.01,-.18]]);let a=v_(r,e,t);return y_(r,e,a),b_(r,e,a),{legs:n,torso:r,armL:x_(e,1,...E_(1)),armR:x_(e,-1,...E_(-1)),props:i,lean:0}}function k_(){let e=new ta(1,20);e.rotateX(-Math.PI/2);let t=e.getAttribute(`position`).clone();for(let e=0;e<t.count;e++){let n=e===0?0:1;t.setXYZ(e,.62+.38*n,.68+.32*n,.82+.18*n)}return e.setAttribute(`color`,t),new H(e,new fi({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,blending:5,blendSrc:200,blendDst:202,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}))}function A_(e){let t=Vg[e.coat],n=new G,r=new G,i=new G;__(n,e,t.profile[0][0],[[1,.125,.06,.22],[-1,-.118,-.05,-.18]]),y_(r,e,v_(r,e,t));let a=q(.14,-.34,.34),o=q(-.1,-.22,.26),s=x_(e,1,q(.24,-.2,.16),a),c=x_(e,-1,q(-.22,-.14,.12),o),l=q(o.x-Zg,o.y+.18,o.z-.04),u=q(a.x-Zg+.08,a.y-.62,a.z+.28);return u_(s,l,u,.017,.017,9397826),s.box(.24,.22,.025,8160913,u.x,u.y-.06,u.z+.04,{rx:-.35}),{legs:n,torso:r,armL:s,armR:c,props:i,lean:.22}}function j_(e){let t=Vg[e.coat],n=new G,r=new G,i=new G;__(n,e,t.profile[0][0],[[1,.118,.03,.18],[-1,-.115,-.02,-.15]]),y_(r,e,v_(r,e,t));let a=x_(e,1,q(.25,-.24,.1),q(.055,-.2,.28)),o=x_(e,-1,q(-.25,-.24,.1),q(-.055,-.2,.28));return a.cylinder(.042,.036,.11,e.cup,-.208,-.19,.28,{},14),a.cylinder(.044,.044,.014,15919832,-.208,-.135,.28,{},14),{legs:n,torso:r,armL:a,armR:o,props:i,lean:0}}function M_(e,t){let n=e.cloth,r=Th(t.torso),i=Th(t.armL),a=Th(t.armR);r.geometry.translate(0,-.82,0),i.position.set(Zg,.44499999999999995,0),a.position.set(-.208,.44499999999999995,0);let o=(t.strides??[t.legs]).map(Th);if(t.strides)for(let e of o)e.geometry.translate(0,-.82,0),e.position.y=Qg;return{torso:r,armL:i,armR:a,legs:o,prop:t.props.empty?null:t.props.toMesh(n),hip:Qg,eyesAt:.6770000000000002,lean:t.lean}}function N_(e,t,n,r=t===`sitter`){let i=new Mn,a=new Mn,o=new Mn,s=n?M_(e,n):zg(t,r),{torso:c,armL:l,armR:u,legs:d,hip:f,eyesAt:p}=s,{head:m,blinkEyes:h}=ag(t);o.position.y=f,o.rotation.x=s.lean,m.position.set(0,p,.0143),o.add(c,l,u,m),a.add(...d,o),i.add(a),s.prop&&i.add(s.prop),i.traverse(e=>e.castShadow=e.receiveShadow=e.isMesh);let g=k_(),[_,v,y=.01,b=.033,x=.02]=r?[.49,.57,0,.036,.14]:[.36,.3];g.position.set(y,b,x),g.scale.set(_,1,v),g.renderOrder=1,i.add(g);let S=(t===`hiker`&&!n?[{on:`head`,at:[-.002,.101,.193],size:.19,full:.76},{on:`ground`,at:[.12,.057,.44],size:.96,full:.32}]:[]).map(({on:e,at:t,size:n,full:r})=>{let a={map:F_(),blending:2,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1},o=e===`head`?new ai(new Gr(a)):new H(I_,new fi(a));return o.position.set(...t),o.scale.setScalar(e===`head`?n/m.scale.x:n),o.userData.full=r,(e===`head`?m:i).add(o),o});return{...s,figure:i,person:a,upper:o,head:m,blinkEyes:h,shoulderAt:l.position.y,shade:g,lamps:S}}var P_=null,F_=()=>P_??=rf([[0,255,248,232,1],[.22,255,236,196,.42],[1,255,226,170,0]]),I_=new Fa(1,1).rotateX(-Math.PI/2),L_={armL:2.15},R_={tourist:{rooms:[[0,0,.72]],puff:[.006,1.7],cycle:$g,idle(e){let t=e%$g;return t<5.3?{armL:1,armR:1,nod:.14,turn:-.31,rise:-.035}:t<e_?{armL:1,armR:2/3,nod:.47,turn:-.29,rise:-.1}:{armL:1,armR:0,nod:t_,turn:.085,rise:.025}},greet:{tilt:-.035},quiet:{armL:1,nod:t_}},roper:{build:C_,rooms:[[0,.05,.62],[-.44,.3,.2]],puff:[.006,1.7],cycle:13,idle(e){let t=e%13;return t<7.5?{armL:.06*Math.sin(e*2.2),armR:-.06*Math.sin(e*2.2),nod:.3}:t<10?{nod:-.08,turn:.35}:{nod:.46}},greet:{}},porter:{build:T_,rooms:[[0,0,.5],[.86,-.42,.42],[-.86,-.42,.42],[.43,-.42,.3],[-.43,-.42,.3]],puff:[.013,2.5],cycle:60,idle:e=>({turn:.5*Math.sin(e*.23),nod:.04*Math.sin(e*.31)}),greet:{}},shooter:{rooms:[[.01,.16,.74]],puff:[.005,1.5],cycle:14,idle:e=>e%14<8?{armL:1,armR:1,nod:.035,rise:-.055}:{nod:.16},greet:{}},hiker:{rooms:[[.03,.16,.75]],puff:[.008,2],cycle:15,idle:e=>e%15<8?{armR:.1*Math.sin(e*2.25),nod:.58,turn:-.19}:{nod:-.06,turn:.24},greet:{tilt:-.04}},pointer:{build:D_,rooms:[[.12,.18,.78]],puff:[.006,1.7],cycle:13,idle(e){let t=e%13;return t<4.5?{nod:-.05}:t<9.5?{...L_,turn:-.62,nod:.03*Math.sin(e*6)}:L_},greet:L_},watcher:{build:O_,rooms:[[0,.05,.62]],puff:[.006,1.6],cycle:13,idle(e){let t=e%13;return t<4.5?{nod:-.06}:t>5.5&&t<9.5?{turn:.6,nod:t>7&&t<7.5?.16:.02}:{}},greet:{}},sitter:{seated:!0,rooms:[[0,.1,.66]],puff:[.007,1.4],cycle:17,idle(e){let t=e%17;return t>11&&t<13.6?{armL:-.76,armR:-.76,nod:.17}:{nod:-.02}},greet:{tilt:-.22}},sweeper:{build:A_,rooms:[[0,.12,.72]],puff:[.01,2],cycle:12,idle(e){if(e%12<7){let t=Math.sin(e*2.4);return{armL:.16*t,armR:.12*t,nod:.22}}return{rise:.18,nod:-.04}},greet:{rise:.2}},drinker:{build:j_,rooms:[[0,.05,.65]],puff:[.006,1.6],cycle:15,idle(e){let t=e%15;return t>9.5&&t<12.2?{armL:-.42,armR:-.42,nod:-.1}:{nod:.02}},greet:{}}};function z_(e,t){let n=e.morphTargetInfluences,r=(1-t)*n.length;for(let e=0;e<n.length;e++)n[e]=Math.max(0,1-Math.abs(r-e))}function B_(e){if(e.who===`tourist`){let{armL:t,armR:n,nod:r,turn:i,rise:a}=e.pose;z_(e.armL,t),z_(e.armR,n);let o=e.reduced.matches?0:Math.sin((e.since-.38)*7.4)*Math.max(0,1-e.since/2.45);e.armL.rotation.z=(1-t)*(.15+o*.33);let s=.03*n+.24*i*(1-n);e.upper.rotation.set(e.lean-a,s,-.035*n+.045*(1-t),`YXZ`),e.head.rotation.set(r,i-s,-.12*(1-t)+.04*n,`YXZ`);return}e.who===`shooter`?(e.armR.morphTargetInfluences[0]=e.pose.armR,e.armL.morphTargetInfluences[0]=e.pose.armL):(e.armL.rotation.x=e.pose.armL,e.armR.rotation.x=e.pose.armR),e.upper.rotation.x=e.lean-e.pose.rise;let t=e.who===`sitter`?.095:e.who===`shooter`?.028:0;e.head.rotation.set(e.pose.nod,e.pose.turn,t)}function V_(e,t){let n=2642501;e.cylinder(.223,.236,.26,t.jacket,0,.728,0,{},16),e.ball(.173,t.scarf,0,1.34,.016,{sy:.39,sz:.97,rz:.08},!0),e.ball(.183,t.cuff,0,1.325,.021,{sy:.29,sz:1.02,rz:-.09},!0);let r=[[.239,.603],[.23,.862],[.223,1.025],[.21,1.23]].map(([e,t])=>new R(e,t));e.add(new Na(r,12,-.81,1.62),n,0,0,.017),e.cylinder(.231,.234,.033,1982777,0,.98,.017,{},20),e.box(.128,.064,.012,3630164,0,1.067,.236);let i=(t,n,r,i,a)=>{let o=t.clone().lerp(n,.5);e.cylinder(i,r,t.distanceTo(n),a,o.x,o.y,o.z,l_(t,n),12)};for(let r of[-1,1]){let a=r>0;d_(e,q(r*.117,1.219,.192),q(r*.134,1.315,.112),.029,.016,n),e.cylinder(.009,.009,.009,16762999,r*.116,1.204,.198,{rx:Math.PI/2,ry:r*.55},8),e.ball(.01,12819039,r*.014,1.147+r*.007,.234,{sy:2.08,sz:.39,rz:-r*.65});let o=q(r*.16,1.23,0),s=a?q(.304,1.038,.203):q(-.249,.99,.169),c=a?q(.437,.971,.494):q(-.173,.952,.439),l=a?q(.474,.984,.547):q(-.155,.929,.504);e.ball(.077,t.jacket,o.x,o.y,o.z),i(o,s,.077,.073,t.jacket),e.ball(.073,t.jacket,s.x,s.y,s.z);let u=s.clone().lerp(c,.81);i(s,u,.073,.062,t.jacket),i(u,c,.066,.059,t.trim),e.ball(.056,t.mitten,l.x,l.y,l.z,{sy:.68,sz:1.43,ry:a?.54:.25,rz:a?.38:0}),e.ball(.023,t.mitten,l.x-r*.04,l.y+.027,l.z+.032,{sy:.92,sz:1.58})}}function H_(e,t){let n=[Bg.porter,Bg.rose,Bg.drinker,Bg.hiker,Bg.ivory][e],r=new G;if(r.cylinder(.19,.225,.44,n.jacket,0,1.07,0,{},16),r.ball(.208,n.jacket,0,1.24,0,{sy:.56}),e===2)V_(r,n);else{r.cylinder(.16,.19,.118,n.scarf??n.trim,0,1.344,0,{},20),r.box(.29,.3,.029,[7880753,3887429,2508865,7748405,3295331][e],0,1.08,.215),r.box(.096,.04,.01,16770726,.07,1.17,.235);for(let e of[-1,1]){let t=q(e*.255,1,.11);u_(r,q(e*.16,1.23,0),t,.079,.069,n.jacket),u_(r,t,q(e*.15,.975,.34),.069,.05,n.jacket),r.ball(.056,n.mitten,e*.133,.976,.372)}}let{head:i,blinkEyes:a}=ag(`host${e}`),o=new Mn;return i.position.set(0,1.516,.014),o.add(r.toMesh(t),i),{figure:o,head:i,blinkEyes:a,time:.5+e*.73}}function U_(e){return N_(e,`tourist`)}function W_(e,t=!0){let n=N_(e,`tourist`,null,!0);return n.showMitten(t),n}function G_(e){let t=new G,n=new G,r=q(0,-1,0),i=q(0,-.288,0);u_(t,q(0,0,0),i,.078,.069,e.yoke),t.cylinder(.075,.075,.013,e.trim,0,-.121,0,{},14),n.cylinder(.063,.049,.206,e.jacket,0,-.103,0,{},14),n.cylinder(.055,.055,.043,e.cuff,0,-.203,0,{},14),c_(n,e.mitten,0,-.253,0,.056,.066,.053),c_(n,e.mitten,-.035,-.25,.024,.027,.042,.028);let a=Th(n);a.name=`扶杯的前臂`,a.position.copy(i),a.castShadow=a.receiveShadow=!0;let o=new z;function s(e,t,n){let i=Math.sin(Math.PI*t);o.set(.092+.066*t+.029*i,-.24+.043*t,.01-.17*t),e.quaternion.setFromUnitVectors(r,o.normalize()),e.rotateX(n*(1-t)),o.set(-.046*t+.075*i,-.2+.159*t-.068*i,.13-.35*t),a.quaternion.copy(e.quaternion).invert(),o.applyQuaternion(a.quaternion).normalize(),a.quaternion.setFromUnitVectors(r,o)}return{upper:t,forearm:a,bend:s}}function K_(e,t){let n=Bg[t],r=O_(n);r.strides=[1,-1].map(e=>{let t=new G;return __(t,n,Vg[n.coat].profile[0][0],[[e,.116*e,0,.13*e]]),t});let i=t===`shell`&&G_(n);r.armL=i?i.upper:x_(n,1,q(.3,-.24,.01),q(.3,-.44,.13)),r.armR=x_(n,-1,q(-.29,-.24,.02),q(-.27,-.38,.22));let a={shell:`watcher`,ivory:`pointer`,hiker:`hiker`}[t],o=N_(e,a,r);return i&&o.armL.add(i.forearm),o.stride=(e,t=1,n=0)=>{let r=Math.sin(e)*t,a=Math.cos(e)*t;o.legs.forEach((e,t)=>{let n=t?-1:1;e.rotation.x=n*r*.35,e.position.y=Qg-Qg*(1-Math.cos(e.rotation.x))+Math.max(0,n*a)*.095}),o.upper.position.y=Qg-Math.abs(r)*.027,i?i.bend(o.armL,n,-r*.46):o.armL.rotation.x=-r*.46,o.armR.rotation.x=r*.46},o}function q_(e,t,n,r=!1){let i=new G,a=t?.3:0;if(r)return i.cylinder(.135,.1,.7-a,e.pants,0,(.7-a)/2,0,{},5),i.cylinder(.236,.25,.76,e.jacket,0,.955-a,0,{},6),i.cylinder(t?.24:.155,t?.25:.178,t?.47:.35,e.hat,0,1.49-a,0,{},6),i.toMesh(n.cloth);for(let t of[-1,1])i.cylinder(.09,.08,.74-a,e.pants,t*.1,(.74-a)/2,0),i.ball(.1,e.jacket,t*.21,1-a,0,{sy:2.8});if(i.cylinder(.19,.24,.81,e.jacket,0,.91-a,0),t){i.ball(.285,e.hat,0,1.18,-.045);for(let t of[-1,1])i.ball(.081,e.hat,.179*t,1.43,-.025)}return i.ball(t?.224:.165,15252892,0,1.47-a,t?.065:0),t||i.ball(.2,e.hat,0,1.58,0,{sy:.7}),i.cylinder(.2,.22,.13,e.scarf??e.trim,0,1.33-a,0),e===Bg.red&&i.ball(.052,e.hat,-.04,1.719,-.055),e===Bg.shooter&&i.box(.2,.125,.14,2434870,0,.958,.254),e===Bg.hiker&&i.cylinder(.012,.008,1.12,3683397,.409,.56,.19,{rz:.08},5),e.pack&&i.box(.25,.32,.145,e.pack,0,1.04-a,-.18),i.toMesh(n.cloth)}function J_(e,t){let n=new Mn,r=wu(),i=[],a=[],o=rf([[0,247,251,255,.92],[.52,241,244,255,.34],[1,218,235,255,0]]);Xg.forEach((s,c)=>{let l=R_[s.who],u,d;if(s.stop!==void 0){let e=W[s.stop],t=([t,n])=>(Du(e.route,e.deskS+t,r),{x:r.cx+r.tz*n,y:r.y,z:r.cz-r.tx*n}),n=t(s.look);u=t(s.at),d=Math.atan2(n.x-u.x,n.z-u.z)}else if(s.cap!==void 0){Du(0,bu[0].length,r);let e=s.cap*Math.PI/180,t=e+(s.turn??0)*Math.PI/180,n=r.w-s.inset;u={x:r.cx+(r.tx*Math.cos(e)+r.tz*Math.sin(e))*n,y:r.y,z:r.cz+(r.tz*Math.cos(e)-r.tx*Math.sin(e))*n},d=Math.atan2(r.tx*Math.cos(t)+r.tz*Math.sin(t),r.tz*Math.cos(t)-r.tx*Math.sin(t))}else{Du(0,s.s,r);let e=s.side*(r.w-s.inset),t=s.turn*Math.PI/180;u={x:r.cx+r.tz*e,y:r.y,z:r.cz-r.tx*e},d=Math.atan2(r.tx*Math.cos(t)+r.tz*Math.sin(t),r.tz*Math.cos(t)-r.tx*Math.sin(t))}let f=N_(e,s.who,l.build?.(Bg[s.outfit]),l.seated);f.figure.position.set(u.x,u.y-.025,u.z),f.figure.rotation.y=d;let[p,m]=[!1,!0].map(t=>{let n=q_(Bg[s.outfit],l.seated,e,t);return n.position.copy(f.figure.position),n.rotation.y=d,n.visible=!1,n});n.add(f.figure,p,m);let h=Math.sin(d),g=Math.cos(d);for(let[e,t,n]of l.rooms)i.push({x:u.x+e*g+t*h,z:u.z-e*h+t*g,r:n});let _={s:s.cap===void 0?r.s:null,...f,middle:p,far:m,kind:l,reduced:t,who:s.who,name:s.name,sub:s.sub,lines:s.lines,x:u.x,y:u.y,z:u.z,facing:d,clock:s.clock??c*3.7,blink:2+c*1.3,pose:{armL:0,armR:0,rise:0,turn:0,nod:0},welcoming:0,attend:0,since:0,rest:0};_.vapor=new ai(new Gr({map:o,transparent:!0,depthWrite:!1,fog:!1,opacity:0})),_.head.add(_.vapor),Object.assign(_.pose,t.matches?l.quiet??l.greet:l.idle(_.clock)),B_(_),a.push(_)});let s={armL:3.2,armR:3.2,rise:2.4,turn:4,nod:7};return{group:n,obstacles:i,actors:a,nearest(e,t=4.2){let n=null,r=t;for(let t of a){if(!t.lines)continue;let i=Math.hypot(e.x-t.x,e.z-t.z);i<r&&Math.abs(e.y-1.62-t.y)<3&&(r=i,n=t)}return n},update(e,n,r=1,i=1,o=-1){for(let c of a){let a=n.x-c.x,l=n.z-c.z,u=Math.hypot(a,l),d=u<32*i+(c.figure.visible?3:0);if(c.figure.visible=d,c.middle.visible=!d&&u<68*i+(c.middle.visible?4:0),c.far.visible=!d&&!c.middle.visible&&u<130*i,!d)continue;for(let e of c.lamps)e.material.opacity=e.userData.full*(.22+.78*r);if(!(e>0))continue;c.clock+=e;let f=c.clock,[p,m]=c.kind.puff,h=(f*m+.6)%(2*Math.PI)/2.7;c.vapor.visible=!t.matches&&u<7&&h<1,c.vapor.visible&&(c.vapor.position.set(.04*h,-.057+.095*h*h,.142+h*.235),c.vapor.scale.set(.087+h*.36,.05+h*.225,1),c.vapor.material.opacity=.39*Math.sin(h*Math.PI)*(1-u/7));let g=t.matches?1:1+p*Math.sin(f*m);c.torso.scale.y=g,c.armL.position.y=c.armR.position.y=c.shoulderAt*g,c.head.position.y=c.eyesAt*g;let _=t.matches||c.kind.seated;c.person.rotation.z=_?0:(c.who===`hiker`?.004:.012)*Math.sin(f*.55),c.person.rotation.x=_?0:.006*Math.sin(f*.37+1);let v=Math.atan2(a,l)-c.facing,y=Math.atan2(Math.sin(v),Math.cos(v)),b=u<n_&&u>.3&&Math.abs(n.y-1.62-c.y)<3&&Math.abs(y)<o_;c.welcoming=Math.max(0,c.welcoming-e);let x=c.talking||(c.posing||c.welcoming>0)&&u<11,S=c.kind.seated?c.upper:c.person,C=c.kind.seated?1.08:Math.PI,w=(x&&![`sweeper`,`roper`].includes(c.who)?L.clamp(y-L.clamp(y,-.48,.48),-C,C):0)-S.rotation.y;S.rotation.y+=Math.atan2(Math.sin(w),Math.cos(w))*(t.matches?1:1-Math.exp(-6*e)),x&&(c.attend=2),c.rest-=e,b&&c.attend<=0&&c.rest<=0&&(c.attend=r_,c.since=0),!b&&c.attend>.5&&(c.attend=.5);let T;if(c.attend>0){c.attend-=e,c.since+=e,c.attend<=0&&(c.rest=i_);let n=y-S.rotation.y,r=!t.matches&&c.since>.8&&c.since<1.15?.2:.02;T={...c.kind.greet,turn:L.clamp(Math.atan2(Math.sin(n),Math.cos(n)),-1.05,a_),nod:r+(c.kind.greet.tilt??0)},c.who===`tourist`&&!c.posing&&(T.armL=t.matches||c.since<.28||c.since>2.35?1:0),c.posing&&c.who===`shooter`&&(T.nod=-.035)}else T=o>=0&&o<22&&c.who===`pointer`?{nod:-.12}:o>=0&&o<22&&c.who===`watcher`?{nod:-.09,turn:o<5?.5:.06}:o>=0&&o<22&&c.who===`sitter`?{nod:-.14,turn:-.16}:t.matches?c.kind.quiet??c.kind.greet:c.kind.idle(f);for(let n in s)c.pose[n]+=((T[n]??0)-c.pose[n])*(t.matches?1:1-Math.exp(-s[n]*e));B_(c),c.blink-=e,c.blink<-.13&&(c.blink=2.6+f*7.3%3),c.blinkEyes(!t.matches&&!c.posing&&c.blink<0)}}}}function Y_(e,t,n,r,i,a,o=!1){let s=new Na(i.map(([e,t])=>new R(e,t)),a).translate(t,n,r),{position:c,normal:l,uv:u}=s.attributes,d=[],f=new B;for(let e=0;e<c.count;e++){let t=Math.round(u.getY(e)*(i.length-1));if(f.set(i[t][2]),o){let t=l.getX(e),n=l.getY(e),r=(Math.exp(-95*(t+.56)**2)+.62*Math.exp(-50*(t-.84)**2))*Math.max(0,n+.55);f.r+=.46*r,f.g+=.3*r,f.b+=.11*r}f.toArray(d,e*3)}e.raw({position:c.array,normal:l.array,color:d,index:s.index.array})}function X_(e,t,n,r,i,a,o,s=o){let c=new Ra(new ma(i.map(e=>new z(...e))),i.length*2,o,8);if(s!==o){let{position:e,normal:t,uv:n}=c.attributes,r=new z,i=new z;for(let a=0;a<e.count;a++){let c=(s-o)*Math.sin(n.getX(a)*Math.PI/2);r.fromBufferAttribute(e,a).addScaledVector(i.fromBufferAttribute(t,a),c),e.setXYZ(a,r.x,r.y,r.z)}c.computeVertexNormals()}e.add(c,a,t,n,r)}function Z_(e,t,n,r){let i=3420471,a=15311954;for(let i of[-1,1])e.box(.05,.03,.29,2498080,t+i*.135,n+.015,r);e.box(.344,.139,.317,i,t,n+.095,r);for(let i of[.032,.168])e.box(.37,.017,.344,5325636,t,n+i,r);e.box(.247,.096,.019,8609860,t,n+.096,r+.161),e.box(.228,.077,.02,1842210,t,n+.096,r+.164);for(let i=-2;i<=2;i++)e.box(.031,.051-.006*Math.abs(i),.004,i%2?16747060:16759908,t+i*.042,n+.095,r+.175);e.cylinder(.156,.159,.023,2695977,t,n+.188,r,{},16),Y_(e,t,n,r,[[.118,.198,3744806],[.149,.218,5778969],[.16,.242,8864030],[.16,.285,11952689],[.161,.303,13137208],[.16,.31,14586450],[.16,.314,11820333],[.157,.333,13990710],[.142,.369,15374922],[.113,.393,10901026],[.086,.399,7419928],[.086,.411,6500376],[.094,.414,a],[.09,.421,a],[.062,.435,11952421],[0,.441,7943705]],24,!0),e.cylinder(.022,.016,.026,i,t,n+.451,r),e.cylinder(.025,.023,.006,a,t,n+.465,r),X_(e,t,n,r,[[.12,.27,0],[.19,.303,0],[.231,.378,0],[.275,.418,0],[.29,.45,0]],12742708,.048,.016),e.cylinder(.045,.048,.024,10243612,t+.151,n+.281,r,{rz:-1.23},12),e.cylinder(.021,.018,.01,a,t+.29,n+.45,r,{rz:-.36}),e.cylinder(.014,.014,.002,4268830,t+.292,n+.455,r,{rz:-.36});for(let i of[-1,1])e.cylinder(.024,.023,.02,8402449,t+i*.144,n+.354,r,{rz:Math.PI/2}),e.cylinder(.012,.017,.018,a,t+i*.146,n+.371,r);X_(e,t,n,r,[[-.145,.365,0],[-.144,.48,0],[-.097,.555,0],[0,.579,0],[.097,.555,0],[.144,.48,0],[.145,.365,0]],i,.01),X_(e,t,n,r,[[-.088,.559,0],[0,.579,0],[.088,.559,0]],6566942,.018);for(let i of[-1,1])e.cylinder(.019,.019,.013,a,t+i*.081,n+.562,r,{rz:1.57-i*.4});return[t+.292,n+.456,r]}function Q_(e,t,n){let r=Z_(e,-1.233,n,-.325),i=5253147;e.box(.43,.024,.352,i,-.779,n+.012,-.289);for(let t of[-1,1])e.box(.43,.01,.014,7355689,-.779,n+.029,-.289+t*.169);for(let t=-4;t<=4;t++)e.box(.408,.005,.033,10511676,-.779,n+.026,-.289+t*.036);let a=-.833,o=n+.029,s=-.296;Y_(e,a,o,s,[[.091,2e-4,10511676],[.052,6e-4,i],[0,.001,i]],12),Y_(e,a,o,s,[[.047,0,4595996],[.052,.009,8205858],[.079,.028,8664862],[.083,.057,12082228],[.058,.09,11425582],[.043,.093,i],[.047,.1,13203261],[0,.114,9977884]],16),e.cylinder(.014,.009,.02,i,a,o+.121,s),X_(e,a,o,s,[[-.065,.076,0],[-.114,.076,0],[-.115,.032,0],[-.068,.024,0]],8929058,.009),X_(e,a,o,s,[[.065,.043,0],[.101,.063,0],[.12,.095,0],[.135,.103,0]],10110502,.021,.009);let c=16775910,l=2319208;for(let[t,n]of[[-.64,-.366],[-.669,-.214]])Y_(e,t,o,n,[[.058,2e-4,10511676],[.045,.001,i],[.045,.006,l],[.044,.009,c],[.034,.044,15133661],[.022,.052,8890273],[.021,.059,14805978],[0,.057,c]],10);let u=.495,d=-.146;Y_(e,u,n,d,[[.077,4e-4,10122066],[.036,.001,6305830],[.035,.003,4022874],[.036,.013,l],[.049,.021,10207676],[.058,.055,c],[.06,.076,c],[.061,.079,l],[.061,.083,l],[.056,.083,c],[.053,.055,14081481],[.039,.024,11517359],[0,.019,10663075]],20);let f=new G;f.card(.312,.085,t.bookmark,.584,n+.002,-.121,{rx:-Math.PI/2,ry:-.235});let p=[u,n+.069,d];return f.add(new ta(.056,20),16777215,...p,{rx:-Math.PI/2},[1,1,1],t.brew),{spout:r,cup:p,gift:f}}function $_(e,t,n){let r=e.createRadialGradient(t*.54,n*.39,3,t/2,n/2,t*.5);r.addColorStop(0,`#f5f7ba`),r.addColorStop(.8,`#d3db80`),r.addColorStop(1,`#a2a34f`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#687c33`;for(let[t,n,r]of[[32,46,-.55],[53,44,.8],[56,66,-.25]])e.beginPath(),e.ellipse(t,n,12,3,r,0,Math.PI*2),e.fill()}function ev(e,t,n,r){let i=matchMedia(`(prefers-reduced-motion: reduce)`),a=new qa({transparent:!0,depthWrite:!1,uniforms:{uNoise:{value:r},uTime:{value:0}},vertexShader:`
      attribute float phase;
      varying vec2 vUv;
      varying float vPhase;
      void main() {
        // 区分壶与茶杯的相位，避免两股热气同时左右摇晃。
        vPhase = phase;
        vUv = uv;
        vec4 p = modelViewMatrix[3] + modelViewMatrix[1] * position.y;
        p.x += position.x;
        gl_Position = projectionMatrix * p;
      }
    `,fragmentShader:`
      uniform sampler2D uNoise;
      uniform float uTime;
      varying vec2 vUv;
      varying float vPhase;
      void main() {
        float h = vUv.y;
        vec2 p = vec2(vUv.x * 0.26 + vPhase, h * 0.63 - uTime * 0.146);
        vec4 air = texture2D(uNoise, p);
        float drift = 0.41 * (air.r - 0.5) + 0.078 * sin(8.0 * h - uTime * 1.4 + 6.0 * vPhase);
        float x = vUv.x - 0.5 - h * drift;
        float width = mix(0.069, 0.115, vPhase * 2.0) + h * (0.16 + 0.14 * air.g);
        float soft = 1.0 - smoothstep(0.0, width, abs(x));
        float alpha = soft * (0.2 + air.a * 0.35) * smoothstep(0.0, 0.07, h) * (1.0 - smoothstep(0.16, 0.97, h));
        alpha *= 1.0 - smoothstep(0.42, 0.5, abs(vUv.x - 0.5));
        gl_FragColor = vec4(1.0, 0.98, 0.93, alpha);
      }
    `});function o(t,n,r,i){let o=new Fa(n,r).translate(0,r/2,0),s=new H(o,a);return o.setAttribute(`phase`,new V([i,i,i,i],1)),s.position.set(...t),e.add(s),s}let s=o(t.spout,.29,.49,0);s.name=`茶香`;let c=o(t.cup,.22,.235,.5);c.name=`杯口热气`;let l=t.gift.toMesh(n);return l.name=`毛峰茶签`,e.add(l),(t,n)=>{let r=!t||t.distanceToSquared(e.position)<256;l.visible=c.visible=r&&!n,s.visible=r,r&&(a.uniforms.uTime.value=i.matches?0:Zu.uTime.value)}}var tv=`"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "STSong", serif`,nv=`-apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,rv=15328474,iv=4672343,av=10132130,ov=8149571,sv=4863016,cv=10122066,lv=12098168,uv=12071978,dv=16117730,fv=14263361,pv=14697772,mv=.14,hv=1.03,gv=2.45;function _v(e){return(t,n,r)=>{t.fillStyle=`#4a3428`,t.fillRect(0,0,n,r),t.strokeStyle=`rgba(20, 10, 4, 0.4)`,t.lineWidth=2;for(let e of[.2,.42,.63,.85])t.beginPath(),t.moveTo(0,r*e),t.bezierCurveTo(n*.3,r*e-5,n*.65,r*e+6,n,r*e-2),t.stroke();t.strokeStyle=`#d9a441`,t.lineWidth=4,t.strokeRect(7,7,n-14,r-14),t.fillStyle=`#f3e3b8`,t.font=`bold ${Math.round(r*.62)}px ${tv}`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,n/2,r*.54,n-40)}}function vv(e,t){return(n,r,i)=>{n.fillStyle=`#6d4b36`,n.fillRect(0,0,r,i),n.fillStyle=`#26332e`,n.fillRect(10,10,r-20,i-20),n.textAlign=`center`,n.textBaseline=`middle`,n.fillStyle=`#f6d98a`,n.font=`bold 34px ${tv}`,n.fillText(e,r/2,44),n.strokeStyle=`rgba(246, 236, 214, 0.55)`,n.lineWidth=2,n.beginPath(),n.moveTo(34,70),n.lineTo(r-34,70),n.stroke(),n.fillStyle=`#f2ede2`,n.font=`28px ${tv}`,t.forEach((e,t)=>n.fillText(e,r/2,104+t*44,r-40))}}function yv(e,t,n){e.fillStyle=`#f3ead6`,e.fillRect(0,0,t,n),e.fillStyle=`#b8342a`,e.beginPath(),e.arc(t/2,n/2,t*.39,0,Math.PI*2),e.fill(),e.strokeStyle=`#f3ead6`,e.lineWidth=t*.02,e.beginPath(),e.arc(t/2,n/2,t*.335,0,Math.PI*2),e.stroke(),e.fillStyle=`#f3ead6`,e.font=`bold ${Math.round(t*.5)}px ${tv}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`章`,t/2,n*.53)}function bv(e,t,n=`#fff8e8`,r=nv){return(i,a,o)=>{i.fillStyle=t,i.fillRect(0,0,a,o),i.fillStyle=n,i.font=`bold ${Math.round(o*.56)}px ${r}`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,a/2,o*.54,a-12)}}var xv={sunrise(e,t,n){let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#5f86c8`),r.addColorStop(.6,`#ffc48a`),r.addColorStop(1,`#ffe2b0`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#fff6dc`,e.beginPath(),e.arc(t*.5,n*.62,n*.17,0,Math.PI*2),e.fill(),Sv(e,t,n,.66,`#8f9cc6`,5),Cv(e,t,n,.76)},peaks(e,t,n){e.fillStyle=`#b9c8dc`,e.fillRect(0,0,t,n),Sv(e,t,n,.42,`#9db0cb`,3),Sv(e,t,n,.56,`#7f96b8`,7),Sv(e,t,n,.7,`#5f789f`,11),Cv(e,t,n,.84)},pine(e,t,n){let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#8fb4e6`),r.addColorStop(1,`#e6eef8`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#8b8792`,e.beginPath(),e.moveTo(0,n),e.lineTo(0,n*.1),e.lineTo(t*.3,n*.24),e.lineTo(t*.36,n),e.fill(),e.strokeStyle=`#4d3a30`,e.lineWidth=n*.045,e.beginPath(),e.moveTo(t*.3,n*.82),e.quadraticCurveTo(t*.36,n*.5,t*.5,n*.42),e.stroke(),e.fillStyle=`#2f7a5c`;for(let[r,i,a]of[[.52,.36,.22],[.66,.46,.2],[.42,.28,.13]])e.beginPath(),e.ellipse(t*r,n*i,t*a,n*.07,0,0,Math.PI*2),e.fill();e.fillStyle=`#f7fbff`,e.fillRect(0,n*.84,t,n*.16)},rock(e,t,n){e.fillStyle=`#7fa6dc`,e.fillRect(0,0,t,n),e.fillStyle=`#e9f0fa`,e.beginPath(),e.ellipse(t*.5,n*.86,t*.42,n*.16,0,0,Math.PI*2),e.fill(),e.fillStyle=`#7c7684`,e.beginPath(),e.moveTo(t*.42,n*.76),e.quadraticCurveTo(t*.34,n*.4,t*.5,n*.14),e.quadraticCurveTo(t*.66,n*.42,t*.57,n*.76),e.fill(),e.fillStyle=`#f7fbff`,e.beginPath(),e.ellipse(t*.5,n*.2,t*.05,n*.05,0,0,Math.PI*2),e.fill()},night(e,t,n){e.fillStyle=`#1f3566`,e.fillRect(0,0,t,n),e.fillStyle=`#f4f8ff`;for(let r=0;r<26;r++)e.fillRect(r*73%t,r*41%(n*.7),2,2);Sv(e,t,n,.7,`#3e5488`,9),e.fillStyle=`#e8eefc`,e.fillRect(0,n*.86,t,n*.14),e.fillStyle=`#ffb060`,e.beginPath(),e.arc(t*.72,n*.72,n*.05,0,Math.PI*2),e.fill()},rime(e,t,n){e.fillStyle=`#6f9ad8`,e.fillRect(0,0,t,n),e.fillStyle=`#f2f6ff`,e.fillRect(0,n*.78,t,n*.22),e.strokeStyle=`#f7fbff`,e.lineCap=`round`;let r=(t,i,a,o,s)=>{if(o<n*.05)return;let c=t+Math.cos(a)*o,l=i-Math.sin(a)*o;e.lineWidth=s,e.beginPath(),e.moveTo(t,i),e.lineTo(c,l),e.stroke(),r(c,l,a+.5,o*.68,s*.7),r(c,l,a-.45,o*.7,s*.7)};r(t*.5,n*.82,Math.PI/2,n*.26,n*.05)}};function Sv(e,t,n,r,i,a){e.fillStyle=i,e.beginPath(),e.moveTo(0,n);for(let i=0;i<=8;i++){let o=Math.abs(Math.sin(a*12.9898+i*4.1))*.3;e.lineTo(t*i/8,n*(r-(i%2?o:o*.35)))}e.lineTo(t,n),e.fill()}function Cv(e,t,n,r){e.fillStyle=`#f7f4f0`,e.fillRect(0,n*r,t,n);for(let i=0;i<7;i++)e.beginPath(),e.arc(t*(i+.3)/6.4,n*r,n*(.06+i%3*.03),0,Math.PI*2),e.fill()}var wv=e=>(t,n,r)=>{t.fillStyle=`#fbf8f0`,t.fillRect(0,0,n,r),t.save(),t.translate(8,8),t.beginPath(),t.rect(0,0,n-16,r-16),t.clip(),xv[e](t,n-16,r-16),t.restore()};function Tv(e,t){e.fillStyle=t===1?`#134e49`:`#74372b`,e.fillRect(-300,-95,565,190),e.shadowColor=`transparent`,e.strokeStyle=`#dbc294`,e.lineWidth=2,e.strokeRect(-289,-84,542,168),e.fillStyle=`#f9eed3`,e.font=`bold 46px ${tv}`,e.fillText(t===1?`迎客松`:`黄山毛峰`,-27,-4),e.font=`28px ${tv}`,e.fillText(t===1?`玉屏楼 · 冬`:`鳌鱼峰 · 冬`,-26,47),e.beginPath(),e.arc(216,0,10,0,2*Math.PI),e.fill(),e.lineWidth=6,e.beginPath(),e.moveTo(216,0),e.quadraticCurveTo(325,-68,385,77),e.stroke(),e.translate(-270,-67),wv(t===1?`pine`:`peaks`)(e,211,134)}function Ev(e,t){let n=document.createElement(`canvas`);n.className=`souvenir`,n.width=900,n.height=340;let r=n.getContext(`2d`);if(n.setAttribute(`role`,`img`),n.setAttribute(`aria-label`,[`五站山路图`,`雪松书签`,`黄山毛峰茶签`,`飞来石徽章`,`日出明信片`][e]),e===0){let e=[82,265,450,642,815],i=[236,160,199,111,70];r.fillStyle=`#f5ecd6`,r.fillRect(0,0,900,340),Sv(r,900,340,.6,`#dde1d0`,3),Sv(r,900,340,.85,`#c6d5ca`,8),Cv(r,900,340,.94);for(let e of[300,600]){let t=r.createLinearGradient(e-28,0,e+32,0);t.addColorStop(0,`#684d2a00`),t.addColorStop(.46,`#684d2a17`),t.addColorStop(.5,`#ffffffe0`),t.addColorStop(1,`#ffffff00`),r.fillStyle=t,r.fillRect(e-28,0,60,340)}r.lineWidth=5,r.strokeStyle=`#ac362c`,r.lineCap=`round`,r.setLineDash([11,12]),r.beginPath(),r.moveTo(e[0],i[0]);for(let t=1;t<e.length;t++){let n=(e[t-1]+e[t])/2;r.bezierCurveTo(n,i[t-1],n,i[t],e[t],i[t])}r.stroke(),r.setLineDash([]),r.textAlign=`center`,r.font=`bold 37px ${tv}`;let a=W.reduce((e,n,r)=>Math.abs(n.s-t)<Math.abs(W[e].s-t)?r:e,0);return W.forEach((t,n)=>{let o=t.name.split(` · `).pop();r.fillStyle=n===a?`#ac362c`:`#fffaf0`,r.beginPath(),r.arc(e[n],i[n],n===a?16:10,0,2*Math.PI),r.fill(),r.stroke(),r.fillStyle=n===a?`#a02d21`:`#24473f`,r.fillText(o,e[n],i[n]+(n===1||n===3?-30:58))}),n.setAttribute(`aria-label`,`一线天、迎客松、鳌鱼峰、飞来石、光明顶。离${W[a].name}最近。`),n}return r.translate(450,170),r.rotate(e===3?.06:-.048),r.shadowColor=`#46372d33`,r.shadowBlur=16,r.shadowOffsetY=7,e===3?(r.fillStyle=`#b88742`,r.beginPath(),r.arc(0,0,149,0,Math.PI*2),r.fill(),r.shadowColor=`transparent`,r.beginPath(),r.arc(0,0,139,0,Math.PI*2),r.clip(),r.translate(-166,-140),wv(`rock`)(r,332,280)):e===4?(r.translate(-222,-139),wv(`sunrise`)(r,444,278)):Tv(r,e),n}function Dv(e,t,n){e.fillStyle=`#efe6d2`,e.fillRect(0,0,t,n);let r=[`#c8483a`,`#2f7a5c`,`#3d6fb3`,`#d9a441`,`#7a5aa6`,`#d8704a`,`#4a9aa8`,`#b8342a`,`#5d8a3c`,`#35518f`],i=Math.min(t/5,n/2)*.8;for(let a=0;a<10;a++){let o=t*(a%5+.5)/5,s=n*(Math.floor(a/5)+.5)/2;e.fillStyle=r[a],e.beginPath(),e.roundRect(o-i/2,s-i/2,i,i,i*.16),e.fill(),e.fillStyle=`rgba(255, 250, 235, 0.95)`,e.beginPath(),a%3==0?(e.moveTo(o-i*.32,s+i*.25),e.lineTo(o-i*.05,s-i*.25),e.lineTo(o+i*.1,s),e.lineTo(o+i*.2,s-i*.1),e.lineTo(o+i*.34,s+i*.25)):a%3==1?(e.ellipse(o,s-i*.12,i*.3,i*.1,0,0,Math.PI*2),e.ellipse(o+i*.08,s+i*.04,i*.22,i*.08,0,0,Math.PI*2),e.rect(o-i*.03,s,i*.06,i*.28)):e.arc(o,s,i*.2,0,Math.PI*2),e.fill()}}function Ov(e,t,n){e.clearRect(0,0,t,n),e.fillStyle=`#d9b98a`,e.fillRect(t*.44,n*.62,t*.12,n*.36),e.fillStyle=`#7fc8a0`;for(let[r,i]of[[.14,.2],[.3,.32],[.48,.42]])e.beginPath(),e.ellipse(t*.5,n*r,t*i,n*.12,0,0,Math.PI*2),e.fill();e.fillStyle=`#f4fbf6`,e.beginPath(),e.ellipse(t*.5,n*.09,t*.16,n*.04,0,0,Math.PI*2),e.fill()}var kv=[13125690,14263361,4165514,14715552,3494287,15787728,6130236,8018598],Av=(e,t,n,r)=>{for(let i=0;i<e;i++)r(e===1?(t+n)/2:t+(n-t)*i/(e-1),i)};function jv(e,t,n,r,i,a=0){t.card(.5,.625,n,r,.64,i,{rx:-.2,ry:a}),e.box(.54,.66,.03,sv,r-Math.sin(a)*.02,.64,i-Math.cos(a)*.02,{rx:-.2,ry:a}),e.box(.04,.6,.04,sv,r-Math.sin(a)*.2,.42000000000000004,i-Math.cos(a)*.2,{rx:.3,ry:a})}function Mv(e,t,n,r){e.cylinder(.05,.06,.035,sv,t,n+.018,r),e.ball(.062,13625077,t,n+.09,r,{},!0),e.cone(.03,.05,16777215,t,n+.07,r)}function Nv(e,t,n,r,i){e.cylinder(.042,.045,.24,i,t,n+.12,r),e.cylinder(.03,.04,.05,2894900,t,n+.265,r)}function Pv(e,t,n,r){let[i,a]=r.shelves,o=r.back+.2;Av(6,r.left+.12,r.right-.12,(t,n)=>{e.ball(.085,kv[n],t,i+.06,o,{sy:.85},!0),e.cylinder(.088,.088,.03,kv[(n+5)%8],t,i+.03,o,{},12),e.ball(.028,kv[(n+5)%8],t,i+.145,o)}),Av(4,r.left+.1,.1,(t,n)=>e.box(.15,.19,.07,n%2?14711354:uv,t,a+.1,o,{rx:-.12})),Nv(e,.45,a,o,4165514),Nv(e,.62,a,o,9082022),Nv(e,.79,a,o,uv),Av(3,r.left+.2,r.left+.9,(t,n)=>{e.cone(.16,.44,[15911244,5214168,14715552][n],t,1.9,-.75),e.ball(.05,[15911244,5214168,14715552][n],t,2.13,-.75)}),t.card(.3,.14,n.raincoat,r.left+.55,2.26,-.72);for(let t=0;t<3;t++)e.box(.2,.05,.15,t%2?14711354:2894900,r.right-.2,1.085+t*.05,-.3,{ry:t*.12});t.card(.22,.12,n.crampons,r.right-.2,1.12,-.12,{rx:-.25});let s=r.W/2+.38,c=.3;e.cylinder(.2,.16,.4,ov,s,.34,c,{},12);for(let t=0;t<7;t++){let n=t*.9;e.cylinder(.016,.018,1.3,12170346,s+Math.cos(n)*.07,.84,c+Math.sin(n)*.07,{rx:Math.sin(n)*.1,rz:Math.cos(n)*.1},6)}jv(e,t,n.menu,-r.W/2-.42,.42)}function Fv(e,t,n,r){let[i,a]=r.shelves,o=r.back+.2;t.card(1.3,.52,n.magnets,0,2.02,r.back+.06),e.box(1.36,.58,.03,sv,0,2.02,r.back+.04),Av(4,r.left+.15,-.25,t=>{e.box(.11,.03,.09,av,t,i+.015,o),e.cylinder(.01,.013,.13,sv,t,i+.09,o,{rz:.25},6),e.ball(.07,3111516,t+.02,i+.16,o,{sy:.3}),e.ball(.05,3111516,t-.04,i+.12,o,{sy:.3})}),Av(3,.15,r.right-.15,t=>Mv(e,t,i,o)),Av(4,r.left+.15,.3,(t,n)=>{e.box(.2,.04,.14,[7028522,fv,uv,3111516][n],t,a+.02,o),e.box(.2,.04,.14,[fv,7028522,3111516,uv][n],t,a+.06,o,{ry:.2})});let s=r.right-.3;e.cylinder(.075,.075,.13,14674672,s,a+.065,o,{},12);for(let t=0;t<6;t++){let n=t*1.05,r=.3;e.cylinder(.004,.004,.2,16117730,s+Math.cos(n)*.03,a+.17,o+Math.sin(n)*.03,{rz:-Math.cos(n)*r,rx:Math.sin(n)*r},5),e.ball(.03,kv[t],s+Math.cos(n)*.06,a+.265,o+Math.sin(n)*.06)}let c=r.left+.3;e.box(.44,.26,.34,15922422,c,1.1600000000000001,-.3),e.box(.46,.03,.36,10471136,c,1.3050000000000002,-.3),Av(3,c-.13,c+.13,e=>t.card(.09,.18,n.popsicle,e,1.4100000000000001,-.3)),t.card(.42,.21,n.icecream,c,1.17,-.125);let l=r.right-.28;e.box(.42,.5,.05,sv,l,1.28,-.36,{rx:-.22}),n.cards.slice(0,4).forEach((e,n)=>{t.card(.18,.12,e,l+(n%2?.1:-.1),1.4-Math.floor(n/2)*.2,-.33+Math.floor(n/2)*.045,{rx:-.22})}),e.box(.3,.02,.2,3877408,.55,1.04,-.3);for(let t=0;t<8;t++)e.cylinder(.024,.024,.008,t%3?fv:uv,.44+t%4*.072,1.056,-.345+Math.floor(t/4)*.09,{},10);e.cylinder(.045,.04,.1,3494287,.9,1.08,-.34);for(let t=0;t<5;t++)e.box(.022,.2,.004,kv[t],.875+t*.012,1.18,-.34,{rz:(t-2)*.09});jv(e,t,n.menu,-r.W/2-.42,.42)}function Iv(e,t,n,r){let[i,a,o]=r.shelves,s=r.back+.2,c=Q_(e,n,hv),l=r.right-.6,u=-.343;e.cylinder(.166,.14,.108,4339264,l,1.084,u,{},16),e.cylinder(.17,.169,.012,10447943,l,1.1420000000000001,u,{},16);for(let t of[-1,1])e.box(.061,.019,.092,5454642,l+t*.177,1.108,u);e.cylinder(.155,.155,.006,4861724,l,1.1480000000000001,u,{},16);let d=new Ia(.037,8,4,0,Math.PI*2,0,Math.PI*.61);for(let t=0;t<7;t++){let n=t*Math.PI/3,r=t===6?0:.089;e.add(d,[13077072,11494708,9457969][t%3],l+Math.cos(n)*r,1.149,u+Math.sin(n)*r,{rz:.24*Math.cos(n)},[1,1.19,1])}let f=r.right-.195;e.box(.34,.087,.3,7172731,f,1.0735000000000001,u);for(let t of[-1,1])e.box(.018,.052,.3,10791859,f+t*.161,1.139,u);Av(6,-.47000000000000003,-.21600000000000003,(t,n)=>{if(e.cylinder(.016,.016,.307,11839895,f,1.129,t,{rz:Math.PI/2},8),n===1||n===5)return;let r=f+(n-2)*.01,i=n%2?12212014:10305569;e.cylinder(.019,.019,.241,i,r,1.154,t+.025,{rz:Math.PI/2},8)});for(let[r,a,o,c]of[[-1.27,2,.19,0],[-.754,2,.15,0],[.39,3,.178,1],[1.16,2,.2,2]])Av(a,r,r+(a-1)*.17,(r,a)=>{let l=s-a*.018;e.cylinder(.069,.069,o,[2647119,7702086,10237994][c],r,i+o/2,l),e.cylinder(.072,.072,.018,fv,r,i+o+.008,l),t.card(.096,.079,n.teas[c],r,i+o*.53,l+.07)});for(let[t,n]of[[-1.25,5],[-1.065,3],[-.84,4],[-.65,2]])for(let r=0;r<n;r++)e.cylinder(.072,.047,.043,15003879,t,a+.0215+r*.027,s,{},9);for(let[t,n,r]of[[.35,2,11301686],[.6,1,9778214],[.96,3,7946541],[1.23,2,5795931]])for(let i=0;i<n;i++){let n=t-.009*i,o=a+.041+.082*i;e.box(.218,.077,.153,r,n,o,s),e.box(.048,.079,.155,14798242,n+.034,o,s)}for(let t of[-1.16,-.816,.68,1.063])e.cylinder(.132,.102,.203,4285522,t,o+.102,s-.03,{},12),e.cylinder(.136,.136,.019,sv,t,o+.212,s-.03,{},12),e.cylinder(.043,.036,.025,cv,t,o+.232,s-.03);return jv(e,t,n.menu,-r.W/2-.42,.42),{tea:c}}function Lv(e,t,n,r){let[i]=r.shelves,a=r.back+.2;n.cards.forEach((e,n)=>{let i=n%4,a=Math.floor(n/4);t.card(.34,.23,e,(i-1.5)*.44+(a?.05:-.03),2.12-a*.32,r.back+.06,{rz:(n*7%5-2)*.025})}),e.box(r.W-.5,.008,.008,9075302,0,2.1,-.5),Av(5,r.left+.25,r.right-.25,(r,i)=>{t.card(.2,.135,n.cards[(i*3+1)%n.cards.length],r,1.99,-.5,{rz:(i%2?1:-1)*.07}),e.box(.02,.04,.012,uv,r,2.08,-.5)}),Av(3,r.left+.15,-.5,(t,n)=>{for(let r=0;r<3+n;r++)e.box(.2,.014,.13,r%2?15787208:dv,t,i+.008+r*.014,a,{ry:(r%3-1)*.07})}),Av(4,-.25,.45,(t,n)=>e.box(.045,.24,.17,[3107658,uv,3494287,fv][n],t,i+.12,a,{rz:n===3?-.2:0})),e.cylinder(.045,.04,.1,9082022,r.right-.55,i+.05,a);for(let t=0;t<4;t++)e.cylinder(.005,.005,.17,kv[t+1],r.right-.56+t*.012,i+.14,a,{rz:(t-1.5)*.12},5);e.box(.18,.05,.14,3355708,r.right-.22,i+.025,a),e.cylinder(.08,.08,.01,13225686,r.right-.22,i+.1,a,{},12),e.cylinder(.008,.008,.05,3355708,r.right-.22,i+.075,a,{},5),e.cylinder(.055,.06,.012,3355708,r.right-.25,1.036,-.18),e.ball(.05,fv,r.right-.25,1.05,-.18,{sy:.7},!0),e.box(.3,.03,.09,sv,r.right-.3,1.045,-.42),Av(4,r.right-.41,r.right-.19,(t,n)=>{e.cylinder(.022,.026,.1,cv,t,1.11,-.42),e.cylinder(.03,.03,.03,n%2?uv:sv,t,1.075,-.42)});let o=r.W/2+.52,s=.1;e.cylinder(.25,.25,.08,2894900,o,.18000000000000002,s,{},14),e.cylinder(.21,.21,1,3107658,o,.72,s,{},14),e.ball(.22,3107658,o,1.2200000000000002,s,{sy:.55},!0),e.box(.2,.028,.03,1318938,o,1.04,.30000000000000004),t.card(.28,.105,n.mailbox,o,.84,.315),jv(e,t,n.menu,-r.W/2-.42,.42)}function Rv(e,t,n,r){let[i]=r.shelves,a=r.back+.2;t.card(1.5,.86,n.poster,0,1.92,r.back+.06),e.box(1.58,.94,.03,sv,0,1.92,r.back+.04),Av(5,r.left+.3,r.right-.3,(t,n)=>{e.box(.03,.17,.004,n%2?uv:3494287,t,2.02,-.42),e.cylinder(.046,.046,.008,fv,t,1.9,-.42,{rx:Math.PI/2},14)}),Av(5,r.left+.18,-.45,(t,n)=>{e.cylinder(.024,.024,.26,dv,t,i+.026+n%2*.046,a,{rx:Math.PI/2},8),e.cylinder(.026,.026,.03,uv,t,i+.026+n%2*.046,a,{rx:Math.PI/2},8)}),Av(4,-.2,.45,(t,n)=>{e.cylinder(.055,.042,.1,uv,t,i+.05,a,{},12),e.cylinder(.056,.05,.03,16117730,t,i+.075,a,{},12),n%2&&e.cylinder(.055,.042,.1,14711354,t-.02,i+.15,a,{},12)}),Nv(e,r.right-.5,i,a,uv),Nv(e,r.right-.32,i,a,3494287),Nv(e,r.right-.14,i,a,4165514),Av(2,r.left+.2,r.left+.42,t=>Mv(e,t,hv,-.32)),e.box(.2,.05,.14,dv,r.right-.3,1.055,-.3,{ry:.15}),t.card(.2,.135,n.cards[0],r.right-.3,1.082,-.3,{rx:-Math.PI/2,ry:.15}),t.card(.2,.135,n.cards[1],r.right-.58,1.12,-.34,{rx:-.3}),jv(e,t,n.menu,-r.W/2-.42,.42)}var zv=[{name:`登山小铺`,small:!0,boards:2,menu:[`冰爪　十五`,`竹杖　两块`,`雨衣　十五`,`手套 · 暖宝宝`],stock:Pv,cards:[]},{name:`迎客小铺`,boards:2,menu:[`冰箱贴`,`徽章 · 书签`,`明信片`,`迎客松雪糕`,`（冬天照卖）`],stock:Fv,cards:[`pine`,`peaks`,`sunrise`,`rime`]},{name:`鳌鱼茶摊`,boards:3,menu:[`热茶`,`茶叶蛋`,`烤肠`,`山上价 · 不讲价`],stock:Iv,cards:[]},{name:`飞来邮亭`,boards:1,menu:[`明信片`,`邮票`,`代寄远方`,`盖章不要钱`],stock:Lv,cards:[`rock`,`peaks`,`sunrise`,`pine`,`night`,`rime`,`peaks`,`rock`]},{name:`光明顶小铺`,boards:1,menu:[`日出明信片`,`登顶奖牌`,`热姜茶`,`泡面（加肠）`],stock:Rv,cards:[`sunrise`,`peaks`]}],Bv=[9910566,2712660,2646884,3167352,9581104];function Vv(e,t,n,r){let i=7815981,a=16762483;for(let a of[-1,1]){let o=-n*.48,s=a*t/2,c=Math.min(1.16,n*.62);for(let t of[-1,1]){let n=s+t*.144;e.box(.026,1.12,c,16762488,n,1.5,o);for(let r=-3;r<=3;r++)e.box(.05,1.13,r%3?.021:.052,i,n+t*.012,1.5,o+c*r/6);for(let r of[.94,1.08,1.24,1.76,1.92,2.06])e.box(.057,.032,c,i,n+t*.012,r,o);e.box(.108,.074,c+.19,ov,n,.923,o)}let l=a*(t/2-.17);e.box(.18,2.04,.095,7616296,l,1.1400000000000001,.012);for(let t of[.22,.32,.96,2.07,2.14])e.box(.196,.019,.121,fv,l,t,.012);e.box(.25,.175,.24,av,l,.206,-.035);for(let t=0;t<3;t++)e.box(.235+.091*t,.07,.25+t*.14,t===1?r:i,l-a*.08,2.176+t*.082,t*.055)}let o=t-.52;for(let t=0;t<4;t++){let n=(t-1.5)*o/4;e.box(o/4-.017,.753,.036,r,n,.549,.005);for(let t of[-1,1])e.box(o/4-.112,.011,.016,a,n,.55+t*.313,.026000000000000002),e.box(.011,.635,.016,a,n+t*(o/8-.056),.55,.026000000000000002);let i=n+(t%2?-1:1)*(o/8-.108);e.cylinder(.03,.03,.028,fv,i,.77,.042,{rx:Math.PI/2}),e.add(new La(.031,.006,4,12),a,i,.745,.058)}e.box(o+.088,.043,.1,sv,0,.943,-.003),e.box(o+.083,.013,.01,fv,0,.953,.048)}function Hv(e,t,n,r,{W:i,D:a,small:o,index:s}){let c=2.5900000000000003,l=c+(o?.5:.78),u=-a/2+.05;e.box(i+.5,.34,a+.75,av,0,-.03,-a/2+.12);for(let t of[-1,1]){let n=t*i/2;e.box(.2,gv,a+.1,rv,n,1.3650000000000002,-a/2);let r=o?[[.94,.42],[.46,.76]]:[[.96,.44],[.6,.78],[.26,1.08]];for(let[t,i]of r){let r=(a+.1)*t;e.box(.22,i,r,rv,n,c+i/2,u),e.box(.36,.08,r+.16,iv,n,c+i+.04,u);for(let t of[-1,1])e.box(.3,.07,.2,iv,n,c+i+.085,u+t*(r/2+.06),{rx:-t*.3})}}e.box(i,gv,.16,rv,0,1.3650000000000002,-a);for(let[n,r]of[[.6,2.41],[-a-.25,2.5400000000000005]]){let a=n-u,o=l-r;e.box(i-.1,.1,Math.hypot(a,o),iv,0,(l+r)/2,(u+n)/2,{rx:Math.atan2(o,a)});let s=Math.round((i-.21)/.154),c={rx:Math.atan2(o,a)+Math.PI/2};for(let d=0;d<=s;d++){let f=(d/s-.5)*(i-.24);e.cylinder(.059,.062,Math.hypot(a,o)+.07,iv,f,(l+r)/2+.053,(u+n)/2,c,8),n>0&&(t.cylinder(.063,.058,.043,3621456,f,r+.035,n+.039,c,10),t.cylinder(.032,.033,.021,9016727,f,r+.023,n+.065,c,8),d%2==0&&t.box(.076,.074,.56,cv,f,r+.077,n-.29,{rx:Math.atan2(o,a)}))}}e.box(i-.1,.12,.2,iv,0,l+.03,u);for(let t of[-1,1])e.box(.14,gv,.14,sv,t*(i/2-.17),1.3650000000000002,-.07);e.box(i-.2,.36,.16,sv,0,2.3800000000000003,-.06),n.card(Math.min(i*.62,2),.3,r.sign,0,2.3800000000000003,.03);let d=i/2-.17;e.box(.05,.05,.62,sv,d,2.44,.3),e.box(.03,.42,.5,sv,d,2.22,.3),n.card(.38,.38,r.emblem,d+.02,2.22,.3,{ry:Math.PI/2}),n.card(.38,.38,r.emblem,d-.02,2.22,.3,{ry:-Math.PI/2}),t.box(i-.2,.04,a-.1,ov,0,.16,-a/2),t.box(i-.22,2.41,.03,lv,0,1.3650000000000002,-a+.1);for(let e of[-1,1])t.box(.03,2.41,a-.1,14274493,e*(i/2-.115),1.3650000000000002,-a/2);t.box(i-.5,.83,.5,ov,0,1.1099999999999999/2,-.27),t.box(i-.36,.06,.62,cv,0,1,-.28),Vv(t,i,a,Bv[s]),t.box(.26,.016,.36,dv,-.14,1.042,-.26,{rz:.05}),t.box(.26,.016,.36,dv,.12,1.042,-.26,{rz:-.05}),t.box(.2,.05,.15,uv,-.42,1.055,-.2),t.cylinder(.05,.05,.05,uv,-.42,1.06,-.42),t.cylinder(.028,.034,.14,sv,-.42,1.15,-.42),t.ball(.041,cv,-.42,1.218,-.42,{sy:.81}),t.box(.176,.007,.127,9967907,-.42,1.081,-.2);for(let e=0;e<6;e++)t.box(.146+e%2*.037,.001,.003,9734521,-.135,1.051,-.363+e*.035,{rz:.05});t.add(new La(.052,.003,5,22),uv,.126,1.051,-.273,{rx:Math.PI/2,ry:-.05}),t.cylinder(.008,.008,.216,3425340,.348,1.039,-.27,{rx:1.57,ry:.22});let f=[];for(let e of[-1,1]){let n=e*(i/2-.62),r=2.04,a=.36;t.cylinder(.006,.006,.3,sv,n,2.31,a,{},4),t.ball(.144,pv,n,r,a,{sy:1.07},!0);for(let e=-2;e<=2;e++){let i=e*.048,o=.145*Math.sqrt(1-(i/.154)**2);t.add(new La(o,.0036,4,20),10035741,n,r+i,a,{rx:1.57})}for(let e of[-1,1])t.cylinder(.077,.077,.034,sv,n,r+e*.143,a),t.cylinder(.08,.08,.011,fv,n,r+e*.133,a);t.ball(.023,fv,n,1.863,a),t.cylinder(.012,.025,.124,uv,n,1.788,a,{},7),f.push([n,r,a])}return{lanterns:f,perch:[-i/2+.75,l+.08,u]}}var Uv={value:0},Wv=e=>L.smoothstep(e,.02,.6);function Gv(e,t=!0,n,r){let i=new Mn,a=wu(),o=new tf(2048,1024),s={emblem:o.add(256,256,yv),poster:o.add(448,256,xv.sunrise),magnets:o.add(520,208,Dv),icecream:o.add(288,144,bv(`迎客松雪糕`,`#2f7a5c`,`#fff8e8`,tv)),mailbox:o.add(256,96,bv(`寄给远方`,`#f3ead6`,`#2f6b4a`,tv)),raincoat:o.add(192,90,bv(`雨衣`,`#35518f`))},c=Object.fromEntries(Object.keys(xv).map(e=>[e,o.add(216,144,wv(e))]));s.popsicle=o.add(72,144,Ov),s.crampons=o.add(176,96,bv(`冰爪`,`#e07a3a`)),s.teas=[`毛峰`,`猴魁`,`祁红`].map(e=>o.add(112,92,bv(e,`#f3ead6`,`#7a2a20`,tv)));let l=zv.map(e=>o.add(256,320,vv(e.name,e.menu))),u=zv.map(e=>o.add(416,104,_v(e.name)));s.bookmark=o.add(350,96,(e,t,n)=>{e.scale(t/694,n/190),e.translate(300,95),Tv(e,2)}),s.brew=o.add(96,96,$_);let d=o.toTexture(),f=e=>{e.uniforms.uLamp=Uv,e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform float uLamp;
void main() {`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  totalEmissiveRadiance += diffuseColor.rgb * vec3(1.0, 0.8, 0.56) * uLamp;`)},p=td(new Xa({vertexColors:!0}),`shop-inside`,e=>{f(e),e.uniforms.uTimber={value:n},e.vertexShader=`varying vec3 vShop;\n${e.vertexShader}`.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vShop = position;`),e.fragmentShader=`uniform sampler2D uTimber;\nvarying vec3 vShop;\n${e.fragmentShader}`.replace(`#include <color_fragment>`,`
        #include <color_fragment>
        float timber = (1.0 - smoothstep(0.41, 0.69, diffuseColor.r)) * (1.0 - smoothstep(0.33, 0.65, diffuseColor.g));
        vec2 grain = vec2(vShop.x * 0.28, (vShop.y + vShop.z) * 2.46);
        vec4 knots = texture2D(uTimber, grain * vec2(1.1, 0.24));
        grain.y += 0.105 * knots.g;
        vec4 fibres = texture2D(uTimber, grain);
        float line = sin(62.0 * grain.y + 4.0 * fibres.r);
        float wear = 0.82 + fibres.a * 0.16 + fibres.g * 0.21 + 0.055 * line;
        diffuseColor.rgb *= mix(1.0, wear, timber * (1.0 - smoothstep(4.0, 13.0, length(vViewPosition))));
      `)}),m=td(new Xa({vertexColors:!0}),`shop-host`,f),h=td(new Xa({map:d,vertexColors:!0,alphaTest:.5}),`shop-printed`,f),g=rf([[0,255,214,150,1],[.3,255,170,90,.45],[1,255,140,60,0]]),_={blending:2,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1},v=new Gr({map:g,..._}),y=new fi({map:g,..._,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),b=[],x=[],S=[],C;return W.forEach((r,o)=>{let d=zv[o],f=d.small?2.6:3.4,g=d.small?1.5:2.3;Du(r.route,r.deskS,a);let _=a.cx+a.tz*r.deskOff,w=a.cz-a.tx*r.deskOff,T=a.y,E=new Mn;E.position.set(_,T,w);let D=Math.atan2(a.cx-_,a.cz-w);E.rotation.y=D;let O=new G,k=new G,A=new G,ee={...s,sign:u[o],menu:l[o],cards:d.cards.map(e=>c[e])},j=Hv(O,k,A,ee,{W:f,D:g,small:d.small,index:o}),te=d.small?[1.22,1.66]:[1.2,1.62,2.04];for(let e of te.slice(0,d.boards))k.box(f-.5,.04,.3,ov,0,e-.02,-g+.27);let M=d.stock(k,A,ee,{W:f,D:g,shelves:te,back:-g+.1,left:-(f-.5)/2,right:(f-.5)/2}),ne=O.toMesh(e.built);if(ne.castShadow=ne.receiveShadow=!0,E.add(ne,k.toMesh(p),A.toMesh(h)),t){let e=H_(o,m);e.figure.position.set(d.small?.13:-.1,mv,d.small?-.84:-1.02),E.add(e.figure),S.push(e)}for(let[e,t,n]of j.lanterns){let r=new ai(v);r.position.set(e,t,n),r.scale.setScalar(1.5),E.add(r)}let N=new H(new Fa(f+2.4,3.4),y);N.rotation.x=-Math.PI/2,N.position.set(0,.04,1.25),N.renderOrder=2,E.add(N),M?.tea&&(C=ev(E,M.tea,h,n)),E.userData.range=240,E.userData.perch=j.perch,i.add(E),b.push({index:o,x:_,y:T,z:w});let re=.65,ie=g+.36,ae=(re-ie)/2;x.push({x:_+Math.sin(D)*ae,z:w+Math.cos(D)*ae,ax:Math.cos(D),az:-Math.sin(D),hx:f/2+.78,hz:(re+ie)/2})}),{group:i,desks:b,obstacles:x,hosts:S,update(e,t,n,i){n&&S.forEach((t,i)=>{let a=b[i],o=n.x-a.x,s=n.z-a.z,c=Math.hypot(o,s);if(t.figure.visible=c<32,c>=13||!e)return;let l=Math.atan2(o,s)-t.figure.parent.rotation.y,u=c<7?L.clamp(Math.atan2(Math.sin(l),Math.cos(l)),-.9,.9):0;t.head.rotation.y+=(u-t.head.rotation.y)*(r.matches?1:1-Math.exp(-3*e)),t.time+=e,t.head.rotation.x=r.matches?.07:.07+Math.sin(t.time*1.6)*.055,t.blinkEyes(!r.matches&&t.time%4.5<.13)});let a=Wv(t);Uv.value=.28+.27*a,v.opacity=.21+.49*a,y.opacity=.13+.17*a,C?.(n,i?.includes(2))}}}var Kv=[{short:`一线天`,title:`一线天`,sub:`玉屏楼下的一道石缝`,text:[`两面石壁夹出一条窄窄的石巷，石阶就从缝里穿上去。宽的地方不到两米，最窄处只有半米，一次只过得去一个人。`,`走在里面抬头看，天只剩下细细的一条线——名字就是这么来的。`],at:[-1.8,1,.55],back:5,reach:4.6},{short:`迎客松`,title:`迎客松`,sub:`玉屏楼旁 · 青狮石边`,text:[`树龄在八百年以上，高十米左右。一侧的长枝斜伸出来，像伸开手臂迎接上山的人，所以叫迎客松。`,`1959 年，人民大会堂安徽厅挂上了一幅铁画《迎客松》。上世纪八十年代起，有专职的守松人日夜守着它。`],at:[8.3,0,3.5],back:5,reach:13},{short:`鳌鱼峰`,title:`鳌鱼峰`,sub:`海拔约 1780 米`,text:[`山峰像一条昂着头的大鳌鱼。峰脊上还有一块石头像只乌龟，趴在鱼背上，人称“鳌鱼驮金龟”。`,`传说从前有条修炼千年的鳌鱼，想把黄山变成一片大海，被一位少年制服，化成了石头；背上那只石龟，一压就压到了今天。`],at:[3.9,1,.6],back:4,reach:10.5},{short:`飞来石`,title:`飞来石`,sub:`高约 12 米`,text:[`一块十二米高的巨石立在悬崖边的石台上，和脚下的岩石只有很小的一块挨着，像是从天外飞来、刚刚落下，所以叫飞来石。`,`1987 年版电视剧《红楼梦》的片头里，那块石头就是它。`],at:[3.1,1,1.1],back:3.5,reach:9.5},{short:`光明顶`,title:`光明顶`,sub:`海拔 1860 米 · 黄山第二高峰`,text:[`山顶又高又平、四面开阔，太阳照着的时间长，所以叫光明顶。它是前山和后山的分界，也是看日出、看云海的好地方。`,`明代的普门和尚在这里建过一座大悲院，如今原址上是黄山气象站。老话说：“不到光明顶，不见黄山景。”`],at:[6.4,0,5.6],back:5,reach:12.2}],qv=1.28,Jv=.72,Yv=`"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "STSong", serif`,Xv=`-apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,Zv=`，。、；：！？”’）》—`,Qv=e=>e.match(/《[^》]{1,8}》|[\s\S]/gu)??[];function $v(e,t,n){let r=[],i=``;for(let a of Qv(t))i&&e.measureText(i+a).width>n&&!Zv.includes(a)?(r.push(i),i=a):i+=a;return i&&r.push(i),r}var ey=768,ty=432;function ny(e,t,n,r){e.setTransform(1,0,0,1,0,0),e.fillStyle=`#efe5cf`,e.fillRect(0,0,ey,ty),e.strokeStyle=`#8c6a4c`,e.lineWidth=3,e.strokeRect(13.5,13.5,741,405),e.textBaseline=`middle`,e.fillStyle=`#a8392c`,e.fillRect(40,34,118,34),e.fillStyle=`#f6ecd6`,e.font=`600 21px ${Xv}`,e.textAlign=`center`,e.fillText(`景点介绍`,99,52),e.textAlign=`left`,e.fillStyle=`#33291f`,e.font=`bold 62px ${Yv}`,e.fillText(t.title,38,112);let i=e.measureText(t.title).width;e.fillStyle=`#7a6650`,e.font=`23px ${Xv}`,e.fillText(t.sub,40+i+22,120),e.fillStyle=`#b9a688`,e.fillRect(40,152,688,2),e.fillStyle=`#3d3226`,e.font=`24px ${Xv}`;let a=184;for(let n of t.text){for(let t of $v(e,n,688))e.fillText(t,40,a),a+=36;a+=8}if(!n||!r)return;let o=124*r.width/r.height,s=734-o/2;e.save(),e.translate(s,86),e.rotate(7*Math.PI/180),e.shadowColor=`rgba(60, 40, 20, 0.38)`,e.shadowBlur=10,e.shadowOffsetY=3,e.drawImage(r.image,-o/2,-62,o,124),e.restore();let c=s-o/2-18,l=20,u=0,d=0,f=()=>{e.font=`600 ${l-3}px ${Xv}`,u=e.measureText(`${n.who}：`).width,e.font=`${l}px ${Xv}`,d=e.measureText(n.says).width};for(f();u+d+30>c-236&&l>14;)l--,f();let p=c-(u+d+30);e.beginPath(),e.moveTo(p+14,36),e.arcTo(c,36,c,80,14),e.lineTo(c,51),e.lineTo(c+13,59),e.lineTo(c,66),e.arcTo(c,80,p,80,14),e.arcTo(p,80,p,36,14),e.arcTo(p,36,c,36,14),e.closePath(),e.fillStyle=`#fffdf5`,e.fill(),e.strokeStyle=`#c8ad84`,e.lineWidth=2,e.stroke(),e.textAlign=`left`,e.textBaseline=`middle`,e.fillStyle=`#a8392c`,e.font=`600 ${l-3}px ${Xv}`,e.fillText(`${n.who}：`,p+15,59),e.fillStyle=`#3d3226`,e.font=`${l}px ${Xv}`,e.fillText(n.says,p+15+u,59)}function ry(){let e=new Mn,t=td(new Xa({color:7162678}),`sign-wood`),n=td(new Xa({color:16777215}),`sign-snow`),r=new ea(.09,1.5,.09),i=new ea(1.3800000000000001,.82,.05),a=new Fa(qv,Jv),o=new ea(1.44,.07,.15),s=wu(),c=[],l=[],u=[];Kv.forEach((d,f)=>{let p=W[f],[m,h,g]=d.at,_=p.deskS+m;Du(p.route,_,s);let v=h?h*(s.w-g):g,y=s.cx+s.tz*v,b=s.cz-s.tx*v,x=s.y;Du(p.route,_-d.back,s);let S=Math.atan2(s.cx-y,s.cz-b),C=new Mn;C.position.set(y,x,b),C.rotation.y=S;for(let e of[-.52,.52]){let n=new H(r,t);n.position.set(e,.45,-.07),C.add(n)}let w=new Mn;w.position.set(0,1.08,0),w.rotation.x=-.3;let T=new H(i,t),E=document.createElement(`canvas`);E.width=ey,E.height=ty;let D=E.getContext(`2d`);ny(D,d);let O=new Xi(E);O.colorSpace=Be,O.anisotropy=8,u.push({g:D,map:O});let k=new H(a,td(new Xa({map:O}),`sign-face`));k.position.z=.027;let A=new H(o,n);A.position.set(0,.445,0),w.add(T,k,A),C.add(w),C.traverse(e=>e.castShadow=e.isMesh),C.userData.range=130,e.add(C),c.push({x:y,z:b,ax:Math.cos(S),az:-Math.sin(S),hx:.97,hz:.42000000000000004}),l.push({index:f,board:d,note:null,x:y,y:x,z:b,reach:d.reach})});function d(e){Kv.forEach((t,n)=>{let r=yp[n],i=r&&e?.[r.sticker];i&&(ny(u[n].g,t,r,i),u[n].map.needsUpdate=!0,l[n].note=r)})}return{group:e,obstacles:c,spots:l,decorate:d}}var iy=class{constructor(){this.el=document.getElementById(`board-card`),this.titleEl=document.getElementById(`board-title`),this.subEl=document.getElementById(`board-sub`),this.textEl=document.getElementById(`board-text`),this.dogEl=document.getElementById(`board-dog`),this.quipEl=document.getElementById(`board-quip`),this.action=document.getElementById(`board-action`),this.other=document.getElementById(`board-other`),this.closeBtn=document.getElementById(`board-close`),this.onClose=null,this.dogEl.addEventListener(`error`,()=>{this.dogEl.hidden=!0,this.quipEl.hidden=!0}),document.getElementById(`board-close`).addEventListener(`click`,()=>this.close()),this.el.addEventListener(`pointerdown`,e=>{e.target===this.el&&this.close()})}get isOpen(){return!this.el.classList.contains(`hidden`)}show(e,t=null){if(this.el.dataset.kind=e.kind??`board`,this.el.querySelector(`.kicker`).textContent=e.kicker??`景点介绍`,this.closeBtn.textContent=e.close??`合上`,this.action.hidden=!e.action,this.action.textContent=e.action??``,this.dismiss=e.dismiss,this.action.onclick=()=>{this.close(!0),e.accept?.()},this.other.hidden=!e.other,this.other.textContent=e.other??``,this.other.onclick=()=>{this.close(!0),e.alternate?.()},this.dogEl.hidden=this.quipEl.hidden=!t,t){this.dogEl.src=gp(t.sticker);let e=document.createElement(`b`);e.textContent=t.who,this.quipEl.replaceChildren(e,`：${t.says}`)}this.titleEl.textContent=e.title,this.subEl.textContent=e.sub,this.textEl.replaceChildren(...e.text.map(e=>{let t=document.createElement(`p`);for(let n of e.split(/(《[^》]{1,8}》)/u))if(n){if(n.startsWith(`《`)){let e=document.createElement(`span`);e.className=`keep`,e.textContent=n,t.append(e)}else t.append(n)}return t})),e.art&&this.textEl.prepend(e.art),this.el.classList.remove(`hidden`),this.el.querySelector(`.page`).scrollTop=0,this.el.setAttribute(`aria-describedby`,`board-text`),this.onOpen?.()}close(e=!1){this.isOpen&&(this.el.classList.add(`hidden`),this.onClose?.(),e||this.dismiss?.())}},ay=(e,t,n)=>new z(e,t,n),oy=new B(8474676),sy=new B(3744041),cy=[16737386,13966907,15940433,16753827,16209774],ly=ay(-1.64,3.72,.34);function uy(e){let t=new G,n=12326437,r=16763235;t.cylinder(.012,.013,.42,n,0,-.18,0),t.add(new La(.057,.012,5,16),r,0,-.41,0),t.add(new Na([[.19,-.74],[.18,-.72],[.15,-.65],[.136,-.53],[.09,-.469],[.035,-.45],[0,-.45]].map(([e,t])=>new R(e,t)),24),13271077,0,0,0);for(let[e,n]of[[-.53,.136],[-.655,.15],[-.74,.19]])t.add(new La(n,.008,5,24),r,0,e,0,{rx:Math.PI/2});t.cylinder(.009,.009,.36,sy,0,-.68,0),t.ball(.047,r,0,-.779,0),t.ball(.035,1682072,0,-.865,0);for(let e of[-1,1])t.box(.061,.31,.013,n,e*.031,-1.036,0,{rz:e*.19}),t.box(.06,.016,.014,r,e*.052,-1.143,0,{rz:e*.19});let i=t.toMesh(e);return i.position.copy(ly),i}function dy(e,t){let n=[],r=new G,i=new G,a=new Ia(1,5,3),o=new Pa(1),s=new ta(1,6);s.attributes.position.setZ(0,-.86),s.computeVertexNormals();function c(e,n,i){let a=cy[Math.floor(t()*cy.length)],c=t()*6.28,l=t()*2.8-1.4,u=ay(Math.sin(l),0,Math.cos(l));if(i)for(let t=0;t<5;t++){let i=c+t*1.2566,o=n*.61;r.add(s,a,e.x-Math.sin(i)*o*u.z,e.y+Math.cos(i)*o,e.z+Math.sin(i)*o*u.x,{ry:l,rz:i,rx:.33},[n*.52,n*.64,n*.21])}let d=n*(i?.3:.78);r.add(o,i?16763748:a,e.x+u.x*d,e.y,e.z+u.z*d,{},[d,d,d])}let l=(e,t,r)=>(n.push(ap(e,t,r,t>.12?9:5,oy,sy,.29)),new ma(e)),u=ay(.06,1.44,0),d=ay(-.47,2.39,.03);l([ay(0,-1.6,0),ay(0,0,0),ay(.24,.85,-.1),u,d,ay(-.32,3.21,-.18),ay(.05,4.1,-.34)],.38,.097);let f=[[d,ay(-.97,3.31,.27),ly,ay(-2.39,3.68,.51),ay(-3.49,4.08,.55)],[u,ay(.89,2.23,.22),ay(1.08,2.91,.28),ay(2.02,3.37,.26),ay(3.06,3.61,.55)],[d,ay(-.18,3.56,-.23),ay(.05,4.1,-.34),ay(.8,4.94,-.7),ay(.73,5.7,-.57)],[ay(-.32,3.21,-.18),ay(-1.32,4.21,-.45),ay(-1.54,4.77,-.52),ay(-2.4,5.27,-.42)],[ay(1.08,2.91,.28),ay(1.12,3.61,.86),ay(1.7,4.08,.93),ay(2.15,4.88,1.22)],[ay(.89,2.23,.22),ay(1.71,2.48,.39),ay(2.56,2.42,.6),ay(3.28,2.77,.87)],[ay(-.97,3.31,.27),ay(-1.36,3.82,.8),ay(-2.45,4.1,.96),ay(-3.07,4.64,1.14)]];for(let e of f){let n=l(e,.137,.018);for(let e=0;e<12;e++){let r=.18+e*.074,o=n.getPointAt(r);Math.abs(n.getTangentAt(r).y)<.59&&i.add(a,16317183,o.x,o.y+.148-r*.12,o.z,{rz:Math.atan2(n.getTangentAt(r).y,n.getTangentAt(r).x)},[.24,.078,.14]);let s=e*2.4+t(),u=o.clone().add(ay(Math.cos(s)*.74,.24+t()*.85,Math.sin(s)*.63)),d=l([o,o.clone().lerp(u,.57).add(ay(.25*t()-.12,-.15,0)),u],.036,.006);for(let e=0;e<6;e++){let n=d.getPointAt(.26+e*.148);n.x+=(e%2?1:-1)*.048,c(n,.048+t()*.051,e!==5&&t()>.2)}}}let p=new H(zd(n),e.built);p.castShadow=p.receiveShadow=!0;let m=r.toMesh(e.flower);return m.castShadow=!0,[p,i.toMesh(e.cloth),m]}function fy(e,t){let n=new Mn,r=Od(966),i=matchMedia(`(prefers-reduced-motion: reduce)`),a=Hm(966,-3.68),o=Hm(963.2,0);n.position.set(a.x,Gf(a.x,a.z)-.06,a.z),n.lookAt(o.x,n.position.y,o.z),n.userData.range=72;let s=uy(t.cloth);n.add(...dy(t,r),s),e.add(n);let c=new Fi(new Ia(1,5,3),t.cloth,42),l=new Float32Array(c.geometry.attributes.position.count*3).fill(1);c.geometry.setAttribute(`color`,new br(l,3));let u=new jn,d=Array.from({length:c.count},(e,t)=>(c.setColorAt(t,new B(cy[t%cy.length])),[r()*4.6-2.7,3.3+r()*1.6,r()*1.5,.65+r()*.72,r()*6.28]));c.frustumCulled=!1,c.visible=!1,c.count=0,n.add(c);let f=-1/0;return{anchor:n.localToWorld(ly.clone().add(ay(0,-.62,0))),ring(e){f=e},frame(e){let t=e.aspect<1;e.position.copy(Hm(966-(t?3.4:2.97),t?.81:-.38,1.61)),e.lookAt(n.localToWorld(ay(-.57,3.07,.3)))},update(e){let t=e-f;c.visible=n.visible&&!i.matches&&t>=0&&t<6.6,c.count=c.visible?d.length:0,n.visible&&(s.rotation.z=i.matches?0:.043*Math.sin(e*2.7)+(t>=0&&t<6?Math.sin(7.6*t)*Math.exp(-t*.86)*.57:0),c.visible&&(d.forEach(([e,n,r,i,a],o)=>{let s=Math.max(0,t-a*.13),l=.053*Math.min(1,5*s)*(1-L.smoothstep(s,3.5,5.7));u.position.set(e-s*.41+Math.sin(a+s*2)*.37,Math.max(.12,n-s*i),r+s*.26),u.rotation.set(s*3+a,s*i,a+s*2),u.scale.set(l,l*.21,l*.8),u.updateMatrix(),c.setMatrixAt(o,u.matrix)}),c.instanceMatrix.needsUpdate=!0))}}}var py=[[`berries`,342,1,`枝上的红果`,`朝着风的那一面，果子上还戴着一顶雪帽。`],[`wintergreen`,927,1,`雪下的绿叶`,`叶尖托着一滴水。凑近看，里面也有一片天。`],[`fern`,1251,1,`石缝里的蕨叶`,`大叶子底下，藏着一片还没舒展开的小卷儿。`]],my=(e,t,n)=>new z(e,t,n);function hy(e,t,n,r,i){let a=n.clone().sub(t),o=a.length(),s=new mn().setFromQuaternion(new Nt().setFromUnitVectors(my(0,1,0),a.normalize()),`YXZ`);e.cylinder(r*.65,r,o,i,(t.x+n.x)/2,(t.y+n.y)/2,(t.z+n.z)/2,{rx:s.x,ry:s.y,rz:s.z},6)}function gy(e,t,n,r,i,a){let o=n.clone().sub(t),s=my(-o.z,0,o.x).normalize(),c=o.clone().cross(s).normalize().negate(),l=e=>t.clone().addScaledVector(o,e).addScaledVector(c,Math.sin(e*Math.PI)*r*.5),u=[],d=[];for(let t=0;t<=6;t++){let n=t/6,i=l(n),o=r*Math.sin(n*Math.PI)**.8;for(let e of[-1,0,1]){let t=i.clone().addScaledVector(s,e*o).addScaledVector(c,-Math.abs(e)*o*.32);u.push(t.x,t.y,t.z)}if(t<6)for(let e of[3*t,3*t+1])d.push(e,e+1,e+3,e+3,e+1,e+4);if(a&&t&&(hy(e,l(n-1/6),i,.0018,9481561),t<5))for(let t of[-1,1])hy(e,i,l(n+.14).addScaledVector(s,t*o*.72).addScaledVector(c,-o*.2),97e-5,9021266)}let f=new Pr;f.setAttribute(`position`,new V(u,3)),f.setIndex(d),f.computeVertexNormals(),e.add(f,i,0,0,0)}function _y(e,t,n){let r=new G,i=new G,a=new G,o=e===`wintergreen`,s=e===`fern`,c=16251903,l=[3699033,5604928,4749385,7248972,2516040],u=my(0,.06,0);for(let e=0;e<(s?7:o?16:6);e++){let n=e*2.4,d=t()*.16+(o?.2:.16),f=(e,t)=>my(Math.cos(n)*d*e,t,Math.sin(n)*d*e),p=.21+t()*.13;if(o){let n=f(1.03,p+(e%2?.025:-.05)),a=f(.1,.112);if(hy(r,u,a,.008,5727788),gy(r,a,n,.058+t()*.025,l[e%5],!0),e%3==0){let e=a.clone().lerp(n,.63);i.ball(.015,10800609,e.x,e.y+.048,e.z,{sy:.84},!0),i.ball(.006,16777215,e.x-.006,e.y+.058,e.z+.007)}}else if(s){let t=e=>f(e*1.2,.1+(p+.16)*e-.14*e**3);for(let i=1;i<=12;i++){let a=i/12,o=t(a);hy(r,t(a-1/12),o,.006,6917191);let s=Math.sin(Math.PI*a**.66)*.075;if(i!==12)for(let c of[-1,1])gy(r,o,t(a+.13).add(my(-c*s*Math.sin(n),0,c*s*Math.cos(n))),.012,l[(e+i)%5],!1)}}else{let t=f(1.18,p+.21),o=f(.54,p);hy(r,u,o,.013,6568226),hy(r,o,t,.009,9062186);for(let t of[-1,1])gy(r,o,f(1.22,p+.03).add(my(.1*t*Math.sin(n),.02,-.1*t*Math.cos(n))),.036,l[e%5],!0);for(let e=0;e<7;e++){let n=t.clone().add(my(.066*Math.sin(e*2.4),e*.022-.075,.061*Math.cos(e*2.4)));hy(r,t,n,.004,7685426),a.ball(.036,e%2?15280929:11998241,n.x,n.y,n.z,{},!0),a.ball(.006,16766893,n.x-.015,n.y+.015,n.z+.028),e>3&&i.ball(.03,c,n.x,n.y+.026,n.z,{sy:.41})}}}if(s){for(let[e,t,n]of[[-.21,-.17,.13],[.23,.04,.13],[-.11,.21,.084],[.22,-.085,.095]])i.ball(n,6053989,e,.062,t,{sx:1.24,sy:.62,rz:e}),i.ball(n*.87,c,e-.01,.062+n*.47,t,{sx:1.27,sy:.28});let e=u;for(let t=0;t<30;t++){let n=t*.26,i=.073-t*.0021,a=my(-.05-Math.cos(n)*i,.32+i*Math.sin(n),.07);hy(r,e,a,.009,9217356),e=a}}i.ball(.56,16251903,0,-.062,0,{sy:.29,sz:.94},!0);for(let[e,t,n,r]of[[-.19,-.24,.38,.3],[.23,-.12,.31,.34],[-.14,.15,.29,.26]])i.ball(n,c,e,-.015,t,{sy:r,sz:.86},!0);let d=new Mn,f=r.toMesh(n.herb),p=i.toMesh(n.cloth);return f.castShadow=p.receiveShadow=!0,d.add(f,p),a.empty||d.add(a.toMesh(n.flower)),d}function vy(e,t){return py.map(([n,r,i,a,o])=>{let s=Du(0,r,wu()),c=_y(n,Od(r),t);c.position.copy(Hm(r,i*(s.w-.59),.01)),c.name=a,c.userData.range=42,e.add(c);let{x:l,y:u,z:d}=c.position;return{id:n,s:r,side:i,label:a,note:o,x:l,y:u,z:d}})}function yy(e,t){let n=my(t.x,t.y+(t.id===`berries`?.35:.23),t.z),r=Du(0,t.s,wu()),i=t.id===`wintergreen`?-.87:t.id===`fern`?-1.06:-.46,a=-.19;function o(){let o=Math.atan2(-r.tz*t.side,r.tx*t.side)+i-t.side*.28,s=(t.id===`berries`?1.04:.87)+a;e.position.set(n.x+s*Math.sin(o),n.y+.69-a,n.z+s*Math.cos(o)),e.lookAt(n);let c=Math.tan(e.fov*Math.PI/360);e.zoom=Math.min(c*e.aspect*(t.id===`berries`?2.04:2.35),c*2.27),e.updateProjectionMatrix()}return o(),{align:o,move(e,t){return!e&&!t?!1:(i=L.clamp(i-e,-1.44,.89),a=L.clamp(a-t,-.31,.13),o(),!0)}}}function by(e){let t=new G,n=16776695,r=2896453,i=2455668;t.ball(.36,n,0,.28,0,{sy:1.03},!0),t.ball(.269,n,0,.773,0,{sy:.97},!0);for(let e of[-1,1])t.ball(.024,r,e*.094,.797,.247),t.ball(.006,n,e*.094-.006,.805,.268),t.ball(.046,15769996,e*.155,.744,.213,{sy:.52,sz:.13,ry:e*.63}),t.cylinder(.012,.022,.42,6897970,e*.414,.485,0,{rz:-e*1.01}),t.cylinder(.009,.015,.14,6897970,e*.51,.607,0,{rz:-e*.22}),t.ball(.027,r,0,.293+e*.073,.351);for(let e=-2;e<=2;e++)t.ball(.011,r,e*.031,.687+e*e*.006,.253-e*e*.0015);t.cone(.038,.145,15828274,0,.75,.323,{rx:1.45,ry:.12}),t.cylinder(.231,.259,.1,i,0,.572,0,{rz:-.07},24),t.box(.106,.264,.036,i,.154,.435,.276,{rx:-.37,rz:.22,ry:.42}),t.ball(.254,13910066,-.016,.933,0,{sy:.81,rz:.17},!0),t.cylinder(.26,.266,.074,10431532,0,.91,0,{rz:.13},24),t.ball(.071,n,-.076,1.147,0,{},!0);let a=t.toMesh(e.cloth);a.position.copy(Hm(xu+23.6,2.7));let o=Hm(xu+21.6,3.45,1.15);a.userData.view=o,a.lookAt(o.x,a.position.y,o.z),a.castShadow=!0;let s=k_();return s.position.y=.022,s.scale.set(.62,1,.5),a.add(s),a}function xy(e,t,n,r){let i=new G;i.ball(.115,13248810,0,.008,0,{sx:.83,sy:.38,sz:1.3}),i.ball(.055,12330021,.085,.012,.025,{sy:.65,sz:1.35,ry:-.6}),i.box(.156,.06,.077,9970473,0,.01,.12);for(let e of[.097,.139])i.box(.157,.062,.009,16770745,0,.01,e);for(let e of[-1,1])for(let t of[-.025,0])i.box(.045,.006,.009,16773072,e*.015,.052,t,{ry:e*-.7});let a=i.toMesh(t.wool);a.position.copy(Hm(254,-.62,.043)),a.rotation.y=-.48,a.scale.setScalar(1.48),a.castShadow=!0;let o=new G;for(let e=0;e<152;e++){let t=e*Math.PI/76,n=.49*Math.sin(t)**3,r=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.03;o.ball(.036,8888516,n,0,r,{sy:.23}),o.ball(.022,16775935,n*1.075,.009,r*1.075,{sy:.55})}let s=o.toMesh(t.cloth),c=Du(0,914,wu());s.position.copy(Hm(c.s,.6,.018)),s.rotation.set(Math.atan(c.slope),Math.atan2(-c.tx,-c.tz),0,`YXZ`);let l=by(t),u=fy(e,t);e.add(a,s,l);let d=n&&U_(t);if(d){d.figure.position.copy(Hm(xu+21,-3.25,-.02));let t=Hm(xu+13);d.figure.lookAt(t.x,d.figure.position.y,t.z),e.add(d.figure)}function f(e,t,i){if(u.update(i),a.visible=!!n&&!e.mitt&&a.position.distanceToSquared(t)<1600,s.visible=e.heart&&s.position.distanceToSquared(t)<900,l.visible=e.snowman&&l.position.distanceToSquared(t)<2500,!d||(d.figure.visible=Bm(e)&&d.figure.position.distanceToSquared(t)<2500,!d.figure.visible))return;d.showMitten(e.mitt>=2);let o=r.matches;d.armL.rotation.z=o?.27:.27+Math.sin(i*5)*.31,d.blinkEyes(!o&&i%4.3<.12),d.head.rotation.z=o?0:.065*Math.cos(i*2),d.head.rotation.x=o?0:.09*Math.sin(i*2)}return{mitt:a,heart:s,snowman:l,plum:u,friend:d,herbs:vy(e,t),update:f}}var Sy=8,Cy={natural:`none`,cool:`saturate(.88) hue-rotate(9deg) brightness(1.04)`,warm:`sepia(.26) saturate(1.24) brightness(1.04)`,film:`sepia(.32) contrast(1.12) saturate(.75)`};function wy(){return new Promise((e,t)=>{let n=indexedDB.open(`huangshan-photos`,1);n.onupgradeneeded=()=>n.result.createObjectStore(`trips`),n.onsuccess=()=>e(n.result),n.onerror=()=>t(n.error),n.onblocked=()=>{n.onsuccess=()=>n.result.close(),t(Error(`相册被其他页面占用`))}})}async function Ty(e,t,n){let r=await wy();try{return await new Promise((i,a)=>{let o=r.transaction(`trips`,t===`get`?`readonly`:`readwrite`),s=o.objectStore(`trips`),c=t===`put`?s.put(n,e):s[t](e);o.oncomplete=()=>i(c.result),o.onabort=()=>a(o.error)})}finally{r.close()}}function Ey(e,t,n){let r=document.createElement(`canvas`);return r.width=216,r.height=Math.round(216*e.height/e.width),r.getContext(`2d`).drawImage(e,0,0,r.width,r.height),{full:e,label:t,thumb:r.toDataURL(`image/jpeg`,.78),blob:n}}async function Dy({blob:e,label:t}){let n=new Image;n.src=URL.createObjectURL(e);try{return await n.decode(),Ey(n,t,e)}finally{URL.revokeObjectURL(n.src)}}var Oy=class{constructor(){this.list=[],this.chosen=-1,this.ready=this.pending=Promise.resolve()}begin(e,t,n){let r=e.album;this.key=e.album||=`${Date.now()}-${Math.random().toString(36).slice(2)}`,this.persistent=n(),this.persistent&&t&&t!==this.key&&Ty(t,`delete`).catch(()=>{}),r&&(this.loading=!0,this.ready=this._restore().catch(()=>{this.persistent=!1,this.onError?.()}).finally(()=>{this.loading=!1})),this.pending=this.ready}async _restore(){let e=await Ty(this.key,`get`);if(!e?.items)return;let[t,n]=await Promise.all([Promise.allSettled(e.items.slice(-8).map(Dy)),e.press?.blob?Dy(e.press).catch(()=>null):null]),r=t.filter(e=>e.status===`fulfilled`).map(e=>e.value),i=this.list[this.chosen]??t[e.chosen]?.value;n&&(this.press=n),this.list=r.concat(this.list).slice(-8),this.chosen=i?this.list.indexOf(i):this.list.length-1,this.chosen<0&&(this.chosen=this.list.length-1),this.onChange?.()}choose(e){this.chosen=e,this.onChange?.(),this.persistent&&(this.pending=this.pending.then(async()=>{if(!this.persistent)return;let e=this.chosen,t=this.press,n=async e=>{if(e.blob??=await new Promise(t=>e.full.toBlob(t,`image/jpeg`,.91)),!e.blob)throw Error(`照片编码失败`);return{label:e.label,blob:e.blob}},r=await Promise.all(this.list.map(n));await Ty(this.key,`put`,{items:r,chosen:e,press:t&&await n(t)})}).catch(()=>{this.persistent=!1,this.onError?.()}))}publish(e){return this.loading||!this.list[e]?!1:(this.press=this.list[e],this.choose(this.chosen),!0)}capture(e,t,n=`natural`){let r=document.createElement(`canvas`),i=1600/Math.max(e.width,e.height);r.width=Math.round(e.width*i),r.height=Math.round(e.height*i);let a=r.getContext(`2d`);`filter`in a&&(a.filter=Cy[n]),a.drawImage(e,0,0,r.width,r.height),`filter`in a?a.filter=`none`:n!==`natural`&&(a.fillStyle={cool:`#5487d425`,warm:`#ffb54b30`,film:`#95623438`}[n],a.fillRect(0,0,r.width,r.height)),a.translate(r.width*.5,r.height*.46),a.scale(r.width*.78,r.height*.74);let o=a.createRadialGradient(0,0,.58,0,0,1);return o.addColorStop(0,`rgba(12, 22, 44, 0)`),o.addColorStop(1,`rgba(12, 22, 44, 0.3)`),a.fillStyle=o,a.fillRect(-1,-1,2,2),this.list.push(Ey(r,t)),this.list.length>Sy&&this.list.shift(),this.choose(this.list.length-1),r}},J=e=>document.getElementById(e);function ky(e,t,n=!1){let r=W[t].s,i=(t,n)=>{e.position.copy(t),e.lookAt(n.x,n.y,n.z)};switch(t){case 0:i(Hm(r-5,0,1.62),Hm(r+16,0,5));break;case 1:{let t=e.aspect<.95,n=Hm(r+(t?22:19),-4);n.y=Hm(r).y+(t?3.5:2.6),i(n,t?Hm(r,2,4):Hm(r-4,1,6.7));break}case 2:i(Hm(r-9,-2.4,1.65),Hm(r+3,15,3.9));break;case 3:i(Hm(r-6,-2.7,1.6),Hm(r,15,6.2));break;case 4:{let t=Zu.uSunDir.value,i=Du(0,r,wu()),a=n?2:39;e.position.set(i.cx+i.tx*a,i.y+(n?1.14:16),i.cz+i.tz*a),e.rotation.set(Math.asin(t.y)*.85-(n?.025:.167),Math.atan2(-t.x,-t.z),0);break}}}var Ay=class{constructor(e,t,n,r,i,a){Object.assign(this,{camera:e,player:t,controls:n,refresh:r,shots:i,focusSheet:a}),this.el=J(`finder`),this.filter=`natural`,this.look={},this.moonlit=!1,this.dayPosition=new z,this.footZoom=null,this.dayView=new Nt;let o=J(`shutter`),s=null;o.addEventListener(`pointerdown`,e=>{e.pointerType===`touch`&&!e.isPrimary&&(s=e.pointerId)}),o.addEventListener(`pointercancel`,()=>{s=null}),o.addEventListener(`pointerup`,e=>{s===e.pointerId&&(s=null,this.active&&!this.el.hidden&&!this.reviewing&&o.contains(document.elementFromPoint(e.clientX,e.clientY))&&o.click())}),J(`finder-exit`).onclick=()=>this.close(),J(`vista`).onclick=()=>this.aim(!this.recommended&&!this.subject),J(`moon`).onclick=()=>this.moon(!this.moonlit),J(`photo-options`).onclick=()=>this.options(J(`photo-tray`).hidden),J(`grid-toggle`).onclick=()=>{J(`photo-grid`).hidden=!J(`photo-grid`).hidden,J(`grid-toggle`).setAttribute(`aria-pressed`,String(!J(`photo-grid`).hidden))},J(`zoom`).onclick=()=>this.zoom(e.zoom<1.25?1.5:e.zoom<1.9?2:1),J(`filters`).onclick=e=>{let t=e.target.closest(`button`)?.dataset.filter;if(t){this.filter=t,n.canvas.style.filter=Cy[t];for(let e of J(`filters`).children)e.setAttribute(`aria-pressed`,String(e.dataset.filter===t))}},J(`clean`).onclick=()=>this.clean(!0),J(`last-photo`).onclick=()=>this.review(this.shots.list.at(-1)),J(`review-next`).onclick=()=>this.turn(1),J(`review-prev`).onclick=()=>this.turn(-1),J(`review-close`).onclick=()=>this.hideReview(),J(`show-portrait`).onclick=()=>{let e=this.reviewing;if(!e||!this.portrait||e!==this.portraitShot)return;let t=this.portrait;this.close(),this.onShow?.(t,e)},J(`portrait-aim`).onclick=()=>this.alignPortrait(),n.canvas.addEventListener(`pointerdown`,()=>{this.active&&!J(`photo-tray`).hidden&&this.options(!1)}),n.canvas.addEventListener(`click`,()=>{this.active&&this.el.hidden&&!this.story&&!this.reviewing&&this.clean(!1)})}get walking(){return!!this.active&&!this.el.hidden&&!this.story&&!this.seated&&!this.recommended&&!this.moonlit&&!this.subject&&!this.reviewing}open(e=!1,t=``,n=null){J(`toast`).classList.remove(`show`),this.active=!0,this.seated=e,this.portrait=n,this.controls.release(),this.controls.pointerLocked&&document.exitPointerLock(),document.body.classList.add(`framing`),this.controls.canvas.style.filter=Cy[this.filter],this.position(),this.aim(e,t),n&&this.alignPortrait(),this.thumbnail(),this.shots.loading&&this.shots.ready.then(()=>{this.active&&this.thumbnail()}),this.clean(!1)}position(e=!1){let t=this.player.hit.s,n=this.seated?4:W.findIndex(e=>Math.abs(e.s-t)<36),r=this.portrait&&Math.hypot(this.player.x-this.portrait.x,this.player.z-this.portrait.z)>11;if(!e||r||this.index!==n||this.atPeak!==t>=xu){if(r&&(this.portrait.posing=!1,this.portrait=this.portraitShot=null),this.index=n,this.atPeak=t>=xu,J(`moon`).hidden=this.index!==4||t<xu||!!this.portrait,J(`vista`).hidden=this.moonlit||!!this.portrait||this.index<0&&!this.subject,!J(`vista`).hidden){let e=this.recommended||this.subject?`回到走拍`:`${W[this.index].name.split(` · `).pop()}取景`,t=J(`vista`).querySelector(`span`);t.textContent!==e&&(t.textContent=e)}J(`portrait-aim`).hidden=!this.portrait,document.body.classList.toggle(`walk-shot`,this.walking)}}options(e){J(`photo-tray`).hidden=!e,J(`photo-options`).setAttribute(`aria-expanded`,String(e)),e?J(`toast`).classList.remove(`show`):J(`photo-tray`).contains(document.activeElement)&&J(`photo-options`).focus({preventScroll:!0})}zoom(e){this.camera.zoom=e,this.camera.updateProjectionMatrix(),J(`zoom`).textContent=`${e}×`,J(`zoom`).setAttribute(`aria-label`,`当前 ${e} 倍，切换焦距`)}moon(e){e===this.moonlit||J(`moon`).hidden||(this.controls.release(),this.options(!1),e?(this.dayPosition.copy(this.camera.position),this.dayView.copy(this.camera.quaternion),this.dayZoom=this.camera.zoom,this.zoom(1),ky(this.camera,4)):(this.camera.position.copy(this.dayPosition),this.camera.quaternion.copy(this.dayView),this.zoom(this.dayZoom)),this.moonlit=e,J(`moon`).setAttribute(`aria-pressed`,String(e)),J(`moon`).querySelector(`span`).textContent=e?`回到清晨`:`看月夜`,(e?this.el.querySelector(`.finder-row`):J(`photo-tray`).querySelector(`.finder-tools`)).append(J(`moon`)),this.position(),this.refresh())}aim(e,t=``){this.controls.release(),this.options(!1),this.subject=t,this.recommended=e,e?(this.footZoom=this.camera.zoom,this.zoom(1),ky(this.camera,this.index,this.seated)):(this.zoom(this.footZoom||1),this.footZoom=null,this.player.syncCamera()),this.position(),this.refresh()}alignPortrait(){let{player:e,portrait:t}=this;if(!t)return;J(`toast`).classList.remove(`show`);let n=Math.hypot(e.x-t.x,e.z-t.z);e.yaw=Math.atan2(e.x-t.x,e.z-t.z),e.pitch=Math.atan2(t.y+1.01-this.camera.position.y,n),e.syncCamera(),this.zoom(n<2.4?1:n<3.7?1.5:2),this.options(!1),this.refresh()}portraitInFrame(){if(!this.portrait)return!1;let{x:e,y:t,z:n}=this.portrait,r=new z(e,t+1.48,n);return r.distanceTo(this.camera.position)>11?!1:(this.camera.updateMatrixWorld(),r.project(this.camera),r.z>-1&&r.z<1&&Math.abs(r.x)<.94&&Math.abs(r.y)<.93)}thumbnail(){let e=this.shots.list.at(-1);J(`last-photo`).hidden=!e,e&&(J(`last-photo`).querySelector(`img`).src=e.thumb)}review(e){if(!e||!this.active||this.story)return;this.options(!1),this.reviewing=e;let t=this.shots.list,n=t.indexOf(e);J(`review-name`).textContent=`${e.label}　${n+1} / ${t.length}`,e.full.setAttribute(`aria-label`,e.label),J(`review-image`).replaceChildren(e.full),J(`review-prev`).hidden=J(`review-next`).hidden=t.length<2,J(`show-portrait`).hidden=e!==this.portraitShot,J(`photo-review`).classList.remove(`hidden`),this.focusSheet(J(`photo-review`)),this.position(),J(`toast`).classList.remove(`show`)}turn(e){let t=this.shots.list;t.length<2||(this.review(t[(t.indexOf(this.reviewing)+e+t.length)%t.length]),J(e>0?`review-next`:`review-prev`).focus({preventScroll:!0}))}hideReview(){this.reviewing=null,J(`photo-review`).classList.add(`hidden`),J(`review-image`).replaceChildren(),this.focusSheet(null),this.clean(!1)}clean(e){this.controls.release(),this.options(!1),this.el.hidden=e,this.position(),e&&J(`toast`).classList.remove(`show`),e?this.controls.canvas.focus():J(`shutter`).focus({preventScroll:!0})}update(e){if(this.reviewing)return!1;if(this.walking){let t=this.player.update(e,!0);return this.player.moved&&this.position(!0),t}let{x:t,y:n}=this.controls.consumeLook(this.look);return this.story?this.story.move(t,n,e):(this.camera.rotation.y-=t,this.camera.rotation.x=L.clamp(this.camera.rotation.x-n,-1.25,1.25),this.recommended||this.moonlit||this.subject||this.seated||(this.player.yaw=this.camera.rotation.y,this.player.pitch=this.camera.rotation.x),!!(t||n))}close(){this.reviewing&&this.hideReview(),this.moonlit&&this.moon(!1),this.onClose?.(),this.active=!1,this.footZoom=this.portrait=this.portraitShot=null,this.el.hidden=!0,this.controls.canvas.style.filter=``,this.controls.release(),this.zoom(1),this.player.syncCamera(),document.body.classList.remove(`framing`,`walk-shot`),this.controls.canvas.focus(),this.refresh()}},jy=1.62,My=4.6,Ny=2.4,Py=.3,Fy=2.5,Iy=1.25,Ly=.72,Ry=2,zy=.02,By=3,Vy=.25,Hy=6,Uy=(e,t,n)=>Math.min(n,Math.max(t,e)),Wy=(e,t,n)=>{let r=Uy((n-e)/(t-e),0,1);return r*r*(3-2*r)},Gy=e=>Math.atan2(Math.sin(e),Math.cos(e)),Ky=class{constructor(e,t){this.camera=e,this.controls=t,e.rotation.order=`YXZ`,this.x=0,this.z=0,this.y=0,this.yaw=0,this.pitch=0,this.hit=wu(),this.moved=0,this.obstacles=[],this.wantsPause=()=>!0,this.reaches=()=>!0,this.onStep=null,this.onFootfall=null,this._next=wu(),this._target=wu(),this._look={x:0,y:0},this._autoDir=0,this._heading=0,this._lookOffset=0,this._recenter=!1,this._reducedMotion=globalThis.matchMedia?.(`(prefers-reduced-motion: reduce)`),this._stride=0,this._pace=.5,this._bob=0,this._left=!1,this._gait=0,this._turnTo=null,this._turnPitch=0,this._offered=null,this._callFor=0,this._step={x:0,z:0,dirX:0,dirZ:0,tx:0,tz:0,slope:0,left:!1,route:0,s:0,stairs:!1},this.placeAt(0,Cu)}placeAt(e,t){let n=Du(e,t,this.hit);this.x=n.cx,this.z=n.cz,this.y=n.y,this.yaw=Math.atan2(-n.tx,-n.tz),this.pitch=0,this.moved=0,this._autoDir=0,this._followSlope=!1,this._stride=0,this._pace=.5,this._gait=0,this._bob=0,this._turnTo=null,this._offered=null,this._callFor=0,this.controls.cancelAuto(),this.syncCamera()}update(e,t=!1){let n=this.controls,r=this.hit,i=!1;this._forget(),n.auto&&this._autoDir===0&&this._beginAuto();let a=n.consumeLook(this._look);this.pitch=Uy(this.pitch-a.y,-1.25,Iy),(a.x||a.y||this._reducedMotion?.matches)&&(this._followSlope=!1);let o=t?.44:n.fast?Ny:n.auto?this.passing?.(this._autoDir)??1:1,s=My*(1-.35*Wy(.15,.55,Math.abs(r.slope)))*o,c=this.x,l=this.z;if(n.auto){(a.x!==0||a.y!==0)&&(this._recenter=!1),this._lookOffset-=a.x,this._recenter&&(this._lookOffset*=Math.exp(-2.5*e));let t=this._autoDir,i=t>0?this._shopHere():null;this._callFor=i?this._callFor+e:0,i&&this._callFor>Hy&&(this._offered=i);let o=i?Uy(r.s,i.deskS-3,i.deskS):r.s+t*Fy,u=Du(r.route,o,this._target),d=u.cx-c,f=u.cz-l,p=Math.hypot(d,f);if(p>.001){let t=Math.min(p,s*e);c+=d/p*t,l+=f/p*t}let m=Math.atan2(-r.tx*t,-r.tz*t);this._heading+=Gy(m-this._heading)*(1-Math.exp(-4*e)),this.yaw=this._heading+this._lookOffset,this._followSlope&&this._lookAlongSteps(e),t<0&&r.s<.6&&n.cancelAuto()}else{if(this._autoDir=0,(t||a.x!==0||a.y!==0||n.moveX!==0||n.moveY!==0)&&(this._turnTo=null),this._turnTo!==null){let t=Gy(this._turnTo-this.yaw);this.yaw+=t*(1-Math.exp(-3.2*e)),this.pitch+=(this._turnPitch-this.pitch)*(1-Math.exp(-3.2*e)),Math.abs(t)<.01&&Math.abs(this._turnPitch-this.pitch)<.01&&(this._turnTo=null)}this.yaw-=a.x;let r=Math.sin(this.yaw),i=Math.cos(this.yaw);c+=(-r*n.moveY+i*n.moveX)*s*e,l+=(-i*n.moveY-r*n.moveX)*s*e}let u=ju(c,l,r,this._next),d=Math.max(.25,u.w-Py);if(u.d>d){let e=d/u.d;c=u.cx+(c-u.cx)*e,l=u.cz+(l-u.cz)*e}for(let e of this.obstacles){let t=c-e.x,n=l-e.z;if(e.hx!==void 0){let r=t*e.ax+n*e.az,i=n*e.ax-t*e.az,a=e.hx-Math.abs(r),o=e.hz-Math.abs(i);if(a<=0||o<=0)continue;let s=a<o?Math.sign(r||1)*a:0,u=a<o?0:Math.sign(i||1)*o;c+=s*e.ax-u*e.az,l+=s*e.az+u*e.ax;continue}let r=Math.hypot(t,n);r<e.r&&r>1e-4&&(c=e.x+t/r*e.r,l=e.z+n/r*e.r)}let f=c-this.x,p=l-this.z,m=Math.hypot(f,p);this.moved=m,this.x=c,this.z=l,Object.assign(r,u),this.y+=(r.y-this.y)*(1-Math.exp(-18*e));let h=Math.abs(r.slope)>.14,g=(h?.56:Ly)*(n.fast?1.35:1),_=m>.3*e;if(this._gait+=(+!!_-this._gait)*(1-Math.exp(-8*e)),this._stride+=m,this._stride>=g&&m>1e-6){this._stride%=g,this._left=!this._left;let e=this._step;e.x=c,e.z=l,e.dirX=f/m,e.dirZ=p/m,e.left=this._left,e.route=r.route,e.s=r.s,e.tx=r.tx,e.tz=r.tz,e.slope=r.slope,e.stairs=h,this.onStep?.(e)}if(_?(this._pace+=m/(s*e)*Math.min(1.3,Math.sqrt(o))*(h?.9:1)*Ry*e,this._pace>=1&&(this._pace=this._pace%1-(Math.random()-.5)*.12,this.onFootfall?.(h))):this._gait<.05&&(this._pace=.5),this._bob=t?0:Math.sin(Math.max(0,this._pace)*Math.PI)*zy*this._gait,n.auto&&this._autoDir>0){let e=r.s>bu[r.route].length-.6,t=this._pauseAtShop(),a=this.pauseForPerson?.(t);(t||a||e)&&(n.cancelAuto(),i=!0,a&&this.lookTowards(a,t?.8:1),this.onAutoStop?.(t,a,e))}return n.auto||(this._autoDir=0),n.auto||i||!_&&a.x===0&&a.y===0||this.controls.onManualMove?.(),this.syncCamera(),_||a.x!==0||a.y!==0}_lookAlongSteps(e){let{route:t,s:n}=this.hit,r=this._autoDir,i=(Du(t,n+r*18,this._target).y-Du(t,n-r*9,this._target).y)/27,a=i<0?Wy(.145,.32,-i):Wy(.25,.4,i),o=Uy(Math.atan(i)*a*(i<0?.91:.71),-.425,.36),s=.14*e;this.pitch+=Uy((o-this.pitch)*(1-Math.exp(-1.3*e)),-s,s)}lookTowards(e,t=1){if(!this._recenter||this._reducedMotion?.matches)return;let n=this._turnTo??this.yaw,r=Math.atan2(this.x-e.x,this.z-e.z);this._turnTo=n+Gy(r-n)*t;let i=Math.hypot(this.x-e.x,this.z-e.z),a=i<3?1.05:1.35;this._turnPitch=Uy(Math.atan2(e.y+a-this.y-jy,i),-.4,.4)}_beginAuto(){let e=this.hit,t=-Math.sin(this.yaw)*e.tx-Math.cos(this.yaw)*e.tz;this._autoDir=t<-.5?-1:1,this._heading=Math.atan2(-e.tx*this._autoDir,-e.tz*this._autoDir),this._lookOffset=Gy(this.yaw-this._heading),this._recenter=!0,this._followSlope=this._followSlope||Math.abs(this.pitch)<.035,this._turnTo=null,this._callFor=0;let n=this._shopHere();n&&this.reaches(n,0)&&(this._offered=n)}_shopHere(){let{route:e,s:t}=this.hit;for(let e of W)if(t>=e.deskS-3&&t<=e.deskS+By&&this.expectsShop(e))return e;return null}expectsShop(e){return e.route===this.hit.route&&e!==this._offered&&this.wantsPause(e)}_pauseAtShop(){let e=this._shopHere();if(e&&this.reaches(e,Vy))return this._offered=e,this._turnTo=e===W.at(-1)?null:this._towardDesk(e),this._turnPitch=0,e}_forget(){let e=this._offered;if(!e)return;let{route:t,s:n}=this.hit;(e.route!==t||n<e.deskS-3-3||n>e.deskS+By+2||!this.controls.auto&&!this.reaches(e,0))&&(this._offered=null)}_towardDesk(e){let t=Du(e.route,e.deskS,this._target),n=t.cx+t.tz*e.deskOff,r=t.cz-t.tx*e.deskOff;return Math.atan2(this.x-n,this.z-r)}faceDesk(e){this.yaw=this._towardDesk(e),this._offered=e,this.syncCamera()}syncCamera(){this.camera.position.set(this.x,this.y+jy+this._bob,this.z),this.camera.rotation.set(this.pitch,this.yaw,0)}},qy={hiker:`天还黑，脚慢些。`,sweeper:`小心这级台阶。`,tourist:`你也来看这棵松？`,porter:`歇歇脚吧。`,drinker:`茶还热着呢。`,shooter:`你看，树梢亮了。`,roper:`当心帽子！`,pointer:`快看那边！`,watcher:`这儿还有位置。`,sitter:`喝口热的？`};function Jy(e,t,n,r){let i=e.filter(e=>Number.isFinite(e.s)).map(e=>({actor:e,shop:W.find(t=>Math.abs(t.deskS-3-e.s)<1)}));function a(e){if(e<=0||n.passBy)return 1;let r=i.find(({actor:e})=>{let n=e.s-t.hit.s;return n>=0&&n<=10&&o(e)});return!r||r.shop&&t.expectsShop(r.shop)?1:.34+.66*Math.max(0,(r.actor.s-t.hit.s-4)/6)}function o(e){return!n.visits[e.who]&&!n.pauses.includes(e.who)}function s(e){if(!n.passBy)for(let{actor:a,shop:s}of i){let i=a.s-t.hit.s;if(!(!(e&&e===s)&&(i<0||i>4.6||s&&t.expectsShop(s)))&&!(!o(a)||Math.hypot(a.x-t.x,a.z-t.z)>8||Math.abs(a.y-t.y)>=5))return n.pauses.push(a.who),r.pinned=a.who,a.welcoming=5,a.attend=6,a.since=0,a}}return{ahead:a,pause:s}}function Yy(e,t,n,r,i,a,o){let s=document.getElementById(`greeting`),c=s.querySelector(`span`),l=new z,u=null;function d(t,n){return l.set(t.x,t.y+n,t.z).project(e),l.z<=-1||l.z>=1?!1:(l.x=(1+l.x)*innerWidth/2,l.y=(1-l.y)*innerHeight/2,!0)}function f(r,i){if(o())return;e.updateMatrixWorld();let a,s=1/0;for(let o of n?.actors??[]){let n=Math.hypot(t.x-o.x,t.z-o.z);if(n>(o.s==null?12:10.5)||Math.abs(t.y-o.y)>5||!o.figure.visible||n>=s)continue;let c=o.who===`sitter`?1.5:1.76;if(!d(o,c*.52))continue;let u=innerHeight*.5/(Math.tan(e.getEffectiveFOV()*Math.PI/360)*Math.max(n,.65));Math.abs(r-l.x)<=Math.max(23,u*.38)&&Math.abs(i-l.y)<=Math.max(26,u*c*.56)&&(s=n,a=o)}return a}function p(e){!e||o()||Math.hypot(t.x-e.x,t.z-e.z)>(e.s==null?12.3:11.5)||a({actor:e,id:e.who})}s.onclick=()=>p(u);function m(){let e=r.current?.actor;if(!e||o()||i.visits[e.who]||!e.figure.visible||!d(e,e.who===`sitter`?1.7:1.95)||l.y<104||l.y>innerHeight-118){s.hidden=!0;return}let t=l.x<5?`left`:l.x>innerWidth-5?`right`:``;if(t&&r.pinned!==e.who){s.hidden=!0;return}if(e!==u||s.hidden||s.dataset.edge!==t){u=e,s.dataset.edge=t;let n=e.who===`tourist`&&i.mitt===1?`你捡到手套了？`:qy[e.who];c.textContent!==n&&(c.textContent=n),s.setAttribute(`aria-label`,`${e.name}说，${n} 搭话`)}s.hidden=!1;let n=Math.min(innerWidth/2,96);s.style.left=`${Math.round(Math.max(n,Math.min(innerWidth-n,l.x)))}px`,s.style.top=`${Math.round(Math.max(80,l.y-50))}px`}return{update:m,personAt:f,talk:p}}var Xy={hiker:[[`我给你照个亮？`,`正好，扣子掉进雪里了。看，亮闪闪的那颗！`,`他拿杖尖拨了拨雪。灯一照，那颗小扣子就在靴尖旁边。`],[`山顶见！`,`好，认准这顶黄帽子。到时候我先跟你打招呼。`,`天还黑。只看清了一顶黄帽子，就约好了山顶见。`]],sweeper:[[`师傅，辛苦啦。`,`你看旁边那行小脚印。今天起得比我早的，只有它。`,`铲雪的师傅给我指了一行小爪印，弯弯地拐进了林子。`],[`您几点上来的？`,`月亮还挂在树上呢。扫完这几级，就该回去吃早饭了。`,`月亮还挂在树上时，师傅就开始扫这条路了。`]],tourist:[[`你在拍哪一枝？`,`伸得最长的那枝。每次到这儿，我总觉得它认得我。`,`她说那根长枝认得她。走过松树时，我也回头看了一眼。`],[`山顶见，好吗？`,`好呀。你要是先到了，记得给我留个看日出的位置。`,`我们约好，先到光明顶的那个人给另一个留个位置。`]],porter:[[`担子里装着什么？`,`一头是菜，一头是鸡蛋。你到山上吃碗面，说不定就碰见我挑的那颗蛋了。`,`师傅的扁担一头是菜，一头是鸡蛋。忽然想吃碗热面。`],[`在这儿歇多久？`,`等肩膀上这阵酸劲儿过去。你听，刚才只听见自己喘，这会儿能听见风了。`,`跟师傅一起歇了一会儿。喘气声小了，才听见风。`]],drinker:[[`今天喝的什么？`,`毛峰。老板说别急着喝，先闻闻，像不像刚下过雨的山？`,`她说热茶里有雨后的山。捧着杯子闻了闻，真有点像。`],[`手还冷吗？`,`左手暖了，正换右手呢。你也去要一杯吧。`,`她把茶杯从左手换到右手。杯口一阵一阵地冒着白气。`]],shooter:[[`我帮你拍一张？`,`好啊，连这棵树一起拍吧。我陪它站了一早上了。`,`我问他要不要拍张照片。他说，别忘了身后那棵树。`],[`哪儿拍得好看？`,`往前走两步，再回头拍。把近处的树枝留在画面边上，山就显得远了。`,`他教我把近处的树枝留在画面边上。再抬头，山果然远了。`]],roper:[[`捡过什么宝贝？`,`一本小画册。每页画的都是山，最后一页画的是我。后来还给那孩子了。`,`师傅捡过一本小画册，翻到最后一页，画的是他自己。`],[`您的手冷不冷？`,`刚收完绳子，手心热乎着呢。你把手套戴好，前头风更大。`,`师傅收好绳子，搓了搓手，提醒我前头风大。`]],pointer:[[`你在指哪座山？`,`最远那排，像笔尖的那座。刚才一眨眼，它从云里冒出来了。`,`顺着她的指尖看，一座笔尖似的山刚从云里冒出来。`],[`等了很久吗？`,`来的时候星星还在。等着等着，就只剩最亮的那一颗了。`,`她从满天星星，一直等到天上只剩一颗。`]],watcher:[[`想寄给一个朋友。`,`那就写“给你看我今天的早晨”。收信的人读到，也会跟着抬头吧。`,`聊到那张明信片。还没想好写什么，已经想到要寄给谁了。`],[`一起看一会儿？`,`嗯。相机先放进口袋吧，咱们就看一会儿。`,`我们都把相机收起来，在栏杆边安静地站了一会儿。`]],sitter:[[`我能喝一口吗？`,`好呀，拿杯把儿。搪瓷杯烫，得先吹一吹。`,`她把杯把儿转向我。茶还烫着，杯上的小太阳倒先出来了。`],[`这里风小些吗？`,`坐下来就好多了。你听，背后的松针在替我们挡风呢。`,`她说松针在替我们挡风。果然，坐下来就暖和了些。`]]},Zy=[[`前面怎么走？`,`顺着灯走。出了最窄的那道石缝，抬头就能看见一整片天。`,`灯是谁点的？`,`我出门时点上一盏，上头的师傅也点上一盏。隔着雾，就知道彼此都到了。`],[`书签是哪一枝？`,`伸得最远的那枝。没动树上的，是我照着窗外的样子画的。`,`教我认认它。`,`你看，那根枝条平平地伸出去，像有人把手搭在了老朋友的肩上。`],[`再坐一会儿`,`今早泡了毛峰，也煮了红糖姜茶。想喝哪一种？`,`暖暖手`,``],[`邮筒几点开？`,`等第一束光落到柜台上。趁这会儿，你也能挑张照片投给晨报。`,`我也来投稿。`,``],[`能进去歇歇吗？`,`往炉边坐。窗上结了冰花，我给你擦出了一小块，刚好够看日出。`,`在窗边坐一会儿`,``]];function Qy(e,t,n,r,i){let a=new Mn,o=new Mn,s=i.clone();s.rotation.set(0,Math.PI+.31,.085),s.position.set(0,.65,0),s.scale.setScalar(1),o.add(s);let c=new H(n.pillars[1],r.rock);c.position.set(.8,-39,-.45),c.scale.set(5.3,7.3,4.5),c.receiveShadow=!0,o.add(c);for(let[e,t,i,a,s,c]of[[0,-1.62,0,3.9,2.7,.3],[-2.3,-2.2,.8,2.5,2.3,1.4],[-4.1,-3.9,1.2,2.05,2.9,.43],[-1.5,-5.4,-1,5.1,4.4,1.26],[1.8,-1.4,2.5,2.7,2.7,0]]){let l=new H(n.boulders[Math.floor(c*2)],r.rock);l.position.set(e,t,i),l.scale.set(a,s,a*.9),l.rotation.y=c,l.receiveShadow=!0,o.add(l)}return a.add(o),e.add(a),{perch:o,frame(){let e=t.aspect<1,n=-Math.PI/3+(e?-.09:Math.min(.2,t.aspect*.1)),r=Math.tan(L.degToRad(t.fov/2))*12,i=r*t.aspect;t.position.copy(Hm(W[4].s,0,14)),t.position.x+=34,t.position.z-=20,t.rotation.set(e?-.23:-.072,n,0),a.position.copy(t.position),a.rotation.y=n,o.position.set(i*.83,e?-3.2:-r*.72,-12),o.scale.setScalar(Math.min(i/14.2,e?.87:1.08))},leave(){e.remove(a)}}}function $y(e,t,n,r){e.save(),e.translate(t,n),e.scale(r/220,r/220),e.lineCap=e.lineJoin=`round`;let i=(t,n,r=`#493436`)=>{e.strokeStyle=r,e.lineWidth=n,e.stroke(new Path2D(t))};e.fillStyle=`#543b39`,e.fill(new Path2D(`M218 14L193 32Q170 43 148 42L128 59L113 63L81 64L61 81L83 60L111 58L124 54L147 35Q174 38 186 28L216 5Z`)),i(`M215 10 Q177 44 146 38 L125 57 108 60`,2.2,`#947059`),i(`M185 32L155 24L129 25L114 17 M134 50L115 48L99 39L82 38L60 23`,2.3),i(`M112 60L91 77L55 87L36 101L22 103 M56 88L38 79L17 81 M157 39L130 74L114 83L94 105`,2.7),i(`M76 35L68 16L59 9 M56 87L35 91L26 87 M112 84L99 88L88 99 M159 24L145 11`,1.5),i(`M192 29 Q171 40 148 37 L134 48 M110 57L83 60L75 67`,4,`#fffefa`);for(let[t,n,r,i]of[[18,80,3,0],[26,103,4,1],[41,81,8,0],[61,84,13,1.9],[81,76,5,2],[67,32,4,0],[96,40,12,.3],[109,59,8,1],[116,18,5,0],[145,28,11,.6],[170,37,7,2],[187,29,4,2],[113,84,8,0],[99,101,4,0]]){e.save(),e.translate(t,n),e.rotate(i),e.scale(r,r);for(let t=0;t<5;t++)e.rotate(Math.PI*.4),e.fillStyle=[`#c72d3ad1`,`#971625e8`,`#cb333ccc`,`#b92430f2`,`#dc525bd6`][t],e.beginPath(),e.ellipse(0,-.56,.48,.58,-.14,0,Math.PI*2),e.fill();for(let t=0;t<7;t++)e.rotate(Math.PI*2/7),e.fillStyle=`#ffe4aa`,e.beginPath(),e.arc(0,.35-t%3*.04,.058,0,Math.PI*2),e.fill();e.restore()}i(`M166 42L166 66`,1.8,`#ae302b`),e.fillStyle=`#ba8037`,e.fill(new Path2D(`M154 87Q158 84 158 74Q166 57 174 74Q174 84 178 87Z`)),i(`M155 84L177 84 M161 74L171 74`,1.4,`#ffe29a`),i(`M166 88L166 94`,3.6),i(`M166 96Q160 106 164 114 M166 95L168 112`,3.2,`#bb2f2f`),e.restore()}var eb={xmlns:`http://www.w3.org/2000/svg`,width:24,height:24,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,"stroke-width":2,"stroke-linecap":`round`,"stroke-linejoin":`round`},tb=([e,t,n])=>{let r=document.createElementNS(`http://www.w3.org/2000/svg`,e);return Object.keys(t).forEach(e=>{r.setAttribute(e,String(t[e]))}),n?.length&&n.forEach(e=>{let t=tb(e);r.appendChild(t)}),r},nb=(e,t={})=>tb([`svg`,{...eb,...t},e]),rb=[[`path`,{d:`M8 3 4 7l4 4`}],[`path`,{d:`M4 7h16`}],[`path`,{d:`m16 21 4-4-4-4`}],[`path`,{d:`M20 17H4`}]],ib=[[`path`,{d:`M2 10v3`}],[`path`,{d:`M6 6v11`}],[`path`,{d:`M10 3v18`}],[`path`,{d:`M14 8v7`}],[`path`,{d:`M18 5v13`}],[`path`,{d:`M22 10v3`}]],ab=[[`path`,{d:`M12 7v14`}],[`path`,{d:`M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z`}]],ob=[[`path`,{d:`M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`}]],sb=[[`path`,{d:`M13.997 4a2 2 0 0 1 1.76 1.05l.486.9A2 2 0 0 0 18.003 7H20a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h1.997a2 2 0 0 0 1.759-1.048l.489-.904A2 2 0 0 1 10.004 4z`}],[`circle`,{cx:`12`,cy:`13`,r:`3`}]],cb=[[`path`,{d:`m15 18-6-6 6-6`}]],lb=[[`path`,{d:`m9 18 6-6-6-6`}]],ub=[[`path`,{d:`M12 2v2`}],[`path`,{d:`m4.93 4.93 1.41 1.41`}],[`path`,{d:`M20 12h2`}],[`path`,{d:`m19.07 4.93-1.41 1.41`}],[`path`,{d:`M15.947 12.65a4 4 0 0 0-5.925-4.128`}],[`path`,{d:`M13 22H7a5 5 0 1 1 4.9-6H13a3 3 0 0 1 0 6Z`}]],db=[[`path`,{d:`M10 2v2`}],[`path`,{d:`M14 2v2`}],[`path`,{d:`M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1`}],[`path`,{d:`M6 2v2`}]],fb=[[`circle`,{cx:`12`,cy:`12`,r:`1`}],[`circle`,{cx:`19`,cy:`12`,r:`1`}],[`circle`,{cx:`5`,cy:`12`,r:`1`}]],pb=[[`path`,{d:`M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0`}],[`circle`,{cx:`12`,cy:`12`,r:`3`}]],mb=[[`path`,{d:`M4 16v-2.38C4 11.5 2.97 10.5 3 8c.03-2.72 1.49-6 4.5-6C9.37 2 10 3.8 10 5.5c0 3.11-2 5.66-2 8.68V16a2 2 0 1 1-4 0Z`}],[`path`,{d:`M20 20v-2.38c0-2.12 1.03-3.12 1-5.62-.03-2.72-1.49-6-4.5-6C14.63 6 14 7.8 14 9.5c0 3.11 2 5.66 2 8.68V20a2 2 0 1 0 4 0Z`}],[`path`,{d:`M16 17h4`}],[`path`,{d:`M4 13h4`}]],hb=[[`path`,{d:`M10.5 3 8 9l4 13 4-13-2.5-6`}],[`path`,{d:`M17 3a2 2 0 0 1 1.6.8l3 4a2 2 0 0 1 .013 2.382l-7.99 10.986a2 2 0 0 1-3.247 0l-7.99-10.986A2 2 0 0 1 2.4 7.8l2.998-3.997A2 2 0 0 1 7 3z`}],[`path`,{d:`M2 9h20`}]],gb=[[`rect`,{width:`18`,height:`18`,x:`3`,y:`3`,rx:`2`}],[`path`,{d:`M3 9h18`}],[`path`,{d:`M3 15h18`}],[`path`,{d:`M9 3v18`}],[`path`,{d:`M15 3v18`}]],_b=[[`path`,{d:`M10.3 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10l-3.1-3.1a2 2 0 0 0-2.814.014L6 21`}],[`path`,{d:`m14 19 3 3v-5.5`}],[`path`,{d:`m17 22 3-3`}],[`circle`,{cx:`9`,cy:`9`,r:`2`}]],vb=[[`path`,{d:`m22 11-1.296-1.296a2.4 2.4 0 0 0-3.408 0L11 16`}],[`path`,{d:`M4 8a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2`}],[`circle`,{cx:`13`,cy:`7`,r:`1`,fill:`currentColor`}],[`rect`,{x:`8`,y:`2`,width:`14`,height:`14`,rx:`2`}]],yb=[[`path`,{d:`M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z`}],[`path`,{d:`M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12`}]],bb=[[`path`,{d:`m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7`}],[`rect`,{x:`2`,y:`4`,width:`20`,height:`16`,rx:`2`}]],xb=[[`path`,{d:`M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z`}],[`path`,{d:`M15 5.764v15`}],[`path`,{d:`M9 3.236v15`}]],Sb=[[`path`,{d:`M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719`}]],Cb=[[`path`,{d:`M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401`}]],wb=[[`path`,{d:`m8 3 4 8 5-5 5 15H2L8 3z`}],[`path`,{d:`M4.14 15.08c2.62-1.57 5.24-1.43 7.86.42 2.74 1.94 5.49 2 8.23.19`}]],Tb=[[`path`,{d:`M15 18h-5`}],[`path`,{d:`M18 14h-8`}],[`path`,{d:`M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-4 0v-9a2 2 0 0 1 2-2h2`}],[`rect`,{width:`8`,height:`4`,x:`10`,y:`6`,rx:`1`}]],Eb=[[`path`,{d:`M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4`}],[`path`,{d:`M2 6h4`}],[`path`,{d:`M2 10h4`}],[`path`,{d:`M2 14h4`}],[`path`,{d:`M2 18h4`}],[`path`,{d:`M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z`}]],Db=[[`path`,{d:`M3 7V5a2 2 0 0 1 2-2h2`}],[`path`,{d:`M17 3h2a2 2 0 0 1 2 2v2`}],[`path`,{d:`M21 17v2a2 2 0 0 1-2 2h-2`}],[`path`,{d:`M7 21H5a2 2 0 0 1-2-2v-2`}]],Ob=[[`path`,{d:`M10 5H3`}],[`path`,{d:`M12 19H3`}],[`path`,{d:`M14 3v4`}],[`path`,{d:`M16 17v4`}],[`path`,{d:`M21 12h-9`}],[`path`,{d:`M21 19h-5`}],[`path`,{d:`M21 5h-7`}],[`path`,{d:`M8 10v4`}],[`path`,{d:`M8 12H3`}]],kb=[[`path`,{d:`M15.236 22a3 3 0 0 0-2.2-5`}],[`path`,{d:`M16 20a3 3 0 0 1 3-3h1a2 2 0 0 0 2-2v-2a4 4 0 0 0-4-4V4`}],[`path`,{d:`M18 13h.01`}],[`path`,{d:`M18 6a4 4 0 0 0-4 4 7 7 0 0 0-7 7c0-5 4-5 4-10.5a4.5 4.5 0 1 0-9 0 2.5 2.5 0 0 0 5 0C7 10 3 11 3 17c0 2.8 2.2 5 5 5h10`}]],Ab=[[`path`,{d:`M12 2v8`}],[`path`,{d:`m4.93 10.93 1.41 1.41`}],[`path`,{d:`M2 18h2`}],[`path`,{d:`M20 18h2`}],[`path`,{d:`m19.07 10.93-1.41 1.41`}],[`path`,{d:`M22 22H2`}],[`path`,{d:`m8 6 4-4 4 4`}],[`path`,{d:`M16 18a4 4 0 0 0-8 0`}]],jb=[[`path`,{d:`m17 14 3 3.3a1 1 0 0 1-.7 1.7H4.7a1 1 0 0 1-.7-1.7L7 14h-.3a1 1 0 0 1-.7-1.7L9 9h-.2A1 1 0 0 1 8 7.3L12 3l4 4.3a1 1 0 0 1-.8 1.7H15l3 3.3a1 1 0 0 1-.7 1.7H17Z`}],[`path`,{d:`M12 22v-3`}]],Mb={BookOpen:ab,Camera:sb,CloudSun:ub,SlidersHorizontal:Ob,Ellipsis:fb,Footprints:mb,ArrowLeftRight:rb,X:[[`path`,{d:`M18 6 6 18`}],[`path`,{d:`m6 6 12 12`}]],Scan:Db,Eye:pb,Mail:bb,Images:vb,ImageDown:_b,NotebookPen:Eb,Moon:Cb,MessageCircle:Sb,Grid3x3:gb,ChevronLeft:cb,ChevronRight:lb};function Nb(e){for(let e of document.querySelectorAll(`[data-symbol]`)){let t=nb(Mb[e.dataset.symbol]);t.setAttribute(`aria-hidden`,`true`),e.replaceWith(t)}let t=[`tools`,`actions`,`walk-btn`,`stick-zone`,`sound-panel`,`greeting`,`finder`];function n(n){document.body.classList.toggle(`reading`,!!n);for(let e of t)document.getElementById(e).inert=!!n;n?(e.release(),e.pointerLocked&&document.exitPointerLock(),n.tabIndex=-1,n.focus({preventScroll:!0})):e.canvas.focus({preventScroll:!0})}return n(document.getElementById(`start`)),document.addEventListener(`keydown`,e=>{if(e.key!==`Tab`)return;let t=document.querySelector(`.sheet:not(.hidden), #start:not(.hidden), #story:not([hidden])`)??document.querySelector(`#finder:not([hidden])`);if(!t)return;let n=[...t.querySelectorAll(`button:not(:disabled), input`)].filter(e=>e.getClientRects().length),r=e.shiftKey?n[0]:n.at(-1);document.activeElement!==r&&document.activeElement!==t&&t.contains(document.activeElement)||(e.preventDefault(),(e.shiftKey?n.at(-1):n[0])?.focus())}),n}var Pb=8,Fb=(e,t)=>`${e},${t}`;function Ib(e=[]){let t=new Float32Array(360),n=new Float32Array(360),r=new Float32Array(120),i=new Float32Array(120),a=new Float32Array(120),o=new Float32Array(120),s=new Float32Array(120);t.fill(1e6);let c=new Map;for(let t of e){let e=Fb(Math.floor(t.x/Pb),Math.floor(t.z/Pb)),n=c.get(e);n||c.set(e,n=[]),n.push(t)}let l=new Pr,u=new br(t,3),d=new br(s,1),f=new br(o,1);u.setUsage(Ge),d.setUsage(Ge),f.setUsage(Ge),l.setAttribute(`position`,u),l.setAttribute(`aFade`,d),l.setAttribute(`aSeed`,f);let p=new qa({uniforms:{uScale:{value:600},uTime:{value:0},uDay:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute float aFade;
      attribute float aSeed;
      uniform float uScale;
      uniform float uTime;
      varying float vFade;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * 2.1 + aSeed * 18.0) * 0.08;
        p.z += cos(uTime * 1.7 + aSeed * 13.0) * 0.08;
        vec4 mv = viewMatrix * vec4(p, 1.0);
        float depth = max(-mv.z, 0.15);
        float size = uScale * (0.052 + aSeed * 0.055) / depth;
        gl_PointSize = clamp(size, 1.5, 18.0);
        vFade = aFade * smoothstep(0.25, 0.85, depth) * clamp(size * 0.65, 0.45, 1.0);
        gl_Position = projectionMatrix * mv;
      }
    `,fragmentShader:`
      uniform float uDay;
      varying float vFade;
      void main() {
        if (vFade <= 0.005) discard;
        float d = length(gl_PointCoord - 0.5) * 2.0;
        if (d > 1.0) discard;
        float soft = 1.0 - smoothstep(0.32, 1.0, d);
        vec3 color = mix(vec3(0.72, 0.80, 0.94), vec3(0.97, 0.99, 1.0), clamp(uDay, 0.0, 1.0));
        gl_FragColor = vec4(color, soft * vFade * 0.86);
      }
    `}),m=new qi(l,p);m.frustumCulled=!1,m.renderOrder=10;let h=0,g=0,_=0;function v(e,t,n){let r=Math.floor(e/Pb),i=Math.floor(t/Pb),a=null,o=1/0;for(let s=-1;s<=1;s++)for(let l=-1;l<=1;l++){let u=c.get(Fb(r+s,i+l));if(u)for(let r of u){if(r.y1<n+.5||r.y0>n+3.2)continue;let i=Math.hypot(r.x-e,r.z-t);i<r.r+1.85&&i<o&&(a=r,o=i)}}return a}let y=[],b;for(let{start:e,interactive:t}of[{start:270},{start:845,interactive:!0},{start:981}]){let n=wu();for(let r=e;r<e+115;r+=.75){Du(0,r,n);let e=v(n.cx,n.cz,n.y);if(!e)continue;let i={s:r-5,canopy:e,x:n.cx,z:n.cz,y:n.y,tx:n.tx,tz:n.tz,done:!1};y.push(i),t&&(b=i);break}}function x(e,c,l,p,m=22){let g=p.y,v=c+(e.x-c)*.4+p.tx*.75,y=l+(e.z-l)*.4+p.tz*.75,b=Math.min(g+3.4,e.y1),x=Math.max(g+1.5,Math.min(b-.3,e.y0+.25));for(let e=0;e<m;e++){let e=h;h=(h+1)%120;let c=Math.random()*Math.PI*2,l=Math.random()*.65;t[e*3]=v+Math.cos(c)*l,t[e*3+1]=x+Math.random()*Math.max(.4,b-x),t[e*3+2]=y+Math.sin(c)*l,n[e*3]=(Math.random()-.5)*.42,n[e*3+1]=-(.45+Math.random()*.65),n[e*3+2]=(Math.random()-.5)*.42,a[e]=g-.05,i[e]=r[e]=2.1+Math.random()*1.1,o[e]=Math.random(),s[e]=1}return _=Math.min(120,_+m),u.needsUpdate=!0,d.needsUpdate=!0,f.needsUpdate=!0,{x:v,z:y,y:(x+b)/2-.5}}function S(){if(b)return b.done=!0,g=2,x(b.canopy,b.x,b.z,b,83)}function C(e,o,c,l,f,m=600,h=1){if(!(e>0))return;if(p.uniforms.uTime.value+=e,p.uniforms.uScale.value=m,p.uniforms.uDay.value=h,g=Math.max(0,g-e),c&&o&&!o.cleft&&g<=0)for(let e of y)e.done||Math.abs(o.s-e.s)>.65||(e.done=!0,x(e.canopy,e.x,e.z,e),g=2);if(c&&o&&!o.cleft&&o.w>0&&Math.abs(o.lateral)>Math.max(.45,o.w*.42)&&g<=0){let e=v(l,f,o.y);e&&(x(e,l,f,o),g=1.35+Math.random()*1.1)}if(_<=0)return;let b=0;for(let o=0;o<120;o++){if(r[o]<=0)continue;r[o]-=e;let c=o*3;if(r[o]<=0||t[c+1]<=a[o])r[o]=0,s[o]=0,t[c]=t[c+1]=t[c+2]=1e6;else{t[c]+=n[c]*e,t[c+1]+=n[c+1]*e,t[c+2]+=n[c+2]*e,n[c+1]-=.35*e;let a=r[o]/i[o];s[o]=Math.min(1,a*2.6)*Math.min(1,(1-a)*6+.35),b++}}_=b,u.needsUpdate=!0,d.needsUpdate=!0}return{points:m,gusts:y,branch:b,shake:S,update:C,canopyCount:e.length,get activeCount(){return _}}}var Lb=120,Rb=.31,zb=.135,Bb=.11,Vb=class{constructor(e){let t=new Fa(zb,Rb);this.tracks=new Di(new Float32Array(240),2),t.setAttribute(`track`,this.tracks),this.snow={value:0},t.rotateX(-Math.PI/2);let n=new qa({uniforms:{...Zu,uTint:{value:new B(.6,.67,.83)},uAccumulation:this.snow},transparent:!0,depthWrite:!1,blending:5,blendSrc:200,blendDst:202,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4,vertexShader:`
        attribute vec2 track;
        uniform float uAccumulation;
        varying float vDepth;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        void main() {
          vUv = uv;
          vDepth = max(0.0, track.y - (uAccumulation - track.x));
          vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
          vWorldPos = world.xyz;
          gl_Position = projectionMatrix * viewMatrix * world;
        }
      `,fragmentShader:`
        varying float vDepth;
        uniform vec3 uTint;
        varying vec2 vUv;
        varying vec3 vWorldPos;
        ${Qu}
        void main() {
          // 鞋印的形状：前掌一个大椭圆，后跟一个小一点的椭圆，中间连在一起，腰身略收
          vec2 sole = (vUv - vec2(0.5, 0.66)) / vec2(0.45, 0.33);
          vec2 heel = (vUv - vec2(0.5, 0.27)) / vec2(0.35, 0.26);
          float shape = 1.0 - smoothstep(0.72, 1.0, min(length(sole), length(heel)));
          // 鞋底的人字纹只在近处显出来。
          float tread = fract(9.0 * vUv.y - 0.82 * abs(vUv.x - 0.5));
          float groove = smoothstep(0.18, 0.32, tread) * (1.0 - smoothstep(0.57, 0.72, tread));
          shape *= 1.0 - 0.42 * groove * (1.0 - smoothstep(1.5, 5.0, length(vWorldPos - cameraPosition)));
          // 走远了、被雾遮住了，脚印也就看不出来了
          float far = length(vWorldPos - cameraPosition);
          float seen = (1.0 - smoothstep(22.0, 40.0, far)) * (1.0 - atmosphereAmount(vWorldPos));
          gl_FragColor = vec4(mix(vec3(1.0), uTint, shape * seen * vDepth), 1.0);
        }
      `});this.mesh=new Fi(t,n,Lb),this.mesh.count=0,this.mesh.frustumCulled=!1,this.mesh.renderOrder=1,e.add(this.mesh),this._next=0,this._cell={},this._m=new rn,this._forward=new z,this._right=new z,this._up=new z}update(e,t){this.falling=t,this.snow.value+=e*t*t/19}add(e){let t=Mf(e.route,e.s,this._cell),n=e.x,r=e.z,i=0;if(t.flat){let i=(t.to-t.from-Rb)/2,a=(t.from+t.to)/2,o=(i>0?Math.min(a+i,Math.max(a-i,e.s)):a)-e.s;n+=e.tx*o,r+=e.tz*o}else i=e.slope*(e.dirX*e.tx+e.dirZ*e.tz);let a=e.left?-.11:Bb;n-=e.dirZ*a,r+=e.dirX*a;let o=this._forward.set(e.dirX,i,e.dirZ).normalize(),s=this._right.crossVectors(o,this._up.set(0,1,0)).normalize(),c=this._up.crossVectors(s,o);this._m.makeBasis(s,c,o.negate()).setPosition(n,t.y+.012,r),this.tracks.setXY(this._next,this.snow.value,(e.stairs?.64:.8)+.18*(this.falling||0)),this.tracks.needsUpdate=!0,this.mesh.setMatrixAt(this._next,this._m),this.mesh.instanceMatrix.needsUpdate=!0,this._next=(this._next+1)%Lb,this.mesh.count=Math.min(Lb,this.mesh.count+1)}},Hb=1.5;function Ub(e,t,n,r,i){let a=new B(t),o=new Float32Array(e.getAttribute(`position`).count*3);for(let e=0;e<o.length;e+=3)a.toArray(o,e);return e.setAttribute(`color`,new br(o,3)),e.deleteAttribute(`uv`),e.translate(n,r,i),e}var Wb=(e,t,n,r,i,a,o)=>Ub(new Ia(1,10,8).scale(i,a,o),e,t,n,r),Gb=e=>zd(e.map(e=>e.toNonIndexed())),Kb=10514251,qb=7622714,Jb=15655114,Yb=1511951,Xb=[0,.05,-.08];function Zb(){let e=e=>Ub(new ra(.014,.036,5),qb,e,.224,.04),t=Gb([Wb(Kb,0,.085,-.01,.062,.078,.085),Wb(Jb,0,.08,.036,.044,.06,.05),Wb(Kb,0,.175,.055,.047,.044,.05),Wb(Jb,0,.16,.098,.022,.019,.022),Wb(Yb,.031,.186,.083,.009,.011,.009),Wb(Yb,-.031,.186,.083,.009,.011,.009),e(.026),e(-.026),Wb(Kb,.05,.036,0,.03,.036,.05),Wb(Kb,-.05,.036,0,.03,.036,.05),Wb(qb,.028,.105,.086,.014,.022,.014),Wb(qb,-.028,.105,.086,.014,.022,.014)]),[n,r,i]=Xb,a=new ma([[.05,-.085],[.1,-.13],[.17,-.152],[.24,-.138],[.29,-.098],[.302,-.052]].map(([e,t])=>new z(0,e-r,t-i))),o=[];for(let e=0;e<=13;e++){let t=e/13,n=a.getPoint(t),r=.028+.024*Math.sin(Math.PI*t**.8);o.push(Wb(t>.9?Jb:t<.3?qb:Kb,n.x,n.y,n.z,r,r,r))}return{body:t,tail:Gb(o)}}var Qb=4.2,$b=24,ex=3.6,tx=-1,nx=class{constructor(e,t,n,r,i,a){this.spots=n,this.home=r,this.hide=i,this.at=r,this.phase=a,this.root=new Mn,this.pose=new Mn,this.tail=new H(e.tail,t),this.tail.position.set(...Xb),this.pose.add(new H(e.body,t),this.tail),this.root.add(this.pose),this.root.scale.setScalar(Hb),this.root.position.copy(this._spot(r)),this.yaw=a*6.28,this._from=new z,this._to=new z,this._run=1,this._length=1}_spot(e){return e===tx?this.hide:this.spots[e]}_go(e){this._from.copy(this.root.position),this._to.copy(this._spot(e)),this._length=Math.max(.5,this._from.distanceTo(this._to)),this._run=0,this.at=e,this.yaw=Math.atan2(this._to.x-this._from.x,this._to.z-this._from.z)}update(e,t,n,r){let i=this.root.position;if(this._run<1){this._run=Math.min(1,this._run+ex*e/this._length);let t=this._run,n=Math.max(1,Math.round(this._length/.8));i.lerpVectors(this._from,this._to,t),i.y+=Math.abs(Math.sin(t*n*Math.PI))*.16,this.pose.rotation.x=.55,this.tail.rotation.x=-.95+Math.sin(t*n*Math.PI*2)*.15,this.root.rotation.y=this.yaw;return}let a=n.x-i.x,o=n.z-i.z,s=Math.hypot(a,o),c=Math.abs(n.y-i.y)<4;if(s<Qb&&c&&this.at!==tx){let e=this.at+(r<this.spots[this.at].s?1:-1);this._go(e>=0&&e<this.spots.length?e:tx);return}let l=this.spots[this.home];if(this.at!==this.home&&Math.hypot(n.x-l.x,n.z-l.z)>$b){this._go(this.home);return}let u=this.phase*40,d=s<9,f=(d?Math.atan2(a,o):this.yaw+Math.sin(t*.5+u)*.9)-this.root.rotation.y;f=Math.atan2(Math.sin(f),Math.cos(f)),this.root.rotation.y+=f*(1-Math.exp(-4*e));let p=Math.max(0,Math.sin(t*1.3+u))**12;this.tail.rotation.x=Math.sin(t*2.1+u)*.05-p*.45,this.pose.rotation.x=-.16*Math.max(0,Math.sin(t*.33+u))-(d?.12:0)}},rx=1.7,ix=2303531,ax=16053230,ox=8226162,sx=15524804,cx=2827810;function lx(){let e=new ra(.008,.024,5).rotateX(Math.PI/2),t=Gb([Wb(ox,0,.032,0,.03,.03,.05),Wb(sx,0,.026,.012,.026,.025,.04),Wb(ax,0,.052,.04,.022,.021,.023),Wb(ix,0,.061,.036,.02,.014,.022),Ub(e,cx,0,.05,.07),Ub(new ea(.022,.005,.05),ox,0,.034,-.068)]),n=new Pr;return n.setAttribute(`position`,new V([0,0,.032,.09,0,.004,.072,0,-.03,0,0,.032,.072,0,-.03,0,0,-.036],3)),Ub(n,ox,0,0,0),n.computeVertexNormals(),{body:t,wing:n}}var ux=9,dx=7.5,fx=2.5,px=class{constructor(e,t,n,r,i,a){this.roosts=r,this.at=0,this.count=i,this.bodies=new Fi(e.body,t,i),this.wings=new Fi(e.wing,n,i*2),this.bodies.frustumCulled=this.wings.frustumCulled=!1,this.group=new Mn,this.group.add(this.bodies,this.wings),this.birds=Array.from({length:i},()=>({offset:new z((a()-.5)*1.8,-a()*.6,(a()-.5)*1.8),delay:a()*.5,phase:a()*6.28,sway:(a()-.5)*2,yaw:a()*6.28,position:new z})),this.flight=1,this.rested=fx,this._from=0,this._seconds=1,this._chirpIn=3+a()*5,this._m=new rn,this._w=new rn,this._q=new Nt,this._e=new mn(0,0,0,`YXZ`),this._v=new z,this._s=new z(rx,rx,rx),this._place(0,0)}distance(e){let t=this.roosts[this.at];return Math.hypot(e.x-t.x,e.z-t.z)}update(e,t,n,r){let i=this.distance(n);if(this.flight>=1){if(this.rested+=e,i<ux&&this.rested>fx&&this.roosts.length>1){let e=this.at,t=-1;this.roosts.forEach((r,i)=>{let a=Math.hypot(n.x-r.x,n.z-r.z);i!==this.at&&a>t&&([t,e]=[a,i])}),this._from=this.at,this.at=e,this._seconds=this.roosts[this._from].distanceTo(this.roosts[e])/dx,this.flight=0,this.rested=0,r(Math.max(.3,1-i/20))}else(this._chirpIn-=e)<0&&(this._chirpIn=4+Math.random()*7,i<30&&r(.55*(1-i/30)))}else this.flight=Math.min(1,this.flight+e/(this._seconds+.5));this._place(t,e)}_place(e,t){let n=this.roosts[this._from??0],r=this.roosts[this.at],i=this._seconds+.5;this.birds.forEach((a,o)=>{let s=this.flight>=1?1:L.clamp((this.flight*i-a.delay)/this._seconds,0,1),c=s>0&&s<1,l=a.position,u=0,d=0;if(c){let i=s*s*(3-2*s);this._v.copy(l),l.lerpVectors(n,r,i).add(a.offset),l.y+=Math.sin(Math.PI*s)*(1.6+n.distanceTo(r)*.07)+Math.sin(e*5+a.phase)*.12;let o=Math.sin(Math.PI*s)*a.sway*1.6;l.x+=(r.z-n.z)/(n.distanceTo(r)||1)*o,l.z-=(r.x-n.x)/(n.distanceTo(r)||1)*o,t>0&&l.distanceToSquared(this._v)>1e-8&&(a.yaw=Math.atan2(l.x-this._v.x,l.z-this._v.z)),u=s>.88?.25:Math.sin(e*34+a.phase)*.95,d=s<.2?-.4:s>.85?-.25:0}else l.copy(s>=1?r:n).add(a.offset),l.y+=Math.max(0,Math.sin(e*2.3+a.phase))**16*.05,a.yaw+=Math.sin(e*.7+a.phase*3)*t*1.5;this._q.setFromEuler(this._e.set(d,a.yaw,0)),this._m.compose(l,this._q,this._s),this.bodies.setMatrixAt(o,this._m);for(let e of[1,-1])c?this._w.makeRotationZ(u*e):this._w.makeRotationY(1.35*e),this._w.scale(this._v.set(e*(c?1:.7),1,c?1:.8)),this._w.setPosition(.02*e,.042,.004),this._w.premultiply(this._m),this.wings.setMatrixAt(o*2+(e>0?0:1),this._w)}),this.bodies.instanceMatrix.needsUpdate=!0,this.wings.instanceMatrix.needsUpdate=!0}};function mx(e){let t=new Mn,n=Od(20261110),r=td(new Xa({vertexColors:!0}),`animal`),i=td(new Xa({vertexColors:!0,side:2}),`animal-wing`),a=wu(),o=(e,t,n)=>{Du(0,e,a);let r=t*(a.w+n),i=a.cx+a.tz*r,o=a.cz-a.tx*r;return new z(i,Gf(i,o),o)},s=e=>(Du(0,e,a),a),c=[],l=Zb();for(let[e,t]of[[W[1].s+17,-1],[Su(0,18)+4,-1],[W[2].s+12,-1],[W[3].s+14,1],[W[4].s-70,-1]]){let i=Af.filter(n=>n.side===t&&Math.abs(n.s-e)<10).sort((e,t)=>e.s-t.s);if(i.length<2)continue;let a=i.map(e=>Object.assign(new z(e.x,e.y,e.z),{s:e.s})),s=0;a.forEach((t,n)=>{Math.abs(t.s-e)<Math.abs(a[s].s-e)&&(s=n)}),c.push(new nx(l,r,a,s,o(e,t,2.2),n()))}for(let[e,t]of[[Su(0,23)-6,1],[Su(0,24)+8,-1]]){let i=Object.assign(o(e,t,1.7),{s:e});c.push(new nx(l,r,[i],0,o(e+4,t,8.5),n()))}for(let e of c)t.add(e.root);let u=[],d=lx(),f=new Set;for(let a of[W[1].s-44,Su(0,22)+34,W[3].s+46]){let o=[];for(let t of[0,26,52]){let{cx:n,cz:r}=s(a+t),i=null,c=16;for(let t of e.perches){let e=Math.hypot(t.x-n,t.z-r);e<c&&!f.has(t)&&([i,c]=[t,e])}i&&(f.add(i),o.push(new z(i.x,i.y,i.z)))}if(o.length<2)continue;let c=new px(d,r,i,o,5+Math.floor(n()*3),n);u.push(c),t.add(c.group)}let p=0;return{group:t,squirrels:c,flocks:u,update(e,n,r,i,a){if(p+=e,t.visible=!i,!i){for(let t of c){let i=t.root.position,a=Math.hypot(n.x-i.x,n.z-i.z)>70;t.root.visible=!a,a||t.update(e,p,n,r)}for(let t of u){let r=t.distance(n)>110&&t.flight>=1;t.group.visible=!r,r||t.update(e,p,n,a)}}}}}var hx=0,gx=1,_x=2,vx=class{constructor(){this.adds=[],this.cuts=[],this._frames=[new rn]}within(e,t,n,{rx:r=0,ry:i=0,rz:a=0,scale:o=1},s){let c=new rn().compose(new z(e,t,n),new Nt().setFromEuler(new mn(r,i,a,`YXZ`)),new z(o,o,o)),l=this._frames.at(-1).clone().multiply(c);return this._frames.push(l),s(l),this._frames.pop(),this}_place(e,t,n,r){let i=this._frames.at(-1).clone().multiply(t),a=new z().setFromMatrixColumn(i,0).length(),o=i.clone().invert().elements,s={kind:e,scale:a,...n,m:[o[0],o[4],o[8],o[12],o[1],o[5],o[9],o[13],o[2],o[6],o[10],o[14]],centre:new z().setFromMatrixPosition(i)};return(r?this.cuts:this.adds).push(s),this}egg([e,t,n],[r,i,a],o=.08,{turn:s={},cut:c=!1}={}){let l=new rn().compose(new z(e,t,n),new Nt().setFromEuler(new mn(s.rx??0,s.ry??0,s.rz??0,`YXZ`)),new z(1,1,1));return this._place(hx,l,{ix:1/r,iy:1/i,iz:1/a,least:Math.min(r,i,a),reach:Math.max(r,i,a),k:o},c)}ball(e,t,n=.08,r){return this.egg(e,[t,t,t],n,r)}limb(e,t,n,r=n,i=.08,{cut:a=!1}={}){let o=new z(...e),s=new z(...t),c=o.distanceTo(s),l=new rn().compose(o,new Nt().setFromUnitVectors(new z(0,1,0),s.clone().sub(o).normalize()),new z(1,1,1));return this._place(gx,l,{length:c,r1:n,r2:r,reach:c+Math.max(n,r),k:i},a)}slab([e,t,n],[r,i,a],o=.03,s=.05,{turn:c={},cut:l=!1}={}){let u=new rn().compose(new z(e,t,n),new Nt().setFromEuler(new mn(c.rx??0,c.ry??0,c.rz??0,`YXZ`)),new z(1,1,1));return this._place(_x,u,{hx:r-o,hy:i-o,hz:a-o,round:o,reach:Math.hypot(r,i,a),k:s},l)}bounds(){let e=[1/0,1/0,1/0],t=[-1/0,-1/0,-1/0];for(let n of this.adds){let r=n.reach*n.scale,i=[n.centre.x,n.centre.y,n.centre.z];for(let n=0;n<3;n++)e[n]=Math.min(e[n],i[n]-r),t[n]=Math.max(t[n],i[n]+r)}return[e,t]}distance(e,t,n){let r=1e9,i=this.adds,a=this.cuts;for(let a=0;a<i.length;a++){let o=i[a],s=yx(o,e,t,n),c=o.k;if(c>0){let e=Math.max(c-Math.abs(r-s),0)/c;r=Math.min(r,s)-e*e*c*.25}else s<r&&(r=s)}for(let i=0;i<a.length;i++){let o=a[i],s=-yx(o,e,t,n),c=o.k;if(c>0){let e=Math.max(c-Math.abs(r-s),0)/c;r=Math.max(r,s)+e*e*c*.25}else s>r&&(r=s)}return r}hollow(e,t,n,r){let i=0;for(let a of this.cuts){let o=yx(a,e,t,n);o<r&&(i=Math.max(i,Math.min(1,(r-o)/r)))}return i}};function yx(e,t,n,r){let i=e.m,a=i[0]*t+i[1]*n+i[2]*r+i[3],o=i[4]*t+i[5]*n+i[6]*r+i[7],s=i[8]*t+i[9]*n+i[10]*r+i[11],c;if(e.kind===hx){let t=a*e.ix,n=o*e.iy,r=s*e.iz,i=Math.sqrt(t*t+n*n+r*r);if(i<1e-5)c=-e.least;else{let a=t*e.ix,o=n*e.iy,s=r*e.iz;c=i*(i-1)/Math.sqrt(a*a+o*o+s*s)}}else if(e.kind===gx){let t=Math.min(1,Math.max(0,o/e.length)),n=o-t*e.length;c=Math.sqrt(a*a+n*n+s*s)-(e.r1+(e.r2-e.r1)*t)}else{let t=Math.abs(a)-e.hx,n=Math.abs(o)-e.hy,r=Math.abs(s)-e.hz,i=Math.max(t,0),l=Math.max(n,0),u=Math.max(r,0);c=Math.sqrt(i*i+l*l+u*u)+Math.min(Math.max(t,n,r),0)-e.round}return c*e.scale}var bx=new MessageChannel,xx=()=>new Promise(e=>{bx.port1.onmessage=e,bx.port2.postMessage(0)});async function Sx(e,t,n=e){let[r,i]=e.bounds(),a=t*2,o=r[0]-a,s=r[1]-a,c=r[2]-a,l=Math.ceil((i[0]-r[0]+a*2)/t)+1,u=Math.ceil((i[1]-r[1]+a*2)/t)+1,d=Math.ceil((i[2]-r[2]+a*2)/t)+1,f=new Float32Array(l*u*d),p=t*4*1.9,m=performance.now();for(let n=0;n<d;n+=4){for(let r=0;r<u;r+=4)for(let i=0;i<l;i+=4){let a=4*t/2,m=e.distance(o+i*t+a,s+r*t+a,c+n*t+a),h=Math.min(d,n+4),g=Math.min(u,r+4),_=Math.min(l,i+4);for(let a=n;a<h;a++)for(let n=r;n<g;n++){let r=(a*u+n)*l;if(Math.abs(m)>p)for(let e=i;e<_;e++)f[r+e]=m;else for(let l=i;l<_;l++)f[r+l]=e.distance(o+l*t,s+n*t,c+a*t)}}performance.now()-m>7&&(await xx(),m=performance.now())}let h=[],g=new Int32Array((l-1)*(u-1)*(d-1)).fill(-1),_=new Float32Array(8),v=[[0,1],[2,3],[4,5],[6,7],[0,2],[1,3],[4,6],[5,7],[0,4],[1,5],[2,6],[3,7]];for(let e=0;e<d-1;e++)for(let n=0;n<u-1;n++)for(let r=0;r<l-1;r++){let i=0;for(let t=0;t<8;t++){let a=f[((e+(t>>2))*u+n+(t>>1&1))*l+r+(t&1)];_[t]=a,a<0&&i++}if(i===0||i===8)continue;let a=0,d=0,p=0,m=0;for(let[e,t]of v){let n=_[e],r=_[t];if(n<0==r<0)continue;let i=n/(n-r);a+=(e&1)+((t&1)-(e&1))*i,d+=(e>>1&1)+((t>>1&1)-(e>>1&1))*i,p+=(e>>2)+((t>>2)-(e>>2))*i,m++}g[(e*(u-1)+n)*(l-1)+r]=h.length/3,h.push(o+(r+a/m)*t,s+(n+d/m)*t,c+(e+p/m)*t)}let y=[],b=(e,t,n)=>g[(n*(u-1)+t)*(l-1)+e],x=(e,t,n,r,i)=>{e<0||t<0||n<0||r<0||(i?y.push(e,n,t,e,r,n):y.push(e,t,n,e,n,r))};for(let e=1;e<d-1;e++)for(let t=1;t<u-1;t++)for(let n=1;n<l-1;n++){let r=f[(e*u+t)*l+n]<0;r!==f[(e*u+t)*l+n+1]<0&&x(b(n,t-1,e-1),b(n,t,e-1),b(n,t,e),b(n,t-1,e),!r),r!==f[(e*u+t+1)*l+n]<0&&x(b(n-1,t,e-1),b(n-1,t,e),b(n,t,e),b(n,t,e-1),!r),r!==f[((e+1)*u+t)*l+n]<0&&x(b(n-1,t-1,e),b(n,t-1,e),b(n,t,e),b(n-1,t,e),!r)}let S=h.length/3,C=new Float32Array(S*3),w=new Float32Array(S*3),T=t*.5;for(let r=0;r<S;r++){let i=h[r*3],a=h[r*3+1],o=h[r*3+2],s=e.distance(i+T,a,o)-e.distance(i-T,a,o),c=e.distance(i,a+T,o)-e.distance(i,a-T,o),l=e.distance(i,a,o+T)-e.distance(i,a,o-T),u=Math.hypot(s,c,l)||1;s/=u,c/=u,l/=u,C[r*3]=s,C[r*3+1]=c,C[r*3+2]=l;let d=0;for(let[e,r]of[[1.2,.34],[2.6,.3],[5,.22],[9,.14]]){let u=e*t;d+=r*Math.min(1,Math.max(0,(u-n.distance(i+s*u,a+c*u,o+l*u))/u))}let f=Math.min(1,d*1.5),p=e.hollow(i,a,o,t*1.4);w[r*3]=(1-.6*f)*(1-.72*p),w[r*3+1]=(1-.5*f)*(1-.7*p),w[r*3+2]=(1-.3*f)*(1-.62*p),(r&1023)==1023&&performance.now()-m>7&&(await xx(),m=performance.now())}return{position:new Float32Array(h),normal:C,color:w,index:y}}var Cx=1974313,wx=16777215,Tx=2500142,Ex=14263361,Dx=12071978,Ox=12071978;function kx(e,t,n,{open:r=.6,squint:i=!1,flat:a=!1}={}){e.egg([0,0,0],[.31,.29,.32],.1);for(let t of[-1,1])e.ball([t*.2,-.09,.14],.14,.08),a?e.limb([t*.24,.1,-.02],[t*.63,.24,-.12],.13,.04,.05):e.limb([t*.2,.17,-.04],[t*.31,.6,-.1],.13,.03,.05);e.egg([0,-.05,.33],[.17,.105,.27],.06),e.egg([0,-.2-r*.04,.26],[.135,.07,.21],.05,{turn:{rx:r*.25}}),e.egg([0,.085,.22],[.2,.055,.08],.05);let o=.03+r*.04,s=-.135-r*.02;e.egg([0,s,.38],[.165,o,.27],.015,{cut:!0});for(let t of[-1,1])e.egg([t*.165,s+.03,.19],[.035,.028,.1],.015,{turn:{rx:-.45},cut:!0});let c=new G;for(let e of[-1,1])c.ball(.042,Cx,e*.125,.068,.272,{sy:i?.4:1},!0);c.ball(.072,Cx,0,-.015,.59,{sx:1.15,sy:.85,sz:.8},!0);for(let e=-3;e<=3;e++){let t=e*.36;c.box(.04,.05,.024,wx,Math.sin(t)*.14,s+o-.014,.365+Math.cos(t)*.2,{ry:t})}if(r>.5)for(let e=-2;e<=2;e++){let t=e*.42;c.box(.034,.034,.02,wx,Math.sin(t)*.11,s-o+.01,.35+Math.cos(t)*.175,{ry:t})}t.absorb(c,n)}function Ax(e,t,{open:n=.6,tilt:r=0,nod:i=0,raise:a=!1,flat:o=!1}={}){e.egg([0,.42,-.28],[.42,.4,.48],.1),e.limb([0,.62,-.1],[0,1.04,.13],.37,.3,.12),e.ball([0,.94,.2],.27,.1),e.limb([0,1.1,.15],[0,1.38,.2],.22,.2,.1);let s=null;for(let t of[-1,1])a&&t<0?(e.limb([-.2,.98,.26],[-.46,1.06,.4],.11,.095,.06),e.limb([-.46,1.06,.4],[-.6,1.46,.36],.095,.08,.06),e.ball([-.61,1.52,.36],.1,.05),s=[-.61,1.52,.36]):(e.limb([t*.2,.95,.28],[t*.2,.12,.4],.115,.085,.06),e.egg([t*.2,.07,.48],[.115,.075,.16],.05)),e.egg([t*.36,.3,-.06],[.19,.28,.33],.08,{turn:{rx:-.3}}),e.egg([t*.38,.07,.3],[.11,.07,.19],.05);return e.limb([0,.3,-.7],[.14,.66,-.86],.09,.075,.06),e.limb([.14,.66,-.86],[.06,.94,-.72],.075,.045,.06),e.within(0,1.55,.25,{rz:r,rx:i},r=>kx(e,t,r,{open:n,flat:o})),s}var jx={grin:{top:1.74,plinth:[1.5,.9,1.3,0],shape(e,t){e.egg([0,.22,-.02],[.52,.42,.42],.12),e.ball([0,.34,.2],.3,.1),e.limb([0,.5,.04],[0,.8,.12],.27,.25,.1),e.within(0,1.02,.2,{rz:.2,rx:-.06,scale:1.34},n=>kx(e,t,n,{open:1}))}},hat:{top:2.1,plinth:[1.7,.55,2,-.12],shape(e,t,n){let r=Ax(e,t,{open:.6,tilt:-.14,raise:!0}),i=new G;i.cylinder(.24,.24,.025,Tx,0,0,0,{},18),i.cylinder(.15,.16,.2,Tx,0,.1,0,{},18),i.ball(.15,Tx,0,.2,0,{sy:.35},!0),i.cylinder(.164,.164,.045,9080732,0,.045,0,{},18),n.absorb(i,new rn().compose(new z(r[0]-.02,r[1]+.12,r[2]),new Nt().setFromEuler(new mn(.15,0,.5)),new z(1,1,1)))}},pair:{top:2.56,plinth:[1.7,.55,2.1,-.16],shape(e,t){Ax(e,t,{open:.75,flat:!0});for(let t of[-1,1])e.ball([t*.22,1,.16],.2,.1),e.limb([t*.21,.92,.3],[t*.21,.14,.42],.135,.1,.06),e.egg([t*.21,.08,.5],[.13,.085,.18],.05);e.ball([0,1,.3],.24,.1),e.limb([0,1.08,.12],[0,1.36,.18],.26,.23,.1),e.egg([0,1.24,-.47],[.24,.22,.25],.08),e.limb([0,1.3,-.42],[0,1.82,-.14],.2,.17,.08),e.limb([0,1.86,-.1],[0,2.03,0],.13,.12,.06);for(let t of[-1,1])e.limb([t*.14,1.86,-.06],[t*.15,1.9,.28],.07,.058,.04),e.egg([t*.15,1.885,.36],[.075,.05,.105],.03),e.limb([t*.2,1.2,-.4],[t*.38,1.12,-.02],.1,.075,.05),e.egg([t*.4,1.1,.08],[.075,.055,.115],.03);e.limb([0,1.3,-.7],[.06,1.62,-.82],.065,.035,.04),e.within(0,2.13,.08,{rx:-.08,rz:.14,scale:.64},n=>kx(e,t,n,{open:.5}))}},king:{top:2.1,plinth:[2,.8,2.3,-.12],tier:.5,shape(e,t,n){Ax(e,t,{open:.9,nod:-.08});for(let e=0;e<12;e++){let t=e/12*Math.PI*2;n.box(.16,.13,.1,Ox,Math.sin(t)*.245,1.27+Math.cos(t)*.03,.17+Math.cos(t)*.245,{ry:t,rx:-.1})}n.box(.13,.42,.05,Ox,.17,1.03,.43,{rz:.12,rx:-.12}),n.box(.13,.3,.05,Ox,.05,1.08,.46,{rz:-.1,rx:-.12})}},crown:{top:2.28,plinth:[1.7,.55,2,-.12],shape(e,t,n){Ax(e,t,{open:.65,nod:-.12});let r=new G;r.cylinder(.36,.3,.22,Ex,0,.11,0,{},18);for(let e=0;e<7;e++){let t=e/7*Math.PI*2;r.cone(.085,.24,Ex,Math.sin(t)*.3,.33,Math.cos(t)*.3,{},6),r.ball(.04,Dx,Math.sin(t)*.3,.46,Math.cos(t)*.3),r.ball(.038,Dx,Math.sin(t+.45)*.335,.11,Math.cos(t+.45)*.335)}n.absorb(r,new rn().compose(new z(0,1.72,.2),new Nt().setFromEuler(new mn(-.14,0,0)),new z(1,1,1)))}},sploot:{top:.96,plinth:[2,.5,4.2,-.18],shape(e,t){e.egg([0,.3,-.25],[.5,.31,.95],.14),e.egg([0,.35,.48],[.47,.32,.42],.14),e.egg([0,.34,-.98],[.47,.31,.42],.12);for(let t of[-1,1])e.limb([t*.4,.2,.5],[t*.48,.1,1.34],.135,.095,.07),e.egg([t*.48,.08,1.45],[.12,.08,.17],.05),e.limb([t*.42,.2,-1.02],[t*.68,.1,-1.72],.145,.095,.07),e.egg([t*.7,.08,-1.83],[.115,.075,.18],.05);e.limb([0,.34,-1.32],[.36,.14,-1.9],.09,.05,.06),e.within(0,.4,1,{rx:.14,rz:.12},n=>kx(e,t,n,{open:.2,squint:!0}))}}},Mx=(e,{tall:t,long:n})=>{let r=jx[e],[i,a,o]=r.plinth,s=r.tier??0;return n?n/o:t/(r.top+a+s)};function Nx(e,t){let n=jx[e],[r,i,a,o]=n.plinth,s=n.tier??0,c=Mx(e,t),l=Math.min(r*.82,1.5)*c,u=s?.5:.16;return{scale:c,base:(i+s)*c,radius:Math.hypot(r+u,a+u)*.5*c*.86,foot:[-(r+u)/2,(r+u)/2,o-(a+u)/2,o+(a+u)/2].map(e=>e*c),plaque:{wide:l,high:l/3.7,y:(s+i*.5)*c,z:(o+a/2)*c+.03}}}async function Px(e,t){let n=jx[e],[r,i,a,o]=n.plinth,s=n.tier??0,c=new vx,l=new G,u=new G;n.shape(c,l,u);let d=new vx;d.adds=[...c.adds],d.cuts=c.cuts,d.slab([0,-i/2,o],[r/2,i/2,a/2],.02,0);let f=Mx(e,t),p=new G().raw(await Sx(c,f>1.5?.056:.062,d)).absorb(l);return p.box(r,i,a,wx,0,-i/2,o),p.box(r+.16,.14,a+.16,15659771,0,-i+.07,o),s&&p.box(r+.5,s,a+.5,16054269,0,-i-s/2,o),p.box(r+(s?.5:.16),1.2,a+(s?.5:.16),15659771,0,-i-s-.6,o),{snow:p.toGeometry(),props:u.empty?null:u.toGeometry()}}async function Fx(e){let t=new Image;await new Promise((n,r)=>{let i=setTimeout(()=>r(Error(`贴纸加载超时`)),4e3);t.onload=()=>{clearTimeout(i),n()},t.onerror=()=>{clearTimeout(i),r(Error(`图片读不出来：${e}`))},t.src=e});let n=t.naturalWidth,r=t.naturalHeight,i=document.createElement(`canvas`);i.width=n,i.height=r;let a=i.getContext(`2d`,{willReadFrequently:!0});a.drawImage(t,0,0);let s=a.getImageData(0,0,n,r).data,l=new Uint8Array(n*r);for(let e=0;e<l.length;e++)l[e]=+(s[e*4+3]>24);for(let e=0;e<4;e++){let e=l.slice();for(let t=0;t<r;t++)for(let i=0;i<n;i++){let a=t*n+i;if(l[a])continue;let o=0,c=0,u=0,d=0;for(let e=-1;e<=1;e++)for(let a=-1;a<=1;a++){let f=i+a,p=t+e;if(f<0||p<0||f>=n||p>=r||!l[p*n+f])continue;let m=(p*n+f)*4;o+=s[m],c+=s[m+1],u+=s[m+2],d++}d&&(s[a*4]=o/d,s[a*4+1]=c/d,s[a*4+2]=u/d,e[a]=1)}l=e}let u=new Uint8Array(s.length);for(let e=0;e<r;e++)u.set(s.subarray(e*n*4,(e+1)*n*4),(r-1-e)*n*4);let d=new Ei(u,n,r,w);return d.colorSpace=Be,d.magFilter=o,d.minFilter=c,d.generateMipmaps=!0,d.needsUpdate=!0,{image:t,width:n,height:r,texture:d}}function Ix(e,t){let n=t*e.width/e.height,r=new Fa(n,t);r.translate(0,t/2,0);let i=r.getAttribute(`normal`);for(let e=0;e<i.count;e++)i.setXYZ(e,0,1,0);let a=new H(r,td(new Xa({map:e.texture,alphaTest:.5,side:2}),`squad-standee`));return a.userData.wide=n,a}function Lx(e,t=1){let n=new Float32Array(e.getAttribute(`position`).count*3).fill(t);return e.setAttribute(`color`,new br(n,3)),e}var Rx=`-apple-system, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif`,zx=.0062,Bx=new Map;function Vx(e,t){let n=`${e}|${t}`,r=Bx.get(n);if(r)return r;let i=document.createElement(`canvas`),a=i.getContext(`2d`),o=`bold 46px ${Rx}`,s=`bold 26px ${Rx}`;a.font=o;let c=a.measureText(t).width;a.font=s;let l=Math.ceil(Math.max(c,a.measureText(e).width)+64);i.width=l,i.height=146,a.beginPath(),a.moveTo(26,0),a.arcTo(l,0,l,124,26),a.arcTo(l,124,0,124,26),a.lineTo(l/2+18,124),a.lineTo(l/2,146),a.lineTo(l/2-18,124),a.arcTo(0,124,0,0,26),a.arcTo(0,0,l,0,26),a.fillStyle=`rgba(255, 255, 255, 0.96)`,a.fill(),a.textBaseline=`alphabetic`,a.font=s,a.fillStyle=`#c23a2e`,a.fillText(e,32,42),a.font=o,a.fillStyle=`#2b3a4a`,a.fillText(t,32,98);let u=new Xi(i);return u.colorSpace=Be,r={texture:u,width:i.width*zx,height:i.height*zx},Bx.set(n,r),r}var Hx=7,Ux=3.4,Wx=.58,Gx=.25;async function Kx(e,t,n){let r=Object.keys(hp),i=await Promise.allSettled(r.map(async e=>{let t=gp(e);try{return await Fx(t)}catch{return Fx(`${t}?retry=1`)}})),a=Object.fromEntries(r.flatMap((e,t)=>i[t].status===`fulfilled`?[[e,i[t].value]]:[])),o=new Mn,s=[],c=[],l=[],u=wu(),d=e=>td(new Xa({map:th(e)}),`sign-face`),f=new ta(1,20);f.rotateX(-Math.PI/2);let p=f.getAttribute(`position`).clone();for(let e=0;e<p.count;e++){let t=e===0?0:1;p.setXYZ(e,.62+.38*t,.68+.32*t,.82+.18*t)}f.setAttribute(`color`,p);let m=new fi({vertexColors:!0,transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,blending:5,blendSrc:200,blendDst:202,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),h=Lx(new Ia(1,24,8,0,Math.PI*2,0,Math.PI/2));h.translate(0,-1,0);let g=Lx(new ea(1,1,1),.96);g.translate(0,-.5,0);let _=(t,n,r,i)=>{let a=new H(i?g:h,i?e.stone:e.sculpture),o=r-Gf(t.x,t.z)+.3;return a.position.set(t.x,r,t.z),i?a.scale.set(n*2,o,n*2):a.scale.set(n*2.4+.6,o,n*2.4+.6),a.rotation.y=t.yaw,a.castShadow=a.receiveShadow=!0,a},v=td(new Xa({color:7162678}),`sign-wood`),y=td(new Xa({color:16777215}),`sign-snow`);for(let t of kp){let n=a[t.sticker],r=new Mn;if(t.kind===`snow`){let n=Nx(t.design,t),i=t.y;if(t.onGround){i=-1/0;for(let[e,r]of[[0,0],[1,1],[1,-1],[-1,1],[-1,-1]])i=Math.max(i,Gf(t.x+e*n.radius*.6,t.z+r*n.radius*.6))}r.position.set(t.x,i,t.z),r.rotation.y=t.yaw;let{wide:a,high:o,y:c,z:u}=n.plaque,f=new H(new ea(a+.1,o+.1,.06),v);f.position.set(0,c,u);let p=new H(new Fa(a,o),d(t.title));p.position.set(0,c,u+.032),r.add(f,p),r.userData.range=n.scale>1.5?150:95;let m={x:0,z:0,ax:Math.cos(t.yaw),az:-Math.sin(t.yaw),hx:0,hz:0},h=(e,n,r,i)=>{let a=(e+n)/2,o=(r+i)/2;m.x=t.x+a*m.ax-o*m.az,m.z=t.z+a*m.az+o*m.ax,m.hx=(n-e)/2+Gx,m.hz=(i-r)/2+Gx};h(...n.foot),s.push(m),l.push(async()=>{let i=await Px(t.design,t),a=new nr;for(let[t,o]of[[i.snow,e.sculpture],[i.props,e.built]]){if(!t)continue;let e=new H(t,o);e.position.y=n.base,e.scale.setScalar(n.scale),e.castShadow=e.receiveShadow=!0,r.add(e),t.computeBoundingBox(),a.union(t.boundingBox)}h(a.min.x*n.scale,a.max.x*n.scale,a.min.z*n.scale,a.max.z*n.scale)})}else{if(!n)continue;let e=Ix(n,t.tall),i=e.userData.wide,a=new Mn,o=t.pedestal?t.y+.6:t.y;a.position.set(t.x,o,t.z),a.rotation.y=t.yaw;let l=(t.podium?.43999999999999995:0)-(t.sink??0)*t.tall;if(e.position.y=l,e.rotation.z=L.degToRad(t.lean??0),a.add(e),t.podium){let e=Math.max(.9,i*.86),n=new H(new ea(e,Wx,.36),v);n.position.set(0,Wx/2,.21);let r=new H(new ea(e+.08,.06,.44),y);r.position.set(0,.61,.21);let o=new H(new Fa(.8,.2),d(t.role));o.position.set(0,Wx*.52,.392),a.add(n,r,o)}t.pedestal?r.add(_(t,.6,o,!0)):t.inside||r.add(_(t,i*.6,o,!1));let u=new H(f,m);u.position.set(t.x,o+.02,t.z),u.scale.set(i*.5,1,i*.3),u.renderOrder=1,u.visible=!t.pedestal;let p=new ai(new Gr({transparent:!0,depthWrite:!1,fog:!1,toneMapped:!1,opacity:0}));p.center.set(.5,0),p.position.set(t.x,o+l+t.tall+.16,t.z),p.renderOrder=20,p.visible=!1,r.add(a,u,p),r.userData.range=110,t.inside&&s.push({x:t.x,z:t.z,r:Math.min(.6,i*.4)}),c.push({member:t,floor:o,stand:a,mesh:e,raised:l,lean:e.rotation.z,bubble:p,line:-1,clock:0,fade:0,hop:0,phase:c.length*2.4})}o.add(r)}let b=new ea(.09,1.7,.09),x=new ea(1.56,.46,.05),S=new Fa(1.48,.38);for(let e of Ap){let t=new Mn;t.position.set(e.x,e.y,e.z),t.rotation.y=e.yaw;let n=new H(b,v);n.position.y=.3;let r=new Mn;r.position.set(0,1.18,.03),r.rotation.x=-.3;let i=new H(x,v),a=new H(S,d(e.title));a.position.z=.027,r.add(i,a),t.add(n,r),t.userData.range=90,o.add(t),s.push({x:e.x,z:e.z,ax:Math.cos(e.yaw),az:-Math.sin(e.yaw),hx:1.03,hz:.45})}t.forEach((e,t)=>{let n=a[_p[t]];if(!n)return;let r=Ix(n,.62);r.position.fromArray(e.userData.perch),r.rotation.z=-.06,e.add(r)});let C=[];if(Tp&&a[Tp.sticker]){Du(0,Tp.s,u);let e=new z(u.cx,u.y,u.cz);Tp.flight.forEach((t,n)=>{let r=Ix(a[Tp.sticker],t.tall);r.rotation.order=`YXZ`,o.add(r),C.push({plan:t,mesh:r,centre:e,wave:n*1.9})})}let w=null;Ep&&a[Ep.sticker]&&(w=Ix(a[Ep.sticker],Ep.tall),w.position.set(Ep.x,0,Ep.z),w.rotation.y=Math.atan2(Ep.toward[0]-Ep.x,Ep.toward[1]-Ep.z),w.userData.range=1/0,o.add(w));let T=(async()=>{for(let e of l)await e()})(),E=0,D=new z;return{group:o,obstacles:s,stickers:a,sculpted:T,update(e,t,{night:r,weather:i,showBubbles:a=!0}){E+=e,t.updateMatrixWorld(),t.matrixWorldInverse.copy(t.matrixWorld).invert();let o=t.position,s=t.projectionMatrix.elements,l=1-2*(innerHeight<=580?62:80)/innerHeight;for(let u of c){let{member:c,stand:d,mesh:f,bubble:p}=u,m=o.x-c.x,h=o.z-c.z,g=Math.hypot(m,h);if(g>90){u.line=-1,u.fade=0,p.visible=!1;continue}u.hop=Math.max(0,u.hop-e*3),d.rotation.y=Math.atan2(m,h),f.rotation.z=u.lean+Math.sin(E*1.7+u.phase)*.035,f.position.y=u.raised+Math.sin(u.hop*Math.PI)*.14;let _=a&&g<Hx&&Math.abs(o.y-1.62-u.floor)<4;if(_){u.clock+=e;let t=u.line<0?0:u.clock>Ux&&u.line<c.lines.length-1?u.line+1:-1;if(t>=0){u.line=t,u.clock=0,u.hop=1;let e=Vx(c.role,c.lines[t].replace(`{weather}`,i));p.material.map=e.texture,p.material.needsUpdate=!0,u.shown=e,n?.(1-g/(Hx*1.6))}}else g>9.5&&(u.line=-1);u.fade+=(+!!_-u.fade)*(1-Math.exp(-7*e));let v=0;if(a&&u.fade>.02&&u.line>=0){D.copy(p.position).applyMatrix4(t.matrixWorldInverse);let e=-D.z;if(e>t.near){let{width:n,height:r}=u.shown,i=n*s[0]/e,a=r*s[5]/e,o=Math.min(1,1.66/i,.48/a);p.scale.set(n*o,r*o,1),D.applyMatrix4(t.projectionMatrix),v=(1-L.smoothstep(Math.abs(D.x)+i*o/2,.89,.985))*(1-L.smoothstep(D.y+a*o,l-.1,l))*(1-L.smoothstep(-D.y,.8,.97))}}let y=u.fade*v;p.visible=y>.02&&u.line>=0,p.material.opacity=y,p.material.color.setScalar(.62+.38*(1-r))}for(let{plan:e,mesh:t,centre:n,wave:r}of C){let i=(E/e.seconds+e.start)*Math.PI*2,a=Math.sign(e.seconds);t.position.set(n.x+Math.cos(i)*e.radius,n.y+e.height+Math.sin(E*.45+r)*2.4,n.z+Math.sin(i)*e.radius),t.rotation.set(0,-i-a*Math.PI/2,Math.cos(E*.45+r)*.1),t.scale.setScalar(1+Math.sin(E*21+r)*.025)}w&&(w.position.y=Zu.uFog.value.y-Ep.tall*(1-Ep.above)+Math.sin(E/9)*6)}}}var qx=`#c23a2e`,Jx=`"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "STSong", serif`,Yx=[`一线天`,`迎客松`,`鳌鱼峰`,`飞来石`,`光明顶`],Xx=256,Zx=[e=>{e.beginPath(),e.moveTo(-46,-46),e.lineTo(-8,-46),e.lineTo(-4,-10),e.lineTo(-11,20),e.lineTo(-7,46),e.lineTo(-46,46),e.closePath(),e.fill(),e.beginPath(),e.moveTo(46,-46),e.lineTo(9,-46),e.lineTo(5,-12),e.lineTo(10,18),e.lineTo(7,46),e.lineTo(46,46),e.closePath(),e.fill(),e.lineWidth=3;for(let t of[28,36,44])e.beginPath(),e.moveTo(-7,t),e.lineTo(7,t),e.stroke()},e=>{e.lineCap=`round`,e.lineWidth=7,e.beginPath(),e.moveTo(5,46),e.quadraticCurveTo(-6,16,1,-14),e.stroke(),e.lineWidth=5,e.beginPath(),e.moveTo(0,6),e.quadraticCurveTo(22,0,42,2),e.stroke();for(let[t,n,r,i]of[[2,-34,27,9],[-15,-18,20,7],[15,-15,18,7],[30,-5,21,7],[-12,2,13,5]])e.beginPath(),e.ellipse(t,n,r,i,0,0,Math.PI*2),e.fill()},e=>{e.beginPath(),e.moveTo(-40,6),e.quadraticCurveTo(-18,-24,18,-24),e.quadraticCurveTo(40,-22,46,-6),e.quadraticCurveTo(34,10,14,16),e.quadraticCurveTo(-14,22,-40,6),e.fill(),e.beginPath(),e.moveTo(-38,6),e.lineTo(-52,-12),e.lineTo(-50,20),e.closePath(),e.fill(),e.beginPath(),e.arc(-6,-27,10,Math.PI,0),e.fill(),e.save(),e.globalCompositeOperation=`destination-out`,e.beginPath(),e.arc(30,-9,4,0,Math.PI*2),e.fill(),e.restore()},e=>{e.beginPath(),e.moveTo(-40,30),e.quadraticCurveTo(0,22,40,30),e.lineTo(34,46),e.lineTo(-34,46),e.closePath(),e.fill(),e.beginPath(),e.moveTo(-8,28),e.bezierCurveTo(-26,0,-18,-30,-2,-48),e.bezierCurveTo(16,-30,22,0,12,28),e.closePath(),e.fill()},e=>{e.beginPath(),e.arc(0,8,22,Math.PI,0),e.fill(),e.lineCap=`round`,e.lineWidth=4;for(let t=0;t<7;t++){let n=Math.PI+Math.PI*(t+.5)/7;e.beginPath(),e.moveTo(Math.cos(n)*29,8+Math.sin(n)*29),e.lineTo(Math.cos(n)*40,8+Math.sin(n)*40),e.stroke()}e.lineWidth=5;for(let[t,n]of[[18,0],[31,1.6],[44,.6]]){e.beginPath();for(let r=-46;r<=46;r+=4)e.lineTo(r,t+Math.sin(r*.16+n)*3.2);e.stroke()}}],Qx=[];function $x(e){if(Qx[e])return Qx[e];let t=document.createElement(`canvas`);t.width=t.height=Xx;let n=t.getContext(`2d`);n.fillStyle=n.strokeStyle=qx,n.lineWidth=8,n.beginPath(),n.arc(Xx/2,Xx/2,116,0,Math.PI*2),n.stroke(),n.lineWidth=2.5,n.beginPath(),n.arc(Xx/2,Xx/2,104,0,Math.PI*2),n.stroke(),n.save(),n.translate(Xx/2,108),n.scale(1.2,1.2),Zx[e](n),n.restore(),n.font=`bold 40px ${Jx}`,n.textAlign=`center`,n.textBaseline=`middle`,n.fillText(Yx[e],Xx/2,198);let r=977+e*131,i=()=>(r=r*1664525+1013904223>>>0,r/4294967296);n.globalCompositeOperation=`destination-out`;for(let e=0;e<150;e++)n.beginPath(),n.arc(i()*Xx,i()*Xx,.6+i()*1.9,0,Math.PI*2),n.fill();n.lineWidth=1.4;for(let e=0;e<4;e++){let e=i()*Xx,t=i()*Xx,r=i()*6.28;n.beginPath(),n.moveTo(e,t),n.lineTo(e+Math.cos(r)*46,t+Math.sin(r)*46),n.stroke()}return Qx[e]=t}var eS=e=>$x(e).toDataURL(`image/png`),tS={hiker:`他拄着登山杖，低头找冰爪上的扣子。黄帽子上的灯，正好照亮靴尖。`,sweeper:`铲子推过石阶，雪往两边堆。中间那条窄窄的路，留给我们走。`,tourist:`她举起手机，又放下。迎客松那根长枝，差一点就伸出了画面。`,porter:`师傅把担子搁在脚边。歇口气的工夫，箱子上又落了几粒雪。`,drinker:`爬完云梯，正好歇脚。旁边的人捧着一杯茶，两只手都藏在热气里。`,shooter:`三脚架还捆在背包上。他把相机放回胸前，橙围巾上沾了几粒雪。`,roper:`栏杆边，师傅正理着绳子。风一吹，我也伸手按了按帽檐。`,pointer:`有人抬手，指向云海那头。我也顺着指尖望了过去。`,watcher:`蓝外套，黄帽子。两只手揣在兜里，和身旁的人望着同一片天。`,sitter:`她坐在小马扎上，笑得眯起了眼。搪瓷杯上也画着山，山顶有一轮小太阳。`};function nS(e,t){let n=[];for(let r of Object.keys(e.visits)){let i=t.get(r);if(i&&Object.hasOwn(tS,r)){if(r===`tourist`&&Vm(e))n.push({who:r,scene:`reunion`,redMitten:e.mitt>=2,name:i.name,place:`光明顶 · 重逢`,text:`她身旁空着一个位置，刚好够我们并肩看日出。`});else{let t=Xy[r]?.[e.replies?.[r]]?.[2],a=r===`shooter`&&e.portrait?`我把照片递给他看。拍了一早上的人，终于也站进了自己的风景里。`:t||tS[r];n.push({who:r,scene:r,name:i.name,place:i.sub,text:a})}}}return n}function rS(e,t,n,r,i,a,o=!1){e.save(),e.translate(n,r),e.scale(i/180,a/104),e.lineCap=e.lineJoin=`round`;let s=(t,n)=>{e.fillStyle=t,e.fill(new Path2D(n))},c=(t,n,r)=>{e.lineWidth=n,e.strokeStyle=t,e.stroke(new Path2D(r))},l=(t,n,r,i)=>{e.fillStyle=t,e.beginPath(),e.arc(n,r,i,0,2*Math.PI),e.fill()},u=`#364653`,d=`#fffaf0`,f=`#b84334`,p=`#d69932`,m=[`peak`,`pointer`,`watcher`,`sitter`,`reunion`].includes(t),h=t===`hiker`||t===`sweeper`;e.clip(new Path2D(`M5 40L14 38L7 35L24 29L19 26L45 19L42 15L70 11L59 9Q95 1 123 11L121 8L163 21L151 22L174 30L168 32L177 42L172 44L180 54L174 60L177 67L166 68L174 72L150 79L164 80L141 86L148 90L121 92L127 95L91 94L78 99L37 94L49 91L16 85L27 82L3 74L10 71L1 65L6 61L2 53L11 48Z`));let g=e.createLinearGradient(0,2,0,78);if(g.addColorStop(0,h?`#20365a`:m?`#9aacc1`:`#87afbb`),g.addColorStop(.63,h?`#90a5c1`:m?`#ffbc81`:`#e9e2ca`),g.addColorStop(1,`#fffbef`),e.fillStyle=g,e.fillRect(0,0,180,104),m&&(l(`#fff0bf54`,119,37,23),l(`#ffe6ac8a`,119,37,16),l(`#fff7ca`,119,37,10),c(`#ffefd9a8`,1.4,`M82 40L116 40M125 34L158 32M134 38L146 37M65 23L85 23`)),s(h?`#536988`:m?`#ae8787`:`#91a7ac`,`M0 57L25 36L40 47L63 23L68 26L77 47L96 37L98 42L111 49L134 45L142 37L146 42L161 30L180 41V88H0Z`),s(`#fff9ed92`,`M57 30L63 23L68 26L73 36L65 29L64 36L61 28ZM156 35L161 30L171 36L162 34Z`),s(h?`#3a5071`:`#5f7b8c`,`M0 8L18 15L22 34L29 26L35 29L39 43L50 63L78 49L85 34L89 32L95 52L99 48L107 64L124 61L145 54L163 38L170 47L180 33V93H0Z`),s(`#fff9eea8`,`M0 13L18 15L20 22L13 19L7 21ZM23 34L29 26L35 29L37 35L30 31ZM82 43L85 34L89 32L92 43L88 37ZM156 44L163 38L170 47L163 43Z`),s(`#edf1efbd`,`M0 62Q26 46 53 57Q78 55 95 60Q112 51 129 54Q152 46 187 59V90H0Z`),s(`#fdf5e7e3`,`M0 73Q37 53 105 66Q135 56 181 62V99H0Z`),c(`#8196a3a1`,1.1,`M89 62Q104 60 112 62M115 69L131 68M120 58L158 54M37 64L62 62`),s(`#78909b`,`M0 58L18 64L33 57L39 61L47 75L66 80L94 74L119 78L124 72L142 70L154 54L160 54L180 41V106H0Z`),s(`#ecede5`,`M0 77L46 71L76 78L111 76L117 78L147 75L180 61V106H0Z`),c(`#b0bdbe`,2.4,`M5 91L62 84L78 86M64 93L106 88M121 82L173 72`),t===`roper`)s(`#465d70`,`M6 82L18 61L38 53L44 49L62 47L65 59L77 80Z`),s(`#586a74`,`M40 50L32 28L39 9L56 6L66 12L62 33L52 46L50 50Z`),s(`#8b8c86`,`M34 29L40 10L52 9L47 34L41 47Z`),s(d,`M36 17L40 9L58 6L66 13L50 11L42 14ZM21 60L41 48H61L68 53L43 52Z`);else if(t===`drinker`)s(`#81513b`,`M0 22H43V81H0ZM55 27H62V85H55Z`),s(`#eaa965`,`M8 31H35V63H8Z`),c(`#7d4229`,2,`M17 29V68M26 29V68M4 46H42`),s(u,`M0 8L43 6L58 21L76 19L68 29H0Z`),s(d,`M0 5L43 4L60 17L77 15L74 21L55 23L28 12L0 13Z`),c(`#6c4032`,1.6,`M50 25V40`),l(f,50,42,7),c(p,1.8,`M50 49V55`);else if(t===`shooter`)for(let[t,n,r]of[[16,30,1.3],[49,24,.85],[132,19,1.2],[163,34,.95]])e.save(),e.translate(t,n),e.scale(r,r),c(`#728495`,2,`M0 64L-2 27L-18 8M-2 29L10 13L14 0M-2 25L-8 5M-1 42L19 19`),c(`#f8fbfc`,3,`M-16 10L-23 0M-14 11L-13 0M-7 8L-8 -6M-7 10L-1 0M9 14L13 -1M9 13L6 2M11 12L21 4M14 24L23 11M18 20H24`),e.restore();else if(h){c(u,3,`M25 88L29 27L52 27M43 26L29 38`),l(`#fbb76842`,47,40,18),l(`#ffd47273`,47,40,12),s(`#ffe5a5`,`M41 35H53L51 46H43Z`),s(u,`M39 35L47 30L55 35ZM43 46H51L49 49H45Z`),c(u,1.5,`M47 26V31M42 35L43 46M52 35L51 46`),c(f,2,`M47 49V55`);for(let e=0;e<24;e++)l(`#fffaf0c9`,e*47%180,12+e*23%57,.55+e%3*.22)}else{s(`#3c4c4a`,`M6 80L10 56L18 50L17 45L27 33L25 25L32 16L30 25L34 33L23 47L40 40L47 34L49 37L43 44L30 48L19 55L17 76Z`),c(`#344a47`,2,`M28 33L46 28L55 19M41 43L61 41L71 35L81 35M18 56L36 56L45 51M163 68L157 56L160 44M156 54L147 48`);for(let[t,n,r]of[[14,33,20],[33,17,20],[52,24,16],[66,37,19],[80,34,11],[31,51,12],[48,48,13],[163,43,15],[148,47,9]])e.save(),e.translate(t,n),e.scale(r/16,r/16),s(`#294f4b`,`M-17 2L-14 -1L-9 -2L-5 -6L5 -5L9 -2L14 -2L17 2L8 3L10 5L1 3L-4 6L-7 3L-13 5Z`),s(d,`M-17 1L-12 -3L-7 -4L-6 -7L1 -8L6 -6L9 -3L14 -3L17 0L9 -1L6 1L-2 -1L-6 1L-8 -1Z`),e.restore()}t===`porter`?c(`#8497a2`,3,`M15 94L51 79H137L167 93M28 89H157M44 83H145`):!h&&t!==`shooter`&&t!==`drinker`&&(c(`#50626b`,3.2,`M7 68L177 61M14 76L175 69M39 66V86M78 65V83M117 64V82M153 62V78`),c(d,1.8,`M7 66L177 59`)),t!==`peak`&&iS(t,{fill:s,pen:c,dot:l,ink:u,snow:d,red:f,gold:p,redMitten:o}),e.restore()}function iS(e,{fill:t,pen:n,dot:r,ink:i,snow:a,red:o,gold:s,redMitten:c}){let[l,u,d]={tourist:[o,a,a],reunion:[o,a,a],porter:[`#52749a`,`#5a5b66`,`#b8afb1`],roper:[`#304b74`,s,`#e7d7bc`],sweeper:[`#334e68`,s,`#879b9f`],hiker:[`#237770`,`#efac36`,`#254254`],shooter:[`#b88953`,`#834932`,`#d15a27`],drinker:[`#b77b4a`,a,a],pointer:[`#f0dfc0`,o,o],watcher:[`#3479a1`,s,`#324c64`],sitter:[`#c96c7d`,`#d58091`,`#ffeacc`]}[e],f=e===`sitter`,p=[`watcher`,`pointer`,`roper`].includes(e);if(n(`#64788a72`,3.2,`M67 90L105 87L126 89`),e===`porter`){n(`#876343`,3,`M36 57Q85 47 147 53`);for(let e of[38,123])t(`#b38958`,`M${e} 67h23v18h-23Z`),n(`#634b37`,1.6,`M${e+11} 85V67L${e+6} 56L${e+20} 67M${e} 74h23`),n(a,2.2,`M${e} 67h8m4 0h4`)}if(f?(n(i,6,`M85 69L74 76L75 89M92 69L85 77L87 88`),n(`#523f38`,4,`M76 90L70 91M88 89L83 90`),n(`#6e503a`,3,`M85 90L103 76H82L100 88`)):(n(i,6,`M85 69L82 89M95 68L99 88`),n(`#523f38`,4,`M83 90L78 91M98 89L103 90`)),e===`hiker`?(n(`#634c3c`,12,`M102 46L106 66`),n(s,6,`M99 43H112`),r(`#427279`,112,43,3.3),n(`#cc6527`,1.6,`M78 92H85M97 91H104`)):e===`shooter`&&(n(i,4,`M108 38L104 69`),n(`#7f9690`,1.4,`M109 42L106 68`),n(i,6,`M107 39H111`)),t(l,f?`M76 50Q77 41 91 42Q103 41 104 57L107 73Q91 78 69 74L69 69L76 65Z`:`M78 45Q90 38 101 45L107 73Q89 77 73 73Z`),t(`#16293b28`,`M97 44L101 46L107 73L98 74L101 63Z`),n(`#202c412f`,1.6,`M78 59Q88 63 103 59M75 66Q89 70 105 66`),p||n(`#f4d9ae99`,1,`M90 49L90 73`),r(`#493f39`,90,36,10.6),p||(r(`#efbc96`,88,37,9.3),f?n(i,1.2,`M81 38Q83 35 85 38M88 38Q90 35 92 38`):(r(i,83,37,1),r(i,90,37,1)),r(`#d67d65`,92,40,1.4),n(`#854a40`,.8,`M85 40Q86 41 88 40`)),n(d,5.5,`M80 44Q90 48 99 43`),t(u,`M77 34Q79 22 89 22Q100 22 102 34Z`),n(u,4.5,`M78 33L102 33`),n(`#50423944`,1.2,`M79 35L101 35`),f){for(let e of[80,99])r(u,e,25,4.7),r(`#f7d4b2`,e,25,2.5);n(a,3.2,`M77 42Q72 26 89 27Q105 26 101 42`)}else e===`shooter`?(n(`#eadaba`,3.4,`M79 32H100`),n(i,.9,`M80 37a3 2.4 0 1 0 6 0a3 2.4 0 1 0 -6 0M86 37h1a3 2.4 0 1 0 6 0a3 2.4 0 1 0 -6 0M84 41q3 -2 6 0`)):[`tourist`,`reunion`,`pointer`].includes(e)&&r(u,91,21,3.9);if(e===`reunion`||e===`pointer`){let t=e===`pointer`||c?o:a;n(l,8,`M99 49L112 42L119 28M79 50L74 66`),n(t,7,`M120 27L123 21`),n(t,3,`M120 25L118 21`),n(a,1.6,`M116 26L122 29`),e===`pointer`?n(o,3,`M123 22L130 18`):c&&n(a,1,`M121 23L123 21L124 24`)}else if(e===`tourist`)n(l,7.5,`M80 49L67 47L62 40M101 48L106 63`),r(d,64,40,3.6),r(d,106,66,3.5),n(i,7,`M64 32V40`),r(`#99c1c2`,64,32,1.5);else if(e===`shooter`)n(`#2c5848`,8,`M78 49L73 59L78 60M101 48L106 58L96 60`),n(i,1.6,`M81 47L83 58M99 46L94 58`),t(i,`M76 55H97V65H76Z`),r(`#172f3a`,85,60,6.2),r(`#6a97a9`,85,60,4),r(a,84,58,1);else if(f||e===`drinker`)n(l,8,`M79 49L71 57L80 58M100 49L99 59L88 58`),t(f?a:o,`M77 49H90L88 62H79Z`),f&&(t(`#315b65`,`M79 59L82 55L84 57L86 54L89 59Z`),r(o,85,52,1)),n(f?`#315b65`:a,1.3,`M77 49H90`),n(a,1.3,`M77 46Q69 42 75 35`),r(f?o:d,77,56,3),r(f?o:d,90,56,3);else if(e===`porter`)n(l,8,`M100 48L111 55L101 62M78 49L71 61`),r(a,72,65,3),r(a,101,62,3);else if(e===`roper`||e===`sweeper`){if(n(a,2.5,`M77 61L103 61M77 65L104 65`),n(l,8,`M78 49L69 65M101 48L108 58`),e===`roper`){for(let e=0;e<3;e++)n(`#d06a30`,2.5,`M${75+e*3} 47Q96 40 110 64Q102 74 ${75+e*3} 47`);n(`#c34c28`,2,`M107 57Q137 79 144 65L144 98`)}else n(`#664b39`,3,`M44 82L112 54`),t(`#637887`,`M53 77L58 85L33 90L29 83Z`),n(a,3,`M21 85L46 87`),r(i,70,70,3),r(i,106,57,3)}else e===`hiker`?(n(i,2,`M78 31H100`),r(s,86,31,4),r(`#fffedb`,86,31,2.7),n(`#573f32`,2.5,`M81 46L84 65M99 47L96 65`),n(l,8,`M80 48L74 58L81 54M101 49L108 58L115 55`),n(i,1.7,`M115 49L119 92M116 88H122`),n(s,2,`M116 58L117 69`),r(i,82,53,3.8),r(i,115,54,3.6)):(n(l,7,`M78 49L72 61L78 66M101 48L108 61L101 65`),t(i,`M80 47Q92 42 99 47L101 66H79Z`),n(s,2,`M82 52H98`))}var aS=`wusong-huangshan-v2`,oS={read(){try{return JSON.parse(localStorage.getItem(aS))}catch{return null}},write(e){try{return localStorage.setItem(aS,JSON.stringify(e)),!0}catch{return!1}},clear(){try{localStorage.removeItem(aS)}catch{}}};function sS(e){let t=document.createElement(`section`);t.className=`encounter`,t.setAttribute(`aria-label`,e[0].scene===`peak`?`登顶手记`:`山路相逢`);let n=document.createElement(`div`);n.className=`sketch`,n.setAttribute(`aria-live`,`polite`),n.setAttribute(`aria-atomic`,`true`);let r=document.createElement(`canvas`);r.width=360,r.height=208,r.setAttribute(`aria-hidden`,`true`);let i=r.getContext(`2d`),a=document.createElement(`div`),o=document.createElement(`h3`),s=document.createElement(`strong`),c=document.createElement(`span`),l=document.createElement(`small`),u=document.createElement(`p`);o.append(s,c,l),a.append(o,u),n.append(r,a);let d=e.findIndex(e=>e.scene===`reunion`);d<0&&(d=e.length-1);let f=()=>{let t=e[d];n.dataset.who=t.who,s.textContent=t.name,c.textContent=t.place,l.textContent=e.length>1?`${d+1} / ${e.length}`:``,u.textContent=t.text,i.clearRect(0,0,r.width,r.height),rS(i,t.scene,0,0,r.width,r.height,t.redMitten)};function p(t){let n=document.createElement(`button`);n.type=`button`,n.dataset.flip=String(t),n.setAttribute(`aria-label`,t>0?`下一位路人`:`上一位路人`);let r=nb(t>0?lb:cb);return r.setAttribute(`aria-hidden`,`true`),n.append(r),n.onclick=()=>{d=(d+t+e.length)%e.length,f()},n}return f(),e.length>1?t.append(p(-1),n,p(1)):t.append(n),t}var cS=class{constructor(e,t,n=[]){this.shots=e,this.trip=t,this.people=new Map(n.map(({who:e,name:t,sub:n})=>[e,{name:t,sub:n}])),e.onChange=()=>{this.isOpen&&this._renderAlbum()},this.stamps=new Set,this.onPostcard=null,this.onClose=null,this.el=document.getElementById(`journal`),this.sealsEl=document.getElementById(`seals`),this.albumEl=document.getElementById(`album`),this.noteEl=document.getElementById(`journal-note`),this.countEl=document.getElementById(`journal-count`),this.postcardBtn=document.getElementById(`postcard-open`),this._timer=0,this.slots=W.map((e,t)=>{let n=document.createElement(`div`);n.className=`slot`;let r=document.createElement(`div`);r.className=`ring`;let i=document.createElement(`span`);return i.textContent=e.name,n.append(r,i),n.style.setProperty(`--tilt`,`${[-5,4,-3,6,-4][t]}deg`),this.sealsEl.append(n),r}),document.getElementById(`journal-close`).addEventListener(`click`,()=>this.close()),this.postcardBtn.addEventListener(`click`,()=>this.onPostcard?.()),this.el.addEventListener(`pointerdown`,e=>{clearTimeout(this._timer),e.target===this.el&&this.close()}),this.el.addEventListener(`keydown`,()=>clearTimeout(this._timer)),this._render()}has(e){return this.stamps.has(e)}get isOpen(){return!this.el.classList.contains(`hidden`)}get encounters(){return nS(this.trip,this.people)}restore(e){this.stamps=new Set(e),this._render()}stamp(e){return!this.stamps.has(e)&&(this.stamps.add(e),this.open(e),this._timer=setTimeout(()=>this.close(),2800),!0)}open(e=-1){clearTimeout(this._timer),this.el.classList.remove(`hidden`),this._render(e),this._renderAlbum(),this.el.querySelector(`.entries`).scrollTop=0,this.onOpen?.()}close(){clearTimeout(this._timer),this.isOpen&&(this.el.classList.add(`hidden`),this.onClose?.())}toggle(){this.isOpen?this.close():this.open()}_render(e=-1){this.slots.forEach((t,n)=>{if(!this.stamps.has(n)){t.replaceChildren();return}if(t.firstChild&&n!==e)return;let r=document.createElement(`img`);if(r.src=eS(n),r.alt=``,r.draggable=!1,n===e&&(r.className=`fresh`),t.replaceChildren(r),_p[n]){let r=document.createElement(`img`);r.src=gp(_p[n]),r.alt=``,r.draggable=!1,r.className=n===e?`buddy fresh`:`buddy`,r.addEventListener(`error`,()=>r.remove()),t.append(r)}});let t=this.stamps.size;this.countEl.textContent=t?`${t}/${W.length}`:``,this.refresh()}refresh(){let{peak:e}=this.trip;this.postcardBtn.hidden=document.getElementById(`letter-open`).hidden=document.getElementById(`scroll-open`).hidden=!e,this.noteEl.textContent=e?`光明顶 · 愿你记得这天清晨。`:`到了光明顶，有一封信在等你。`,this.isOpen&&this._renderMemories()}_renderMemories(){let{peak:e,gifts:t,mitt:n,heart:r,snowman:i,date:a}=this.trip,o=document.getElementById(`memories`);if(o.replaceChildren(),this.sealsEl.classList.toggle(`route-only`,e&&!this.stamps.size),t.length){let e=document.createElement(`div`);e.className=`gifts`;for(let n of[...t].sort()){let t=document.createElement(`button`);t.type=`button`,t.dataset.gift=String(n),t.title=`翻看${Lm[n][1]}`,t.onclick=()=>this.onGift?.(n),t.append(nb([xb,yb,db,hb,bb][n]),Lm[n][1]),e.append(t)}o.append(e)}let s=this.encounters;if(s.length?o.append(sS(s)):e&&o.append(sS([{who:`peak`,scene:`peak`,name:`光明顶`,place:a,text:`出发时，石阶旁的灯还亮着。走到这里，天边已经有了暖色。`}])),n){let e=document.createElement(`p`);e.className=`mitt`,e.textContent=zm[n],o.append(e)}let c=[this.trip.wave&&`向雾里的影子挥了挥手`,this.trip.quiet&&`陪松鼠安静了一会儿`,this.trip.together&&`在雾中留下两行脚印`,this.trip.watch&&(this.trip.watch===`fog`?`值夜时雾没散`:`记下了松梢的位置`),r&&`在雪地里画了颗心`,this.trip.plum&&`听见梅枝上的铃响了`,i&&`在光明顶堆了个小雪人`,this.trip.tea&&`茶摊里喝了杯${this.trip.tea}`,this.trip.window&&`在小屋的窗边捧着茶看日出`].filter(Boolean),l=this.trip.leaves.map(e=>({wintergreen:`一丛绿叶`,berries:`一串红果`,fern:`一片小蕨叶`})[e]);if(l.length&&c.push(`雪里藏着${l.join(`、`)}`),c.length){let e=document.createElement(`p`);e.textContent=`${c.join(`，`)}。`,o.append(e)}}_renderAlbum(){let{list:e,chosen:t}=this.shots;if(this.albumEl.hidden=e.length===0,!e.length)return;let n=document.createElement(`p`);n.textContent=`沿途留影`;let r=document.createElement(`div`);r.className=`thumbs`,e.forEach((e,n)=>{let i=document.createElement(`img`);i.src=e.thumb,i.alt=``,i.draggable=!1,n===t&&(i.className=`chosen`);let a=document.createElement(`button`);a.setAttribute(`aria-pressed`,String(n===t)),a.setAttribute(`aria-label`,`用第 ${n+1} 张照片做明信片 · ${e.label}`),a.title=`明信片封面 · ${e.label}`,a.append(i),a.addEventListener(`click`,()=>{this.shots.choose(n),this.albumEl.querySelectorAll(`button`)[n]?.focus({preventScroll:!0})}),r.append(a)}),this.albumEl.replaceChildren(n,r)}},lS=`天亮前出发，
穿过一线天的雾，
在光明顶等到了日出。`,uS=`"Kaiti SC", "STKaiti", "KaiTi", "Songti SC", "STSong", serif`,dS=1600,fS=1040,pS=`#2b3a4a`,mS=`#f6efe1`,hS=140,gS=172,_S=10;function vS(e,t,n,r){e.save(),e.shadowColor=`rgba(70, 50, 30, 0.24)`,e.shadowBlur=n*.06,e.shadowOffsetY=n*.02,e.fillStyle=`#fffaf0`,e.fillRect(0,0,n,r),e.restore();let i=n*.03;e.fillStyle=mS;for(let[t,a,o]of[[n,r,!0],[r,n,!1]]){let n=Math.round(t/(i*3.2));for(let r=0;r<=n;r++){let s=t*r/n;for(let t of[0,a])e.beginPath(),e.arc(o?s:t,o?t:s,i,0,Math.PI*2),e.fill()}}let a=n*.085,o=r*.19,s=n-a*2,c=r-a-o,l=e.createLinearGradient(0,a,0,a+c);l.addColorStop(0,`#bcd3ea`),l.addColorStop(1,`#f7e3cd`),e.fillStyle=l,e.fillRect(a,a,s,c),e.save(),e.beginPath(),e.rect(a,a,s,c),e.clip();let u=Math.min(s*.94/t.width,c*.95/t.height),d=t.width*u,f=t.height*u;e.drawImage(t.image,a+(s-d)/2,a+c-f,d,f),e.restore(),e.strokeStyle=`#b9ab8e`,e.lineWidth=Math.max(1,n*.011),e.strokeRect(a,a,s,c),e.fillStyle=pS,e.font=`bold ${Math.round(n*.17)}px ${uS}`,e.textAlign=`center`,e.textBaseline=`middle`,e.fillText(`黄山`,n/2,a+c+o/2),e.textBaseline=`alphabetic`}function yS(e,t,n){let r=[];for(let i of t.split(`
`)){let t=Array.from(i);for(;t.length;){let i=1;for(;i<t.length&&e.measureText(t.slice(0,i+1).join(``)).width<=n;)i++;for(i<t.length&&i>5&&t.length-i<3&&(i=t.length-3);i>1&&(/[，。、！？；：”）…]/.test(t[i])||/[“（]/.test(t[i-1]));)i--;r.push(t.splice(0,i).join(``))}}return r}function bS(e,t,n){if(!n.length)return[];let r=[`${t}　${n[0]}`];for(let t of n.slice(1)){let n=`${r.at(-1)} · ${t}`;e.measureText(n).width>930?r.push(`　　　　　${t}`):r[r.length-1]=n}return r}function xS(e,t,n,r={}){let i=document.createElement(`canvas`);i.width=dS,i.height=fS;let a=i.getContext(`2d`);a.fillStyle=mS,a.fillRect(0,0,dS,fS),a.strokeStyle=`#d8ccb2`,a.lineWidth=2,a.strokeRect(22,22,1556,996);let o=e.width/e.height,s=o<1,c=s?Math.min(908,748/o):640,l=s?c*o:960,u=s?Math.max(660,l+164):1090,d=1536,f=s?(u-l)/2:66,p=s?(fS-c)/2:66;a.save(),a.shadowColor=`rgba(70, 50, 30, 0.28)`,a.shadowBlur=26,a.shadowOffsetY=8,a.fillStyle=`#fff`,a.fillRect(f-14,p-14,l+28,c+28),a.restore();let m=Math.max(l/e.width,c/e.height),h=l/m,g=c/m;a.drawImage(e,(e.width-h)/2,(e.height-g)/2,h,g,f,p,l,c);let _=[...t].sort((e,t)=>e-t),v=_.map(e=>n?.[vp[e]]).filter(Boolean);if(v.length){let e=v.length,t=Math.min(hS,Math.floor((d-u-_S*(e-1))/e)),n=Math.round(t*gS/hS);v.forEach((r,i)=>{let o=d-(e-i)*t-(e-1-i)*_S;a.save(),a.translate(o+t/2,62+n/2),a.rotate([-2,1.5,-1,2,-1.5][(i+5-e)%5]*Math.PI/180),a.translate(-t/2,-n/2),vS(a,r,t,n),a.restore()})}else{let e=1396;a.fillStyle=`#fffaf0`,a.fillRect(e,62,140,172),a.strokeStyle=`#b9ab8e`,a.setLineDash([7,5]),a.strokeRect(e,62,140,172),a.setLineDash([]),a.fillStyle=`#e2674a`,a.beginPath(),a.arc(1488,124,22,0,Math.PI*2),a.fill(),a.fillStyle=`#6f8fb4`,a.beginPath(),a.moveTo(1408,194),a.lineTo(1442,132),a.lineTo(1466,166),a.lineTo(1492,142),a.lineTo(1524,194),a.closePath(),a.fill(),a.fillStyle=pS,a.font=`bold 24px ${uS}`,a.textAlign=`center`,a.fillText(`黄山`,1466,222)}a.textAlign=`left`,a.textBaseline=`alphabetic`,a.fillStyle=pS,a.font=`bold 88px ${uS}`,a.fillText(`雾凇黄山`,u,340),r.plum&&$y(a,1438,259,105),a.strokeStyle=`#c9bca2`,a.lineWidth=2,a.beginPath(),a.moveTo(u,368),a.lineTo(d,368),a.stroke();let y=r.message?.trim()||lS,b;for(let e=42;e>=28&&(a.font=`${e}px ${uS}`,b=yS(a,y,d-u),!(b.length<=5));e-=2);a.fillStyle=`#3d4b5a`,b.forEach((e,t)=>a.fillText(e,u,432+t*48)),a.font=`30px ${uS}`,a.fillStyle=`#6b7684`,a.textAlign=`right`,r.signature&&a.fillText(r.signature,d,669,d-u),a.fillText(r.date?`${r.date} · 于光明顶`:`黄山 · 光明顶`,d,713);let x=s?(d-u)/5:204,S=x-8;_.forEach((e,t)=>{a.save(),a.translate(s?u+(t+.5)*x:f+96+t*x,s?842:880),a.rotate([-5,4,-3,6,-4][e]*Math.PI/180),a.drawImage($x(e),-S/2,-S/2,S,S),a.restore()}),_.length||(a.textAlign=`center`,a.font=`42px ${uS}`,a.fillStyle=`#945043`,a.fillText(`山高路远，幸而同看一场日出。`,s?(u+d)/2:f+l/2,s?844:881,s?d-u:l));let C=W.map(e=>e.name.split(` · `).pop());if(s)return a.fillStyle=`#566370`,a.textAlign=`center`,a.font=`32px ${uS}`,a.fillText(C.join(`  ·  `),(u+d)/2,976,d-u),i;a.textAlign=`left`,a.fillStyle=`#8a8f96`,a.font=`28px ${uS}`,a.fillText(`这一路走过`,u,836),a.fillStyle=pS,a.font=`34px ${uS}`;let w=[``];for(let e of C){let t=w[w.length-1],n=t?`${t} · ${e}`:e;a.measureText(n).width>d-u&&t?w.push(e):w[w.length-1]=n}return w.forEach((e,t)=>a.fillText(e,u,892+t*52)),i}function SS(e){let t=document.createElement(`canvas`);t.width=1080;let n=t.getContext(`2d`),{shots:r,trip:i,encounters:a,stamps:o}=e;n.font=`34px ${uS}`;let s=[...bS(n,`小铺留念`,[...i.gifts].sort().map(e=>Lm[e][1])),i.mitt&&zm[i.mitt],i.heart&&`天海雾凇林的雪地上，留着一颗心。`,i.plum&&`梅枝上的铜铃响了三声。一片花瓣，落在了袖口。`,i.snowman&&`在光明顶堆了一个戴红帽子的小雪人。`,i.message||`天亮之前出发，山顶有光。`,i.signature].filter(Boolean).flatMap(e=>yS(n,e,930)),c=r.list.filter((e,t)=>t!==r.chosen),l=r.list[r.chosen],u=Math.min(1180,Math.round(934*l.full.height/l.full.width)),d=328+u+Math.ceil(c.length/2)*390,f=d+(a.length?83+Math.ceil(a.length/2)*117:0);t.height=f+s.length*58+(o.size?310:120),n.fillStyle=mS,n.fillRect(0,0,1080,t.height),n.strokeStyle=`#c1ac88`,n.lineWidth=2,n.strokeRect(26,26,1028,t.height-52),n.fillStyle=pS,n.font=`bold 74px ${uS}`,n.fillText(`雾凇黄山`,72,136),i.plum&&$y(n,413,48,178),n.font=`30px ${uS}`,n.fillStyle=`#934130`,n.fillText(`一线天  ·  迎客松  ·  鳌鱼峰  ·  飞来石  ·  光明顶`,76,199),i.date&&(n.textAlign=`right`,n.fillText(i.date,1006,133));function p(e,t,r,i,a){let{full:o,label:s}=e,c=Math.min(i/o.width,a/o.height),l=o.width*c,u=o.height*c,d=t+(i-l)/2,f=r+(a-u)/2;n.fillStyle=`#fff`,n.fillRect(d-8,f-8,l+16,u+16),n.drawImage(o,d,f,l,u),n.fillStyle=`#586574`,n.font=`28px ${uS}`,n.textAlign=`center`,n.fillText(s,t+i/2,f+u+48,i)}return p(l,73,245,934,u),c.forEach((e,t)=>{let n=t%2==0&&t===c.length-1;p(e,t%2?560:72,350+u+Math.floor(t/2)*390,n?936:448,300)}),n.textAlign=`left`,a.length&&(n.fillStyle=`#934130`,n.font=`bold 34px ${uS}`,n.fillText(`山路相逢`,74,d+54),n.fillStyle=`#c1ac88`,n.fillRect(238,d+42,765,1.5),a.forEach(({scene:e,name:t,place:r},i)=>{let a=70+i%2*480,o=d+78+Math.floor(i/2)*117;rS(n,e,a,o,180,104),n.fillStyle=pS,n.font=`bold 30px ${uS}`,n.fillText(t,a+192,o+44,260),n.fillStyle=`#526a67`,n.font=`26px ${uS}`,n.fillText(r,a+192,o+82,260)})),n.font=`34px ${uS}`,n.fillStyle=pS,s.forEach((e,t)=>n.fillText(e,74,f+58+t*58)),[...o].sort().forEach((e,r)=>n.drawImage($x(e),70+190*r,t.height-235,165,165)),t}var CS=class{constructor(){this.el=document.getElementById(`postcard`),this.img=document.getElementById(`postcard-img`),this.saveBtn=document.getElementById(`postcard-save`),this.swapBtn=document.getElementById(`postcard-swap`),this.writeBtn=document.getElementById(`postcard-write`),this.form=document.getElementById(`letter-form`),this.message=document.getElementById(`message`),this.signature=document.getElementById(`signature`),this.writeBtn.onclick=()=>this.edit(),document.getElementById(`letter-cancel`).onclick=()=>this.cancelEdit(),this.form.onsubmit=e=>{e.preventDefault(),this.form.hidden=!0,this.onWrite?.(this.message.value.trim(),this.signature.value.trim()),this.writeBtn.focus()},this.onSwap=null,this.onClose=null,document.getElementById(`postcard-close`).addEventListener(`click`,()=>this.close()),this.saveBtn.addEventListener(`click`,()=>this._save().catch(()=>this.onError?.())),this.swapBtn.addEventListener(`click`,()=>this.onSwap?.()),this.el.addEventListener(`pointerdown`,e=>{e.target===this.el&&this.close()})}get isOpen(){return!this.el.classList.contains(`hidden`)}show(e,t,n,r=!1){this.scroll=r,this.el.classList.toggle(`scroll`,r),this.img.alt=r?`黄山游览手账长图`:`雾凇黄山明信片`,this.writeBtn.hidden=r,this.form.hidden=!0,this.message.value=n.message,this.signature.value=n.signature,this._releaseImage(),this.img.style.aspectRatio=`${e.width} / ${e.height}`;let i=this.revision;this.saveBtn.disabled=!0,e.toBlob(t=>{i===this.revision&&(t?(this.blob=t,this.img.src=this.imageURL=URL.createObjectURL(t),this.saveBtn.disabled=!1):(this.img.src=e.toDataURL(`image/jpeg`,.92),this.onError?.()))},`image/jpeg`,.92),this.swapBtn.hidden=!t,this.el.classList.remove(`hidden`),this.el.querySelector(`.page`).scrollTop=0,this.onOpen?.()}edit(){this.draft=[this.message.value,this.signature.value],this.form.hidden=!1,this.message.focus(),this.form.scrollIntoView({block:`nearest`})}cancelEdit(){[this.message.value,this.signature.value]=this.draft,this.form.hidden=!0,this.writeBtn.focus()}close(){this.isOpen&&(this.el.classList.add(`hidden`),this._releaseImage(),this.onClose?.())}_releaseImage(){this.revision=(this.revision??0)+1,this.imageURL&&URL.revokeObjectURL(this.imageURL),this.blob=this.imageURL=null,this.img.removeAttribute(`src`)}async _save(){if(!this.blob)return;let e=new File([this.blob],this.scroll?`雾凇黄山游览手账.jpg`:`雾凇黄山明信片.jpg`,{type:`image/jpeg`});if(document.body.classList.contains(`touch`)&&navigator.share&&navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e],title:`雾凇黄山`});return}catch(e){if(e.name===`AbortError`)return}let t=document.createElement(`a`);t.href=URL.createObjectURL(e),t.download=e.name,t.click(),setTimeout(()=>URL.revokeObjectURL(t.href),1e4)}},wS=[{pixels:2,shadow:2048,range:1,flakes:1,terrain:180},{pixels:1.5,shadow:2048,range:1,flakes:1,terrain:180},{pixels:1.25,shadow:1024,range:.9,flakes:.8,terrain:160},{pixels:1,shadow:1024,range:.8,flakes:.7,terrain:140},{pixels:1,shadow:1024,range:.65,flakes:.5,terrain:120},{pixels:.8,shadow:1024,range:.55,flakes:.4,terrain:110}],TS=`wusong-huangshan-quality`,ES={high:0,balanced:2,eco:5},DS=1/45,OS=90,kS=3,AS=class{constructor(){this.reset()}reset(){this.lastSlot=-1/0}shouldDraw(e,t){let n=1e3/(t?30:15),r=this.lastSlot+n;return e+2<r?!1:(this.lastSlot=e-r>=n?e:r,!0)}},jS=class{constructor(e){this.onChange=e,this.fps=0,this.capped=!1,this._times=new Float32Array(OS),this._frames=-40,this._probe=null;let t=0;try{t=Number(localStorage.getItem(TS))||0}catch{}this.autoLevel=Math.min(wS.length-1,Math.max(0,Math.floor(t)-1)),this.mode=`auto`;try{let e=localStorage.getItem(`${TS}-mode`);Object.hasOwn(ES,e)&&(this.mode=e)}catch{}this.level=ES[this.mode]??this.autoLevel}select(e){if(e===`auto`||Object.hasOwn(ES,e)){this.mode===`auto`&&(this.autoLevel=this.level),this.mode=e,this._probe=null,this.capped=!1,this._set(ES[e]??this.autoLevel);try{localStorage.setItem(`${TS}-mode`,e)}catch{}}}get settings(){let e=wS[this.level];return{...e,pixels:Math.min(window.devicePixelRatio||1,e.pixels)}}frame(e){if(this.capped||this.mode!==`auto`)return;if(document.visibilityState!==`visible`){this._frames=-40;return}if(e>.25||++this._frames<=0||(this._times[this._frames-1]=e,this._frames<OS))return;let t=this._times.sort()[45];this.fps=1/t,this._frames=0,this._judge(t)}_judge(e){let t=this._probe;if(t){if(e<t.typical*.88||e<=DS)this._probe=null,this._remember();else if(t.tries>=kS||!this._step()){this._probe=null,this.capped=!0,this._set(t.level);return}else{t.tries++;return}}if(e<=DS)return;let n=this.level;this._step()&&(this._probe={level:n,typical:e,tries:1})}_step(){let e=this.level,t=JSON.stringify(this.settings);for(let n=e+1;n<wS.length;n++)if(this.level=n,JSON.stringify(this.settings)!==t)return this._set(n),!0;return this.level=e,!1}_set(e){this.level=e,this._frames=-40,this.onChange(this.settings)}_remember(){try{localStorage.setItem(TS,String(this.level))}catch{}}},MS=`wusong-huangshan-sound`,NS=`wusong-huangshan-step`,PS=.55,FS=1,IS=2.4,LS=.2,RS=[0,2,4,7,9],zS=220,BS=e=>e[Math.floor(Math.random()*e.length)],VS=1.6;function HS(e=2049){let t=new Float32Array(e),n=.7;for(let r=0;r<e;r++){let i=(r/(e-1)*2-1)*VS,a=Math.abs(i);t[r]=Math.sign(i)*(a<=n?a:n+.27*Math.tanh((a-n)/.27))}return t}function US(e,t){let n=e.createBuffer(1,Math.round(e.sampleRate*t),e.sampleRate),r=n.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=Math.random()*2-1;return n}function WS(e,t){let n=Math.round(e.sampleRate*t),r=e.createBuffer(2,n,e.sampleRate);for(let e=0;e<2;e++){let t=r.getChannelData(e),i=0;for(let e=0;e<n;e++)i+=(Math.random()*2-1-i)*.35,t[e]=i*(1-e/n)**2.6}return r}var GS=[{name:`松软的新雪`,grains:2600,ring:.0018,bands:[[480,1,1],[1150,1.2,.6],[2300,1.2,.2]],soft:2200,squeak:0,thud:.5,length:.32},{name:`冷天的干雪`,grains:1700,ring:.0012,bands:[[950,1.5,.85],[2100,1.9,.9],[3700,1.6,.3]],soft:5500,squeak:.4,thud:.3,length:.34},{name:`结了壳的硬雪`,grains:800,ring:8e-4,bands:[[1600,2.2,.8],[3100,2.4,1],[5200,2,.4]],soft:7500,squeak:.12,thud:.22,length:.26}],KS=6,qS=.26;function JS(e,t,n){let r=0,i=0,a=0,o=0,s=0,c=0,l=0,u=t=>{let o=2*Math.PI*Math.min(t,e*.45)/e,s=Math.sin(o)/(2*n);r=s/(1+s),i=-2*Math.cos(o)/(1+s),a=(1-s)/(1+s)};return u(t),{feed:e=>{let t=r*(e-s)-i*c-a*l;return s=o,o=e,l=c,c=t,t},tune:u}}function YS(e,t,n){let r=Math.round(e.length*t),i=new Float32Array(r),a=e.bands.map(([e,r,i])=>({r:JS(t,e*(.9+n()*.2),r),gain:i})),o=JS(t,1500,9),s=Math.exp(-1/(e.ring*t)),c=1-Math.exp(-2*Math.PI*e.soft/t),l=.035+n()*.012,u=l+.085+n()*.05,d=.6+n()*.3,f=e=>{let t=Math.exp(-(((e-l)/.022)**2)),n=Math.exp(-(((e-u)/(.05+.07*(e>u)))**2));return t+d*n},p=.9+n()*.2,m=0,h=0,g=0,_=0;for(let u=0;u<r;u++){let r=u/t,d=f(r);n()<e.grains*d/t&&(m+=(.25+n()*n()*1.5)*Math.sqrt(d)),m*=s;let v=m*(n()*2-1),y=0;for(let e of a)y+=e.r.feed(v)*e.gain;e.squeak&&(u%24==0&&o.tune((1250+1100*Math.min(1,Math.max(0,(r-l)/.2)))*p),y+=o.feed(v)*e.squeak*2.2),_+=(y-_)*c,y=_;let b=r-l+.02;b>0&&(h+=2*Math.PI*(62+46*Math.exp(-b/.03))/t,y+=Math.sin(h)*e.thud*.5*Math.exp(-b/.045)*Math.min(1,b/.004)),i[u]=y,g=Math.max(g,Math.abs(y))}let v=Math.round(.03*t);for(let e=0;e<r;e++)i[e]*=Math.min(1,(r-e)/v)*.9/(g||1);return i}var XS=class{constructor({quiet:e=!1}={}){this.ctx=null,this.temporary=e,this.muted=e,this.stepChoice=`auto`,this.weatherStep=1,this._lastTake=-1,this._leftFoot=!1;try{this.muted=e||localStorage.getItem(MS)===`off`;let t=localStorage.getItem(NS);t!==null&&t!==`auto`&&GS[Number(t)]&&(this.stepChoice=Number(t))}catch{}this._shelter=0,this._nextNote=0,this._degree=4,this._inPhrase=4}unlock(){if(!this.muted){if(this._claimSpeaker(),!this.ctx){let e=window.AudioContext||window.webkitAudioContext;if(!e)return;this.build(new e)}this.ctx.state!==`running`&&this.ctx.resume?.().catch(()=>{})}}_claimSpeaker(){try{navigator.audioSession&&navigator.audioSession.type!==`playback`&&(navigator.audioSession.type=`playback`)}catch{}}report(){if(this.muted)return`关着`;if(!this.ctx)return`还没启动`;let e={running:`在响`,suspended:`停着`,interrupted:`被系统打断了`,closed:`关掉了`}[this.ctx.state]??this.ctx.state,t=navigator.audioSession;return e+(t?t.type===`playback`?`，静音模式下也响`:`，会被静音模式关掉（${t.type}）`:``)}setMuted(e){this.muted=e;try{this.temporary||localStorage.setItem(MS,e?`off`:`on`)}catch{}this.ctx?(this.master.gain.setTargetAtTime(+!e,this.ctx.currentTime,.05),e?setTimeout(()=>this.muted&&this.ctx.suspend?.(),300):(this._claimSpeaker(),this.ctx.resume?.().catch(()=>{}))):e||this.unlock()}setHidden(e){this.ctx&&(e?this.ctx.suspend?.():this.muted||this.ctx.resume?.().catch(()=>{}))}build(e){this.ctx=e;let t=(t,n)=>{let r=e.createGain();return r.gain.value=t,r.connect(n),r},n=e.createDynamicsCompressor();n.threshold.value=-9,n.knee.value=6,n.ratio.value=12,n.attack.value=.003,n.release.value=.2;let r=e.createWaveShaper();r.curve=HS(),r.connect(e.destination),n.connect(t(1/VS,r)),this.master=t(+!this.muted,t(IS,n)),this.effects=t(FS,this.master);let i=t(PS,this.master);this.noise=US(e,4);let a=e.createConvolver();a.buffer=WS(e,3.4),a.connect(t(.55,i)),this.musicOut={dry:t(.75,i),wet:a};let o=e.createConvolver();o.buffer=a.buffer,o.connect(t(.5,this.effects)),this.chimeOut={dry:t(.8,this.effects),wet:o};let s=e.createBufferSource();s.buffer=this.noise,s.loop=!0;let c=e.createBiquadFilter();c.type=`lowpass`,c.frequency.value=230,this.windTone=e.createBiquadFilter(),this.windTone.type=`bandpass`,this.windTone.frequency.value=480,this.windTone.Q.value=1.3;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=900,l.Q.value=.5,this.windLow=t(0,this.effects),this.windHigh=t(0,this.effects),this.windAir=t(0,this.effects),s.connect(c).connect(this.windLow),s.connect(this.windTone).connect(this.windHigh),s.connect(l).connect(this.windAir),s.start()}update(e,{wind:t,gust:n,height:r,sheltered:i=0,dawn:a,summit:o}){let s=this.ctx;if(!s||s.state!==`running`)return;let c=s.currentTime;this._shelter+=(i-this._shelter)*(1-Math.exp(-1.5*e)),n??=Mu(c);let l=(.2+.8*t)*(.45+.55*r)*(1-.6*this._shelter)*(o?.55:1);this.windLow.gain.setTargetAtTime(.95*l*(.55+.45*n),c,.4),this.windHigh.gain.setTargetAtTime(.32*l*n*n,c,.4),this.windAir.gain.setTargetAtTime(LS*l*(.55+.45*n),c,.4),this.windTone.frequency.setTargetAtTime(380+420*n*(.4+.6*t),c,.6),this._schedule(a)}sunrise(){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let e=this.ctx.currentTime+.3;for(let[t,n]of[[0,0],[.1,5],[1,6],[2,7],[3.5,9],[5,3],[5.2,8],[6,7],[8,5],[9.5,6],[11,0],[11.1,5],[11.4,10]]){let r=zS*2**(Math.floor(n/5)+RS[n%5]/12);this.note(r,e+t*.83,n<5?.1:.16,4.7,this.musicOut)}this._nextNote=e+15}_schedule(e){let t=this.ctx;for(;this._nextNote<t.currentTime+.4;){let n=Math.max(this._nextNote,t.currentTime+.05),r=Math.random();this._degree+=r<.42?1:r<.8?-1:r<.9?2:-2,this._degree<0&&(this._degree=-this._degree),this._degree>9&&(this._degree=18-this._degree);let i=e>.75&&Math.random()<.35?2:1,a=zS*2**(Math.floor(this._degree/5)+RS[this._degree%5]/12)*i;this.note(a,n,.15,3.4,this.musicOut),Math.random()<.22&&this.note(a/2,n+.02,.1,4.2,this.musicOut);let o=--this._inPhrase>0?BS([.9,1.35,1.8]):4.5+Math.random()*4;this._inPhrase<=0&&(this._inPhrase=3+Math.floor(Math.random()*4)),this._nextNote=n+o*(1.25-.4*e)}}note(e,t,n,r,i){let a=this.ctx,o=a.createGain();o.gain.setValueAtTime(1e-4,t),o.gain.exponentialRampToValueAtTime(n,t+.012),o.gain.exponentialRampToValueAtTime(1e-4,t+r);let s=a.createOscillator();s.frequency.value=e;let c=a.createOscillator();c.type=`triangle`,c.frequency.value=e*2.003;let l=a.createGain();l.gain.setValueAtTime(.28,t),l.gain.exponentialRampToValueAtTime(.001,t+r*.35),s.connect(o),c.connect(l).connect(o),o.connect(i.dry),o.connect(i.wet);for(let e of[s,c])e.start(t),e.stop(t+r+.05)}_burst(e,{type:t,frequency:n,q:r=.8,rate:i=1,shape:a}){let o=this.ctx,s=o.createBufferSource();s.buffer=this.noise,s.playbackRate.value=i;let c=o.createBiquadFilter();c.type=t,c.frequency.value=n,c.Q.value=r;let l=o.createGain();l.gain.setValueAtTime(1e-4,e);let u=e;for(let[t,n]of a)u=e+t,l.gain.exponentialRampToValueAtTime(Math.max(1e-4,n),u);s.connect(c).connect(l).connect(this.effects),s.start(e,Math.random()*3,u-e+.05)}get stepKind(){let e=this.stepChoice===`auto`?this.weatherStep:this.stepChoice;return GS[e]?e:1}setStepChoice(e){this.stepChoice=e!==`auto`&&GS[e]?e:`auto`;try{this.temporary||localStorage.setItem(NS,String(this.stepChoice))}catch{}}preview(){this.ctx&&!this.muted&&this.ctx.state===`running`&&(this.step(!1,1),this.step(!1,1,this.ctx.currentTime+.48))}_takes(e){return this._steps??=[],this._steps[e]??=Array.from({length:KS},()=>{let t=YS(GS[e],this.ctx.sampleRate,Math.random),n=this.ctx.createBuffer(1,t.length,this.ctx.sampleRate);return n.getChannelData(0).set(t),n})}step(e,t=1,n=this.ctx?.currentTime,r=0){if(!this.ctx||this.muted||this.ctx.state!==`running`||t<.02)return;let i=this.ctx,a=this._takes(this.stepKind),o=Math.floor(Math.random()*(a.length-1));o>=this._lastTake&&o++,this._lastTake=o;let s=i.createBufferSource();s.buffer=a[o],s.playbackRate.value=(e?1.1:1-.12*r)*(.94+Math.random()*.12);let c=i.createGain();if(c.gain.value=qS*t*(e?.85:1)*(.8+Math.random()*.35),s.connect(c),this._leftFoot=!this._leftFoot,i.createStereoPanner){let e=i.createStereoPanner();e.pan.value=this._leftFoot?-.16:.16,c.connect(e).connect(this.effects)}else c.connect(this.effects);s.start(n)}snow(e=this.ctx?.currentTime){this.ctx&&!this.muted&&this.ctx.state===`running`&&(this._burst(e,{type:`bandpass`,frequency:3100,shape:[[.04,.054],[.23,.028],[.85,5e-4]]}),this._burst(e+.16,{type:`lowpass`,frequency:1250,shape:[[.12,.09],[.75,5e-4]]}))}sleeve(){this.ctx&&!this.muted&&this.ctx.state===`running`&&this._burst(this.ctx.currentTime,{type:`bandpass`,frequency:1760,q:.55,shape:[[.045,.028],[.11,.014],[.16,.021],[.32,5e-4]]})}tea(e=this.ctx?.currentTime){this.ctx&&!this.muted&&this.ctx.state===`running`&&(this.note(1480,e,.063,.47,this.chimeOut),this.note(2190,e+.08,.032,.29,this.chimeOut))}enamel(e=!1,t=0,n=1){if(!this.ctx||this.muted||this.ctx.state!==`running`)return;let r=this.ctx.currentTime,i=e?[659.25,880,987.77,1318.5][t%4]:1530;this.note(i,r,(e?.094:.065)*n,e?1.1:.42,this.chimeOut),this.note(i*(e?2.01:1.71),r+.008,.034*n,.25,this.chimeOut),this.note(i*2.83,r,.016*n,.075,this.chimeOut)}bell(e=1,t=this.ctx?.currentTime){if(this.ctx&&!this.muted&&this.ctx.state===`running`)for(let[n,r]of[[0,1],[.41,.48],[.83,.19]]){let i=t+n;this.note(1174.66,i,.112*e*r,3.45,this.chimeOut),this.note(1177.3,i,.047*e*r,2.67,this.chimeOut),this.note(3161,i,.031*e*r,.83,this.chimeOut)}}stamp(e,t=this.ctx?.currentTime){if(!this.ctx||this.ctx.state!==`running`)return;let n=this.ctx,r=n.createOscillator();r.frequency.setValueAtTime(150,t),r.frequency.exponentialRampToValueAtTime(55,t+.12);let i=n.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.38,t+.006),i.gain.exponentialRampToValueAtTime(5e-4,t+.2),r.connect(i).connect(this.effects),r.start(t),r.stop(t+.25),this._burst(t,{type:`lowpass`,frequency:900,shape:[[.004,.28],[.05,5e-4]]}),(e?[5,6,7,8,9,10]:[7,9]).forEach((e,n)=>{let r=zS*2**(Math.floor(e/5)+RS[e%5]/12);this.note(r,t+.18+n*.13,.16,2.6,this.chimeOut)})}shutter(e=this.ctx?.currentTime){this.ctx&&this.ctx.state===`running`&&(this._burst(e,{type:`highpass`,frequency:2400,shape:[[.002,.16],[.03,5e-4]]}),this._burst(e+.085,{type:`highpass`,frequency:1800,shape:[[.002,.13],[.05,5e-4]]}),this._burst(e,{type:`lowpass`,frequency:300,shape:[[.004,.26],[.06,5e-4]]}))}pop(e=1,t=this.ctx?.currentTime){if(!this.ctx||this.muted||this.ctx.state!==`running`||e<.02)return;let n=this.ctx,r=n.createOscillator();r.frequency.setValueAtTime(430,t),r.frequency.exponentialRampToValueAtTime(900,t+.07);let i=n.createGain();i.gain.setValueAtTime(1e-4,t),i.gain.exponentialRampToValueAtTime(.16*Math.min(1,e),t+.012),i.gain.exponentialRampToValueAtTime(1e-4,t+.13),r.connect(i).connect(this.effects),r.start(t),r.stop(t+.16)}chirp(e=1,t=this.ctx?.currentTime){if(!this.ctx||this.muted||this.ctx.state!==`running`||e<.02)return;let n=this.ctx,r=t,i=2+Math.floor(Math.random()*4);for(let t=0;t<i;t++){let t=.05+Math.random()*.06,i=3200+Math.random()*1600,a=n.createOscillator();a.frequency.setValueAtTime(i,r),a.frequency.exponentialRampToValueAtTime(i*(1.15+Math.random()*.25),r+t*.45),a.frequency.exponentialRampToValueAtTime(i*.9,r+t);let o=n.createGain();o.gain.setValueAtTime(1e-4,r),o.gain.exponentialRampToValueAtTime(.12*e,r+.008),o.gain.exponentialRampToValueAtTime(1e-4,r+t),a.connect(o),o.connect(this.chimeOut.dry),o.connect(this.chimeOut.wet),a.start(r),a.stop(r+t+.02),r+=t+.05+Math.random()*.12}}},ZS=.0022,QS=.0045,$S=52,eC=132,tC=.15,nC=300,rC=class{constructor(e){this.canvas=e,this.moveX=0,this.moveY=0,this.fast=!1,this.auto=!1,this.touch=!1,this.onAutoChange=null,this.onModeChange=null,this._keys=new Set,this._stick={id:null,cx:0,cy:0,x:0,y:0,r:$S},this._look={id:null,x:0,y:0},this._lookX=0,this._lookY=0,this._autoHeld=!1,this._autoDownAt=0,this._autoStopOnUp=!1,this._walkPointer=null,this._zone=document.getElementById(`stick-zone`),this._base=document.getElementById(`stick-base`),this._knob=document.getElementById(`stick-knob`),this._walkBtn=document.getElementById(`walk-btn`),this._walkLabel=`沿路前行`,this._bindMode(),this._bindKeys(),this._bindLook(),this._bindStick(),this._bindWalkButton()}consumeLook(e){return e.x=this._lookX,e.y=this._lookY,this._lookX=0,this._lookY=0,e}cancelAuto(){this._autoHeld=!1,this._autoStopOnUp=!1,this._setAuto(!1)}setWalkLabel(e=`沿路前行`){this._walkLabel=e,this._walkBtn.querySelector(`span`).textContent=e,this._walkBtn.title=`${e}（空格）`}release(){this._keys.clear(),this._releaseStick(),this._look.id=this._walkPointer=null,this._tap=null,this._lookX=this._lookY=0,this.cancelAuto()}lockPointer(){let e=this.canvas.requestPointerLock?.();e&&e.catch&&e.catch(()=>{})}get pointerLocked(){return document.pointerLockElement===this.canvas}_bindMode(){let e=e=>{let t=this.touch!==e||document.body.classList.contains(`touch`)!==e;this.touch=e,document.body.classList.toggle(`touch`,e),t&&this.onModeChange?.(e)};e(window.matchMedia(`(pointer: coarse)`).matches),window.addEventListener(`pointerdown`,t=>e(t.pointerType!==`mouse`),!0)}_bindKeys(){window.addEventListener(`keydown`,e=>{e.repeat||this.blocked?.()||e.target.closest?.(`input, textarea, [contenteditable]`)||e.code===`Space`&&(e.target.closest?.(`button`)||this.noAuto?.())||(this._keys.add(e.code),e.code===`Space`&&(e.preventDefault(),this._autoDown()),this._updateMove())}),window.addEventListener(`keyup`,e=>{this._keys.delete(e.code),e.code===`Space`&&this._autoUp(),this._updateMove()}),window.addEventListener(`blur`,()=>this.release())}_bindLook(){let e=this.canvas;e.addEventListener(`pointerdown`,e=>{if(this._look.id!==null||e.button!==0)return;let t=!this.pointerLocked&&this.personAt?.(e.clientX,e.clientY);this._tap=t?{actor:t,x:e.clientX,y:e.clientY}:null,e.pointerType!==`mouse`||t||this.pointerLocked||this.freeLook?.()||this.lockPointer(),this._look.id=e.pointerId,this._look.x=e.clientX,this._look.y=e.clientY}),document.addEventListener(`mousemove`,e=>{this.pointerLocked&&(this._lookX+=e.movementX*ZS,this._lookY+=e.movementY*ZS)}),window.addEventListener(`pointermove`,e=>{if(e.pointerId===this._stick.id)return this._moveStick(e);e.pointerId!==this._look.id||this.pointerLocked||(this._tap&&Math.hypot(e.clientX-this._tap.x,e.clientY-this._tap.y)>9&&(this._tap=null),this._lookX+=(e.clientX-this._look.x)*QS,this._lookY+=(e.clientY-this._look.y)*QS,this._look.x=e.clientX,this._look.y=e.clientY)});let t=e=>{if(e.pointerId===this._look.id){this._look.id=null;let t=this._tap;this._tap=null,t&&e.type===`pointerup`&&Math.hypot(e.clientX-t.x,e.clientY-t.y)<=9&&this.onPerson?.(t.actor)}e.pointerId===this._stick.id&&this._releaseStick(),e.pointerId===this._walkPointer&&(this._walkPointer=null,this._autoUp())};window.addEventListener(`pointerup`,t),window.addEventListener(`pointercancel`,t),e.addEventListener(`contextmenu`,e=>e.preventDefault()),document.addEventListener(`gesturestart`,e=>e.preventDefault())}_bindStick(){this._zone.addEventListener(`pointerdown`,e=>{if(this._stick.id!==null||this.blocked?.())return;e.preventDefault();let t=this._zone.getBoundingClientRect(),n=(parseFloat(getComputedStyle(this._zone).getPropertyValue(`--stick`))||eC)/eC;this._stick.r=$S*n;let r=70*n,i=Math.max(t.left+r,e.clientX),a=Math.min(t.bottom-r,e.clientY);this._stick.id=e.pointerId,this._stick.cx=i,this._stick.cy=a,this._base.style.left=`${i-t.left}px`,this._base.style.top=`${a-t.top}px`,this._base.classList.add(`active`),this._moveStick(e)})}_moveStick(e){let t=this._stick.r,n=(e.clientX-this._stick.cx)/t,r=(e.clientY-this._stick.cy)/t,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),this._knob.style.transform=`translate(${n*t}px, ${r*t}px)`;let a=Math.min(1,i),o=a<tC?0:(a-tC)/.85/(a||1);this._stick.x=n*o,this._stick.y=-r*o,this._updateMove()}_releaseStick(){this._stick.id=null,this._stick.x=0,this._stick.y=0,this._knob.style.transform=``,this._base.style.left=``,this._base.style.top=``,this._base.classList.remove(`active`),this._updateMove()}_bindWalkButton(){this._walkBtn.addEventListener(`click`,e=>{e.detail===0&&!e.pointerType&&this._setAuto(!this.auto),this._walkBtn.blur()}),this._walkBtn.addEventListener(`pointerdown`,e=>{e.preventDefault(),this._walkPointer===null&&(this._walkPointer=e.pointerId,this._autoDown())})}_updateMove(){let e=this._keys,t=(t,n)=>e.has(t)||e.has(n)?1:0,n=t(`KeyD`,`ArrowRight`)-t(`KeyA`,`ArrowLeft`)+this._stick.x,r=t(`KeyW`,`ArrowUp`)-t(`KeyS`,`ArrowDown`)+this._stick.y,i=Math.hypot(n,r);i>1&&(n/=i,r/=i),this.moveX=n,this.moveY=r,this.fast=e.has(`ShiftLeft`)||e.has(`ShiftRight`),i>.1&&this.auto&&this.cancelAuto()}_autoDown(){this._autoHeld=!0,this._autoDownAt=performance.now(),this._autoStopOnUp=this.auto,this.auto||this._setAuto(!0)}_autoUp(){if(!this._autoHeld)return;this._autoHeld=!1;let e=performance.now()-this._autoDownAt;(this._autoStopOnUp||e>nC)&&this._setAuto(!1)}_setAuto(e){this.auto!==e&&(this.auto=e,this._walkBtn.classList.toggle(`on`,e),this._walkBtn.setAttribute(`aria-pressed`,String(e)),this.setWalkLabel(e?`停一停`:`沿路前行`),this.onAutoChange?.(e))}},iC=3e5,aC=15e3,oC=class{constructor(){this._lock=null,this._asking=!1,this._playing=!1,this._activeAt=-1/0,this._retryAt=0}get held(){return!!this._lock}begin(){this._playing=!0,this.touch()}touch(){this._activeAt=performance.now(),this._retryAt=0,this._ask()}update(e){if(!this._playing)return;let t=performance.now();if(e&&(this._activeAt=t),t-this._activeAt<iC)t>=this._retryAt&&this._ask();else if(this._lock){let e=this._lock;this._lock=null,e.release().catch(()=>{})}}_ask(){navigator.wakeLock&&this._playing&&!this._lock&&!this._asking&&document.visibilityState===`visible`&&(this._asking=!0,navigator.wakeLock.request(`screen`).then(e=>{this._lock=e,e.addEventListener(`release`,()=>{this._lock===e&&(this._lock=null)})},()=>{this._retryAt=performance.now()+aC}).finally(()=>{this._asking=!1}))}},sC=.18,cC=1,lC=6,uC=.62,dC=48,fC=6,pC=3,mC=L.degToRad(40),hC=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,gC=`
  uniform sampler2D tScene;
  uniform vec2 uTexel; //                  中间图上一个像素有多大
  uniform float uSun;
  uniform float uLamp;
  uniform float uEyeY; //                  镜头有多高
  uniform vec3 uRight, uUp, uForward; //   镜头的右、上、前
  uniform vec2 uTan; //                    画面最边上的视线往外偏多少（横、竖）
  varying vec2 vUv;
  ${Qu}
  ${nd}

  vec3 seen; // 刚取的那个点，在中间图里是什么颜色
  // 中间图里这个点比白亮出来的部分（灯的光晕），换算成亮度
  vec3 beyond(vec2 offset) {
    seen = texture2D(tScene, vUv + offset * uTexel).rgb;
    return pow(max(seen, 1.0), vec3(2.2)) - 1.0;
  }
  // 这个点是不是露着的天：颜色和天在这个方向上该有的颜色对得上才算（差 0.03 以内全算，0.1 以上不算）
  float open(vec3 color, vec3 sky) {
    vec3 off = abs(min(color, 1.0) - sky);
    return 1.0 - smoothstep(0.03, 0.1, max(off.r, max(off.g, off.b)));
  }

  void main() {
    // 周围 13 个点按远近加权平均（照几猫的写法）：缩小的时候细的东西不会一闪一闪
    vec3 a = beyond(vec2(-2.0, 2.0)), b = beyond(vec2(0.0, 2.0)), c = beyond(vec2(2.0, 2.0));
    vec3 d = beyond(vec2(-2.0, 0.0)), e = beyond(vec2(0.0, 0.0)), f = beyond(vec2(2.0, 0.0));
    vec3 g = beyond(vec2(-2.0, -2.0)), h = beyond(vec2(0.0, -2.0)), i = beyond(vec2(2.0, -2.0));
    vec3 j = beyond(vec2(-1.0, 1.0));
    vec3 seenJ = seen;
    vec3 k = beyond(vec2(1.0, 1.0));
    vec3 seenK = seen;
    vec3 l = beyond(vec2(-1.0, -1.0));
    vec3 seenL = seen;
    vec3 m = beyond(vec2(1.0, -1.0));
    vec3 seenM = seen;
    vec3 glow = (e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125) * uLamp;

    float clearSky = 0.0;
    if (uSun > 0.0) {
      // 这个像素对着天上的哪个方向，那个方向上的天比 1 大多少
      vec3 dir = normalize(uForward + uRight * ((vUv.x * 2.0 - 1.0) * uTan.x) + uUp * ((vUv.y * 2.0 - 1.0) * uTan.y));
      vec3 sky = skyColor(dir, uEyeY, 0.0);
      vec3 over = max(sky - 1.0, 0.0);
      vec3 shown = min(sky, 1.0);
      float share = (open(seenJ, shown) + open(seenK, shown) + open(seenL, shown) + open(seenM, shown)) * 0.25;
      clearSky = share * smoothstep(-0.012, 0.016, dir.y);
      if (over.r + over.g + over.b > 0.0) {
        glow += (pow(1.0 + over, vec3(2.2)) - 1.0) * share * uSun;
      }
    }
    gl_FragColor = vec4(glow, clearSky);
  }
`,_C=`
  uniform sampler2D tMask;
  uniform vec2 uSunUV;
  uniform float uAspect;
  varying vec2 vUv;
  void main() {
    vec2 ray = uSunUV - vUv;
    float d = length(ray * vec2(uAspect, 1.0));
    float transmittance = 0.0;
    for (int i = 1; i <= 16; i++) {
      float t = float(i) / 17.0;
      vec2 p = vUv + ray * t;
      transmittance += texture2D(tMask, p).a * (1.0 - 0.4 * t);
    }
    float veil = (1.0 - texture2D(tMask, vUv).a * 0.82) * (1.0 - smoothstep(0.08, 0.63, d));
    gl_FragColor = vec4(vec3(veil * transmittance / 13.0), 1.0);
  }
`,vC=`
  uniform sampler2D tFrom;
  uniform vec2 uTexel;
  varying vec2 vUv;
  vec3 at(vec2 offset) {
    return texture2D(tFrom, vUv + offset * uTexel).rgb;
  }
  void main() {
    vec3 a = at(vec2(-2.0, 2.0)), b = at(vec2(0.0, 2.0)), c = at(vec2(2.0, 2.0));
    vec3 d = at(vec2(-2.0, 0.0)), e = at(vec2(0.0, 0.0)), f = at(vec2(2.0, 0.0));
    vec3 g = at(vec2(-2.0, -2.0)), h = at(vec2(0.0, -2.0)), i = at(vec2(2.0, -2.0));
    vec3 j = at(vec2(-1.0, 1.0)), k = at(vec2(1.0, 1.0)), l = at(vec2(-1.0, -1.0)), m = at(vec2(1.0, -1.0));
    gl_FragColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
  }
`,yC=`
  uniform sampler2D tLow, tHigh;
  uniform vec2 uTexel; // tLow 上一个像素有多大
  uniform float uSpread;
  varying vec2 vUv;
  void main() {
    vec2 o = uTexel;
    vec3 soft = texture2D(tLow, vUv).rgb * 4.0;
    soft += (texture2D(tLow, vUv + vec2(o.x, 0.0)).rgb + texture2D(tLow, vUv - vec2(o.x, 0.0)).rgb +
      texture2D(tLow, vUv + vec2(0.0, o.y)).rgb + texture2D(tLow, vUv - vec2(0.0, o.y)).rgb) * 2.0;
    soft += texture2D(tLow, vUv + o).rgb + texture2D(tLow, vUv - o).rgb +
      texture2D(tLow, vUv + vec2(o.x, -o.y)).rgb + texture2D(tLow, vUv + vec2(-o.x, o.y)).rgb;
    gl_FragColor = vec4(mix(texture2D(tHigh, vUv).rgb, soft / 16.0, uSpread), 1.0);
  }
`,bC=`
  uniform sampler2D tScene, tGlow;
  uniform vec3 uPaper;
  uniform float uStrength;
  uniform float uSunMist;
  uniform sampler2D tShafts;
  varying vec2 vUv;
  void main() {
    vec4 scene = texture2D(tScene, vUv);
    // 和 post.js 的最后一道一样：透明度小于 1 的地方（雾凇薄片镂空的边）透出网页的底色
    vec3 color = clamp(scene.rgb, 0.0, 1.0) + (1.0 - clamp(scene.a, 0.0, 1.0)) * uPaper;
    vec3 glow = texture2D(tGlow, vUv).rgb * uStrength;
    if (uSunMist > 0.0) glow += vec3(1.0, 0.61, 0.32) * texture2D(tShafts, vUv).r * uSunMist;
    // 光是按亮度加的：屏幕色换算成亮度，加上柔光，再换算回屏幕色。没有晕到的地方原样不动
    if (glow.r + glow.g + glow.b > 0.0) color = pow(pow(color, vec3(2.2)) + glow, vec3(1.0 / 2.2));
    gl_FragColor = vec4(color, 1.0);
  }
`,xC=new z,SC=class{constructor(e,{triangle:t,camera:n,paper:r}){this.renderer=e,this.always=!1,this._flat=n,this._checked=!1,this._width=0,this._height=0,this._levels=pC;let i=()=>new en(1,1,{type:g,depthBuffer:!1,minFilter:o,magFilter:o,generateMipmaps:!1});this._small=Array.from({length:fC},i),this._large=Array.from({length:5},i),this._rays=i();let a=(e,n,r)=>{let i=new H(t,new qa({name:e,uniforms:r,vertexShader:hC,fragmentShader:n,depthTest:!1,depthWrite:!1}));return i.frustumCulled=!1,i};this._lens={uEyeY:{value:0},uRight:{value:new z},uUp:{value:new z},uForward:{value:new z},uTan:{value:new R}},this._pick=a(`glow-pick`,gC,{tScene:{value:null},uTexel:{value:new R},uSun:{value:cC},uLamp:{value:0},uSunDir:Zu.uSunDir,uSunDisc:Zu.uSunDisc,uSunGlow:Zu.uSunGlow,uHazeCool:Zu.uHazeCool,uHazeWarm:Zu.uHazeWarm,uZenith:Zu.uZenith,uFog:Zu.uFog,...this._lens}),this._shrink=a(`glow-shrink`,vC,{tFrom:{value:null},uTexel:{value:new R}}),this._shafts=a(`glow-shafts`,_C,{tMask:{value:null},uSunUV:{value:new R},uAspect:{value:1}}),this.sunPoint=new z,this._grow=a(`glow-grow`,yC,{tLow:{value:null},tHigh:{value:null},uTexel:{value:new R},uSpread:{value:uC}}),this._show=a(`glow-show`,bC,{tScene:{value:null},tGlow:{value:null},uPaper:{value:new z(...r).divideScalar(255)},uStrength:{value:sC},uSunMist:{value:0},tShafts:{value:null}})}wanted(e,t){if(this.always||t>0)return!0;if(Zu.uSunDisc.value.y<0)return!1;let n=Zu.uSunGlow.value;if(Math.max(n.x,n.y,n.z)<.02)return!1;let r=Math.atan(Math.tan(L.degToRad(e.getEffectiveFOV())/2)*Math.hypot(1,e.aspect));return e.getWorldDirection(xC).angleTo(Zu.uSunDisc.value)<r+mC}render(e,t,n){let{renderer:r,_small:i,_large:a}=this,o=r.getContext(),s=!this._checked;if(s)for(let e=0;e<8&&o.getError()!==o.NO_ERROR;e++);this._size(e.width,e.height);let c=this._levels,l=this._lens,u=t.matrixWorld.elements;l.uRight.value.set(u[0],u[1],u[2]),l.uUp.value.set(u[4],u[5],u[6]),l.uForward.value.set(-u[8],-u[9],-u[10]),l.uEyeY.value=u[13];let d=Math.tan(L.degToRad(t.getEffectiveFOV())/2);l.uTan.value.set(d*t.aspect,d);let f=this._pick.material.uniforms;f.tScene.value=e.texture,f.uTexel.value.set(1/e.width,1/e.height),f.uLamp.value=lC*n,this._draw(this._pick,i[0]);let p=this._shrink.material.uniforms;for(let e=1;e<c;e++)p.tFrom.value=i[e-1].texture,p.uTexel.value.set(1/i[e-1].width,1/i[e-1].height),this._draw(this._shrink,i[e]);let m=this._grow.material.uniforms,h=i[c-1];for(let e=c-2;e>=0;e--)m.tLow.value=h.texture,m.tHigh.value=i[e].texture,m.uTexel.value.set(1/h.width,1/h.height),this._draw(this._grow,a[e]),h=a[e];let g=this._show.material.uniforms;if(g.uSunMist.value=0,g.tShafts.value=i[0].texture,this.shafts&&Zu.uSunDisc.value.y>0&&Zu.uSunGlow.value.x>.35&&l.uForward.value.dot(Zu.uSunDisc.value)>.4){let e=this.sunPoint.copy(Zu.uSunDisc.value).add(t.position).project(t);if(Math.max(Math.abs(e.x),Math.abs(e.y))<1.03){let n=this._shafts.material.uniforms;n.tMask.value=i[0].texture,n.uSunUV.value.set(.5+e.x*.5,.5+e.y*.5),n.uAspect.value=t.aspect,this._rays.setSize(i[1].width,i[1].height),this._draw(this._shafts,this._rays),g.tShafts.value=this._rays.texture,g.uSunMist.value=(.014+Zu.uGold.value*.038)*(1-L.smoothstep(Math.max(Math.abs(e.x),Math.abs(e.y)),.8,1.03))}}return g.tScene.value=e.texture,g.tGlow.value=h.texture,this._draw(this._show,null),!(s&&(this._checked=!0,o.getError()!==o.NO_ERROR))}_draw(e,t){this.renderer.setRenderTarget(t),this.renderer.render(e,this._flat)}_size(e,t){if(this._width===e&&this._height===t)return;this._width=e,this._height=t,this._levels=L.clamp(Math.round(Math.log2(Math.min(e,t)/dC)),pC,fC);let n=e,r=t;for(let e=0;e<fC;e++)n=e<this._levels?Math.max(1,Math.round(n/2)):1,r=e<this._levels?Math.max(1,Math.round(r/2)):1,this._small[e].setSize(n,r),e<5&&this._large[e].setSize(n,r)}dispose(){for(let e of[...this._small,...this._large,this._rays])e.dispose();for(let e of[this._pick,this._shrink,this._grow,this._shafts,this._show])e.material.dispose()}},CC=[207,220,234],wC=[`half`,`byte`],TC={half:`中间图 16 位`,byte:`中间图 8 位`},EC=new Pr;EC.setAttribute(`position`,new V([-1,-1,0,3,-1,0,-1,3,0],3)),EC.setAttribute(`uv`,new V([0,0,2,0,0,2],2));var DC=new Io(-1,1,1,-1,0,1),OC=new R;function kC(e,t){let n=[{antialias:t,depth:t,powerPreference:`high-performance`},{antialias:t,depth:t},{antialias:!1,depth:!0}],r=null;for(let t of n)try{return new pu({canvas:e,...t})}catch(e){r=e}throw r}function AC(e){let t=new en(1,1,{type:e===`half`?g:l,samples:4,depthBuffer:!0,resolveDepthBuffer:!1,minFilter:r,magFilter:r,generateMipmaps:!1});return t.isXRRenderTarget=!0,t.texture.colorSpace=Be,e===`byte`&&(t.texture.internalFormat=`RGBA8`),t}var jC=class{constructor(e,{direct:t,kind:n,glow:r}={}){if(this.canvas=e,this._kindOpt=n,this._glowOpt=r,this.smooth=t===`1`||t===`both`,this.renderer=kC(e,this.smooth),this.kind=null,this.target=null,this.direct=!1,this.glow=null,this.noGlow=!1,this.lamps=0,this.lost=!1,this.onContextLost=null,this.onContextRestored=null,this._bindContext(e),t!==`1`&&(this._screen=new H(EC,new qa({name:`post-screen`,uniforms:{tScene:{value:null},uPaper:{value:new z(...CC).divideScalar(255)}},vertexShader:`
            varying vec2 vUv;
            void main() {
              vUv = uv;
              gl_Position = vec4(position.xy, 0.0, 1.0);
            }
          `,fragmentShader:`
            uniform sampler2D tScene;
            uniform vec3 uPaper;
            varying vec2 vUv;
            void main() {
              vec4 scene = texture2D(tScene, vUv);
              // 透明度小于 1 的地方（雾凇薄片镂空的边）透出网页的底色，和直接画到屏幕时浏览器做的一样
              gl_FragColor = vec4(clamp(scene.rgb, 0.0, 1.0) + (1.0 - clamp(scene.a, 0.0, 1.0)) * uPaper, 1.0);
            }
          `,depthTest:!1,depthWrite:!1})),this._screen.frustumCulled=!1,this._cap=new H(EC,new qa({name:`post-cap`,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`,transparent:!0,blending:5,blendEquation:103,depthTest:!1,depthWrite:!1})),this._cap.frustumCulled=!1,this._cap.renderOrder=1e6,this._cap.visible=!1,this._capAlpha=new H(EC,new qa({name:`post-cap-alpha`,vertexShader:`void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`void main() { gl_FragColor = vec4(1.0); }`,transparent:!0,blending:5,blendEquation:100,blendSrc:200,blendDst:201,blendEquationAlpha:103,blendSrcAlpha:201,blendDstAlpha:201,depthTest:!1,depthWrite:!1})),this._capAlpha.frustumCulled=!1,this._capAlpha.renderOrder=1e6,this._capAlpha.visible=!1,this._initTargets(),!this.kind&&!this.smooth)){console.warn(`中间图在这台设备上用不了，改回直接画到屏幕`);let t=e.cloneNode(!1);this.renderer.dispose(),this.renderer.forceContextLoss(),e.replaceWith(t),this.canvas=t,this.smooth=!0,this.renderer=kC(t,!0),this._bindContext(t)}this.renderer.info.autoReset=!1}_bindContext(e){e.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.lost=!0,this.onContextLost?.()}),e.addEventListener(`webglcontextrestored`,()=>{this.lost=!1,this._screen&&!this.smooth&&this._initTargets(),this.onContextRestored?.()})}_initTargets(){if(this.target?.dispose(),this.target=null,this.kind=null,this.glow?.dispose(),this.glow=null,wC.filter(e=>!this._kindOpt||e===this._kindOpt).some(e=>this._try(e)),this.kind===`half`&&this._glowOpt!==`0`)try{this.glow=new SC(this.renderer,{triangle:EC,camera:DC,paper:CC})}catch(e){console.warn(`柔光在这台设备上做不出来，不用它`,e),this.glow=null}}get label(){return!this.target||this.direct?`直接画`:TC[this.kind]+(this.glow&&!this.noGlow?` + 柔光`:``)}render(e,t){let{renderer:n}=this;this.lost||n.getContext().isContextLost?.()||(n.info.reset(),n.getDrawingBufferSize(OC).x<1||OC.y<1||(!this.target||this.direct?n.render(e,t):this._through(e,t)))}_through(e,t){let{renderer:n,target:r,_cap:i,_capAlpha:a}=this;n.getDrawingBufferSize(OC),(r.width!==OC.x||r.height!==OC.y)&&r.setSize(OC.x,OC.y),i.parent!==e&&e.add(i,a);let o=this.noGlow?null:this.glow,s=o?this.lamps:0;if(i.visible=this.kind===`half`&&!(s>0),a.visible=this.kind===`half`&&s>0,n.setRenderTarget(r),n.render(e,t),i.visible=a.visible=!1,o?.wanted(t,s)){if(o.render(r,t,s))return;console.warn(`柔光在这台设备上做不出来，不用它`),o.dispose(),this.glow=null}n.setRenderTarget(null),n.render(this._screen,DC)}_try(e){let t=this.renderer.getContext();return e===`half`&&!t.getExtension(`EXT_color_buffer_float`)&&!t.getExtension(`EXT_color_buffer_half_float`)?!1:(this.kind=e,this.target=AC(e),this._screen.material.uniforms.tScene.value=this.target.texture,this._works()?!0:(console.warn(`${TC[e]}在这台设备上画出来不对，不用它`),this.target.dispose(),this.target=null,this.kind=null,!1))}_works(){let{renderer:e}=this,t=e.getContext(),n=new Uint8Array(4),r=()=>(t.readPixels(t.drawingBufferWidth>>1,t.drawingBufferHeight>>1,1,1,t.RGBA,t.UNSIGNED_BYTE,n),[n[0],n[1],n[2]]),i={color:7114676,fog:!1,depthTest:!1,depthWrite:!1},a=new fi(i),o=new fi({...i,opacity:.5,alphaToCoverage:!0}),s=new H(EC,a);s.position.z=-.5,s.frustumCulled=!1;let c=e.toneMapping,l=e.getClearAlpha();e.toneMapping=4;try{for(let e=0;e<8&&t.getError()!==t.NO_ERROR;e++);e.setRenderTarget(null),e.render(s,DC);let n=r();this._through(s,DC);let i=r();s.material=o,this._through(s,DC);let a=r(),c=i.map((e,t)=>e+.5*CC[t]);return t.getError()===t.NO_ERROR&&Math.max(...n)>20&&n.every((e,t)=>Math.abs(e-i[t])<=2)&&a.every((e,t)=>e>.15*c[t]&&e<.85*c[t])}catch{return!1}finally{e.toneMapping=c,a.dispose(),o.dispose(),e.setRenderTarget(null),e.setClearAlpha(0),e.clear(),e.setClearAlpha(l)}}},MC=Math.PI*2,NC=e=>Math.max(0,Math.min(1,e)),PC=e=>NC(e)**2*(3-2*NC(e));function FC(e,t,n,r=!1){if(t==null)return[0,0];if(n==null)return[PC((e-t)/.28),0];let i=Math.max(t+.48,n),a=PC((e-t)/.28)*(1-PC((e-i)/.32)),o=e-i-.5;return[a,PC(o/.3)*(1-PC((o-1.35)/.4))*(r?1:1+.085*Math.sin(o*10))]}function IC(e,t,n,r,i,a){e.save(),e.translate(t,n),e.scale(a?-r:r,r),e.fillStyle=e.strokeStyle=`#26324b`,e.lineCap=e.lineJoin=`round`;let o=(t,n,r,i=r)=>{e.beginPath(),e.ellipse(t,n,r,i,0,0,MC),e.fill()},s=(t,n,r,i,a)=>{e.lineWidth=a,e.beginPath(),e.moveTo(t,n),e.lineTo(r,i),e.stroke()};o(0,0,.108,.127),a&&o(-.014,-.137,.036),o(0,.13,.146,.091),e.beginPath(),e.roundRect(-.164,.113,.328,.49,.11),e.fill();for(let e of[-1,1])s(e*.07,.55,e*.084,.91,.115),o(e*.086,.915,.062,.048);s(-.132,.192,-.194,.49,.095);let c=.14+i*1.74,l=c+i*.87,u=.132+.188*Math.sin(c),d=.19+.188*Math.cos(c),f=u+.195*Math.sin(l),p=d+.195*Math.cos(l);s(.132,.19,u,d,.098),s(u,d,f,p,.088),o(f,p,.047,.06),e.restore()}function LC(){let e=document.createElement(`canvas`);e.width=960,e.height=640;let t=e.getContext(`2d`);return(n,{time:r,down:i,up:a,her:o,paired:s,reduced:c})=>{let{width:l,height:u}=n.canvas,d=Math.min(l*.63,u*.49),f=u*.41,p=l*.5+(s?d*(o?-.31:.31):0),m=n.createLinearGradient(0,0,0,u);for(let[e,t]of[[0,`#9fb5d849`],[.36,`#d8e6f6cf`],[.64,`#c6d9eede`],[1,`#f8fafffa`]])m.addColorStop(e,t);n.fillStyle=m,n.fillRect(0,0,l,u);let[h,g]=FC(r,i,a,c),_=l/2;t.clearRect(0,0,960,640),IC(t,480+(s?124:0),152,400,h,!1),s&&IC(t,356,152,400,g,!0),n.save(),n.globalAlpha=.54,n.filter=`blur(${Math.max(1,d*.012)}px)`,n.drawImage(e,_-d*1.2,f-d*.38,d*2.4,d*1.6),n.restore();let v=d*.61,y=n.createRadialGradient(p,f,0,p,f,v);for(let[e,t]of[[0,`#fff4d011`],[.19,`#fff6c03a`],[.29,`#fff4b58c`],[.37,`#6e77bd85`],[.42,`#7ec5e591`],[.47,`#c9eeb594`],[.51,`#ffd68299`],[.56,`#ec8a786d`],[.61,`#b984bf41`],[.68,`#b8cffd22`],[.72,`#8aa0ec59`],[.78,`#c1eda146`],[.83,`#ffe1a963`],[.88,`#ef968044`],[1,`#ffeeef00`]])y.addColorStop(e,t);n.save(),n.globalAlpha=.72,n.fillStyle=y,n.fillRect(0,0,l,u),n.restore();for(let e=0;e<9;e++){let t=n.createRadialGradient(0,0,0,0,0,1);t.addColorStop(0,`#fcfeff73`),t.addColorStop(1,`#ffffff00`),n.save(),n.translate(e%4*l/3+(c?0:Math.sin(r*.23+e)*l*.095),f+d*(.47+e*.071)),n.scale(l*.43,d*.23),n.fillStyle=t,n.fillRect(-1,-1,2,2),n.restore()}}}var RC=(e=0,t=0,n=0)=>new z(e,t,n),zC=(...e)=>RC().copy(Hm(...e)),BC=RC(0,1,0);function VC(){let e=Ch(`#b15d32`,6),t=Ch(`#ffe8c6`,6),n=Ch(`#703723`,6),r=Dh(),i=Dh(),a=Dh(),o=Dh();Mh(r,e,[0,8.1,-1],[6,7.9,7.8],[.21,0,0]),Mh(r,t,[0,8,3.22],[4.6,6.44,4.7],[.35,0,0]);for(let t of[-1,1])Mh(r,e,[4.81*t,4.3,-.65],[3.1,4.13,4.52]),Mh(r,n,[4.77*t,1.13,2.8],[2.1,1.13,3.85]),zh(r,e,[[3.68*t,12.31,2.22,1.72],[4.07*t,9.92,5.46,1.81],[2.67*t,11.2,9.75,1.34]]),Mh(r,n,[2.26*t,11.27,10.41],[1.34,1.28,1.82],[0,-.25*t,0]);Mh(i,e,[0,1.95,.82],[5.31,4.91,5.38]);for(let e of[-1,1])zh(i,n,[[3*e,4,0,1.97],[3.54*e,7.14,-.85,1.32],[4.11*e,9.52,-1.87,.05]]),Mh(i,`#e49a72`,[3.45*e,6.49,.29],[.88,1.81,.39],[-.21,0,-.18*e]),Mh(i,t,[1.38*e,.32,4.7],[2,1.97,2.15]),Mh(i,`#2d1a18`,[3.49*e,2.72,4.44],[1.18,1.34,1.17]),Mh(i,`#fff8e0`,[3.78*e,3.26,5.4],.33);Mh(i,`#482528`,[0,1.08,6.85],[.93,.71,.65]),zh(a,e,[[0,0,0,1.94],[0,4,-5.04,3.57],[0,11.1,-7.68,5.36],[0,18.5,-6.1,5.91],[0,23,-1.13,4.72],[0,24.25,3.72,2.67],[0,23.67,6.13,.06]],{n:18,sub:4,guide:[1,0,0]}),zh(a,t,[[0,24,2,3.54],[0,24.4,4.7,2.41],[0,23.4,6.84,.04]],{n:18,sub:4,guide:[1,0,0]}),Mh(o,`#e7a14d`,[0,0,0],[2.16,2.68,2.16]),Mh(o,`#743917`,[0,1.09,0],[2.36,1.36,2.36]);let s=e=>new H(wh(e),xh()),c=new Mn,l=s(i),u=s(a),d=s(o);l.position.set(0,.151,.04),u.position.set(0,.047,-.067),d.position.set(0,.114,.109),c.add(s(r),l,u,d),c.scale.setScalar(1.72);function f(e){let t=Math.max(0,Math.sin(4.2*e))*Math.sin(e*21);d.position.y=.114+.003*t,d.rotation.z=Math.sin(e*3)*.44,l.rotation.set(.14+.047*t,.14*Math.sin(e*1.78),0),u.rotation.x=.08*Math.sin(e*3)+.05*Math.sin(e*5.4)}return{squirrel:c,feed:f}}function HC(e,t){let n=Af.filter(e=>e.side===-1).sort((e,t)=>Math.abs(e.s-799)-Math.abs(t.s-799))[0],r=n.s,i=new Mn;i.name=`第三声没响`;let{squirrel:a,feed:o}=VC();a.name=`柱头的松鼠`,a.position.copy(n);let s=zC(r-.42,0);a.lookAt(s.x,n.y,s.z);let c=K_(t,`shell`),l=K_(t,`ivory`),u=[c,l],d=new fi({map:rf([[0,35,51,79,.61],[.48,48,72,102,.34],[1,65,89,111,0]]),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3}),f=new Fa(.98,.82).rotateX(-Math.PI/2),p=new H(f,d);p.position.copy(n).y+=.002,p.scale.set(.34,1,.39);for(let e of u)e.shade.scale.set(.47,1,.44),e.shade.position.y=.038,e.contact=new H(f,d),e.contact.position.y=.029,e.contact.renderOrder=2,e.figure.add(e.contact);let m=new G;m.box(.128,.031,.025,5785402,.132,.333,-.287,{ry:.39}),m.add(new La(.026,.006,6,16),15189625,.182,.32,-.314,{ry:1.32}),m.box(.028,.071,.026,3883340,.112,.249,-.317),m.box(.036,.034,.023,13950179,.103,.249,-.335),c.upper.add(m.toMesh(t.cloth));let h=new G;h.cylinder(.077,.064,.134,16774363,0,-.127,0,{},24),h.cylinder(.074,.074,.006,8623260,0,-.059,0,{},24),h.add(new La(.076,.008,8,24),1457762,0,-.059,0,{rx:Math.PI/2}),h.cylinder(.068,.065,.012,12007466,0,-.19,0,{},24),h.add(new La(.044,.009,8,18),16774363,.079,-.123,0),h.add(new La(.031,.006,6,16),16239218,-.021,-.029,0),h.ball(.011,13125939,.006,-.111,-.071,{sz:.32}),h.add(new ra(.019,.036,12),3630180,.019,-.139,-.068,{rz:.14,ry:-.26},[1,1,.16]),h.add(new ra(.016,.027,12),6523264,-.008,-.143,-.071,{rz:-.12,ry:.1},[1,1,.16]);let g=h.toMesh(t.cloth);g.name=`搪瓷杯`,g.position.set(.205,.328,-.345),c.upper.add(g);let _=new G;_.cylinder(.011,.007,.87,6310976,0,-.435,0),_.cylinder(.012,.013,.09,13994309,0,-.19,0),_.cylinder(.023,.02,.16,3417642,0,.009,0),_.cylinder(.037,.031,.014,3681317,0,-.812,0);let v=_.toMesh(t.cloth);v.position.set(-.061,-.399,.241),l.armR.add(v),i.add(a,p,c.figure,l.figure),e.add(i);let y=[.28,1.08],b=wu(),x=RC(),S=RC(),C=new Nt;function w(e){let t=PC(e/1.74),n=PC((e-1.16)/.68),i=PC((e-1.45)/.94),s=Math.cos((e-y[0])*2*Math.PI/(y[1]-y[0]));g.rotation.z=(.18-.37*s)*(1-n);for(let[o,s]of u.entries()){let c=r-3.51+.73*t+(o?.79+.13*i:0),l=o?-1.46-.79*i:-.75+.19*n,{cx:u,cz:d,tx:f,tz:p,slope:m}=Du(0,c,b),h=Mf(0,c,b),g=s.figure;g.position.set(u+p*l,h.y-.012,d-f*l);let _=o?i:n,v=o?PC((e-1.02)/1.12):n,y=Math.min(1,e*4)*(1-_);s.stride(e*5.3+o*Math.PI,y*.64,n);let w=Math.atan2(f,p);S.subVectors(a.position,g.position);let T=Math.atan2(S.x*p-S.z*f,S.x*f+S.z*p);g.rotation.y=w+T*.42*_,s.upper.rotation.set(.055+.082*v,T*.23*_,(o?.08:-.05)*_,`YXZ`),s.head.rotation.set(.09*v,T*(v-.65*_),0,`YXZ`);let E=h.flat?0:m;x.set(-f*E,1,-p*E).normalize().applyQuaternion(C.copy(g.quaternion).invert()),s.contact.quaternion.setFromUnitVectors(BC,x),s.shade.quaternion.copy(s.contact.quaternion)}l.armR.rotation.x=-.15-.34*i,v.rotation.set(.19+.19*i,0,-.23*(1-i)),o(e)}w(0);let T=zC(r-4.65,.12,1.225),E=zC(r-5.17,.04,1.36),D=zC(r-1.17,-1.79,1.55),O=RC().copy(n).addScaledVector(BC,.225),k=RC(),A=c.upper.localToWorld(RC(.14,.24,-.307));return{group:i,s:r,pose:w,rings:y,obstacles:u.map(({figure:e})=>({get x(){return e.position.x},get z(){return e.position.z},r:.46})),frame(e,t,n){let r=n?Number(t>=2.2):PC((t-1.93)/1.06),i=n?Number(t>=3.7):PC((t-3.19)/1.87);e.position.copy(T).lerp(E,r).lerp(D,i),n?k.copy(A):c.upper.localToWorld(k.set(.14,.24,-.307)),e.lookAt(k.lerp(O,r));let a=Math.min(1,e.aspect/(1.02+.2*r-.39*i)),o=L.lerp(.33,.47,r)-.11*i;e.zoom=Math.tan(e.fov*Math.PI/360)*a/o,e.updateProjectionMatrix()}}}var UC=(e=0,t=0,n=0)=>new z(e,t,n),WC=(...e)=>UC().copy(Hm(...e)),GC=e=>{let{tx:t,tz:n}=Du(0,e,wu());return{forward:UC(t,0,n),right:UC(-n,0,t)}},KC=(e,t)=>e.lookAt(t.x,e.position.y,t.z),qC=UC(0,1,0);function JC(e,t,n){let r=new Mn,i=WC(538,0,1.62),{forward:a,right:o}=GC(538),s=a.clone().multiplyScalar(Math.cos(.59)).addScaledVector(o,Math.sin(.59)).normalize(),c=UC(-s.z,0,s.x),l=i.clone().addScaledVector(s,31).addScaledVector(qC,3.9),u=new G;function d(e,n,r,i,a,o,s,c=0){u.add(t.boulders[e],16777215,n,r,i,{rz:c,ry:n*.13},[a,o,s])}u.add(t.pillars[1],16777215,0,-43,0,{},[4.7,8.53,4.6]),d(2,0,-2.8,0,4.2,2.05,3.6),d(0,0,-.21,0,1.9,2.82,1.55,.22),d(1,-1.06,2.69,0,1.38,1.28,1.16),d(0,-2.12,3.12,0,.74,.53,.82),d(2,-.12,3.74,1.04,.38,.41,.36),d(1,-1.62,-.31,1,1.37,1.29,1.1),d(2,-1.67,1.26,1.12,.48,1.24,.58,-.74);let f=u.toMesh(n.rock);f.position.copy(l),f.rotation.y=Math.atan2(-s.x,-s.z),r.add(f);let p=new G,m=new ma([[1.3,.91],[3,1.1],[4.7,2.55],[5.2,4.95],[4,6.15],[3.15,5.6],[3.33,4.95]].map(([e,t])=>UC(e,t,0)));for(let e=0;e<=48;e++){let t=m.getPoint(e/48);p.ball(.27,7820102,t.x,t.y-.18,0),p.ball(.41+Math.sin(e*2.8)*.034,16776958,t.x,t.y,.09)}for(let e=0;e<=32;e++){let t=e/32;p.ball(.28+t*.43,6373685,5.19+4.7*t,4.2-11*t,0),e<19&&p.ball(.37,15989247,5.5+4.7*t,4.3-11*t,.2)}for(let e=0;e<6;e++){let t=6.57+e*.49,n=.58+Math.sin(.85*e)*.42;p.ball(.48,2444350,t,n,.14,{sx:1.45,sy:.54}),p.ball(.53,16317178,t,n+.16,.19,{sx:1.32,sy:.39}),p.ball(.16,7557696,t,.27,.11,{sx:2.26,sy:.67})}let h=p.toMesh(n.cloth);h.position.copy(i).lerp(l,.159),h.scale.setScalar(.159),h.rotation.y=f.rotation.y,r.add(h),e.add(r);let g=l.clone().addScaledVector(qC,2.4).addScaledVector(c,.9);return{group:r,s:538,shape:f,branch:h,frame(e,t){e.position.copy(i).addScaledVector(a,t),e.lookAt(g),e.zoom=e.aspect<.75?1.82:2.42,e.updateProjectionMatrix()}}}function YC(e,t,n,r){let i=1190,a=wu(),o=new Mn,s=K_(t,`hiker`),c=new G;function l(e){return .93+8*(1-PC((e+12)/15)+PC((e-14)/15))}function u(e){let t=Hm(i+e,l(e));return t.y=Mf(0,i+e,{}).y,t}for(let e=-19;e<37;e+=.5){if(l(e)<1.85)continue;let t=u(e),n=u(e+.55),r=Math.atan2(n.x-t.x,n.z-t.z),i=Math.hypot(n.x-t.x,n.z-t.z)+.25;c.box(1.54,3.6,i,7899036,t.x,t.y-1.85,t.z,{ry:r}),c.box(1.56,.1,i,15660799,t.x,t.y-.05,t.z,{ry:r}),e%2==0&&c.ball(1.4,7832208,t.x,t.y-4.1,t.z,{sy:3.2})}o.add(c.toMesh(t.cloth),s.figure);let d=new Gr({map:rf([[0,217,233,249,.72],[.45,219,231,245,.44],[1,202,217,236,0]]),depthWrite:!1,color:15068671,transparent:!0}),f=[];for(let e=0;e<13;e++){let t=new ai(d),n=e*4-14;t.scale.set(15,8,1),t.position.copy(u(n)),t.position.y+=.7,t.userData.x=t.position.x,f.push(t),o.add(t)}e.add(o);let p={group:o,s:i,other:s,wisps:f,at:0,steps:[],cursor:0,clock:0,prints:0};function m(e){p.steps=Im(e),p.cursor=p.clock=p.prints=0,p.at=p.nextPrint=-9,p.duration=p.steps.at(-1).time+1.8,s.figure.visible=!0}function h(e,t,o){p.clock+=e;let{steps:c,clock:m}=p,h=p.cursor;for(;e>0&&h<c.length&&c[h].time<=m;)h===p.cursor&&r.step(!1,.57),h++;p.cursor=h;let g=c[Math.max(0,h-1)],_=c[h],v=Math.max(0,m-g.time),y=h&&_?Math.min(1,v/Math.min(.55,_.time-g.time)):0;for(p.at=g.at+((_?.at??g.at)-g.at)*y;!t&&p.nextPrint<=p.at;){let e=p.nextPrint;p.nextPrint+=.68,l(e)<1.35&&(Du(0,i+e,a),n.add({...u(e),dirX:a.tx,dirZ:a.tz,tx:a.tx,tz:a.tz,route:0,s:i+e,slope:a.slope,left:!!(p.prints%2),stairs:!0}),p.prints++)}let b=u(p.at);s.figure.position.copy(b),KC(s.figure,u(p.at+.77));let x=(e||t)&&h&&_&&y<1;s.stride(Math.PI*(p.at+9)/1.08,x?o?.36:1:0),s.head.rotation.y=(g.turn-31.5)/31.5*1.09,s.upper.rotation.y=.22*s.head.rotation.y;for(let e=0;e<f.length;e++)f[e].position.x=f[e].userData.x+(o?0:1.26*Math.sin(e+m*.6));let S=PC((m-p.duration+1.8)/1.45);d.opacity=.82+.18*S-.77*PC((m-p.duration)/1.5),s.figure.visible=m<p.duration}function g(e){let t=p.at;e.position.copy(WC(i+t-3.9,-.31,1.67));let n=u(t);e.lookAt(n.x,n.y+1.02,n.z)}return Object.assign(p,{tick:h,reset:m,frame:g})}function XC({scene:e,kit:t,materials:n,footprints:r,sound:i,people:a,trip:o,reduced:s}){let c=JC(e,t,n),l=a&&HC(e,n),u=a&&YC(e,n,r,i),d=Du(0,1121,wu()),f=Hm(d.s,d.w+.85,1.93),p={x:f.x+12*(d.tz+.65*d.tx),y:d.y+.9,z:f.z+12*(-d.tx+.65*d.tz)},m=[{id:`rail`,label:`栏外云海`,action:`探头看看`,...Hm(d.s,1),lens:f,look:p,reach:8,bias:-1.2},{id:`watch`,label:`守松日记`,action:`去值夜`,...Hm(404,-.3),reach:15,bias:1.5},{id:`stone`,label:`石猴借尾巴`,action:`看石猴`,...Hm(c.s),reach:9,bias:-1.2},{id:`press`,label:`飞来邮亭`,action:`投张照片`,...Hm(1138,.18),reach:10,bias:1.6}];l&&m.push({id:`quiet`,label:`栏杆上的松鼠`,action:`轻声靠近`,...Hm(l.s-5),reach:10,bias:-2});let h=l?l.obstacles:[],g=!1,_=0,v=0,y=!1;function b(e,t,n,r){let d=t.hit.s;if(c.group.visible=n?.kind===`stone`||Math.abs(d-c.s)<78,!a)return;let f=n?.kind===`quiet`,p=n?.kind===`echo`;if(l.group.visible=f||Math.abs(d-l.s)<39,f||((d<l.s-25||d>l.s+23)&&(_=0,v=0,g=!1),l.group.visible&&r&&(d>=l.s-14&&d<l.s+4&&(g=!0),g&&(_+=e),g&&v<l.rings.length&&_>=l.rings[v]&&(i.enamel(),v++),l.pose(_)),p))return;let m=o.guest||o.steps;if((Math.abs(d-u.s)>56||!m)&&(y=!1),!y&&r&&m&&d>=u.s-12&&d<u.s+19&&(y=!0,u.reset(m)),u.group.visible=y&&Math.abs(d-u.s)<55&&u.clock<u.duration+1.5,u.group.visible&&r){let t=u.at>=0&&u.at<4&&u.s+u.at-d>1.45;u.tick(t?0:e,!1,s.matches),u.prints&&u.at>=1&&u.at<=15&&Math.abs(d-u.s-u.at)<1.6&&(o.together=!0)}}return{stone:c,hush:l,echo:u,obstacles:h,encounters:m,update:b,stopReplay(){y=!1}}}var ZC=L.clamp,QC=e=>Math.atan2(Math.sin(e),Math.cos(e)),$C=()=>Math.atan2(-Zu.uSunDisc.value.x,-Zu.uSunDisc.value.z);function ew({scene:e,camera:t,opening:n,materials:r,paired:i,remember:a,trip:o,sound:s,reduced:c}){let l=new Mn,u=n.perch.clone(),d=i?W_(r,o.mitt>=2):null;d&&l.add(d.figure);let f=new H(new na(3.1,3.7,3,26),r.cloth),p=new Float32Array(f.geometry.attributes.position.count*3);for(let e=0;e<p.length;e+=3)p.set([.84,.915,.985],e);f.geometry.setAttribute(`color`,new br(p,3)),f.position.set(.17,-2.936,.92),f.receiveShadow=!0,l.add(u,f),e.add(l);let m=$C(),h=new z().copy(Hm(W.at(-1).s,0,35.62)),g=new z(-Math.sin(m),0,-Math.cos(m)),_=new z(-g.z,0,g.x);h.addScaledVector(g,-13).addScaledVector(_,42),l.position.copy(h),l.rotation.y=m;let v={paired:i,reduced:c,time:0,down:null,up:null,her:!1,fog:!1},y=`sun`,b,x,S=0,C=0,w=0,T=0,E=0,D;function O(){let e=ZC(Math.tan(t.fov*Math.PI/360)*t.aspect,.39,1.14),n=Math.atan(.93*e);if(u.position.set(-11*Math.sin(n),-4.7,-11*Math.cos(n)),u.rotation.set(0,n+.09,0),u.scale.set(-.73,.73,.73),d){let t=e<.66?1.31:1.11;d.figure.position.set(t*e*.64,-1.43,-t)}v.width=e,y&&k(y,!0)}function k(e,n=!1){y!==e&&(S=0),y=e,v.fog=e===`fog`,v.fog||(v.her=!1);let r=v.width,i={sun:0,pine:Math.atan(r*.115),peak:-Math.atan(r*.15),friend:-Math.atan(.63*r),fog:Math.PI}[e];b=(e===`sun`?$C():m)+i,x={sun:-.053,pine:-.055,peak:.055,friend:-.22,fog:-.21}[e],(v.fog||n||c||Math.abs(QC(b-t.rotation.y))>1.65)&&t.rotation.set(x,b,0),t.position.copy(h),v.fog&&v.her&&t.position.addScaledVector(_,.86),d&&(d.figure.visible=!v.fog),v.fog&&(D??=LC())}function A(e,n,r){if(v.time+=r,!v.fog&&(e||n)){b=null,t.rotation.y-=e,t.rotation.x=ZC(t.rotation.x-n,-.98,.9);let r=QC(t.rotation.y-m),i=r>.095?`pine`:r<-Math.atan(v.width*.43)?`friend`:t.rotation.x>.018?`peak`:`sun`;i!==y&&(S=0),y=i}if(b!=null){let e=c?1:1-Math.exp(-r*6.5);t.rotation.y+=QC(b-t.rotation.y)*e,t.rotation.x+=(x-t.rotation.x)*e}if(!d||v.fog)return!!(e||n);S+=r;let i=y===`pine`,a=y===`peak`,o=y===`friend`,l=c?1:PC((S-.18)/.48),u=o?l:i&&!c?PC((S-2.4)/.7)*(1-PC((S-4.6)/.7)):0,f=c?1:1-Math.exp(-r*6);C+=((i?.84:a?-.36:0)*l*(1-u)+1.1*u-C)*f,w+=((a?-.32:i?.13:0)*l-w)*f;let p=T<.32;return T+=((i?l:o?.83*l:a?.46*l:0)-T)*f,p&&T>=.32&&s.sleeve(),E+=(u-E)*f,d.figure.rotation.y=Math.PI+.085+.96*E,d.head.rotation.set(w-.05,C,.02-.13*T,`YXZ`),d.armL.rotation.set(1.4-T*(o?1.72:1.13),-.15,-.24+T*.83),d.upper.rotation.x=.075-.085*E+(c?0:.015*Math.sin(v.time*2)),d.blinkEyes(!c&&Math.abs(v.time%4-1.8)<.065),!!(e||n)}return O(),A(0,0,0),Object.assign(v,{align:O,aim:k,move:A,friend:d,getSubject:()=>y,paint(e){v.fog&&D(e,v)},press(){v.down=v.time,v.up=null},release(){v.down!=null&&v.up==null&&(v.up=v.time,o.wave||(o.wave=!0,a()))},swap(){v.her=!v.her,k(`fog`,!0),s.snow()},dispose(){e.remove(l),f.geometry.dispose(),d?.shade.geometry.dispose(),d?.shade.material.dispose()}})}function tw({camera:e,pine:t,reduced:n}){let r=new z,i=new Nt,a=new z,o=new z,s={time:0,night:!1,offset:0,light:.5,lightY:.44,torch:!0,guide:[]};function c(){e.position.copy(r).addScaledVector(o,s.offset),e.quaternion.copy(i),e.updateMatrixWorld()}function l(){ky(e,1),r.copy(e.position),i.copy(e.quaternion),o.set(1,0,0).applyQuaternion(i),e.updateMatrixWorld(),t.updateWorldMatrix(!0,!1);let n=t.geometry.attributes.position,l=Array(68).fill(1/0);for(let r=0;r<n.count;r+=3){a.fromBufferAttribute(n,r).applyMatrix4(t.matrixWorld).project(e);let i=Math.floor((a.x+1)*.5*l.length);i>0&&i<l.length-1&&a.y<.88&&(l[i]=Math.min(l[i],(1-a.y)*.5))}s.guide=l.flatMap((e,t)=>Number.isFinite(e)?[[(t+.5)/l.length,e]]:[]),c()}function u(e){let{width:t,height:r}=e.canvas,i=t*s.light,a=r*s.lightY,o=Math.min(t,r);if(s.night){let c=e.createRadialGradient(i,a,0,i,a,o*.57);if(c.addColorStop(0,s.torch?`#ffedbd60`:`#16234622`),c.addColorStop(.44,s.torch?`#ffe0a92d`:`#16234622`),c.addColorStop(.74,`#06133427`),c.addColorStop(1,`#06133453`),e.fillStyle=c,e.fillRect(0,0,t,r),!n){for(let n=0;n<34;n++){let c=(n*7.31+s.time*.045)%1,l=(n*13.61+s.time*.092)%1,u=Math.hypot(c*t-i,l*r-a)<o*.34&&s.torch;e.fillStyle=u?`#fff5d4d8`:`#dfedff48`,e.beginPath(),e.arc(c*t,l*r,o*(u?.0025:.0015),0,Math.PI*2),e.fill()}let n=s.time/4%1,c=e.createRadialGradient(t*.47,r*(.94-.23*n),0,t*.47,r*(.94-.23*n),o*(.09+.18*n));c.addColorStop(0,`rgba(225,239,255,${.25*Math.sin(n*Math.PI)})`),c.addColorStop(1,`#eeffff00`),e.fillStyle=c,e.fillRect(0,0,t,r)}}e.beginPath(),s.guide.forEach(([n,i])=>e.lineTo(n*t,i*r-o*.012)),e.setLineDash([o*.012,o*.008]),e.lineWidth=Math.max(2,o*.0036),e.strokeStyle=s.night?Math.abs(s.offset)<.15?`#b5ffe3`:`#ffe4ac`:`#fff3cf`,e.shadowColor=`#052436`,e.shadowBlur=3,e.stroke()}return l(),Object.assign(s,{align:l,paint:u,adjust:c,move(e,t,n){return s.time+=n,!s.night||!(e||t)?!1:(s.light=L.clamp(s.light+e*.55,0,1),s.lightY=L.clamp(s.lightY+t*.55,0,1),!0)}})}function nw({scene:e,camera:t,reduced:n,trip:r}){ky(t,4);let i=t.rotation.y,a=t.rotation.x+.045,o=new Mn;o.name=`光明顶 · 窗边`,o.position.copy(t.position),o.rotation.set(a,i,0,`YXZ`),e.add(o);let s=Od(1316),c=new G,l=new G,u=[7422509,7882289,8802359,8407090,6896682];function d(e,t,n,r,i=!1,a=-1){c.box(n,r,.075,5581601,e,t,a);let o=i?n:r;for(let l=0;l<12;l++){let d=o*((l+.5)/12-.5),f=l===0?12815195:l===11?4859420:u[Math.floor(s()*u.length)];c.box(i?o/12:n,i?r:o/12,.005,f,e+(i?d:0),t+(i?0:d),a+.039)}}for(let e of[-1,1]){d(e*.984,0,.2,2.4,!0,-.98),d(e*.736,0,.052,1.78,!0,-1.025),d(0,.91*e,2.25,.16),d(0,e*.69,1.82,.052,!1,-1.02);for(let t of[-1,1])c.box(.021,.174,.033,6830117,e*.574,t*.594,-1.006),c.box(.153,.021,.033,9065267,e*.64,t*.515,-1.006),c.box(.018,.08,.033,12420439,e*.652,t*.553,-1.006),c.box(.083,.018,.033,9065267,e*.62,t*.595,-1.006)}c.box(2.2,.17,.088,4860190,0,-.646,-1.007),c.box(2.2,.013,.091,12947034,0,-.561,-1.007);for(let e=0;e<8;e++){let t=-.93+e*.074;c.box(3,.044,.073,[12024399,11364423,12616277,10379330][e%4],0,-.643,t);for(let e=0;e<26;e++)c.box(s()*.31+.03,.001,7e-4+s()*.0013,e%4?9786169:13931880,s()*2-1,-.6205,t+s()*.063-.032)}c.box(3,1,.04,4465686,0,-1.15,-.38),c.box(3,.045,.46,5387558,0,.855,-.79);let f=new fi({vertexColors:!0,toneMapped:!1}),p=c.toMesh(f);o.add(p);let m=r.tea===`姜茶`,h=m?12011302:1860186;l.cylinder(.124,.116,.013,6568485,0,.007,0,{},40),l.cylinder(.107,.11,.008,14592869,0,.017,0,{},40);let g=new Na([[.05,.021],[.065,.023],[.075,.035],[.083,.17],[.087,.176],[.086,.184],[.078,.186],[.076,.17],[.064,.036]].map(([e,t])=>new R(e,t)),44);l.add(g,16245955,0,0,0),l.cylinder(.076,.076,.006,m?10044192:10516780,0,.157,0,{},40),l.add(new La(.084,.005,8,40),h,0,.18,0,{rx:Math.PI/2}),l.add(new La(.047,.01,8,30),h,.087,.107,0),l.cylinder(.0785,.077,.009,h,0,.084,0,{},40),l.cylinder(.077,.0765,.004,h,0,.066,0,{},40);let _=new G;for(let e of[.004,.027])_.box(.295,.006,.19,2710870,0,e,0);_.box(.28,.019,.17,15848601,0,.015,0),_.box(.019,.003,.191,14791289,-.11,.031,0),_.box(.15,.003,.057,15255183,0,.031,0),_.box(.013,.003,.09,12005155,.072,.013,.118);for(let[e,t,n,r]of[[-.044,0,.044,-.73],[-.015,0,.044,.73],[.007,.006,.027,-.7],[.026,.006,.027,.7]])_.box(n,.001,.005,2642763,e,.033,t,{ry:-r});_.cylinder(.011,.011,.001,11875360,.05,.033,-.008,{},16);let v=new Ya({vertexColors:!0,roughness:.48,emissive:7098679}),y=l.toMesh(v),b=_.toMesh(f);b.rotation.y=-.32,o.add(y,b);let x=rf([[0,255,250,236,.66],[.46,255,250,236,.26],[1,255,250,236,0]]),S=Array.from({length:8},()=>{let e=new ai(new Gr({map:x,transparent:!0,depthWrite:!1,toneMapped:!1}));return o.add(e),e}),C=new z,w=0,T=0,E=0,D=0;function O(){let e=Math.tan(t.fov*Math.PI/360),n=e*t.aspect;p.scale.set(n,e,1);let r=Math.min(n*1.3,e*1.32);y.scale.setScalar(r),b.scale.setScalar(r*.87),y.position.set(.34*n,-.62*e+.09*e*D,-.786+.075*D),b.position.set(-.34*n,-.62*e,-.758),t.rotation.set(a+T,i+E,0,`YXZ`);let s=Math.sin(E)*.68,c=Math.sin(T)*.5;t.position.set(s,c,0).applyQuaternion(o.quaternion).add(o.position);for(let[e,t]of S.entries()){let n=(e/8+w*.38)%1;t.position.copy(y.position).addScaledVector(C.set(.024*Math.sin(w*1.35+5*n)+.036*n,.17+.34*n,.013),r),t.material.opacity=.81*Math.sin(Math.PI*n),t.scale.set((.076+n*.09)*r,(.135+n*.13)*r,1)}}return O(),{align:O,sip(){D=1},move(e,t,r){return n||(w+=r),D=Math.max(0,D-r*.54),E=L.clamp(E-e,-.12,.12),T=L.clamp(T-t,-.16,.11),O(),!!(e||t)},dispose(){e.remove(o);for(let e of[y,b,p])e.geometry.dispose();for(let e of S)e.material.dispose();x.dispose(),f.dispose(),v.dispose()}}}var rw=e=>document.getElementById(e),iw={summit:`光明顶 · 日出`,quiet:`第三声没响`,stone:`石猴借尾巴`,echo:`雾里并肩`,watch:`守松日记`};function aw(e){let{finder:t,camera:n,mountain:r,trip:i,sound:a,remember:o,refresh:s,onPhoto:c,reduced:l}=e,u=rw(`story`),d=rw(`story-actions`),f=rw(`story-note`),p=rw(`veil`),m=()=>t.story;function h(e,t,n,r=!1){let i=document.createElement(`button`);return i.type=`button`,i.id=e,i.textContent=t,i.onclick=n,i.classList.toggle(`primary`,r),d.append(i),i}function g(e){rw(`story-title`).textContent=e,t.subject=e}function _(){let e=m(),n=e&&(e.fog||e.kind===`watch`);if(p.hidden=!n,!n)return;let{width:r,height:i}=t.controls.canvas,a=Math.min(1,1440/Math.max(r,i)),o=Math.round(r*a),s=Math.round(i*a);(p.width!==o||p.height!==s)&&(p.width=o,p.height=s);let c=p.getContext(`2d`);if(c.clearRect(0,0,o,s),c.save(),e.paint(c),c.restore(),e.fog&&e.paired&&e.down!=null){let[,t]=FC(e.time,e.down,e.up,e.reduced);t>.55&&f.textContent!==`她也挥了挥手。`&&(f.textContent=`她也挥了挥手。`)}}function v(e){if(p.hidden)return e;let t=document.createElement(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);return n.drawImage(e,0,0),n.drawImage(p,0,0,t.width,t.height),t}function y(n){if(d.replaceChildren(),f.textContent=``,!n.fog){g(n.paired?`光明顶 · 一起看日出`:`光明顶 · 坐看日出`);for(let[e,t]of[[`pine`,`看松枝`],[`peak`,n.paired?`你看那边`:`看山尖`],[`friend`,`看她`]])(e!==`friend`||n.paired)&&h(`look-${e}`,t,()=>{n.aim(e),e===`peak`&&n.paired&&(f.textContent=`她抬手指向山尖。你顺着她的手看过去。`,clearTimeout(n.thereTimer),n.thereTimer=setTimeout(()=>{m()===n&&n.getSubject()===`peak`&&(f.textContent=`山尖刚好透出一线光。`)},1100));for(let t of d.children)t.id.startsWith(`look-`)&&t.setAttribute(`aria-pressed`,String(t.id===`look-${e}`))});t.atPeak&&h(`walk-photo`,`起身走拍`,()=>{n.returnTo=null,t.close(),t.open()}),h(`turn-back`,`回头看`,()=>{n.aim(`fog`),y(n),s(),rw(`wave`).focus()},!0);return}g(`云海宝光 · 我的视角`),f.textContent=`雾里哪一只手是你的？`;function r(){n.press(),f.textContent=``}function i(){n.release()}let o=h(`wave`,`挥挥手`,e=>{e.detail||n.down!=null&&n.up==null||(r(),i())},!0);if(o.onpointerdown=e=>{e.button===0&&(o.setPointerCapture(e.pointerId),r())},o.onpointerup=o.onpointercancel=o.onlostpointercapture=i,o.onkeydown=e=>{[`Enter`,` `].includes(e.key)&&(e.preventDefault(),e.repeat||r())},o.onkeyup=e=>{[`Enter`,` `].includes(e.key)&&(e.preventDefault(),i())},o.onblur=i,n.paired){let r=h(`swap-view`,`换到她那边`,()=>{n.swap(),g(n.her?`云海宝光 · 她的视角`:`云海宝光 · 我的视角`),r.textContent=n.her?`回到我这边`:`换到她那边`,f.textContent=n.her?`在她眼里，光环落在她的头影上。`:`光环又跟着你了。`,s()});h(`pair-photo`,`双面合影`,()=>{let r=[],i=n.her;try{for(let t of[!i,i]){n.her=t,n.aim(`fog`,!0);let i=v(e.renderPhoto()),a=document.createElement(`canvas`),o=Math.min(1,1600/Math.max(i.width,i.height));a.width=Math.round(i.width*o),a.height=Math.round(i.height*o),a.getContext(`2d`).drawImage(i,0,0,a.width,a.height),r[Number(t)]=a}}finally{n.her=i,n.aim(`fog`,!0)}a.shutter(),n.returnTo=null,t.close(),w.onPair(r,i)})}h(`sun-side`,`看日出`,()=>{n.aim(`sun`,!0),y(n),s(),rw(`turn-back`).focus()})}function b(e){if(d.replaceChildren(),!e.night){g(`玉屏楼 · 白日留影`),f.textContent=`沿着松梢描一笔，夜里再来看看。`,h(`trace`,`描下松梢，入夜`,()=>{e.night=!0,e.offset=1.8,e.adjust(),b(e),s(),rw(`edge-left`).focus()},!0);return}g(`玉屏楼 · 值夜`);function n(){let t=Math.abs(e.offset)<.15;f.textContent=t?`枝梢对上了，可以交班了。`:`往${e.offset>0?`左`:`右`}挪一挪，对齐白天的描线。拖动画面照亮松枝。`,rw(`hand-over`).textContent=t?`记下平安`:`记下雾没散`,rw(`edge-left`).disabled=e.offset<-2.5,rw(`edge-right`).disabled=e.offset>2.5}for(let[t,r,i]of[[`edge-left`,`向左`,-.6],[`edge-right`,`向右`,.6]])h(t,r,()=>{e.offset+=i,e.adjust(),n()});let r=h(`torch`,`关手电`,()=>{e.torch=!e.torch,r.textContent=e.torch?`关手电`:`开手电`});h(`hand-over`,`交班`,()=>{i.watch=Math.abs(e.offset)<.15?`clear`:`fog`,o(),e.returnTo=null,t.close(),w.onDiary()},!0),n()}function x(e,t){let s={time:0,shift:0,ringing:0,paused:!1,settled:!1,held:!1},{stone:c,hush:u,echo:d}=r,p=()=>{let e=s.time,t=e<u.rings[1]?`搪瓷杯碰到了背包扣。`:e<1.82?`第二步，又碰了一下。`:e<3.4?`第三步，他用手套按住了杯子。`:s.held?`你也捂住了杯子。松鼠还在吃呢。`:`嘘，栏杆上有只松鼠在吃松子。`;f.textContent!==t&&(f.textContent=t)},m=()=>{s.paused=!s.paused,rw(`still`).textContent=s.paused?`继续`:`暂停`};if(e===`stone`){let e=e=>{s.shift=Math.max(-2,Math.min(2,s.shift+e)),c.frame(n,s.shift)};h(`step-back`,`退一级`,()=>e(-.5)),h(`line-up`,`站回弯道`,()=>e(-s.shift),!0),h(`step-ahead`,`走一级`,()=>e(.5)),f.textContent=`挪一挪脚步，看看那条白尾巴。`}else e===`echo`?(d.reset(t),d.group.visible=!0,g(t?t===i.guest?`雾里并肩 · 来信`:`雾里并肩 · 我的脚步`:`雾里并肩 · 试走`)):u.group.visible=!0,h(`still`,`暂停`,m),h(`again`,e===`quiet`?`再走一回`:`再听一回`,()=>{s.paused=!1,s.time=0,s.ringing=0,s.settled=!1,rw(`still`).textContent=`暂停`,f.textContent=``,e===`echo`?d.reset(t):(s.held=!1,rw(`hold-cup`).textContent=`捂住我的杯子`)}),e===`quiet`&&h(`hold-cup`,`捂住我的杯子`,()=>{s.held=!s.held,s.held&&!i.quiet&&(i.quiet=!0,o()),p(),rw(`hold-cup`).textContent=s.held?`松开手`:`捂住我的杯子`},!0);return s.move=(t,r,i)=>{if(e===`stone`)return t&&(s.shift=Math.max(-2,Math.min(2,s.shift+t*1.8))),(t||!i)&&c.frame(n,s.shift),!!t;let o=s.paused?0:i;return s.time+=o,e===`quiet`?(o&&s.ringing<u.rings.length&&s.time>=u.rings[s.ringing]&&(a.enamel(!1,0,s.held?.2:1),s.ringing++),u.pose(s.time),u.frame(n,s.time,l.matches),p()):(d.tick(o,!0,l.matches),d.frame(n),s.time>d.duration&&!s.settled&&(s.settled=!0,f.textContent=`雾散了，两条山路又分开了。`)),!1},s.align=()=>s.move(0,0,0),s.align(),e===`echo`&&(s.dispose=()=>r.stopReplay()),s}function S(r,c=null,p=i.guest||i.steps){if(m())return;t.open(r===`summit`),t.clean(!0),u.hidden=!1,d.replaceChildren(),f.textContent=``,g(r===`herb`?p.label:r===`shelter`?`光明顶 · 窗边`:iw[r]);let v={...e,reduced:l.matches,paired:!!e.people&&Vm(i)},C;if(r===`shelter`)C=nw(v),h(`warm-up`,`捧起茶杯`,()=>{C.sip(),a.tea(),f.textContent=i.tea===`姜茶`?`刚才那杯姜茶，喝到底才尝到甜。`:`捧热了手，杯口的白气还在往外跑。`,i.window=!0,o()},!0),h(`outside`,`去观景台`,()=>{t.close(),S(`summit`)});else if(r===`herb`){C=yy(n,p),f.textContent=p.note;let e=i.leaves.includes(p.id),r=h(`note-herb`,e?`已记进手账`:`记进手账`,()=>{i.leaves.includes(p.id)||i.leaves.push(p.id),r.textContent=`已记进手账`,r.disabled=!0,o()},!0);r.disabled=e,h(`leave-herb`,`回到山路`,()=>t.close())}else C=r===`summit`?ew(v):r===`watch`?tw(v):x(r,p);t.story=Object.assign(C,{kind:r,returnTo:c}),r===`summit`&&y(C),r===`watch`&&b(C),s(),_(),rw(`story-exit`).focus({preventScroll:!0})}function C(){let e=m();e&&(e.dispose?.(),t.story=null,u.hidden=p.hidden=!0,n.zoom=1,n.updateProjectionMatrix(),d.replaceChildren(),e.returnTo&&queueMicrotask(e.returnTo))}rw(`story-exit`).onclick=()=>t.close(),rw(`story-shot`).onclick=c,window.addEventListener(`keydown`,e=>{let t=m();if(t?.kind!==`watch`||!t.night||e.altKey||e.metaKey||e.ctrlKey)return;let n={ArrowLeft:[-1,0],ArrowRight:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1]}[e.key];n&&(e.preventDefault(),t.move(n[0]*.09,n[1]*.09,0))}),window.addEventListener(`blur`,()=>{m()?.fog&&m().release()});let w={open:S,end:C,repaint:_,composite:v,get active(){return m()}};return w}var ow=`"Kaiti SC", "STKaiti", KaiTi, "Songti SC", serif`,sw=`"Songti SC", "STSong", serif`,cw=`#193d41`,lw=`#ac3826`,uw=`#fcf6e6`,dw=Math.PI*2;function fw(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);return r.fillStyle=uw,r.fillRect(0,0,e,t),r}function pw(e,t,n,r,i,a=cw,o=ow,s=`center`,c){e.font=`${i}px ${o}`,e.fillStyle=a,e.textAlign=s,e.fillText(t,n,r,c??e.canvas.width)}function mw(e,t,n,r=2){e.strokeStyle=n,e.lineWidth=r,e.stroke(new Path2D(t))}function hw(e,t,n,r,i,a){let o=Math.min(i/t.width,a/t.height);e.drawImage(t,n+(i-t.width*o)/2,r+(a-t.height*o)/2,t.width*o,t.height*o)}function gw(e,t){let n=fw(1200,e.full.height>e.full.width?1870:1330),r=n.canvas.height,i=r-296;return n.strokeStyle=`#285256`,n.lineWidth=3,n.strokeRect(38,38,1124,r-76),pw(n,`黄 山 晨 报`,600,174,117,cw,sw),pw(n,`山 中 来 信`,90,99,26,lw,ow,`left`),pw(n,`冬 游 刊`,90,156,32,cw,ow,`left`),pw(n,`飞来邮亭`,1110,100,28,cw,ow,`right`),pw(n,`私 藏 版`,1110,155,25,lw,ow,`right`),mw(n,`M76 212H1124 M76 280H1124`,cw,4),pw(n,t.date?`登顶于 ${t.date}`:`雪后山行 · 途中寄出`,84,256,27,cw,sw,`left`),pw(n,`本期摄影  /  `+(t.signature||`一位过路人`),1116,256,27,cw,sw,`right`,500),hw(n,e.full,74,313,1052,i-332),mw(n,`M76 ${i}H1124`,cw),pw(n,e.label,600,i+58,43,cw,sw,`center`,1e3),pw(n,`「 这张，给今天也在山上的你。 」`,600,i+137,39,lw),pw(n,`黄山冬绘    ·    读者来稿    ·    原片刊登`,600,r-77,28,`#4a6363`,sw),n.canvas}function _w(e){e.lineCap=`round`,mw(e,`M-48 106Q12 138 84 201L213 280Q308 321 408 283M137 236L215 167L291 154M244 291L339 246M69 181L141 123`,`#6d4b36`,15),mw(e,`M-14 112L86 187L204 264Q312 314 390 277M154 213L219 160L282 147`,`#fffffa`,13);for(let[t,n,r]of[[328,279,.35],[261,158,.14],[115,141,-.12],[306,256,-.32],[191,189,.7],[29,154,.38]]){e.save(),e.translate(t,n),e.rotate(r);for(let t=0;t<67;t++){let n=t*2.39,r=36+t*39%77,i=Math.sin(n)*r,a=Math.cos(n)*r*.66-24;mw(e,`M0 0Q${i*.6} ${a*.72-8} ${i} ${a}`,[`#1f5247`,`#447964`,`#457059`,`#0c453c`][t%4],2+t%3)}mw(e,`M-58 -43Q-14 -64 21 -51L59 -40`,`#fffef8`,17),e.restore()}mw(e,`M270 281Q254 347 196 399M270 281Q272 352 209 407`,`#265d43`,4)}function vw(e){let{trip:t,shots:n,stamps:r}=e,i=fw(480,1680),a=i.createLinearGradient(0,0,0,1680);a.addColorStop(0,`#dae9e9`),a.addColorStop(.35,uw),a.addColorStop(.64,uw),a.addColorStop(1,`#a9cdd1`),i.fillStyle=a,i.fillRect(0,0,480,1680),i.save(),i.translate(0,4),_w(i),i.restore(),i.save(),i.translate(480,1680),i.rotate(Math.PI),i.globalAlpha=.78,_w(i);for(let e=0;e<16;e++)i.fillStyle=e%2?`#a9cdd175`:`#e6f3ef80`,i.fillRect(e*73%370,47+e*24,78+e%4*25,3+e%3);i.restore();for(let e=0;e<2;e++)i.save(),e&&(i.translate(480,1680),i.rotate(Math.PI)),pw(i,e?`云 海 倒 影`:`雾 凇 黄 山`,240,498,59,cw,sw),pw(i,e?t.date||`山中 · 冬日`:`一 枝 松 夹 进 书 里`,240,561,29,`#555c50`,ow,`center`,390),i.restore();i.save(),i.beginPath(),i.arc(240,801,179,0,dw),i.clip();let o=n.list[n.chosen]?.full;if(o){let e=Math.min(o.width,o.height);i.drawImage(o,(o.width-e)/2,(o.height-e)/2,e,e,60,621,360,360)}else rS(i,Vm(t)?`reunion`:`peak`,-125,590,730,422,t.mitt>=2);i.restore(),i.strokeStyle=`#ad8754`,i.lineWidth=3,i.beginPath(),i.arc(240,801,186,0,dw),i.stroke();let s=[...r].sort();return s.length?s.forEach((e,t)=>i.drawImage($x(e),240+(t-s.length/2)*78,1011,76,76)):pw(i,`山 里 的 清 晨`,240,1066,33,lw),i.strokeStyle=`#b58a51`,i.lineWidth=2,i.strokeRect(15,15,450,1650),i.canvas}function yw(e){let t=fw(1160,744);return mw(t,`M55 64H1105V680H55Z M82 216H1078`,`#b79b72`),pw(t,`守 松 日 记`,106,172,69,cw,sw,`left`),pw(t,`玉屏楼 · 夜巡`,1046,166,34,`#73513d`,ow,`right`),rS(t,`tourist`,62,254,491,292),pw(t,e.watch===`fog`?`雾没散。`:`松梢还在铅笔线上。`,582,344,43,cw,ow,`left`,492),pw(t,e.watch===`fog`?`等天亮，再来看这一枝。`:`山风经过时，针尖晃了晃。`,582,424,33,cw,ow,`left`,468),pw(t,`交班 · 已记下`,582,505,32,lw,ow,`left`),pw(t,e.date?`这趟山行  /  ${e.date}`:`这趟山行  /  玉屏楼`,100,618,31,cw,sw,`left`),e.plum&&$y(t,810,505,248),t.canvas}function bw(e,t,n,r,i){let a=e.canvas.width,o=e.canvas.height;e.save(),e.scale(a/1e3,o/700);let s=e.createLinearGradient(0,0,0,700);s.addColorStop(0,`#203f4f`),s.addColorStop(1,`#71949a`),e.fillStyle=s,e.fillRect(0,0,1e3,700);for(let t=0;t<95;t++)e.fillStyle=`#fff9e683`,e.beginPath(),e.arc(t*71%1e3,(t*173+(i?0:n*19))%700,1+t%3,0,dw),e.fill();e.save(),e.translate(3,-46),e.scale(.79,.79),_w(e),e.restore(),e.shadowBlur=40,e.shadowColor=`#132d3a88`;let c=(t,n,r,i,a)=>{e.fillStyle=t,e.beginPath(),e.ellipse(n,r,i,a,0,0,dw),e.fill()};c(`#254654`,504,564,287,46),e.shadowBlur=0,mw(e,`M725 322C972 240 908 510 731 482`,uw,48),mw(e,`M725 322C972 240 908 510 731 482`,`#94bcb7`,6);let l=e.createLinearGradient(232,0,766,0);for(let[e,t]of[[0,`#92b4b3`],[.18,`#f6f3d9`],[.45,`#fffae8`],[1,`#80a3a8`]])l.addColorStop(e,t);e.fillStyle=l,e.fill(new Path2D(`M220 293L251 495C266 598 735 598 749 495L780 293Z`)),mw(e,`M248 478C261 587 739 587 752 478`,lw,11),pw(e,`黄 山`,500,507,46,lw,sw),c(`#184752`,500,297,285,134),c(`#f8f3df`,500,288,277,124),c(`#80a8ad`,500,285,264,113),e.save(),e.beginPath(),e.ellipse(500,287,258,110,0,0,dw),e.clip();let u=r.at(-1),d=u==null?1/0:n-u,f=i||d>1.28?0:(1-d/1.28)**2,p=t.width,m=t.height;for(let r=0;r<222;r+=3){let i=f*26*Math.sin(r*.14-n*16);e.drawImage(t,0,Math.max(0,(219-r)*m/222),p,3*m/222,219+i,176+r,562,3.15)}for(let t of r.slice(-4)){let r=n-t;if(r>1.5)continue;e.strokeStyle=`rgba(255,255,255,${1-r/1.5})`,e.lineWidth=3;let a=i?75:12+156*r;e.beginPath(),e.ellipse(480,281,a,a*.39,0,0,dw),e.stroke()}e.restore(),d<.23&&!i&&c(`#fffff7`,480,280-90*Math.sin(d/.23*Math.PI),5,10),pw(e,`杯 中 雨`,500,651,37,`#fcf3da`,ow),e.restore()}var xw=e=>document.getElementById(e),Sw=()=>[`localhost`,`127.0.0.1`,`::1`,`[::1]`].includes(location.hostname)?`本机预览链接，只能在这台电脑打开。`:`拿到这条链接的人都能重听。`;function Cw(){let e=document.createElement(`canvas`);e.width=1e3,e.height=700;let t=e.getContext(`2d`);return t.fillStyle=`#b3c8ce`,t.fillRect(0,0,e.width,e.height),rS(t,`peak`,-290,-120,1580,926),e}function ww({journal:e,shots:t,trip:n,stories:r,sound:i,remember:a,toast:o,focusSheet:s,syncHud:c,people:l,reduced:u,photo:d}){let f=xw(`studio`),p=xw(`studio-body`),m=xw(`studio-actions`),h=xw(`studio-back`),g=null,_=0,v=null,y=0,b=!1,x=()=>!f.classList.contains(`hidden`);function S(){x()&&(++y,v=null,f.classList.add(`hidden`),p.replaceChildren(),m.replaceChildren(),document.body.classList.remove(`print-bookmark`),s(null),c())}function C(){S(),e.open(),xw(`studio-open`).focus()}function w(t,n=!1){e.close(),v=null,++y,document.body.classList.remove(`print-bookmark`),f.classList.remove(`hidden`),p.replaceChildren(),m.replaceChildren(),xw(`studio-title`).textContent=t,h.textContent=n?`手账`:`目录`,h.onclick=n?C:k,s(f),c(),p.scrollTop=m.scrollTop=0}function T(e){let t=document.createElement(`p`);return t.textContent=e,p.append(t),t}function E(e,t,n,r=!1){let i=document.createElement(`button`);return i.type=`button`,i.id=e,i.textContent=t,i.onclick=n,r&&(i.className=`primary`),m.append(i),i}function D(e,t,n,r,i){let a=document.createElement(`button`);a.type=`button`,a.className=`chapter`,a.id=e;let o=nb(t);o.setAttribute(`aria-hidden`,`true`);let s=document.createElement(`span`),c=document.createElement(`strong`),l=document.createElement(`small`);c.textContent=n,l.textContent=r,s.append(c,l),a.append(o,s),a.onclick=i,p.append(a)}function O(e,t){S(),r.open(e,k,t)}function k(){w(`山中拾趣`,!0),n.peak&&D(`visit-summit`,Ab,`光明顶 · 云海宝光`,Vm(n)?`再坐到她身旁，一起看日出。`:`坐下看日出，回头望望雾里的影子。`,()=>O(`summit`)),l&&D(`visit-quiet`,kb,`第三声没响`,`鳌鱼峰下，谁把搪瓷杯捂住了？`,()=>O(`quiet`)),D(`visit-stone`,wb,`石猴借尾巴`,`站在百步云梯前的弯道，走两步试试。`,()=>O(`stone`)),D(`visit-watch`,jb,`守松日记`,n.watch?`翻看值夜的记录。`:`白天描松，夜里提灯去看看。`,()=>n.watch?j():O(`watch`)),l&&D(`visit-steps`,mb,`雾里并肩`,n.guest?`有人为你留了脚步，去雾里看看。`:n.steps?`重听脚步，或把它寄给朋友。`:`在雪地走几步，留给另一个人。`,re),D(`visit-press`,Tb,`黄山晨报`,t.press?`翻看你的头版。`:`选一张照片，投进飞来邮亭。`,()=>ne()),D(`visit-rain`,ib,`杯中雨`,`把山路的脚步，听成一杯雨。`,()=>oe()),D(`visit-bookmark`,ob,`一枝松 · 纸书签`,`夹进一本书，哪一头朝上都行。`,M)}function A(e,t){let n=document.createElement(`img`);return n.src=e.toDataURL(`image/png`),n.alt=t,n.className=`print`,p.append(n),E(`print-save`,`保存图片`,()=>{let e=document.createElement(`a`);e.href=n.src,e.download=`${t}.png`,e.click()},!0),n}function ee(e,t){w(`同一片雾`);let n=A(e[Number(t)],`云海宝光 · 双面合影`),r=T(``),i=E(`flip-pair`,`翻面`,()=>{t=!t,a()});function a(){let a=t?`她的视角`:`我的视角`,o=t?`换到我这边`:`换到她那边`;n.src=e[Number(t)].toDataURL(`image/png`),n.alt=`云海宝光 · ${a}`,r.textContent=`${a}。同一声招呼，光环跟着看风景的人。`,i.textContent=`翻面 · ${o}`}a(),xw(`print-save`).textContent=`保存这一面`,E(`pair-both`,`保存两面`,()=>{let{width:t,height:n}=e[0],r=t>=n,i=document.createElement(`canvas`);i.width=(r?t:t*2)+(r?40:60),i.height=(r?n*2:n)+(r?60:40);let a=i.getContext(`2d`);a.fillStyle=`#fcf6e6`,a.fillRect(0,0,i.width,i.height),a.drawImage(e[0],20,20),a.drawImage(e[1],r?20:t+40,r?n+40:20);let o=document.createElement(`a`);o.href=i.toDataURL(`image/png`),o.download=`同一片雾 · 双面合影.png`,o.click()}),E(`pair-summit`,`回到山顶`,()=>O(`summit`))}function j(){w(`夜巡交班`),A(yw(n),`守松日记`),T(n.watch===`fog`?`雾没散。等天亮，再来看这一枝。`:`松梢还在铅笔线上。山风经过时，针尖晃了晃。`),E(`again-watch`,`再去值夜`,()=>O(`watch`))}function te(e){if(!t.loading)return!1;let n=y;return T(`正在取回这趟旅程的照片…`),t.ready.then(()=>{n===y&&e()}),!0}function M(){w(`一枝松`),te(M)||(document.body.classList.add(`print-bookmark`),A(vw(e),`雾凇黄山 · 松枝书签`),T(`按实际大小打印，沿虚线剪下。成品 48 × 168 毫米。`),E(`print-paper`,`打印书签`,()=>window.print()))}function ne(e=!1){if(w(`飞来邮亭`),te(()=>ne(e)))return;if(t.press&&!e){A(gw(t.press,n),`黄山晨报`),T(`你的照片登上头版了。小报只保存在这里。`),E(`choose-again`,`换一张投稿`,()=>ne(!0));return}if(!t.list.length){T(`邮筒还空着。去拍一张喜欢的风景，连白茫茫的雾也欢迎。`),D(`press-camera`,sb,`去拍照`,`拍好后，回手账里的「黄山晨报」投稿。`,()=>{S(),d()});return}T(`选一张照片登上头版。投稿只留在本机。`);let r=document.createElement(`div`);r.className=`photos`,p.append(r);let a=t.chosen;t.list.forEach((e,t)=>{let n=document.createElement(`button`);n.type=`button`,n.setAttribute(`aria-pressed`,String(t===a));let i=document.createElement(`img`);i.alt=`第 ${t+1} 张 · ${e.label}`,i.src=e.thumb,n.append(i),r.append(n),n.onclick=()=>{a=t,[...r.children].forEach((e,n)=>e.setAttribute(`aria-pressed`,String(n===t)))}}),E(`send-paper`,t.press?`替换头版`:`投进邮筒`,()=>{t.publish(a)&&(i.shutter(),ne())},!0)}function N(e,t=!1){let n=Mm(e,location.href,t);w(t?`寄出《杯中雨》`:`寄出一段脚步`),T(`${Sw()}链接只带游戏中脚步的节奏和转头方向，不含照片、录音和手账。`);let r=document.createElement(`input`);r.value=n,r.readOnly=!0,r.setAttribute(`aria-label`,`这份礼物的链接`),r.onclick=()=>r.select(),p.append(r),E(`copy-steps`,`复制链接`,async()=>{try{await navigator.clipboard.writeText(n),o(`链接已复制`)}catch{r.focus(),r.select(),o(`链接已选中，可以手动复制`)}},!0),E(`back-to-gift`,`返回`,t?()=>oe():re)}function re(){w(`雾里并肩`),n.guest&&D(`play-guest`,mb,`朋友的脚步`,`过了飞来石，雾里见。`,()=>O(`echo`,n.guest)),n.steps&&T(`这里留着 ${Fm(n.steps).length} 声脚步。走过飞来石，你会在雾里听到这段节奏反复响起。`),T(`沿路走四步以上。停一停，回个头，十二秒内的步子都能留下。只记录游戏里的节奏与朝向。`),E(`record`,n.steps?`重新录一段`:`开始留脚步`,()=>{S(),g=[],_=0,xw(`recording`).hidden=!1,ie()},!0),E(`play-steps`,n.steps?`看看同行`:`试听一段`,()=>O(`echo`,n.steps)),n.steps&&E(`share-steps`,`寄给朋友`,()=>N(n.steps))}function ie(){let e=`${g.length} 步 · 还剩 ${Math.max(0,Math.ceil(12-_))} 秒`;xw(`step-clock`).textContent!==e&&(xw(`step-clock`).textContent=e)}function ae(e=!0){if(!g)return;let t=g.length>=4;t&&(n.steps=km(g),a()),g=null,xw(`recording`).hidden=!0,e&&re(),o(t?`脚步收好了。`:`还没走满四步，原来的记录没变。`)}function oe(e=!n.steps&&!!n.guest){let t=e?n.guest:n.steps;w(`杯中雨`);let r=document.createElement(`canvas`);r.width=1e3,r.height=700,r.setAttribute(`role`,`img`),r.setAttribute(`aria-label`,`冰粒落进一只搪瓷杯，平静的水中映着黄山。`),p.append(r);let a=r.getContext(`2d`),o=Cw(),s=Fm(t).map(([e])=>e/20),c=s.at(-1)+1.55,l=-1,d=0,f=0,m=-2,h=T(i.muted?`当前已静音，仍可看水面的波纹。`:e?`朋友留下的脚步，藏在杯子里。`:t?`你留下的脚步，藏在杯子里。`:`听听这段山路的脚步。`);h.setAttribute(`role`,`status`),bw(a,o,0,[],!0);let g=E(`play-rain`,`听脚步`,()=>{v?(v=null,g.textContent=`继续听`):(l<0&&(l=0,d=f=0,m=-2),h.textContent=l<c?`雪地里，脚步声由远及近。`:`冰粒落进了杯子。`,g.textContent=`暂停`,v=e=>{for(l+=e;d<s.length&&l>=s[d];)i.step(!1,.65+.025*d),d++;for(;f<s.length&&l>=c+s[f];)i.enamel(!0,f++),h.textContent=`第 ${f} 滴，落在水面上。`;l-m>1/25&&(bw(a,o,l-c,s.slice(0,f),u.matches),m=l),l>c+s.at(-1)+1.68&&(v=null,l=-1,g.textContent=`再听一遍`,h.textContent=`水静了。山在杯子里。`)})},!0);r.onclick=()=>g.click(),e?n.steps&&E(`own-rain`,`听自己的`,()=>oe(!1)):(E(`rain-share`,`寄出声音卡`,()=>N(t||km(Pm),!0)),n.guest&&E(`guest-rain`,`听来信`,()=>oe(!0)))}function se(e){g&&(_+=e,ie(),(_>=12||g.length>=24)&&ae()),v?.(e)}function ce(e){g&&jm(g,_,e)}function le(){b=!0;let e=Nm(location.hash);e&&(e.audio?oe(!0):o(`收到一段脚步。过了飞来石，留意雾里的山路。`))}return window.addEventListener(`hashchange`,()=>{let e=Nm(location.hash);b&&e&&(n.guest=e.code,a(),e.audio&&!r.active&&!g&&!document.querySelector(`.sheet:not(.hidden):not(#studio),body.framing`)?oe(!0):(x()&&xw(`visit-steps`)&&k(),o(e.audio?`收到《杯中雨》，可以在山中拾趣里听。`:`收到一段脚步，去雾里看看吧。`)))}),r.onDiary=j,r.onPair=ee,xw(`studio-open`).onclick=k,xw(`studio-close`).onclick=S,xw(`step-end`).onclick=()=>ae(),{el:f,tick:se,footfall:ce,finish:ae,menu:k,begin:le,press:ne,close:S,steps:re,scene:O,get incoming(){return Nm(location.hash)},get isOpen(){return x()},get recording(){return!!g}}}var Tw=new URLSearchParams(location.search),Ew=e=>{let t=Tw.get(e);return t!==null&&t!==`0`&&t!==`false`},Dw=new jC(document.getElementById(`scene`),{direct:Tw.get(`direct`),kind:Tw.get(`post`),glow:Tw.get(`glow`)}),{renderer:Ow,canvas:kw}=Dw,Aw=new jS(zE),jw=new AS,Mw=Aw.settings,Nw=!1,Pw=new Vn,Y=new No(68,1,.1,4500),Fw=kd(),X=new Dd(Pw,Ow,Fw),Iw=Nd(Fw),Lw=Qf(Pw,Iw),Rw=Np(Iw),zw=!Tw.has(`people`)||Ew(`people`),Bw=matchMedia(`(prefers-reduced-motion: reduce)`),Vw=Ew(`preview`),Hw={photo:[`光明顶 · 边走边拍`,`举起相机`,1390],meet:[`天海 · 遇见摄影师`,`去雾凇林`,877],tea:[`鳌鱼峰 · 一杯热茶`,`去茶摊`,W[2].deskS-3],mitt:[`迎客松 · 红手套`,`去还手套`,392],hiker:[`一线天 · 头灯下的雪`,`去起点`,49.6],sitter:[`光明顶 · 捧杯等日出`,`去观日台`,bu[0].length],window:[`光明顶 · 窗边`,`进屋歇歇`,1389],green:[`天海 · 雪下的绿`,`去看看`,925],rail:[`飞来石 · 栏外云海`,`看看云海`,1119]},Uw=Tw.get(`preview`),Ww=Vw&&Object.hasOwn(Hw,Uw)&&Hw[Uw],Gw=Gv(Iw,zw,Fw,Bw),Kw=ry(),qw=pm(Rw,Iw);Pw.add(lm(Rw,Iw),qw,mm(Rw,Iw),gm(Rw,Iw),Dm(Rw,Iw),$m(Rw,Iw),nh(),Gw.group,Kw.group);var Jw=zw?J_(Iw,Bw):null;Jw&&Pw.add(Jw.group);var Yw=xy(Pw,Iw,Jw,Bw),Xw=Ib(Rw.canopies);Pw.add(Xw.points);var Zw=mf(Pw);Pw.add(Ip());var Qw=new $p(Pw),$w=mx(Rw);Pw.add($w.group);var eT=new rC(kw),tT=Nb(eT),Z=new Ky(Y,eT),nT=Qy(Pw,Y,Rw,Iw,qw.getObjectByName(`迎客松`)),rT=new Vb(Pw),iT=new XS({quiet:Vw||Ew(`mute`)});Z.onStep=e=>rT.add(e),Z.onFootfall=e=>{iT.step(e,eT.fast?1.15:1,void 0,X.snowing);let{tx:t,tz:n}=Z.hit;wT.footfall(Z.yaw-Math.atan2(-t,-n))};for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])window.addEventListener(e,()=>iT.unlock(),!0);document.addEventListener(`visibilitychange`,()=>iT.setHidden(document.hidden));var aT=new oC;for(let e of[`pointerdown`,`pointerup`,`touchend`,`click`,`keydown`])window.addEventListener(e,()=>aT.touch(),!0);var oT=null,sT=Kx(Iw,Gw.group.children,e=>iT.pop(e)).then(e=>{e&&(oT=e,Pw.add(e.group),Qw.track(e.group),Z.obstacles.push(...e.obstacles),Kw.decorate(e.stickers),X.refreshShadows(),e.sculpted.then(()=>X.refreshShadows()).catch(e=>console.warn(`雪雕没捏成：`,e)))}).catch(e=>console.warn(`疯狗小队没能上山：`,e)),cT=new R,lT=!1;function uT(e=window.innerWidth,t=window.innerHeight){if(e<=0||t<=0)return;let n=Aw.settings.pixels;(cT.x!==e||cT.y!==t||Ow.getPixelRatio()!==n)&&(cT.set(e,t),Ow.setDrawingBufferSize(e,t,n),lT=!0,jw.reset(),Y.aspect=e/t,Y.fov=Y.aspect>=1.2?68:Math.min(95,2*L.radToDeg(Math.atan(Math.tan(.68)/Y.aspect))),Y.updateProjectionMatrix(),Nw?KT?qT(KT):$.story&&$.story.align():nT.frame(),Nw&&eD(),Nw&&$.story&&(QE(),tD()))}window.addEventListener(`resize`,()=>uT()),new ResizeObserver(()=>uT()).observe(document.body),zE(Mw);var dT=W.length-1,Q=Wm(),fT=new Oy,pT=new cS(fT,Q,Jw?.actors),mT=new CS,hT=new iy,$=new Ay(Y,Z,eT,()=>{QE(),eD()},fT,tT),gT=document.getElementById(`stamp-btn`),_T=document.getElementById(`walk-btn`),vT=document.getElementById(`journal-btn`),yT=document.getElementById(`photo-btn`),bT=document.getElementById(`toast`),xT=document.getElementById(`flash`),ST=XC({scene:Pw,kit:Rw,materials:Iw,footprints:rT,sound:iT,people:Jw,trip:Q,reduced:Bw});Yw.encounters=ST.encounters;var CT=aw({scene:Pw,camera:Y,opening:nT,materials:Iw,pine:qw.getObjectByName(`迎客松`),finder:$,mountain:ST,trip:Q,sound:iT,people:Jw,reduced:Bw,remember:WT,refresh:QE,onPhoto:oE,renderPhoto(){return QE(),tD(),kw}}),wT=ww({journal:pT,shots:fT,trip:Q,stories:CT,sound:iT,remember:WT,toast:OT,focusSheet:tT,syncHud:eD,people:Jw,reduced:Bw,photo:oE});if(Z.obstacles=[...ST.obstacles,...Gw.obstacles,...qw.userData.obstacles,...Kw.obstacles,...Jw?Jw.obstacles:[]],Yw.friend){let{x:e,z:t}=Yw.friend.figure.position;Z.obstacles.push({x:e,z:t,get r(){return Bm(Q)?.94:0}})}Z.obstacles.push({x:Yw.snowman.position.x,z:Yw.snowman.position.z,get r(){return Q.snowman?.72:0}}),Z.wantsPause=e=>!pT.has(W.indexOf(e));var TT=()=>wT.isOpen||pT.isOpen||mT.isOpen||hT.isOpen||$.active||nE||rE;eT.blocked=()=>!Nw||TT()&&!$.walking,eT.noAuto=()=>$.active,eT.freeLook=()=>$.active;for(let e of[pT,mT,hT])e.onOpen=()=>{jw.reset(),bT.classList.remove(`show`),yE(!1),tT(e.el),eD()};var ET=()=>eT.pointerLocked&&document.exitPointerLock(),DT=0;function OT(e){bT.textContent=e,bT.classList.add(`show`),clearTimeout(DT),DT=setTimeout(()=>bT.classList.remove(`show`),2600)}var kT=e=>Math.hypot(3.8,Math.abs(W[e].deskOff)+.3),AT=new Map(Gw.desks.map(e=>[e.index,e]));function jT(e,t=0){let n=AT.get(e);return!!n&&Math.abs(n.y-Z.y)<3&&Math.hypot(n.x-Z.x,n.z-Z.z)<kT(e)-t}Z.reaches=(e,t)=>jT(W.indexOf(e),t);var MT=-1;function NT(){for(let e of Gw.desks)if(!pT.has(e.index)&&jT(e.index))return e.index;return-1}var PT=!1,FT=null;function IT(e){FT=e?{x:Z.x,z:Z.z}:null,_T.classList.toggle(`nudge`,e)}eT.onAutoChange=e=>e&&IT(!1),eT.onManualMove=()=>eT.setWalkLabel(`沿路前行`);function LT(){if(MT<0||TT()||!jT(MT))return;let e=MT;MT=-1,gT.hidden=!0,pT.stamp(e),PT=e!==dT,AE(),eD(),iT.stamp(e===dT)}var RT=document.getElementById(`read-btn`),zT=document.getElementById(`read-name`),BT=RT.querySelector(`b`),VT=document.getElementById(`cycle-btn`),HT=new qm,UT=Yy(Y,Z,Jw,HT,Q,JT,()=>!Nw||TT()||!dE.classList.contains(`hidden`));if(eT.personAt=UT.personAt,eT.onPerson=UT.talk,Jw){let e=Jy(Jw.actors,Z,Q,HT);Z.passing=e.ahead,Z.pauseForPerson=e.pause}Z.onAutoStop=(e,t,n)=>{if(Jw&&!Q.passBy&&!t){if((e===W[dT]||n&&pT.has(dT))&&Bm(Q)&&!Vm(Q))HT.pinned=`reunion`;else if(n){let e=Jw.actors.find(e=>e.s==null&&!Q.visits[e.who]);HT.pinned=e?.who??null,e&&Y.aspect<.6&&Z.lookTowards(e,.36)}}(e||t)&&(eT.setWalkLabel(`继续前行`),OT(t&&e?`遇见${t.name}，旁边是${e.name}`:t?`遇见${t.name}`:`到${e.name}了，盖章就在旁边`)),eD(),AE()};function WT(e){pT.refresh(),AE(),eD(),e&&OT(e)}function GT(){TT()||HT.list.length<2||(HT.cycle(),eD())}VT.addEventListener(`click`,GT);var KT;function qT(e){KT=e,e.talking=!0;let t=e.head.getWorldPosition(new z),n=t.distanceTo(Y.position),r=Math.tan(L.degToRad(Y.fov)/2),i=e.who===`tourist`;Y.zoom=L.clamp((i?.78:.53)*n*r,1,i?5:3.5),Y.updateProjectionMatrix(),Y.lookAt(t),Y.rotation.x-=Math.atan(r/Y.zoom*(innerHeight<520?.56:.4)),QE()}function JT(e=HT.current){if(!e||TT())return;let{actor:t,index:n,id:r}=e;if(r===`press`)wT.press();else if([`watch`,`quiet`,`stone`].includes(r))CT.open(r);else if(e.herb)CT.open(`herb`,null,e.herb);else if(r===`rail`)$.open(!1,`飞来石 · 栏外云海`),Y.position.copy(e.lens),Y.lookAt(e.look.x,e.look.y,e.look.z),QE();else if(e.board)hT.show(e.board,e.note);else if(t)XT(t);else if(e.shop)QT(n);else if(r===`mitt`)Q.mitt=1,hT.show({kind:`story`,kicker:`一线天外`,title:`一只红手套`,sub:`袖口绣着一棵小小的松树`,text:[`拂掉浮雪，手套还是暖的。刚才走过的红衣姑娘，一边拍照一边翻着口袋。`,`往迎客松去的路上，说不定还能遇见她。`],close:`收进口袋`}),X.refreshShadows(),WT();else if(r===`heart`)Q.heart=!0,iT.snow(),$.open(!1,`天海 · 雪地里的心`),Y.position.copy(Yw.heart.position).add(new z(-Z.hit.tx*1.3,1.55,-Z.hit.tz*1.3)),Y.lookAt(Yw.heart.position),WT();else if(r===`plum`)Q.plum=!0,iT.bell(),Yw.plum.ring(Zu.uTime.value),$.open(!1,`天海 · 梅下听铃`),Yw.plum.frame(Y),QE(),WT();else if(r===`branch`){let e=Xw.shake();iT.snow(),$.open(!1,`天海 · 枝头落雪`),Y.position.copy(Hm(Xw.branch.s+2,0,1.58)),Y.lookAt(e.x,e.y,e.z),QE()}else if(r===`snowman`){Q.snowman||(Q.snowman=!0,iT.snow(),X.refreshShadows(),WT()),$.open(!1,`光明顶 · 红帽子雪人`),Y.position.copy(Yw.snowman.userData.view);let{x:e,y:t,z:n}=Yw.snowman.position;Y.lookAt(e,t+.54,n),QE()}else if(r===`reunion`){let e=Q.mitt===1;Q.mitt&&=3,Q.meeting&&=2;let t=e?`原来是你捡到了！谢谢你一路带到山顶。快坐，手都冻凉了吧。`:Q.mitt===3?`这回我可没把手套弄丢。来，给你留了个看日出的位置。`:`说好了山顶见，我记着呢。来，我把背包挪开，你坐我旁边。`;qT(Yw.friend),hT.show({kind:`talk`,kicker:`光明顶重逢`,title:`又见面了`,sub:`红衣姑娘朝你挥了挥手`,text:[`“${t}”`],action:`一起看日出`,accept:$T}),WT()}else r===`rest`&&$T()}function YT(e,t,n={}){e.attend=5,e.since=0,qT(e),hT.show({kind:`talk`,kicker:`山路相逢`,title:e.name,sub:e.sub,text:Array.isArray(t)?t:[`“${t}”`],close:`我先走啦`,...n})}function XT(e){let{who:t}=e,n=Km(e,Q,X,fT.list.length),r=Xy[t],i=t===`tourist`&&Q.mitt===1,a=()=>{e.posing=!0,$.open(!1,``,e)},o=n=>{Q.replies[t]=n,t===`tourist`&&n===1&&!Q.meeting&&(Q.meeting=1);let i={};t===`shooter`&&(n===0?Object.assign(i,{action:`举起相机`,accept:a}):Object.assign(i,{action:`我帮你拍一张？`,accept:()=>o(0)})),t===`watcher`&&n===0&&Q.peak&&Object.assign(i,{action:`写明信片`,accept:()=>cE(!1,!0)}),(t===`watcher`||t===`sitter`)&&n===1&&Q.peak&&Object.assign(i,{action:`坐下看日出`,accept:$T}),t===`sitter`&&n===0&&iT.tea(),t===`drinker`&&Math.abs(OE()-W[2].deskS)<10&&Object.assign(i,{action:`去茶摊`,accept:()=>QT(2)}),YT(e,r[n][1],{...i,close:`回到山路`}),WT()};if(i){let t=()=>{Q.mitt=2,YT(e,`还真是我的！谢谢你。山顶要是起了雾，你就找这只红手套。`,{close:`光明顶见！`}),WT()};YT(e,n,{action:`递给她`,accept:t,other:`小松树是你绣的？`,alternate:()=>YT(e,`嗯，头一回来黄山的时候绣的。那时候我还没这根松枝高呢。`,{action:`还给她`,accept:t})})}else YT(e,t===`shooter`&&Q.portrait?`上次那张照片，我给家里人看了。他们说一眼就认出了我的围巾。`:n,{action:r[0][0],accept:()=>o(0),other:r[1][0],alternate:()=>o(1)});WT()}$.onShow=(e,t)=>{Q.portrait=!0;let n=new Image;n.src=t.thumb,n.alt=t.label,n.className=`portrait-print`,YT(e,Math.hypot(Z.x-e.x,Z.z-e.z)<3?`围巾都快把脸挡住了，还看得出来我在笑吧？`:`拍了一早上，终于有张照片里也有我了。谢谢你啊。`,{art:n,close:`回到山路`,action:`再拍一张`,accept:()=>{e.posing=!0,$.open(!1,``,e)}}),WT()};function ZT(e){let[t]=Lm[e],[,n,r,i]=Zy[e];Q.counter.includes(e)||Q.counter.push(e);let a=(n,r={})=>{Gw.hosts[e]&&qT(Gw.hosts[e]),hT.show({kind:`talk`,kicker:`柜台边`,title:t,sub:`与掌柜闲聊`,text:[`“${n}”`],close:`回到山路`,...r})},o=e=>{Q.tea=e,Q.gifts.includes(2)||Q.gifts.push(2),iT.tea(),a(e===`毛峰`?`不用急着喝。看，杯底那两片叶子已经舒展开了。`:`姜片切得薄，趁热喝。红糖全沉在底下，记得搅一搅。`,{action:`看看茶签`,accept:()=>QT(2)}),WT()};e===2?a(n,{action:`尝尝毛峰`,accept:()=>o(`毛峰`),other:`想喝姜茶`,alternate:()=>o(`姜茶`)}):a(n,{action:r,accept:()=>{e===3?wT.press():e===4?CT.open(`shelter`):a(i,{action:`看看小铺`,accept:()=>QT(e)})}}),WT()}function QT(e,t=!1){let[n,r,i,a]=Lm[e],o=Q.gifts.includes(e),s=Q.counter.includes(e);t&&pT.close(),hT.show({kind:`shop`,kicker:t?`小铺留念`:s?`又见面了`:`小铺掌柜`,title:n,sub:r,art:Ev(e,OE()),text:[a],close:t?`回到手账`:`合上`,other:t?null:e===2?o?`再喝一杯`:`还有什么茶？`:Zy[e][0],alternate:()=>ZT(e),action:o&&e!==dT?null:i,accept:()=>{o||Q.gifts.push(e),e===2&&(Q.tea||=`毛峰`,iT.tea()),WT(e===dT?``:`${r}，收进手账了`),e===dT&&cE(!1,!0)},dismiss:t?()=>pT.open():null})}pT.onGift=e=>QT(e,!0);function $T(){CT.open(`summit`)}function eE(){pT.close(),Q.letter=!0;let e=document.getElementById(`letter-plum`);if(e.hidden=!Q.plum,Q.plum){let t=e.getContext(`2d`);t.clearRect(0,0,e.width,e.height),$y(t,0,0,e.width)}vT.classList.remove(`ready`),hT.show({kind:`letter`,kicker:`光明顶来信`,title:`给走到这里的你`,sub:`黄山 · 清晨`,text:Q.plum?[Rm[0],Rm[1],`还记得梅树下那声铃吗？我把它也夹进信里了。`,Rm[2]]:Rm,close:`再待一会儿`,action:`写一张明信片`,accept:()=>cE(!1,!0)}),Q.plum&&iT.bell(.46),WT()}document.getElementById(`letter-open`).onclick=eE,document.getElementById(`scroll-open`).onclick=()=>cE(!0),RT.addEventListener(`click`,()=>JT());var tE=!1;$.onClose=()=>{tE=!1,$.portrait&&($.portrait.posing=!1),CT.end()};var nE=!1,rE=!1,iE=!1,aE=!1;function oE(){Nw&&!$.reviewing&&($.active?($.options(!1),tE=!0):TT()||$.open())}document.getElementById(`shutter`).onclick=oE;function sE(){let e=iE?SS(pT):xS(fT.list[fT.chosen].full,pT.stamps,oT?.stickers,Q);mT.show(e,!iE&&fT.list.length>1,Q,iE),aE&&(aE=!1,mT.edit())}function cE(e=!1,t=!1){if(Q.peak){if(fT.loading){if(rE)return;rE=!0,OT(`正在翻找上次的照片…`),fT.ready.then(()=>{rE&&(rE=!1,cE(e,t))})}else iE=e,aE=t,pT.close(),vT.classList.remove(`ready`),ET(),fT.list.length?sE():nE=!0}}mT.onSwap=()=>{fT.choose((fT.chosen+1)%fT.list.length),sE()},mT.onWrite=(e,t)=>{Object.assign(Q,{message:e,signature:t}),AE(),sE()},mT.onError=()=>OT(`保存未完成，可以直接保存图片`),fT.onError=()=>OT(`照片暂时只能留在本页`),mT.onClose=()=>{tT(null),eD()},hT.onClose=()=>{KT&&(KT.talking=!1,KT=null,Y.zoom=1,Y.updateProjectionMatrix(),Z.syncCamera(),QE()),tT(null),eD()},pT.onPostcard=cE,pT.onClose=()=>{rE=!1,tT(null),PT&&(PT=!1,eT.auto||IT(!0)),eD()};var lE=document.getElementById(`weather-btn`),uE=document.getElementById(`sound-btn`),dE=document.getElementById(`sound-panel`);document.getElementById(`encounter-settings`).hidden=!Jw;function fE(){document.getElementById(`weather-name`).textContent=X.weather.name,mE()}function pE(){let e=dd.indexOf(X.weather);X.setWeather(dd[(e+1)%dd.length].id),fE(),AE(),OT(`天气 · ${X.weather.name}`)}function mE(){iT.weatherStep=X.weather.step,document.getElementById(`sound-state`).textContent=iT.muted?`关`:`开`,uE.classList.toggle(`off`,iT.muted);for(let e of dE.querySelectorAll(`button`)){let t=e.dataset.meet?e.dataset.meet===`off`===Q.passBy:e.dataset.quality?e.dataset.quality===Aw.mode:e.dataset.sound?e.dataset.sound===`off`===iT.muted:e.dataset.step===String(iT.stepChoice);e.classList.toggle(`chosen`,t),e.setAttribute(`aria-pressed`,String(t))}let e=GS[iT.stepKind].name;document.getElementById(`step-now`).textContent=iT.stepChoice===`auto`?`现在是${X.weather.name}，脚下是${e}`:`不管什么天气，脚下都是${e}`}function hE(){iT.setMuted(!iT.muted),mE()}var gE=[`auto`,0,1,2];function _E(){iT.setStepChoice(gE[(gE.indexOf(iT.stepChoice)+1)%gE.length]),mE(),iT.preview();let e=GS[iT.stepKind].name;OT(iT.stepChoice===`auto`?`踩雪声 · 跟着天气（现在是${e}）`:`踩雪声 · ${e}`)}mE();var vE=e=>e.currentTarget.blur();lE.addEventListener(`click`,e=>(vE(e),pE()));function yE(e){e&&bT.classList.remove(`show`),uE.setAttribute(`aria-expanded`,String(e)),dE.classList.toggle(`hidden`,!e)}uE.addEventListener(`click`,e=>(vE(e),yE(dE.classList.contains(`hidden`)))),dE.addEventListener(`click`,e=>{let t=e.target.closest(`button`);t&&(t.blur(),t.dataset.meet?(Q.passBy=t.dataset.meet===`off`,AE()):t.dataset.quality?Aw.select(t.dataset.quality):t.dataset.sound?iT.setMuted(t.dataset.sound===`off`):(iT.setStepChoice(t.dataset.step===`auto`?`auto`:Number(t.dataset.step)),iT.preview()),mE())}),window.addEventListener(`pointerdown`,e=>{!dE.contains(e.target)&&!uE.contains(e.target)&&yE(!1)},!0);var bE=document.getElementById(`tools`),xE=document.getElementById(`more-btn`);xE.addEventListener(`click`,e=>{vE(e);let t=bE.classList.toggle(`open`);xE.setAttribute(`aria-expanded`,String(t)),t||yE(!1)}),window.addEventListener(`pointerdown`,e=>{!bE.contains(e.target)&&!dE.contains(e.target)&&(bE.classList.remove(`open`),xE.setAttribute(`aria-expanded`,`false`))},!0),gT.addEventListener(`click`,e=>(vE(e),LT())),yT.addEventListener(`click`,e=>(vE(e),oE())),vT.addEventListener(`click`,e=>{vE(e),pT.toggle(),eD()});var SE=document.getElementById(`next-stop`);function CE(){let{route:e,s:t}=Z.hit,n=W.filter(t=>t.route===e),r=n.find(e=>Math.abs(e.s-t)<8||Math.abs(e.deskS-t)<6);if(r)return r.name;if(t>=xu)return`光明顶`;if(t>820&&t<990)return`天海雾凇林`;if(t>594&&t<717)return`百步云梯`;let i=n.find(e=>e.s>t);return i?`下一站 · ${i.name} · ${Math.round((i.s-t)/10)*10} 米`:``}var wE=Ew(`review`)||Ew(`debug`);function TE(){Nw&&eD()}eT.onModeChange=TE,TE();var EE=document.getElementById(`start`);function DE(e){if(Nw=!0,nT.leave(),wT.incoming&&(Q.guest=wT.incoming.code),Vw||fT.begin(Q,!e&&jE?.trip?.album,AE),aT.begin(),document.body.classList.add(`started`),EE.classList.add(`hidden`),tT(null),Z.syncCamera(),QE(),Q.peak&&!Q.letter&&vT.classList.add(`ready`),eD(),wT.begin(),Vw&&!wT.incoming){if(!Ww)CT.open(`summit`,wT.menu);else if(Uw===`photo`)$.open();else if(Uw===`window`)CT.open(`shelter`);else if(Uw===`tea`)QT(2);else if(Uw===`green`||Uw===`rail`){let e=Uw===`green`?`wintergreen`:`rail`,t=HT.list.find(t=>t.id===e);t&&JT(t)}else if(Uw===`sitter`||Uw===`hiker`){let e=Jw?.actors.find(e=>e.who===Uw);e&&(HT.pinned=e.who,eD(),JT(HT.current))}else Jw&&document.getElementById(`walk-btn`).click()}}function OE(){return Z.hit.s}var kE=!1;function AE(){if(Vw)return!0;if(!Nw)return;let e=oS.write({trip:Q,stamps:[...pT.stamps],weather:X.weather.id,route:Z.hit.route,s:Z.hit.s,reached:X.reached,sunrise:X.sunrise});return!e&&!kE&&(kE=!0,OT(`此浏览器无法保留进度`)),e}window.addEventListener(`pagehide`,AE),document.addEventListener(`visibilitychange`,()=>{document.hidden&&(eT.release(),AE())});var jE=Vw?null:oS.read(),ME=jE&&Number.isInteger(jE.route)&&bu[jE.route]&&Number.isFinite(jE.s)&&Array.isArray(jE.stamps);wT.incoming&&(EE.querySelector(`.opening p`).textContent=wT.incoming.audio?`收到一张声音明信片。上山，听一听《杯中雨》。`:`有人为你留了一段脚步。过了飞来石，雾里见。`),Vw&&(EE.querySelector(`.opening p`).textContent=Ww?`${Ww[0]}。试玩照片只留在本页。`:`从光明顶开始。试玩进度和照片只留在本页。`,EE.querySelector(`.trailhead`).textContent=Ww?`山路相逢 · 试映`:`山中拾趣 · 试映`);var NE=document.getElementById(`resume-btn`);NE.hidden=!ME,NE.addEventListener(`click`,()=>{Object.assign(Q,Wm(jE)),pT.restore(jE.stamps.filter(e=>Number.isInteger(e)&&W[e])),Z.placeAt(jE.route,Math.min(jE.s,bu[jE.route].length)),X.restore(Math.max(jE.reached||0,Q.peak?xu:jE.s),jE.sunrise),X.setWeather(jE.weather,!0),fE(),DE(!0)});var PE=document.getElementById(`start-btn`);PE.addEventListener(`click`,()=>{if(!ME||window.confirm(`重新出发会清空上次的手账和本机照片。确定从一线天重新开始吗？`)){if(X.jump(0),Number.isInteger(IE)&&IE>=1&&FE(W[IE-1]),Ew(`day`)&&X.jump(1/0),Vw){let e=Ww?Ww[2]:W[dT].s;if(Z.placeAt(0,e),Uw===`sitter`&&Jw){let e=Jw.actors.find(e=>e.who===`sitter`),t=3.62/Math.hypot(e.x-Z.x,e.z-Z.z);Z.x=e.x+(Z.x-e.x)*t,Z.z=e.z+(Z.z-e.z)*t,Z.yaw=Math.atan2(Z.x-e.x,Z.z-e.z)}Uw===`mitt`&&Jw&&(Q.mitt=1),e>=xu?(X.restore(xu,17),Object.assign(Q,{peak:!0,mitt:zw&&!Ww?3:0,date:Um()})):X.jump(e),pT.refresh()}DE(!1)}}),document.getElementById(`back-start`).onclick=async()=>{await fT.pending,Vw?window.confirm(`离开试玩会清空本页的照片，回到正式旅程吗？`)&&location.assign(location.pathname):(AE()&&fT.persistent||window.confirm(`本页的进度或照片无法保留，仍要回到开场吗？`))&&location.reload()};function FE(e){e&&(Z.placeAt(e.route,Math.min(e.s,e.deskS-3)),Z.faceDesk(e),X.jump(OE()))}window.addEventListener(`keydown`,e=>{if(!(!Nw||e.repeat||e.isComposing||e.altKey||e.ctrlKey||e.metaKey)&&!(e.target.closest?.(`input,textarea,[contenteditable]`)&&e.code!==`Escape`)){if($.reviewing)e.code===`Escape`&&$.hideReview(),(e.code===`ArrowLeft`||e.code===`ArrowRight`)&&$.turn(e.code===`ArrowLeft`?-1:1);else if(e.code===`Escape`){if(rE=!1,wT.isOpen)return wT.close();if($.active)return document.getElementById(`photo-tray`).hidden?$.el.hidden&&!$.story?$.clean(!1):$.close():$.options(!1);if(wT.recording)return wT.finish();if(mT.isOpen&&!mT.form.hidden){mT.cancelEdit();return}pT.close(),mT.close(),hT.close(),yE(!1)}else if(e.code===`KeyQ`)GT();else if(e.code===`KeyR`&&!TT())JT();else if(e.code===`KeyE`)hT.isOpen?hT.close():TT()||(MT>=0?LT():JT());else if(e.code===`KeyJ`)pT.isOpen?pT.close():TT()||(ET(),pT.open(),eD());else if(e.code===`KeyP`)oE();else if(TT())return;else if(e.code===`KeyT`)pE();else if(e.code===`KeyM`)hE();else if(e.code===`KeyB`)_E();else if(wE)e.code===`KeyF`?WE(!VE):e.key===`0`?X.jump(1/0):FE(W[Number(e.key)-1]);else return}});var IE=Number(Tw.get(`stop`)),LE=18;X.restore(xu,LE);var RE=Tw.get(`step`);if(RE===`auto`)iT.setStepChoice(`auto`),mE();else if(RE!==null){let e=Number(RE)-1;GS[e]&&(iT.setStepChoice(e),mE())}function zE(e){Mw=e,X.setShadowSize(e.shadow),X.flakes=e.flakes,Dw.noGlow=e.range<.7,Dw.glow&&(Dw.glow.shafts=e.range>=.9),uT()}var BE=document.getElementById(`meter`),VE=!1,HE=0,UE=performance.now();function WE(e){VE=e,BE.hidden=!e}function GE(e){if(HE++,!VE||e-UE<500)return;let t=Ow.info.render;BE.textContent=`${Math.round(HE*1e3/(e-UE))} 帧/秒 · 画质第 ${Aw.level+1} 档 · 清晰度 ${Ow.getPixelRatio()} 倍 · ${Math.round(t.triangles/1e4)} 万面 · ${t.calls} 次绘制 · ${Dw.label} · 屏幕常亮：${aT.held?`请到了`:`没有`} · 声音：${iT.report()}`,HE=0,UE=e}WE(Ew(`fps`));var KE=[...Zw.places,...Gw.desks.map(e=>new z(e.x,e.y+2,e.z))];function qE(){let e=Wv(Math.max(X.night,X.gloom));if(e<=0)return 0;let t=1/0;for(let e of KE)t=Math.min(t,e.distanceToSquared(Y.position));return e*(1-L.smoothstep(Math.sqrt(t),45,70))}var JE=10.5,YE=new z,XE=new Nt;function ZE(e){let t=$.story,n=!1;if(Nw&&OE()>=xu&&X.sunrise<18){YE.copy(Zu.uSunDisc.value).applyQuaternion(XE.copy(Y.quaternion).invert());let{x:e,y:t,z:r}=YE,i=-r*Math.tan(L.degToRad(Y.getEffectiveFOV())/2);n=TT()&&!$.active||!!$.reviewing||r>=0||Math.abs(e)>i*Y.aspect||Math.abs(t)>i}let r=!!t&&![`summit`,`shelter`,`herb`].includes(t.kind),i=r&&!t.night&&(t.kind===`watch`||!!t.returnTo);X.update(Y,e,OE(),$.moonlit||t?.night,n||r,i),t?.kind===`summit`&&!t.fog&&(X.sky.intensity*=1.46,X.sky.groundColor.lerp(X.sun.color,.23))}function QE(){Lw.update(Y,Mw.terrain),ZE(0),Zw.update(Y,Math.max(X.night,X.gloom)),Qw.update(Y,X.visibility(Y),Mw.range),Gw.update(0,Math.max(X.night,X.gloom),Y.position,Q.gifts),Dw.lamps=qE(),$E(0)}function $E(e){Jw?.update(e,Y.position,Math.max(X.night,X.gloom),Mw.range,Q.peak?X.sunrise:-1),Jw&&(Jw.group.visible=!$.story?.night),Yw.update(Q,Y.position,Zu.uTime.value),ST.update(e,Z,$.story,Nw&&!TT()),Yw.friend&&$.story?.paired&&(Yw.friend.figure.visible=!1),oT?.update(e,Y,{night:X.night,weather:X.weather.name,showBubbles:Nw&&!TT()})}function eD(){Nw&&!Q.peak&&Z.hit.s>=xu&&(Q.peak=!0,Q.date=Um(),pT.refresh(),AE(),iT.sunrise(),vT.classList.add(`ready`),OT(`到光明顶了。手账里有你的信和明信片。`));let e=Nw?CE():``;SE.textContent!==e&&(SE.textContent=e),MT=Nw?NT():-1,gT.hidden=MT<0||TT();let t=Nw&&HT.update(Z,Jm(Kw,Jw,Gw.desks,Q,Yw,Xw.branch));RT.hidden=!t||TT(),VT.hidden=RT.hidden||HT.list.length<2,t&&(zT.textContent!==t.label&&(zT.textContent=t.label),BT.textContent!==t.action&&(BT.textContent=t.action),RT.title=`${t.label} · ${t.action}（R）`,HT.list.length>1&&(VT.title=`切换到${HT.list[(HT.list.indexOf(t)+1)%HT.list.length].label}（Q）`)),TT()&&(document.getElementById(`greeting`).hidden=!0)}function tD(){Dw.render(Pw,Y),CT.repaint(),UT.update(),lT=!1}var nD=performance.now(),rD=0,iD=0;function aD(e){if(e-nD<JE){lT&&tD();return}let t=(e-nD)/1e3,n=Math.min(.05,t);if(nD=e,Nw){wT.recording&&TT()&&wT.finish(!1);let e=$.active?$.update(n):!TT()&&Z.update(n);wT.tick(n),e&&Aw.frame(t)}Nw||(X.sunrise=LE),ZE(n),Zw.update(Y,Math.max(X.night,X.gloom)),Fp.value=1-.6*X.sun.shadow.intensity,Gw.update(n,Math.max(X.night,X.gloom),Y.position,Q.gifts),Dw.lamps=qE(),$w.update(n,Z,Z.hit.s,X.night>.5||X.snowing>.75,e=>iT.chirp(e)),$E(n),rT.update(n,X.snowing);let r=kw.height/(2*Math.tan(L.degToRad(Y.getEffectiveFOV())/2));if(Xw.update(n,Z.hit,Nw&&(!TT()||$.walking)&&Z.moved>.01,Z.x,Z.z,r,1-X.night),iT.weatherStep=X.weather.step,iT.update(n,{wind:X.wind,height:Math.min(1,Math.max(0,Z.y/200)),gust:X.gust,sheltered:$.story?.kind===`shelter`?1:X.shelter,dawn:1-X.night,summit:Nw&&OE()>=xu}),e-rD>200&&(rD=e,Lw.update(Y,Mw.terrain),Qw.update(Y,X.visibility(Y),Mw.range),eD(),FT&&Math.hypot(Z.x-FT.x,Z.z-FT.z)>2&&IT(!1),aT.update(eT.auto||eT.moveX!==0||eT.moveY!==0)),Nw&&e-iD>5e3&&(iD=e,AE()),nE&&(nE=!1,ky(Y,dT),QE(),Dw.render(Pw,Y),fT.capture(kw,`光明顶 · 日出`),Z.syncCamera(),QE(),sE()),!((wT.isOpen||pT.isOpen||mT.isOpen||hT.isOpen&&hT.el.dataset.kind===`letter`)&&!$.active&&!tE&&!jw.shouldDraw(e,X.snowing>.1||Xw.activeCount>0))){if(tD(),tE){tE=!1;let e=$.index>=0?W[$.index].name:CE().startsWith(`下一站`)?`山路上`:CE(),t=$.portraitInFrame(),n=t?`天海 · 镜头后的人`:$.moonlit?`光明顶 · 月下云海`:$.subject;fT.capture(CT.composite(kw),n||`${e} · ${X.weather.name}`,$.filter),AE(),iT.shutter(),xT.classList.remove(`go`),xT.offsetWidth,xT.classList.add(`go`),$.thumbnail(),t?($.portraitShot=fT.list.at(-1),$.review($.portraitShot)):$.portrait?OT(`风景收好了。点「对准他」再拍一张。`):(!$.el.hidden||$.story)&&OT(`拍好了，收进手账了`)}GE(e)}}Ow.setAnimationLoop(aD),window.__bootFailed||(QE(),PE.textContent=Ww?Ww[1]:Vw?`试看日出`:ME?`重新出发`:`开始登山`,PE.disabled=!1),Dw.onContextLost=()=>OT(`画面暂时中断，正在恢复…`),Dw.onContextRestored=()=>{cT.set(0,0),zE(Mw),setTimeout(()=>window.__game?.refresh(),0)},window.__game={player:Z,controls:eT,routes:bu,STOPS:W,scene:Pw,camera:Y,renderer:Ow,post:Dw,atmosphere:X,atmo:Zu,materials:Iw,world:Lw,stations:Gw,boards:Kw,boardCard:hT,people:Jw,journal:pT,shots:fT,postcard:mT,quality:Aw,footprints:rT,sound:iT,animals:$w,awake:aT,branchSnow:Xw,trip:Q,finder:$,nearby:HT,props:Yw,syncHud:eD,mountain:ST,studio:wT,stories:CT,get squad(){return oT},squadReady:sT,frame:aD,resize:uT,loadedAfter:Math.round(performance.now()),refresh(){QE(),Fp.value=1-.6*X.sun.shadow.intensity,tD()}};